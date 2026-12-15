(function () {
	"use strict";

	let adBlockWarningShown = false;

	function hasAdBlocker() {
		if (typeof document === "undefined" || !document.body) return false;
		const bait = document.createElement("div");
		bait.id = "ad-container";
		bait.className = "adsbox ad-banner ad-placement ad-unit";
		bait.setAttribute("aria-hidden", "true");
		bait.style.cssText =
			"position:absolute;left:-10000px;top:-10000px;width:1px;height:1px;";
		document.body.appendChild(bait);
		const style = window.getComputedStyle
			? window.getComputedStyle(bait)
			: null;
		const blocked =
			bait.isConnected === false ||
			bait.offsetHeight === 0 ||
			style?.display === "none" ||
			style?.visibility === "hidden" ||
			style?.opacity === "0";
		bait.remove();
		return blocked;
	}

	function showAdBlockWarning() {
		if (adBlockWarningShown || window.quizHubOfflineTestMode || !hasAdBlocker())
			return;
		try {
			if (
				window.sessionStorage?.getItem("quizHubAdBlockWarningShown") === "true"
			) {
				adBlockWarningShown = true;
				return;
			}
			window.sessionStorage?.setItem("quizHubAdBlockWarningShown", "true");
		} catch (error) {
			console.warn("Could not save the ad blocker warning preference:", error);
		}
		adBlockWarningShown = true;
		const dialog = document.createElement("dialog");
		dialog.className = "party-connection-warning";
		dialog.setAttribute("aria-labelledby", "partyConnectionWarningTitle");
		dialog.setAttribute("aria-describedby", "partyConnectionWarningMessage");
		Object.assign(dialog.style, {
			width: "min(90vw,480px)",
			border: "0",
			borderRadius: "12px",
			padding: "24px",
			color: "#17212b",
			boxShadow: "0 20px 60px rgba(0,0,0,.4)",
			font: "inherit",
		});
		const heading = document.createElement("h2");
		heading.id = "partyConnectionWarningTitle";
		heading.textContent = "Ad blocker detected";
		const message = document.createElement("p");
		message.id = "partyConnectionWarningMessage";
		message.textContent =
			"An ad or privacy blocker may interfere with QuizHub’s multiplayer connection. If you have trouble joining or hosting a party, allowlist QuizHub or temporarily disable the blocker, then reload.";
		const closeButton = document.createElement("button");
		closeButton.type = "button";
		closeButton.textContent = "Continue to multiplayer";
		closeButton.addEventListener("click", () => {
			if (typeof dialog.close === "function") dialog.close();
			else dialog.remove();
		});
		dialog.append(heading, message, closeButton);
		dialog.addEventListener("close", () => dialog.remove(), { once: true });
		document.body.appendChild(dialog);
		if (typeof dialog.showModal === "function") dialog.showModal();
		else dialog.setAttribute("open", "");
	}

	function showPlayerNotification(type, player) {
		if (!["player-joined", "player-left"].includes(type) || !player?.name)
			return;
		let container = document.querySelector(".party-notifications");
		if (!container) {
			container = document.createElement("div");
			container.className = "party-notifications";
			container.setAttribute("aria-live", "polite");
			container.setAttribute("aria-relevant", "additions");
			document.body.appendChild(container);
		}
		const notification = document.createElement("div");
		notification.className = "party-notification";
		notification.textContent =
			type === "player-joined"
				? `${player.name} joined the party.`
				: `${player.name} left the party.`;
		container.appendChild(notification);
		window.setTimeout(() => notification.remove(), 4500);
	}

	class QuizHubPartyClient {
		constructor() {
			showAdBlockWarning();
			const configuredUrl = window.QUIZHUB_PARTY_SERVER_URL;
			const localHosts = new Set(["localhost", "127.0.0.1", "::1"]);
			const isNativeApp = Boolean(window.Capacitor?.isNativePlatform?.());
			const defaultUrl =
				localHosts.has(window.location.hostname) && !isNativeApp
					? window.location.origin
					: "https://quizhub-party-server.onrender.com";
			const serverUrl = configuredUrl
				? new URL(configuredUrl, window.location.href)
				: new URL(defaultUrl, window.location.href);
			serverUrl.protocol = serverUrl.protocol === "https:" ? "wss:" : "ws:";
			serverUrl.pathname = "/party";
			serverUrl.search = "";
			serverUrl.hash = "";
			this.listeners = new Map();
			this.socket = null;
			this.opened = window.quizHubOfflineTestMode
				? Promise.resolve(false)
				: this.wakeServer(serverUrl).then(() => this.connect(serverUrl));
			window.addEventListener("quizhub:offline-test-modechange", (event) => {
				if (event.detail.enabled) this.close();
			});
		}
		async wakeServer(serverUrl) {
			const healthUrl = new URL(serverUrl);
			healthUrl.protocol = healthUrl.protocol === "wss:" ? "https:" : "http:";
			healthUrl.pathname = "/healthz";
			const deadline = Date.now() + 90000;
			let lastError = null;
			while (Date.now() < deadline) {
				const controller = new AbortController();
				const timeout = window.setTimeout(() => controller.abort(), 10000);
				try {
					const response = await fetch(healthUrl, {
						cache: "no-store",
						signal: controller.signal,
					});
					if (response.ok) return;
					lastError = new Error(
						`Party server health check returned ${response.status}.`,
					);
				} catch (error) {
					lastError = error;
				} finally {
					window.clearTimeout(timeout);
				}
				await new Promise((resolve) => window.setTimeout(resolve, 2000));
			}
			console.error("Could not wake the party server:", lastError);
			throw new Error(
				"The party server did not start. Please try again in a moment.",
			);
		}
		connect(serverUrl) {
			return new Promise((resolve, reject) => {
				const socket = new WebSocket(serverUrl);
				this.socket = socket;
				socket.addEventListener("open", resolve, { once: true });
				socket.addEventListener(
					"error",
					() => {
						showAdBlockWarning();
						reject(new Error("Could not connect to the party server."));
					},
					{ once: true },
				);
				socket.addEventListener("message", (event) => {
					let message;
					try {
						message = JSON.parse(event.data);
					} catch (error) {
						console.error("Invalid party server response:", error);
						return;
					}
					showPlayerNotification(message.type, message.player);
					(this.listeners.get(message.type) || []).forEach((listener) =>
						listener(message),
					);
				});
				socket.addEventListener("close", (event) => {
					(this.listeners.get("close") || []).forEach((listener) =>
						listener(event),
					);
				});
			});
		}
		on(type, listener) {
			const listeners = this.listeners.get(type) || [];
			listeners.push(listener);
			this.listeners.set(type, listeners);
			return () =>
				this.listeners.set(
					type,
					listeners.filter((entry) => entry !== listener),
				);
		}
		async send(message) {
			if (window.quizHubOfflineTestMode)
				throw new Error("Offline Test Mode disables online party play.");
			await this.opened;
			if (this.socket.readyState !== WebSocket.OPEN)
				throw new Error("The party server connection has closed.");
			this.socket.send(JSON.stringify(message));
		}
		close() {
			if (
				this.socket &&
				(this.socket.readyState === WebSocket.OPEN ||
					this.socket.readyState === WebSocket.CONNECTING)
			) {
				this.socket.close();
			}
		}
	}

	window.QuizHubPartyClient = QuizHubPartyClient;
})();
