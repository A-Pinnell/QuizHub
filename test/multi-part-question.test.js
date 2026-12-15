"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const { test } = require("node:test");
const multiPart = require("../js/multi-part.js");

const questionBankContext = { window: {} };
vm.runInNewContext(
	fs.readFileSync("js/questionBank.js", "utf8"),
	questionBankContext,
);
const questions =
	questionBankContext.window.questionBank.CompArch.finalExam.MultiPart;
const question = questions.find((item) => multiPart.isQuestion(item));

test("Computer Architecture Multi-Part section includes mixed-format questions", () => {
	assert.ok(multiPart.isQuestion(question));
	assert.ok(questions.length > 0);
	assert.ok(question.interaction.parts.some((part) => part.type === "multiple-choice"));
	assert.ok(question.interaction.parts.some((part) => part.type === "written"));
	for (const item of questions) {
		assert.ok(item.interaction.parts.length > 1);
		for (const part of item.interaction.parts) {
			if (part.type === "multiple-choice") {
				assert.ok(part.options.length > 1);
				assert.ok(
					part.correctIndex >= 0 && part.correctIndex < part.options.length,
				);
			} else {
				assert.equal(typeof part.answer, "string");
				assert.ok(part.answer.length > 0);
			}
		}
	}
});

test("multi-part responses are graded and the question maximum sums each part", () => {
	const choice = {
		type: "multiple-choice",
		options: ["Incorrect", "Correct"],
		correctIndex: 1,
	};
	const written = {
		type: "written",
		answer: "An instruction passes through each stage; overlapping instructions increases throughput, not latency.",
		keywords: ["instruction", "stage", "overlap", "throughput", "latency"],
	};
	assert.equal(multiPart.getMaximumPoints({ interaction: { type: "multi-part", parts: [choice, written] } }), 4);
	assert.deepEqual(multiPart.gradePart(choice, 1), {
		points: 1,
		maxPoints: 1,
		correct: true,
	});
	assert.deepEqual(multiPart.gradePart(choice, 0), {
		points: 0,
		maxPoints: 1,
		correct: false,
	});
	assert.deepEqual(
		multiPart.gradePart(
			written,
			"Every instruction passes through each stage. Overlapping instructions increases throughput, not the latency of a single instruction.",
		),
		{ points: 3, maxPoints: 3, correct: true },
	);
	assert.deepEqual(
		multiPart.gradePart(
			written,
			"Overlapping instructions can increase throughput.",
		),
		{ points: 3, maxPoints: 3, correct: true },
	);
	assert.equal(
		multiPart.getPartHint(written),
		"Key ideas to consider: instruction, stage, overlap.",
	);
});

test("multiple-choice parts shuffle options while keeping the correct answer aligned", () => {
	const part = {
		type: "multiple-choice",
		options: ["Correct", "Incorrect one", "Incorrect two"],
		correctIndex: 0,
	};
	const shuffled = multiPart.shufflePartOptions(part, () => 0);

	assert.deepEqual(shuffled.options, [
		"Incorrect one",
		"Incorrect two",
		"Correct",
	]);
	assert.equal(shuffled.correctIndex, 2);
	assert.deepEqual(multiPart.gradePart(shuffled, shuffled.correctIndex), {
		points: 1,
		maxPoints: 1,
		correct: true,
	});
	assert.equal(part.correctIndex, 0);
	assert.deepEqual(part.options, ["Correct", "Incorrect one", "Incorrect two"]);
});
