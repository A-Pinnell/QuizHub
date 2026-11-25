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

function extractFunction(name, nextName) {
  const start = quizSource.indexOf(`function ${name}(`);
  const normalNext = quizSource.indexOf(`\nfunction ${nextName}(`, start);
  const asyncNext = quizSource.indexOf(`\nasync function ${nextName}(`, start);
  const end = normalNext < 0 ? asyncNext : asyncNext < 0
    ? normalNext
    : Math.min(normalNext, asyncNext);
  assert.notEqual(start, -1, `${name} should exist`);
  assert.notEqual(end, -1, `${nextName} should follow ${name}`);
  return quizSource.slice(start, end);
}

function createButton(rect) {
  const style = {
    removeProperty(name) {
      const property = name.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase());
      delete this[property];
    },
  };
  return {
    style,
    rect,
    getBoundingClientRect() {
      return this.rect;
    },
  };
}

test("Icey answer buttons move within the viewport and restore their styles afterward", () => {
  const buttons = [
    createButton({ left: 250, right: 950, top: 150, bottom: 220, width: 700, height: 70 }),
    createButton({ left: 250, right: 950, top: 260, bottom: 330, width: 700, height: 70 }),
    createButton({ left: 250, right: 950, top: 370, bottom: 440, width: 700, height: 70 }),
    createButton({ left: 250, right: 950, top: 480, bottom: 550, width: 700, height: 70 }),
  ];
  const classes = new Set();
  const timers = new Map();
  let nextTimerId = 0;
  const answersEl = {
    classList: {
      add(name) {
        classes.add(name);
      },
      remove(name) {
        classes.delete(name);
      },
    },
    querySelectorAll() {
      return buttons;
    },
    offsetWidth: 0,
  };
  const context = {
    answersEl,
    competitionIceyTimeout: null,
    clearTimeout(id) {
      timers.delete(id);
    },
    document: {
      body: {
        classList: {
          add(name) {
            classes.add(name);
          },
          remove(name) {
            classes.delete(name);
          },
        },
      },
    },
    window: {
      innerWidth: 1200,
      innerHeight: 800,
      setTimeout(callback, delay) {
        const id = ++nextTimerId;
        timers.set(id, { callback, delay });
        return id;
      },
    },
  };
  vm.runInNewContext(
    [
      extractFunction("stopCompetitionIcey", "startCompetitionIcey"),
      extractFunction("startCompetitionIcey", "submitCompetitionWager"),
    ].join("\n"),
    context,
  );

  context.startCompetitionIcey();
  for (let move = 0; move < 4; move += 1) {
    const timer = timers.get(context.competitionIceyTimeout);
    assert.ok(timer.delay >= 850 && timer.delay <= 1200);
    for (const button of buttons) {
      const match = button.style.transform.match(
        /^translate\((-?[\d.]+)px, (-?[\d.]+)px\) rotate\((-?[\d.]+)deg\)$/,
      );
      assert.ok(match, "Icey should apply a bounded translation and rotation");
      const [, xValue, yValue, rotationValue] = match;
      const x = Number(xValue);
      const y = Number(yValue);
      const rotation = Number(rotationValue);
      assert.ok(Math.abs(x) <= 130);
      assert.ok(Math.abs(y) <= 72);
      assert.ok(Math.abs(rotation) <= 1.2);
      assert.ok(button.rect.left + x >= 14);
      assert.ok(button.rect.right + x <= 1186);
      assert.ok(button.rect.top + y >= 14);
      assert.ok(button.rect.bottom + y <= 786);
    }
    timers.delete(context.competitionIceyTimeout);
    timer.callback();
  }

  context.stopCompetitionIcey();
  assert.equal(classes.size, 0);
  for (const button of buttons) {
    assert.equal(button.style.transform, undefined);
    assert.equal(button.style.animation, undefined);
    assert.equal(button.style.opacity, undefined);
    assert.equal(button.style.willChange, undefined);
  }
});
