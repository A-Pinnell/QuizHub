"use strict";

(() => {
	const isAndroidApp = () =>
		window.quizHubAndroidApp === true ||
		window.Capacitor?.getPlatform?.() === "android" ||
		document.documentElement.classList.contains("android-app");

	document.addEventListener(
		"click",
		(event) => {
			if (!isAndroidApp()) return;
			const button =
				event.target instanceof Element
					? event.target.closest("button")
					: null;
			if (!button || button.disabled) return;
			window.navigator.vibrate?.(12);
		},
		true,
	);

	const capacitor = window.Capacitor;
	const nativePluginAvailable =
		capacitor?.isPluginAvailable?.("AudioFocus") ??
		Boolean(capacitor?.Plugins?.AudioFocus);
	if (!nativePluginAvailable) return;

	const plugin =
		typeof capacitor?.registerPlugin === "function"
			? capacitor.registerPlugin("AudioFocus")
			: capacitor?.Plugins?.AudioFocus;
	if (!plugin) return;

	const tracks = new Set();
	const nativePlay = HTMLMediaElement.prototype.play;
	let releaseTimer;

	const isMusic = (media) => {
		const source = media.currentSrc || media.src;
		return /(?:^|\/)(?:music\/|secret\/HUB\.wav(?:[?#]|$))/i.test(source);
	};

	const pauseQuizHubMusic = () => {
		tracks.forEach((track) => track.pause());
		plugin.abandonFocus().catch((error) => {
			console.warn("Unable to release Android audio focus:", error);
		});
	};

	plugin.addListener("audioFocusLost", pauseQuizHubMusic).catch((error) => {
		console.error("Unable to listen for Android audio focus changes:", error);
	});

	HTMLMediaElement.prototype.play = function playWithAudioFocus() {
		if (!isMusic(this)) return nativePlay.call(this);

		tracks.add(this);
		window.clearTimeout(releaseTimer);
		return plugin.requestFocus().then(({ granted }) => {
			if (!granted) {
				this.pause();
				return;
			}
			return nativePlay.call(this);
		});
	};

	document.addEventListener("visibilitychange", () => {
		if (document.hidden) pauseQuizHubMusic();
	});
	document.addEventListener(
		"ended",
		(event) => {
			if (!tracks.delete(event.target)) return;
			releaseTimer = window.setTimeout(() => {
				if ([...tracks].some((track) => !track.paused)) return;
				plugin.abandonFocus().catch((error) => {
					console.warn("Unable to release Android audio focus:", error);
				});
			}, 250);
		},
		true,
	);
	document.addEventListener(
		"pause",
		(event) => {
			if (!tracks.has(event.target)) return;
			releaseTimer = window.setTimeout(() => {
				if ([...tracks].some((track) => !track.paused)) return;
				plugin.abandonFocus().catch((error) => {
					console.warn("Unable to release Android audio focus:", error);
				});
			}, 250);
		},
		true,
	);
})();
