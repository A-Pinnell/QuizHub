"use strict";

const assert = require("node:assert/strict");
const { test } = require("node:test");
const {
	formulas,
	getPracticeQuestions,
	questionsPerFormula,
	shuffleFormulas,
} = require("../js/formula-review-bank.js");

test("Formulereview includes all computer architecture formulas and valid practice data", () => {
	assert.equal(formulas.length, 12);
	assert.equal(new Set(formulas.map((formula) => formula.id)).size, formulas.length);
	assert.equal(new Set(formulas.map((formula) => formula.name)).size, formulas.length);

	for (const formula of formulas) {
		assert.ok(formula.expression, `${formula.name} has no displayed formula.`);
		assert.ok(formula.symbols.length > 0, `${formula.name} has no elements.`);
		assert.ok(formula.questions.length > 0, `${formula.name} has no practice questions.`);
		for (const question of formula.questions) {
			assert.ok(question.prompt);
			assert.ok(Number.isFinite(question.answer));
			assert.ok(question.displayAnswer);
			assert.ok(question.explanation);
		}
	}

	assert.equal(formulas[0].questions[0].answer, 25);
	assert.equal(formulas[6].questions[0].answer, 11);
	assert.deepEqual(
		formulas.at(-1).questions.map((question) => question.answer),
		[10, 4],
	);
});

test("Questions-only Formulereview provides five distinct calculations for every formula", () => {
	for (const formula of formulas) {
		const questions = getPracticeQuestions(formula.id);
		assert.equal(questions.length, questionsPerFormula, formula.name);
		assert.equal(
			new Set(questions.map((question) => question.prompt)).size,
			questionsPerFormula,
			`${formula.name} has duplicate practice questions.`,
		);
		assert.ok(questions.every((question) =>
			Number.isFinite(question.answer) &&
			question.prompt &&
			question.displayAnswer &&
			question.explanation
		));
	}
});

test("Formulereview shuffles all formulas while retaining each formula once", () => {
	const shuffled = shuffleFormulas(() => 0);
	assert.notDeepEqual(
		shuffled.map((formula) => formula.id),
		formulas.map((formula) => formula.id),
	);
	assert.deepEqual(
		new Set(shuffled.map((formula) => formula.id)),
		new Set(formulas.map((formula) => formula.id)),
	);
});
