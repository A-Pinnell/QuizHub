const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const audioFocusScript = readFileSync(
	join(__dirname, "..", "js", "audio-focus.js"),
	"utf8",
);

function loadButtonFeedback({ platform = "web", androidClass = false } = {}) {
	let clickListener;
	const vibrations = [];
	const document = {
		addEventListener(type, listener, options) {
			if (type === "click" && options === true) clickListener = listener;
		},
		documentElement: {
			classList: {
				contains(className) {
					return className === "android-app" && androidClass;
				},
			},
		},
	};
	class Element {
		constructor(button) {
			this.button = button;
		}

		closest(selector) {
			return selector === "button" ? this.button : null;
		}
	}

	vm.runInNewContext(audioFocusScript, {
		document,
		Element,
		window: {
			Capacitor: {
				getPlatform: () => platform,
				isPluginAvailable: () => false,
			},
			navigator: {
				vibrate(duration) {
					vibrations.push(duration);
				},
			},
		},
	});

	return {
		click(button) {
			clickListener({ target: new Element(button) });
		},
		vibrations,
	};
}

test("Android button presses vibrate once", () => {
	const feedback = loadButtonFeedback({ platform: "android" });

	feedback.click({ disabled: false });

	assert.deepEqual(feedback.vibrations, [12]);
});

test("disabled buttons and non-Android app screens do not vibrate", () => {
	const android = loadButtonFeedback({ platform: "android" });
	android.click({ disabled: true });

	const web = loadButtonFeedback();
	web.click({ disabled: false });

	assert.deepEqual(android.vibrations, []);
	assert.deepEqual(web.vibrations, []);
});
