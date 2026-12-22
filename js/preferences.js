(function () {
	"use strict";

	const storage = window.localStorage;
	const root = document.documentElement;
	const clamshellDisabledMedia = window.matchMedia(
		"(max-width: 720px) and (max-height: 748px)",
	);
	function isClamshellModeAvailable() {
		if (root.classList.contains("dev-display-cover")) return false;
		if (root.classList.contains("dev-display-mobile")) return true;
		const developerDisplayMode = storage.getItem(
			"quizHubDeveloperDisplayMode",
		);
		if (developerDisplayMode === "cover") return false;
		if (developerDisplayMode === "mobile") return true;
		return !clamshellDisabledMedia.matches;
	}
	storage.removeItem("quizHubFullscreen");
	if (document.fullscreenElement) {
		document.exitFullscreen().catch((error) => {
			console.warn("Could not exit the retired site fullscreen mode:", error);
		});
	}
	const savedMotionMode = storage.getItem("quizHubMotionMode");
	const storageKey = (name) =>
		name === "soundMuted"
			? "quizHubMuted"
			: `quizHub${name[0].toUpperCase()}${name.slice(1)}`;
	const quizMusicSources = {
		run: "./secret/RUN.mp3",
		BonusTrack: "./music/BonusTrack.wav",
		Practice1: "./music/BinaryTrack.wav",
		BinaryQuiz2: "./music/BinaryQuiz2.mp3",
		Practice2: "./music/HexadecimalTrack.wav",
		CompArch: "./music/QuizMusic.wav",
		CloudComp: "./music/CloudCompMusic.wav",
		DataSci: "./music/DataSciMusic.wav",
		StatisticPractice: "./music/Trial_Quiz.mp3",
		DataSciLautest: "./music/Challenge2.mp3",
		SoftEngi: "./music/SoftEngiMusic.wav",
		CompGFX: "./music/CompGFXMusic.wav",
		CompGFXLautest: "./music/Challenge.mp3",
		SocIndi: "./music/SocIndiMusic.wav",
		NetHubMenu: "./music/NetHub.mp3",
		NetHubBonus1: "./music/NetHubBonus/Net1.mp3",
		NetHubBonus2: "./music/NetHubBonus/Net2.mp3",
		NetHubBonus3: "./music/NetHubBonus/Net3.mp3",
		NetHubBonus4: "./music/NetHubBonus/Net4.mp3",
		NetHubBonus5: "./music/NetHubBonus/Net5.mp3",
		NetHubBonus6: "./music/NetHubBonus/Net6.mp3",
		NetHubBonus7: "./music/NetHubBonus/Net7.mp3",
		NetHubBonus8: "./music/NetHubBonus/Net8.mp3",
		NetHubBonus9: "./music/NetHubBonus/Net9.mp3",
		NetHubBonus10: "./music/NetHubBonus/Net10.mp3",
		NetHubBonus11: "./music/NetHubBonus/Net11.mp3",
	};
	const netHubTrack9Alternate = "./music/NetHubBonus/Net9_ALT.mp3";
	const netHubTrack9PlayCounts = new Map();
	const quizMusicIntroSources = {
		BinaryQuiz2: "./music/BinaryQuiz2-Intro.mp3",
	};
	const quizMusicRotationModes = [
		"rotation",
		"quizHubRotation",
		"netHubRotation",
	];
	const isQuizMusicRotation = (value) =>
		quizMusicRotationModes.includes(value);
	const regularQuizMusicOptions = [
		"default",
		...quizMusicRotationModes,
		...Object.keys(quizMusicSources).filter(
			(source) => source !== "run",
		),
	];
	const secretQuizMusicOptions = [
		"run",
		"BonusTrack",
		...regularQuizMusicOptions,
	];
	const quizMusicNames = {
		default: "Course default",
		rotation: "Full Music Rotation",
		quizHubRotation: "QuizHub Music Rotation",
		netHubRotation: "NetHub Music Rotation",
		NetHubMenu: "NetHub Menu",
		run: "Run",
		BonusTrack: "Bonus Track",
		Practice1: "Binary",
		BinaryQuiz2: "Binary Quiz 2",
		Practice2: "Hexadecimal",
		CompArch: "Computer Architecture",
		CloudComp: "Cloud Computing",
		DataSci: "Data Science",
		StatisticPractice: "Statistic Practice",
		DataSciLautest: "Dr. Lau's Practice (Data Science)",
		SoftEngi: "Software Engineering",
		CompGFX: "Computer Graphics",
		CompGFXLautest: "Dr. Lau's Practice (Computer Graphics)",
		SocIndi: "Society and Individuals",
		NetHubBonus1: "NetHub Track 1",
		NetHubBonus2: "NetHub Track 2",
		NetHubBonus3: "NetHub Track 3",
		NetHubBonus4: "NetHub Track 4",
		NetHubBonus5: "NetHub Track 5",
		NetHubBonus6: "NetHub Track 6",
		NetHubBonus7: "NetHub Track 7",
		NetHubBonus8: "NetHub Track 8",
		NetHubBonus9: "NetHub Track 9",
		NetHubBonus10: "NetHub Track 10",
		NetHubBonus11: "NetHub Track 11",
	};
	const secretMode = storage.getItem("quizHubSecretMode") === "true";
	const savedQuizMusic = storage.getItem("quizHubQuizMusic");
	const textSizes = ["small", "default", "large"];
	const textSizeScales = { small: 0.8, default: 1, large: 1.25 };
	const quizThemes = ["default", "quizhub", "ai-model", "blended"];
	const sfxStyles = ["default", "quizhub", "ps2"];
	const ps2SfxSources = {
		correct: "./sfx/ps2/correct_ps2.wav",
		incorrect: "./sfx/ps2/incorrect_ps2.wav",
		highlight: "./sfx/ps2/highlight_ps2.wav",
		comboUp: "./sfx/ps2/comboup_ps2.wav",
		begin: "./sfx/ps2/quizbegin_ps2.wav",
		popup: "./sfx/ps2/popup_ps2.wav",
		select: "./sfx/ps2/quizselect_ps2.wav",
		titleEnd: "./sfx/ps2/titleend_ps2.wav",
	};
	const preferences = {
		motionMode: ["default", "minimal", "reduced"].includes(savedMotionMode)
			? savedMotionMode
			: storage.getItem("quizHubReduceMotion") === "true"
				? "reduced"
				: "default",
		answerSide:
			storage.getItem("quizHubAnswerSide") === "left" ? "left" : "right",
		clamshellMode:
			isClamshellModeAvailable() &&
			storage.getItem("quizHubClamshellMode") === "true",
		dsPuristMode: storage.getItem("quizHubDSPuristMode") === "true",
		highContrast: storage.getItem("quizHubHighContrast") === "true",
		disableLoadingAnimation:
			storage.getItem("quizHubDisableLoadingAnimation") === "true",
		secretMode,
		quizMusic: (secretMode
			? secretQuizMusicOptions
			: regularQuizMusicOptions
		).includes(savedQuizMusic)
			? savedQuizMusic
			: secretMode
				? "run"
				: "default",
		textSize: textSizes.includes(storage.getItem("quizHubTextSize"))
			? storage.getItem("quizHubTextSize")
			: "default",
		quizTheme: quizThemes.includes(storage.getItem("quizHubQuizTheme"))
			? storage.getItem("quizHubQuizTheme")
			: "default",
		sfxStyle: sfxStyles.includes(storage.getItem("quizHubSfxStyle"))
			? storage.getItem("quizHubSfxStyle")
			: "default",
		musicVolume: getSavedVolume("quizHubMusicVolume"),
		soundVolume: getSavedVolume("quizHubSoundVolume"),
	};

	let puristAudioContext = null;
	const puristRoutedMedia = new Map();
	const mediaVolumeDescriptor = Object.getOwnPropertyDescriptor(
		window.HTMLMediaElement.prototype,
		"volume",
	);
	const mediaVolumeBase = new WeakMap();
	const activeMediaVolumes = new Set();
	const mediaVolumeListeners = new WeakSet();

	function getSavedVolume(key) {
		const saved = storage.getItem(key);
		const volume = saved === null ? 1 : Number(saved);
		return Number.isFinite(volume) && volume >= 0 && volume <= 1
			? volume
			: 1;
	}

	function getMediaVolumePreference(media) {
		const source = media.currentSrc || media.src || "";
		let path = source;
		try {
			path = new URL(source, window.location.href).pathname.toLowerCase();
		} catch (error) {
			console.warn("Could not inspect media source for volume control:", error);
		}
		return /(?:^|\/)sfx\//.test(path) ||
			/\/secret\/(?:started|loading)\.mp3$/.test(path)
			? preferences.soundVolume
			: preferences.musicVolume;
	}

	function applyMediaVolume(media) {
		if (!mediaVolumeDescriptor || !mediaVolumeBase.has(media)) return;
		mediaVolumeDescriptor.set.call(
			media,
			mediaVolumeBase.get(media) *
				(puristRoutedMedia.has(media)
					? 1
					: getMediaVolumePreference(media)),
		);
	}

	function trackMediaVolume(media) {
		if (!mediaVolumeDescriptor) return;
		if (!mediaVolumeBase.has(media)) {
			mediaVolumeBase.set(media, mediaVolumeDescriptor.get.call(media));
		}
		if (!media.paused && !media.ended) activeMediaVolumes.add(media);
		if (mediaVolumeListeners.has(media)) return;
		mediaVolumeListeners.add(media);
		media.addEventListener("play", () => {
			activeMediaVolumes.add(media);
			applyMediaVolume(media);
		});
		const removeActiveMedia = () => activeMediaVolumes.delete(media);
		media.addEventListener("pause", removeActiveMedia);
		media.addEventListener("ended", removeActiveMedia);
	}

	function applyActiveMediaVolumes() {
		activeMediaVolumes.forEach((media) => {
			if (media.paused || media.ended) {
				activeMediaVolumes.delete(media);
				return;
			}
			applyMediaVolume(media);
		});
	}

	if (
		mediaVolumeDescriptor?.configurable &&
		mediaVolumeDescriptor.get &&
		mediaVolumeDescriptor.set
	) {
		Object.defineProperty(window.HTMLMediaElement.prototype, "volume", {
			...mediaVolumeDescriptor,
			get() {
				return mediaVolumeBase.has(this)
					? mediaVolumeBase.get(this)
					: mediaVolumeDescriptor.get.call(this);
			},
			set(value) {
				mediaVolumeDescriptor.set.call(this, value);
				mediaVolumeBase.set(
					this,
					mediaVolumeDescriptor.get.call(this),
				);
				trackMediaVolume(this);
				applyMediaVolume(this);
			},
		});
		const nativeCloneNode = window.HTMLMediaElement.prototype.cloneNode;
		window.HTMLMediaElement.prototype.cloneNode = function (...args) {
			const clone = nativeCloneNode.apply(this, args);
			if (mediaVolumeBase.has(this)) {
				mediaVolumeBase.set(clone, mediaVolumeBase.get(this));
				trackMediaVolume(clone);
				applyMediaVolume(clone);
			}
			return clone;
		};
	}

	function getPuristAudioContext() {
		if (puristAudioContext) return puristAudioContext;
		const AudioContextType = window.AudioContext || window.webkitAudioContext;
		if (!AudioContextType) {
			console.warn(
				"DS Purist Mode audio processing is unavailable in this browser.",
			);
			return null;
		}
		try {
			puristAudioContext = new AudioContextType({ latencyHint: "interactive" });
			return puristAudioContext;
		} catch (error) {
			console.warn(
				"Could not initialize DS Purist Mode audio processing:",
				error,
			);
			puristAudioContext = null;
			return null;
		}
	}

	function updatePuristAudioRoutes() {
		const now = puristAudioContext?.currentTime ?? 0;
		puristRoutedMedia.forEach(({ dry, loFi }) => {
			const puristEnabled = preferences.dsPuristMode;
			dry.gain.setTargetAtTime(
				puristEnabled ? 0 : preferences.soundVolume,
				now,
				0.015,
			);
			loFi.gain.setTargetAtTime(
				puristEnabled ? preferences.soundVolume : 0,
				now,
				0.015,
			);
		});
	}

	function resumePuristAudioContext(context) {
		if (context?.state !== "suspended") return;
		context.resume().catch((error) => {
			console.warn("Could not resume DS Purist Mode audio processing:", error);
		});
	}

	function routePuristMedia(media) {
		if (puristRoutedMedia.has(media)) {
			resumePuristAudioContext(puristAudioContext);
			return;
		}
		const mediaUrl = media.currentSrc || media.src;
		if (!mediaUrl) return;
		let sourceUrl;
		try {
			sourceUrl = new URL(mediaUrl, window.location.href);
		} catch (error) {
			console.warn("Could not inspect media source for DS Purist Mode:", error);
			return;
		}
		if (!/(?:^|\/)sfx\//i.test(sourceUrl.pathname)) return;
		if (sourceUrl.origin !== window.location.origin) return;
		const context = getPuristAudioContext();
		if (!context) return;
		try {
			const source = context.createMediaElementSource(media);
			const dry = context.createGain();
			const lowPass = context.createBiquadFilter();
			const quantizer = context.createWaveShaper();
			const loFi = context.createGain();
			const curve = new Float32Array(257);
			for (let index = 0; index < curve.length; index++) {
				const sample = (index * 2) / (curve.length - 1) - 1;
				curve[index] = Math.round(sample * 18) / 18;
			}
			lowPass.type = "lowpass";
			lowPass.frequency.value = 5500;
			lowPass.Q.value = 0.7;
			quantizer.curve = curve;
			quantizer.oversample = "none";
			source.connect(dry);
			dry.connect(context.destination);
			source.connect(lowPass);
			lowPass.connect(quantizer);
			quantizer.connect(loFi);
			loFi.connect(context.destination);
			puristRoutedMedia.set(media, { dry, loFi });
			applyMediaVolume(media);
			media.addEventListener(
				"ended",
				() => {
					puristRoutedMedia.delete(media);
				},
				{ once: true },
			);
			updatePuristAudioRoutes();
		} catch (error) {
			console.warn("Could not route media through DS Purist Mode:", error);
		}
		resumePuristAudioContext(context);
	}

	const nativeMediaPlay = window.HTMLMediaElement.prototype.play;
	window.HTMLMediaElement.prototype.play = function (...args) {
		trackMediaVolume(this);
		applyMediaVolume(this);
		if (root.classList.contains("ds-purist-mode")) routePuristMedia(this);
		return nativeMediaPlay.apply(this, args);
	};

	function apply() {
		root.classList.toggle(
			"motion-minimal",
			preferences.motionMode === "minimal",
		);
		root.classList.toggle(
			"reduce-motion",
			preferences.motionMode === "reduced",
		);
		root.classList.toggle("high-contrast", preferences.highContrast);
		root.classList.toggle("secret-mode", preferences.secretMode);
		root.classList.toggle("clamshell-mode", preferences.clamshellMode);
		root.classList.toggle("ds-purist-mode", preferences.dsPuristMode);
		updatePuristAudioRoutes();
		root.dataset.quizAnswerSide = preferences.answerSide;
		root.dataset.quizTextSize = preferences.textSize;
		root.style.setProperty(
			"--quiz-text-scale",
			String(textSizeScales[preferences.textSize]),
		);
		applyActiveMediaVolumes();
	}

	function update(name, value) {
		if (
			name === "motionMode" &&
			["default", "minimal", "reduced"].includes(value)
		) {
			preferences.motionMode = value;
			storage.setItem("quizHubMotionMode", value);
			storage.setItem("quizHubReduceMotion", String(value === "reduced"));
		} else if (
			name === "answerSide" &&
			(value === "left" || value === "right")
		) {
			preferences.answerSide = value;
			storage.setItem("quizHubAnswerSide", preferences.answerSide);
		} else if (name === "clamshellMode" && typeof value === "boolean") {
			preferences.clamshellMode = value;
			storage.setItem("quizHubClamshellMode", String(value));
		} else if (name === "dsPuristMode" && typeof value === "boolean") {
			preferences.dsPuristMode = value;
			storage.setItem("quizHubDSPuristMode", String(value));
			resumePuristAudioContext(puristAudioContext);
			updatePuristAudioRoutes();
		} else if (
			name === "highContrast" ||
			name === "disableLoadingAnimation" ||
			name === "secretMode" ||
			name === "soundMuted" ||
			name === "musicMuted"
		) {
			storage.setItem(storageKey(name), String(Boolean(value)));
			if (name === "highContrast") preferences.highContrast = Boolean(value);
			if (name === "disableLoadingAnimation")
				preferences.disableLoadingAnimation = Boolean(value);
			if (name === "secretMode") {
				preferences.secretMode = Boolean(value);
				if (preferences.secretMode) {
					preferences.quizMusic = "run";
					storage.setItem("quizHubQuizMusic", "run");
				} else if (preferences.quizMusic === "run") {
					preferences.quizMusic = "default";
					storage.setItem("quizHubQuizMusic", "default");
				}
			}
		} else if (
			name === "quizMusic" &&
			(value === "default" ||
				isQuizMusicRotation(value) ||
				(Object.prototype.hasOwnProperty.call(quizMusicSources, value) &&
					(value !== "run" || preferences.secretMode)))
		) {
			preferences.quizMusic = value;
			storage.setItem("quizHubQuizMusic", value);
		} else if (name === "textSize" && textSizes.includes(value)) {
			preferences.textSize = value;
			storage.setItem("quizHubTextSize", value);
		} else if (name === "quizTheme" && quizThemes.includes(value)) {
			preferences.quizTheme = value;
			storage.setItem("quizHubQuizTheme", value);
		} else if (name === "sfxStyle" && sfxStyles.includes(value)) {
			preferences.sfxStyle = value;
			storage.setItem("quizHubSfxStyle", value);
		} else if (name === "musicVolume" || name === "soundVolume") {
			if (
				typeof value !== "number" ||
				!Number.isFinite(value) ||
				value < 0 ||
				value > 1
			) {
				throw new TypeError(`Invalid QuizHub preference: ${name}`);
			}
			preferences[name] = value;
			storage.setItem(storageKey(name), String(value));
		} else {
			throw new TypeError(`Invalid QuizHub preference: ${name}`);
		}

		apply();
		window.dispatchEvent(
			new CustomEvent("quizhub:preferenceschange", {
				detail: {
					...preferences,
					soundMuted: storage.getItem(storageKey("soundMuted")) === "true",
					musicMuted: storage.getItem(storageKey("musicMuted")) === "true",
				},
			}),
		);
	}

	if (!isClamshellModeAvailable()) {
		storage.setItem("quizHubClamshellMode", "false");
	}
	clamshellDisabledMedia.addEventListener("change", (event) => {
		if (!isClamshellModeAvailable() && preferences.clamshellMode) {
			update("clamshellMode", false);
		}
	});

	function reset() {
		[
			"quizHubMotionMode",
			"quizHubReduceMotion",
			"quizHubAnswerSide",
			"quizHubClamshellMode",
			"quizHubDSPuristMode",
			"quizHubHighContrast",
			"quizHubDisableLoadingAnimation",
			"quizHubSecretMode",
			"quizHubQuizMusic",
			"quizHubTextSize",
			"quizHubQuizTheme",
			"quizHubSfxStyle",
			"quizHubMuted",
			"quizHubMusicMuted",
			"quizHubMusicVolume",
			"quizHubSoundVolume",
		].forEach((key) => storage.removeItem(key));
		preferences.motionMode = "default";
		preferences.answerSide = "right";
		preferences.clamshellMode = false;
		preferences.dsPuristMode = false;
		preferences.highContrast = false;
		preferences.disableLoadingAnimation = false;
		preferences.secretMode = false;
		preferences.quizMusic = "default";
		preferences.textSize = "default";
		preferences.quizTheme = "default";
		preferences.sfxStyle = "default";
		preferences.musicVolume = 1;
		preferences.soundVolume = 1;
		apply();
		window.dispatchEvent(
			new CustomEvent("quizhub:preferenceschange", {
				detail: {
					...preferences,
					soundMuted: false,
					musicMuted: false,
				},
			}),
		);
	}

	apply();

	window.quizHubPreferences = {
		get motionMode() {
			return preferences.motionMode;
		},
		get reduceMotion() {
			return preferences.motionMode === "reduced";
		},
		get answerSide() {
			return preferences.answerSide;
		},
		get clamshellMode() {
			return preferences.clamshellMode;
		},
		get clamshellModeAvailable() {
			return isClamshellModeAvailable();
		},
		get dsPuristMode() {
			return preferences.dsPuristMode;
		},
		get highContrast() {
			return preferences.highContrast;
		},
		get disableLoadingAnimation() {
			return preferences.disableLoadingAnimation;
		},
		get secretMode() {
			return preferences.secretMode;
		},
		get quizMusic() {
			return preferences.quizMusic;
		},
		get textSize() {
			return preferences.textSize;
		},
		get quizTheme() {
			return preferences.quizTheme;
		},
		get sfxStyle() {
			return preferences.sfxStyle;
		},
		get musicVolume() {
			return preferences.musicVolume;
		},
		get soundVolume() {
			return preferences.soundVolume;
		},
		get soundMuted() {
			return storage.getItem(storageKey("soundMuted")) === "true";
		},
		get musicMuted() {
			return storage.getItem(storageKey("musicMuted")) === "true";
		},
		setMotionMode(value) {
			update("motionMode", value);
		},
		setAnswerSide(value) {
			update("answerSide", value);
		},
		setClamshellMode(value) {
			const enabled = Boolean(value) && isClamshellModeAvailable();
			if (preferences.clamshellMode === enabled) return;
			update("clamshellMode", enabled);
			window.location.reload();
		},
		setDSPuristMode(value) {
			update("dsPuristMode", value);
		},
		setHighContrast(value) {
			update("highContrast", value);
		},
		setDisableLoadingAnimation(value) {
			update("disableLoadingAnimation", value);
		},
		setSecretMode(value) {
			update("secretMode", value);
		},
		setQuizMusic(value) {
			update("quizMusic", value);
		},
		getQuizMusicOptions() {
			const options = preferences.secretMode
				? secretQuizMusicOptions
				: regularQuizMusicOptions;
			return options.map((value) => ({
				value,
				label: quizMusicNames[value] || "Course default",
				category: isQuizMusicRotation(value)
					? "Rotation"
					: value.startsWith("NetHub")
						? "NetHub OST"
						: "QuizHub OST",
			}));
		},
		getQuizMusicName(value = preferences.quizMusic) {
			return quizMusicNames[value] || "Course default";
		},
		get isQuizMusicRotation() {
			return isQuizMusicRotation(preferences.quizMusic);
		},
		setTextSize(value) {
			update("textSize", value);
		},
		setQuizTheme(value) {
			update("quizTheme", value);
		},
		setSfxStyle(value) {
			update("sfxStyle", value);
		},
		resolveSfx(name, defaultSource, course = null) {
			const usePs2 =
				preferences.sfxStyle === "ps2" ||
				(preferences.sfxStyle === "default" && course === "CompGFX");
			const selectedSource = usePs2 ? ps2SfxSources[name] : null;
			return new URL(
				selectedSource || defaultSource,
				window.location.href,
			).toString();
		},
		resolveQuizMusic(
			defaultSource,
			selection = preferences.quizMusic,
			useAlternateTrack9 = false,
		) {
			if (this.isQuizMusicRotationValue(selection)) {
				return this.getNextQuizMusic(null, defaultSource, selection);
			}
			const selectedSource =
				selection === "NetHubBonus9" && useAlternateTrack9
					? netHubTrack9Alternate
					: quizMusicSources[selection];
			return new URL(
				selectedSource || defaultSource,
				window.location.href,
			).toString();
		},
		resolveQuizMusicIntro(selection = preferences.quizMusic) {
			const introSource = quizMusicIntroSources[selection];
			return introSource
				? new URL(introSource, window.location.href).toString()
				: null;
		},
		getQuizMusicIntroPlayCount(selection = preferences.quizMusic) {
			if (!quizMusicIntroSources[selection]) return 0;
			return selection === "CompGFXLautest" ? 2 : 1;
		},
		isQuizMusicRotationValue(value) {
			return isQuizMusicRotation(value);
		},
		getNextQuizMusic(
			currentSource,
			defaultSource,
			selection = preferences.quizMusic,
		) {
			const netHubSources = Object.entries(quizMusicSources)
				.filter(([source]) => source.startsWith("NetHub"))
				.map(([, source]) => source);
			const quizHubSources = Object.entries(quizMusicSources)
				.filter(
					([source]) =>
						source !== "run" &&
						!source.startsWith("NetHub"),
				)
				.map(([, source]) => source);
			const selectedSources =
				selection === "netHubRotation"
					? netHubSources
					: selection === "quizHubRotation"
						? [...quizHubSources, defaultSource]
						: [
								...Object.values(quizMusicSources).filter(
									(source) => source !== quizMusicSources.run,
								),
								defaultSource,
							];
			const rotationSources = [
				...new Set([
					...selectedSources.map((source) =>
						new URL(source, window.location.href).toString(),
					),
				]),
			];
			const currentUrl = currentSource
				? new URL(currentSource, window.location.href).toString()
				: "";
			const netHubTrack9Url = new URL(
				quizMusicSources.NetHubBonus9,
				window.location.href,
			).toString();
			const netHubTrack9AlternateUrl = new URL(
				netHubTrack9Alternate,
				window.location.href,
			).toString();
			const nextSources = rotationSources.filter(
				(source) =>
					source !== currentUrl &&
					!(
						(source === netHubTrack9Url ||
							source === netHubTrack9AlternateUrl) &&
						(currentUrl === netHubTrack9Url ||
							currentUrl === netHubTrack9AlternateUrl)
					),
			);
			const nextSource =
				nextSources[Math.floor(Math.random() * nextSources.length)];
			if (
				nextSource === netHubTrack9Url &&
				(selection === "rotation" || selection === "netHubRotation")
			) {
				const track9PlayCount = netHubTrack9PlayCounts.get(selection) || 0;
				netHubTrack9PlayCounts.set(selection, track9PlayCount + 1);
				return track9PlayCount === 1
					? netHubTrack9AlternateUrl
					: netHubTrack9Url;
			}
			return nextSource;
		},
		setSoundMuted(value) {
			update("soundMuted", value);
		},
		setMusicMuted(value) {
			update("musicMuted", value);
		},
		setMusicVolume(value) {
			update("musicVolume", value);
		},
		setSoundVolume(value) {
			update("soundVolume", value);
		},
		reset,
	};

})();
