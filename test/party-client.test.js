"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const { test } = require("node:test");

const partyClientScript = fs.readFileSync("js/party-client.js", "utf8");

async function connectFromPage({ href, hostname, configuredUrl, isNativeApp = false }) {
	const socketUrls = [];
	class MockWebSocket {
		constructor(url) {
			this.url = url;
			this.readyState = 0;
			socketUrls.push(url.href || String(url));
			setTimeout(() => {
				this.readyState = MockWebSocket.OPEN;
				this.listeners.open?.();
			}, 0);
		}

		addEventListener(type, listener) {
			this.listeners ||= {};
			this.listeners[type] = listener;
		}
	}
	MockWebSocket.OPEN = 1;

	const window = {
		location: {
			href,
			hostname,
			origin: new URL(href).origin,
		},
		QUIZHUB_PARTY_SERVER_URL: configuredUrl,
		Capacitor: {
			isNativePlatform: () => isNativeApp,
		},
		addEventListener() {},
		setTimeout,
		clearTimeout,
	};
	vm.runInNewContext(partyClientScript, {
		window,
		WebSocket: MockWebSocket,
		URL,
		fetch: async () => ({ ok: true }),
		AbortController,
		console,
		Date,
		Map,
		Promise,
		JSON,
		Set,
	});

	const client = new window.QuizHubPartyClient();
	await client.opened;
	return socketUrls[0];
}

async function connectWithAdBlocker(blocked) {
	const socketUrls = [];
	const createdElements = [];
	const sessionValues = new Map();
	class MockElement {
		constructor(tagName) {
			this.tagName = tagName;
			this.style = {};
			this.children = [];
			this.listeners = {};
			this.offsetHeight = tagName === "div" && blocked ? 0 : 1;
			this.isConnected = false;
		}

		setAttribute(name, value) {
			this.attributes ||= {};
			this.attributes[name] = value;
		}

		append(...children) {
			this.children.push(...children);
		}

		addEventListener(type, listener) {
			this.listeners[type] = listener;
		}

		remove() {
			this.isConnected = false;
		}

		showModal() {
			this.open = true;
		}
	}
	const document = {
		body: {
			appendChild(element) {
				element.isConnected = true;
				createdElements.push(element);
			},
		},
		createElement(tagName) {
			return new MockElement(tagName);
		},
	};
	class MockWebSocket {
		constructor(url) {
			this.readyState = 0;
			socketUrls.push(url.href || String(url));
			setTimeout(() => {
				this.readyState = MockWebSocket.OPEN;
				this.listeners.open?.();
			}, 0);
		}

		addEventListener(type, listener) {
			this.listeners ||= {};
			this.listeners[type] = listener;
		}
	}
	MockWebSocket.OPEN = 1;
	const window = {
		location: {
			href: "https://quizhub.example/party-join.html",
			hostname: "quizhub.example",
			origin: "https://quizhub.example",
		},
		Capacitor: { isNativePlatform: () => false },
		getComputedStyle: () => ({
			display: blocked ? "none" : "block",
			visibility: "visible",
			opacity: "1",
		}),
		sessionStorage: {
			getItem: (key) => sessionValues.get(key) || null,
			setItem: (key, value) => sessionValues.set(key, value),
		},
		addEventListener() {},
		setTimeout,
		clearTimeout,
	};
	vm.runInNewContext(partyClientScript, {
		window,
		document,
		WebSocket: MockWebSocket,
		URL,
		fetch: async () => ({ ok: true }),
		AbortController,
		console,
		Date,
		Map,
		Promise,
		JSON,
		Set,
	});

	const client = new window.QuizHubPartyClient();
	await client.opened;
	return {
		dialog: createdElements.find((element) => element.tagName === "dialog"),
		socketUrl: socketUrls[0],
	};
}

test("party client uses the hosted party server when site configuration is unavailable", async () => {
	const url = await connectFromPage({
		href: "https://a-pinnell.github.io/QuizHub/mindgraph/mindgraph.html",
		hostname: "a-pinnell.github.io",
	});

	assert.equal(url, "wss://quizhub-party-server.onrender.com/party");
});

test("party client keeps local development on its own server", async () => {
	const url = await connectFromPage({
		href: "http://localhost:3000/mindgraph/mindgraph.html",
		hostname: "localhost",
	});

	assert.equal(url, "ws://localhost:3000/party");
});

test("party client keeps native apps on the hosted party server", async () => {
	const url = await connectFromPage({
		href: "http://localhost/mindgraph/mindgraph.html",
		hostname: "localhost",
		isNativeApp: true,
	});

	assert.equal(url, "wss://quizhub-party-server.onrender.com/party");
});

test("party client warns when an ad blocker hides its detection element", async () => {
	const { dialog } = await connectWithAdBlocker(true);

	assert.equal(dialog.open, true);
	assert.equal(dialog.children[0].textContent, "Ad blocker detected");
	assert.match(dialog.children[1].textContent, /may interfere with QuizHub’s multiplayer connection/);
});

test("party client does not warn when the detection element remains visible", async () => {
	const { dialog } = await connectWithAdBlocker(false);

	assert.equal(dialog, undefined);
});
