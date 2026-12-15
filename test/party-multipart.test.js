"use strict";

const { spawn } = require("node:child_process");
const { once } = require("node:events");
const { test } = require("node:test");
const assert = require("node:assert/strict");
const WebSocket = require("ws");

function waitForMessage(socket, type, predicate = () => true, timeoutMs = 3000) {
	const caller = new Error().stack.split("\n").slice(2, 5).join("\n");
	return new Promise((resolve, reject) => {
		const timeout = setTimeout(() => {
			socket.off("message", onMessage);
			reject(new Error(`Timed out waiting for ${type} from:\n${caller}`));
		}, timeoutMs);
		function onMessage(data) {
			const message = JSON.parse(data.toString());
			if (message.type !== type || !predicate(message)) return;
			clearTimeout(timeout);
			socket.off("message", onMessage);
			resolve(message);
		}
		socket.on("message", onMessage);
	});
}

function send(socket, message) {
	socket.send(JSON.stringify(message));
}

test("Competition Mode scores synchronized multi-part and written rounds", async (t) => {
	const port = 22000 + Math.floor(Math.random() * 1000);
	const server = spawn(process.execPath, ["server.js"], {
		cwd: process.cwd(),
		env: { ...process.env, PORT: String(port) },
		stdio: ["ignore", "pipe", "pipe"],
	});
	let serverOutput = "";
	server.stdout.on("data", (chunk) => {
		serverOutput += chunk.toString();
	});
	server.stderr.on("data", (chunk) => {
		serverOutput += chunk.toString();
	});
	const sockets = [];
	t.after(() => {
		sockets.forEach((socket) => socket.close());
		server.kill();
	});

	let ready = false;
	for (let attempt = 0; attempt < 40; attempt++) {
		if (server.exitCode !== null) {
			throw new Error(`Party server exited: ${serverOutput}`);
		}
		try {
			if ((await fetch(`http://localhost:${port}/`)).ok) {
				ready = true;
				break;
			}
		} catch {}
		await new Promise((resolve) => setTimeout(resolve, 50));
	}
	assert.equal(ready, true, `Party server did not start: ${serverOutput}`);

	async function connect() {
		const socket = new WebSocket(`ws://localhost:${port}/party`);
		sockets.push(socket);
		await once(socket, "open");
		return socket;
	}
	async function join(socket, code, name) {
		const joined = waitForMessage(socket, "joined");
		send(socket, { type: "join", code, player: { name, color: "#4688e8" } });
		return joined;
	}

	const host = await connect();
	const hostedPromise = waitForMessage(host, "hosted");
	send(host, {
		type: "host",
		capacity: 3,
		player: { name: "Host", color: "#ff0000" },
	});
	const hosted = await hostedPromise;
	const display = await connect();
	const displayJoined = await join(display, hosted.room.code, "Display");
	const player = await connect();
	const playerJoined = await join(player, hosted.room.code, "Player");

	const displayEnabled = waitForMessage(host, "room-state", (message) =>
		message.room.hostDisplayPlayerId === displayJoined.playerId,
	);
	send(host, {
		type: "host-display-options",
		code: hosted.room.code,
		enabled: true,
		playerId: displayJoined.playerId,
	});
	await displayEnabled;
	const competitionEnabled = waitForMessage(host, "room-state", (message) =>
		message.room.partyOptions.competitionMode,
	);
	send(host, {
		type: "party-options",
		code: hosted.room.code,
		options: {
			showPlayerScores: true,
			showLockedAnswers: false,
			earlyPointBonus: true,
			competitionMode: true,
		},
	});
	await competitionEnabled;

	const launches = [host, display, player].map((socket) =>
		waitForMessage(socket, "launch"),
	);
	send(host, {
		type: "launch",
		code: hosted.room.code,
		category: "CompArch",
		quiz: "test1",
	});
	await Promise.all(launches);
	const starts = [host, display, player].map((socket) =>
		waitForMessage(socket, "quiz-start"),
	);
	send(host, {
		type: "quiz-start",
		code: hosted.room.code,
		config: {
			questionSequence: [0, 0, 0],
			questionPartSequence: [0, 1, 0],
			orderMode: "static",
		},
	});
	await Promise.all(starts);

	const scrambleCharges = waitForMessage(host, "room-state", (message) =>
		message.room.players
			.filter((member) => !member.host)
			.every((member) => member.competitionCharge === 15),
	);
	send(host, {
		type: "dev-set-competition-charge",
		code: hosted.room.code,
		allPlayers: true,
		charge: 15,
	});
	await scrambleCharges;

	const firstQuestions = [host, display, player].map((socket) =>
		waitForMessage(socket, "question"),
	);
	send(display, {
		type: "question",
		code: hosted.room.code,
		questionNumber: 0,
		questionIndex: 0,
		partIndex: 0,
		partType: "multiple-choice",
		answerOrder: [0, 1],
		correctIndex: 1,
	});
	const firstQuestionMessages = await Promise.all(firstQuestions);
	assert.ok(firstQuestionMessages.every((message) => message.partIndex === 0));

	const scrambleApplied = waitForMessage(player, "powerup-applied", (message) =>
		message.powerup === "scramble",
	);
	send(player, {
		type: "competition-powerup",
		code: hosted.room.code,
		powerup: "scramble",
	});
	await scrambleApplied;

	const firstReveal = [host, display, player].map((socket) =>
		waitForMessage(socket, "reveal"),
	);
	send(display, {
		type: "answer",
		code: hosted.room.code,
		questionNumber: 0,
		answerIndex: 1,
	});
	send(player, {
		type: "answer",
		code: hosted.room.code,
		questionNumber: 0,
		answerIndex: 0,
	});
	await Promise.all(firstReveal);

	const advanceMessages = [host, display, player].map((socket) =>
		waitForMessage(socket, "next-question"),
	);
	send(display, { type: "next-question", code: hosted.room.code });
	await Promise.all(advanceMessages);

	const writtenQuestions = [host, display, player].map((socket) =>
		waitForMessage(socket, "question"),
	);
	send(display, {
		type: "question",
		code: hosted.room.code,
		questionNumber: 1,
		questionIndex: 0,
		partIndex: 1,
		partType: "written",
		writtenPart: {
			answer: "A social class explanation",
			keywords: ["because", "class"],
		},
		answerOrder: [0, 1],
		correctIndex: 0,
	});
	const writtenQuestionMessages = await Promise.all(writtenQuestions);
	assert.ok(writtenQuestionMessages.every((message) => message.partIndex === 1));
	assert.ok(writtenQuestionMessages.every((message) => message.partType === "written"));
	assert.ok(writtenQuestionMessages.every((message) => message.scrambledPlayerIds.length === 0));
	assert.ok(
		writtenQuestionMessages.every((message) =>
			message.scrambledPlayers.some(
				(scramble) =>
					scramble.playerId === displayJoined.playerId &&
					scramble.remaining === 3,
			),
		),
	);
	assert.ok(writtenQuestionMessages.every((message) => !("writtenPart" in message)));

	const liveDrafts = [host, display, player].map((socket) =>
		waitForMessage(socket, "written-draft"),
	);
	send(player, {
		type: "written-draft",
		code: hosted.room.code,
		questionNumber: 1,
		text: "The processor",
	});
	const draftMessages = await Promise.all(liveDrafts);
	assert.ok(
		draftMessages.every(
			(message) =>
				message.playerId === playerJoined.playerId &&
				message.playerName === "Player" &&
				message.text === "The processor" &&
				message.locked === false,
		),
	);

	const incompatiblePowerup = waitForMessage(player, "error");
	send(player, {
		type: "competition-powerup",
		code: hosted.room.code,
		powerup: "switch",
		targetPlayerId: displayJoined.playerId,
	});
	assert.match((await incompatiblePowerup).message, /not available for a written response/i);

	const writtenReveal = [host, display, player].map((socket) =>
		waitForMessage(socket, "reveal"),
	);
	const lockedDrafts = [host, display, player].map((socket) =>
		waitForMessage(
			socket,
			"written-draft",
			(message) =>
				message.playerId === playerJoined.playerId && message.locked,
		),
	);
	send(display, {
		type: "answer",
		code: hosted.room.code,
		questionNumber: 1,
		answerIndex: 1,
		writtenResponse: "Because",
	});
	send(player, {
		type: "answer",
		code: hosted.room.code,
		questionNumber: 1,
		answerIndex: 0,
		writtenResponse: "Because class shaped the outcome",
	});
	const finalDrafts = await Promise.all(lockedDrafts);
	assert.ok(
		finalDrafts.every(
			(message) =>
				message.text === "Because class shaped the outcome" &&
				message.playerName === "Player",
		),
	);
	const reveals = await Promise.all(writtenReveal);
	assert.ok(reveals.every((reveal) => reveal.correctAnswer === "A social class explanation"));
	for (const reveal of reveals) {
		const partial = reveal.answers.find(
			(answer) => answer.playerId === displayJoined.playerId,
		);
		assert.equal(partial.writtenResponse, "Because");
		assert.equal(partial.correct, false);
		assert.equal(partial.pointsEarned, 2);
		const full = reveal.answers.find(
			(answer) =>
				answer.writtenResponse === "Because class shaped the outcome",
		);
		assert.ok(full?.correct);
	}

	const nextMessages = [host, display, player].map((socket) =>
		waitForMessage(socket, "next-question"),
	);
	send(display, { type: "next-question", code: hosted.room.code });
	await Promise.all(nextMessages);
	const nextQuestions = [host, display, player].map((socket) =>
		waitForMessage(socket, "question"),
	);
	send(display, {
		type: "question",
		code: hosted.room.code,
		questionNumber: 2,
		questionIndex: 0,
		partIndex: 0,
		partType: "multiple-choice",
		answerOrder: [0, 1],
		correctIndex: 1,
	});
	const nextQuestionMessages = await Promise.all(nextQuestions);
	assert.ok(
		nextQuestionMessages.every((message) =>
			message.scrambledPlayerIds.includes(displayJoined.playerId),
		),
	);
	assert.ok(
		nextQuestionMessages.every((message) =>
			message.scrambledPlayers.some(
				(scramble) =>
					scramble.playerId === displayJoined.playerId &&
					scramble.remaining === 2,
			),
		),
	);
});
