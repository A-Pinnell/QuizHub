const questionBank = window.questionBank || {};
const codes = window.questionCodes || {};
const themes = window.quizThemes || {};
const resolveAssetUrl = (path) =>
	new URL(path, window.location.href).toString();
const canonicalCategory = (value) => {
	const category = Object.keys(questionBank).find(
		(key) => key.toLowerCase() === value?.toLowerCase(),
	);
	return category || value;
};

const soundFiles = {
	correct: resolveAssetUrl("./sfx/Correct.wav"),
	aiCorrect: resolveAssetUrl("./sfx/ai-correct.mp3"),
	highlight: resolveAssetUrl("./sfx/highlight.wav"),
	incorrect: resolveAssetUrl("./sfx/Incorrect.wav"),
	begin: resolveAssetUrl("./sfx/QuizBegin.wav"),
	popup: resolveAssetUrl("./sfx/Popup.wav"),
	started: resolveAssetUrl("./secret/Started.mp3"),
	comboUp: resolveAssetUrl("./sfx/ComboUp.wav"),
};

const params = new URLSearchParams(location.search);
const requestedQuiz = params.get("quiz");
const requestedCategory = canonicalCategory(params.get("category"));
const isStatisticsPracticeQuiz =
	requestedCategory === "DataSci" && requestedQuiz === "statisticsPractice";
const forceStaticQuestionOrder =
	requestedCategory === "CompGFX" && requestedQuiz === "lautest";
const isDataSciLautest =
	requestedCategory === "DataSci" && requestedQuiz === "lautest";
const originalDocumentTitle = document.title;
const clamshellViewport = window.matchMedia("(max-width: 760px)");
function isForcedMobileDisplay() {
	return (
		document.documentElement.classList.contains("dev-display-mobile") ||
		document.documentElement.classList.contains("dev-display-cover")
	);
}
function syncClamshellDocumentTitle() {
	document.title =
		window.quizHubPreferences.clamshellMode &&
		(clamshellViewport.matches || isForcedMobileDisplay())
			? "Quiz Hub DS"
			: originalDocumentTitle;
}
window.addEventListener(
	"quizhub:preferenceschange",
	syncClamshellDocumentTitle,
);
window.addEventListener(
	"quizhub:display-modechange",
	syncClamshellDocumentTitle,
);
clamshellViewport.addEventListener("change", syncClamshellDocumentTitle);
syncClamshellDocumentTitle();
const partyHost = params.get("partyHost") === "true";
let hostDisplayEnabled = params.get("hostDisplay") === "true";
const partyHostDisplay = hostDisplayEnabled && partyHost;
let hostDisplayPlayerId = params.get("hostDisplayPlayer") || "";
const hostDisplayMusicAllowed = !hostDisplayEnabled || partyHost;
const soundCache = {};
let soundsMuted = localStorage.getItem("quizHubMuted") === "true";
let activeHighlightSound = null;
Object.entries(soundFiles).forEach(([name, path]) => {
	const sound = new Audio(path);
	sound.preload = "auto";
	soundCache[name] = sound;
});

let audioUnlocked = false;
function unlockQuizAudio() {
	if (audioUnlocked) return;
	audioUnlocked = true;
	Object.values(soundCache).forEach((sound) => {
		try {
			sound.load();
			sound.muted = false;
		} catch (error) {
			console.warn("Could not unlock audio:", error);
		}
	});
	if (!musicMuted && quizMusic && quizMusic.paused) {
		startQuizMusic();
	}
	updateMeta();
}

function playSound(name, playbackRate = 1) {
	if (soundsMuted) return;
	if (
		name === "highlight" &&
		activeHighlightSound &&
		!activeHighlightSound.paused &&
		!activeHighlightSound.ended
	)
		return;
	unlockQuizAudio();
	const soundName =
		window.quizHubPreferences.secretMode &&
		["popup", "begin", "select"].includes(name)
			? "started"
			: name;
	const defaultSource = soundFiles[soundName];
	if (!defaultSource) return;
	const soundSource = window.quizHubPreferences.resolveSfx(
		soundName,
		defaultSource,
		category,
	);
	const sound =
		soundSource === defaultSource
			? soundCache[soundName].cloneNode()
			: new Audio(soundSource);
	if (name === "highlight") activeHighlightSound = sound;
	try {
		sound.currentTime = 0;
		sound.playbackRate = playbackRate;
		sound.play().catch(() => {});
	} catch (error) {
		console.warn("Could not play sound:", error);
	}
}

document.addEventListener("pointerover", (event) => {
	const button = event.target.closest("button");
	if (button && !button.contains(event.relatedTarget)) playSound("highlight");
});
document.addEventListener("pointerdown", (event) => {
	const button = event.target.closest("button");
	if (
		button &&
		!button.classList.contains("sound-toggle") &&
		!button.classList.contains("music-toggle")
	) {
		playSound("highlight");
	}
});

const soundToggle = document.getElementById("soundToggle");
function updateSoundToggle() {
	soundToggle.textContent = soundsMuted ? "🔇" : "🔊";
	soundToggle.setAttribute(
		"aria-label",
		soundsMuted ? "Unmute sounds" : "Mute sounds",
	);
	soundToggle.setAttribute("aria-pressed", String(soundsMuted));
}
soundToggle.addEventListener("click", () => {
	soundsMuted = !soundsMuted;
	localStorage.setItem("quizHubMuted", String(soundsMuted));
	unlockQuizAudio();
	updateSoundToggle();
});
updateSoundToggle();

let musicMuted = localStorage.getItem("quizHubMusicMuted") === "true";
const musicToggle = document.getElementById("musicToggle");
const requestedMusicCategory = canonicalCategory(
	new URLSearchParams(location.search).get("category"),
);
const quizMusicFile = forceStaticQuestionOrder
	? resolveAssetUrl("./music/Challenge.mp3")
	: isStatisticsPracticeQuiz
		? resolveAssetUrl("./music/Trial_Setup.mp3")
		: requestedMusicCategory === "DataSci"
			? resolveAssetUrl("./music/DataSciMusic.wav")
			: requestedMusicCategory === "Practice1"
				? resolveAssetUrl("./music/BinaryTrack.wav")
				: requestedMusicCategory === "Practice2"
					? resolveAssetUrl("./music/HexadecimalTrack.wav")
					: requestedMusicCategory === "CloudComp"
						? resolveAssetUrl("./music/CloudCompMusic.wav")
						: requestedMusicCategory === "SoftEngi"
							? resolveAssetUrl("./music/SoftEngiMusic.wav")
							: requestedMusicCategory === "CompGFX"
								? resolveAssetUrl("./music/CompGFXMusic.wav")
								: requestedMusicCategory === "SocIndi"
									? resolveAssetUrl("./music/SocIndiMusic.wav")
									: resolveAssetUrl("./music/QuizMusic.wav");
let quizMusicDefaultSource = quizMusicFile;
const netHubQuizMusic = window.quizHubNetHubQuiz?.music;
function resolveQuizMusicSource() {
	if (netHubQuizMusic?.upload?.sourceUrl) {
		return netHubQuizMusic.upload.sourceUrl;
	}
	if (netHubQuizMusic?.upload?.data) return netHubQuizMusic.upload.data;
	if (netHubQuizMusic?.upload) return "";
	if (typeof netHubQuizMusic?.track === "string") {
		return window.quizHubPreferences.resolveQuizMusic(
			quizMusicDefaultSource,
			netHubQuizMusic.track,
		);
	}
	return window.quizHubPreferences.resolveQuizMusic(quizMusicDefaultSource);
}
const quizMusic = isDataSciLautest
	? new Audio()
	: netHubQuizMusic?.upload && !netHubQuizMusic.upload.data
		? new Audio()
		: new Audio(resolveQuizMusicSource());
let quizMusicIntroMainSource = null;
let quizMusicIntroPlaysRemaining = 0;
let quizMusicIntroLastTime = 0;
const initialQuizMusicSelection =
	typeof netHubQuizMusic?.track === "string"
		? netHubQuizMusic.track
		: window.quizHubPreferences.quizMusic;
if (!netHubQuizMusic?.upload) {
	const introSource = window.quizHubPreferences.resolveQuizMusicIntro(
		initialQuizMusicSelection,
	);
	if (introSource) {
		quizMusicIntroMainSource = resolveQuizMusicSource();
		quizMusicIntroPlaysRemaining =
			window.quizHubPreferences.getQuizMusicIntroPlayCount(
				initialQuizMusicSelection,
			);
		quizMusic.src = introSource;
	}
}
const isPreloadedQuiz = window.self !== window.top;
let quizMusicPending = false;
let netHubMusicLoadStarted = false;
let lautestQuizMusicStarted = false;
let dataSciLautestMusicStarted = false;
let hostDisplayMusicChangeGeneration = 0;
let hostDisplayMusicConfirmSound = null;
let hostDisplayMusicLocalSelection = null;
let lautestLoopContext = null;
const lautestLoopBuffers = new Map();
let lautestLoopSource = null;
let lautestLoopSourceUrl = "";
let lautestLoopGeneration = 0;
quizMusic.loop =
	!quizMusicIntroMainSource &&
	(Boolean(netHubQuizMusic) || !window.quizHubPreferences.isQuizMusicRotation);
quizMusic.volume = 0.45 * (netHubQuizMusic?.upload ? 10 ** (-12 / 20) : 1);
function updateMusicToggle() {
	musicToggle.textContent = musicMuted ? "♫̸" : "♫";
	musicToggle.disabled = false;
	musicToggle.setAttribute(
		"aria-label",
		musicMuted ? "Unmute music" : "Mute music",
	);
	musicToggle.setAttribute("aria-pressed", String(musicMuted));
}
function applyQuizMusicSelection(
	shouldPlay,
	reshuffle,
	selection,
	useAlternateTrack9 = false,
) {
	if (isDataSciLautest && !dataSciLautestMusicStarted) return;
	const mainSource =
		reshuffle && window.quizHubPreferences.isQuizMusicRotation
			? window.quizHubPreferences.getNextQuizMusic(
					quizMusic.currentSrc || quizMusic.src,
					quizMusicDefaultSource,
				)
			: netHubQuizMusic?.track
				? resolveQuizMusicSource()
				: window.quizHubPreferences.resolveQuizMusic(
						quizMusicDefaultSource,
						selection,
						useAlternateTrack9,
					);
	quizMusicIntroMainSource = reshuffle
		? null
		: window.quizHubPreferences.resolveQuizMusicIntro(selection);
	quizMusicIntroPlaysRemaining = reshuffle
		? 0
		: window.quizHubPreferences.getQuizMusicIntroPlayCount(selection);
	quizMusic.src = quizMusicIntroMainSource || mainSource;
	quizMusicIntroLastTime = 0;
	quizMusic.load();
	if (shouldPlay) startQuizMusic();
}
window.QuizHubMusicPicker.attach({
	button: document.getElementById("quizMusicCycle"),
	isSoundEnabled: () => !soundsMuted,
	isMusicEnabled: () => !musicMuted,
	onSelectionStart() {
		if (forceStaticQuestionOrder) stopLautestLoopingMusic();
		else {
			quizMusic.pause();
			quizMusicPending = false;
		}
	},
	onTrackSelected(shouldPlay, reshuffle, selection, useAlternateTrack9) {
		if (
			networkPartyActive &&
			hostDisplayEnabled &&
			(partyHost || hostDisplayAnswerer) &&
			partyConnection
		) {
			const localSelection = {
				selection,
				reshuffle,
				useAlternateTrack9,
			};
			if (partyHostDisplay) hostDisplayMusicLocalSelection = localSelection;
			partyConnection
				.send({
					type: "host-display-music",
					code: partyRoomCode,
					selection,
					reshuffle,
					useAlternateTrack9,
				})
				.catch((error) => {
					if (partyHostDisplay) hostDisplayMusicLocalSelection = null;
					setupError.textContent = `Could not change the Host Display music: ${error.message}`;
				});
			return;
		}
		applyQuizMusicSelection(
			shouldPlay,
			reshuffle,
			selection,
			useAlternateTrack9,
		);
	},
});
if (netHubQuizMusic) {
	document.getElementById("quizMusicCycle").hidden = true;
}
function applyHostDisplayMusicChange(message, playConfirmation) {
	const generation = ++hostDisplayMusicChangeGeneration;
	if (hostDisplayMusicConfirmSound) {
		hostDisplayMusicConfirmSound.pause();
		hostDisplayMusicConfirmSound = null;
	}
	if (forceStaticQuestionOrder) stopLautestLoopingMusic();
	else {
		quizMusic.pause();
		quizMusicPending = false;
	}
	const applySelection = () => {
		if (generation !== hostDisplayMusicChangeGeneration) return;
		hostDisplayMusicConfirmSound = null;
		applyQuizMusicSelection(
			!musicMuted,
			message.reshuffle,
			message.selection,
			message.useAlternateTrack9,
		);
	};
	if (!playConfirmation || soundsMuted) {
		applySelection();
		return;
	}
	const confirmSound = new Audio(resolveAssetUrl("./sfx/Confirm.wav"));
	hostDisplayMusicConfirmSound = confirmSound;
	confirmSound.preload = "auto";
	confirmSound.volume = 0.55;
	confirmSound.addEventListener("ended", applySelection, { once: true });
	confirmSound.addEventListener("error", applySelection, { once: true });
	confirmSound.play().catch((error) => {
		console.warn(
			"Could not play the Host Display music confirmation sound:",
			error,
		);
		applySelection();
	});
}
function startQuizMusic() {
	if (isPreloadedQuiz || musicMuted || !hostDisplayMusicAllowed) return;
	if (isDataSciLautest && !dataSciLautestMusicStarted) return;
	if (
		netHubQuizMusic?.upload &&
		!netHubQuizMusic.upload.data &&
		!netHubQuizMusic.upload.sourceUrl
	) {
		if (netHubMusicLoadStarted) return;
		netHubMusicLoadStarted = true;
		const musicPromise = window.quizHubNetHubMusicPromise;
		if (!musicPromise) {
			netHubMusicLoadStarted = false;
			console.error(
				"Could not load saved quiz music: no storage request was started.",
			);
			return;
		}
		musicPromise
			.then(() => {
				if (musicMuted || !hostDisplayMusicAllowed) {
					netHubMusicLoadStarted = false;
					return;
				}
				quizMusic.src = resolveQuizMusicSource();
				quizMusic.load();
				startQuizMusic();
			})
			.catch((error) => {
				console.error("Could not load saved quiz music:", error);
				netHubMusicLoadStarted = false;
				setupError.textContent = `Could not load uploaded quiz music: ${error.message}`;
			});
		return;
	}
	quizMusic.loop =
		quizMusicIntroMainSource && quizMusicIntroPlaysRemaining > 1
			? true
			: Boolean(netHubQuizMusic) ||
				!window.quizHubPreferences.isQuizMusicRotation;
	if (
		forceStaticQuestionOrder &&
		!window.quizHubPreferences.isQuizMusicRotation &&
		!quizMusicIntroMainSource
	) {
		startLautestLoopingMusic();
		return;
	}
	quizMusic
		.play()
		.then(() => {
			quizMusicPending = false;
		})
		.catch(() => {
			quizMusicPending = true;
		});
}
quizMusic.addEventListener("timeupdate", () => {
	if (!quizMusicIntroMainSource || !quizMusic.loop) {
		quizMusicIntroLastTime = quizMusic.currentTime;
		return;
	}
	const currentTime = quizMusic.currentTime;
	if (currentTime < quizMusicIntroLastTime - 0.25) {
		quizMusicIntroPlaysRemaining--;
		quizMusic.loop = quizMusicIntroPlaysRemaining > 1;
	}
	quizMusicIntroLastTime = currentTime;
});
quizMusic.addEventListener("ended", () => {
	if (quizMusicIntroMainSource) {
		if (quizMusicIntroPlaysRemaining > 1) {
			quizMusicIntroPlaysRemaining--;
			quizMusic.currentTime = 0;
			startQuizMusic();
			return;
		}
		quizMusic.src = quizMusicIntroMainSource;
		quizMusicIntroMainSource = null;
		quizMusicIntroPlaysRemaining = 0;
		quizMusicIntroLastTime = 0;
		quizMusic.loop =
			Boolean(netHubQuizMusic) ||
			!window.quizHubPreferences.isQuizMusicRotation;
		quizMusic.load();
		startQuizMusic();
		return;
	}
	if (netHubQuizMusic || !window.quizHubPreferences.isQuizMusicRotation) return;
	quizMusic.src = window.quizHubPreferences.getNextQuizMusic(
		quizMusic.currentSrc || quizMusic.src,
		quizMusicDefaultSource,
	);
	quizMusic.load();
	startQuizMusic();
});
async function startLautestLoopingMusic() {
	if (musicMuted || !hostDisplayMusicAllowed) return;
	const AudioContextClass = window.AudioContext || window.webkitAudioContext;
	if (!AudioContextClass) {
		quizMusic.play().catch((error) => {
			console.error("Could not play Dr. Lau's Practice music:", error);
			quizMusicPending = true;
		});
		return;
	}

	const sourceUrl = quizMusic.src;
	if (!lautestLoopSource || lautestLoopSourceUrl !== sourceUrl) {
		quizMusic
			.play()
			.then(() => {
				quizMusicPending = false;
			})
			.catch(() => {
				quizMusicPending = true;
			});
	}

	try {
		const generation = ++lautestLoopGeneration;
		lautestLoopContext ||= new AudioContextClass();
		const resume = lautestLoopContext.resume();
		let bufferPromise = lautestLoopBuffers.get(sourceUrl);
		if (!bufferPromise) {
			bufferPromise = fetch(sourceUrl)
				.then((response) => {
					if (!response.ok)
						throw new Error(
							`Music request failed with status ${response.status}`,
						);
					return response.arrayBuffer();
				})
				.then((data) => lautestLoopContext.decodeAudioData(data));
			lautestLoopBuffers.set(sourceUrl, bufferPromise);
		}
		const [buffer] = await Promise.all([bufferPromise, resume]);
		if (
			generation !== lautestLoopGeneration ||
			musicMuted ||
			sourceUrl !== quizMusic.src
		)
			return;
		if (lautestLoopSource && lautestLoopSourceUrl === sourceUrl) return;
		if (lautestLoopSource) lautestLoopSource.stop();

		const source = lautestLoopContext.createBufferSource();
		const gain = lautestLoopContext.createGain();
		source.buffer = buffer;
		source.loop = true;
		gain.gain.value = quizMusic.volume;
		source.connect(gain);
		gain.connect(lautestLoopContext.destination);
		const offset = quizMusic.paused
			? 0
			: quizMusic.currentTime % buffer.duration;
		source.start(0, offset);
		lautestLoopSource = source;
		lautestLoopSourceUrl = sourceUrl;
		quizMusic.pause();
		quizMusicPending = false;
	} catch (error) {
		if (musicMuted) return;
		console.error("Could not start seamless Dr. Lau's Practice music:", error);
		quizMusicPending = true;
		quizMusic.play().catch((fallbackError) => {
			console.error("Could not play Dr. Lau's Practice music:", fallbackError);
		});
	}
}
function stopLautestLoopingMusic() {
	lautestLoopGeneration++;
	if (lautestLoopSource) {
		lautestLoopSource.stop();
		lautestLoopSource = null;
		lautestLoopSourceUrl = "";
	}
	quizMusic.pause();
	quizMusicPending = false;
}
function startLautestQuizMusic() {
	if (!forceStaticQuestionOrder || lautestQuizMusicStarted) return;
	lautestQuizMusicStarted = true;
	stopLautestLoopingMusic();
	quizMusicDefaultSource = resolveAssetUrl("./music/Challenge.mp3");
	const mainSource = window.quizHubPreferences.resolveQuizMusic(
		quizMusicDefaultSource,
	);
	quizMusicIntroMainSource = window.quizHubPreferences.resolveQuizMusicIntro();
	quizMusicIntroPlaysRemaining =
		window.quizHubPreferences.getQuizMusicIntroPlayCount();
	quizMusic.src = quizMusicIntroMainSource || mainSource;
	quizMusicIntroLastTime = 0;
	quizMusic.load();
	quizMusicPending = true;
	startQuizMusic();
}
function startDataSciLautestMusic() {
	if (!isDataSciLautest || dataSciLautestMusicStarted) return;
	dataSciLautestMusicStarted = true;
	quizMusicDefaultSource = resolveAssetUrl("./music/Challenge2.mp3");
	quizMusic.src = window.quizHubPreferences.resolveQuizMusic(
		quizMusicDefaultSource,
	);
	quizMusic.load();
	startQuizMusic();
}
function startStatisticsPracticeMusic() {
	if (!isStatisticsPracticeQuiz) return;
	quizMusicDefaultSource = resolveAssetUrl("./music/Trial_Quiz.mp3");
	quizMusic.src = window.quizHubPreferences.resolveQuizMusic(
		quizMusicDefaultSource,
	);
	quizMusic.load();
	startQuizMusic();
}
musicToggle.addEventListener("click", () => {
	musicMuted = !musicMuted;
	localStorage.setItem("quizHubMusicMuted", String(musicMuted));
	unlockQuizAudio();
	if (musicMuted) {
		if (forceStaticQuestionOrder) stopLautestLoopingMusic();
		else quizMusic.pause();
	} else {
		startQuizMusic();
	}
	updateMusicToggle();
});
updateMusicToggle();
startQuizMusic();
document.addEventListener("pointerdown", unlockQuizAudio, { capture: true });
document.addEventListener("touchstart", unlockQuizAudio, {
	capture: true,
	passive: true,
});
document.addEventListener("click", unlockQuizAudio, { capture: true });
document.addEventListener("keydown", unlockQuizAudio, { capture: true });
window.addEventListener("pageshow", startQuizMusic);
document.addEventListener("visibilitychange", () => {
	if (document.visibilityState === "visible") startQuizMusic();
});

const mixedStudyActive =
	requestedCategory === "MixedStudy" && requestedQuiz === "mixed";
let mixedStudyConfigError = "";
let requestedMixedSources = null;
if (mixedStudyActive) {
	try {
		requestedMixedSources = window.QuizHubMixedStudy.normalizeSources(
			JSON.parse(params.get("mixedSources") || "null"),
		);
	} catch (error) {
		mixedStudyConfigError = error.message;
	}
}
const partyRoomCode = (params.get("partyRoom") || "").toUpperCase();
const partyPlayerId = params.get("partyPlayer") || "";
const networkPartyActive =
	/^[A-Z]{4}$/.test(partyRoomCode) &&
	Boolean(partyPlayerId) &&
	!window.quizHubOfflineTestMode;
if (networkPartyActive) {
	const roomCodeBadge = document.createElement("div");
	roomCodeBadge.className = "party-room-code-badge";
	roomCodeBadge.setAttribute("role", "group");
	roomCodeBadge.setAttribute("aria-label", "Party room code");
	const roomCodeLabel = document.createElement("span");
	roomCodeLabel.textContent = "ROOM CODE";
	const roomCodeText = document.createElement("strong");
	roomCodeText.textContent = partyRoomCode;
	roomCodeBadge.append(roomCodeLabel, roomCodeText);
	document.body.appendChild(roomCodeBadge);
}
let competitionBountyBadge = null;
let competitionBountyDismissed = false;
if (networkPartyActive) {
	competitionBountyBadge = document.createElement("aside");
	competitionBountyBadge.className = "competition-bounty-badge";
	competitionBountyBadge.setAttribute("aria-live", "polite");
	competitionBountyBadge.hidden = true;
	document.body.appendChild(competitionBountyBadge);
}
let hostDisplayAnswerer =
	hostDisplayEnabled && partyPlayerId === hostDisplayPlayerId;
let canControlPartyQuiz =
	partyHost || (networkPartyActive && hostDisplayAnswerer);
function syncHostDisplayControls(room) {
	if (!room) return;
	hostDisplayEnabled = room.hostDisplay === true;
	hostDisplayPlayerId = hostDisplayEnabled
		? room.hostDisplayPlayerId || ""
		: "";
	hostDisplayAnswerer =
		hostDisplayEnabled && partyPlayerId === hostDisplayPlayerId;
	canControlPartyQuiz =
		partyHost || (networkPartyActive && hostDisplayAnswerer);
	document.body.classList.toggle(
		"host-display-answerer",
		hostDisplayEnabled && !partyHost,
	);
	document.body.classList.toggle(
		"host-display-player-screen",
		hostDisplayEnabled && !partyHost,
	);
	document.body.classList.toggle("host-display-player", hostDisplayAnswerer);
	const quizMusicButton = document.getElementById("quizMusicCycle");
	quizMusicButton.hidden =
		networkPartyActive && hostDisplayEnabled
			? !partyHost && !hostDisplayAnswerer
			: Boolean(netHubQuizMusic);
	if (networkPartyActive && !partyHost) {
		skipButton.hidden = !hostDisplayAnswerer;
		nextButton.hidden = !hostDisplayAnswerer;
		quitButton.hidden = false;
		quitButton.textContent = hostDisplayAnswerer ? "END QUIZ" : "LEAVE GAME";
		quitButton.setAttribute(
			"aria-label",
			hostDisplayAnswerer ? "End quiz" : "Leave game",
		);
	}
	const controls = nextButton.closest(".controls");
	if (controls) {
		if (hostDisplayAnswerer) {
			controls.style.setProperty("display", "grid", "important");
		} else {
			controls.style.removeProperty("display");
			controls.style.removeProperty("grid-template-columns");
		}
	}
}
const defaultCategory = Object.keys(questionBank)[0] || "CompArch";
const category =
	requestedCategory &&
	(questionBank[requestedCategory] ||
		codes[requestedCategory] ||
		mixedStudyActive)
		? requestedCategory
		: defaultCategory;
const requestedPartyQuizTheme = params.get("partyQuizTheme");
const selectedQuizTheme =
	window.quizHubNetHubQuiz &&
	["default", "quizhub", "ai-model", "blended"].includes(
		window.quizHubNetHubQuiz.theme,
	)
		? window.quizHubNetHubQuiz.theme
		: hostDisplayEnabled &&
			  ["default", "quizhub", "ai-model", "blended"].includes(
					requestedPartyQuizTheme,
			  )
			? requestedPartyQuizTheme
			: window.quizHubPreferences.quizTheme;
const activeQuizTheme = mixedStudyActive
	? "quizhub"
	: selectedQuizTheme === "default"
		? category === "SoftEngi"
			? "ai-model"
			: category === "CompGFX"
				? "blended"
				: "quizhub"
		: selectedQuizTheme;
const courseQuizCatalog = window.QuizHubDevScenes.quizCatalog;
const courseFinalExamQuiz = (courseQuizCatalog[category] || []).find(
	(quiz) => quiz.id === "finalExam",
);
const isCourseFinalExam =
	requestedQuiz === "finalExam" &&
	Array.isArray(courseFinalExamQuiz?.focusSections);
const courseFinalExamSections = isCourseFinalExam
	? courseFinalExamQuiz.focusSections.filter((section) =>
			Array.isArray(questionBank[category]?.finalExam?.[section.id]),
		)
	: [];
const socIndiReviewKey =
	requestedQuiz === "reviewQuiz"
		? "review"
		: ["review2", "review2Quiz"].includes(requestedQuiz)
			? "review2"
			: null;
const socIndiReviewSections =
	category === "SocIndi" &&
	socIndiReviewKey &&
	questionBank.SocIndi &&
	questionBank.SocIndi[socIndiReviewKey] &&
	!Array.isArray(questionBank.SocIndi[socIndiReviewKey])
		? questionBank.SocIndi[socIndiReviewKey]
		: null;
const availableReviewSections = socIndiReviewSections
	? Object.keys(socIndiReviewSections)
	: courseFinalExamSections.map((section) => section.id);
const hasSelectableReviewSections =
	Boolean(socIndiReviewSections) || courseFinalExamSections.length > 0;
const sectionFocusTitle = isCourseFinalExam
	? "slide content"
	: "review sections";
const requestedReviewSections = params.get("reviewSections");
let selectedReviewSections =
	requestedReviewSections === null
		? [...availableReviewSections]
		: [
				...new Set(
					requestedReviewSections
						.split(",")
						.filter((section) => availableReviewSections.includes(section)),
				),
			];
const requestedTimeLimit = params.get("timeLimit");
const requestedQuestionTimeLimit = Number.parseInt(
	params.get("questionTimeLimit"),
	10,
);
const initialQuestionTimeLimit =
	Number.isInteger(requestedQuestionTimeLimit) &&
	requestedQuestionTimeLimit >= 1 &&
	requestedQuestionTimeLimit <= 60
		? requestedQuestionTimeLimit
		: null;

function resolveQuestionBank(
	course,
	quizId = null,
	bankSource = questionBank,
	requireExactQuiz = false,
) {
	const source = bankSource[course];
	if (Array.isArray(source)) {
		return requireExactQuiz && quizId ? [] : source;
	}
	if (!source || typeof source !== "object") return [];

	if (quizId && Array.isArray(source[quizId])) return source[quizId];

	if (quizId === "textbookQuiz") {
		return Array.isArray(source.textbook)
			? source.textbook
			: Array.isArray(source.textbookQuestions)
				? source.textbookQuestions
				: [];
	}

	if (quizId === "reviewQuiz") {
		return Array.isArray(source.review)
			? source.review
			: source.review && typeof source.review === "object"
				? Object.values(source.review).flat()
				: Array.isArray(source.reviewQuestions)
					? source.reviewQuestions
					: [];
	}

	if (requireExactQuiz && quizId) return [];

	return Array.isArray(source.review)
		? source.review
		: Array.isArray(source.textbook)
			? source.textbook
			: Object.values(source).find(Array.isArray) || [];
}

function getSelectedQuestionBank(
	bankSource = questionBank,
	requireExactQuiz = false,
) {
	if (courseFinalExamSections.length) {
		return selectedReviewSections.flatMap(
			(section) => bankSource[category]?.finalExam?.[section] || [],
		);
	}
	if (!socIndiReviewSections) {
		return resolveQuestionBank(
			category,
			requestedQuiz,
			bankSource,
			requireExactQuiz,
		);
	}
	const reviewSections = bankSource.SocIndi?.[socIndiReviewKey];
	if (!reviewSections || Array.isArray(reviewSections)) return [];
	return selectedReviewSections.flatMap(
		(section) => reviewSections[section] || [],
	);
}

function getConfiguredQuestionBank(bankSource, requireExactQuiz = false) {
	const selectedBank = mixedStudyActive
		? window.QuizHubMixedStudy.buildQuestionBank(
				bankSource,
				requestedMixedSources,
			)
		: getSelectedQuestionBank(bankSource, requireExactQuiz);
	return isStatisticsPracticeQuiz
		? selectedBank.filter((question) =>
				selectedStatisticsPracticeSections.has(question.interaction.section),
			)
		: selectedBank;
}

let bank = [];
if (mixedStudyActive && !mixedStudyConfigError) {
	try {
		bank = window.QuizHubMixedStudy.buildQuestionBank(
			questionBank,
			requestedMixedSources,
		);
	} catch (error) {
		mixedStudyConfigError = error.message;
	}
} else if (!mixedStudyActive) {
	bank = getSelectedQuestionBank();
}
let usingQuickPlayBank = false;
const statisticsPracticeAllQuestions = isStatisticsPracticeQuiz ? bank : [];
const statisticsPracticeSectionNames = {
	"central-tendency": "Central tendency",
	spread: "Spread and variability",
	correlation: "Correlation",
	frequency: "Frequency distributions",
	skewness: "Skewness",
	"normalized-data": "Normalized data",
};
let selectedStatisticsPracticeSections = new Set(
	[
		...document.querySelectorAll(
			"#statisticsPracticeFocus input[type='checkbox']:checked",
		),
	].map((input) => input.value),
);
if (isStatisticsPracticeQuiz) {
	bank = statisticsPracticeAllQuestions.filter((question) =>
		selectedStatisticsPracticeSections.has(question.interaction.section),
	);
}
const rawMiniQuestions = params.get("miniQuestions");
const customQuestionSequence = rawMiniQuestions
	? rawMiniQuestions
			.split(",")
			.map((value) => Number.parseInt(value, 10))
			.filter((value) => Number.isInteger(value) && value >= 0)
	: [];
const miniQuizMode =
	params.get("miniQuiz") === "true" || customQuestionSequence.length > 0;
const partyModeRequested =
	params.get("partyMode") === "true" || networkPartyActive;
const hasMultiPartQuestions = bank.some((question) =>
	window.QuizHubMultiPart.isQuestion(question),
);
const supportsQuestionPresentation =
	!partyModeRequested &&
	(window.quizHubNetHubQuiz?.allowShortAnswer === true ||
		(["CompArch", "CloudComp"].includes(category) &&
			requestedQuiz === "test1") ||
		(["DataSci", "CompGFX"].includes(category) &&
			["test1", "lautest"].includes(requestedQuiz)));
const supportsWordMatchPresentation =
	(!partyModeRequested || networkPartyActive) &&
	["CompArch", "CloudComp"].includes(category) &&
	requestedQuiz === "finalExam";
const supportsMultiPartScoring = !partyModeRequested && hasMultiPartQuestions;
let partyPlayers = [];
const partyPlayerLeaveTimers = new Map();
let partyConfigError = "";
let partyHideLockedAnswers = false;
let partyShowPlayerScores = true;
let partyCompetitionMode = false;
let competitionDecisionLocked = false;
let competitionDecisionPending = false;
let competitionPowerupPending = false;
let competitionPointsToastTimer = null;
let competitionWordMatchToastTimer = null;
let competitionRemovedAnswers = [];
let competitionAnsweredPlayerIds = new Set();
let competitionRevealedPlayers = false;
let competitionRoomSnapshot = null;
let networkAnswerPending = false;
let networkWrittenDraftTimer = null;
let networkWrittenDraftPendingText = "";
let networkWrittenDrafts = new Map();
let competitionIceyTimeout = null;
let competitionCaptchaChallengeId = null;
let competitionCaptchaPuzzleId = null;
let competitionCaptchaNumber = 0;
let competitionCaptchaCompletedCount = 0;
let competitionCaptchaTargetSymbol = "";
let competitionCaptchaTiles = [];
let competitionCaptchaDeadline = null;
let competitionCaptchaTimer = null;
let competitionCaptchaRequestPending = false;
let competitionCaptchaSubmitting = false;
if (partyModeRequested) {
	try {
		const savedPartyPlayers = JSON.parse(
			sessionStorage.getItem("quizHubPartyPlayers") || "null",
		);
		if (
			!Array.isArray(savedPartyPlayers) ||
			savedPartyPlayers.length < 2 ||
			savedPartyPlayers.length > 50
		) {
			throw new Error(
				"Party mode needs between two and fifty player profiles.",
			);
		}
		partyPlayers = savedPartyPlayers.map((player, index) => ({
			id:
				typeof player.id === "string" && player.id
					? player.id
					: `player-${index + 1}`,
			name:
				typeof player.name === "string" && player.name.trim()
					? player.name.trim().slice(0, 48)
					: `Player ${index + 1}`,
			color:
				typeof player.color === "string" && /^#[0-9a-f]{6}$/i.test(player.color)
					? player.color
					: "#4688e8",
			photo:
				typeof player.photo === "string" &&
				player.photo.startsWith("data:image/")
					? player.photo
					: "",
			score: 0,
			overallScore: 0,
		}));
		const partySetup = JSON.parse(
			sessionStorage.getItem("quizHubPartySetup") || "null",
		);
		partyHideLockedAnswers = partySetup?.hideLockedAnswers === true;
	} catch (error) {
		partyConfigError = error.message;
	}
}
const partyModeActive =
	partyModeRequested && (partyPlayers.length >= 2 || networkPartyActive);
if (networkPartyActive && hostDisplayEnabled && !partyHost) {
	document.body.classList.add("host-display-answerer");
	document.body.classList.add("host-display-player-screen");
}
if (networkPartyActive && hostDisplayAnswerer) {
	document.body.classList.add("host-display-player");
}
if (networkPartyActive && partyPlayers.length < 2) {
	partyConfigError = "The shared player list could not be loaded.";
}
let partyTurns = [];
let partyChoices = [];
let partyHistory = [];
let partyCurrentPlayer = null;
let partyTurnAnimating = false;
let partyTurnAnimation = null;
let partyTurnTimer = null;
let partyTurnToken = 0;
const partyConnection = networkPartyActive
	? new window.QuizHubPartyClient()
	: null;
let partyConnectionReady = false;
let partyStartPending = false;
let skipQuestionPending = false;

const netHubThemePalettes = {
	quizhub: themes.CompArch,
	"ai-model": themes.SoftEngi,
	blended: themes.CompGFX,
	default: themes[category] || themes.Default,
};
const theme = (window.quizHubNetHubQuiz
	? netHubThemePalettes[window.quizHubNetHubQuiz.theme]
	: themes[category]) ||
	themes.CompArch || {
		pageBg: "#6f7d86",
		visualBg: "#348ac0",
		courseText: "#0e426c",
		questionText: "#0e426c",
		panelBg: "#6f7d86",
		panelBorder: "#91a4bf",
		buttonBg: "#b9bec0",
		buttonAccent: "#7a1731",
		success: "#39c85a",
		danger: "#d94b4b",
	};

const root = document.documentElement;
root.style.setProperty("--quiz-page-bg", theme.pageBg);
root.style.setProperty("--quiz-visual-bg", theme.visualBg);
root.style.setProperty("--quiz-course-text", theme.courseText);
root.style.setProperty("--quiz-question-text", theme.questionText);
root.style.setProperty("--quiz-hud-text", theme.hudText || "#111111");
root.style.setProperty("--quiz-panel-bg", theme.panelBg);
root.style.setProperty("--quiz-panel-border", theme.panelBorder);
root.style.setProperty("--quiz-button-bg", theme.buttonBg);
root.style.setProperty("--quiz-button-accent", theme.buttonAccent);
root.style.setProperty("--quiz-success-color", theme.success);
root.style.setProperty("--quiz-danger-color", theme.danger);

const courseCode = document.getElementById("courseCode");
const answersEl = document.getElementById("answers");
const competitionControls = document.getElementById("competitionControls");
const competitionCharge = document.getElementById("competitionCharge");
const competitionChargeText = document.getElementById("competitionChargeText");
const competitionPowerupsButton = document.getElementById(
	"competitionPowerupsButton",
);
const competitionPowerupsDialog = document.getElementById(
	"competitionPowerupsDialog",
);
const competitionPowerupsBalance = document.getElementById(
	"competitionPowerupsBalance",
);
const competitionActivePowerups = document.getElementById(
	"competitionActivePowerups",
);
const competitionCaptchaOverlay = document.getElementById(
	"competitionCaptchaOverlay",
);
const competitionCaptchaPrompt = document.getElementById(
	"competitionCaptchaPrompt",
);
const competitionCaptchaTimerText = document.getElementById(
	"competitionCaptchaTimer",
);
const competitionCaptchaGrid = document.getElementById(
	"competitionCaptchaGrid",
);
const competitionCaptchaStatus = document.getElementById(
	"competitionCaptchaStatus",
);
const competitionCaptchaVerify = document.getElementById(
	"competitionCaptchaVerify",
);
const competitionPointsToast = document.getElementById(
	"competitionPointsToast",
);
const competitionWordMatchToast = document.getElementById(
	"competitionWordMatchToast",
);
const competitionPowerupCatalog = document.getElementById(
	"competitionPowerupCatalog",
);
const competitionWager = document.getElementById("competitionWager");
const competitionAllIn = document.getElementById("competitionAllIn");
const competitionStatus = document.getElementById("competitionStatus");
const competitionTargetDialog = document.getElementById(
	"competitionTargetDialog",
);
const competitionTargetChoices = document.getElementById(
	"competitionTargetChoices",
);
const competitionTargetTitle = document.getElementById(
	"competitionTargetTitle",
);
const competitionPowerupConfirm = document.getElementById(
	"competitionPowerupConfirm",
);
const competitionThiefAmount = document.getElementById(
	"competitionThiefAmount",
);
const competitionThiefPoints = document.getElementById(
	"competitionThiefPoints",
);
const competitionThiefLimit = document.getElementById("competitionThiefLimit");
const competitionThiefCost = document.getElementById("competitionThiefCost");
const competitionBountyOptions = document.getElementById(
	"competitionBountyOptions",
);
const competitionAnnouncement = document.createElement("div");
competitionAnnouncement.className = "competition-announcement";
competitionAnnouncement.setAttribute("role", "status");
competitionAnnouncement.setAttribute("aria-live", "polite");
competitionAnnouncement.hidden = true;
document.body.appendChild(competitionAnnouncement);
let competitionAnnouncementTimeout = null;
function showCompetitionAnnouncement(text) {
	competitionAnnouncement.textContent = text;
	competitionAnnouncement.hidden = false;
	if (competitionAnnouncementTimeout !== null) {
		clearTimeout(competitionAnnouncementTimeout);
	}
	competitionAnnouncementTimeout = setTimeout(() => {
		competitionAnnouncement.hidden = true;
		competitionAnnouncementTimeout = null;
	}, 5000);
}
function renderCompetitionBounty(bounties) {
	if (!competitionBountyBadge) return;
	const activeBounties = Array.isArray(bounties)
		? bounties
		: bounties
			? [bounties]
			: [];
	if (!activeBounties.length) {
		competitionBountyDismissed = false;
		competitionBountyBadge.hidden = true;
		competitionBountyBadge.replaceChildren();
		return;
	}
	if (competitionBountyDismissed) {
		competitionBountyBadge.hidden = true;
		return;
	}
	const closeButton =
		!partyHostDisplay &&
		!document.body.classList.contains("host-display-active")
			? document.createElement("button")
			: null;
	if (closeButton) {
		closeButton.type = "button";
		closeButton.className = "competition-bounty-close";
		closeButton.setAttribute("aria-label", "Close bounty popup");
		closeButton.title = "Close bounty popup";
		closeButton.textContent = "×";
		closeButton.addEventListener("click", () => {
			competitionBountyDismissed = true;
			competitionBountyBadge.hidden = true;
		});
	}
	const cards = activeBounties.map((bounty) => {
		const target = partyPlayers.find(
			(player) => player.id === bounty.targetPlayerId,
		);
		const creator = partyPlayers.find(
			(player) => player.id === bounty.playerId,
		);
		const ownBet = bounty.bets?.find((bet) => bet.playerId === partyPlayerId);
		const totalBet = (bounty.bets || []).reduce(
			(total, bet) => total + (Number(bet.amount) || 0),
			0,
		);
		const card = document.createElement("section");
		card.className = "competition-bounty-card";
		const heading = document.createElement("div");
		heading.className = "competition-bounty-heading";
		const image = document.createElement("span");
		image.className = "competition-bounty-image";
		image.setAttribute("aria-hidden", "true");
		image.textContent = "🎯";
		const title = document.createElement("div");
		const titleLabel = document.createElement("strong");
		titleLabel.textContent = "BOUNTY";
		const targetLabel = document.createElement("div");
		targetLabel.textContent = `${target?.name || "A player"} - ${bounty.prediction === "correct" ? "correct" : "wrong"}`;
		title.append(titleLabel, targetLabel);
		heading.append(image, title);
		const detail = document.createElement("small");
		detail.textContent =
			`${creator?.name || "A player"} started with ${bounty.stake} charges · ` +
			`Total bet: ${totalBet} charges`;
		card.append(heading, detail);
		if (
			!ownBet &&
			bounty.playerId !== partyPlayerId &&
			!partyHost &&
			!partyHostDisplay &&
			!partyPlayers.find((player) => player.id === partyPlayerId)?.host
		) {
			const actions = document.createElement("div");
			actions.className = "competition-bounty-actions";
			for (const amount of [10, 20, 50]) {
				const button = document.createElement("button");
				button.type = "button";
				button.textContent = `Back ${bounty.prediction === "correct" ? "correct" : "incorrect"} +${amount} charges`;
				button.addEventListener("click", () => {
					partyConnection
						.send({
							type: "bounty-bet",
							code: partyRoomCode,
							bountyId: bounty.id,
							prediction: bounty.prediction,
							amount,
						})
						.catch((error) => {
							competitionStatus.textContent = `Could not place bounty bet: ${error.message}`;
						});
				});
				actions.append(button);
			}
			card.append(actions);
		} else if (ownBet) {
			const placed = document.createElement("small");
			placed.textContent = `Bet locked: ${ownBet.prediction} / ${ownBet.amount} charges`;
			card.append(placed);
		}
		return card;
	});
	const bountyList = document.createElement("div");
	bountyList.className = "competition-bounty-list";
	bountyList.append(...cards);
	competitionBountyBadge.replaceChildren(
		...(closeButton ? [closeButton] : []),
		bountyList,
	);
	competitionBountyBadge.hidden = false;
	positionCompetitionBountyBadge();
}

function positionCompetitionBountyBadge() {
	if (!competitionBountyBadge || competitionBountyBadge.hidden) return;
	const chargeSector = competitionCharge?.closest(".competition-charge");
	if (chargeSector && competitionControls && !competitionControls.hidden) {
		const chargeBounds = chargeSector.getBoundingClientRect();
		const bountyList = competitionBountyBadge.querySelector(
			".competition-bounty-list",
		);
		const hasCloseButton = Boolean(
			competitionBountyBadge.querySelector(".competition-bounty-close"),
		);
		const horizontalPadding = 12;
		const rightPadding = hasCloseButton ? 20 : horizontalPadding;
		const width = Math.min(
			chargeBounds.width,
			window.innerWidth - horizontalPadding - rightPadding,
		);
		const availableHeight = Math.max(0, chargeBounds.top - 44);
		bountyList.style.maxHeight = `${Math.min(
			500,
			window.innerHeight * 0.6,
			availableHeight,
		)}px`;
		competitionBountyBadge.style.width = `${width}px`;
		const badgeBounds = competitionBountyBadge.getBoundingClientRect();
		const maxLeft = Math.max(
			horizontalPadding,
			window.innerWidth - badgeBounds.width - rightPadding,
		);
		const left = Math.max(
			horizontalPadding,
			Math.min(chargeBounds.left, maxLeft),
		);
		const top = Math.max(
			hasCloseButton ? 18 : horizontalPadding,
			chargeBounds.top - badgeBounds.height - 10,
		);
		competitionBountyBadge.style.left = `${left}px`;
		competitionBountyBadge.style.right = "auto";
		competitionBountyBadge.style.top = `${top}px`;
		competitionBountyBadge.style.bottom = "auto";
		return;
	}
	competitionBountyBadge.style.left = "auto";
	competitionBountyBadge.style.right =
		"calc(14px + env(safe-area-inset-right, 0px))";
	competitionBountyBadge.style.top = "auto";
	competitionBountyBadge.style.bottom =
		"calc(82px + env(safe-area-inset-bottom, 0px))";
	competitionBountyBadge.style.width = "";
	const bountyList = competitionBountyBadge.querySelector(
		".competition-bounty-list",
	);
	if (bountyList) bountyList.style.maxHeight = "";
}
window.addEventListener("resize", positionCompetitionBountyBadge);
window.addEventListener("scroll", positionCompetitionBountyBadge, true);
const statisticsSetBuilder = document.getElementById("statisticsSetBuilder");
const statisticsSetInputs = [
	...statisticsSetBuilder.querySelectorAll("[data-statistics-value]"),
];
const statisticsSetResult = document.getElementById("statisticsSetResult");
const statisticsSetSolution = document.getElementById("statisticsSetSolution");
const statisticsSetStatus = document.getElementById("statisticsSetStatus");
const statisticsSetSubmit = document.getElementById("statisticsSetSubmit");
const numericAnswerBuilder = document.getElementById("numericAnswerBuilder");
const numericAnswerInput = document.getElementById("numericAnswerInput");
const numericAnswerStatus = document.getElementById("numericAnswerStatus");
const numericAnswerSolution = document.getElementById("numericAnswerSolution");
const numericAnswerSubmit = document.getElementById("numericAnswerSubmit");
const multiSelectAnswerBuilder = document.getElementById(
	"multiSelectAnswerBuilder",
);
const multiSelectAnswerOptions = document.getElementById(
	"multiSelectAnswerOptions",
);
const multiSelectAnswerStatus = document.getElementById(
	"multiSelectAnswerStatus",
);
const multiSelectAnswerSolution = document.getElementById(
	"multiSelectAnswerSolution",
);
const multiSelectAnswerSubmit = document.getElementById(
	"multiSelectAnswerSubmit",
);
const piskelPracticeBuilder = document.getElementById("piskelPracticeBuilder");
const piskelPracticeGrid = document.getElementById("piskelPracticeGrid");
const piskelPracticeStatus = document.getElementById("piskelPracticeStatus");
const piskelPracticeSolution = document.getElementById(
	"piskelPracticeSolution",
);
const piskelPracticeSubmit = document.getElementById("piskelPracticeSubmit");
const piskelPenTool = document.getElementById("piskelPenTool");
const piskelEraserTool = document.getElementById("piskelEraserTool");
const piskelResetTool = document.getElementById("piskelResetTool");
const piskelPracticePalette = document.getElementById("piskelPracticePalette");
let piskelPracticeTool = "pen";
let piskelPracticeAttemptCount = 0;
let piskelPracticeEditCount = 0;
let piskelPracticePixels = new Map();
let piskelPracticeColor = "#111111";
const statisticsPracticeFocus = document.getElementById(
	"statisticsPracticeFocus",
);
const statisticsPracticeFocusStatus = document.getElementById(
	"statisticsPracticeFocusStatus",
);
const statisticsPracticeWorkspace = document.getElementById(
	"statisticsPracticeWorkspace",
);
const statisticsPracticeGameOverOverlay = document.getElementById(
	"statisticsPracticeGameOverOverlay",
);
const statisticsPracticeQuestionHeading = document.getElementById(
	"statisticsPracticeQuestionHeading",
);
const statisticsPracticeResponse = document.getElementById(
	"statisticsPracticeResponse",
);
const statisticsPracticeFeedback = document.getElementById(
	"statisticsPracticeFeedback",
);
const statisticsPracticeControls = document.getElementById(
	"statisticsPracticeControls",
);
const statisticsPracticeHud = document.getElementById("statisticsPracticeHud");
const statisticsPracticeHeartLimitInput = document.getElementById(
	"statisticsPracticeHeartLimit",
);
const statisticsPracticeHeartsMeter = document.getElementById(
	"statisticsPracticeHeartsMeter",
);
const statisticsPracticeComboMeter = document.getElementById(
	"statisticsPracticeComboMeter",
);
const statisticsPracticeSectionName = document.getElementById(
	"statisticsPracticeSectionName",
);
const statisticsPracticeProgressText = document.getElementById(
	"statisticsPracticeProgressText",
);
const statisticsPracticeProgressTrigger = document.getElementById(
	"statisticsPracticeProgressTrigger",
);
const statisticsPracticeRevolver = document.querySelector(
	".statistics-practice-revolver",
);
let statisticsPracticeProgressTimer = null;
const statisticsPracticeProgressTrack = document.getElementById(
	"statisticsPracticeProgressTrack",
);
const statisticsPracticeProgressBar = document.getElementById(
	"statisticsPracticeProgressBar",
);
const statisticsPracticeBullet = document.getElementById(
	"statisticsPracticeBullet",
);
const statisticsPracticeQuestionCard = document.querySelector(
	".statistics-practice-question-card",
);
const tableAnswerBuilder = document.getElementById("tableAnswerBuilder");
const tableAnswerScroll = document.getElementById("tableAnswerScroll");
const tableAnswerStatus = document.getElementById("tableAnswerStatus");
const tableAnswerSubmit = document.getElementById("tableAnswerSubmit");
const openglBuilder = document.getElementById("openglBuilder");
const openglSequence = document.getElementById("openglSequence");
const openglAttempts = document.getElementById("openglAttempts");
const openglSolution = document.getElementById("openglSolution");
const openglSubmit = document.getElementById("openglSubmit");
const feedback = document.getElementById("feedback");
const skipButton = document.getElementById("skip");
const nextButton = document.getElementById("next");
const quitButton = document.getElementById("quit");
const fade = document.getElementById("fade");
const setup = document.getElementById("quizSetup");
const content = document.getElementById("quizContent");
const countInput = document.getElementById("questionCount");
const countMax = document.getElementById("countMax");
const setupCount = document.getElementById("setupCount");
const setupError = document.getElementById("setupError");
const socIndiTimeLimits = document.getElementById("socIndiTimeLimits");
const perQuestionTimeLimit = document.getElementById("perQuestionTimeLimit");
const reviewSectionDialog = document.getElementById("reviewSectionDialog");
const reviewSectionTrigger = document.getElementById("reviewSectionTrigger");
const reviewSectionClose = document.getElementById("reviewSectionClose");
const reviewSectionDone = document.getElementById("reviewSectionDone");
const reviewSectionChoices = document.getElementById("reviewSectionChoices");
const questionJumpDialog = document.getElementById("questionJumpDialog");
const questionJumpClose = document.getElementById("questionJumpClose");
const questionJumpList = document.getElementById("questionJumpList");
const beginButton = document.getElementById("beginQuiz");
const questionPresentationOptions = document.getElementById(
	"questionPresentationOptions",
);
const shortAnswerPresentationChoice = questionPresentationOptions
	.querySelector('input[value="short-answer"]')
	.closest(".choice");
const mixedPresentationChoice = questionPresentationOptions
	.querySelector('input[value="mixed"]')
	.closest(".choice");
const wordMatchPresentationChoice = document.getElementById(
	"wordMatchPresentationChoice",
);
const quickPlayPresentationChoice = document.createElement("label");
quickPlayPresentationChoice.className = "choice";
quickPlayPresentationChoice.id = "quickPlayPresentationChoice";
const quickPlayPresentationInput = document.createElement("input");
quickPlayPresentationInput.type = "radio";
quickPlayPresentationInput.name = "questionPresentation";
quickPlayPresentationInput.value = "quick-play";
const quickPlayPresentationLabel = document.createElement("span");
quickPlayPresentationLabel.textContent = "Quick Play";
quickPlayPresentationChoice.append(
	quickPlayPresentationInput,
	quickPlayPresentationLabel,
);
questionPresentationOptions
	.querySelector('input[value="multiple-choice"]')
	.closest(".choice")
	.after(quickPlayPresentationChoice);
questionPresentationOptions.hidden = false;
shortAnswerPresentationChoice.hidden = !supportsQuestionPresentation;
mixedPresentationChoice.hidden = !supportsQuestionPresentation;
wordMatchPresentationChoice.hidden = !supportsWordMatchPresentation;
updateQuickPlayVisibility();
const shortAnswerBuilder = document.getElementById("shortAnswerBuilder");
const shortAnswerInput = document.getElementById("shortAnswerInput");
const shortAnswerSubmit = document.getElementById("shortAnswerSubmit");
const shortAnswerStatus = document.getElementById("shortAnswerStatus");
const wordMatchBuilder = document.getElementById("wordMatchBuilder");
const wordMatchAnswer = document.getElementById("wordMatchAnswer");
const wordMatchSubmit = document.getElementById("wordMatchSubmit");
const multiPartBuilder = document.getElementById("multiPartBuilder");
const shortAnswerModelStatus = document.getElementById(
	"shortAnswerModelStatus",
);
const setupTitle = document.getElementById("setupTitle");
const exitSetupButton = document.getElementById("exitSetup");
const timer = document.getElementById("timer");
const questionTimer = document.getElementById("questionTimer");
const scoreDisplay = document.getElementById("scoreDisplay");
const comboDisplay = document.getElementById("comboDisplay");
const comboPopup = document.getElementById("comboPopup");
const questionDisplay = document.getElementById("questionDisplay");
const hostDisplayPlayerScore = document.getElementById(
	"hostDisplayPlayerScore",
);

const partyScoreDisplay = document.getElementById("partyScoreDisplay");
const partyScoreToggle = document.getElementById("partyScoreToggle");
const partySettingsSummary = document.getElementById("partySettingsSummary");
const partyTurn = document.getElementById("partyTurn");
const partyPlayerLeftDialog = document.getElementById("partyPlayerLeftDialog");
const partyPlayerLeftMessage = document.getElementById(
	"partyPlayerLeftMessage",
);
const questionTitle = document.getElementById("questionTitle");
const questionContentRow = document.querySelector(".question-content-row");
const questionImageTrigger = document.getElementById("questionImageTrigger");
const questionImage = document.getElementById("questionImage");
const questionImageView = document.getElementById("questionImageView");
const questionImageDialog = document.getElementById("questionImageDialog");
const questionImageExpanded = document.getElementById("questionImageExpanded");
const questionImageClose = document.getElementById("questionImageClose");
const isSoftEngi = activeQuizTheme === "ai-model";
const isCompGFX = category === "CompGFX" && activeQuizTheme === "blended";
const aiCorrectOverlay = document.getElementById("aiCorrectOverlay");
const aiCorrectCanvas = document.getElementById("aiCorrectCanvas");
const aiCorrectCanvasContext = aiCorrectCanvas.getContext("2d");
const aiCorrectImage = aiCorrectOverlay.querySelector("img");
let aiCorrectDecoderPromise = null;
let aiCorrectPlaybackGeneration = 0;
const aiCorrectFrameDuration = 10 / 0.5;
aiCorrectOverlay.addEventListener("animationend", (event) => {
	if (event.animationName !== "aiCorrectFlashFade") return;
	aiCorrectPlaybackGeneration++;
	aiCorrectOverlay.classList.remove("is-visible");
	aiCorrectOverlay.hidden = true;
});
async function getAiCorrectDecoder() {
	if (!("ImageDecoder" in window)) {
		throw new Error("This browser does not support animated image decoding.");
	}
	if (!aiCorrectDecoderPromise) {
		aiCorrectDecoderPromise = (async () => {
			const response = await fetch(
				aiCorrectImage.currentSrc || aiCorrectImage.src,
			);
			if (!response.ok) {
				throw new Error(
					`Could not load the celebration GIF (${response.status}).`,
				);
			}
			const decoder = new ImageDecoder({
				data: await response.arrayBuffer(),
				type: "image/gif",
				preferAnimation: true,
			});
			await decoder.tracks.ready;
			if (!decoder.tracks.selectedTrack?.frameCount) {
				decoder.close();
				throw new Error("The celebration GIF contains no decodable frames.");
			}
			return decoder;
		})();
	}
	try {
		return await aiCorrectDecoderPromise;
	} catch (error) {
		aiCorrectDecoderPromise = null;
		throw error;
	}
}
async function playAiCorrectFrames(generation, decoder) {
	const frameCount = decoder.tracks.selectedTrack.frameCount;
	const cycleDuration = frameCount * aiCorrectFrameDuration;
	const startFrame = Math.random() < 0.5 ? 75 % frameCount : 0;
	let cycleStart = performance.now();

	while (generation === aiCorrectPlaybackGeneration) {
		for (let frameOffset = 0; frameOffset < frameCount; frameOffset++) {
			if (generation !== aiCorrectPlaybackGeneration) return;
			const frameIndex = (startFrame + frameOffset) % frameCount;
			const { image } = await decoder.decode({ frameIndex });
			if (generation !== aiCorrectPlaybackGeneration) {
				image.close();
				return;
			}
			const targetTime = cycleStart + frameOffset * aiCorrectFrameDuration;
			const wait = targetTime - performance.now();
			if (wait > 0) {
				await new Promise((resolve) => setTimeout(resolve, wait));
			}
			if (generation !== aiCorrectPlaybackGeneration) {
				image.close();
				return;
			}
			if (frameOffset === 0) {
				aiCorrectCanvas.width = image.displayWidth;
				aiCorrectCanvas.height = image.displayHeight;
				aiCorrectCanvas.hidden = false;
				aiCorrectImage.hidden = true;
			}
			aiCorrectCanvasContext.drawImage(
				image,
				0,
				0,
				aiCorrectCanvas.width,
				aiCorrectCanvas.height,
			);
			image.close();
		}
		cycleStart += cycleDuration;
		if (cycleStart < performance.now()) cycleStart = performance.now();
	}
}
async function startAiCorrectAnimation() {
	const generation = ++aiCorrectPlaybackGeneration;
	try {
		const decoder = await getAiCorrectDecoder();
		if (generation === aiCorrectPlaybackGeneration) {
			await playAiCorrectFrames(generation, decoder);
		}
	} catch (error) {
		if (generation !== aiCorrectPlaybackGeneration) return;
		console.warn("Could not play the accelerated celebration GIF:", error);
		aiCorrectCanvas.hidden = true;
		aiCorrectImage.hidden = false;
	}
}
function playCorrectAnswerFeedback() {
	if (!isSoftEngi) {
		playSound("correct");
		return;
	}

	playSound("aiCorrect");
	aiCorrectOverlay.hidden = false;
	aiCorrectOverlay.classList.remove("is-visible");
	void aiCorrectOverlay.offsetWidth;
	aiCorrectOverlay.classList.add("is-visible");
	void startAiCorrectAnimation();
}
const softengiSidebar = document.getElementById("softengiSidebar");
const softengiScore = document.getElementById("softengiScore");
const softengiCombo = document.getElementById("softengiCombo");
const softengiAccuracy = document.getElementById("softengiAccuracy");
const softengiProgress = document.getElementById("softengiProgress");
const softengiProgressTrack = document.querySelector(
	".softengi-progress-track",
);
const softengiProgressBar = document.getElementById("softengiProgressBar");
const softengiTime = document.getElementById("softengiTime");

if (mixedStudyActive) {
	document.body.classList.add("mixed-study-mode");
	setupTitle.textContent = "Mixed Study";
	if (mixedStudyConfigError) {
		setupError.textContent = mixedStudyConfigError;
		beginButton.disabled = true;
	}
}

if (isStatisticsPracticeQuiz) {
	document.body.classList.add("statistics-practice-mode");
	setupTitle.textContent = "STATISTIC PRACTICE";
	setup.querySelector(".setup-kicker").textContent = "DATA SCIENCE";
	beginButton.textContent = "START PRACTICE";
	document
		.querySelector(".quiz-setup")
		.classList.add("statistics-practice-setup");
	statisticsPracticeWorkspace.hidden = false;
	courseCode.hidden = true;
	statisticsPracticeProgressTrigger.addEventListener("click", () => {
		if (statisticsPracticeProgressTimer !== null) {
			clearTimeout(statisticsPracticeProgressTimer);
		}
		statisticsPracticeRevolver.classList.add("progress-peek-open");
		statisticsPracticeProgressTrigger.setAttribute("aria-expanded", "true");
		statisticsPracticeProgressTrigger.setAttribute(
			"aria-label",
			"Practice progress shown",
		);
		statisticsPracticeProgressTimer = setTimeout(() => {
			statisticsPracticeRevolver.classList.remove("progress-peek-open");
			statisticsPracticeProgressTrigger.setAttribute("aria-expanded", "false");
			statisticsPracticeProgressTrigger.setAttribute(
				"aria-label",
				"Show practice progress",
			);
			statisticsPracticeProgressTimer = null;
		}, 3500);
	});
	document
		.getElementById("quizContent")
		.querySelector(".softengi-composer")
		.setAttribute("hidden", "");
	statisticsPracticeQuestionHeading.append(
		document.querySelector(".quiz-heading"),
	);
	statisticsPracticeResponse.append(numericAnswerBuilder);
	statisticsPracticeFeedback.append(feedback);
	statisticsPracticeControls.append(document.querySelector(".controls"));
	statisticsPracticeHud.prepend(timer, questionTimer, scoreDisplay);
	document
		.getElementById("statisticsPracticeHeartSettings")
		.removeAttribute("hidden");
}

if (isSoftEngi) {
	document.body.classList.add("softengi-mode");
	softengiSidebar.hidden = false;
	const softengiComposer = document.querySelector(".softengi-composer");
	const questionHeading = questionTitle.closest(".quiz-heading");
	if (softengiComposer && questionHeading) {
		if (
			!window.quizHubPreferences.clamshellMode ||
			(!clamshellViewport.matches && !isForcedMobileDisplay())
		) {
			softengiComposer.parentElement.insertBefore(
				questionHeading,
				softengiComposer,
			);
		}
		softengiComposer.after(feedback);
	}
}
if (isCompGFX) {
	document.body.classList.add("compgfx-mode");
	if (forceStaticQuestionOrder) document.body.classList.add("lautest-mode");
	document.body.append(feedback);
	setupTitle.textContent = "New Quiz";
	setup.querySelector(".setup-kicker").textContent = "QUIZ WORKSPACE";
	beginButton.textContent = "START QUIZ";
	const gfxStage = document.querySelector(".gfx-cube-stage");
	const gfxFrontFace = document.querySelector(".gfx-cube-front");
	const questionHeading = questionTitle.closest(".quiz-heading");
	const selectionCursor = document.getElementById("gfxSelectionCursor");
	if (gfxStage && gfxFrontFace && questionHeading) {
		gfxFrontFace.removeAttribute("aria-hidden");
		gfxFrontFace.appendChild(questionHeading);
		if (selectionCursor) gfxFrontFace.appendChild(selectionCursor);
	}
}
if (partyModeActive) document.body.classList.add("party-mode");
if (partyModeRequested && !partyModeActive) {
	setupError.textContent = `Party mode could not start: ${partyConfigError}`;
	beginButton.disabled = true;
}
if (networkPartyActive) {
	beginButton.disabled = !partyHost;
	partySettingsSummary.hidden = false;
	partySettingsSummary.textContent =
		"Waiting for the host to choose quiz settings…";
	if (!partyHost) {
		beginButton.textContent = "WAITING FOR HOST";
		setup.classList.add("party-network-guest");
		setupTitle.textContent = "Waiting for Host";
		setupError.textContent =
			"Waiting for the host to configure and start the quiz…";
		setup
			.querySelectorAll("input, select, #reviewSectionTrigger")
			.forEach((control) => {
				control.disabled = true;
			});
		skipButton.hidden = true;
		nextButton.hidden = true;
		quitButton.textContent = "LEAVE GAME";
		quitButton.setAttribute("aria-label", "Leave game");
	}
}

courseCode.textContent = window.quizHubNetHubQuiz
	? window.quizHubNetHubQuiz.courseName
	: mixedStudyActive
		? "MIXED STUDY"
		: isStatisticsPracticeQuiz
			? "STATISTICS LAB"
			: `${codes[category] || category}`;
if (window.quizHubNetHubQuiz) {
	document.title = `${window.quizHubNetHubQuiz.title} - Quiz Hub`;
}
let totalAvailable = isStatisticsPracticeQuiz ? 1000 : bank.length;
countInput.max = Math.max(1, totalAvailable);
countInput.value = Math.max(1, totalAvailable);
countMax.textContent = `of ${totalAvailable}`;
setupCount.textContent = `${totalAvailable} question${totalAvailable === 1 ? "" : "s"} available in this quiz.`;
if (isStatisticsPracticeQuiz) {
	countInput.value = 100;
	countMax.textContent = "generated";
	setupCount.textContent =
		"STATISTIC PRACTICE · Generate up to 1,000 numeric questions from randomized data.";
	statisticsPracticeFocus.hidden = false;
	statisticsPracticeFocus.addEventListener("change", () => {
		selectedStatisticsPracticeSections = new Set(
			[
				...statisticsPracticeFocus.querySelectorAll(
					"input[type='checkbox']:checked",
				),
			].map((input) => input.value),
		);
		bank = statisticsPracticeAllQuestions.filter((question) =>
			selectedStatisticsPracticeSections.has(question.interaction.section),
		);
		totalAvailable = bank.length ? 1000 : 0;
		if (totalAvailable) {
			const currentCount = Number.parseInt(countInput.value, 10);
			countInput.max = totalAvailable;
			countInput.value = Math.min(
				Number.isFinite(currentCount) ? currentCount : totalAvailable,
				totalAvailable,
			);
			selectedQuestionCount = Number.parseInt(countInput.value, 10);
		} else {
			countInput.max = 1000;
		}
		countMax.textContent = totalAvailable ? "generated" : "unavailable";
		setupCount.textContent = totalAvailable
			? "STATISTIC PRACTICE · Generate up to 1,000 numeric questions from randomized data."
			: "Select at least one topic to generate questions.";
		statisticsPracticeFocusStatus.textContent =
			totalAvailable === 0
				? "Select at least one topic to start."
				: `${selectedStatisticsPracticeSections.size} topic${selectedStatisticsPracticeSections.size === 1 ? "" : "s"} selected · randomized questions`;
		setupError.textContent = "";
	});
	statisticsPracticeFocusStatus.textContent = `${selectedStatisticsPracticeSections.size} topics selected · randomized questions`;
}

let orderMode = "random";
const randomOrderInput = document.querySelector(
	'input[name="order"][value="random"]',
);
if (forceStaticQuestionOrder) {
	randomOrderInput.closest("fieldset").remove();
	orderMode = "static";
}
let timeLimitMinutes = null;
let perQuestionTimeMinutes = initialQuestionTimeLimit;
let selectedQuestionCount = totalAvailable;
let questionSequence = [];
let questionPartSequence = [];
let sequencePosition = 0;
let activeQuestionPresentation = "multiple-choice";
let currentQuestionPresentation = "multiple-choice";
let currentShortAnswerQuestion = null;
let currentWordMatchQuestion = null;
let wordMatchQuestionPositions = new Set();
let shortAnswerModelLoadPromise = null;
let multiPartAnswers = [];
let multiPartQuestionParts = [];
let multiPartIndex = 0;
let multiPartAwaitingAdvance = false;
let current = null;
let currentQuestionIndex = null;
let cheatAlwaysRightAnswer = false;
let cheatAlwaysPerfectScore = false;
let cheatComboLossDisabled = false;
let cheatRotationEnabled = false;
let cheatRotationAngle = 0;
let cheatCoverScale = 1;
let lastLautestCorrectAnswerPosition = null;
let questionNumber = 0;
let score = 0;
let combo = 0;
let longestCombo = 0;
let statisticsPracticeHeartLimit = 5;
let statisticsPracticeHeartsRemaining = 5;
let statisticsPracticeWrongEntries = 0;
let statisticsPracticeAdvancePending = false;
let statisticsPracticeAdvanceTimer = null;
let statisticsPracticeEntranceTimer = null;
let statisticsPracticeStartTimer = null;
let statisticsPracticeIntroPending = false;
let statisticsPracticeGameOverPending = false;
let statisticsPracticeGameOverTimer = null;
const partyComboStreaks = new Map();
const partyLongestComboStreaks = new Map();
let answered = false;
let wordMatchAttempts = 0;
let openglAttemptCount = 0;
let meshTableAttemptCount = 0;
let statisticsSetAttemptCount = 0;
let numericAnswerAttemptCount = 0;
let history = [];
let quizStarted = false;
let remainingSeconds = null;
let timerInterval = null;
let remainingQuestionSeconds = null;
let questionTimerInterval = null;
let competitionJinxTimerActive = false;
let quizEnded = false;
let questionTypingTimer = null;
let feedbackTypingTimer = null;
let compGfxQuestionLoaded = false;
let compGfxRotation = -45;
let compGFXAnswerPanelAnimation = null;
const compGfxCube = document.getElementById("gfxCube");
const compGfxQuestion = document.querySelector(
	".gfx-cube-face > .quiz-heading",
);
const compGfxCursor = document.getElementById("gfxSelectionCursor");
let compGfxQuestionAnimation = null;
let compGfxImageAnimation = null;
let compGfxTransitionId = 0;
const compGfxFaceOrder = ["front", "left", "back", "right"];

function placeCompGFXQuestionOnFace(rotation, selectFace = true) {
	if (!compGfxCube || !compGfxQuestion) return;
	const faceIndex =
		((Math.round(rotation / 90) % compGfxFaceOrder.length) +
			compGfxFaceOrder.length) %
		compGfxFaceOrder.length;
	const targetFace = compGfxCube.querySelector(
		`.gfx-cube-${compGfxFaceOrder[faceIndex]}`,
	);
	if (!targetFace) return;

	compGfxCube.querySelectorAll(".gfx-cube-face").forEach((face) => {
		const isTargetFace = face === targetFace;
		face.classList.toggle("active-question-face", isTargetFace && selectFace);
		if (isTargetFace) {
			face.removeAttribute("aria-hidden");
		} else {
			face.setAttribute("aria-hidden", "true");
		}
	});
	targetFace.append(compGfxQuestion);
	if (compGfxCursor) targetFace.append(compGfxCursor);
	return targetFace;
}

function animateCompGFXCursor(reduceMotion) {
	if (!compGfxCursor || reduceMotion) return;
	compGfxCursor.classList.remove("selecting");
	void compGfxCursor.offsetWidth;
	compGfxCursor.classList.add("selecting");
}

function transitionCompGFXIntoQuiz() {
	if (!isCompGFX || !compGfxCube) return;
	if (hostDisplayAnswerer) {
		document.body.classList.add("gfx-quiz-started");
		return;
	}

	const motionMode = window.quizHubPreferences.motionMode;
	const reduceMotion =
		motionMode === "reduced" ||
		window.matchMedia("(prefers-reduced-motion: reduce)").matches;
	if (reduceMotion) {
		document.body.classList.add("gfx-quiz-started");
		requestAnimationFrame(fitCompGFXQuestionTitle);
		return;
	}

	const currentTransform = new DOMMatrixReadOnly(
		getComputedStyle(compGfxCube).transform,
	);
	const currentAngle =
		(Math.atan2(currentTransform.m31, currentTransform.m11) * 180) / Math.PI;
	const targetAngle =
		compGfxRotation +
		360 * Math.floor((currentAngle - compGfxRotation) / 360) -
		360;
	const startTransform = `rotateX(-12deg) rotateY(${currentAngle}deg)`;

	compGfxCube.style.transform = startTransform;
	compGfxCube.style.setProperty("--gfx-cube-angle", `${targetAngle}deg`);
	document.body.classList.add("gfx-quiz-started");
	requestAnimationFrame(fitCompGFXQuestionTitle);

	const spinAnimation = compGfxCube.animate(
		[
			{ transform: startTransform, offset: 0 },
			{ transform: `rotateX(-20deg) rotateY(${targetAngle}deg)`, offset: 1 },
		],
		{ duration: 1300, easing: "cubic-bezier(.3,.7,.25,1)", fill: "forwards" },
	);

	spinAnimation.onfinish = () => {
		compGfxCube.style.removeProperty("transform");
		spinAnimation.cancel();
	};
}

function animateCompGFXCube() {
	if (!isCompGFX || !compGfxCube || hostDisplayAnswerer) return 0;

	const motionMode = window.quizHubPreferences.motionMode;
	const reduceMotion =
		motionMode === "reduced" ||
		window.matchMedia("(prefers-reduced-motion: reduce)").matches;
	const turnDuration = motionMode === "minimal" ? 450 : 650;
	compGfxCube.style.setProperty(
		"--gfx-turn-duration",
		`${turnDuration / 1000}s`,
	);
	if (compGfxQuestionLoaded) {
		const nextRotation = compGfxRotation + 90;
		compGfxCube.style.setProperty(
			"--gfx-cube-from",
			`rotateX(-20deg) rotateY(${compGfxRotation}deg)`,
		);
		compGfxCube.style.setProperty(
			"--gfx-cube-to",
			`rotateX(-20deg) rotateY(${nextRotation}deg)`,
		);
		compGfxRotation = nextRotation;
		compGfxCube.classList.remove("turning");
		return reduceMotion ? 0 : turnDuration;
	} else {
		compGfxQuestionLoaded = true;
		compGfxCube.style.setProperty("--gfx-cube-angle", `${compGfxRotation}deg`);
		placeCompGFXQuestionOnFace(compGfxRotation);
		animateCompGFXCursor(reduceMotion);
		return 0;
	}
}

socIndiTimeLimits.hidden = !socIndiReviewSections;
for (let minutes = 1; minutes <= 60; minutes++) {
	const option = document.createElement("option");
	option.value = String(minutes);
	option.textContent = `${minutes} minute${minutes === 1 ? "" : "s"}`;
	perQuestionTimeLimit.appendChild(option);
}
if (initialQuestionTimeLimit !== null) {
	perQuestionTimeLimit.value = String(initialQuestionTimeLimit);
}
if (requestedTimeLimit !== null) {
	const timeOption = [
		...document.querySelectorAll('input[name="timeLimit"]'),
	].find(
		(input) =>
			input.value === requestedTimeLimit &&
			(!["100", "150"].includes(input.value) || Boolean(socIndiReviewSections)),
	);
	if (timeOption) timeOption.checked = true;
}

if (hasSelectableReviewSections) {
	reviewSectionTrigger.hidden = false;
	document.getElementById("reviewSectionTitle").textContent =
		`Choose ${sectionFocusTitle}`;
	document.querySelector(".review-section-description").textContent =
		isCourseFinalExam
			? "Choose one or more slide-content groups to include."
			: "Choose one or more sections to include.";
	availableReviewSections.forEach((section) => {
		const label = document.createElement("label");
		label.className = "review-section-choice";
		const checkbox = document.createElement("input");
		checkbox.type = "checkbox";
		checkbox.value = section;
		checkbox.checked = selectedReviewSections.includes(section);
		const text = document.createElement("span");
		text.textContent = isCourseFinalExam
			? courseFinalExamSections.find((item) => item.id === section)?.label ||
				section
			: section;
		label.append(checkbox, text);
		reviewSectionChoices.appendChild(label);
		checkbox.addEventListener("change", () => {
			selectedReviewSections = [
				...reviewSectionChoices.querySelectorAll("input:checked"),
			].map((input) => input.value);
			bank = getSelectedQuestionBank();
			totalAvailable = bank.length;
			countInput.max = Math.max(1, totalAvailable);
			countInput.value = String(Math.max(1, totalAvailable));
			selectedQuestionCount = Number.parseInt(countInput.value, 10);
			countMax.textContent = `of ${totalAvailable}`;
			setupCount.textContent = `${totalAvailable} question${totalAvailable === 1 ? "" : "s"} available in the selected sections.`;
			reviewSectionTrigger.textContent = `Choose ${sectionFocusTitle} (${selectedReviewSections.length} selected)`;
			updateQuickPlayVisibility();
			setupError.textContent = "";
			publishPartySettings();
		});
	});
	reviewSectionTrigger.textContent = `Choose ${sectionFocusTitle} (${selectedReviewSections.length} selected)`;
	reviewSectionTrigger.addEventListener("click", () =>
		reviewSectionDialog.showModal(),
	);
	reviewSectionClose.addEventListener("click", () =>
		reviewSectionDialog.close(),
	);
	reviewSectionDone.addEventListener("click", () =>
		reviewSectionDialog.close(),
	);
}

function shuffle(array) {
	const copy = [...array];
	for (let i = copy.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[copy[i], copy[j]] = [copy[j], copy[i]];
	}
	return copy;
}

function shuffleWithoutConsecutiveDuplicates(array) {
	const copy = [...array];

	if (copy.length < 2) return copy;

	for (let i = copy.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[copy[i], copy[j]] = [copy[j], copy[i]];
	}

	for (let i = 1; i < copy.length; i++) {
		if (copy[i] === copy[i - 1]) {
			const swapIndex = copy.findIndex(
				(value, index) => index > i && value !== copy[i - 1],
			);
			if (swapIndex !== -1) {
				[copy[i], copy[swapIndex]] = [copy[swapIndex], copy[i]];
			}
		}
	}

	return copy;
}

function avoidRepeatedLautestCorrectAnswerPosition(answerOrder, correctIndex) {
	if (!forceStaticQuestionOrder) return answerOrder;
	let correctPosition = answerOrder.indexOf(correctIndex);
	if (correctPosition === -1) return answerOrder;
	if (
		answerOrder.length > 1 &&
		correctPosition === lastLautestCorrectAnswerPosition
	) {
		let swapPosition = Math.floor(Math.random() * (answerOrder.length - 1));
		if (swapPosition >= correctPosition) swapPosition++;
		[answerOrder[correctPosition], answerOrder[swapPosition]] = [
			answerOrder[swapPosition],
			answerOrder[correctPosition],
		];
		correctPosition = swapPosition;
	}
	lastLautestCorrectAnswerPosition = correctPosition;
	return answerOrder;
}

function buildQuestionSequence() {
	const originalSequence = bank.map((_, index) => index);
	let selectedSequence;

	if (!forceStaticQuestionOrder && orderMode === "random") {
		selectedSequence = shuffle(originalSequence);
		if (
			originalSequence.length > 1 &&
			selectedSequence.every(
				(value, index) => value === originalSequence[index],
			)
		) {
			buildQuestionSequence();
			return;
		}
	} else {
		selectedSequence = originalSequence;
	}

	selectedSequence = selectedSequence.slice(0, selectedQuestionCount);
	if (partyModeRequested) {
		const expanded = window.QuizHubPartyQuestion.expandMultiPartSequence(
			selectedSequence,
			bank,
		);
		questionSequence = expanded.questionSequence;
		questionPartSequence = expanded.questionPartSequence;
		selectedQuestionCount = questionSequence.length;
		countInput.value = String(selectedQuestionCount);
	} else {
		questionSequence = selectedSequence;
		questionPartSequence = new Array(questionSequence.length).fill(null);
	}
	sequencePosition = 0;
}

function showQuestionJumpDialog() {
	if (
		!quizStarted ||
		quizEnded ||
		(networkPartyActive && !partyHost) ||
		!questionSequence.length
	)
		return;
	questionJumpList.replaceChildren();
	questionSequence.forEach((bankIndex, position) => {
		const question = bank[bankIndex];
		if (!question) return;
		const button = document.createElement("button");
		button.type = "button";
		button.className = "question-jump-choice";
		button.setAttribute("aria-current", String(position === sequencePosition));
		const number = document.createElement("span");
		number.className = "question-jump-number";
		number.textContent = String(position + 1);
		const text = document.createElement("span");
		text.className = "question-jump-text";
		text.textContent = question.q;
		button.append(number, text);
		button.addEventListener("click", () => {
			if (position === sequencePosition) return;
			if (networkPartyActive) {
				partyConnection
					.send({
						type: "dev-jump-question",
						code: partyRoomCode,
						questionNumber: position,
					})
					.then(() => questionJumpDialog.close())
					.catch((error) => {
						setupError.textContent = `Could not jump the party quiz: ${error.message}`;
					});
				return;
			}
			questionJumpDialog.close();
			stopQuestionTimer();
			sequencePosition = position;
			slideComboPopupOut();
			loadQuestion();
		});
		questionJumpList.appendChild(button);
	});
	questionJumpDialog.showModal();
}

function shouldCountAsCorrect(resultType, isCorrect) {
	if (partyModeActive || networkPartyActive) return isCorrect;
	return (
		cheatAlwaysPerfectScore ||
		(resultType === "answer" && cheatAlwaysRightAnswer) ||
		isCorrect
	);
}

function resetComboAfterIncorrectAnswer() {
	if (!cheatComboLossDisabled || partyModeActive || networkPartyActive)
		combo = 0;
}

function clearCheatRotationAnimation() {
	const quizPage = document.querySelector(".quiz-page");
	if (!quizPage) return;
	quizPage.classList.remove("cheat-rotation-enabled");
	cheatRotationAngle = 0;
	updateCheatScreenTransform();
}

function updateCheatScreenTransform() {
	const quizPage = document.querySelector(".quiz-page");
	if (!quizPage) return;
	if (document.documentElement.classList.contains("cheat-display-cover")) {
		quizPage.style.transform = `translate(-50%, -50%) scale(${cheatCoverScale}) rotate(${cheatRotationAngle}deg)`;
	} else if (cheatRotationAngle !== 0) {
		quizPage.style.transform = `rotate(${cheatRotationAngle}deg)`;
	} else {
		quizPage.style.removeProperty("transform");
	}
}

function updateCheatCoverScale() {
	cheatCoverScale = Math.min(
		1,
		window.quizHubDisplayViewport.width / 720,
		window.quizHubDisplayViewport.height / 748,
	);
	updateCheatScreenTransform();
}

function updateCheatDisplayMode() {
	updateCheatCoverScale();
}

function updateMeta() {
	if (scoreDisplay) {
		const maximumScore = getMaximumPossibleScore();
		scoreDisplay.textContent =
			(supportsQuestionPresentation ||
				supportsWordMatchPresentation ||
				supportsMultiPartScoring) &&
			quizStarted
				? `Score: ${score} / ${maximumScore}`
				: `Score: ${score}`;
	}
	if (comboDisplay) comboDisplay.textContent = `Combo: ${combo}`;
	updateStatisticsPracticeMeters();
	if (questionDisplay) {
		if (current) {
			const remaining = Math.max(0, selectedQuestionCount - questionNumber);
			questionDisplay.textContent = `Question ${questionNumber} of ${selectedQuestionCount} • ${remaining} left`;
		} else {
			questionDisplay.textContent = "Question 0 of 0";
		}
	}
	if (softengiScore)
		softengiScore.textContent = `${score} / ${selectedQuestionCount}`;
	if (softengiCombo) softengiCombo.textContent = String(combo);
	if (softengiAccuracy) {
		const accuracy = history.length
			? Math.round((score / history.length) * 100)
			: 0;
		softengiAccuracy.textContent = `${accuracy}%`;
	}
	if (softengiProgress) {
		softengiProgress.textContent = current
			? `${questionNumber} / ${selectedQuestionCount}`
			: `0 / ${totalAvailable}`;
	}
	if (softengiProgressTrack && softengiProgressBar) {
		const progress = selectedQuestionCount
			? (questionNumber / selectedQuestionCount) * 100
			: 0;
		softengiProgressTrack.setAttribute(
			"aria-valuenow",
			String(Math.round(progress)),
		);
		softengiProgressBar.style.width = `${progress}%`;
	}
	updatePartyScoreDisplay();
}

function getQuestionPresentation(position = sequencePosition) {
	if (activeQuestionPresentation === "short-answer") return "short-answer";
	if (activeQuestionPresentation === "mixed") {
		return position % 2 === 1 ? "short-answer" : "multiple-choice";
	}
	if (activeQuestionPresentation === "word-match") {
		return wordMatchQuestionPositions.has(position)
			? "word-match"
			: "multiple-choice";
	}
	return "multiple-choice";
}

function selectWordMatchQuestions() {
	wordMatchQuestionPositions = new Set();
	if (activeQuestionPresentation !== "word-match") return;
	wordMatchQuestionPositions = new Set(
		window.QuizHubWordMatch.getAlternatingQuestionPositions(
			questionSequence.map((questionIndex) => bank[questionIndex]),
			category,
		),
	);
}

function getMaximumPossibleScore() {
	if (
		(!supportsQuestionPresentation &&
			!supportsWordMatchPresentation &&
			!supportsMultiPartScoring) ||
		!questionSequence.length
	) {
		return selectedQuestionCount;
	}
	return questionSequence.reduce((maximum, questionIndex, position) => {
		if (window.QuizHubMultiPart.isQuestion(bank[questionIndex])) {
			return (
				maximum + window.QuizHubMultiPart.getMaximumPoints(bank[questionIndex])
			);
		}
		return (
			maximum +
			(supportsQuestionPresentation &&
			getQuestionPresentation(position) === "short-answer"
				? 3
				: 1)
		);
	}, 0);
}

function loadShortAnswerModel() {
	if (shortAnswerModelLoadPromise) return shortAnswerModelLoadPromise;
	if (!window.QuizHubSemanticShortAnswer?.initialize) {
		const error = new Error("The local semantic model runtime is unavailable.");
		console.error("Could not load the local short-answer model:", error);
		shortAnswerModelStatus.textContent =
			"Semantic checker unavailable; short answers will use basic text matching.";
		shortAnswerModelLoadPromise = Promise.resolve(false);
		return shortAnswerModelLoadPromise;
	}
	shortAnswerModelStatus.textContent =
		"Loading the local semantic checker (about 50 MB)...";
	shortAnswerModelLoadPromise = window.QuizHubSemanticShortAnswer.initialize()
		.then(() => {
			shortAnswerModelStatus.textContent =
				"Local semantic checker is ready. Answers stay on this device.";
			return true;
		})
		.catch((error) => {
			console.error("Could not load the local short-answer model:", error);
			shortAnswerModelStatus.textContent =
				"Semantic checker unavailable; short answers will use basic text matching.";
			return false;
		});
	return shortAnswerModelLoadPromise;
}

questionPresentationOptions.addEventListener("change", () => {
	const presentation = document.querySelector(
		'input[name="questionPresentation"]:checked',
	)?.value;
	if (["short-answer", "mixed"].includes(presentation)) {
		void loadShortAnswerModel();
	} else {
		shortAnswerModelStatus.textContent = "";
	}
});

function buildQuickPlayBank() {
	try {
		const quickQuestionBank = window.questionBankQuick;
		if (!quickQuestionBank) {
			throw new Error("The Quick Play question bank is unavailable.");
		}
		const nextBank = getConfiguredQuestionBank(quickQuestionBank, true);
		if (!nextBank.length) {
			throw new Error(
				`The Quick Play bank has no questions for ${category} ${requestedQuiz || "quiz"}.`,
			);
		}
		bank = nextBank;
		usingQuickPlayBank = true;
		return true;
	} catch (error) {
		console.error("Could not build the Quick Play question bank:", error);
		setupError.textContent = `Could not start Quick Play: ${error.message}`;
		return false;
	}
}

function hasQuickPlayBank() {
	if (!window.questionBankQuick) return false;
	try {
		return getConfiguredQuestionBank(window.questionBankQuick, true).length > 0;
	} catch (error) {
		console.error("Could not check Quick Play bank availability:", error);
		return false;
	}
}

function updateQuickPlayVisibility() {
	const hasQuestions = !partyModeRequested && hasQuickPlayBank();
	quickPlayPresentationChoice.hidden = !hasQuestions;
	if (!hasQuestions && quickPlayPresentationInput.checked) {
		questionPresentationOptions.querySelector(
			'input[value="multiple-choice"]',
		).checked = true;
	}
}

function updateStatisticsPracticeMeters() {
	if (
		!isStatisticsPracticeQuiz ||
		!statisticsPracticeHeartsMeter ||
		!statisticsPracticeComboMeter
	) {
		return;
	}

	if (statisticsPracticeHeartLimit === null) {
		if (
			!statisticsPracticeHeartsMeter.firstElementChild?.classList.contains(
				"statistics-practice-unlimited-hearts",
			)
		) {
			const unlimited = document.createElement("span");
			unlimited.className = "statistics-practice-unlimited-hearts";
			unlimited.setAttribute("aria-hidden", "true");
			unlimited.textContent = "∞";
			statisticsPracticeHeartsMeter.replaceChildren(unlimited);
		}
		statisticsPracticeHeartsMeter.setAttribute(
			"aria-label",
			"Unlimited wrong-answer hearts",
		);
	} else {
		const hearts = [
			...statisticsPracticeHeartsMeter.querySelectorAll(
				".statistics-practice-heart",
			),
		];
		if (hearts.length !== statisticsPracticeHeartLimit) {
			statisticsPracticeHeartsMeter.replaceChildren(
				...Array.from({ length: statisticsPracticeHeartLimit }, () => {
					const heart = document.createElement("span");
					heart.className = "statistics-practice-heart";
					heart.setAttribute("aria-hidden", "true");
					heart.textContent = "♥";
					return heart;
				}),
			);
		}
		const stableHearts = [
			...statisticsPracticeHeartsMeter.querySelectorAll(
				".statistics-practice-heart",
			),
		];
		stableHearts.forEach((heart, index) => {
			const isActive = index < statisticsPracticeHeartsRemaining;
			heart.classList.toggle("is-active", isActive);
			if (isActive) heart.classList.remove("is-breaking");
		});
		statisticsPracticeHeartsMeter.setAttribute(
			"aria-label",
			`${statisticsPracticeHeartsRemaining} of ${statisticsPracticeHeartLimit} wrong-answer hearts remaining`,
		);
	}

	const stars = [
		...statisticsPracticeComboMeter.querySelectorAll(
			".statistics-practice-combo-star",
		),
	];
	const comboTier = combo > 0 ? Math.ceil(combo / 10) - 1 : 0;
	const comboStep = combo > 0 ? ((combo - 1) % 10) + 1 : 0;
	const comboColors = [
		["#53dfff", "#c7f8ff"],
		["#bc79ff", "#f0d9ff"],
		["#ffd34e", "#fff2b8"],
		["#71f0a5", "#d7ffe5"],
		["#ff79b7", "#ffe0ef"],
	];
	const [comboColor, comboGlow] = comboColors[comboTier % comboColors.length];
	statisticsPracticeComboMeter.style.setProperty("--combo-color", comboColor);
	statisticsPracticeComboMeter.style.setProperty("--combo-glow", comboGlow);
	statisticsPracticeComboMeter.dataset.comboTier = String(comboTier);
	stars.forEach((star, index) => {
		const fill = Math.max(0, Math.min(100, (comboStep / 2 - index) * 100));
		star.style.setProperty("--star-fill", `${fill}%`);
		star.classList.toggle("is-lit", fill === 100);
		star.classList.toggle("is-filling", fill > 0 && fill < 100);
	});
	statisticsPracticeComboMeter.setAttribute(
		"aria-label",
		`Combo meter: ${combo} correct in a row`,
	);
}

function loseStatisticsPracticeHeart() {
	if (!isStatisticsPracticeQuiz) return false;
	statisticsPracticeWrongEntries++;
	if (statisticsPracticeHeartLimit === null) return false;
	const heartIndex = statisticsPracticeHeartsRemaining - 1;
	statisticsPracticeHeartsRemaining = Math.max(
		0,
		statisticsPracticeHeartsRemaining - 1,
	);
	updateStatisticsPracticeMeters();
	const consumedHeart = statisticsPracticeHeartsMeter.children[heartIndex];
	consumedHeart?.classList.add("is-breaking");
	return statisticsPracticeHeartsRemaining === 0;
}

function presentStatisticsPracticeGameOver() {
	if (statisticsPracticeGameOverPending || !statisticsPracticeGameOverOverlay) {
		return;
	}
	statisticsPracticeGameOverPending = true;
	statisticsPracticeWorkspace.classList.add("game-over-pending");
	const prefersReducedMotion = window.matchMedia(
		"(prefers-reduced-motion: reduce)",
	).matches;
	const heartFallDuration = prefersReducedMotion ? 0 : 900;
	statisticsPracticeGameOverTimer = setTimeout(() => {
		statisticsPracticeGameOverTimer = null;
		statisticsPracticeGameOverOverlay.hidden = false;
		statisticsPracticeGameOverOverlay.classList.add("is-active");
		statisticsPracticeGameOverTimer = setTimeout(
			() => {
				statisticsPracticeGameOverTimer = null;
				if (prefersReducedMotion) {
					finishQuiz("game-over");
					return;
				}
				statisticsPracticeGameOverOverlay.classList.add("is-zooming-in");
				statisticsPracticeGameOverTimer = setTimeout(() => {
					statisticsPracticeGameOverTimer = null;
					finishQuiz("game-over");
				}, 750);
			},
			prefersReducedMotion ? 2500 : 3600,
		);
	}, heartFallDuration);
}

function resetPartyComboStreaks() {
	partyComboStreaks.clear();
	partyLongestComboStreaks.clear();
	partyPlayers.forEach((player) => partyComboStreaks.set(player.id, 0));
	partyPlayers.forEach((player) => partyLongestComboStreaks.set(player.id, 0));
	combo = 0;
	longestCombo = 0;
}

function updatePartyComboStreaks(correctPlayerIds, streakKeeperPlayerIds = []) {
	const correctPlayers = new Set(correctPlayerIds);
	const streakKeepers = new Set(streakKeeperPlayerIds);
	let anyStreakIncreased = false;
	partyPlayers.forEach((player) => {
		const previousStreak = partyComboStreaks.get(player.id) || 0;
		const streak = correctPlayers.has(player.id)
			? previousStreak + 1
			: streakKeepers.has(player.id)
				? previousStreak
				: 0;
		partyComboStreaks.set(player.id, streak);
		partyLongestComboStreaks.set(
			player.id,
			Math.max(partyLongestComboStreaks.get(player.id) || 0, streak),
		);
		if (streak > previousStreak) anyStreakIncreased = true;
	});
	combo = networkPartyActive
		? partyComboStreaks.get(partyPlayerId) || 0
		: Math.max(0, ...partyComboStreaks.values());
	longestCombo = Math.max(longestCombo, combo);
	if (anyStreakIncreased && combo > 1) showComboPopup();
}

function updatePartyScoreDisplay() {
	if (!partyScoreDisplay) return;
	partyScoreDisplay.hidden = !partyModeActive;
	partyScoreToggle.hidden = !partyModeActive;
	updateHostDisplayPlayerScore();
	if (!partyModeActive) return;
	const visiblePlayers =
		networkPartyActive && !partyShowPlayerScores
			? partyPlayers.filter((player) => player.id === partyPlayerId)
			: partyPlayers;
	partyScoreDisplay.replaceChildren(
		...visiblePlayers.map((player) => {
			const score = document.createElement("span");
			score.className = `party-player-score-item${player.leaving ? " party-player-leaving" : ""}`;
			score.style.setProperty("--party-player-color", player.color);
			score.textContent = `${networkPartyActive && !partyShowPlayerScores ? "Your score" : player.name}: ${player.score}`;
			score.setAttribute(
				"aria-label",
				`${networkPartyActive && !partyShowPlayerScores ? "Your score" : player.name}: ${player.score} points`,
			);
			return score;
		}),
	);
}

function updateHostDisplayPlayerScore() {
	if (!hostDisplayPlayerScore) return;
	const standing =
		networkPartyActive && hostDisplayEnabled && !partyHost
			? window.QuizHubPartyQuestion.getPlayerStanding(
					partyPlayers,
					partyPlayerId,
				)
			: null;
	hostDisplayPlayerScore.hidden = !standing;
	if (!standing) return;
	const suffix =
		standing.place % 100 >= 11 && standing.place % 100 <= 13
			? "th"
			: { 1: "st", 2: "nd", 3: "rd" }[standing.place % 10] || "th";
	hostDisplayPlayerScore.textContent = `Score: ${standing.score} · Place: ${standing.place}${suffix}`;
}

function updatePartySettingsSummary(config) {
	if (!networkPartyActive || !partySettingsSummary) return;
	partySettingsSummary.hidden = false;
	if (!config) {
		partySettingsSummary.textContent =
			"Waiting for the host to choose quiz settings…";
		return;
	}
	const quizTime =
		config.timeLimitMinutes === null
			? "No quiz time limit"
			: `${config.timeLimitMinutes} minute quiz limit`;
	const questionTime =
		config.perQuestionTimeMinutes === null
			? "No per-question timer"
			: `${config.perQuestionTimeMinutes} minute per-question timer`;
	const reviewSections =
		Array.isArray(config.reviewSections) && config.reviewSections.length
			? ` · Sections: ${config.reviewSections.join(", ")}`
			: "";
	const questionCount = Number.isInteger(config.questionCount)
		? config.questionCount
		: config.questionSequence?.length;
	if (!Number.isInteger(questionCount)) return;
	const selectedOrder = forceStaticQuestionOrder
		? "Static question order · Randomized A-D choices"
		: `${config.orderMode === "static" ? "Static" : "Random"} order`;
	partySettingsSummary.textContent = `Host settings: ${questionCount} questions · ${selectedOrder} · ${quizTime} · ${questionTime}${reviewSections}`;
}

function publishPartySettings() {
	if (!networkPartyActive || !partyHost || quizStarted) return;
	const questionCount = Number.parseInt(countInput.value, 10);
	if (
		!Number.isInteger(questionCount) ||
		questionCount < 1 ||
		questionCount > totalAvailable
	)
		return;
	const selectedTime = document.querySelector(
		'input[name="timeLimit"]:checked',
	);
	const selectedOrder = document.querySelector('input[name="order"]:checked');
	const questionMinutes =
		perQuestionTimeLimit.value === "none"
			? null
			: Number.parseInt(perQuestionTimeLimit.value, 10);
	const config = {
		questionCount,
		orderMode:
			forceStaticQuestionOrder || selectedOrder?.value === "static"
				? "static"
				: "random",
		timeLimitMinutes:
			selectedTime && selectedTime.value !== "none"
				? Number(selectedTime.value)
				: null,
		perQuestionTimeMinutes: Number.isInteger(questionMinutes)
			? questionMinutes
			: null,
		reviewSections: hasSelectableReviewSections ? selectedReviewSections : [],
	};
	partyConnection
		.send({ type: "quiz-config", code: partyRoomCode, config })
		.catch((error) => {
			setupError.textContent = `Could not share quiz settings: ${error.message}`;
		});
	updatePartySettingsSummary(config);
}

function createPartyAvatar(player, className) {
	const avatar = document.createElement("span");
	avatar.className = className;
	avatar.style.setProperty("--party-player-color", player.color);
	if (window.quizHubPreferences.secretMode || player.photo) {
		const image = document.createElement("img");
		image.src = window.quizHubPreferences.secretMode
			? "secret/secret.png"
			: player.photo;
		image.alt = "";
		avatar.appendChild(image);
	} else {
		avatar.textContent = player.name.trim().charAt(0).toUpperCase();
	}
	return avatar;
}

function showPartyTurn(player, rolling = false) {
	if (!partyTurn) return;
	partyTurn.replaceChildren();
	partyTurn.hidden = !player;
	partyTurn.classList.toggle("rolling", rolling);
	if (!player) return;

	const avatar = createPartyAvatar(player, "party-turn-avatar");
	avatar.setAttribute("aria-hidden", "true");
	const label = document.createElement("span");
	label.textContent = rolling ? "Choosing player…" : `${player.name}'s turn`;
	partyTurn.append(avatar, label);
}

function setPartyAnswerAvailability(available) {
	answersEl.querySelectorAll(".answer").forEach((button) => {
		button.disabled = !available;
	});
	multiPartBuilder.querySelectorAll("button, textarea").forEach((control) => {
		control.disabled = !available;
	});
	skipButton.disabled = !available;
}

function updatePartyAnswerMarker(button) {
	let markers = button.querySelector(".party-answer-voters");
	if (!markers) {
		markers = document.createElement("span");
		markers.className = "party-answer-voters";
		button.appendChild(markers);
	}
	markers.replaceChildren();
	if (partyHideLockedAnswers && !competitionRevealedPlayers && !answered) {
		markers.hidden = true;
		return;
	}
	partyChoices
		.filter(
			(choice) => choice.selectedIndex === Number(button.dataset.originalIndex),
		)
		.forEach((choice) => {
			const player = partyPlayers.find((entry) => entry.id === choice.playerId);
			if (player) {
				const voter = document.createElement("span");
				voter.className = "party-answer-voter";
				if (player.leaving) voter.classList.add("party-player-leaving");
				voter.setAttribute("role", "img");
				voter.title = `${player.name} locked in this answer`;
				voter.setAttribute(
					"aria-label",
					`${player.name} locked in this answer`,
				);
				const avatar = createPartyAvatar(player, "party-answer-avatar");
				avatar.setAttribute("aria-hidden", "true");
				voter.append(
					avatar,
					Object.assign(document.createElement("span"), {
						className: "party-answer-voter-name",
						textContent: player.name,
					}),
				);
				markers.appendChild(voter);
			}
		});
	markers.hidden = markers.childElementCount === 0;
}

function buildNetworkAnswerOrder(question, questionNumberIndex, questionIndex) {
	const indexes = question.a
		.map((answer, index) => (answer === "BLANK" ? null : index))
		.filter((index) => index !== null);
	if (indexes.length < 2 || indexes.length > 4)
		throw new Error(
			"Online party questions must have between two and four answer choices.",
		);
	let seed = Array.from(
		`${partyRoomCode}:${questionNumberIndex}:${questionIndex}`,
	).reduce(
		(value, character) =>
			Math.imul(value ^ character.charCodeAt(0), 16777619) >>> 0,
		2166136261,
	);
	for (let index = indexes.length - 1; index > 0; index--) {
		seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
		const swap = seed % (index + 1);
		[indexes[index], indexes[swap]] = [indexes[swap], indexes[index]];
	}
	return indexes;
}

function updateNetworkPlayers(players) {
	if (!Array.isArray(players)) return;
	const visiblePlayers = hostDisplayEnabled
		? players.filter((player) => !player.host)
		: players;
	const activePlayerIds = new Set(visiblePlayers.map((player) => player.id));
	activePlayerIds.forEach((playerId) => {
		const leaveTimer = partyPlayerLeaveTimers.get(playerId);
		if (leaveTimer) {
			clearTimeout(leaveTimer);
			partyPlayerLeaveTimers.delete(playerId);
		}
	});
	const leavingPlayers = partyPlayers.filter(
		(player) => player.leaving && !activePlayerIds.has(player.id),
	);
	partyPlayers = [
		...visiblePlayers.map((updated) => {
			const existing = partyPlayers.find(
				(candidate) => candidate.id === updated.id,
			);
			const player = {
				...existing,
				...updated,
				leaving: false,
				score: Number.isFinite(Number(updated.score))
					? Number(updated.score)
					: existing?.score || 0,
				overallScore: Number.isFinite(Number(updated.overallScore))
					? Number(updated.overallScore)
					: existing?.overallScore || 0,
			};
			if (!partyComboStreaks.has(player.id))
				partyComboStreaks.set(player.id, 0);
			if (!partyLongestComboStreaks.has(player.id))
				partyLongestComboStreaks.set(player.id, 0);
			return player;
		}),
		...leavingPlayers,
	];
	updatePartyScoreDisplay();
	renderCompetitionControls();
}

function markNetworkPlayerLeaving(departingPlayer) {
	const player = partyPlayers.find(
		(candidate) => candidate.id === departingPlayer?.id,
	);
	if (!player) return;
	player.leaving = true;
	updatePartyScoreDisplay();
	answersEl.querySelectorAll(".answer").forEach(updatePartyAnswerMarker);
	const previousTimer = partyPlayerLeaveTimers.get(player.id);
	if (previousTimer) clearTimeout(previousTimer);
	partyPlayerLeaveTimers.set(
		player.id,
		setTimeout(() => {
			partyPlayerLeaveTimers.delete(player.id);
			if (
				!partyPlayers.some(
					(candidate) => candidate.id === player.id && candidate.leaving,
				)
			)
				return;
			partyPlayers = partyPlayers.filter(
				(candidate) => candidate.id !== player.id,
			);
			updatePartyScoreDisplay();
			answersEl.querySelectorAll(".answer").forEach(updatePartyAnswerMarker);
		}, 700),
	);
}

function renderCompetitionControls() {
	if (!competitionControls) return;
	const answerCount = answersEl.querySelectorAll(".answer").length;
	const visible =
		networkPartyActive &&
		partyCompetitionMode &&
		!partyHostDisplay &&
		quizStarted &&
		(!answersEl.hidden || isPartyMultiPartQuestion()) &&
		answerCount >= 2;
	competitionControls.hidden = !visible;
	positionCompetitionBountyBadge();
	if (!visible) return;
	const ownPlayer = partyPlayers.find((player) => player.id === partyPlayerId);
	const playerCharge = Number(ownPlayer?.competitionCharge);
	const charge = Number.isFinite(playerCharge) ? playerCharge : 0;
	competitionCharge.value = Math.max(0, Math.min(15, charge));
	competitionChargeText.textContent = `${charge} charge`;
	competitionPowerupsBalance.textContent =
		`${charge} charge${Math.abs(charge) === 1 ? "" : "s"} ` +
		(charge < 0 ? "in debt" : "available");

	const targets = partyPlayers.filter(
		(player) =>
			player.id !== partyPlayerId &&
			!player.host &&
			!player.fakePlayer &&
			player.connected !== false,
	);
	const drainTargets = targets.filter(
		(player) => (Number(player.competitionCharge) || 0) > 0,
	);
	const thiefTargets = targets.filter(
		(player) => (Number(player.score) || 0) > 0,
	);
	const scrambleActive =
		(competitionRoomSnapshot?.scrambledPlayers?.length || 0) > 0 ||
		(competitionRoomSnapshot?.question?.scrambledPlayerIds?.length || 0) > 0;
	const powerupCosts = {
		captcha: 50,
		icey: 5,
		split: 10,
		shield: 10,
		scramble: 15,
		ghost: 5,
		"streak-bonus": 10,
		"streak-keeper": 20,
		"charge-drain": 15,
		thief: 2,
		"top-thief": 30,
		"reveal-players": 10,
		switch: 20,
		jinx: 20,
		copycat: 15,
		bounty: 0,
	};
	const canUsePowerup = !answered && !competitionPowerupPending;
	const writtenResponseRound =
		current?.interaction?.type === "party-multi-part" &&
		current.interaction.part.type === "written";
	const captchaActive =
		(competitionRoomSnapshot?.captchaPlayerIds?.length || 0) > 0;
	competitionPowerupCatalog
		.querySelectorAll("[data-use-powerup]")
		.forEach((button) => {
			const powerup = button.dataset.usePowerup;
			const unavailable =
				(powerup === "bounty" ? competitionPowerupPending : !canUsePowerup) ||
				charge < powerupCosts[powerup] ||
				(powerup === "icey" && targets.length === 0) ||
				(powerup === "split" &&
					(competitionRemovedAnswers.length > 0 || answerCount !== 4)) ||
				(writtenResponseRound &&
					["copycat", "scramble", "split", "switch"].includes(powerup)) ||
				(powerup === "shield" && ownPlayer?.competitionShield === true) ||
				(powerup === "scramble" && scrambleActive) ||
				(powerup === "ghost" && targets.length === 0) ||
				(powerup === "streak-bonus" &&
					ownPlayer?.competitionStreakBonus === true) ||
				(powerup === "streak-keeper" &&
					ownPlayer?.competitionStreakKeeper === true) ||
				(powerup === "charge-drain" && drainTargets.length === 0) ||
				(powerup === "thief" && (charge < 2 || thiefTargets.length === 0)) ||
				(powerup === "top-thief" &&
					competitionRoomSnapshot?.topThiefPlayerId) ||
				(powerup === "switch" && targets.length === 0) ||
				(powerup === "jinx" && targets.length === 0) ||
				(powerup === "captcha" && (captchaActive || targets.length === 0)) ||
				(powerup === "copycat" &&
					competitionRoomSnapshot?.copycatPlayerIds?.includes(partyPlayerId)) ||
				(powerup === "reveal-players" &&
					(competitionRevealedPlayers || !partyHideLockedAnswers));
			button.disabled = unavailable;
		});
	competitionPowerupCatalog.querySelector(
		'[data-powerup-card="reveal-players"]',
	).hidden = !partyHideLockedAnswers;
	renderCompetitionActivePowerups();
	competitionWager.hidden = competitionDecisionLocked || quizEnded;
	competitionAllIn.disabled =
		competitionDecisionPending ||
		competitionDecisionLocked ||
		(Number(ownPlayer?.score) || 0) <= 0;
	if (competitionDecisionLocked) {
		competitionStatus.textContent = "All In locked.";
	}
}

function renderCompetitionActivePowerups() {
	if (!competitionActivePowerups) return;
	const active = [];
	for (const player of partyPlayers) {
		if (player.competitionShield) active.push(`Shield: ${player.name}`);
		if (player.competitionStreakBonus)
			active.push(`Streak Bonus: ${player.name}`);
		if (player.competitionStreakKeeper)
			active.push(`Streak Keeper: ${player.name}`);
	}
	const topThiefPlayer = partyPlayers.find(
		(player) => player.id === competitionRoomSnapshot?.topThiefPlayerId,
	);
	if (topThiefPlayer) active.push(`Top Thief: ${topThiefPlayer.name}`);
	for (const scramble of competitionRoomSnapshot?.scrambledPlayers || []) {
		const player = partyPlayers.find(
			(candidate) => candidate.id === scramble.playerId,
		);
		const remaining = scramble.remaining;
		active.push(
			`Scramble: ${player?.name || "A player"} (${remaining} question${remaining === 1 ? "" : "s"} remaining)`,
		);
	}
	for (const playerId of competitionRoomSnapshot?.captchaPlayerIds || []) {
		const player = partyPlayers.find((candidate) => candidate.id === playerId);
		active.push(`Captcha: ${player?.name || "A player"}`);
	}
	competitionActivePowerups.textContent = active.length
		? `In effect: ${active.join("; ")}`
		: "No powerups currently in effect.";
}

function stopCompetitionCaptcha() {
	if (competitionCaptchaTimer !== null) {
		clearInterval(competitionCaptchaTimer);
		competitionCaptchaTimer = null;
	}
	if (competitionCaptchaOverlay.open) competitionCaptchaOverlay.close();
	competitionCaptchaChallengeId = null;
	competitionCaptchaPuzzleId = null;
	competitionCaptchaNumber = 0;
	competitionCaptchaCompletedCount = 0;
	competitionCaptchaTargetSymbol = "";
	competitionCaptchaTiles = [];
	competitionCaptchaDeadline = null;
	competitionCaptchaRequestPending = false;
	competitionCaptchaSubmitting = false;
	competitionCaptchaOverlay.hidden = true;
	competitionCaptchaGrid.replaceChildren();
	competitionCaptchaVerify.disabled = false;
}

function updateCompetitionCaptchaTimer() {
	if (competitionCaptchaDeadline !== null) {
		const seconds = Math.max(
			0,
			Math.ceil((competitionCaptchaDeadline - Date.now()) / 1000),
		);
		competitionCaptchaTimerText.hidden = false;
		competitionCaptchaTimerText.textContent = `Time left: ${formatTime(seconds)}`;
	} else if (remainingQuestionSeconds !== null) {
		competitionCaptchaTimerText.hidden = false;
		competitionCaptchaTimerText.textContent = `Question timer: ${formatTime(remainingQuestionSeconds)}`;
	} else {
		competitionCaptchaTimerText.hidden = true;
	}
}

function startCompetitionCaptcha(message) {
	if (
		typeof message.challengeId !== "string" ||
		typeof message.puzzleId !== "string" ||
		!Number.isInteger(message.captchaNumber) ||
		message.captchaNumber < 1 ||
		message.captchaNumber > 3 ||
		!Number.isInteger(message.completedCount) ||
		message.completedCount < 0 ||
		message.completedCount > 2 ||
		typeof message.targetSymbol !== "string" ||
		!Array.isArray(message.tiles) ||
		![9, 16].includes(message.tiles.length) ||
		!message.tiles.every((tile) => typeof tile === "string")
	) {
		setupError.textContent = "The Captcha puzzle data was invalid.";
		return;
	}
	competitionCaptchaRequestPending = false;
	if (
		competitionCaptchaChallengeId === message.challengeId &&
		competitionCaptchaPuzzleId === message.puzzleId
	) {
		competitionCaptchaDeadline =
			typeof message.deadline === "number" && Number.isFinite(message.deadline)
				? message.deadline
				: null;
		updateCompetitionCaptchaTimer();
		return;
	}
	stopCompetitionCaptcha();
	competitionCaptchaChallengeId = message.challengeId;
	competitionCaptchaPuzzleId = message.puzzleId;
	competitionCaptchaNumber = message.captchaNumber;
	competitionCaptchaCompletedCount = message.completedCount;
	competitionCaptchaTargetSymbol = message.targetSymbol;
	competitionCaptchaTiles = message.tiles.slice();
	competitionCaptchaDeadline =
		typeof message.deadline === "number" && Number.isFinite(message.deadline)
			? message.deadline
			: null;
	document.getElementById("competitionCaptchaTitle").textContent =
		competitionCaptchaNumber === 3
			? "Final Captcha - 3 of 3"
			: `Captcha ${competitionCaptchaNumber} of 3`;
	competitionCaptchaPrompt.textContent =
		competitionCaptchaNumber === 3
			? `Final puzzle: identify every ${competitionCaptchaTargetSymbol} in the 4x4 grid. Similar shapes are included.`
			: `Select every tile showing ${competitionCaptchaTargetSymbol}.`;
	competitionCaptchaStatus.textContent = Number.isFinite(message.pointsLost)
		? `Incorrect. ${message.pointsLost} points lost. A new random puzzle is ready.`
		: `${competitionCaptchaCompletedCount} of 3 Captchas completed.`;
	competitionCaptchaGrid.style.setProperty(
		"--captcha-grid-columns",
		String(Math.sqrt(competitionCaptchaTiles.length)),
	);
	competitionCaptchaGrid.replaceChildren(
		...competitionCaptchaTiles.map((symbol, index) => {
			const button = document.createElement("button");
			button.type = "button";
			button.dataset.index = String(index);
			button.textContent = symbol;
			button.setAttribute("aria-label", `Tile ${index + 1}: ${symbol}`);
			button.setAttribute("aria-pressed", "false");
			button.addEventListener("click", () => {
				if (competitionCaptchaSubmitting) return;
				button.setAttribute(
					"aria-pressed",
					button.getAttribute("aria-pressed") !== "true" ? "true" : "false",
				);
				competitionCaptchaVerify.textContent = `VERIFY ${competitionCaptchaNumber} OF 3`;
			});
			return button;
		}),
	);
	competitionCaptchaVerify.disabled = false;
	competitionCaptchaOverlay.hidden = false;
	if (!competitionCaptchaOverlay.open) competitionCaptchaOverlay.showModal();
	updateCompetitionCaptchaTimer();
	if (competitionCaptchaTimer === null) {
		competitionCaptchaTimer = window.setInterval(
			updateCompetitionCaptchaTimer,
			250,
		);
	}
}

function syncCompetitionCaptcha(roomSnapshot) {
	if (!roomSnapshot?.captchaPlayerIds?.includes(partyPlayerId)) {
		if (
			competitionCaptchaChallengeId ||
			competitionCaptchaRequestPending ||
			!competitionCaptchaOverlay.hidden
		) {
			stopCompetitionCaptcha();
		}
		return;
	}
	if (competitionCaptchaChallengeId || competitionCaptchaRequestPending) return;
	competitionCaptchaRequestPending = true;
	partyConnection
		.send({ type: "captcha-request", code: partyRoomCode })
		.catch((error) => {
			competitionCaptchaRequestPending = false;
			setupError.textContent = `Could not resume the Captcha puzzle: ${error.message}`;
		});
}

competitionCaptchaVerify.addEventListener("click", () => {
	if (!competitionCaptchaChallengeId || competitionCaptchaSubmitting) return;
	const selectedIndexes = [
		...competitionCaptchaGrid.querySelectorAll('[aria-pressed="true"]'),
	].map((button) => Number(button.dataset.index));
	competitionCaptchaSubmitting = true;
	competitionCaptchaVerify.disabled = true;
	competitionCaptchaStatus.textContent = "Checking your selection…";
	partyConnection
		.send({
			type: "captcha-solved",
			code: partyRoomCode,
			challengeId: competitionCaptchaChallengeId,
			puzzleId: competitionCaptchaPuzzleId,
			captchaNumber: competitionCaptchaNumber,
			selectedIndexes,
		})
		.catch((error) => {
			competitionCaptchaSubmitting = false;
			competitionCaptchaVerify.disabled = false;
			competitionCaptchaStatus.textContent = `Could not verify the Captcha: ${error.message}`;
		});
});
competitionCaptchaOverlay.addEventListener("cancel", (event) => {
	event.preventDefault();
});

function showCompetitionPointsToast(points) {
	if (!partyCompetitionMode || !Number.isFinite(points)) return;
	competitionPointsToast.textContent =
		points > 0
			? `+${points} point${points === 1 ? "" : "s"}`
			: points < 0
				? `${points} point${Math.abs(points) === 1 ? "" : "s"}`
				: "0 points";
	competitionPointsToast.classList.toggle("positive", points > 0);
	competitionPointsToast.classList.toggle("negative", points < 0);
	competitionPointsToast.classList.toggle("zero", points === 0);
	competitionPointsToast.hidden = false;
	competitionPointsToast.classList.remove("visible");
	void competitionPointsToast.offsetWidth;
	competitionPointsToast.classList.add("visible");
	if (competitionPointsToastTimer !== null) {
		clearTimeout(competitionPointsToastTimer);
	}
	competitionPointsToastTimer = window.setTimeout(() => {
		competitionPointsToast.classList.remove("visible");
		competitionPointsToastTimer = window.setTimeout(() => {
			competitionPointsToast.hidden = true;
			competitionPointsToastTimer = null;
		}, 350);
	}, 2600);
}

function showCompetitionWordMatchToast(message) {
	if (!partyHost || !partyCompetitionMode) return;
	competitionWordMatchToast.textContent = message;
	competitionWordMatchToast.hidden = false;
	competitionWordMatchToast.classList.remove("visible");
	void competitionWordMatchToast.offsetWidth;
	competitionWordMatchToast.classList.add("visible");
	if (competitionWordMatchToastTimer !== null) {
		clearTimeout(competitionWordMatchToastTimer);
	}
	competitionWordMatchToastTimer = window.setTimeout(() => {
		competitionWordMatchToast.classList.remove("visible");
		competitionWordMatchToastTimer = window.setTimeout(() => {
			competitionWordMatchToast.hidden = true;
			competitionWordMatchToastTimer = null;
		}, 350);
	}, 5000);
}

function applySplitAnswers(removedAnswers) {
	if (!Array.isArray(removedAnswers)) return;
	competitionRemovedAnswers = removedAnswers.filter(Number.isInteger);
	const removed = new Set(competitionRemovedAnswers);
	answersEl.querySelectorAll(".answer").forEach((button) => {
		button.hidden = removed.has(Number(button.dataset.originalIndex));
	});
	renderCompetitionControls();
}

function applyRevealedAnswers(players) {
	if (!Array.isArray(players)) return;
	competitionRevealedPlayers = true;
	for (const player of players) {
		if (
			!player ||
			typeof player.id !== "string" ||
			!Number.isInteger(player.answerIndex)
		)
			continue;
		const existingChoice = partyChoices.find(
			(choice) => choice.playerId === player.id,
		);
		if (existingChoice) existingChoice.selectedIndex = player.answerIndex;
		else
			partyChoices.push({
				playerId: player.id,
				selectedIndex: player.answerIndex,
			});
	}
	answersEl.querySelectorAll(".answer").forEach(updatePartyAnswerMarker);
	competitionStatus.textContent =
		"Player answers are temporarily visible to everyone this question.";
	renderCompetitionControls();
}

function stopCompetitionIcey() {
	if (competitionIceyTimeout !== null) {
		clearTimeout(competitionIceyTimeout);
		competitionIceyTimeout = null;
	}
	answersEl.classList.remove("competition-icey");
	document.body.classList.remove("competition-icey-active");
	answersEl.querySelectorAll(".answer").forEach((button) => {
		button.style.transition = "none";
		button.style.removeProperty("transform");
		button.style.removeProperty("will-change");
		button.style.removeProperty("animation");
		button.style.removeProperty("opacity");
	});
	void answersEl.offsetWidth;
	answersEl.querySelectorAll(".answer").forEach((button) => {
		button.style.removeProperty("transition");
	});
}

function startCompetitionIcey() {
	stopCompetitionIcey();
	const buttons = [...answersEl.querySelectorAll(".answer:not([hidden])")];
	if (!buttons.length) return;
	answersEl.classList.add("competition-icey");
	document.body.classList.add("competition-icey-active");
	const baseRects = buttons.map((button) => button.getBoundingClientRect());
	buttons.forEach((button) => {
		button.style.animation = "none";
		button.style.opacity = "1";
		button.style.willChange = "transform";
	});
	const previousOffsets = new Map();
	const targetCenters = [];
	const slideButtons = () => {
		buttons.forEach((button, index) => {
			const rect = baseRects[index];
			const previous = previousOffsets.get(button);
			const leftLimit = Math.max(0, rect.left - 14);
			const rightLimit = Math.max(0, window.innerWidth - rect.right - 14);
			const topLimit = Math.max(0, rect.top - 14);
			const bottomLimit = Math.max(0, window.innerHeight - rect.bottom - 14);
			const horizontalLimit = Math.min(
				window.innerWidth < 700 ? 75 : 130,
				leftLimit,
				rightLimit,
			);
			const verticalLimit = Math.min(
				window.innerHeight < 700 ? 48 : 72,
				topLimit,
				bottomLimit,
			);

			let x = 0;
			let y = 0;
			for (let attempt = 0; attempt < 10; attempt += 1) {
				const candidateX = (Math.random() * 2 - 1) * horizontalLimit;
				const candidateY = (Math.random() * 2 - 1) * verticalLimit;
				const previousDistance = previous
					? Math.hypot(candidateX - previous.x, candidateY - previous.y)
					: Number.POSITIVE_INFINITY;
				const centerX = rect.left + rect.width / 2 + candidateX;
				const centerY = rect.top + rect.height / 2 + candidateY;
				const tooCloseToAnother = targetCenters.some(
					(center) => Math.hypot(centerX - center.x, centerY - center.y) < 56,
				);
				if (
					previousDistance >= 42 &&
					!tooCloseToAnother &&
					Math.hypot(candidateX, candidateY) >= 24
				) {
					x = candidateX;
					y = candidateY;
					break;
				}
			}

			previousOffsets.set(button, { x, y });
			targetCenters[index] = {
				x: rect.left + rect.width / 2 + x,
				y: rect.top + rect.height / 2 + y,
			};
			const duration = 420 + Math.random() * 180;
			const rotation = (Math.random() - 0.5) * 2.4;
			button.style.transition = `transform ${duration.toFixed(0)}ms cubic-bezier(0.3, 0.7, 0.35, 1)`;
			button.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotate(${rotation.toFixed(1)}deg)`;
		});
		competitionIceyTimeout = window.setTimeout(
			slideButtons,
			850 + Math.random() * 350,
		);
	};
	slideButtons();
}

async function submitCompetitionWager() {
	if (
		!networkPartyActive ||
		competitionDecisionLocked ||
		competitionDecisionPending
	)
		return;
	competitionDecisionPending = true;
	renderCompetitionControls();
	try {
		await partyConnection.send({
			type: "all-in-decision",
			code: partyRoomCode,
			questionNumber: questionNumber - 1,
			allIn: true,
		});
	} catch (error) {
		competitionDecisionPending = false;
		competitionStatus.textContent = `Could not lock your wager: ${error.message}`;
		renderCompetitionControls();
	}
}

async function useCompetitionPowerup(
	powerup,
	targetPlayerId = null,
	amount = null,
	prediction = null,
	stake = null,
) {
	if (!networkPartyActive || competitionPowerupPending) return;
	competitionPowerupPending = true;
	renderCompetitionControls();
	try {
		await partyConnection.send({
			type: "competition-powerup",
			code: partyRoomCode,
			powerup,
			...(powerup === "icey" ? { targetPlayerIds: targetPlayerId } : {}),
			...(["ghost", "charge-drain", "thief"].includes(powerup)
				? { targetPlayerId }
				: {}),
			...(["switch", "jinx", "bounty"].includes(powerup)
				? { targetPlayerId }
				: {}),
			...(powerup === "thief" ? { amount } : {}),
			...(powerup === "bounty" ? { prediction, stake } : {}),
		});
	} catch (error) {
		competitionPowerupPending = false;
		competitionStatus.textContent = `Could not use that powerup: ${error.message}`;
		renderCompetitionControls();
	}
}

function openCompetitionTargetPicker(powerup) {
	const catalogButton = competitionPowerupCatalog.querySelector(
		`[data-use-powerup="${powerup}"]`,
	);
	if (catalogButton.disabled || competitionTargetDialog.open) return;
	const targets = partyPlayers.filter(
		(player) =>
			player.id !== partyPlayerId &&
			!player.host &&
			!player.fakePlayer &&
			player.connected !== false &&
			(powerup !== "thief" || (Number(player.score) || 0) > 0),
	);
	competitionTargetDialog.dataset.powerup = powerup;
	competitionThiefAmount.hidden = powerup !== "thief";
	competitionBountyOptions.hidden = powerup !== "bounty";
	if (powerup === "bounty") {
		const defaultStake = "10";
		competitionBountyOptions.querySelector(
			`[name="bountyStake"][value="${defaultStake}"]`,
		).checked = true;
	}
	competitionTargetTitle.textContent =
		powerup === "icey"
			? "Choose players for Icey"
			: powerup === "ghost"
				? "Choose a player to inspect"
				: powerup === "thief"
					? "Choose a player to steal points from"
					: powerup === "charge-drain"
						? "Choose a player to drain all charge from"
						: powerup === "switch"
							? "Choose a player who has already answered"
							: powerup === "jinx"
								? "Choose a player to Jinx"
								: "Choose a player who has not answered";
	competitionPowerupConfirm.textContent =
		powerup === "icey"
			? "USE ICEY"
			: powerup === "ghost"
				? "USE GHOST"
				: powerup === "thief"
					? "STEAL POINTS"
					: powerup === "charge-drain"
						? "DRAIN ALL CHARGE"
						: powerup === "switch"
							? "USE SWITCH"
							: powerup === "jinx"
								? "USE JINX"
								: "SET BOUNTY";
	competitionTargetChoices.replaceChildren(
		...targets.map((player) => {
			const label = document.createElement("label");
			const input = document.createElement("input");
			input.type = powerup === "icey" ? "checkbox" : "radio";
			input.name = "competitionTarget";
			input.value = player.id;
			input.dataset.powerupTarget = "";
			input.disabled =
				powerup === "charge-drain" &&
				(Number(player.competitionCharge) || 0) <= 0;
			const targetDescription =
				powerup === "charge-drain"
					? input.disabled
						? " · 0 charge"
						: ""
					: powerup === "thief"
						? ` · ${player.score || 0} points`
						: "";
			label.append(
				input,
				document.createTextNode(`${player.name}${targetDescription}`),
			);
			return label;
		}),
	);
	competitionThiefPoints.value = "1";
	competitionThiefPoints.disabled = true;
	competitionThiefLimit.textContent = "";
	competitionThiefCost.textContent = "";
	if (!targets.length && powerup === "bounty") {
		const emptyMessage = document.createElement("p");
		emptyMessage.textContent =
			"No eligible players are available to target right now.";
		competitionTargetChoices.append(emptyMessage);
	}
	competitionPowerupConfirm.disabled =
		powerup === "bounty" && targets.length === 0;
	if (targets.length || powerup === "bounty") {
		competitionTargetDialog.showModal();
	}
}

function updateCompetitionThiefLimit() {
	if (competitionTargetDialog.dataset.powerup !== "thief") return;
	const selectedTargetId = competitionTargetChoices.querySelector(
		"[data-powerup-target]:checked",
	)?.value;
	const target = partyPlayers.find((player) => player.id === selectedTargetId);
	const charge =
		Number(
			partyPlayers.find((player) => player.id === partyPlayerId)
				?.competitionCharge,
		) || 0;
	const limit = Math.min(
		Math.max(0, Number(target?.score) || 0),
		Math.floor(charge / 2),
	);
	competitionThiefPoints.max = String(limit);
	competitionThiefPoints.disabled = limit === 0;
	if (Number(competitionThiefPoints.value) > limit) {
		competitionThiefPoints.value = String(Math.max(1, limit));
	}
	competitionThiefLimit.textContent = `Maximum ${limit} point${limit === 1 ? "" : "s"} with your available charge.`;
	const amount = Number(competitionThiefPoints.value);
	competitionThiefCost.textContent =
		Number.isSafeInteger(amount) && amount > 0
			? `This will cost ${amount * 2} charge.`
			: "Enter the number of points to steal.";
}

function openCompetitionPowerups() {
	renderCompetitionControls();
	if (!competitionPowerupsDialog.open) competitionPowerupsDialog.showModal();
}

function startNetworkQuiz(config, roomSnapshot = null) {
	if (
		!config ||
		!Array.isArray(config.questionSequence) ||
		config.questionSequence.length < 1
	) {
		setupError.textContent = "The host sent an invalid quiz setup.";
		return;
	}
	syncHostDisplayControls(roomSnapshot);
	partyStartPending = false;
	beginButton.disabled = !partyHost;
	questionSequence = config.questionSequence.slice();
	questionPartSequence = Array.isArray(config.questionPartSequence)
		? config.questionPartSequence.slice()
		: new Array(questionSequence.length).fill(null);
	if (
		questionPartSequence.length !== questionSequence.length ||
		questionPartSequence.some(
			(partIndex) =>
				partIndex !== null && (!Number.isInteger(partIndex) || partIndex < 0),
		)
	) {
		setupError.textContent =
			"The host sent an invalid multi-part question sequence.";
		return;
	}
	selectedQuestionCount = questionSequence.length;
	countInput.value = String(selectedQuestionCount);
	orderMode =
		forceStaticQuestionOrder || config.orderMode === "static"
			? "static"
			: "random";
	lastLautestCorrectAnswerPosition = null;
	timeLimitMinutes = Number.isFinite(config.timeLimitMinutes)
		? config.timeLimitMinutes
		: null;
	perQuestionTimeMinutes = Number.isFinite(config.perQuestionTimeMinutes)
		? config.perQuestionTimeMinutes
		: null;
	partyShowPlayerScores = config.partyOptions?.showPlayerScores !== false;
	partyHideLockedAnswers = config.partyOptions?.showLockedAnswers === false;
	partyCompetitionMode = config.partyOptions?.competitionMode === true;
	if (
		config.questionPresentation !== undefined &&
		!["multiple-choice", "word-match"].includes(config.questionPresentation)
	) {
		setupError.textContent =
			"The host sent an unsupported question presentation.";
		return;
	}
	activeQuestionPresentation =
		supportsWordMatchPresentation &&
		config.questionPresentation === "word-match"
			? "word-match"
			: "multiple-choice";
	competitionDecisionLocked =
		roomSnapshot?.allInLocked?.includes(partyPlayerId) === true;
	competitionDecisionPending = false;
	competitionPowerupPending = false;
	competitionRemovedAnswers = [];
	competitionRevealedPlayers = false;
	networkAnswerPending = false;
	stopCompetitionCaptcha();
	updatePartyScoreDisplay();
	if (Array.isArray(config.reviewSections) && hasSelectableReviewSections) {
		selectedReviewSections = config.reviewSections.filter((section) =>
			availableReviewSections.includes(section),
		);
		bank = getSelectedQuestionBank();
	}
	selectWordMatchQuestions();
	score = 0;
	resetPartyComboStreaks();
	history = [];
	partyHistory = [];
	sequencePosition = 0;
	quizStarted = true;
	if (partyHostDisplay) {
		const hostDisplayHeading = questionTitle.closest(".quiz-heading");
		if (hostDisplayHeading && !isCompGFX)
			document.body.append(hostDisplayHeading);
		document.body.classList.add("host-display-active");
	}
	setup.classList.remove("party-network-guest");
	if (isSoftEngi) document.body.classList.add("softengi-active");
	if (isCompGFX) transitionCompGFXIntoQuiz();
	playSound("begin");
	if (isStatisticsPracticeQuiz) startStatisticsPracticeMusic();
	else if (forceStaticQuestionOrder) startLautestQuizMusic();
	else if (isDataSciLautest) startDataSciLautestMusic();
	else startQuizMusic();
	setup.hidden = true;
	content.hidden = false;
	startTimer();
	updateMeta();
	if (roomSnapshot?.question) {
		const question = roomSnapshot.question;
		displayNetworkQuestion(question);
		syncCompetitionCaptcha(roomSnapshot);
		if (roomSnapshot.iceyPlayerIds?.includes(partyPlayerId)) {
			startCompetitionIcey();
		}
		if (roomSnapshot.jinxPlayerIds?.includes(partyPlayerId)) {
			startQuestionTimer(getCompetitionJinxDuration(), true);
		}
		if (roomSnapshot.revealPlayersActive) {
			applyRevealedAnswers(roomSnapshot.revealedAnsweredPlayers);
		}
		competitionAnsweredPlayerIds = new Set(
			roomSnapshot.answeredPlayerIds || roomSnapshot.answersLocked || [],
		);
		competitionDecisionLocked =
			roomSnapshot.allInLocked?.includes(partyPlayerId) === true;
		if (
			Array.isArray(roomSnapshot.splitAnswers) &&
			roomSnapshot.splitAnswers.length
		) {
			applySplitAnswers(roomSnapshot.splitAnswers);
		}
		if (roomSnapshot.reveal) revealNetworkQuestion(roomSnapshot.reveal);
		else if (
			!partyHostDisplay &&
			roomSnapshot.answersLocked?.includes(partyPlayerId)
		) {
			answered = true;
			stopQuestionTimer();
			answersEl.querySelectorAll(".answer").forEach((button) => {
				button.disabled = true;
			});
			multiPartBuilder
				.querySelectorAll("button, textarea")
				.forEach((control) => {
					control.disabled = true;
				});
			wordMatchBuilder.querySelectorAll("input, button").forEach((control) => {
				control.disabled = true;
			});
			skipButton.disabled = true;
			feedback.textContent =
				"Your answer is locked in. Waiting for the other players…";
			feedback.className = "motivation visible";
		}
	} else if (partyHost) loadQuestion();
	else {
	}
	renderCompetitionControls();
}

function displayNetworkQuestion(message) {
	if (Array.isArray(message.scrambledPlayers)) {
		competitionRoomSnapshot = {
			...(competitionRoomSnapshot || {}),
			scrambledPlayers: message.scrambledPlayers,
			question: {
				...(competitionRoomSnapshot?.question || {}),
				scrambledPlayerIds: message.scrambledPlayerIds || [],
			},
		};
		renderCompetitionActivePowerups();
	}
	if (
		message.questionNumber < 0 ||
		message.questionNumber >= questionSequence.length ||
		questionSequence[message.questionNumber] !== message.questionIndex ||
		(message.partIndex ?? null) !==
			(questionPartSequence[message.questionNumber] ?? null) ||
		!bank[message.questionIndex]
	) {
		setupError.textContent =
			"The host sent a question that does not match this quiz.";
		return;
	}
	if (
		!["multiple-choice", "word-match"].includes(message.presentation) ||
		message.presentation !== getQuestionPresentation(message.questionNumber)
	) {
		setupError.textContent =
			"The host sent a question presentation that does not match this quiz.";
		return;
	}
	if (
		partyHost &&
		currentQuestionIndex === message.questionIndex &&
		questionNumber === message.questionNumber + 1
	)
		return;
	const isNewQuestion =
		currentQuestionIndex !== message.questionIndex ||
		questionNumber !== message.questionNumber + 1;
	if (isNewQuestion) {
		window.clearTimeout(networkWrittenDraftTimer);
		networkWrittenDraftTimer = null;
		networkWrittenDraftPendingText = "";
		syncNetworkWrittenDrafts(message.writtenDrafts);
		stopCompetitionCaptcha();
		competitionDecisionLocked = false;
		competitionDecisionPending = false;
		competitionPowerupPending = false;
		competitionRemovedAnswers = [];
		competitionAnsweredPlayerIds = new Set();
		competitionRevealedPlayers = false;
		networkAnswerPending = false;
		competitionStatus.textContent = "";
	}
	sequencePosition = message.questionNumber;
	currentQuestionIndex = message.questionIndex;
	partyChoices = [];
	try {
		const partyRoundQuestion =
			window.QuizHubPartyQuestion.getPartyRoundQuestion(
				bank[currentQuestionIndex],
				questionPartSequence[message.questionNumber] ?? null,
			);
		current = window.QuizHubPartyQuestion.getNetworkQuestion(
			partyRoundQuestion,
			bank,
			currentQuestionIndex,
			partyRoomCode,
		);
	} catch (error) {
		setupError.textContent = error.message;
		return;
	}
	if (
		!window.QuizHubPartyQuestion.isValidAnswerOrder(
			current,
			message.answerOrder,
		)
	) {
		setupError.textContent =
			"The host sent an invalid answer order for this question.";
		return;
	}
	questionNumber = sequencePosition + 1;
	const answerOrder = message.answerOrder.slice();
	const scrambledPlayerIds = Array.isArray(message.scrambledPlayerIds)
		? message.scrambledPlayerIds
		: [];
	renderQuestion(answerOrder, scrambledPlayerIds.includes(partyPlayerId));
	if (
		message.presentation === "word-match" &&
		(!currentWordMatchQuestion ||
			currentWordMatchQuestion.missingWords.length !==
				message.wordMatchAnswerCount)
	) {
		setupError.textContent = "The host sent an invalid Word Match question.";
		return;
	}
	syncCompetitionCaptcha(competitionRoomSnapshot);
	if (message.iceyPlayerIds?.includes(partyPlayerId)) {
		startCompetitionIcey();
	}
	if (message.jinxPlayerIds?.includes(partyPlayerId)) {
		startQuestionTimer(getCompetitionJinxDuration(), true);
	}
	if (partyHostDisplay) {
		answered = false;
		answersEl.querySelectorAll(".answer").forEach((button) => {
			button.disabled = true;
		});
		multiPartBuilder.querySelectorAll("button, textarea").forEach((control) => {
			control.disabled = true;
		});
		wordMatchBuilder.querySelectorAll("input, button").forEach((control) => {
			control.disabled = true;
		});
		skipButton.disabled = true;
		nextButton.disabled = true;
	} else {
		startQuestionTimer();
	}
}

function lockNetworkAnswerUi(selectedIndex, writtenResponse = null) {
	answered = true;
	stopQuestionTimer();
	if (selectedIndex !== null) {
		const ownChoice = partyChoices.find(
			(choice) => choice.playerId === partyPlayerId,
		);
		if (ownChoice) {
			ownChoice.selectedIndex = selectedIndex;
			if (typeof writtenResponse === "string")
				ownChoice.writtenResponse = writtenResponse;
		} else {
			partyChoices.push({
				playerId: partyPlayerId,
				selectedIndex,
				...(typeof writtenResponse === "string" ? { writtenResponse } : {}),
			});
		}
		const selectedButton = answersEl.querySelector(
			`.answer[data-original-index="${selectedIndex}"]`,
		);
		if (selectedButton) updatePartyAnswerMarker(selectedButton);
	}
	answersEl.querySelectorAll(".answer").forEach((button) => {
		button.disabled = true;
		if (
			selectedIndex !== null &&
			Number(button.dataset.originalIndex) === selectedIndex
		) {
			button.classList.add("party-answer-locked");
		}
	});
	multiPartBuilder.querySelectorAll("button, textarea").forEach((control) => {
		control.disabled = true;
	});
	skipButton.disabled = true;
	nextButton.disabled = true;
	feedback.textContent = "Answer locked in. Waiting for the other players…";
	feedback.className = "motivation visible";
	renderCompetitionControls();
}

function submitNetworkAnswer(selectedIndex, writtenResponse = null) {
	if (!quizStarted || quizEnded || answered) return;
	networkAnswerPending = true;
	lockNetworkAnswerUi(selectedIndex, writtenResponse);
	partyConnection
		.send({
			type: "answer",
			code: partyRoomCode,
			questionNumber: questionNumber - 1,
			answerIndex: selectedIndex,
			...(typeof writtenResponse === "string" ? { writtenResponse } : {}),
		})
		.catch((error) => {
			networkAnswerPending = false;
			answered = false;
			if (currentQuestionPresentation === "word-match") {
				wordMatchAttempts = Math.max(0, wordMatchAttempts - 1);
			}
			answersEl.querySelectorAll(".answer").forEach((button) => {
				button.disabled = button.hidden;
			});
			multiPartBuilder
				.querySelectorAll("button, textarea")
				.forEach((control) => {
					control.disabled = false;
				});
			wordMatchBuilder
				.querySelectorAll("input:not(.word-match-blank-correct), button")
				.forEach((control) => {
					control.disabled = false;
				});
			renderCompetitionControls();
			setupError.textContent = `Could not submit answer: ${error.message}`;
		});
}

function skipNetworkQuestion() {
	if (
		!quizStarted ||
		quizEnded ||
		answered ||
		skipQuestionPending ||
		!canControlPartyQuiz
	)
		return;
	skipQuestionPending = true;
	answered = true;
	stopQuestionTimer();
	answersEl.querySelectorAll(".answer").forEach((button) => {
		button.disabled = true;
	});
	multiPartBuilder.querySelectorAll("button, textarea").forEach((control) => {
		control.disabled = true;
	});
	skipButton.disabled = true;
	nextButton.disabled = true;
	feedback.textContent = "Skipping this question for everyone…";
	feedback.className = "motivation visible";
	partyConnection
		.send({
			type: "skip-question",
			code: partyRoomCode,
			questionNumber: questionNumber - 1,
		})
		.catch((error) => {
			if (!skipQuestionPending) return;
			skipQuestionPending = false;
			answered = false;
			answersEl.querySelectorAll(".answer").forEach((button) => {
				button.disabled = false;
			});
			multiPartBuilder
				.querySelectorAll("button, textarea")
				.forEach((control) => {
					control.disabled = false;
				});
			skipButton.disabled = false;
			feedback.textContent = "";
			feedback.className = "feedback";
			startQuestionTimer();
			setupError.textContent = `Could not skip the shared question: ${error.message}`;
		});
}

function revealNetworkQuestion(message) {
	if (!current || !Array.isArray(message.answers)) return;
	stopCompetitionCaptcha();
	stopCompetitionIcey();
	skipQuestionPending = false;
	stopQuestionTimer();
	answered = true;
	partyChoices = message.answers.map((entry) => ({
		playerId: entry.playerId,
		selectedIndex: entry.selectedIndex,
		...(typeof entry.writtenResponse === "string"
			? { writtenResponse: entry.writtenResponse }
			: {}),
		...(Number.isFinite(entry.pointsEarned)
			? { pointsEarned: entry.pointsEarned }
			: {}),
	}));
	message.answers.forEach((entry) => {
		const player = partyPlayers.find(
			(candidate) => candidate.id === entry.playerId,
		);
		if (!player) return;
		if (Number.isFinite(Number(entry.score)))
			player.score = Number(entry.score);
		if (Number.isFinite(Number(entry.competitionCharge))) {
			player.competitionCharge = Number(entry.competitionCharge);
		}
		if (typeof entry.competitionShield === "boolean") {
			player.competitionShield = entry.competitionShield;
		}
		if (typeof entry.competitionStreakBonus === "boolean") {
			player.competitionStreakBonus = entry.competitionStreakBonus;
		}
		if (typeof entry.competitionStreakKeeper === "boolean") {
			player.competitionStreakKeeper = entry.competitionStreakKeeper;
		}
		if (Number.isFinite(Number(entry.competitionPowerupsUsed))) {
			player.competitionPowerupsUsed = Number(entry.competitionPowerupsUsed);
		}
		if (Number.isFinite(Number(entry.overallScore))) {
			player.overallScore = Number(entry.overallScore);
		}
	});
	const buttons = [...answersEl.querySelectorAll(".answer")];
	buttons.forEach((button) => {
		const index = Number(button.dataset.originalIndex);
		button.disabled = true;
		if (index === message.correctIndex) button.classList.add("correct");
		if (
			message.answers.some(
				(entry) =>
					entry.selectedIndex === index && index !== message.correctIndex,
			)
		) {
			button.classList.add("wrong");
		}
		updatePartyAnswerMarker(button);
	});
	const currentPart = getPartyRoundPart();
	if (currentPart?.type === "multiple-choice") {
		multiPartBuilder
			.querySelectorAll(".multi-part-option")
			.forEach((button) => {
				const index = Number(button.dataset.originalIndex);
				button.disabled = true;
				if (index === currentPart.correctIndex) {
					button.classList.add("correct");
				}
				if (
					message.answers.some(
						(entry) => entry.selectedIndex === index && !entry.correct,
					)
				) {
					button.classList.add("wrong");
				}
			});
	}
	multiPartBuilder.querySelectorAll("button, textarea").forEach((control) => {
		control.disabled = true;
	});
	wordMatchBuilder.querySelectorAll("input, button").forEach((control) => {
		control.disabled = true;
	});
	if (partyHostDisplay && currentPart?.type === "written") {
		multiPartBuilder.querySelector(".party-multipart-review")?.remove();
		const review = document.createElement("ol");
		review.className = "party-multipart-review";
		message.answers.forEach((entry) => {
			const player = partyPlayers.find(
				(candidate) => candidate.id === entry.playerId,
			);
			const item = document.createElement("li");
			item.className = entry.correct
				? "party-answer-correct"
				: "party-answer-incorrect";
			const name = document.createElement("strong");
			name.textContent = player?.name || "Player";
			const response = document.createElement("p");
			response.textContent = entry.writtenResponse || "No response";
			item.append(name, response);
			review.appendChild(item);
		});
		multiPartBuilder.appendChild(review);
	}
	const ownAnswer = message.answers.find(
		(entry) => entry.playerId === partyPlayerId,
	);
	const ownPlayer = partyPlayers.find((player) => player.id === partyPlayerId);
	if (ownAnswer && ownAnswer.selectedIndex !== null) {
		if (ownAnswer.correct) playCorrectAnswerFeedback();
		else if (ownAnswer.pointsEarned > 0) playSound("correct");
		else playSound("incorrect");
	}
	const correctAnswer = currentPart
		? getPartyRoundCorrectAnswer()
		: current.a[message.correctIndex];
	const historyQuestion = currentPart ? getPartyHistoryQuestion() : current.q;
	const correctCount = message.answers.filter((entry) => entry.correct).length;
	const selectedAnswerFor = (entry) => {
		if (currentQuestionPresentation === "word-match") {
			return entry.writtenResponse
				? JSON.parse(entry.writtenResponse).join(" ")
				: "";
		}
		return (
			entry.writtenResponse ??
			(entry.selectedIndex === null ? "" : current.a[entry.selectedIndex])
		);
	};
	if (
		partyHost &&
		partyCompetitionMode &&
		currentQuestionPresentation === "word-match"
	) {
		const wordMatchResults = message.answers
			.filter((entry) => {
				const player = partyPlayers.find(
					(candidate) => candidate.id === entry.playerId,
				);
				return (
					player && !player.fakePlayer && !(hostDisplayEnabled && player.host)
				);
			})
			.map((entry) => {
				const player = partyPlayers.find(
					(candidate) => candidate.id === entry.playerId,
				);
				const submittedWords = entry.writtenResponse
					? JSON.parse(entry.writtenResponse)
					: [];
				return {
					name: player.name,
					wrongCount: window.QuizHubWordMatch.countWrongWords(
						currentWordMatchQuestion.missingWords,
						submittedWords,
					),
				};
			});
		if (wordMatchResults.length) {
			const worstCount = Math.max(
				...wordMatchResults.map((result) => result.wrongCount),
			);
			if (worstCount === 0) {
				showCompetitionWordMatchToast("Everyone got all the words right!");
			} else {
				const names = wordMatchResults
					.filter((result) => result.wrongCount === worstCount)
					.map((result) => result.name);
				showCompetitionWordMatchToast(
					`${names.join(", ")} got the most words wrong (${worstCount}).`,
				);
			}
		}
	}
	updatePartyComboStreaks(
		message.answers
			.filter((entry) => entry.correct)
			.map((entry) => entry.playerId),
		message.answers
			.filter((entry) => entry.streakKept === true)
			.map((entry) => entry.playerId),
	);
	history.push({
		question: historyQuestion,
		questionIndex: currentQuestionIndex,
		selected:
			!ownAnswer || ownAnswer.selectedIndex === null
				? ""
				: selectedAnswerFor(ownAnswer),
		correctAnswer,
		correct: ownAnswer?.correct === true,
		skipped: ownAnswer?.selectedIndex === null,
		timedOut: false,
	});
	partyHistory.push({
		question: historyQuestion,
		correctAnswer,
		selections: message.answers.map((entry) => {
			const player = partyPlayers.find(
				(candidate) => candidate.id === entry.playerId,
			);
			return {
				playerId: entry.playerId,
				playerName: player?.name || "",
				selected: selectedAnswerFor(entry),
				correct: entry.correct === true,
				pointsEarned: entry.pointsEarned || 0,
			};
		}),
		timedOut: false,
	});
	score = partyShowPlayerScores
		? partyPlayers.reduce((total, player) => total + player.score, 0)
		: partyPlayers.find((player) => player.id === partyPlayerId)?.score || 0;
	updatePartyScoreDisplay();
	const ownPoints = ownAnswer?.pointsEarned || 0;
	if (ownAnswer && ownAnswer.selectedIndex !== null) {
		showCompetitionPointsToast(ownPoints);
	}
	const pointsMessage = ownPoints > 0 ? ` ` : ownPoints < 0 ? `` : "";
	const answeringPlayerCount = message.answers.length;
	feedback.textContent = `${correctCount} of ${answeringPlayerCount} players answered correctly. Correct answer: ${formatPowerText(correctAnswer)}.${pointsMessage}`;
	feedback.className = partyHostDisplay
		? "motivation visible host-display-reveal"
		: `motivation visible ${ownAnswer?.correct || ownPoints > 0 ? "right" : "wrong"}`;
	competitionDecisionLocked = true;
	renderCompetitionControls();
	nextButton.disabled = !canControlPartyQuiz;
	skipButton.disabled = true;

	updateMeta();
	if (canControlPartyQuiz) {
		if (questionNumber >= selectedQuestionCount) {
			nextButton.textContent = "FINISH QUIZ";
			nextButton.setAttribute("aria-label", "Finish quiz");
		} else {
			nextButton.textContent = "NEXT";
			nextButton.setAttribute("aria-label", "Next question");
		}
	}
}

function beginPartyQuestion() {
	if (networkPartyActive) return;
	if (!partyModeActive) return;
	if (partyTurnTimer !== null) {
		clearTimeout(partyTurnTimer);
		partyTurnTimer = null;
	}
	if (partyTurnAnimation !== null) {
		clearInterval(partyTurnAnimation);
		partyTurnAnimation = null;
	}
	partyTurnToken++;
	partyTurnAnimating = false;
	partyChoices = [];
	partyTurns = shuffle(partyPlayers.map((player) => player.id));
	partyCurrentPlayer = null;

	setPartyAnswerAvailability(false);
	assignNextPartyPlayer();
}

function assignNextPartyPlayer() {
	if (partyTurns.length === 0 || answered || quizEnded) return;
	const token = ++partyTurnToken;
	const candidates = partyTurns
		.map((id) => partyPlayers.find((player) => player.id === id))
		.filter(Boolean);
	if (candidates.length === 1) {
		partyCurrentPlayer = candidates[0];
		partyTurnAnimating = false;
		showPartyTurn(partyCurrentPlayer);
		setPartyAnswerAvailability(true);
		return;
	}
	partyTurnAnimating = true;
	setPartyAnswerAvailability(false);
	const chosen = candidates[Math.floor(Math.random() * candidates.length)];
	let frame = 0;
	const frameCount = 10;
	showPartyTurn(candidates[0], true);
	partyTurnAnimation = setInterval(() => {
		if (token !== partyTurnToken) {
			clearInterval(partyTurnAnimation);
			partyTurnAnimation = null;
			return;
		}
		frame++;
		const visiblePlayer =
			frame >= frameCount ? chosen : candidates[frame % candidates.length];
		showPartyTurn(visiblePlayer, true);
		if (frame >= frameCount) {
			clearInterval(partyTurnAnimation);
			partyTurnAnimation = null;
			partyCurrentPlayer = chosen;
			partyTurnAnimating = false;
			showPartyTurn(chosen);
			setPartyAnswerAvailability(true);
		}
	}, 75);
}

function getPartyRoundPart() {
	return current?.interaction?.type === "party-multi-part"
		? current.interaction.part
		: null;
}

function getPartyHistoryQuestion() {
	const part = getPartyRoundPart();
	if (!part) return current.q;
	return `${current.q} — Part ${current.interaction.partIndex + 1} of ${current.interaction.totalParts}: ${part.prompt}`;
}

function getPartyRoundCorrectAnswer() {
	const part = getPartyRoundPart();
	if (!part) return current.a[current.c];
	return part.type === "multiple-choice"
		? part.options[part.correctIndex]
		: part.answer;
}

function renderWordMatchQuestion() {
	let blankNumber = 0;
	const showFullSentence = !networkPartyActive || partyHostDisplay;
	wordMatchAnswer.replaceChildren(
		...currentWordMatchQuestion.parts
			.filter((part) => part.missing || showFullSentence)
			.map((part) => {
				if (!part.missing) return document.createTextNode(part.text);
				blankNumber++;
				const input = document.createElement("input");
				input.type = "text";
				input.className = "word-match-blank";
				input.autocomplete = "off";
				input.setAttribute(
					"aria-label",
					`Missing course term ${blankNumber}`,
				);
				input.placeholder = showFullSentence
					? "________"
					: `Word ${blankNumber}`;
				return input;
			}),
	);
	wordMatchAnswer
		.querySelector(".word-match-blank")
		?.focus({ preventScroll: true });
}

function finishPartyQuestion(timedOut = false) {
	if (!partyModeActive || answered || quizEnded) return;
	if (partyTurnTimer !== null) {
		clearTimeout(partyTurnTimer);
		partyTurnTimer = null;
	}
	if (partyTurnAnimation !== null) {
		clearInterval(partyTurnAnimation);
		partyTurnAnimation = null;
	}
	partyTurnToken++;
	partyTurnAnimating = false;
	partyCurrentPlayer = null;
	stopQuestionTimer();
	answered = true;
	multiPartBuilder.querySelectorAll("button, textarea").forEach((control) => {
		control.disabled = true;
	});
	let correctThisQuestion = 0;
	let pointsThisQuestion = 0;
	partyChoices.forEach((choice) => {
		if (choice.selectedIndex === current.c) {
			correctThisQuestion++;
		}
		const player = partyPlayers.find((entry) => entry.id === choice.playerId);
		const pointsEarned = Number.isFinite(choice.pointsEarned)
			? choice.pointsEarned
			: choice.selectedIndex === current.c
				? 1
				: 0;
		if (player) player.score += pointsEarned;
		pointsThisQuestion += pointsEarned;
	});
	score += pointsThisQuestion;
	updatePartyComboStreaks(
		partyChoices
			.filter((choice) => choice.selectedIndex === current.c)
			.map((choice) => choice.playerId),
	);
	partyHistory.push({
		question: getPartyHistoryQuestion(),
		correctAnswer: getPartyRoundCorrectAnswer(),
		selections: partyChoices.map((choice) => {
			const player = partyPlayers.find((entry) => entry.id === choice.playerId);
			return {
				playerId: choice.playerId,
				playerName: player ? player.name : "",
				selected:
					choice.writtenResponse ??
					(choice.selectedIndex === null
						? ""
						: current.a[choice.selectedIndex]),
				correct: choice.selectedIndex === current.c,
				pointsEarned: Number.isFinite(choice.pointsEarned)
					? choice.pointsEarned
					: choice.selectedIndex === current.c
						? 1
						: 0,
			};
		}),
		timedOut,
	});
	const buttons = [...answersEl.querySelectorAll(".answer")];
	buttons.forEach((button) => {
		const index = Number(button.dataset.originalIndex);
		button.disabled = true;
		if (index === current.c) button.classList.add("correct");
		if (
			partyChoices.some(
				(choice) => choice.selectedIndex === index && index !== current.c,
			)
		) {
			button.classList.add("wrong");
		}
		updatePartyAnswerMarker(button);
	});
	feedback.textContent = `${correctThisQuestion} player${correctThisQuestion === 1 ? "" : "s"} got it right. Correct answer: ${formatPowerText(getPartyRoundCorrectAnswer())}`;
	feedback.className = "motivation visible";
	nextButton.disabled = false;
	skipButton.disabled = true;

	updateMeta();
}

function recordPartySelection(
	selectedIndex,
	writtenResponse = null,
	pointsEarned = null,
) {
	if (
		!quizStarted ||
		quizEnded ||
		answered ||
		!partyCurrentPlayer ||
		partyTurnAnimating
	)
		return;
	const player = partyCurrentPlayer;
	partyChoices.push({
		playerId: player.id,
		selectedIndex,
		...(typeof writtenResponse === "string" ? { writtenResponse } : {}),
		...(Number.isFinite(pointsEarned) ? { pointsEarned } : {}),
	});
	partyTurns = partyTurns.filter((id) => id !== player.id);
	if (selectedIndex !== null) {
		const button = answersEl.querySelector(
			`.answer[data-original-index="${selectedIndex}"]`,
		);
		if (button) updatePartyAnswerMarker(button);
	}
	partyCurrentPlayer = null;
	setPartyAnswerAvailability(false);
	if (partyTurns.length === 0) {
		finishPartyQuestion();
		return;
	}

	partyTurnTimer = setTimeout(() => {
		partyTurnTimer = null;
		assignNextPartyPlayer();
	}, 260);
}

function formatTime(seconds) {
	const safe = Math.max(0, Number(seconds) || 0);
	const mins = Math.floor(safe / 60);
	const secs = safe % 60;
	return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function toSuperscript(value) {
	const map = {
		0: "⁰",
		1: "¹",
		2: "²",
		3: "³",
		4: "⁴",
		5: "⁵",
		6: "⁶",
		7: "⁷",
		8: "⁸",
		9: "⁹",
	};
	return String(value)
		.split("")
		.map((char) => map[char] || char)
		.join("");
}

function formatPowerText(value) {
	if (typeof value !== "string") return value;

	return value.replace(/(\d+)\s*\^\s*(\d+)/g, (_, base, exponent) => {
		return `${base}${toSuperscript(exponent)}`;
	});
}

function getQuestionImageSource(question) {
	const imagePath =
		typeof question?.image === "string"
			? question.image
			: typeof question?.i === "string"
				? question.i
				: "";
	if (!imagePath) return "";
	return resolveAssetUrl(imagePath);
}

function openQuestionImage() {
	if (questionImageTrigger.hidden) return;
	questionImageExpanded.src = questionImage.src;
	questionImageExpanded.alt = questionImage.alt;
	questionImageDialog.showModal();
}

questionImageTrigger.addEventListener("click", openQuestionImage);
questionImageView.addEventListener("click", openQuestionImage);
questionImageClose.addEventListener("click", () => questionImageDialog.close());
questionImageDialog.addEventListener("click", (event) => {
	if (event.target === questionImageDialog) questionImageDialog.close();
});

function updateQuestionImage() {
	const imageSource = getQuestionImageSource(current);
	const hasImage = Boolean(imageSource);
	questionImageTrigger.hidden = !hasImage;
	questionImageView.hidden = isCompGFX || !hasImage;
	if (isCompGFX) {
		const faceIndex =
			((Math.round(compGfxRotation / 90) % compGfxFaceOrder.length) +
				compGfxFaceOrder.length) %
			compGfxFaceOrder.length;
		const rightFaceIndex =
			(faceIndex - 1 + compGfxFaceOrder.length) % compGfxFaceOrder.length;
		const rightFace = compGfxCube?.querySelector(
			`.gfx-cube-${compGfxFaceOrder[rightFaceIndex]}`,
		);
		if (hasImage && rightFace) {
			rightFace.removeAttribute("aria-hidden");
			rightFace.appendChild(questionImageTrigger);
		} else if (
			questionContentRow &&
			questionImageTrigger.parentElement !== questionContentRow
		) {
			questionContentRow.appendChild(questionImageTrigger);
		}
	} else if (
		questionContentRow &&
		questionImageTrigger.parentElement !== questionContentRow
	) {
		questionContentRow.appendChild(questionImageTrigger);
	}
	if (!hasImage) {
		questionImage.removeAttribute("src");
		questionImageExpanded.removeAttribute("src");
		return;
	}
	const altText = `Question image: ${current.q}`;
	questionImage.src = imageSource;
	questionImage.alt = altText;
	questionImageExpanded.src = imageSource;
	questionImageExpanded.alt = altText;
	if (isCompGFX && document.body.classList.contains("gfx-quiz-started")) {
		compGfxImageAnimation?.cancel();
		compGfxImageAnimation = null;
		const motionMode = window.quizHubPreferences.motionMode;
		const reduceMotion =
			motionMode === "reduced" ||
			window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		if (reduceMotion) {
			questionImageTrigger.style.opacity = "1";
		} else {
			questionImageTrigger.style.removeProperty("opacity");
			compGfxImageAnimation = questionImageTrigger.animate(
				[{ opacity: 0 }, { opacity: 1 }],
				{ duration: 450, delay: 120, easing: "ease-out", fill: "both" },
			);
		}
	}
}

function isOpenGLBuilderQuestion() {
	return (
		current?.interaction?.type === "opengl-transform-sequence" &&
		!partyModeActive &&
		!networkPartyActive
	);
}

function isMeshTableQuestion() {
	return (
		current?.interaction?.type === "mesh-table" &&
		!partyModeActive &&
		!networkPartyActive
	);
}

function isStatisticsSetQuestion() {
	return (
		current?.interaction?.type === "statistics-set" &&
		!partyModeActive &&
		!networkPartyActive
	);
}

function isNumericAnswerQuestion() {
	return (
		current?.interaction?.type === "numeric-answer" &&
		!partyModeActive &&
		!networkPartyActive
	);
}

function isMultiSelectAnswerQuestion() {
	return (
		current?.interaction?.type === "multi-select" &&
		!partyModeActive &&
		!networkPartyActive
	);
}

let multiSelectAttemptCount = 0;

function resetMultiSelectAnswerBuilder() {
	multiSelectAttemptCount = 0;
	multiSelectAnswerOptions.replaceChildren();
	multiSelectAnswerStatus.textContent =
		"Select all matching colors. You have 3 attempts.";
	multiSelectAnswerSolution.hidden = true;
	multiSelectAnswerSolution.textContent = "";
	multiSelectAnswerSubmit.disabled = false;

	const options = current?.interaction?.options || [];
	options.forEach((option, index) => {
		const label = document.createElement("label");
		label.className = "multi-select-option";
		const checkbox = document.createElement("input");
		checkbox.type = "checkbox";
		checkbox.value = option;
		checkbox.dataset.optionIndex = String(index);
		const text = document.createElement("span");
		text.textContent = option;
		label.append(checkbox, text);
		multiSelectAnswerOptions.appendChild(label);
	});
}

function isPiskelPracticeQuestion() {
	return (
		current?.interaction?.type === "piskel-practice" &&
		!partyModeActive &&
		!networkPartyActive
	);
}

function getPiskelStartingPixels() {
	const parsed = new Map();
	const source = current?.interaction?.pixels || "";
	if (source.includes("\n")) {
		source.split("\n").forEach((row, y) => {
			[...row].forEach((symbol, x) => {
				if (symbol === "B") parsed.set(`${x},${y}`, "#0000ff");
				if (symbol === "G") parsed.set(`${x},${y}`, "#00ff00");
			});
		});
		return parsed;
	}
	source
		.trim()
		.split(/\s+/)
		.filter(Boolean)
		.forEach((coordinate) => {
			const [x, y] = coordinate.split(",").map(Number);
			if (Number.isInteger(x) && Number.isInteger(y)) {
				parsed.set(`${x},${y}`, "#111111");
			}
		});
	return parsed;
}

function resetPiskelPracticeBuilder() {
	piskelPracticeAttemptCount = 0;
	piskelPracticeEditCount = 0;
	piskelPracticeTool = "pen";
	piskelPracticePixels = getPiskelStartingPixels();
	piskelPracticeStatus.textContent =
		"Erase unwanted pixels or add a smoother pixel. You have 3 attempts.";
	piskelPracticeSolution.hidden = true;
	piskelPracticeSubmit.disabled = false;
	piskelPenTool.disabled = false;
	piskelEraserTool.disabled = false;
	piskelResetTool.disabled = false;
	piskelPracticePalette
		.querySelectorAll(".piskel-practice-swatch")
		.forEach((swatch) => (swatch.disabled = false));
	piskelPenTool.classList.add("is-active");
	piskelEraserTool.classList.remove("is-active");
	piskelPenTool.setAttribute("aria-pressed", "true");
	piskelEraserTool.setAttribute("aria-pressed", "false");
	const palette = current?.interaction?.palette || [];
	piskelPracticePalette.hidden = palette.length === 0;
	piskelPracticePalette.replaceChildren();
	if (palette.length) {
		piskelPracticeColor = palette[0];
		palette.forEach((color, index) => {
			const swatch = document.createElement("button");
			swatch.type = "button";
			swatch.className = "piskel-practice-swatch";
			swatch.style.setProperty("--swatch-color", color);
			swatch.dataset.color = color;
			swatch.setAttribute("aria-label", `Use color ${color}`);
			swatch.classList.toggle("is-active", index === 0);
			piskelPracticePalette.appendChild(swatch);
		});
	}
	renderPiskelPracticeGrid();
}

function renderPiskelPracticeGrid() {
	const width = current?.interaction?.width || 32;
	const height = current?.interaction?.height || 32;
	piskelPracticeGrid.replaceChildren();
	piskelPracticeGrid.style.setProperty("--piskel-width", width);
	piskelPracticeGrid.style.setProperty("--piskel-height", height);

	for (let y = 0; y < height; y++) {
		for (let x = 0; x < width; x++) {
			const pixel = document.createElement("button");
			pixel.type = "button";
			pixel.className = "piskel-practice-pixel";
			pixel.dataset.x = String(x);
			pixel.dataset.y = String(y);
			pixel.setAttribute("role", "gridcell");
			pixel.setAttribute(
				"aria-label",
				`Pixel at column ${x + 1}, row ${y + 1}`,
			);
			const color = piskelPracticePixels.get(`${x},${y}`);
			pixel.classList.toggle("is-ink", Boolean(color));
			if (color) pixel.style.setProperty("--pixel-color", color);
			piskelPracticeGrid.appendChild(pixel);
		}
	}
}
function finishMultiSelectAnswerResponse(
	resultType,
	isCorrect,
	submitted = "",
) {
	isCorrect = shouldCountAsCorrect(resultType, isCorrect);
	stopQuestionTimer();
	answered = true;
	const correctAnswer = current.interaction.correctAnswers.join(", ");
	if (isCorrect) {
		combo++;
		longestCombo = Math.max(longestCombo, combo);
		if (combo > 1 && !isStatisticsPracticeQuiz) showComboPopup();
		score++;
		playCorrectAnswerFeedback();
		feedback.textContent = "Correct!";
		feedback.className = "motivation visible right";
		multiSelectAnswerStatus.textContent = "Correct answer.";
	} else {
		resetComboAfterIncorrectAnswer();
		if (resultType === "answer") playSound("incorrect");
		multiSelectAnswerSolution.textContent = `Correct answer: ${correctAnswer}`;
		multiSelectAnswerSolution.hidden = false;
		feedback.textContent =
			resultType === "skip"
				? "Skipped. The correct answers are shown below."
				: resultType === "timeout"
					? "Time expired. The correct answers are shown below."
					: "No attempts remaining. The correct answers are shown below.";
		feedback.className = "motivation visible wrong";
		multiSelectAnswerStatus.textContent = feedback.textContent;
	}
	history.push({
		question: current.q,
		questionIndex: currentQuestionIndex,
		selected: resultType === "answer" ? submitted : "",
		correctAnswer,
		correct: isCorrect,
		skipped: resultType === "skip",
		timedOut: resultType === "timeout",
	});
	multiSelectAnswerOptions
		.querySelectorAll("input")
		.forEach((input) => (input.disabled = true));
	multiSelectAnswerSubmit.disabled = true;
	nextButton.disabled = false;
	skipButton.disabled = true;
	skipButton.classList.remove("skip-show");
	skipButton.classList.add("skip-hidden", "animate-hide");
	skipButton.style.setProperty("opacity", "0", "important");
	skipButton.style.setProperty("visibility", "hidden", "important");
	skipButton.style.setProperty("pointer-events", "none", "important");
	updateMeta();
}

function resetNumericAnswerBuilder() {
	numericAnswerAttemptCount = 0;
	numericAnswerInput.value = "";
	numericAnswerInput.disabled = false;
	numericAnswerStatus.textContent = "Enter a number. You have 3 attempts.";
	numericAnswerSolution.textContent = "";
	numericAnswerSolution.hidden = true;
	numericAnswerSubmit.disabled = false;
}

function resetStatisticsSetBuilder() {
	statisticsSetAttemptCount = 0;
	statisticsSetInputs.forEach((input) => {
		input.value = "";
		input.disabled = false;
	});
	statisticsSetResult.textContent = "";
	statisticsSetResult.hidden = true;
	statisticsSetSolution.textContent = "";
	statisticsSetSolution.hidden = true;
	statisticsSetStatus.textContent =
		"Enter all five integers, then check your set. You have 3 attempts.";
	statisticsSetSubmit.disabled = false;
}

function calculateStatisticsSet(values) {
	const mean = values.reduce((sum, value) => sum + value, 0) / values.length;
	const counts = new Map();
	values.forEach((value) => counts.set(value, (counts.get(value) || 0) + 1));
	const highestFrequency = Math.max(...counts.values());
	const modes = [...counts]
		.filter(([, frequency]) => frequency === highestFrequency)
		.map(([value]) => value)
		.sort((left, right) => left - right);
	return {
		mean,
		modes: highestFrequency > 1 ? modes : [],
	};
}

function finishStatisticsSetResponse(resultType, isCorrect, submitted = "") {
	isCorrect = shouldCountAsCorrect(resultType, isCorrect);
	stopQuestionTimer();
	answered = true;
	if (isCorrect) {
		combo++;
		longestCombo = Math.max(longestCombo, combo);
		if (combo > 1) showComboPopup();
		score++;
		playCorrectAnswerFeedback();
		feedback.textContent = "Correct! Your set has a mean of 4 and a mode of 6.";
		feedback.className = "motivation visible right";
		statisticsSetStatus.textContent = "Correct set.";
	} else {
		resetComboAfterIncorrectAnswer();
		if (resultType === "answer") playSound("incorrect");
		statisticsSetSolution.textContent = `One correct answer: ${current.a[current.c]}.`;
		statisticsSetSolution.hidden = false;
		feedback.textContent =
			resultType === "skip"
				? "Skipped. A correct set has a mean of 4 and a mode of 6."
				: resultType === "timeout"
					? "Time expired. A correct set has a mean of 4 and a mode of 6."
					: "No attempts remaining. A correct set has a mean of 4 and a mode of 6.";
		feedback.className = "motivation visible wrong";
		statisticsSetStatus.textContent = feedback.textContent;
	}
	history.push({
		question: current.q,
		questionIndex: currentQuestionIndex,
		selected: resultType === "answer" ? submitted : "",
		correctAnswer: "A set with a mean of 4 and a mode of 6",
		correct: isCorrect,
		skipped: resultType === "skip",
		timedOut: resultType === "timeout",
	});
	statisticsSetInputs.forEach((input) => {
		input.disabled = true;
	});
	statisticsSetSubmit.disabled = true;
	nextButton.disabled = false;
	skipButton.disabled = true;
	skipButton.classList.remove("skip-show");
	skipButton.classList.add("skip-hidden", "animate-hide");
	skipButton.style.setProperty("opacity", "0", "important");
	skipButton.style.setProperty("visibility", "hidden", "important");
	skipButton.style.setProperty("pointer-events", "none", "important");
	updateMeta();
}

function finishNumericAnswerResponse(resultType, isCorrect, submitted = "") {
	isCorrect = shouldCountAsCorrect(resultType, isCorrect);
	stopQuestionTimer();
	answered = true;
	const correctAnswer = current.a[current.c];
	if (isCorrect) {
		combo++;
		longestCombo = Math.max(longestCombo, combo);
		if (combo > 1 && !isStatisticsPracticeQuiz) showComboPopup();
		score++;
		playCorrectAnswerFeedback();
		feedback.textContent = "Correct!";
		feedback.className = "motivation visible right";
		numericAnswerStatus.textContent = "Correct answer.";
	} else {
		resetComboAfterIncorrectAnswer();
		if (resultType === "answer") playSound("incorrect");
		numericAnswerSolution.textContent = `Correct answer: ${correctAnswer}`;
		numericAnswerSolution.hidden = false;
		feedback.textContent =
			resultType === "skip"
				? "Skipped. The correct answer is shown below."
				: resultType === "timeout"
					? "Time expired. The correct answer is shown below."
					: "No attempts remaining. The correct answer is shown below.";
		feedback.className = "motivation visible wrong";
		numericAnswerStatus.textContent = feedback.textContent;
	}
	history.push({
		question: current.q,
		questionIndex: currentQuestionIndex,
		selected: resultType === "answer" ? submitted : "",
		correctAnswer,
		correct: isCorrect,
		skipped: resultType === "skip",
		timedOut: resultType === "timeout",
	});
	numericAnswerInput.disabled = true;
	numericAnswerSubmit.disabled = true;
	nextButton.disabled = false;
	skipButton.disabled = true;
	skipButton.classList.remove("skip-show");
	skipButton.classList.add("skip-hidden", "animate-hide");
	skipButton.style.setProperty("opacity", "0", "important");
	skipButton.style.setProperty("visibility", "hidden", "important");
	skipButton.style.setProperty("pointer-events", "none", "important");
	updateMeta();
}

function getPiskelSolutionPixels() {
	if (current?.interaction?.solutionPixels) {
		const source = current.interaction.solutionPixels;
		const parsed = new Map();
		if (source.includes("\n")) {
			source.split("\n").forEach((row, y) => {
				[...row].forEach((symbol, x) => {
					if (symbol === "B") parsed.set(`${x},${y}`, "#111111");
					if (symbol === "G") parsed.set(`${x},${y}`, "#00ff00");
				});
			});
		} else {
			source
				.trim()
				.split(/\s+/)
				.filter(Boolean)
				.forEach((coordinate) => {
					const separator = coordinate.lastIndexOf(":");
					if (separator >= 0) {
						parsed.set(
							coordinate.slice(0, separator),
							coordinate.slice(separator + 1),
						);
					} else {
						const [x, y] = coordinate.split(",").map(Number);
						if (Number.isInteger(x) && Number.isInteger(y)) {
							parsed.set(`${x},${y}`, "#111111");
						}
					}
				});
		}
		return parsed;
	}
	const solution = getPiskelStartingPixels();
	const interaction = current?.interaction || {};
	(interaction.solutionRemovedPixels || "")
		.trim()
		.split(/\s+/)
		.filter(Boolean)
		.forEach((coordinate) => solution.delete(coordinate));
	(interaction.solutionChangedPixels || "")
		.trim()
		.split(/\s+/)
		.filter(Boolean)
		.forEach((entry) => {
			const separator = entry.lastIndexOf(":");
			if (separator < 0) return;
			solution.set(entry.slice(0, separator), entry.slice(separator + 1));
		});
	return solution;
}

function showPiskelCorrectAnswer() {
	piskelPracticePixels = getPiskelSolutionPixels();
	renderPiskelPracticeGrid();
	piskelPracticeSolution.hidden = false;
	piskelPracticeSolution.textContent =
		"The canvas above shows the corrected Piskel example.";
}

function finishPiskelPracticeResponse(resultType, isCorrect, submitted = "") {
	isCorrect = shouldCountAsCorrect(resultType, isCorrect);
	stopQuestionTimer();
	answered = true;
	const correctAnswer = current.a[current.c];
	if (isCorrect) {
		combo++;
		longestCombo = Math.max(longestCombo, combo);
		if (combo > 1 && !isStatisticsPracticeQuiz) showComboPopup();
		score++;
		playCorrectAnswerFeedback();
		feedback.textContent = "Good repair!";
		feedback.className = "motivation visible right";
		piskelPracticeStatus.textContent =
			"Your outline has been checked and the repair is complete.";
	} else {
		resetComboAfterIncorrectAnswer();
		if (resultType === "answer") playSound("incorrect");
		feedback.textContent =
			resultType === "skip"
				? "Skipped. The correct Piskel repair is shown above."
				: resultType === "timeout"
					? "Time expired. The correct Piskel repair is shown above."
					: "No attempts remaining. The correct Piskel repair is shown above.";
		feedback.className = "motivation visible wrong";
		piskelPracticeStatus.textContent = feedback.textContent;
		showPiskelCorrectAnswer();
	}
	history.push({
		question: current.q,
		questionIndex: currentQuestionIndex,
		selected: resultType === "answer" ? submitted : "",
		correctAnswer,
		correct: isCorrect,
		skipped: resultType === "skip",
		timedOut: resultType === "timeout",
	});
	piskelPracticeGrid
		.querySelectorAll(".piskel-practice-pixel")
		.forEach((pixel) => (pixel.disabled = true));
	piskelPracticeSubmit.disabled = true;
	piskelPenTool.disabled = true;
	piskelEraserTool.disabled = true;
	piskelResetTool.disabled = true;
	piskelPracticePalette
		.querySelectorAll(".piskel-practice-swatch")
		.forEach((swatch) => (swatch.disabled = true));
	nextButton.disabled = false;
	skipButton.disabled = true;
	skipButton.classList.remove("skip-show");
	skipButton.classList.add("skip-hidden", "animate-hide");
	skipButton.style.setProperty("opacity", "0", "important");
	skipButton.style.setProperty("visibility", "hidden", "important");
	skipButton.style.setProperty("pointer-events", "none", "important");
	updateMeta();
}

function resetMeshTableBuilder() {
	const interaction = current.interaction;
	const isVertexTable = interaction.table === "vertices";
	meshTableAttemptCount = 0;
	const table = document.createElement("table");
	table.className = "mesh-answer-table";
	const caption = document.createElement("caption");
	caption.textContent = isVertexTable
		? "Vertex table — enter each vertex's coordinates."
		: "Face table — enter the vertex IDs separated by commas (for example, V1, V2, V3).";
	table.appendChild(caption);

	const head = document.createElement("thead");
	const headerRow = document.createElement("tr");
	const rowHeader = document.createElement("th");
	rowHeader.scope = "col";
	rowHeader.textContent = isVertexTable ? "Vertex ID" : "Face ID";
	headerRow.appendChild(rowHeader);
	interaction.columnHeaders.forEach((label) => {
		const header = document.createElement("th");
		header.scope = "col";
		header.textContent = label;
		headerRow.appendChild(header);
	});
	head.appendChild(headerRow);
	table.appendChild(head);

	const body = document.createElement("tbody");
	interaction.correctTable.forEach((values, rowIndex) => {
		const row = document.createElement("tr");
		const idHeader = document.createElement("th");
		idHeader.scope = "row";
		idHeader.textContent = `${interaction.rowPrefix}${rowIndex}`;
		row.appendChild(idHeader);
		values.forEach((_, columnIndex) => {
			const cell = document.createElement("td");
			const input = document.createElement("input");
			input.type = "text";
			input.inputMode = isVertexTable ? "decimal" : "text";
			input.placeholder = isVertexTable ? "0" : "V?, V?, ...";
			input.autocomplete = "off";
			input.spellcheck = false;
			input.dataset.row = String(rowIndex);
			input.dataset.column = String(columnIndex);
			input.setAttribute(
				"aria-label",
				isVertexTable
					? `Vertex ${interaction.rowPrefix}${rowIndex}, ${interaction.columnHeaders[columnIndex]}`
					: `Face ${interaction.rowPrefix}${rowIndex}, comma-separated vertex IDs`,
			);
			cell.appendChild(input);
			row.appendChild(cell);
		});
		body.appendChild(row);
	});
	table.appendChild(body);
	tableAnswerScroll.replaceChildren(table);
	tableAnswerStatus.textContent =
		"Fill in every cell, then check your table. You have 3 attempts.";
	tableAnswerSubmit.disabled = false;
}

function showMeshTableSolution() {
	const { table, correctTable, columnHeaders, rowPrefix } = current.interaction;
	const solution = document.createElement("table");
	solution.className = "mesh-answer-table mesh-answer-solution";
	const caption = document.createElement("caption");
	caption.textContent = "Correct answer";
	solution.appendChild(caption);

	const head = document.createElement("thead");
	const headerRow = document.createElement("tr");
	[table === "vertices" ? "Vertex ID" : "Face ID", ...columnHeaders].forEach(
		(label) => {
			const header = document.createElement("th");
			header.scope = "col";
			header.textContent = label;
			headerRow.appendChild(header);
		},
	);
	head.appendChild(headerRow);
	solution.appendChild(head);

	const body = document.createElement("tbody");
	correctTable.forEach((values, rowIndex) => {
		const row = document.createElement("tr");
		const idHeader = document.createElement("th");
		idHeader.scope = "row";
		idHeader.textContent = `${rowPrefix}${rowIndex}`;
		row.appendChild(idHeader);
		values.forEach((value) => {
			const cell = document.createElement("td");
			cell.textContent = value;
			row.appendChild(cell);
		});
		body.appendChild(row);
	});
	solution.appendChild(body);
	tableAnswerScroll.appendChild(solution);
	tableAnswerScroll.scrollTop = tableAnswerScroll.scrollHeight;
}

function readMeshTableAnswer() {
	return [...tableAnswerScroll.querySelectorAll("tbody tr")].map((row) =>
		[...row.querySelectorAll("input")].map((input) => input.value.trim()),
	);
}

function isMeshTableAnswerCorrect(values) {
	const { table, correctTable } = current.interaction;
	if (values.length !== correctTable.length) return false;
	return values.every(
		(row, rowIndex) =>
			row.length === correctTable[rowIndex].length &&
			row.every((value, columnIndex) => {
				const expected = correctTable[rowIndex][columnIndex];
				if (table === "vertices") {
					return (
						value !== "" &&
						Number.isFinite(Number(value)) &&
						Number(value) === Number(expected)
					);
				}
				const submittedReferences = value
					.split(",")
					.map((reference) => reference.trim());
				const expectedReferences = String(expected)
					.split(",")
					.map((reference) => reference.trim());
				return (
					submittedReferences.length === expectedReferences.length &&
					submittedReferences.every(
						(reference, index) =>
							/^v?\d+$/i.test(reference) &&
							/^v?\d+$/i.test(expectedReferences[index]) &&
							Number(reference.replace(/^v/i, "")) ===
								Number(expectedReferences[index].replace(/^v/i, "")),
					)
				);
			}),
	);
}

function finishMeshTableResponse(resultType, isCorrect, submitted = "") {
	isCorrect = shouldCountAsCorrect(resultType, isCorrect);
	stopQuestionTimer();
	answered = true;
	if (isCorrect) {
		combo++;
		longestCombo = Math.max(longestCombo, combo);
		if (combo > 1) showComboPopup();
		score++;
		playCorrectAnswerFeedback();
		feedback.textContent = "Correct! Your table matches the answer.";
		feedback.className = "motivation visible right";
		tableAnswerStatus.textContent = "Correct table.";
	} else {
		resetComboAfterIncorrectAnswer();
		if (resultType === "answer") playSound("incorrect");
		feedback.textContent =
			resultType === "skip"
				? "Skipped. The correct answer is shown below."
				: resultType === "timeout"
					? "Time expired. The correct answer is shown below."
					: "No attempts remaining. The correct answer is shown below.";
		feedback.className = "motivation visible wrong";
		tableAnswerStatus.textContent = feedback.textContent;
		showMeshTableSolution();
	}
	history.push({
		question: current.q,
		questionIndex: currentQuestionIndex,
		selected: resultType === "answer" ? submitted : "",
		correctAnswer: JSON.stringify(current.interaction.correctTable),
		correct: isCorrect,
		skipped: resultType === "skip",
		timedOut: resultType === "timeout",
	});
	tableAnswerBuilder.querySelectorAll("input,button").forEach((control) => {
		control.disabled = true;
	});
	nextButton.disabled = false;
	skipButton.disabled = true;
	skipButton.classList.remove("skip-show");
	skipButton.classList.add("skip-hidden", "animate-hide");
	skipButton.style.setProperty("opacity", "0", "important");
	skipButton.style.setProperty("visibility", "hidden", "important");
	skipButton.style.setProperty("pointer-events", "none", "important");
	updateMeta();
}

function formatOpenGLNumber(value) {
	if (typeof value === "string" && value.trim() === "") return "?";
	return Number(value).toFixed(1);
}

function getOpenGLSolutionText() {
	return current.interaction.solution
		.map((step) => {
			if (step.function === "translate") {
				return `glTranslatef(${formatOpenGLNumber(step.tx)}, ${formatOpenGLNumber(step.ty)}, 0.0);`;
			}
			if (step.function === "rotate") {
				return `glRotatef(${formatOpenGLNumber(step.angle)}, 0.0, 0.0, 1.0);`;
			}
			return `glScalef(${formatOpenGLNumber(step.sx)}, ${formatOpenGLNumber(step.sy)}, 1.0);`;
		})
		.join("\n");
}

function resetOpenGLBuilder() {
	openglAttemptCount = 0;
	openglSequence.replaceChildren();
	openglSolution.hidden = true;
	openglSolution.querySelector("code").textContent = "";
	openglAttempts.textContent = "3 attempts remaining";
	openglSubmit.disabled = false;
	openglBuilder.querySelectorAll("[data-transform-add]").forEach((button) => {
		button.disabled = false;
	});
}

function appendOpenGLCode(row, text) {
	const code = document.createElement("span");
	code.textContent = text;
	row.appendChild(code);
}

function appendOpenGLInput(row, parameter, label) {
	const input = document.createElement("input");
	input.type = "number";
	input.step = "any";
	input.inputMode = "decimal";
	input.required = true;
	input.dataset.parameter = parameter;
	input.setAttribute("aria-label", label);
	input.placeholder = parameter;
	row.appendChild(input);
}

function addOpenGLTransform(type) {
	if (
		!isOpenGLBuilderQuestion() ||
		answered ||
		openglSequence.querySelector(`[data-transform="${type}"]`)
	)
		return;

	const row = document.createElement("li");
	row.className = "opengl-sequence-row";
	row.dataset.transform = type;
	row.setAttribute("aria-label", `${type} transformation`);
	if (type === "translate") {
		appendOpenGLCode(row, "glTranslatef(");
		appendOpenGLInput(row, "tx", "Translation x (tx)");
		appendOpenGLCode(row, ", ");
		appendOpenGLInput(row, "ty", "Translation y (ty)");
		appendOpenGLCode(row, ", 0.0);");
	} else if (type === "rotate") {
		appendOpenGLCode(row, "glRotatef(");
		appendOpenGLInput(row, "angle", "Rotation angle");
		appendOpenGLCode(row, ", 0.0, 0.0, 1.0);");
	} else {
		appendOpenGLCode(row, "glScalef(");
		appendOpenGLInput(row, "sx", "Scale x (sx)");
		appendOpenGLCode(row, ", ");
		appendOpenGLInput(row, "sy", "Scale y (sy)");
		appendOpenGLCode(row, ", 1.0);");
	}
	const removeButton = document.createElement("button");
	removeButton.type = "button";
	removeButton.className = "opengl-remove-transform";
	removeButton.setAttribute("aria-label", `Remove ${type} transformation`);
	removeButton.textContent = "×";
	removeButton.addEventListener("click", () => {
		if (answered) return;
		row.remove();
		const addButton = openglBuilder.querySelector(
			`[data-transform-add="${type}"]`,
		);
		addButton.disabled = false;
	});
	row.appendChild(removeButton);
	openglSequence.appendChild(row);
	openglBuilder.querySelector(`[data-transform-add="${type}"]`).disabled = true;
}

function getOpenGLSubmittedText() {
	return [...openglSequence.querySelectorAll(".opengl-sequence-row")]
		.map((row) => {
			const type = row.dataset.transform;
			const fields = [...row.querySelectorAll("input")];
			if (type === "translate") {
				return `glTranslatef(${formatOpenGLNumber(fields[0].value)}, ${formatOpenGLNumber(fields[1].value)}, 0.0);`;
			}
			if (type === "rotate") {
				return `glRotatef(${formatOpenGLNumber(fields[0].value)}, 0.0, 0.0, 1.0);`;
			}
			return `glScalef(${formatOpenGLNumber(fields[0].value)}, ${formatOpenGLNumber(fields[1].value)}, 1.0);`;
		})
		.join("\n");
}

function isOpenGLSubmittedAnswerCorrect() {
	const rows = [...openglSequence.querySelectorAll(".opengl-sequence-row")];
	const solution = current.interaction.solution;
	if (rows.length !== solution.length) return false;
	return rows.every((row, index) => {
		const expected = solution[index];
		if (row.dataset.transform !== expected.function) return false;
		const values = [...row.querySelectorAll("input")].map(
			(input) => input.value,
		);
		if (
			values.some(
				(value) => value.trim() === "" || !Number.isFinite(Number(value)),
			)
		)
			return false;
		if (expected.function === "translate") {
			return (
				Number(values[0]) === expected.tx && Number(values[1]) === expected.ty
			);
		}
		if (expected.function === "scale") {
			return (
				Number(values[0]) === expected.sx && Number(values[1]) === expected.sy
			);
		}
		return Number(values[0]) === expected.angle;
	});
}

function finishOpenGLResponse(resultType, isCorrect, submitted = "") {
	isCorrect = shouldCountAsCorrect(resultType, isCorrect);
	stopQuestionTimer();
	answered = true;
	if (isCorrect) {
		combo++;
		longestCombo = Math.max(longestCombo, combo);
		if (combo > 1) showComboPopup();
		score++;
		playCorrectAnswerFeedback();
		feedback.textContent =
			"Correct! You built the right transformation sequence.";
		feedback.className = "motivation visible right";
	} else {
		resetComboAfterIncorrectAnswer();
		if (resultType === "answer") playSound("incorrect");
		feedback.textContent =
			resultType === "timeout"
				? "Time expired."
				: resultType === "skip"
					? "Skipped."
					: "No attempts remaining.";
		feedback.className = "motivation visible wrong";
		openglSolution.querySelector("code").textContent = getOpenGLSolutionText();
		openglSolution.hidden = false;
	}
	history.push({
		question: current.q,
		questionIndex: currentQuestionIndex,
		selected: resultType === "answer" ? submitted : "",
		correctAnswer: getOpenGLSolutionText(),
		correct: isCorrect,
		skipped: resultType === "skip",
		timedOut: resultType === "timeout",
	});
	openglBuilder.querySelectorAll("button,input").forEach((control) => {
		control.disabled = true;
	});
	openglAttempts.textContent = `${openglAttemptCount} of 3 attempts used`;
	nextButton.disabled = false;
	skipButton.disabled = true;
	skipButton.classList.remove("skip-show");
	skipButton.classList.add("skip-hidden", "animate-hide");
	skipButton.style.setProperty("opacity", "0", "important");
	skipButton.style.setProperty("visibility", "hidden", "important");
	skipButton.style.setProperty("pointer-events", "none", "important");
	updateMeta();
}

openglBuilder.querySelectorAll("[data-transform-add]").forEach((button) => {
	button.addEventListener("click", () =>
		addOpenGLTransform(button.dataset.transformAdd),
	);
});
function setPiskelTool(tool) {
	piskelPracticeTool = tool;
	piskelPenTool.classList.toggle("is-active", tool === "pen");
	piskelEraserTool.classList.toggle("is-active", tool === "eraser");
	piskelPenTool.setAttribute("aria-pressed", String(tool === "pen"));
	piskelEraserTool.setAttribute("aria-pressed", String(tool === "eraser"));
}

piskelPenTool.addEventListener("click", () => setPiskelTool("pen"));
piskelEraserTool.addEventListener("click", () => setPiskelTool("eraser"));
piskelPracticePalette.addEventListener("click", (event) => {
	const swatch = event.target.closest(".piskel-practice-swatch");
	if (!swatch) return;
	piskelPracticeColor = swatch.dataset.color;
	piskelPracticePalette
		.querySelectorAll(".piskel-practice-swatch")
		.forEach((item) => item.classList.toggle("is-active", item === swatch));
	setPiskelTool("pen");
});
piskelResetTool.addEventListener("click", () => {
	if (!isPiskelPracticeQuestion() || answered) return;
	resetPiskelPracticeBuilder();
});
multiSelectAnswerSubmit.addEventListener("click", () => {
	if (!isMultiSelectAnswerQuestion() || answered) return;
	const selected = [
		...multiSelectAnswerOptions.querySelectorAll("input:checked"),
	].map((input) => input.value);
	if (selected.length === 0) {
		multiSelectAttemptCount++;
		const remaining = 3 - multiSelectAttemptCount;
		if (remaining <= 0) {
			finishMultiSelectAnswerResponse("answer", false, "");
			return;
		}
		multiSelectAnswerStatus.textContent = `Select at least one color. ${remaining} ${remaining === 1 ? "try" : "tries"} remaining.`;
		return;
	}
	const correct = current.interaction.correctAnswers;
	const isCorrect =
		selected.length === correct.length &&
		selected.every((option) => correct.includes(option));
	multiSelectAttemptCount++;
	if (
		isCorrect ||
		multiSelectAttemptCount >= 3 ||
		cheatAlwaysRightAnswer ||
		cheatAlwaysPerfectScore
	) {
		finishMultiSelectAnswerResponse(
			"answer",
			isCorrect || cheatAlwaysRightAnswer || cheatAlwaysPerfectScore,
			selected.join(", "),
		);
		return;
	}
	playSound("incorrect");
	const remaining = 3 - multiSelectAttemptCount;
	multiSelectAnswerStatus.textContent = `Not quite. ${remaining} ${remaining === 1 ? "try" : "tries"} remaining.`;
});

piskelPracticeGrid.addEventListener("click", (event) => {
	const pixel = event.target.closest(".piskel-practice-pixel");
	if (!pixel || !isPiskelPracticeQuestion() || answered) return;
	const coordinate = `${pixel.dataset.x},${pixel.dataset.y}`;
	const wasInk = piskelPracticePixels.has(coordinate);
	const willBeInk = piskelPracticeTool === "pen";
	const previousColor = piskelPracticePixels.get(coordinate);
	const changed =
		wasInk !== willBeInk ||
		(willBeInk && previousColor !== piskelPracticeColor);
	if (changed) {
		piskelPracticeEditCount++;
		if (willBeInk) piskelPracticePixels.set(coordinate, piskelPracticeColor);
		else piskelPracticePixels.delete(coordinate);
		pixel.classList.toggle("is-ink", willBeInk);
		pixel.style.setProperty("--pixel-color", piskelPracticeColor);
		piskelPracticeStatus.textContent =
			piskelPracticeEditCount === 1
				? "1 edit made."
				: `${piskelPracticeEditCount} edits made.`;
	}
});
piskelPracticeSubmit.addEventListener("click", () => {
	if (!isPiskelPracticeQuestion() || answered) return;
	const requiredRemoved = (current?.interaction?.solutionRemovedPixels || "")
		.trim()
		.split(/\s+/)
		.filter(Boolean);
	const changedEntries = (current?.interaction?.solutionChangedPixels || "")
		.trim()
		.split(/\s+/)
		.filter(Boolean);
	const removedRequiredPixels =
		requiredRemoved.length > 0 &&
		requiredRemoved.every(
			(coordinate) => !piskelPracticePixels.has(coordinate),
		);
	let matchedBlendPixels = 0;
	if (changedEntries.length > 0) {
		matchedBlendPixels = changedEntries.filter((entry) => {
			const separator = entry.lastIndexOf(":");
			if (separator < 0) return false;
			const coordinate = entry.slice(0, separator);
			const color = entry.slice(separator + 1);
			return piskelPracticePixels.get(coordinate) === color;
		}).length;
	}
	const requiredChangesMet = current?.interaction?.solutionPixels
		? piskelPracticeEditCount >= 3
		: requiredRemoved.length > 0
			? removedRequiredPixels
			: changedEntries.length > 0 &&
				matchedBlendPixels >= Math.min(3, changedEntries.length);
	const isIncomplete = piskelPracticeEditCount === 0 || !requiredChangesMet;
	if (isIncomplete) {
		piskelPracticeAttemptCount++;
		const remaining = 3 - piskelPracticeAttemptCount;
		if (remaining <= 0) {
			finishPiskelPracticeResponse(
				"answer",
				false,
				"Piskel repair not completed",
			);
			return;
		}
		playSound("incorrect");
		piskelPracticeStatus.textContent = `The repair is not complete yet. ${remaining} ${remaining === 1 ? "try" : "tries"} remaining.`;
		return;
	}
	finishPiskelPracticeResponse(
		"answer",
		true,
		`${piskelPracticeEditCount} pixel edits`,
	);
});

openglSubmit.addEventListener("click", () => {
	if (!isOpenGLBuilderQuestion() || answered) return;
	if (openglSequence.querySelectorAll(".opengl-sequence-row").length !== 3) {
		openglAttempts.textContent =
			"Add all three transformations before checking your answer.";
		return;
	}
	openglAttemptCount++;
	const isCorrect =
		isOpenGLSubmittedAnswerCorrect() ||
		cheatAlwaysRightAnswer ||
		cheatAlwaysPerfectScore;
	if (isCorrect || openglAttemptCount >= 3) {
		finishOpenGLResponse("answer", isCorrect, getOpenGLSubmittedText());
		return;
	}
	playSound("incorrect");
	const remaining = 3 - openglAttemptCount;
	openglAttempts.textContent = `Not quite. ${remaining} ${remaining === 1 ? "try" : "tries"} remaining. Edit the values or remove and re-add functions to change the order.`;
});
tableAnswerSubmit.addEventListener("click", () => {
	if (!isMeshTableQuestion() || answered) return;
	const values = readMeshTableAnswer();
	if (values.some((row) => row.some((value) => value === ""))) {
		tableAnswerStatus.textContent =
			"Fill in every cell before checking your table.";
		[...tableAnswerScroll.querySelectorAll("input")]
			.find((input) => input.value.trim() === "")
			?.focus();
		return;
	}
	if (
		isMeshTableAnswerCorrect(values) ||
		cheatAlwaysRightAnswer ||
		cheatAlwaysPerfectScore
	) {
		finishMeshTableResponse("answer", true, JSON.stringify(values));
		return;
	}
	meshTableAttemptCount++;
	if (meshTableAttemptCount >= 3) {
		finishMeshTableResponse("answer", false, JSON.stringify(values));
		return;
	}
	playSound("incorrect");
	const remaining = 3 - meshTableAttemptCount;
	tableAnswerStatus.textContent = `Not quite. ${remaining} ${remaining === 1 ? "attempt" : "attempts"} remaining. Edit your entries and try again.`;
});
statisticsSetSubmit.addEventListener("click", () => {
	if (!isStatisticsSetQuestion() || answered) return;
	const values = statisticsSetInputs.map((input) => input.value.trim());
	const invalidIndex = values.findIndex(
		(value) => value === "" || !Number.isInteger(Number(value)),
	);
	if (invalidIndex !== -1) {
		statisticsSetStatus.textContent =
			"Enter an integer in each of the five boxes before checking.";
		statisticsSetInputs[invalidIndex].focus();
		return;
	}
	const numbers = values.map(Number);
	const { mean, modes } = calculateStatisticsSet(numbers);
	const modeText =
		modes.length === 0
			? "No mode"
			: modes.map((mode) => String(mode)).join(", ");
	const modeSummary =
		modes.length === 0
			? "No mode"
			: `${modes.length === 1 ? "Mode" : "Modes"} = ${modeText}`;
	statisticsSetResult.textContent = `Your set: mean = ${mean}; ${modeSummary}.`;
	statisticsSetResult.hidden = false;
	const isCorrect =
		(mean === current.interaction.targetMean &&
			modes.includes(current.interaction.targetMode)) ||
		cheatAlwaysRightAnswer ||
		cheatAlwaysPerfectScore;
	if (isCorrect) {
		finishStatisticsSetResponse("answer", true, JSON.stringify(numbers));
		return;
	}
	statisticsSetAttemptCount++;
	if (statisticsSetAttemptCount >= 3) {
		finishStatisticsSetResponse("answer", false, JSON.stringify(numbers));
		return;
	}
	playSound("incorrect");
	const remaining = 3 - statisticsSetAttemptCount;
	statisticsSetStatus.textContent = `Not quite. ${remaining} ${remaining === 1 ? "attempt" : "attempts"} remaining. Edit your set and try again.`;
});
numericAnswerSubmit.addEventListener("click", () => {
	if (!isNumericAnswerQuestion() || answered) return;
	const submitted = numericAnswerInput.value.trim();
	if (submitted === "" || !Number.isFinite(Number(submitted))) {
		numericAnswerStatus.textContent = "Enter a valid number before checking.";
		numericAnswerInput.focus();
		return;
	}
	const target = Number(current.a[current.c]);
	const tolerance = Number(current.interaction.tolerance) || 0;
	const isCorrect =
		Math.abs(Number(submitted) - target) <= tolerance ||
		cheatAlwaysRightAnswer ||
		cheatAlwaysPerfectScore;
	if (isCorrect) {
		finishNumericAnswerResponse("answer", true, submitted);
		return;
	}
	numericAnswerAttemptCount++;
	if (isStatisticsPracticeQuiz) {
		resetComboAfterIncorrectAnswer();
	}
	if (numericAnswerAttemptCount >= 3) {
		if (isStatisticsPracticeQuiz) {
			const gameOver = loseStatisticsPracticeHeart();
			updateMeta();
			if (gameOver) {
				finishNumericAnswerResponse("answer", false, submitted);
				presentStatisticsPracticeGameOver();
				return;
			}
		}
		finishNumericAnswerResponse("answer", false, submitted);
		return;
	}
	if (isStatisticsPracticeQuiz) updateMeta();
	playSound("incorrect");
	const remaining = 3 - numericAnswerAttemptCount;
	numericAnswerStatus.textContent = `Not quite. ${remaining} ${remaining === 1 ? "attempt" : "attempts"} remaining. Try again.`;
});
numericAnswerInput.addEventListener("keydown", (event) => {
	if (event.key === "Enter") numericAnswerSubmit.click();
});

function fitCompGFXQuestionTitle() {
	if (!isCompGFX || !questionTitle) return;

	questionTitle.style.removeProperty("font-size");

	const heading = questionTitle.closest(".quiz-heading");
	if (!heading || !heading.clientWidth || !heading.clientHeight) return;

	const headingStyle = getComputedStyle(heading);
	const availableWidth =
		heading.clientWidth -
		parseFloat(headingStyle.paddingLeft) -
		parseFloat(headingStyle.paddingRight);
	const availableHeight =
		heading.clientHeight -
		parseFloat(headingStyle.paddingTop) -
		parseFloat(headingStyle.paddingBottom) -
		2;
	const maxFontSize = parseFloat(getComputedStyle(questionTitle).fontSize);
	const fits = () =>
		questionTitle.clientWidth <= availableWidth + 1 &&
		questionTitle.scrollWidth <= questionTitle.clientWidth &&
		questionTitle.scrollHeight <= availableHeight;

	if (fits()) return;

	let low = 1;
	let high = maxFontSize;
	let bestFit = low;
	for (let attempt = 0; attempt < 16; attempt++) {
		const fontSize = (low + high) / 2;
		questionTitle.style.fontSize = `${fontSize}px`;
		if (fits()) {
			bestFit = fontSize;
			low = fontSize;
		} else {
			high = fontSize;
		}
	}
	questionTitle.style.fontSize = `${bestFit}px`;
}

function isMultiPartQuestion(question = current) {
	return (
		window.QuizHubMultiPart.isQuestion(question) &&
		!partyModeActive &&
		!networkPartyActive
	);
}

function isPartyMultiPartQuestion(question = current) {
	return question?.interaction?.type === "party-multi-part" && partyModeActive;
}

function renderNetworkWrittenDrafts() {
	const list = multiPartBuilder.querySelector(
		".party-multipart-live-responses ol",
	);
	if (!list) return;
	list.replaceChildren();
	const drafts = [...networkWrittenDrafts.values()].filter((draft) =>
		draft.text.trim(),
	);
	if (!drafts.length) {
		const empty = document.createElement("li");
		empty.textContent = "Ideas will appear here as everyone types.";
		list.appendChild(empty);
		return;
	}
	drafts.forEach((draft) => {
		const item = document.createElement("li");
		const name = document.createElement("strong");
		name.textContent = draft.playerName;
		const state = document.createElement("span");
		state.className = "written-live-draft-state";
		state.textContent = draft.locked ? "submitted" : "typing";
		const text = document.createElement("p");
		text.textContent = draft.text;
		item.append(name, state, text);
		list.appendChild(item);
	});
}

function syncNetworkWrittenDrafts(drafts) {
	networkWrittenDrafts = new Map(
		(Array.isArray(drafts) ? drafts : [])
			.filter(
				(draft) =>
					draft &&
					typeof draft.playerId === "string" &&
					typeof draft.text === "string",
			)
			.map((draft) => [
				draft.playerId,
				{
					playerName:
						typeof draft.playerName === "string"
							? draft.playerName
							: "Player",
					text: draft.text,
					locked: draft.locked === true,
				},
			]),
	);
	renderNetworkWrittenDrafts();
}

function updateNetworkWrittenDraft(draft) {
	if (
		typeof draft.playerId !== "string" ||
		typeof draft.text !== "string" ||
		typeof draft.playerName !== "string"
	) {
		return;
	}
	if (draft.text.trim()) {
		networkWrittenDrafts.set(draft.playerId, {
			playerName: draft.playerName,
			text: draft.text,
			locked: draft.locked === true,
		});
	} else {
		networkWrittenDrafts.delete(draft.playerId);
	}
	renderNetworkWrittenDrafts();
}

function queueNetworkWrittenDraft(text) {
	if (!networkPartyActive) return;
	const ownName =
		partyPlayers.find((player) => player.id === partyPlayerId)?.name || "You";
	updateNetworkWrittenDraft({
		playerId: partyPlayerId,
		playerName: ownName,
		text,
		locked: false,
	});
	networkWrittenDraftPendingText = text;
	if (networkWrittenDraftTimer !== null) return;
	const questionNumber = sequencePosition;
	networkWrittenDraftTimer = window.setTimeout(() => {
		networkWrittenDraftTimer = null;
		if (sequencePosition !== questionNumber || answered) return;
		const draftText = networkWrittenDraftPendingText;
		networkWrittenDraftPendingText = "";
		partyConnection
			.send({
				type: "written-draft",
				code: partyRoomCode,
				questionNumber,
				text: draftText,
			})
			.catch((error) => {
				if (sequencePosition === questionNumber) {
					setupError.textContent =
						`Could not share your draft: ${error.message}`;
				}
			});
	}, 100);
}

function renderPartyMultiPartPart() {
	const { part, partIndex, totalParts } = current.interaction;
	const wrapper = document.createElement("article");
	wrapper.className = "multi-part-step";

	const progress = document.createElement("p");
	progress.className = "multi-part-progress";
	progress.textContent = `PART ${partIndex + 1} OF ${totalParts}`;
	const prompt = document.createElement("h2");
	prompt.className = "multi-part-prompt";
	prompt.textContent = part.prompt;
	wrapper.append(progress, prompt);

	const submitAnswer = (
		selectedIndex,
		response = null,
		pointsEarned = null,
	) => {
		if (networkPartyActive) {
			submitNetworkAnswer(selectedIndex, response);
		} else {
			recordPartySelection(selectedIndex, response, pointsEarned);
		}
	};

	if (part.type === "multiple-choice") {
		const options = document.createElement("div");
		options.className = "multi-part-options";
		part.options.forEach((option, index) => {
			const button = document.createElement("button");
			button.type = "button";
			button.className = "multi-part-option";
			button.dataset.originalIndex = String(index);
			button.textContent = option;
			button.addEventListener("click", () => submitAnswer(index));
			options.appendChild(button);
		});
		wrapper.appendChild(options);
	} else {
		const input = document.createElement("textarea");
		input.className = "multi-part-written-input";
		input.rows = 3;
		input.maxLength = 2000;
		input.autocomplete = "off";
		input.setAttribute("aria-label", part.prompt);
		input.placeholder = "Write your response…";
		input.addEventListener("input", () => {
			queueNetworkWrittenDraft(input.value);
		});
		const status = document.createElement("p");
		status.className = "multi-part-status";
		status.setAttribute("aria-live", "polite");
		const submit = document.createElement("button");
		submit.type = "button";
		submit.className = "control multi-part-submit";
		submit.textContent = "SUBMIT RESPONSE";
		const hint = document.createElement("p");
		hint.className = "multi-part-hint";
		hint.textContent = window.QuizHubMultiPart.getPartHint(part);
		hint.hidden = true;
		const hintButton = document.createElement("button");
		hintButton.type = "button";
		hintButton.className = "control multi-part-hint-button";
		hintButton.textContent = "SHOW HINT";
		hintButton.addEventListener("click", () => {
			hint.hidden = !hint.hidden;
			hintButton.textContent = hint.hidden ? "SHOW HINT" : "HIDE HINT";
		});
		submit.addEventListener("click", () => {
			const response = input.value.trim();
			if (!response) {
				status.textContent = "Write a response before continuing.";
				status.classList.add("is-incorrect");
				input.focus();
				return;
			}
			const result = window.QuizHubMultiPart.gradePart(part, response);
			submitAnswer(result.correct ? 0 : 1, response, result.points);
		});
		input.addEventListener("keydown", (event) => {
			if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
				event.preventDefault();
				submit.click();
			}
		});
		wrapper.append(input, submit, hintButton, hint, status);
		if (networkPartyActive) {
			const liveResponses = document.createElement("section");
			liveResponses.className = "party-multipart-live-responses";
			const liveTitle = document.createElement("h3");
			liveTitle.textContent = "Everyone’s live ideas";
			const liveList = document.createElement("ol");
			liveResponses.append(liveTitle, liveList);
			wrapper.appendChild(liveResponses);
		}
	}

	multiPartBuilder.replaceChildren(wrapper);
	renderNetworkWrittenDrafts();
	if (part.type === "written") {
		wrapper.querySelector("textarea")?.focus();
	} else {
		wrapper.querySelector("button")?.focus();
	}
}

function renderMultiPartPart() {
	const parts = multiPartQuestionParts;
	const part = parts[multiPartIndex];
	const wrapper = document.createElement("article");
	wrapper.className = "multi-part-step";

	const progress = document.createElement("p");
	progress.className = "multi-part-progress";
	progress.textContent = `PART ${multiPartIndex + 1} OF ${parts.length}`;

	const prompt = document.createElement("h2");
	prompt.className = "multi-part-prompt";
	prompt.textContent = part.prompt;
	wrapper.append(progress, prompt);

	const status = document.createElement("p");
	status.className = "multi-part-status";
	status.setAttribute("aria-live", "polite");

	const recordResponse = (response, displayResponse) => {
		if (answered || multiPartAwaitingAdvance) return;
		const result = window.QuizHubMultiPart.gradePart(part, response);
		multiPartAnswers[multiPartIndex] = {
			response: displayResponse,
			points: result.points,
			maxPoints: result.maxPoints,
			correct: result.correct,
		};
		status.textContent = result.correct
			? "Correct."
			: `Not quite. ${part.type === "multiple-choice" ? part.options[part.correctIndex] : part.answer}`;
		if (!result.correct && part.explanation) {
			status.textContent += ` ${part.explanation}`;
		}
		status.classList.toggle("is-correct", result.correct);
		status.classList.toggle("is-incorrect", !result.correct);
		wrapper.querySelectorAll("button, textarea").forEach((control) => {
			control.disabled = true;
		});
		wrapper.appendChild(status);
		if (multiPartIndex + 1 === parts.length) {
			finishMultiPartQuestion();
			return;
		}
		status.textContent += " Press NEXT PART to continue.";
		multiPartAwaitingAdvance = true;
		nextButton.disabled = false;
		nextButton.textContent = "NEXT PART";
		nextButton.setAttribute("aria-label", "Next part");
	};

	if (part.type === "multiple-choice") {
		const options = document.createElement("div");
		options.className = "multi-part-options";
		part.options.forEach((option, index) => {
			const button = document.createElement("button");
			button.type = "button";
			button.className = "multi-part-option";
			button.textContent = option;
			button.addEventListener("click", () => recordResponse(index, option));
			options.appendChild(button);
		});
		wrapper.appendChild(options);
	} else {
		const input = document.createElement("textarea");
		input.className = "multi-part-written-input";
		input.rows = 3;
		input.autocomplete = "off";
		input.setAttribute("aria-label", part.prompt);
		input.placeholder = "Write your response…";
		const submit = document.createElement("button");
		submit.type = "button";
		submit.className = "control multi-part-submit";
		submit.textContent = "CHECK RESPONSE";
		const hint = document.createElement("p");
		hint.className = "multi-part-hint";
		hint.textContent = window.QuizHubMultiPart.getPartHint(part);
		hint.hidden = true;
		const hintButton = document.createElement("button");
		hintButton.type = "button";
		hintButton.className = "control multi-part-hint-button";
		hintButton.textContent = "SHOW HINT";
		hintButton.addEventListener("click", () => {
			hint.hidden = !hint.hidden;
			hintButton.textContent = hint.hidden ? "SHOW HINT" : "HIDE HINT";
		});
		submit.addEventListener("click", () => {
			const response = input.value.trim();
			if (!response) {
				status.textContent = "Write a response before continuing.";
				status.classList.add("is-incorrect");
				wrapper.appendChild(status);
				input.focus();
				return;
			}
			recordResponse(response, response);
		});
		input.addEventListener("keydown", (event) => {
			if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
				event.preventDefault();
				submit.click();
			}
		});
		wrapper.append(input, submit, hintButton, hint);
	}

	multiPartBuilder.replaceChildren(wrapper);
	if (part.type === "written") {
		wrapper.querySelector("textarea")?.focus();
	} else {
		wrapper.querySelector("button")?.focus();
	}
}

function finishMultiPartQuestion({ skipped = false, timedOut = false } = {}) {
	if (answered || !isMultiPartQuestion()) return;
	multiPartAwaitingAdvance = false;
	stopQuestionTimer();
	answered = true;

	const parts = multiPartQuestionParts;
	const maximumPoints = window.QuizHubMultiPart.getMaximumPoints(current);
	const points = multiPartAnswers.reduce(
		(total, response) => total + (response?.points || 0),
		0,
	);
	const correct =
		multiPartAnswers.length === parts.length &&
		multiPartAnswers.every((response) => response?.correct);
	if (correct) {
		combo++;
		longestCombo = Math.max(longestCombo, combo);
		if (combo > 1) showComboPopup();
		playCorrectAnswerFeedback();
	} else {
		resetComboAfterIncorrectAnswer();
		if (!skipped && !timedOut) {
			playSound(points > 0 ? "correct" : "incorrect");
		}
	}
	score += points;

	history.push({
		question: current.q,
		questionIndex: currentQuestionIndex,
		selected: parts
			.map(
				(part, index) =>
					`${part.prompt}\n${multiPartAnswers[index]?.response || ""}`,
			)
			.join("\n\n"),
		correctAnswer: parts
			.map(
				(part) =>
					`${part.prompt}\n${part.type === "multiple-choice" ? part.options[part.correctIndex] : part.answer}`,
			)
			.join("\n\n"),
		correct,
		skipped,
		timedOut,
		questionPresentation: "multi-part",
		points,
		maxPoints: maximumPoints,
	});

	multiPartBuilder.replaceChildren();
	const summary = document.createElement("p");
	summary.className = "multi-part-summary";
	summary.textContent = `${points} of ${maximumPoints} points`;
	const review = document.createElement("ol");
	review.className = "multi-part-review";
	parts.forEach((part, index) => {
		const response = multiPartAnswers[index];
		const item = document.createElement("li");
		const prompt = document.createElement("strong");
		prompt.textContent = part.prompt;
		const answer = document.createElement("p");
		answer.textContent = `Answer: ${part.type === "multiple-choice" ? part.options[part.correctIndex] : part.answer}`;
		const partScore = document.createElement("span");
		partScore.textContent = `${response?.points || 0}/${response?.maxPoints || window.QuizHubMultiPart.getPartMaximumPoints(part)} points`;
		item.append(prompt, answer, partScore);
		review.appendChild(item);
	});
	multiPartBuilder.append(summary, review);
	feedback.textContent = skipped
		? `Skipped — ${points}/${maximumPoints} points earned. Review the answers above.`
		: timedOut
			? `Time expired — ${points}/${maximumPoints} points earned. Review the answers above.`
			: `${points}/${maximumPoints} points earned across ${parts.length} parts.`;
	feedback.className = `motivation visible ${correct ? "right" : "wrong"}`;
	nextButton.disabled = false;
	nextButton.textContent = "NEXT";
	nextButton.setAttribute("aria-label", "Next question");
	skipButton.disabled = true;
	skipButton.classList.remove("skip-show");
	skipButton.classList.add("skip-hidden", "animate-hide");
	skipButton.style.setProperty("opacity", "0", "important");
	skipButton.style.setProperty("visibility", "hidden", "important");
	skipButton.style.setProperty("pointer-events", "none", "important");
	updateMeta();
}

function showQuestionTitle() {
	if (!questionTitle || !current) return;
	const questionText =
		currentQuestionPresentation === "short-answer"
			? currentShortAnswerQuestion?.question || current.q
			: current.q;
	updateQuestionImage();
	if (questionTypingTimer !== null) {
		clearInterval(questionTypingTimer);
		questionTypingTimer = null;
	}

	if (!isSoftEngi) {
		if (isCompGFX) {
			const titleLength = Array.from(questionText).length;
			questionTitle.classList.toggle("gfx-question-long", titleLength > 90);
			questionTitle.classList.toggle(
				"gfx-question-very-long",
				titleLength > 150,
			);
		}
		questionTitle.textContent = formatPowerText(questionText);
		if (isCompGFX) requestAnimationFrame(fitCompGFXQuestionTitle);
		return;
	}

	const emojis = ["✨", "💡", "🧠", "🚀", "🎯"];
	const emoji = emojis[Math.floor(Math.random() * emojis.length)];
	const title = `${formatPowerText(questionText)} ${emoji}`;
	const titleLength = Array.from(title).length;
	questionTitle.classList.toggle("question-long", titleLength > 100);
	questionTitle.classList.toggle("question-very-long", titleLength > 160);
	questionTitle.classList.add("typing");

	const motionMode = window.quizHubPreferences.motionMode;
	if (
		motionMode === "reduced" ||
		window.matchMedia("(prefers-reduced-motion: reduce)").matches
	) {
		questionTitle.textContent = title;
		questionTitle.classList.remove("typing");
		return;
	}

	const characters = Array.from(title);
	let position = 0;
	questionTitle.textContent = "";
	const typeNextCharacter = () => {
		questionTitle.textContent = characters.slice(0, position + 1).join("");
		position++;
		if (position >= characters.length) {
			clearInterval(questionTypingTimer);
			questionTypingTimer = null;
			questionTitle.classList.remove("typing");
		}
	};

	typeNextCharacter();
	const defaultTypingSpeed = titleLength > 120 ? 8 : 12;
	const typingSpeed =
		motionMode === "minimal"
			? Math.max(1, Math.round(defaultTypingSpeed * 0.75))
			: defaultTypingSpeed;
	questionTypingTimer = setInterval(typeNextCharacter, typingSpeed);
}

window.addEventListener("resize", fitCompGFXQuestionTitle);

function transitionCompGFXQuestionTitle(shouldFade, turnDuration) {
	const transitionId = ++compGfxTransitionId;
	compGfxQuestionAnimation?.cancel();
	compGfxImageAnimation?.cancel();
	compGFXAnswerPanelAnimation?.cancel();
	compGfxQuestionAnimation = null;
	compGfxImageAnimation = null;
	compGFXAnswerPanelAnimation = null;
	if (!shouldFade || !compGfxQuestion) {
		showQuestionTitle();
		return;
	}

	const motionMode = window.quizHubPreferences.motionMode;
	const reduceMotion =
		motionMode === "reduced" ||
		window.matchMedia("(prefers-reduced-motion: reduce)").matches;
	if (reduceMotion) {
		compGfxCube.classList.remove("turning");
		compGfxCube.style.setProperty("--gfx-cube-angle", `${compGfxRotation}deg`);
		placeCompGFXQuestionOnFace(compGfxRotation);
		showQuestionTitle();
		return;
	}

	const wait = (duration) =>
		new Promise((resolve) => setTimeout(resolve, duration));
	const clickDuration = 110;
	const answerPanelExitTransform =
		window.matchMedia("(max-width: 760px)").matches || isForcedMobileDisplay()
			? `translateY(${window.quizHubDisplayViewport.height + 40}px)`
			: `translateX(${window.quizHubDisplayViewport.width + 40}px)`;
	const animateAnswerPanel = !partyHostDisplay;
	if (animateAnswerPanel) {
		compGFXAnswerPanelAnimation = content.animate(
			[
				{ transform: "translateX(0)", opacity: 1 },
				{ transform: answerPanelExitTransform, opacity: 0 },
			],
			{ duration: 220, easing: "cubic-bezier(.55,0,1,.45)", fill: "forwards" },
		);
	}
	compGfxQuestionAnimation = compGfxQuestion.animate(
		[{ opacity: 1 }, { opacity: 0 }],
		{ duration: 80, easing: "ease-in", fill: "forwards" },
	);
	compGfxImageAnimation?.cancel();
	if (!questionImageTrigger.hidden) {
		compGfxImageAnimation = questionImageTrigger.animate(
			[{ opacity: 1 }, { opacity: 0 }],
			{ duration: 80, easing: "ease-in", fill: "forwards" },
		);
	}
	animateCompGFXCursor(false);
	void (async () => {
		await wait(clickDuration);
		if (transitionId !== compGfxTransitionId) return;
		compGfxCube
			.querySelector(".active-question-face")
			?.classList.remove("active-question-face");

		if (turnDuration > 0) {
			compGfxCube.classList.remove("turning");
			void compGfxCube.offsetWidth;
			compGfxCube.style.setProperty(
				"--gfx-cube-angle",
				`${compGfxRotation}deg`,
			);
			compGfxCube.classList.add("turning");
			await wait(turnDuration);
			if (transitionId !== compGfxTransitionId) return;
			compGfxCube.classList.remove("turning");
			compGfxCube.style.setProperty(
				"--gfx-cube-angle",
				`${compGfxRotation}deg`,
			);
		}

		const selectedFace = placeCompGFXQuestionOnFace(compGfxRotation, false);
		showQuestionTitle();
		animateCompGFXCursor(false);
		await wait(clickDuration);
		if (transitionId !== compGfxTransitionId) return;
		selectedFace?.classList.add("active-question-face");
		compGfxQuestionAnimation = compGfxQuestion.animate(
			[{ opacity: 0 }, { opacity: 1 }],
			{ duration: 150, easing: "ease-out", fill: "forwards" },
		);
		await wait(150);
		if (transitionId !== compGfxTransitionId) return;
		compGfxQuestionAnimation = null;
		if (animateAnswerPanel) {
			compGFXAnswerPanelAnimation = content.animate(
				[
					{ transform: answerPanelExitTransform, opacity: 0 },
					{ transform: "translateX(0)", opacity: 1 },
				],
				{ duration: 260, easing: "cubic-bezier(.16,1,.3,1)", fill: "forwards" },
			);
			const answerPanelAnimation = compGFXAnswerPanelAnimation;
			void answerPanelAnimation.finished
				.then(() => {
					if (compGFXAnswerPanelAnimation === answerPanelAnimation) {
						compGFXAnswerPanelAnimation = null;
					}
				})
				.catch(() => {});
		}
	})();
}

function typeSoftEngiFeedback() {
	if (!isSoftEngi) return;
	if (feedbackTypingTimer !== null) {
		clearInterval(feedbackTypingTimer);
		feedbackTypingTimer = null;
	}

	const text = feedback.textContent;
	feedback.classList.add("softengi-typing");
	const motionMode = window.quizHubPreferences.motionMode;
	if (
		!text ||
		motionMode === "reduced" ||
		window.matchMedia("(prefers-reduced-motion: reduce)").matches
	) {
		feedback.classList.remove("softengi-typing");
		return;
	}

	const characters = Array.from(text);
	let position = 0;
	feedback.textContent = "";
	const typeNextCharacter = () => {
		feedback.textContent = characters.slice(0, position + 1).join("");
		position++;
		if (position >= characters.length) {
			clearInterval(feedbackTypingTimer);
			feedbackTypingTimer = null;
			feedback.classList.remove("softengi-typing");
		}
	};

	typeNextCharacter();
	const defaultTypingSpeed = characters.length > 120 ? 8 : 12;
	const typingSpeed =
		motionMode === "minimal"
			? Math.max(1, Math.round(defaultTypingSpeed * 0.75))
			: defaultTypingSpeed;
	feedbackTypingTimer = setInterval(typeNextCharacter, typingSpeed);
}

function updateTimer() {
	if (remainingSeconds === null) {
		timer.hidden = true;
		if (softengiTime) softengiTime.textContent = "No limit";
		return;
	}
	timer.hidden = false;
	timer.textContent = formatTime(remainingSeconds);
	timer.classList.toggle("warning", remainingSeconds <= 60);
	if (softengiTime) softengiTime.textContent = formatTime(remainingSeconds);
}

function stopTimer() {
	if (timerInterval !== null) {
		clearInterval(timerInterval);
		timerInterval = null;
	}
}

function updateQuestionTimer() {
	if (remainingQuestionSeconds === null) {
		questionTimer.hidden = true;
		questionTimer.classList.remove("flashing");
		return;
	}
	questionTimer.hidden = false;
	questionTimer.textContent = formatTime(remainingQuestionSeconds);
	questionTimer.classList.toggle("flashing", remainingQuestionSeconds <= 5);
}

function stopQuestionTimer() {
	if (questionTimerInterval !== null) {
		clearInterval(questionTimerInterval);
		questionTimerInterval = null;
	}
	competitionJinxTimerActive = false;
	remainingQuestionSeconds = null;
	updateQuestionTimer();
}

function getCompetitionJinxDuration() {
	if (perQuestionTimeMinutes === null) return 10;
	return Math.min(remainingQuestionSeconds ?? 8, 8);
}

function updateCompetitionJinxStatus() {
	if (!competitionJinxTimerActive || remainingQuestionSeconds === null) return;
	competitionStatus.textContent = `Jinxed! You have ${remainingQuestionSeconds} seconds left to answer this question.`;
}

function startQuestionTimer(secondsOverride = null, isJinxTimer = false) {
	stopQuestionTimer();
	if (partyHostDisplay) return;
	competitionJinxTimerActive = isJinxTimer;
	const duration =
		secondsOverride ??
		(perQuestionTimeMinutes === null ? null : perQuestionTimeMinutes * 60);
	if (duration === null) {
		competitionJinxTimerActive = false;
		remainingQuestionSeconds = null;
		updateQuestionTimer();
		return;
	}
	remainingQuestionSeconds = duration;
	updateQuestionTimer();
	updateCompetitionJinxStatus();
	questionTimerInterval = setInterval(() => {
		remainingQuestionSeconds--;
		updateQuestionTimer();
		updateCompetitionJinxStatus();
		if (remainingQuestionSeconds <= 0) {
			stopQuestionTimer();
			playSound("popup");
			if (networkPartyActive && partyHost) {
				partyConnection
					.send({ type: "question-timeout", code: partyRoomCode })
					.catch((error) => {
						setupError.textContent = `Could not time out the shared question: ${error.message}`;
					});
			} else if (networkPartyActive) {
				submitNetworkAnswer(null);
			} else if (partyModeActive) finishPartyQuestion(true);
			else revealQuestion("timeout");
		}
	}, 1000);
}

function startTimer() {
	stopTimer();
	if (timeLimitMinutes === null) {
		remainingSeconds = null;
		updateTimer();
		return;
	}
	remainingSeconds = timeLimitMinutes * 60;
	updateTimer();
	timerInterval = setInterval(() => {
		remainingSeconds--;
		updateTimer();
		if (remainingSeconds <= 0) {
			stopTimer();
			if (networkPartyActive) {
				if (partyHost)
					partyConnection
						.send({ type: "end-game", code: partyRoomCode, reason: "time" })
						.catch((error) => {
							setupError.textContent = `Could not end the shared quiz: ${error.message}`;
						});
				else if (timer) timer.textContent = "00:00";
			} else {
				endQuiz("time");
			}
		}
	}, 1000);
}

let comboPopupExitAnimation = null;

function showComboPopup() {
	if (comboPopupExitAnimation) {
		comboPopupExitAnimation.cancel();
		comboPopupExitAnimation = null;
	}

	const message = `COMBO UP! ×${combo}`;
	comboPopup.replaceChildren();
	comboPopup.setAttribute("aria-label", message);
	if (isCompGFX) {
		const dialog = document.createElement("div");
		dialog.className = "gfx-combo-dialog";
		const titleBar = document.createElement("div");
		titleBar.className = "gfx-combo-titlebar";
		const title = document.createElement("span");
		title.textContent = "QuizHub";
		const closeButton = document.createElement("button");
		closeButton.className = "gfx-combo-close";
		closeButton.type = "button";
		closeButton.setAttribute("aria-label", "Close combo notification");
		closeButton.textContent = "×";
		closeButton.addEventListener("click", hideComboPopup);
		titleBar.append(title, closeButton);

		const messageRow = document.createElement("div");
		messageRow.className = "gfx-combo-message";
		const successIcon = document.createElement("span");
		successIcon.className = "gfx-combo-success-icon";
		successIcon.setAttribute("aria-hidden", "true");
		successIcon.textContent = "✓";
		const messageText = document.createElement("p");
		messageText.textContent = message;
		messageRow.append(successIcon, messageText);

		const footer = document.createElement("div");
		footer.className = "gfx-combo-footer";
		const okButton = document.createElement("button");
		okButton.className = "gfx-combo-ok";
		okButton.type = "button";
		okButton.textContent = "OK";
		okButton.addEventListener("click", hideComboPopup);
		footer.append(okButton);
		dialog.append(titleBar, messageRow, footer);
		comboPopup.append(dialog);
	} else {
		const letterDelayStep = Math.min(
			0.025,
			0.28 / Math.max(1, message.length - 1),
		);
		Array.from(message).forEach((character, index) => {
			const letter = document.createElement("span");
			letter.className = "combo-popup-letter";
			letter.setAttribute("aria-hidden", "true");
			letter.textContent = character === " " ? "\u00a0" : character;
			letter.style.setProperty(
				"--letter-delay",
				`${0.32 + index * letterDelayStep}s`,
			);
			comboPopup.appendChild(letter);
		});
	}
	comboPopup.hidden = false;
	comboPopup.classList.remove("combo-popup-active");
	void comboPopup.offsetWidth;
	comboPopup.classList.add("combo-popup-active");
	playSound("comboUp");
}

function hideComboPopup() {
	if (comboPopupExitAnimation) {
		comboPopupExitAnimation.cancel();
		comboPopupExitAnimation = null;
	}
	comboPopup.classList.remove("combo-popup-active");
	comboPopup.hidden = true;
}

function slideComboPopupOut() {
	if (comboPopup.hidden) return;

	const { transform, opacity } = getComputedStyle(comboPopup);
	comboPopup.classList.remove("combo-popup-active");
	comboPopupExitAnimation = comboPopup.animate(
		[
			{ transform, opacity },
			{
				transform: "translate(150vw, -50%) scale(.9) rotate(5deg)",
				opacity: 0,
			},
		],
		{ duration: 260, easing: "ease-in", fill: "forwards" },
	);
	comboPopupExitAnimation.onfinish = hideComboPopup;
}

comboPopup.addEventListener("animationend", (event) => {
	if (
		event.target === comboPopup &&
		(event.animationName === "comboShoot" ||
			event.animationName === "gfxComboDialog")
	) {
		hideComboPopup();
	}
});

function renderQuestion(
	forcedAnswerOrder = null,
	scrambleAnswerPositions = false,
) {
	if (!current) return;
	stopCompetitionIcey();
	currentQuestionPresentation = getQuestionPresentation();
	const useShortAnswer = currentQuestionPresentation === "short-answer";
	const useWordMatch = currentQuestionPresentation === "word-match";
	currentShortAnswerQuestion = useShortAnswer
		? window.QuizHubShortAnswer.getTrueFalseShortAnswer(current)
		: null;
	currentWordMatchQuestion = useWordMatch
		? window.QuizHubWordMatch.create(
				current.a[current.c],
				category,
				networkPartyActive
					? window.QuizHubWordMatch.createSeededRandom(
							`${partyRoomCode}:${sequencePosition}:${currentQuestionIndex}`,
						)
					: Math.random,
			)
		: null;
	if (useWordMatch && !currentWordMatchQuestion) {
		setupError.textContent =
			"Could not create a word-match question from this answer.";
		return;
	}
	if (cheatRotationEnabled) {
		const quizPage = document.querySelector(".quiz-page");
		if (quizPage) {
			cheatRotationAngle += 2;
			quizPage.classList.add("cheat-rotation-enabled");
			updateCheatScreenTransform();
		}
	} else if (cheatRotationAngle !== 0) {
		clearCheatRotationAnimation();
	}
	const fadeCompGFXQuestion =
		isCompGFX && !hostDisplayAnswerer && compGfxQuestionLoaded;
	const compGfxTurnDuration = animateCompGFXCube();
	if (feedbackTypingTimer !== null) {
		clearInterval(feedbackTypingTimer);
		feedbackTypingTimer = null;
	}

	if (isCompGFX) {
		transitionCompGFXQuestionTitle(fadeCompGFXQuestion, compGfxTurnDuration);
	} else {
		showQuestionTitle();
	}
	nextButton.disabled = true;
	skipButton.disabled = false;
	skipButton.classList.remove("skip-hidden", "animate-hide");
	skipButton.classList.add("skip-show");
	skipButton.style.removeProperty("opacity");
	skipButton.style.removeProperty("visibility");
	skipButton.style.removeProperty("pointer-events");

	const answerIndices = current.a
		.map((_, index) => index)
		.filter((index) => current.a[index] !== "BLANK");
	const randomizedAnswerOrder = avoidRepeatedLautestCorrectAnswerPosition(
		forcedAnswerOrder || shuffleWithoutConsecutiveDuplicates(answerIndices),
		current.c,
	);

	const useOpenGLBuilder = isOpenGLBuilderQuestion();
	const useMeshTableBuilder = isMeshTableQuestion();
	const useStatisticsSetBuilder = isStatisticsSetQuestion();
	const useNumericAnswerBuilder = isNumericAnswerQuestion();
	const useMultiSelectAnswerBuilder = isMultiSelectAnswerQuestion();
	const usePiskelPracticeBuilder = isPiskelPracticeQuestion();
	const useMultiPartAnswerBuilder = isMultiPartQuestion();
	const usePartyMultiPartAnswerBuilder = isPartyMultiPartQuestion();
	shortAnswerBuilder.hidden = !useShortAnswer;
	wordMatchBuilder.hidden = !useWordMatch;
	shortAnswerInput.value = "";
	shortAnswerInput.disabled = false;
	shortAnswerSubmit.disabled = false;
	shortAnswerStatus.textContent = "";
	wordMatchAnswer.replaceChildren();
	wordMatchSubmit.disabled = false;
	multiPartBuilder.hidden =
		!useMultiPartAnswerBuilder && !usePartyMultiPartAnswerBuilder;
	openglBuilder.hidden = !useOpenGLBuilder;
	tableAnswerBuilder.hidden = !useMeshTableBuilder;
	statisticsSetBuilder.hidden = !useStatisticsSetBuilder;
	numericAnswerBuilder.hidden = !useNumericAnswerBuilder;
	multiSelectAnswerBuilder.hidden = !useMultiSelectAnswerBuilder;
	piskelPracticeBuilder.hidden = !usePiskelPracticeBuilder;
	answersEl.hidden =
		useShortAnswer ||
		useOpenGLBuilder ||
		useMeshTableBuilder ||
		useStatisticsSetBuilder ||
		useNumericAnswerBuilder ||
		useMultiSelectAnswerBuilder ||
		usePiskelPracticeBuilder ||
		useMultiPartAnswerBuilder ||
		usePartyMultiPartAnswerBuilder ||
		useWordMatch;
	if (useOpenGLBuilder) resetOpenGLBuilder();
	if (useMeshTableBuilder) resetMeshTableBuilder();
	if (useStatisticsSetBuilder) resetStatisticsSetBuilder();
	if (useNumericAnswerBuilder) resetNumericAnswerBuilder();
	if (useMultiSelectAnswerBuilder) resetMultiSelectAnswerBuilder();
	if (usePiskelPracticeBuilder) resetPiskelPracticeBuilder();
	if (useMultiPartAnswerBuilder) {
		multiPartAnswers = [];
		multiPartQuestionParts = current.interaction.parts.map((part) =>
			window.QuizHubMultiPart.shufflePartOptions(part),
		);
		multiPartIndex = 0;
		multiPartAwaitingAdvance = false;
	}
	answersEl.innerHTML = "";
	const answerLabels = [
		"A",
		"B",
		"C",
		"D",
		"E",
		"F",
		"G",
		"H",
		"I",
		"J",
		"K",
		"L",
		"M",
		"N",
		"O",
		"P",
		"Q",
		"R",
		"S",
		"T",
		"U",
		"V",
		"W",
		"X",
		"Y",
		"Z",
	];

	randomizedAnswerOrder.forEach((originalIndex, displayIndex) => {
		const answer = current.a[originalIndex];
		const button = document.createElement("button");
		button.type = "button";
		button.className = "answer";
		button.dataset.originalIndex = String(originalIndex);
		const answerLabel = answerLabels[displayIndex] || String(displayIndex + 1);
		const hideHostDisplayAnswerText =
			networkPartyActive && hostDisplayEnabled && !partyHostDisplay;
		const isPartyTrueFalse =
			partyModeActive &&
			window.QuizHubPartyQuestion.isTrueFalseQuestion(current) &&
			!partyHostDisplay;
		const answerButtonText = isPartyTrueFalse
			? formatPowerText(answer)
			: window.QuizHubPartyQuestion.getAnswerButtonText(
					answerLabel,
					formatPowerText(answer),
					hideHostDisplayAnswerText,
				);
		if (isSoftEngi) {
			button.classList.add("softengi-answer");
			button.setAttribute("aria-label", answerButtonText);
			const marker = document.createElement("span");
			marker.className = "softengi-answer-marker";
			marker.textContent = isPartyTrueFalse
				? formatPowerText(answer)
				: answerLabel;
			button.appendChild(marker);
			if (!hideHostDisplayAnswerText && !isPartyTrueFalse) {
				const answerText = document.createElement("span");
				answerText.className = "softengi-answer-text";
				answerText.textContent = formatPowerText(answer);
				button.appendChild(answerText);
			}
		} else {
			if (hideHostDisplayAnswerText) {
				button.setAttribute("aria-label", answerButtonText);
				const answerLabelElement = document.createElement("span");
				answerLabelElement.className = "host-display-answer-label";
				answerLabelElement.textContent = answerButtonText;
				button.appendChild(answerLabelElement);
			} else {
				button.textContent = answerButtonText;
			}
		}
		button.addEventListener("click", () => chooseAnswer(originalIndex));
		answersEl.appendChild(button);
	});
	if (scrambleAnswerPositions) {
		const answerButtons = [...answersEl.children];
		const shuffledButtons = shuffle(answerButtons);
		if (
			answerButtons.length > 1 &&
			shuffledButtons.every((button, index) => button === answerButtons[index])
		) {
			[shuffledButtons[0], shuffledButtons[1]] = [
				shuffledButtons[1],
				shuffledButtons[0],
			];
		}
		shuffledButtons.forEach((button) => answersEl.appendChild(button));
	}

	const firstAnswer = answersEl.querySelector(".answer");
	if (usePartyMultiPartAnswerBuilder) {
		renderPartyMultiPartPart();
	} else if (useMultiPartAnswerBuilder) {
		renderMultiPartPart();
	} else if (useWordMatch) {
		renderWordMatchQuestion();
	} else if (useOpenGLBuilder) {
		openglBuilder.querySelector("[data-transform-add]:not(:disabled)")?.focus();
	} else if (useMeshTableBuilder) {
		tableAnswerScroll.querySelector("input")?.focus();
	} else if (useStatisticsSetBuilder) {
		statisticsSetInputs[0]?.focus();
	} else if (useNumericAnswerBuilder) {
		if (isStatisticsPracticeQuiz) {
			statisticsPracticeWorkspace.focus({ preventScroll: true });
		} else {
			numericAnswerInput.focus();
		}
	} else if (useShortAnswer) {
		shortAnswerInput.focus();
	} else if (firstAnswer) {
		firstAnswer.focus();
	}

	feedback.textContent = "";
	feedback.className = "feedback";
	answered = false;
	wordMatchAttempts = 0;
	updateMeta();
	updateStatisticsPracticeProgress();
	animateStatisticsPracticeQuestionIn();
	renderCompetitionControls();
}

function updateStatisticsPracticeProgress() {
	if (!isStatisticsPracticeQuiz || !current) return;
	const section = current.interaction?.section;
	statisticsPracticeSectionName.textContent = (
		statisticsPracticeSectionNames[section] || "Statistics"
	).toUpperCase();
	statisticsPracticeProgressText.textContent = `${sequencePosition + 1} OF ${selectedQuestionCount}`;
	const progress = Math.round(
		((sequencePosition + 1) / selectedQuestionCount) * 100,
	);
	statisticsPracticeProgressTrack.setAttribute(
		"aria-valuenow",
		String(progress),
	);
	statisticsPracticeProgressBar.style.width = "100%";
	statisticsPracticeProgressBar.style.height = `${progress}%`;
	statisticsPracticeBullet.textContent = `QUESTION ${sequencePosition + 1}`;
}

function animateStatisticsPracticeQuestionIn() {
	if (!isStatisticsPracticeQuiz || !statisticsPracticeQuestionCard) return;
	if (statisticsPracticeIntroPending) return;
	if (statisticsPracticeEntranceTimer !== null) {
		clearTimeout(statisticsPracticeEntranceTimer);
	}
	statisticsPracticeQuestionCard.classList.remove(
		"question-exit",
		"question-enter",
	);
	statisticsPracticeBullet.classList.remove("bullet-firing");
	if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
	void statisticsPracticeQuestionCard.offsetWidth;
	statisticsPracticeQuestionCard.classList.add("question-enter");
	statisticsPracticeBullet.classList.add("bullet-reloading");
	statisticsPracticeEntranceTimer = setTimeout(() => {
		statisticsPracticeQuestionCard.classList.remove("question-enter");
		statisticsPracticeBullet.classList.remove("bullet-reloading");
		statisticsPracticeEntranceTimer = null;
	}, 520);
}

function advanceStatisticsPracticeQuestion() {
	if (statisticsPracticeAdvancePending || quizEnded) return;
	if (statisticsPracticeEntranceTimer !== null) {
		clearTimeout(statisticsPracticeEntranceTimer);
		statisticsPracticeEntranceTimer = null;
	}
	statisticsPracticeQuestionCard.classList.remove("question-enter");
	const shouldAnimate = !window.matchMedia("(prefers-reduced-motion: reduce)")
		.matches;
	if (shouldAnimate) void statisticsPracticeQuestionCard.offsetWidth;
	statisticsPracticeAdvancePending = true;
	skipButton.disabled = true;
	nextButton.disabled = true;
	if (shouldAnimate) {
		statisticsPracticeWorkspace.classList.add("question-advancing");
		statisticsPracticeQuestionCard.classList.add("question-exit");
		statisticsPracticeBullet.classList.add("bullet-firing");
	}
	statisticsPracticeAdvanceTimer = setTimeout(
		() => {
			statisticsPracticeAdvanceTimer = null;
			if (quizEnded) return;
			statisticsPracticeWorkspace.classList.remove("question-advancing");
			statisticsPracticeQuestionCard.classList.remove("question-exit");
			statisticsPracticeAdvancePending = false;
			sequencePosition++;
			loadQuestion();
		},
		shouldAnimate ? 420 : 0,
	);
}

function loadQuestion() {
	if (sequencePosition >= questionSequence.length) {
		finishQuiz("complete");
		return;
	}

	const questionIndex = questionSequence[sequencePosition];

	if (!bank[questionIndex]) {
		finishQuiz("complete");
		return;
	}

	currentQuestionIndex = questionIndex;
	try {
		const partyRoundQuestion = partyModeRequested
			? window.QuizHubPartyQuestion.getPartyRoundQuestion(
					bank[questionIndex],
					questionPartSequence[sequencePosition] ?? null,
				)
			: bank[questionIndex];
		current = networkPartyActive
			? window.QuizHubPartyQuestion.getNetworkQuestion(
					partyRoundQuestion,
					bank,
					questionIndex,
					partyRoomCode,
				)
			: partyRoundQuestion;
	} catch (error) {
		setupError.textContent = error.message;
		return;
	}
	questionNumber = sequencePosition + 1;
	if (networkPartyActive && partyHost) {
		partyChoices = [];
		let answerOrder;
		try {
			answerOrder = buildNetworkAnswerOrder(
				current,
				sequencePosition,
				currentQuestionIndex,
			);
		} catch (error) {
			setupError.textContent = error.message;
			return;
		}
		renderQuestion(answerOrder);
		partyConnection
			.send({
				type: "question",
				code: partyRoomCode,
				questionNumber: sequencePosition,
				questionIndex: currentQuestionIndex,
				answerOrder,
				correctIndex: current.c,
				presentation: currentQuestionPresentation,
				...(currentQuestionPresentation === "word-match"
					? {
							wordMatchAnswerCount:
								currentWordMatchQuestion.missingWords.length,
						}
					: {}),
				...(current.interaction?.type === "party-multi-part"
					? {
							partIndex: current.interaction.partIndex,
							partType: current.interaction.part.type,
							...(current.interaction.part.type === "written"
								? { writtenPart: current.interaction.part }
								: {}),
						}
					: {}),
			})
			.catch((error) => {
				setupError.textContent = `Could not send question to the room: ${error.message}`;
			});
	} else {
		renderQuestion();
	}
	if (!statisticsPracticeIntroPending) {
		startQuestionTimer();
		beginPartyQuestion();
	}
}

function finishQuiz(reason = "complete") {
	if (quizEnded) return;
	quizEnded = true;
	if (statisticsPracticeStartTimer !== null) {
		clearTimeout(statisticsPracticeStartTimer);
		statisticsPracticeStartTimer = null;
	}
	statisticsPracticeIntroPending = false;
	content.inert = false;
	content.removeAttribute("aria-busy");
	if (statisticsPracticeGameOverTimer !== null) {
		clearTimeout(statisticsPracticeGameOverTimer);
		statisticsPracticeGameOverTimer = null;
	}
	if (statisticsPracticeAdvanceTimer !== null) {
		clearTimeout(statisticsPracticeAdvanceTimer);
		statisticsPracticeAdvanceTimer = null;
	}
	if (statisticsPracticeEntranceTimer !== null) {
		clearTimeout(statisticsPracticeEntranceTimer);
		statisticsPracticeEntranceTimer = null;
	}
	statisticsPracticeAdvancePending = false;
	if (cheatAlwaysPerfectScore && !partyModeActive && !networkPartyActive) {
		score = getMaximumPossibleScore();
		history = history.map((entry) => ({ ...entry, correct: true }));
		updateMeta();
	}
	stopTimer();
	stopQuestionTimer();
	partyTurnToken++;
	if (partyTurnAnimation !== null) clearInterval(partyTurnAnimation);
	if (partyTurnTimer !== null) clearTimeout(partyTurnTimer);
	if (questionTypingTimer !== null) {
		clearInterval(questionTypingTimer);
		questionTypingTimer = null;
	}
	if (feedbackTypingTimer !== null) {
		clearInterval(feedbackTypingTimer);
		feedbackTypingTimer = null;
	}

	// The result page receives ONLY the questions the user has actually seen.
	// The total remains the configured quiz length, so ending early is explicit.
	const results = {
		category,
		quizType: requestedQuiz || "reviewQuiz",
		score,
		...(supportsQuestionPresentation ||
		supportsWordMatchPresentation ||
		supportsMultiPartScoring
			? { maxScore: getMaximumPossibleScore() }
			: {}),
		longestCombo,
		total:
			isStatisticsPracticeQuiz && reason === "game-over"
				? history.length
				: selectedQuestionCount,
		timeLimitMinutes,
		perQuestionTimeMinutes,
		isRetake: miniQuizMode,
		partyMode: partyModeActive,
		...(partyModeActive ? { competitionMode: partyCompetitionMode } : {}),
		...(partyModeActive
			? {
					partyPlayers: partyPlayers.map((player) => ({
						...player,
						longestCombo: partyLongestComboStreaks.get(player.id) || 0,
					})),
					partyHistory,
				}
			: {}),
		...(partyModeActive
			? {
					partyCurrentPlayerId: networkPartyActive
						? partyPlayerId
						: partyPlayers[0]?.id,
				}
			: {}),
		seen: history.length,
		completed: reason === "complete",
		endReason: reason,
		...(hasSelectableReviewSections
			? { reviewSections: selectedReviewSections }
			: {}),
		...(isStatisticsPracticeQuiz
			? { wrongEntries: statisticsPracticeWrongEntries }
			: {}),
		history,
	};

	try {
		sessionStorage.setItem("lakeheadQuizResults", JSON.stringify(results));
		location.href = partyModeActive ? "party-win.html" : "win.html";
	} catch (error) {
		console.error("Could not save quiz results:", error);
		quizEnded = false;
	}
}

function endQuiz(reason = "ended") {
	if (!quizStarted || quizEnded || statisticsPracticeGameOverPending) return;
	finishQuiz(reason);
}

function revealQuestion(
	resultType,
	selectedIndex = null,
	shortAnswerResult = null,
) {
	if (answered || quizEnded) return;
	if (isMultiPartQuestion()) {
		finishMultiPartQuestion({
			skipped: resultType === "skip",
			timedOut: resultType === "timeout",
		});
		return;
	}
	if (isOpenGLBuilderQuestion()) {
		finishOpenGLResponse(resultType, false);
		return;
	}
	if (isMeshTableQuestion()) {
		finishMeshTableResponse(resultType, false);
		return;
	}
	if (isStatisticsSetQuestion()) {
		finishStatisticsSetResponse(resultType, false);
		return;
	}
	if (isNumericAnswerQuestion()) {
		finishNumericAnswerResponse(resultType, false);
		return;
	}
	if (isMultiSelectAnswerQuestion()) {
		finishMultiSelectAnswerResponse(resultType, false);
		return;
	}
	if (isPiskelPracticeQuestion()) {
		finishPiskelPracticeResponse(resultType, false);
		return;
	}
	stopQuestionTimer();
	answered = true;

	const correctIndex = current.c;
	const displayedQuestion =
		currentQuestionPresentation === "short-answer"
			? currentShortAnswerQuestion?.question || current.q
			: current.q;
	const correctAnswer =
		currentQuestionPresentation === "short-answer"
			? currentShortAnswerQuestion?.answer || current.a[correctIndex]
			: current.a[correctIndex];
	const answerIndex =
		resultType === "answer" && cheatAlwaysRightAnswer
			? correctIndex
			: selectedIndex;
	const isCorrect = shortAnswerResult
		? shortAnswerResult.points === (shortAnswerResult.maxPoints ?? 3)
		: shouldCountAsCorrect(
				resultType,
				resultType === "answer" && answerIndex === correctIndex,
			);

	if (isCorrect) {
		combo++;
		longestCombo = Math.max(longestCombo, combo);
		if (combo > 1) showComboPopup();
	} else {
		resetComboAfterIncorrectAnswer();
	}

	if (resultType === "answer") {
		if (shortAnswerResult) {
			if (isCorrect) playCorrectAnswerFeedback();
			else {
				playSound(
					shortAnswerResult.points > 0 ? "correct" : "incorrect",
					shortAnswerResult.points >= 2 ? 1.15 : 1,
				);
			}
		} else {
			if (isCorrect) playCorrectAnswerFeedback();
			else playSound("incorrect");
		}
		if (shortAnswerResult) score += shortAnswerResult.points;
		else if (isCorrect) score++;
	}

	history.push({
		question: displayedQuestion,
		questionIndex: currentQuestionIndex,
		selected: shortAnswerResult
			? shortAnswerResult.answer
			: resultType === "answer"
				? current.a[answerIndex]
				: "",
		correctAnswer,
		correct: isCorrect,
		skipped: resultType === "skip",
		timedOut: resultType === "timeout",
		...(supportsQuestionPresentation || supportsWordMatchPresentation
			? {
					questionPresentation: currentQuestionPresentation,
					points: shortAnswerResult
						? shortAnswerResult.points
						: isCorrect
							? 1
							: 0,
				}
			: {}),
	});
	if (currentQuestionPresentation === "short-answer") {
		shortAnswerInput.disabled = true;
		shortAnswerSubmit.disabled = true;
	}
	if (currentQuestionPresentation === "word-match") {
		wordMatchBuilder.querySelectorAll("input, button").forEach((control) => {
			control.disabled = true;
		});
	}

	const buttons = [...answersEl.querySelectorAll(".answer")];
	buttons.forEach((button) => {
		const originalIndex = Number(button.dataset.originalIndex);
		button.disabled = true;
		button.classList.remove("correct", "wrong", "incorrect");
		if (originalIndex === correctIndex) {
			button.classList.add("correct");
		}
		if (
			resultType === "answer" &&
			originalIndex === answerIndex &&
			!isCorrect
		) {
			button.classList.add("wrong");
			button.classList.add("incorrect");
		}
	});

	if (resultType === "skip" || resultType === "timeout") {
		const outcome = resultType === "timeout" ? "Time expired" : "Skipped";
		feedback.textContent = `${outcome} — the correct answer was: ${formatPowerText(correctAnswer)}`;
		feedback.className = "motivation visible wrong";
	} else if (shortAnswerResult) {
		const maximumPoints = shortAnswerResult.maxPoints ?? 3;
		const stars =
			"★".repeat(shortAnswerResult.points) +
			"☆".repeat(maximumPoints - shortAnswerResult.points);
		feedback.textContent = `${stars} ${shortAnswerResult.points}/${maximumPoints} points. Correct answer: ${formatPowerText(correctAnswer)}`;
		feedback.className = `motivation visible ${isCorrect ? "right" : "wrong"}`;
	} else if (isCorrect) {
		feedback.textContent = [
			"Excellent! Keep it going! 🔥",
			"Correct! You're on a roll! ⭐",
			"Nice work! You nailed it! 🎯",
			"That's right! Keep pushing! 💪",
			"Great job! Your STEM skills are showing! 🚀",
		][Math.floor(Math.random() * 5)];
		feedback.className = "motivation visible right";
	} else {
		feedback.textContent = [
			"Not quite — keep going, you've got this! 💪",
			"Good try! Learn from it and keep moving! 🌟",
			"Almost! Don't give up — the next one is yours! 🔥",
			"Keep your momentum! One question doesn't define your score! 🚀",
			"Nice attempt! Stay focused and keep going! 🎯",
		][Math.floor(Math.random() * 5)];
		feedback.className = "motivation visible wrong";
	}

	typeSoftEngiFeedback();

	nextButton.disabled = false;
	skipButton.disabled = true;
	skipButton.classList.remove("skip-show");
	skipButton.classList.add("skip-hidden", "animate-hide");
	skipButton.style.setProperty("opacity", "0", "important");
	skipButton.style.setProperty("visibility", "hidden", "important");
	skipButton.style.setProperty("pointer-events", "none", "important");
	updateMeta();
}

function chooseAnswer(index) {
	if (!quizStarted || quizEnded || answered) return;
	if (networkPartyActive) {
		submitNetworkAnswer(Number(index));
		return;
	}
	if (partyModeActive) {
		recordPartySelection(Number(index));
		return;
	}
	revealQuestion("answer", Number(index));
}

function goNext() {
	if (!quizStarted || quizEnded || statisticsPracticeGameOverPending) return;
	if (networkPartyActive && !canControlPartyQuiz) return;

	if (isMultiPartQuestion() && multiPartAwaitingAdvance) {
		multiPartAwaitingAdvance = false;
		multiPartIndex++;
		nextButton.disabled = true;
		nextButton.textContent = "NEXT";
		nextButton.setAttribute("aria-label", "Next question");
		renderMultiPartPart();
		return;
	}

	if (!answered) {
		feedback.textContent = "Choose an answer or skip the question first.";
		feedback.className = "feedback error";
		return;
	}

	if (networkPartyActive) {
		nextButton.disabled = true;
		partyConnection
			.send({ type: "next-question", code: partyRoomCode })
			.catch((error) => {
				nextButton.disabled = false;
				setupError.textContent = `Could not advance the shared quiz: ${error.message}`;
			});
		return;
	}

	if (isStatisticsPracticeQuiz) {
		advanceStatisticsPracticeQuestion();
		return;
	}

	if (sequencePosition + 1 < questionSequence.length) slideComboPopupOut();
	sequencePosition++;
	loadQuestion();
}

function skip() {
	if (
		!quizStarted ||
		quizEnded ||
		answered ||
		statisticsPracticeGameOverPending
	)
		return;
	if (networkPartyActive) {
		if (!canControlPartyQuiz) return;
		skipNetworkQuestion();
		return;
	}
	playSound("popup");
	if (partyModeActive) {
		recordPartySelection(null);
		return;
	}
	if (isMultiPartQuestion()) {
		finishMultiPartQuestion({ skipped: true });
		return;
	}
	revealQuestion("skip");
}

function exitSetup() {
	if (quizStarted || quizEnded) return;
	quizMusic.pause();
	fade.classList.add("active");
	setTimeout(() => {
		window.location.href = "index.html?fromSetup=1";
	}, 560);
}

function quit() {
	if (statisticsPracticeGameOverPending) return;
	// END QUIZ intentionally goes straight to the result screen and preserves
	// only the questions that have been displayed and recorded in history.
	if (networkPartyActive) {
		if (partyHost) {
			partyConnection
				.send({ type: "end-game", code: partyRoomCode, reason: "ended" })
				.catch((error) => {
					setupError.textContent = `Could not end the shared quiz: ${error.message}`;
				});
		} else if (hostDisplayAnswerer) {
			partyConnection
				.send({ type: "end-game", code: partyRoomCode, reason: "ended" })
				.catch((error) => {
					setupError.textContent = `Could not end the shared quiz: ${error.message}`;
				});
		} else {
			quitButton.disabled = true;
			quitButton.textContent = "LEAVING…";
			partyConnection
				.send({ type: "leave", code: partyRoomCode })
				.catch((error) => {
					quitButton.disabled = false;
					quitButton.textContent = "LEAVE GAME";
					setupError.textContent = `Could not leave the shared game: ${error.message}`;
				});
		}
		return;
	}
	endQuiz("ended");
}

function handleNetworkGameOver(message) {
	stopCompetitionCaptcha();
	if (message.departedPlayerId === partyPlayerId) {
		location.replace("index.html");
		return;
	}
	if (message.reason === "player-left") {
		if (quizEnded) return;
		quizEnded = true;
		stopTimer();
		stopQuestionTimer();
		answersEl.querySelectorAll(".answer").forEach((button) => {
			button.disabled = true;
		});
		multiPartBuilder.querySelectorAll("button, textarea").forEach((control) => {
			control.disabled = true;
		});
		nextButton.disabled = true;
		skipButton.disabled = true;
		quitButton.disabled = true;
		const departedPlayer = partyPlayers.find(
			(player) => player.id === message.departedPlayerId,
		);
		partyPlayerLeftMessage.textContent = departedPlayer
			? `${departedPlayer.name} left the game. You can return to the menu.`
			: "A player left the game. You can return to the menu.";
		if (!partyPlayerLeftDialog.open) partyPlayerLeftDialog.showModal();
		return;
	}
	if (!quizEnded) {
		if (!quizStarted) {
			setup.hidden = true;
			content.hidden = false;
			quizStarted = true;
		}
		if (message.players) {
			message.players.forEach((updated) => {
				const player = partyPlayers.find(
					(candidate) => candidate.id === updated.id,
				);
				if (!player) return;
				if (Number.isFinite(Number(updated.score)))
					player.score = Number(updated.score);
				if (Number.isFinite(Number(updated.overallScore))) {
					player.overallScore = Number(updated.overallScore);
				}
				if (Number.isFinite(Number(updated.competitionPowerupsUsed))) {
					player.competitionPowerupsUsed = Number(
						updated.competitionPowerupsUsed,
					);
				}
			});
		}
		quizEnded = true;
		stopTimer();
		stopQuestionTimer();
		const currentResultPlayerId = partyHostDisplay
			? hostDisplayPlayerId
			: partyPlayerId;
		const result = {
			category,
			quizType: requestedQuiz || "reviewQuiz",
			score:
				partyPlayers.find((player) => player.id === currentResultPlayerId)
					?.score || 0,
			longestCombo,
			total: selectedQuestionCount,
			timeLimitMinutes,
			perQuestionTimeMinutes,
			isRetake: false,
			partyMode: true,
			competitionMode: partyCompetitionMode,
			onlineParty: true,
			partyRoomCode,
			partyHost,
			partyHostDisplay,
			partyCurrentPlayerId: currentResultPlayerId,
			partyActionPlayerId: partyPlayerId,
			partyPlayers: partyPlayers.map((player) => ({
				...player,
				longestCombo: partyLongestComboStreaks.get(player.id) || 0,
			})),
			overallPartyPlayers: partyPlayers.map((player) => ({ ...player })),
			partyHistory,
			history,
			seen: history.length,
			completed: message.reason !== "ended",
			endReason: message.reason || "complete",
			reviewSections: hasSelectableReviewSections ? selectedReviewSections : [],
		};
		try {
			sessionStorage.setItem("lakeheadQuizResults", JSON.stringify(result));
			location.href = "party-win.html";
		} catch (error) {
			quizEnded = false;
			setupError.textContent = `Could not save the party results: ${error.message}`;
		}
	}
}

function readTimingSettings() {
	const selectedTime = document.querySelector(
		'input[name="timeLimit"]:checked',
	);
	timeLimitMinutes =
		selectedTime && selectedTime.value !== "none"
			? Number(selectedTime.value)
			: null;
	const perQuestionMinutes =
		perQuestionTimeLimit.value === "none"
			? null
			: Number.parseInt(perQuestionTimeLimit.value, 10);
	perQuestionTimeMinutes =
		Number.isInteger(perQuestionMinutes) &&
		perQuestionMinutes >= 1 &&
		perQuestionMinutes <= 60
			? perQuestionMinutes
			: null;
}

function validateSetup() {
	if (hasSelectableReviewSections && selectedReviewSections.length === 0) {
		setupError.textContent = `Choose at least one ${sectionFocusTitle} section.`;
		return false;
	}

	if (totalAvailable < 1) {
		setupError.textContent =
			"There are no questions available in the selected sections.";
		return false;
	}
	const requested = Number.parseInt(countInput.value, 10);
	if (!Number.isFinite(requested) || requested < 1) {
		setupError.textContent = "Choose at least 1 question.";
		return false;
	}
	if (requested > totalAvailable) {
		setupError.textContent = `This quiz only has ${totalAvailable} question${totalAvailable === 1 ? "" : "s"}.`;
		return false;
	}

	if (isStatisticsPracticeQuiz) {
		const heartLimit = statisticsPracticeHeartLimitInput.value;
		if (
			heartLimit !== "unlimited" &&
			(!Number.isInteger(Number(heartLimit)) ||
				Number(heartLimit) < 1 ||
				Number(heartLimit) > 10)
		) {
			setupError.textContent = "Choose between 1 and 10 hearts, or unlimited.";
			return false;
		}
		statisticsPracticeHeartLimit =
			heartLimit === "unlimited" ? null : Number(heartLimit);
	}

	selectedQuestionCount = requested;
	const selectedOrder = document.querySelector('input[name="order"]:checked');
	orderMode = forceStaticQuestionOrder
		? "static"
		: selectedOrder
			? selectedOrder.value
			: "random";
	readTimingSettings();
	setupError.textContent = "";
	return true;
}

function beginQuiz() {
	if (quizStarted) return;
	if (networkPartyActive && !partyHost) return;
	if (partyStartPending) return;
	readTimingSettings();
	const selectedPresentation = document.querySelector(
		'input[name="questionPresentation"]:checked',
	)?.value;
	activeQuestionPresentation =
		selectedPresentation === "quick-play"
			? "quick-play"
			: supportsWordMatchPresentation && selectedPresentation === "word-match"
				? "word-match"
				: supportsQuestionPresentation &&
					  ["short-answer", "mixed"].includes(selectedPresentation)
					? selectedPresentation
					: "multiple-choice";

	if (activeQuestionPresentation === "quick-play") {
		if (!buildQuickPlayBank()) return;
	} else if (usingQuickPlayBank) {
		try {
			bank = getConfiguredQuestionBank(questionBank);
			usingQuickPlayBank = false;
		} catch (error) {
			console.error("Could not restore the full question bank:", error);
			setupError.textContent = `Could not start the quiz: ${error.message}`;
			return;
		}
	}

	if (miniQuizMode && customQuestionSequence.length) {
		const validIndexes = customQuestionSequence.filter(
			(index) => index < bank.length,
		);
		if (!validIndexes.length) {
			setupError.textContent = "No missed questions are available to retake.";
			return;
		}
		selectedQuestionCount = validIndexes.length;
		questionSequence = validIndexes.slice();
		questionPartSequence = new Array(questionSequence.length).fill(null);
		sequencePosition = 0;
	} else if (!validateSetup()) {
		return;
	} else {
		if (
			isStatisticsPracticeQuiz &&
			activeQuestionPresentation !== "quick-play"
		) {
			try {
				bank = window.QuizHubStatisticsPractice.generateQuestions(
					selectedQuestionCount,
					[...selectedStatisticsPracticeSections],
				);
			} catch (error) {
				setupError.textContent = `Could not generate practice questions: ${error.message}`;
				return;
			}
		}
		buildQuestionSequence();
	}
	selectWordMatchQuestions();
	if (isStatisticsPracticeQuiz) {
		statisticsPracticeGameOverPending = false;
		if (statisticsPracticeGameOverTimer !== null) {
			clearTimeout(statisticsPracticeGameOverTimer);
			statisticsPracticeGameOverTimer = null;
		}
		statisticsPracticeWorkspace.classList.remove("game-over-pending");
		statisticsPracticeGameOverOverlay.hidden = true;
		statisticsPracticeGameOverOverlay.classList.remove(
			"is-active",
			"is-zooming-in",
		);
		statisticsPracticeHeartsRemaining = statisticsPracticeHeartLimit ?? 0;
		statisticsPracticeWrongEntries = 0;
		updateStatisticsPracticeMeters();
	}
	lastLautestCorrectAnswerPosition = null;

	if (networkPartyActive) {
		partyStartPending = true;
		beginButton.disabled = true;
		setupError.textContent = "Starting the shared quiz…";
		partyConnection
			.send({
				type: "quiz-start",
				code: partyRoomCode,
				config: {
					questionSequence,
					questionPartSequence,
					orderMode,
					...(activeQuestionPresentation === "word-match"
						? { questionPresentation: "word-match" }
						: {}),
					timeLimitMinutes,
					perQuestionTimeMinutes,
					reviewSections: hasSelectableReviewSections
						? selectedReviewSections
						: [],
				},
			})
			.catch((error) => {
				partyStartPending = false;
				beginButton.disabled = false;
				setupError.textContent = `Could not start the shared quiz: ${error.message}`;
			});
		return;
	}

	playSound("begin");
	if (partyModeActive) resetPartyComboStreaks();
	quizStarted = true;
	if (isSoftEngi) document.body.classList.add("softengi-active");
	if (isCompGFX) transitionCompGFXIntoQuiz();
	if (isStatisticsPracticeQuiz) startStatisticsPracticeMusic();
	else if (forceStaticQuestionOrder) startLautestQuizMusic();
	else if (isDataSciLautest) startDataSciLautestMusic();
	else startQuizMusic();
	const revealQuiz = () => {
		setup.hidden = true;
		content.hidden = false;
		if (isStatisticsPracticeQuiz) {
			const prefersReducedMotion = window.matchMedia(
				"(prefers-reduced-motion: reduce)",
			).matches;
			if (prefersReducedMotion) {
				loadQuestion();
				startTimer();
				startQuestionTimer();
				beginPartyQuestion();
				return;
			}
			statisticsPracticeIntroPending = true;
			content.inert = true;
			content.setAttribute("aria-busy", "true");
			content.classList.add("statistics-practice-entering");
			loadQuestion();
			statisticsPracticeStartTimer = setTimeout(() => {
				content.classList.remove("statistics-practice-entering");
				content.inert = false;
				content.removeAttribute("aria-busy");
				statisticsPracticeIntroPending = false;
				statisticsPracticeStartTimer = null;
				startTimer();
				startQuestionTimer();
				beginPartyQuestion();
			}, 2200);
			document.querySelector(".panel").scrollTop = 0;
			return;
		}
		startTimer();
		loadQuestion();
	};
	if (
		isStatisticsPracticeQuiz &&
		!window.matchMedia("(prefers-reduced-motion: reduce)").matches
	) {
		beginButton.disabled = true;
		setup.classList.add("statistics-practice-exiting");
		statisticsPracticeStartTimer = setTimeout(() => {
			statisticsPracticeStartTimer = null;
			setup.classList.remove("statistics-practice-exiting");
			revealQuiz();
		}, 420);
		return;
	}
	revealQuiz();
}

nextButton.addEventListener("click", goNext);
skipButton.addEventListener("click", skip);
quitButton.addEventListener("click", quit);
beginButton.addEventListener("click", beginQuiz);
wordMatchSubmit.addEventListener("click", () => {
	if (
		!quizStarted ||
		quizEnded ||
		answered ||
		currentQuestionPresentation !== "word-match"
	) {
		return;
	}
	const inputs = [...wordMatchBuilder.querySelectorAll(".word-match-blank")];
	const answers = inputs.map((input) => input.value.trim());
	if (answers.some((answer) => !answer)) {
		feedback.textContent = "Fill in each missing term before submitting.";
		feedback.className = "feedback error";
		inputs.find((input) => !input.value.trim())?.focus();
		return;
	}
	if (answers.some((answer) => /\s/u.test(answer))) {
		feedback.textContent = "Enter one word in each textbox.";
		feedback.className = "feedback error";
		inputs.find((input) => /\s/u.test(input.value.trim()))?.focus();
		return;
	}
	const attemptResult = window.QuizHubWordMatch.evaluateAttempt(
		currentWordMatchQuestion.missingWords,
		answers,
		wordMatchAttempts,
	);
	wordMatchAttempts = attemptResult.attemptsUsed;
	attemptResult.correctIndexes.forEach((index) => {
		const input = inputs[index];
		if (!input) return;
		input.disabled = true;
		input.classList.add("word-match-blank-correct");
		input.setAttribute("aria-label", `Correct course term ${index + 1}`);
	});
	if (!attemptResult.correct && !attemptResult.finished) {
		feedback.textContent = `Not quite. ${attemptResult.attemptsRemaining} attempt${attemptResult.attemptsRemaining === 1 ? "" : "s"} remaining.`;
		feedback.className = "feedback error";
		inputs[attemptResult.firstIncorrectIndex]?.focus();
		return;
	}
	if (networkPartyActive) {
		const wrongIndex = current.a.findIndex((_, index) => index !== current.c);
		if (!attemptResult.correct && wrongIndex < 0) {
			setupError.textContent =
				"Could not submit the Word Match answer because no incorrect choice is available.";
			return;
		}
		submitNetworkAnswer(
			attemptResult.correct ? current.c : wrongIndex,
			JSON.stringify(answers),
		);
		if (!attemptResult.correct && attemptResult.finished) {
			feedback.textContent = "No attempts remaining. This answer is incorrect.";
			feedback.className = "motivation visible wrong";
		}
		return;
	}
	revealQuestion("answer", current.c, {
		answer: answers.join(", "),
		points: attemptResult.correct ? 1 : 0,
		maxPoints: 1,
	});
});
shortAnswerSubmit.addEventListener("click", async () => {
	if (
		!quizStarted ||
		quizEnded ||
		answered ||
		currentQuestionPresentation !== "short-answer"
	) {
		return;
	}
	const answer = shortAnswerInput.value.trim();
	if (!answer) {
		feedback.textContent = "Type an answer before submitting.";
		feedback.className = "feedback error";
		shortAnswerInput.focus();
		return;
	}
	shortAnswerSubmit.disabled = true;
	shortAnswerStatus.textContent = "Checking how closely your answer matches...";
	const correctAnswer =
		currentShortAnswerQuestion?.answer ?? current.a[current.c];
	let semanticSimilarity = null;
	if (await loadShortAnswerModel()) {
		try {
			semanticSimilarity =
				await window.QuizHubSemanticShortAnswer.getSimilarity(
					answer,
					correctAnswer,
				);
		} catch (error) {
			console.error("Could not compare the short answer semantically:", error);
			shortAnswerModelStatus.textContent =
				"Semantic checker unavailable; short answers will use basic text matching.";
		}
	}
	const points = window.QuizHubShortAnswer.getShortAnswerPoints(
		answer,
		correctAnswer,
		semanticSimilarity,
	);
	shortAnswerStatus.textContent =
		semanticSimilarity === null
			? "Used basic text matching because the local semantic checker was unavailable."
			: "";
	revealQuestion("answer", current.c, { answer, points });
});
wordMatchBuilder.addEventListener("keydown", (event) => {
	if (event.key === "Enter") {
		event.preventDefault();
		wordMatchSubmit.click();
	}
});
shortAnswerInput.addEventListener("keydown", (event) => {
	if (event.key === "Enter") {
		event.preventDefault();
		shortAnswerSubmit.click();
	}
});
exitSetupButton.addEventListener("click", exitSetup);

if (networkPartyActive) {
	partyConnection.on("joined", (message) => {
		syncHostDisplayControls(message.room);
		competitionRoomSnapshot = message.room;
		competitionAnsweredPlayerIds = new Set(
			message.room.answeredPlayerIds || message.room.answersLocked || [],
		);
		renderCompetitionBounty(message.room.bounties);
		updateNetworkPlayers(message.room.players);
		updatePartySettingsSummary(message.room.quizConfig);
		partyHideLockedAnswers =
			message.room.partyOptions?.showLockedAnswers === false;
		if (
			!message.room.partyOptions?.showLockedAnswers &&
			message.room.question &&
			!message.room.question.procedural
		) {
			message.room.answersLocked = message.playerAnswered
				? [message.playerId]
				: [];
		}
		if (message.room.stage === "quiz" && message.room.quizConfig) {
			startNetworkQuiz(message.room.quizConfig, message.room);
			applySplitAnswers(message.splitAnswers);
		} else if (partyHost) publishPartySettings();
	});
	partyConnection.on("quiz-start", (message) => {
		updateNetworkPlayers(message.players);
		competitionRoomSnapshot = null;
		startNetworkQuiz(message.config);
	});
	partyConnection.on("question", displayNetworkQuestion);
	partyConnection.on("dev-jump-question", (message) => {
		stopQuestionTimer();
		if (partyHost) {
			sequencePosition = message.questionNumber;
			slideComboPopupOut();
			loadQuestion();
		}
	});
	partyConnection.on("answer-locked", (message) => {
		if (typeof message.playerId === "string") {
			competitionAnsweredPlayerIds.add(message.playerId);
		}
		renderCompetitionControls();
		if (Number.isInteger(message.answerIndex)) {
			const choice = partyChoices.find(
				(entry) => entry.playerId === message.playerId,
			);
			if (choice) choice.selectedIndex = message.answerIndex;
			else
				partyChoices.push({
					playerId: message.playerId,
					selectedIndex: message.answerIndex,
				});
				partyConnection.on("written-draft", (message) => {
					if (
						message.questionNumber !== sequencePosition ||
						current?.interaction?.type !== "party-multi-part" ||
						current.interaction.part.type !== "written"
					) {
						return;
					}
					updateNetworkWrittenDraft(message);
				});
			const selectedButton = answersEl.querySelector(
				`.answer[data-original-index="${message.answerIndex}"]`,
			);
			if (selectedButton) updatePartyAnswerMarker(selectedButton);
		}
	});
	partyConnection.on("reveal-players-activated", (message) => {
		competitionPowerupPending = false;
		applyRevealedAnswers(message.answeredPlayers);
	});
	partyConnection.on("answer-confirmed", () => {
		networkAnswerPending = false;
	});
	partyConnection.on("all-in-locked", (message) => {
		if (message.playerId === partyPlayerId) {
			competitionDecisionLocked = true;
			competitionDecisionPending = false;
		}
		if (message.allIn === true) {
			const chainCount = Number(message.allInChainCount) || 1;
			const multiplier = Number(message.allInMultiplier) || chainCount + 1;
			competitionStatus.textContent =
				`All In chain: ${chainCount} player${chainCount === 1 ? "" : "s"} — ` +
				`${multiplier}× points if correct, lose all your points if wrong.`;
			renderCompetitionControls();
		}
		if (partyHostDisplay && message.allIn === true) {
			const player = partyPlayers.find(
				(member) => member.id === message.playerId,
			);
			showCompetitionAnnouncement(
				`${message.playerName || player?.name || "A player"} went ALL IN! ` +
					`The chain is now ${Number(message.allInMultiplier) || 2}×.`,
			);
		}
	});
	partyConnection.on("powerup-applied", (message) => {
		competitionPowerupPending = false;
		if (message.powerup === "split") {
			applySplitAnswers(message.removedAnswers);
			competitionStatus.textContent = "Split removed two incorrect answers.";
		} else if (message.powerup === "icey") {
			competitionStatus.textContent = message.targets
				.map((targetResult) => {
					const target = partyPlayers.find(
						(player) => player.id === targetResult.playerId,
					);
					const name = target?.name || "the player";
					return targetResult.blocked
						? `Shield blocked Icey on ${name}.`
						: `Icey is making ${name}’s buttons slide for this question.`;
				})
				.join(" ");
		} else if (message.powerup === "shield") {
			competitionStatus.textContent =
				"Shield is active; it blocks one Icey or protects your points on one All In wrong answer.";
		} else if (message.powerup === "scramble") {
			competitionStatus.textContent =
				"Scramble will affect other players for the next three questions.";
		} else if (message.powerup === "ghost") {
			const target = partyPlayers.find(
				(player) => player.id === message.targetPlayerId,
			);
			competitionStatus.textContent = message.pending
				? `Ghost is watching ${target?.name || "that player"}; their choice will appear when they answer.`
				: Number.isInteger(message.answerIndex)
					? `${target?.name || "That player"} chose: ${String(current.a[message.answerIndex])}`
					: `${target?.name || "That player"} skipped this question.`;
		} else if (message.powerup === "streak-bonus") {
			competitionStatus.textContent =
				"Streak Bonus is active: your next correct answer earns 2 extra points.";
		} else if (message.powerup === "streak-keeper") {
			competitionStatus.textContent =
				"Streak Keeper is active: your combo is protected from one wrong answer.";
		} else if (message.powerup === "top-thief") {
			competitionStatus.textContent =
				"Top Thief is active: your point award will swap with the first answerer.";
		} else if (message.powerup === "charge-drain") {
			const target = partyPlayers.find(
				(player) => player.id === message.targetPlayerId,
			);
			competitionStatus.textContent = `Charge Drainer removed all charge from ${target?.name || "your opponent"}.`;
		} else if (message.powerup === "thief") {
			const target = partyPlayers.find(
				(player) => player.id === message.targetPlayerId,
			);
			competitionStatus.textContent = `Stole ${message.amount} points from ${target?.name || "your opponent"}.`;
		} else if (message.powerup === "switch") {
			const target = partyPlayers.find(
				(player) => player.id === message.targetPlayerId,
			);
			competitionStatus.textContent = `Switch is locked onto ${target?.name || "that player"}; your next answer will swap choices.`;
		} else if (message.powerup === "jinx") {
			const target = partyPlayers.find(
				(player) => player.id === message.targetPlayerId,
			);
			competitionStatus.textContent = `Jinxed ${target?.name || "your opponent"} for this question.`;
		} else if (message.powerup === "captcha") {
			competitionStatus.textContent =
				"Captcha is active on every opponent; they must solve it before answering.";
		} else if (message.powerup === "copycat") {
			competitionStatus.textContent =
				"Copycat is watching: the next positive powerup used will be copied.";
		} else if (message.powerup === "bounty") {
			const target = partyPlayers.find(
				(player) => player.id === message.targetPlayerId,
			);
			competitionStatus.textContent = `Bounty set on ${target?.name || "that player"}: they will be ${message.prediction}, starting bet ${message.stake} charges.`;
		}
		renderCompetitionControls();
	});
	partyConnection.on("bounty-created", (message) => {
		competitionBountyDismissed = false;
		const bounty = {
			id: message.bountyId,
			playerId: message.playerId,
			targetPlayerId: message.targetPlayerId,
			prediction: message.prediction,
			stake: message.stake,
			bets: [
				{
					playerId: message.playerId,
					prediction: message.prediction,
					amount: message.stake,
				},
			],
		};
		const activeBounties = Array.isArray(competitionRoomSnapshot?.bounties)
			? competitionRoomSnapshot.bounties
			: [];
		if (competitionRoomSnapshot) {
			competitionRoomSnapshot.bounties = activeBounties;
			competitionRoomSnapshot.bounties.push(bounty);
			renderCompetitionBounty(competitionRoomSnapshot.bounties);
		} else {
			renderCompetitionBounty([...activeBounties, bounty]);
		}
		showCompetitionAnnouncement(
			`${message.playerName || "A player"} set a ${message.stake}-charge Bounty on ${message.targetName || "a player"}.`,
		);
	});
	partyConnection.on("bounty-bet", (message) => {
		const bounty = competitionRoomSnapshot?.bounties?.find(
			(entry) => entry.id === message.bountyId,
		);
		if (bounty) {
			const existing = bounty.bets || [];
			existing.push({
				playerId: message.playerId,
				prediction: message.prediction,
				amount: message.amount,
			});
			renderCompetitionBounty(competitionRoomSnapshot.bounties);
		}
		showCompetitionAnnouncement(
			`${message.playerName || "A player"} added ${message.amount} charges to the Bounty.`,
		);
	});
	partyConnection.on("bounty-settled", (message) => {
		if (Array.isArray(competitionRoomSnapshot?.bounties)) {
			competitionRoomSnapshot.bounties =
				competitionRoomSnapshot.bounties.filter(
					(bounty) => bounty.id !== message.bountyId,
				);
		}
		renderCompetitionBounty(competitionRoomSnapshot?.bounties);
		const ownResult = message.results.find(
			(result) => result.playerId === partyPlayerId,
		);
		if (ownResult) {
			showCompetitionAnnouncement(
				ownResult.won
					? `Bounty won! +${ownResult.amount * 2} charges.`
					: "Bounty lost.",
			);
		}
	});
	partyConnection.on("bounty-cancelled", (message) => {
		if (Array.isArray(competitionRoomSnapshot?.bounties)) {
			competitionRoomSnapshot.bounties =
				competitionRoomSnapshot.bounties.filter(
					(bounty) => bounty.id !== message.bountyId,
				);
		}
		renderCompetitionBounty(competitionRoomSnapshot?.bounties);
	});
	partyConnection.on("switch-applied", (message) => {
		if (message.playerId === partyPlayerId) {
			competitionStatus.textContent =
				"Switch complete: your answer has been exchanged.";
			renderCompetitionControls();
		}
	});
	partyConnection.on("thief-stolen", (message) => {
		const thiefName =
			typeof message.playerName === "string"
				? message.playerName
				: "Another player";
		showCompetitionAnnouncement(
			`${thiefName} stole ${message.amount} points from you.`,
		);
	});
	partyConnection.on("ghost-answer-revealed", (message) => {
		const target = partyPlayers.find(
			(player) => player.id === message.targetPlayerId,
		);
		competitionStatus.textContent = Number.isInteger(message.answerIndex)
			? `${target?.name || "That player"} chose: ${String(current.a[message.answerIndex])}`
			: `${target?.name || "That player"} skipped this question.`;
		renderCompetitionControls();
	});
	partyConnection.on("powerup-used", (message) => {
		if (!partyHostDisplay) return;
		const powerupNames = {
			icey: "Icey",
			split: "Split",
			shield: "Shield",
			scramble: "Scramble",
			ghost: "Ghost",
			"streak-bonus": "Streak Bonus",
			"streak-keeper": "Streak Keeper",
			"charge-drain": "Charge Drainer",
			captcha: "Captcha",
			thief: "Thief",
			"top-thief": "Top Thief",
			"reveal-players": "Reveal Players",
		};
		const targets =
			message.targets?.map((target) =>
				target.blocked ? `${target.name} (Shield blocked it)` : target.name,
			) || [];
		const announcement =
			`${message.player.name} used ${powerupNames[message.powerup] || "a powerup"}` +
			(targets.length ? ` on ${targets.join(", ")}` : "") +
			(message.powerup === "thief"
				? `, stealing ${message.amount} points`
				: message.powerup === "charge-drain"
					? ", draining all charge"
					: "") +
			(Number.isInteger(message.questions) && message.questions > 1
				? ` for the next ${message.questions} questions`
				: "");
		showCompetitionAnnouncement(announcement);
	});
	partyConnection.on("player-icey", (message) => {
		if (message.playerId === partyPlayerId) startCompetitionIcey();
	});
	partyConnection.on("player-jinx", (message) => {
		if (message.playerId !== partyPlayerId) return;
		const duration = getCompetitionJinxDuration();
		startQuestionTimer(duration, true);
		renderCompetitionControls();
	});
	partyConnection.on("player-captcha", startCompetitionCaptcha);
	partyConnection.on("captcha-cleared", () => {
		stopCompetitionCaptcha();
		competitionStatus.textContent =
			"All three Captchas solved. You can now submit your answer.";
	});
	partyConnection.on("captcha-forfeited", (message) => {
		stopCompetitionCaptcha();
		answered = true;
		networkAnswerPending = false;
		partyChoices = partyChoices.filter(
			(choice) => choice.playerId !== partyPlayerId,
		);
		stopQuestionTimer();
		answersEl.querySelectorAll(".answer").forEach((button) => {
			button.disabled = true;
			updatePartyAnswerMarker(button);
		});
		multiPartBuilder.querySelectorAll("button, textarea").forEach((control) => {
			control.disabled = true;
		});
		skipButton.disabled = true;
		nextButton.disabled = true;
		feedback.textContent =
			`Time ran out. ${message.missedCount} Captcha` +
			(message.missedCount === 1 ? "" : "s") +
			` missed; ${message.pointsLost} points lost. Your answer was forfeited.`;
		feedback.className = "motivation visible";
		renderCompetitionControls();
	});
	partyConnection.on("reveal", revealNetworkQuestion);
	partyConnection.on("next-question", () => {
		if (partyHost) {
			sequencePosition++;
			loadQuestion();
		} else {
			nextButton.disabled = true;
			answered = false;
		}
		if (partyHostDisplay) answered = false;
	});
	partyConnection.on("game-over", handleNetworkGameOver);
	partyConnection.on("left", () => location.replace("index.html"));
	partyConnection.on("room-state", (message) => {
		competitionRoomSnapshot = message.room;
		if (
			message.room.question?.questionNumber === sequencePosition &&
			current?.interaction?.type === "party-multi-part" &&
			current.interaction.part.type === "written"
		) {
			syncNetworkWrittenDrafts(message.room.question.writtenDrafts);
		}
		competitionAnsweredPlayerIds = new Set(
			message.room.answeredPlayerIds || message.room.answersLocked || [],
		);
		renderCompetitionBounty(message.room.bounties);
		syncCompetitionCaptcha(message.room);
		syncHostDisplayControls(message.room);
		updateNetworkPlayers(message.room.players);
		renderCompetitionControls();
		updatePartySettingsSummary(message.room.quizConfig);
	});
	partyConnection.on("host-display-music", (message) => {
		if (!partyHostDisplay && !hostDisplayAnswerer) return;
		const isAvailableSelection = window.quizHubPreferences
			.getQuizMusicOptions()
			.some((track) => track.value === message.selection);
		if (
			!isAvailableSelection ||
			typeof message.reshuffle !== "boolean" ||
			typeof message.useAlternateTrack9 !== "boolean"
		) {
			console.error("Received an invalid Host Display music selection.");
			return;
		}
		window.quizHubPreferences.setQuizMusic(message.selection);
		const musicButton = document.getElementById("quizMusicCycle");
		const musicName = window.quizHubPreferences.getQuizMusicName();
		musicButton.setAttribute(
			"aria-label",
			`Choose quiz song (currently ${musicName})`,
		);
		musicButton.title = `Choose quiz song (currently ${musicName})`;
		if (hostDisplayAnswerer) return;
		const isLocalSelection =
			hostDisplayMusicLocalSelection &&
			hostDisplayMusicLocalSelection.selection === message.selection &&
			hostDisplayMusicLocalSelection.reshuffle === message.reshuffle &&
			hostDisplayMusicLocalSelection.useAlternateTrack9 ===
				message.useAlternateTrack9;
		hostDisplayMusicLocalSelection = null;
		applyHostDisplayMusicChange(message, !isLocalSelection);
	});
	partyConnection.on("player-left", (message) => {
		markNetworkPlayerLeaving(message.player);
	});
	partyConnection.on("error", (message) => {
		competitionDecisionPending = false;
		competitionPowerupPending = false;
		if (competitionCaptchaSubmitting) {
			const captchaError =
				message.message || "Captcha verification failed. Try again.";
			competitionCaptchaSubmitting = false;
			if (/no longer active|unavailable/i.test(captchaError)) {
				stopCompetitionCaptcha();
				syncCompetitionCaptcha(competitionRoomSnapshot);
			} else {
				competitionCaptchaVerify.disabled = false;
				competitionCaptchaStatus.textContent = captchaError;
			}
		}
		if (networkAnswerPending) {
			networkAnswerPending = false;
			answered = false;
			answersEl.querySelectorAll(".answer").forEach((button) => {
				button.disabled = button.hidden;
			});
			multiPartBuilder
				.querySelectorAll("button, textarea")
				.forEach((control) => {
					control.disabled = false;
				});
			skipButton.disabled = !hostDisplayAnswerer;
			feedback.textContent = message.message;
			feedback.className = "motivation visible wrong";
			startQuestionTimer();
			renderCompetitionControls();
		}
		if (partyCompetitionMode) {
			competitionStatus.textContent = message.message;
			renderCompetitionControls();
		}
		if (skipQuestionPending) {
			skipQuestionPending = false;
			answered = false;
			answersEl.querySelectorAll(".answer").forEach((button) => {
				button.disabled = false;
			});
			skipButton.disabled = false;
			feedback.textContent = "";
			feedback.className = "feedback";
			startQuestionTimer();
		}
		setupError.textContent = message.message;
		if (!quizStarted && partyHost) {
			partyStartPending = false;
			beginButton.disabled = false;
		}
	});
	competitionAllIn.addEventListener("click", submitCompetitionWager);
	competitionPowerupsButton.addEventListener("click", openCompetitionPowerups);
	competitionPowerupCatalog.addEventListener("click", (event) => {
		const button = event.target.closest("[data-use-powerup]");
		if (!button || button.disabled) return;
		const powerup = button.dataset.usePowerup;
		if (
			[
				"icey",
				"ghost",
				"charge-drain",
				"thief",
				"switch",
				"jinx",
				"bounty",
			].includes(powerup)
		) {
			competitionPowerupsDialog.close();
			openCompetitionTargetPicker(powerup);
			return;
		}
		competitionPowerupsDialog.close();
		useCompetitionPowerup(powerup);
	});
	competitionPowerupConfirm.addEventListener("click", () => {
		const selectedTargets = [
			...competitionTargetChoices.querySelectorAll(
				"[data-powerup-target]:checked",
			),
		].map((input) => input.value);
		const powerup = competitionTargetDialog.dataset.powerup;
		if (!selectedTargets.length) {
			competitionStatus.textContent = "Choose at least one player.";
			return;
		}
		if (powerup === "icey") {
			const charge =
				Number(
					partyPlayers.find((player) => player.id === partyPlayerId)
						?.competitionCharge,
				) || 0;
			if (selectedTargets.length * 5 > charge) {
				competitionStatus.textContent = `Icey costs 5 charge per player; you can select at most ${Math.floor(charge / 5)}.`;
				return;
			}
		}
		let amount = null;
		if (powerup === "thief") {
			amount = Number(competitionThiefPoints.value);
			const target = partyPlayers.find(
				(player) => player.id === selectedTargets[0],
			);
			const charge =
				Number(
					partyPlayers.find((player) => player.id === partyPlayerId)
						?.competitionCharge,
				) || 0;
			const maxAmount = Math.min(
				Number(target?.score) || 0,
				Math.floor(charge / 2),
			);
			if (
				selectedTargets.length !== 1 ||
				!Number.isSafeInteger(amount) ||
				amount < 1 ||
				amount > maxAmount
			) {
				competitionStatus.textContent =
					"Choose a valid number of points within your available charge.";
				return;
			}
		}
		let prediction = null;
		let stake = null;
		if (powerup === "bounty") {
			prediction =
				competitionBountyOptions.querySelector(
					'[name="bountyPrediction"]:checked',
				)?.value || null;
			stake = Number(
				competitionBountyOptions.querySelector('[name="bountyStake"]:checked')
					?.value,
			);
			const ownCharge =
				Number(
					partyPlayers.find((player) => player.id === partyPlayerId)
						?.competitionCharge,
				) || 0;
			if (
				!["correct", "wrong"].includes(prediction) ||
				![10, 20, 50].includes(stake)
			) {
				competitionStatus.textContent =
					"Choose a valid bounty prediction and starting bet.";
				return;
			}
			if (ownCharge < stake) {
				competitionStatus.textContent = `You need at least ${stake} charges to start that bounty.`;
				return;
			}
		}
		competitionTargetDialog.close();
		useCompetitionPowerup(
			powerup,
			powerup === "icey" ? selectedTargets : selectedTargets[0],
			amount,
			prediction,
			stake,
		);
	});
	competitionTargetChoices.addEventListener(
		"change",
		updateCompetitionThiefLimit,
	);
	competitionThiefPoints.addEventListener("input", updateCompetitionThiefLimit);
	partyConnection.on("close", () => {
		if (!quizEnded) {
			setupError.textContent =
				"Connection to the shared game was lost. Reconnect before continuing.";
			answersEl.querySelectorAll(".answer").forEach((button) => {
				button.disabled = true;
			});
			multiPartBuilder
				.querySelectorAll("button, textarea")
				.forEach((control) => {
					control.disabled = true;
				});
			nextButton.disabled = true;
			skipButton.disabled = true;
		}
	});
	document
		.getElementById("partyPlayerLeftReturn")
		.addEventListener("click", () => {
			location.replace("index.html");
		});
	partyConnection
		.send({
			type: "join",
			code: partyRoomCode,
			playerId: partyPlayerId,
			player: partyPlayers.find((player) => player.id === partyPlayerId),
		})
		.then(() => {
			partyConnectionReady = true;
		})
		.catch((error) => {
			setupError.textContent = `Could not reconnect to the party room: ${error.message}`;
			beginButton.disabled = true;
		});
}

answersEl.addEventListener("pointerover", (event) => {
	if (event.pointerType !== "mouse") return;
	const answer = event.target.closest(".answer:not(:disabled)");
	if (!answer || answer.contains(event.relatedTarget)) return;
	answersEl.querySelectorAll(".keyboard-highlight").forEach((highlighted) => {
		highlighted.classList.remove("keyboard-highlight");
	});
});

document.addEventListener("keydown", (event) => {
	if (event.key.toLowerCase() === "m" && event.target.tagName !== "INPUT") {
		event.preventDefault();
		if (forceStaticQuestionOrder) {
			soundsMuted = !soundsMuted;
			localStorage.setItem("quizHubMuted", String(soundsMuted));
			updateSoundToggle();
			return;
		}
		if (!hostDisplayMusicAllowed) {
			soundsMuted = !soundsMuted;
			localStorage.setItem("quizHubMuted", String(soundsMuted));
			updateSoundToggle();
			return;
		}
		const muted = !(soundsMuted && musicMuted);
		soundsMuted = muted;
		musicMuted = muted;
		localStorage.setItem("quizHubMuted", String(muted));
		localStorage.setItem("quizHubMusicMuted", String(muted));
		if (muted) quizMusic.pause();
		else if (quizStarted) startQuizMusic();
		updateSoundToggle();
		updateMusicToggle();
		return;
	}

	if (event.key === "Escape" && !quizStarted && !quizEnded) {
		event.preventDefault();
		exitSetup();
		return;
	}

	if (
		!quizStarted ||
		quizEnded ||
		event.target.closest("input, textarea, select, [contenteditable='true']")
	)
		return;

	if (event.key === "Escape") {
		if (document.querySelector("dialog[open]")) return;
		event.preventDefault();
		quit();
		return;
	}

	if (event.key === "Enter" && answered) {
		event.preventDefault();
		goNext();
		return;
	}

	const answerButtons = [
		...answersEl.querySelectorAll(".answer:not(:disabled)"),
	];
	if (!answerButtons.length) return;

	const activeIndex = answerButtons.indexOf(document.activeElement);
	const focusAnswer = (button) => {
		if (!button) return;
		button.focus();
		answersEl.querySelectorAll(".keyboard-highlight").forEach((highlighted) => {
			highlighted.classList.remove("keyboard-highlight");
		});
		button.classList.remove("keyboard-highlight");
		void button.offsetWidth;
		button.classList.add("keyboard-highlight");
		playSound("highlight");
	};
	if (event.key === "ArrowDown" || event.key === "ArrowRight") {
		event.preventDefault();
		focusAnswer(
			answerButtons[
				(activeIndex + 1 + answerButtons.length) % answerButtons.length
			],
		);
	} else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
		event.preventDefault();
		focusAnswer(
			answerButtons[
				(activeIndex - 1 + answerButtons.length) % answerButtons.length
			],
		);
	} else if (/^[1-4]$/.test(event.key)) {
		event.preventDefault();
		focusAnswer(answerButtons[Number(event.key) - 1]);
	} else if (/^[a-d]$/i.test(event.key)) {
		event.preventDefault();
		focusAnswer(answerButtons[event.key.toLowerCase().charCodeAt(0) - 97]);
	}
});

questionJumpClose.addEventListener("click", () => questionJumpDialog.close());
questionJumpDialog.addEventListener("click", (event) => {
	if (event.target === questionJumpDialog) questionJumpDialog.close();
});
window.addEventListener("quizhub:dev-menu-context-request", (event) => {
	const modifiersAvailable = !partyModeActive && !networkPartyActive;
	event.detail.quizModifiersAvailable = modifiersAvailable;
	event.detail.quizCanModify = modifiersAvailable && quizStarted && !quizEnded;
	event.detail.quizJumpAvailable =
		(!networkPartyActive || partyHost) &&
		quizStarted &&
		!quizEnded &&
		questionSequence.length > 0;
	event.detail.quizCanJump = event.detail.quizJumpAvailable;
	event.detail.quizSetupAvailable =
		!partyModeActive && !networkPartyActive && quizStarted && !quizEnded;
	event.detail.alwaysRight = cheatAlwaysRightAnswer;
	event.detail.perfectScore = cheatAlwaysPerfectScore;
	event.detail.disableComboLoss = cheatComboLossDisabled;
	event.detail.rotation = cheatRotationEnabled;
	event.detail.competitionChargeAvailable =
		networkPartyActive && partyCompetitionMode && quizStarted && !quizEnded;
	event.detail.competitionChargeCanSet =
		event.detail.competitionChargeAvailable && partyHost;
});
window.addEventListener("quizhub:dev-menu-action", (event) => {
	const { action, name, value, playerId, charge, allPlayers } = event.detail;
	if (action === "quiz-jump") {
		if (quizStarted && !quizEnded && (!networkPartyActive || partyHost))
			showQuestionJumpDialog();
		return;
	}
	if (
		action === "quiz-show-setup" &&
		!partyModeActive &&
		!networkPartyActive &&
		quizStarted &&
		!quizEnded
	) {
		window.location.reload();
		return;
	}
	if (action === "set-competition-charge") {
		if (
			!networkPartyActive ||
			!partyHost ||
			!partyCompetitionMode ||
			!quizStarted ||
			quizEnded
		) {
			competitionStatus.textContent =
				"Only the host can set charge during a Competition Mode quiz.";
			return;
		}
		partyConnection
			.send({
				type: "dev-set-competition-charge",
				code: partyRoomCode,
				allPlayers: allPlayers === true,
				charge,
			})
			.then(() => {
				competitionStatus.textContent =
					"Competition charge updated for all players.";
			})
			.catch((error) => {
				competitionStatus.textContent = `Could not set competition charge: ${error.message}`;
			});
		return;
	}
	if (
		action !== "quiz-modifier" ||
		partyModeActive ||
		networkPartyActive ||
		!quizStarted ||
		quizEnded
	)
		return;
	switch (name) {
		case "always-right":
			cheatAlwaysRightAnswer = value;
			break;
		case "perfect-score":
			cheatAlwaysPerfectScore = value;
			break;
		case "disable-combo-loss":
			cheatComboLossDisabled = value;
			break;
		case "rotation":
			cheatRotationEnabled = value;
			if (!cheatRotationEnabled) clearCheatRotationAnimation();
			break;
	}
	window.dispatchEvent(
		new CustomEvent("quizhub:dev-menu-context-change", {
			detail: {
				alwaysRight: cheatAlwaysRightAnswer,
				perfectScore: cheatAlwaysPerfectScore,
				disableComboLoss: cheatComboLossDisabled,
				rotation: cheatRotationEnabled,
			},
		}),
	);
});
window.addEventListener("quizhub:display-modechange", updateCheatDisplayMode);
window.addEventListener("resize", updateCheatCoverScale);
updateCheatDisplayMode();

countInput.addEventListener("input", () => {
	setupError.textContent = "";
	const value = Number.parseInt(countInput.value, 10);
	if (totalAvailable && Number.isFinite(value) && value > totalAvailable)
		countInput.value = totalAvailable;
	if (Number.isFinite(value) && value < 1) countInput.value = 1;
	publishPartySettings();
});
countInput.addEventListener("change", publishPartySettings);
document
	.querySelectorAll('input[name="order"], input[name="timeLimit"]')
	.forEach((input) => {
		input.addEventListener("change", publishPartySettings);
	});
perQuestionTimeLimit.addEventListener("change", publishPartySettings);
partyScoreToggle.addEventListener("click", () => {
	const expanded = partyScoreToggle.getAttribute("aria-expanded") === "true";
	document.body.classList.toggle("party-scores-open", !expanded);
	partyScoreToggle.setAttribute("aria-expanded", String(!expanded));
	partyScoreToggle.setAttribute(
		"aria-label",
		expanded ? "View player scores" : "Hide player scores",
	);
});

if (miniQuizMode && customQuestionSequence.length) {
	beginQuiz();
}
