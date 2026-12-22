"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { test } = require("node:test");

const themeScript = fs.readFileSync(
	path.join(__dirname, "..", "js", "themes", "menu-themes.js"),
	"utf8",
);

function createThemeContext() {
	const stored = new Map();
	const classes = new Set();
	const context = {
		localStorage: {
			getItem: (key) => stored.get(key) ?? null,
			setItem: (key, value) => stored.set(key, value),
			removeItem: (key) => stored.delete(key),
		},
		document: {
			body: {
				classList: {
					toggle: (className, enabled) => {
						if (enabled) classes.add(className);
						else classes.delete(className);
					},
				},
				dataset: {},
			},
		},
		window: {},
	};
	vm.runInNewContext(themeScript, context);
	return { ...context, classes, stored };
}

test("Winter V2 automatically follows Tranquill without replacing event themes", () => {
	const { stored, window } = createThemeContext();
	const getTheme = window.quizHubMenuThemes.getTheme;

	assert.equal(getTheme(new Date(2027, 0, 5)), "tranquill");
	assert.equal(getTheme(new Date(2027, 0, 6)), "winter-v2");
	assert.equal(getTheme(new Date(2026, 9, 20)), "stress");
	stored.set("quizHubSpecialEventMode", "true");
	assert.equal(getTheme(new Date(2027, 0, 6)), "special");
});

test("Winter V2 can be forced and reset through the menu theme override", () => {
	const { classes, stored, window } = createThemeContext();
	const themes = window.quizHubMenuThemes;

	themes.setOverride("winter-v2");
	assert.equal(themes.getTheme(new Date(2026, 0, 1)), "winter-v2");
	assert.ok(classes.has("winter-v2-menu-theme"));
	assert.equal(stored.get("quizHubMenuTheme"), "winter-v2");

	themes.setOverride("default");
	assert.equal(stored.has("quizHubMenuTheme"), false);
	assert.ok(!classes.has("winter-v2-menu-theme"));
});
