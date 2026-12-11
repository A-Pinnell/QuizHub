"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const test = require("node:test");
const vm = require("node:vm");

test("archived course banks are split from the regular bank and merge when loaded", () => {
	const context = { window: {} };
	vm.runInNewContext(fs.readFileSync("js/questionBank.js", "utf8"), context);

	const archivedCourses = ["DataSci", "SoftEngi", "CompGFX", "SocIndi"];
	assert.ok(archivedCourses.every((course) => !context.window.questionBank[course]));

	vm.runInNewContext(fs.readFileSync("js/archiveBank.js", "utf8"), context);
	assert.deepEqual(Object.keys(context.window.archiveBank), archivedCourses);
	for (const course of archivedCourses) {
		assert.ok(context.window.archiveBank[course]);
		assert.equal(
			context.window.questionBank[course],
			context.window.archiveBank[course],
		);
	}
	assert.equal(
		typeof context.window.QuizHubStatisticsPractice.generateQuestions,
		"function",
	);
});
