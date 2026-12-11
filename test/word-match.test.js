"use strict";

const assert = require("node:assert/strict");
const { test } = require("node:test");
const wordMatch = require("../js/word-match.js");

test("word match masks course terms and preserves the complete answer", () => {
	const answer =
		"Role-based access control protects cloud resources with cloud security and encryption.";
	const singleBlank = wordMatch.create(answer, "CloudComp", () => 0);
	const multipleBlanks = wordMatch.create(answer, "CloudComp", () => 0.99);

	assert.ok(singleBlank);
	assert.ok(
		["role-based access control", "cloud security", "encryption"].includes(
			singleBlank.missingWords[0].toLowerCase(),
		),
	);
	assert.equal(singleBlank.missingWords.length, 1);
	assert.equal(multipleBlanks.missingWords.length, 3);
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
});
