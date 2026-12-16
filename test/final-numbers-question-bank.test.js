"use strict";

const assert = require("node:assert/strict");
const { test } = require("node:test");
const { createQuestion } = require("../js/final-numbers-question-bank.js");

test("Final Numbers Practice randomly covers every conversion and arithmetic type", () => {
	const badges = [
		"BINARY → DECIMAL",
		"DECIMAL → BINARY",
		"BINARY SUBTRACTION",
		"TWO'S COMPLEMENT",
		"BINARY PRACTICE II · BINARY → FLOAT",
		"BINARY PRACTICE II · FLOAT → BINARY",
		"BINARY → HEX",
		"HEX → DECIMAL",
		"DECIMAL → HEX",
		"HEX → BINARY",
		"HEXADECIMAL SUBTRACTION",
	];

	badges.forEach((badge, activity) => {
		let firstRandom = true;
		const question = createQuestion(() => {
			if (firstRandom) {
				firstRandom = false;
				return (activity + 0.5) / badges.length;
			}
			return 0.25;
		});
		assert.equal(question.badge, badge);
		assert.equal(question.answerKind, "freeText");
		assert.ok(question.prompt);
		assert.ok(question.challenge);
		assert.match(question.correctAnswer, /^-?[0-9A-Fa-f]+(?:\.[0-9A-Fa-f]+)?$/);
	});
});
