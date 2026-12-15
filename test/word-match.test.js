"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const { test } = require("node:test");
const wordMatch = require("../js/word-match.js");
const quizScript = fs.readFileSync("js/quiz.js", "utf8");

test("networked Word Match shows only input boxes on player screens", () => {
	assert.match(
		quizScript,
		/const showFullSentence = !networkPartyActive \|\| partyHostDisplay/,
	);
	assert.match(
		quizScript,
		/\.filter\(\(part\) => part\.missing \|\| showFullSentence\)/,
	);
});

test("competition Word Match submits a wrong answer after the final failed attempt", () => {
	assert.match(
		quizScript,
		/const wrongIndex = current\.a\.findIndex\(\(_, index\) => index !== current\.c\)/,
	);
	assert.match(
		quizScript,
		/No attempts remaining\. This answer is incorrect\./,
	);
	assert.match(
		quizScript,
		/if \(networkPartyActive\) \{\s*if \(!canControlPartyQuiz\) return;\s*skipNetworkQuestion\(\);/,
	);
	assert.match(
		quizScript,
		/if \(networkPartyActive && !canControlPartyQuiz\) return;/,
	);
});

test("word match masks course terms and preserves the complete answer", () => {
	const answer =
		"Role-based access control protects cloud resources with cloud security and encryption.";
	const singleBlank = wordMatch.create(answer, "CloudComp", () => 0);
	const multipleBlanks = wordMatch.create(answer, "CloudComp", () => 0.99);

	assert.ok(singleBlank);
	const singleBlankWords = singleBlank.missingWords.map((word) =>
		word.toLowerCase(),
	);
	assert.ok(
		[
			["role", "based", "access", "control"],
			["cloud", "security"],
			["encryption"],
		].some(
			(words) =>
				words.length === singleBlankWords.length &&
				words.every((word, index) => word === singleBlankWords[index]),
		),
	);
	assert.ok(multipleBlanks.missingWords.length > 3);
	assert.ok(multipleBlanks.missingWords.every((word) => !/\s/u.test(word)));
	assert.equal(
		singleBlank.parts.map((part) => part.text).join(""),
		answer,
	);
	assert.equal(
		multipleBlanks.parts.map((part) => part.text).join(""),
		answer,
	);
	assert.equal(
		multipleBlanks.parts.filter((part) => part.missing).length,
		multipleBlanks.missingWords.length,
	);
});

test("word match gives each word in a multiword term its own blank", () => {
	const question = wordMatch.create(
		"A hybrid cloud can combine services.",
		"CloudComp",
		() => 0,
	);

	assert.deepEqual(question.missingWords, ["hybrid", "cloud"]);
	assert.deepEqual(
		question.parts.filter((part) => part.missing).map((part) => part.text),
		["hybrid", "cloud"],
	);
	assert.equal(
		question.parts.map((part) => part.text).join(""),
		"A hybrid cloud can combine services.",
	);
});

test("word match splits hyphenated terms into blanks and preserves the hyphens", () => {
	const question = wordMatch.create("set-associative", "CompArch", () => 0);

	assert.deepEqual(question.missingWords, ["set", "associative"]);
	assert.equal(
		question.parts
			.filter((part) => !part.missing)
			.map((part) => part.text)
			.join(""),
		"-",
	);
});

test("word match leaves answers without a course-specific term unchanged", () => {
	assert.equal(
		wordMatch.create("The system provides a reliable service.", "CloudComp"),
		null,
	);
	assert.equal(
		wordMatch.hasDomainTerms("Paging maps virtual addresses.", "CompArch"),
		true,
	);
	assert.equal(
		wordMatch.hasDomainTerms("Paging maps virtual addresses.", "CloudComp"),
		false,
	);
});

test("word match alternates multiple-choice turns and skips true/false questions", () => {
	const questions = [
		{
			a: ["Cache coherence", "Cache hit", "Cache miss", "BLANK"],
			c: 0,
		},
		{ a: ["True", "False", "BLANK", "BLANK"], c: 0 },
		{
			a: ["Paging", "Paging", "Page table", "BLANK"],
			c: 1,
		},
		{ a: ["Convenience", "Efficiency", "Utility", "BLANK"], c: 0 },
		{
			a: ["Pipeline", "Instruction pipeline", "Branch prediction", "BLANK"],
			c: 1,
		},
		{ a: ["True", "False", "BLANK", "BLANK"], c: 1 },
		{ a: ["Convenience", "Efficiency", "Utility", "BLANK"], c: 0 },
		{
			a: ["Register file", "Control unit", "Program counter", "BLANK"],
			c: 0,
		},
	];

	assert.deepEqual(
		wordMatch.getAlternatingQuestionPositions(questions, "CompArch"),
		[2, 4, 7],
	);
});

test("word match compares entered domain terms case- and punctuation-insensitively", () => {
	assert.equal(
		wordMatch.normalizeAnswer("Role-Based Access Control"),
		wordMatch.normalizeAnswer("role based access control"),
	);
	assert.equal(wordMatch.matchesAnswer("instructions", "instruction"), true);
	assert.equal(wordMatch.matchesAnswer("classes", "class"), true);
	assert.equal(wordMatch.matchesAnswer("hybrid", "hyrbid"), true);
	assert.equal(wordMatch.matchesAnswer("cloud", "could"), false);
	assert.equal(wordMatch.matchesAnswer("class", "clas"), false);
	assert.equal(wordMatch.countWrongWords(["instructions"], ["instruction"]), 0);
});

test("word match can share a deterministic blank selection and count wrong words", () => {
	const answer = "A hybrid cloud uses cloud security.";
	const first = wordMatch.create(
		answer,
		"CloudComp",
		wordMatch.createSeededRandom("ABCD:3:8"),
	);
	const second = wordMatch.create(
		answer,
		"CloudComp",
		wordMatch.createSeededRandom("ABCD:3:8"),
	);

	assert.deepEqual(first, second);
	assert.equal(wordMatch.countWrongWords(["hybrid", "cloud"], ["hybrid", "cloud"]), 0);
	assert.equal(wordMatch.countWrongWords(["hybrid", "cloud"], ["hybrid", "server"]), 1);
	assert.equal(wordMatch.countWrongWords(["hybrid", "cloud"], []), 2);
});

test("word match allows three submissions unless an attempt is correct", () => {
	assert.equal(wordMatch.maxAttempts, 3);

	const firstAttempt = wordMatch.evaluateAttempt(
		["hybrid", "cloud"],
		["hybrid", "server"],
		0,
	);
	assert.deepEqual(firstAttempt, {
		attemptsUsed: 1,
		attemptsRemaining: 2,
		correct: false,
		correctIndexes: [0],
		finished: false,
		firstIncorrectIndex: 1,
	});

	const secondAttempt = wordMatch.evaluateAttempt(
		["hybrid", "cloud"],
		["hybrid", "server"],
		firstAttempt.attemptsUsed,
	);
	assert.equal(secondAttempt.attemptsRemaining, 1);
	assert.equal(secondAttempt.finished, false);

	const thirdAttempt = wordMatch.evaluateAttempt(
		["hybrid", "cloud"],
		["hybrid", "server"],
		secondAttempt.attemptsUsed,
	);
	assert.equal(thirdAttempt.attemptsRemaining, 0);
	assert.equal(thirdAttempt.finished, true);

	const correctAttempt = wordMatch.evaluateAttempt(
		["hybrid", "cloud"],
		["hybrid", "cloud"],
		0,
	);
	assert.equal(correctAttempt.correct, true);
	assert.equal(correctAttempt.finished, true);

	const closeAttempt = wordMatch.evaluateAttempt(
		["instructions"],
		["instruction"],
		0,
	);
	assert.equal(closeAttempt.correct, true);
	assert.deepEqual(closeAttempt.correctIndexes, [0]);
});
