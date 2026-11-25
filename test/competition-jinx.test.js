"use strict";

const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { test } = require("node:test");

const quizSource = readFileSync(
  path.join(__dirname, "..", "js", "quiz.js"),
  "utf8",
);
const helperStart = quizSource.indexOf("function getCompetitionJinxDuration()");
const helperEnd = quizSource.indexOf("\nfunction startQuestionTimer(", helperStart);
assert.notEqual(helperStart, -1);
assert.notEqual(helperEnd, -1);
const helperSource = quizSource.slice(helperStart, helperEnd);

function getDuration(perQuestionTimeMinutes, remainingQuestionSeconds) {
  const context = { perQuestionTimeMinutes, remainingQuestionSeconds };
  vm.runInNewContext(helperSource, context);
  return context.getCompetitionJinxDuration();
}

test("Jinx gives untimed questions a 10-second timer and caps existing timers at 8 seconds", () => {
  assert.equal(getDuration(null, null), 10);
  assert.equal(getDuration(1, null), 8);
  assert.equal(getDuration(1, 45), 8);
  assert.equal(getDuration(1, 4), 4);
});

test("Jinx countdown updates the affected player's status text each second", () => {
  const timerStart = quizSource.indexOf("\nfunction startQuestionTimer(");
  const timerEnd = quizSource.indexOf("\nfunction startTimer(", timerStart);
  assert.notEqual(timerStart, -1);
  assert.notEqual(timerEnd, -1);
  const context = {
    competitionJinxTimerActive: false,
    competitionStatus: { textContent: "" },
    partyHostDisplay: false,
    perQuestionTimeMinutes: null,
    questionTimerInterval: null,
    remainingQuestionSeconds: null,
    stopQuestionTimer() {
      context.questionTimerInterval = null;
      context.remainingQuestionSeconds = null;
      context.competitionJinxTimerActive = false;
    },
    updateQuestionTimer() {},
    setInterval(callback) {
      context.tick = callback;
      return 1;
    },
  };
  vm.runInNewContext(
    `${helperSource}${quizSource.slice(timerStart, timerEnd)}`,
    context,
  );

  context.startQuestionTimer(10, true);
  assert.match(context.competitionStatus.textContent, /10 seconds left/);
  context.tick();
  assert.equal(context.remainingQuestionSeconds, 9);
  assert.match(context.competitionStatus.textContent, /9 seconds left/);
});
