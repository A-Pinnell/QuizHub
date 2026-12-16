"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { test } = require("node:test");
const { getSceneGroups, quizCatalog } = require("../js/dev-scenes.js");

const root = path.resolve(__dirname, "..");

test("Developer Menu scenes cover every root HTML page and selectable quiz", () => {
	const scenes = getSceneGroups().flatMap((group) => group.scenes);
	const sceneIds = new Set(scenes.map((scene) => scene.id));
	const targetPages = new Set(
		scenes.map((scene) => {
			return new URL(
				scene.href || "quiz.html",
				"https://quizhub.example/",
			).pathname.slice(1);
		}),
	);

	for (const page of fs.readdirSync(root).filter((name) => name.endsWith(".html"))) {
		assert.ok(targetPages.has(page), `Scene Select is missing ${page}.`);
	}
	for (const [category, quizzes] of Object.entries(quizCatalog)) {
		for (const quiz of quizzes) {
			assert.ok(
				sceneIds.has(`quiz:${category}:${quiz.id}`),
				`Scene Select is missing ${category} / ${quiz.id}.`,
			);
		}
	}
	assert.ok(sceneIds.has("options-menu"));
	assert.ok(sceneIds.has("win-passed"));
	assert.ok(sceneIds.has("win-failed"));
	assert.ok(sceneIds.has("perfect-win"));
	assert.ok(sceneIds.has("party-win"));
	assert.ok(sceneIds.has("quiz:CompArch:finalNumbers"));
	assert.equal(
		quizCatalog.CompArch.find((quiz) => quiz.id === "formulereview")?.external,
		"formula-review.html",
	);
	const partyLobbyScript = fs.readFileSync(
		path.join(root, "js", "party-lobby.js"),
		"utf8",
	);
	const formulaReviewPage = fs.readFileSync(
		path.join(root, "formula-review.html"),
		"utf8",
	);
	assert.match(partyLobbyScript, /\["formulereview","Formulereview"\]/);
	assert.match(partyLobbyScript, /quiz==="formulereview"\?"formula-review\.html"/);
	assert.match(formulaReviewPage, /js\/procedural-party\.js/);
});

test("Only the host publishes a new procedural question after a party advances", () => {
	const proceduralParty = fs.readFileSync(
		path.join(root, "js", "procedural-party.js"),
		"utf8",
	);
	const nextQuestionHandler = proceduralParty.match(
		/client\.on\("next-question", \(\) => \{([\s\S]*?)\n    \}\);/,
	);
	assert.ok(nextQuestionHandler);
	assert.match(nextQuestionHandler[1], /if \(isHost\)/);
	assert.doesNotMatch(nextQuestionHandler[1], /hostDisplayPlayerId/);
});

test("Sectioned final exams use dedicated sectioned banks", () => {
	const questionBankContext = { window: {} };
	vm.runInNewContext(
		fs.readFileSync(path.join(root, "js", "questionBank.js"), "utf8"),
		questionBankContext,
	);
	const questionBank = questionBankContext.window.questionBank;

	for (const category of ["CompArch", "CloudComp", "SocIndi"]) {
		const finalExam = quizCatalog[category].find(
			(quiz) => quiz.id === "finalExam",
		);
		assert.ok(finalExam, `${category} is missing Final Exam Practice.`);
		assert.ok(Array.isArray(finalExam.focusSections));
		const existingQuestions = Object.entries(questionBank[category])
			.filter(([id]) => id !== "finalExam")
			.flatMap(([, questions]) =>
				Array.isArray(questions) ? questions : [],
			);
		for (const section of finalExam.focusSections) {
			const questions = questionBank[category].finalExam[section.id];
			assert.ok(
				Array.isArray(questions) && questions.length > 0,
				`${category} / ${section.id} has no final exam questions.`,
			);
			for (const question of questions) {
				assert.ok(
					Array.isArray(question.a) &&
						Number.isInteger(question.c) &&
						question.c >= 0 &&
						question.c < question.a.length,
					`${category} / ${section.id} has an invalid answer key.`,
				);
				assert.ok(
					!existingQuestions.includes(question),
					`${category} final exam reuses an existing question object.`,
				);
			}
		}
		assert.notEqual(finalExam.partyMode, false);
	}

	const partyLobbyScript = fs.readFileSync(
		path.join(root, "js", "party-lobby.js"),
		"utf8",
	);
	assert.match(
		partyLobbyScript,
		/CompArch:\[[\s\S]*?\["finalExam","Final Exam Practice"\]/,
	);
	assert.match(
		partyLobbyScript,
		/CloudComp:\[[\s\S]*?\["finalExam","Final Exam Practice"\]/,
	);
	assert.match(
		partyLobbyScript,
		/SocIndi:\[[\s\S]*?\["finalExam","Final Exam Practice"\]/,
	);
});

test("Developer Menu exposes Scene Select as a universal control", () => {
	const menuHtml = fs.readFileSync(path.join(root, "dev-menu.html"), "utf8");
	assert.match(menuHtml, /<section data-dev-page="any">[\s\S]*?id="devSceneSelect"/);
	assert.match(menuHtml, /Mobile \(412 × 924\)/);
	assert.match(menuHtml, /id="devQuizSetup"/);
});

test("Developer Menu exposes a persistent Mobile gestures toggle", () => {
	const menuHtml = fs.readFileSync(path.join(root, "dev-menu.html"), "utf8");
	const menuScript = fs.readFileSync(
		path.join(root, "js", "dev-menu.js"),
		"utf8",
	);
	const hostScript = fs.readFileSync(path.join(root, "js", "dev.js"), "utf8");
	const indexScript = fs.readFileSync(path.join(root, "js", "index.js"), "utf8");

	assert.match(menuHtml, /<section data-dev-page="any">[\s\S]*?id="devMobileGestures"/);
	assert.match(menuScript, /sendAction\("mobile-gestures"/);
	assert.match(hostScript, /quizHubDeveloperMobileGestures/);
	assert.match(hostScript, /dev-mobile-gestures/);
	assert.match(hostScript, /cornerTapCount < 5/);
	assert.match(hostScript, /nativeMatchMedia\("\(pointer: coarse\)"\)/);
	assert.match(indexScript, /canUseMobileMenuGestures/);
	assert.match(indexScript, /pointerdown/);
});

test("Perfect Score scene animates through 255 questions", () => {
	const originalWindow = global.window;
	let targetUrl;
	global.window = {
		location: {
			assign(url) {
				targetUrl = url;
			},
		},
	};
	try {
		require("../js/dev-scenes.js").navigate(
			"perfect-win",
			"https://quizhub.example/index.html",
		);
	} finally {
		if (originalWindow === undefined) delete global.window;
		else global.window = originalWindow;
	}

	const target = new URL(targetUrl);
	const results = JSON.parse(target.searchParams.get("results"));
	assert.equal(results.total, 255);
	assert.equal(results.score, 255);
	assert.equal(results.history.length, 255);
	assert.equal(results.history.at(-1).questionIndex, 254);
});
