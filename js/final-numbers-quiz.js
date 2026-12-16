(() => {
	"use strict";

	const params = new URLSearchParams(window.location.search);
	if (params.get("finalNumbers") !== "true") return;

	const $ = (id) => document.getElementById(id);
	const state = {
		questions: 10,
		timerLimit: 30,
		current: 0,
		score: 0,
		correct: 0,
		incorrect: 0,
		remaining: 0,
		music: true,
		sound: true,
		accepting: false,
		nextPending: false,
		timerId: null,
		question: null,
	};
	let party = null;
	let paused = false;

	const music = $("music");
	const setupCard = (element) => element?.closest(".setting-card");
	setupCard($("gameTypeChoices"))?.classList.add("hidden");
	$("operationSetting").classList.add("hidden");
	setupCard($("guideOff"))?.classList.add("hidden");
	$("decimalToggle").classList.add("hidden");
	document.querySelector(".brand-mark").textContent = "FN";
	document
		.querySelector(".brand-mark")
		.nextElementSibling.querySelector(".eyebrow").textContent =
		"FINAL NUMBERS PRACTICE";
	document
		.querySelector(".brand-mark")
		.nextElementSibling.querySelector("h1").textContent =
		"Final Numbers Practice";
	document.querySelector(".game-title").textContent = "FINAL NUMBERS PRACTICE";
	document.title = "Final Numbers Practice";
	document.querySelector(".setup-panel > p.hint").textContent =
		"Practice binary conversions, IEEE 754 floats, and hexadecimal in one mixed quiz.";

	const soundFiles = {
		correct: "./sfx/Correct.wav",
		incorrect: "./sfx/Incorrect.wav",
		begin: "./sfx/QuizBegin.wav",
		popup: "./sfx/Popup.wav",
	};
	const sounds = Object.fromEntries(
		Object.entries(soundFiles).map(([name, path]) => {
			const sound = new Audio(path);
			sound.preload = "auto";
			return [name, sound];
		}),
	);

	function playSound(name) {
		if (!state.sound) return;
		const sound = sounds[name];
		if (!sound) return;
		const playback = sound.cloneNode();
		playback.play().catch(() => {});
	}

	function updateMusic() {
		if (!state.music) {
			music.pause();
			return;
		}
		music.play().catch(() => {});
	}

	function setToggle(button, enabled) {
		button.classList.toggle("active", enabled);
		button.querySelector("strong").textContent = enabled ? "ON" : "OFF";
	}

	function show(screenId) {
		["setupScreen", "gameScreen", "resultsScreen"].forEach((id) => {
			$(id).classList.toggle("hidden", id !== screenId);
		});
	}

	function updateStats() {
		$("score").textContent = state.score;
		$("correct").textContent = state.correct;
		$("incorrect").textContent = state.incorrect;
		$("questionNumber").textContent = `${state.current} / ${state.questions === "endless" ? "∞" : state.questions}`;
	}

	function showFeedback(text, good) {
		$("feedback").textContent = text;
		$("feedback").className = `feedback ${good ? "good" : "bad"}`;
	}

	function setNextButtonVisible(visible) {
		$("nextQuestionButton").classList.toggle("hidden", !visible);
	}

	function normalizeAnswer(value) {
		const trimmed = value.trim().replace(/^0x/i, "");
		const binary = trimmed.match(/^(-?)([01]+)(?:\.([01]+))?$/);
		if (binary) {
			const integer = binary[2].replace(/^0+(?=\d)/, "");
			const fraction = (binary[3] || "").replace(/0+$/, "");
			const sign = binary[1] === "-" && (integer !== "0" || fraction) ? "-" : "";
			return `${sign}${integer}${fraction ? `.${fraction}` : ""}`;
		}
		return trimmed.toUpperCase().replace(/^0+(?=[0-9A-F])/, "");
	}

	function startTimer() {
		clearInterval(state.timerId);
		if (state.timerLimit <= 0) {
			$("timerBox").classList.add("disabled");
			$("timerBox").classList.remove("warning");
			$("timer").textContent = "—";
			return;
		}
		$("timerBox").classList.remove("disabled");
		state.remaining = state.timerLimit * 60;
		renderTimer();
		state.timerId = window.setInterval(() => {
			if (paused || !state.accepting) return;
			state.remaining -= 1;
			renderTimer();
			if (state.remaining > 0) return;
			clearInterval(state.timerId);
			state.accepting = false;
			if (party) {
				if (party.isHost) party.timeout();
				return;
			}
			state.nextPending = true;
			state.incorrect += 1;
			setNextButtonVisible(true);
			showFeedback("Time's up.", false);
			updateStats();
		}, 1000);
	}

	function renderTimer() {
		const minutes = Math.floor(state.remaining / 60);
		const seconds = state.remaining % 60;
		$("timer").textContent = minutes
			? `${minutes}:${String(seconds).padStart(2, "0")}`
			: `${seconds}s`;
		$("timerBox").classList.toggle("warning", state.remaining <= 10);
	}

	function renderQuestion(question) {
		state.question = question;
		state.accepting = true;
		state.nextPending = false;
		setNextButtonVisible(false);
		$("operationBadge").textContent = question.badge;
		$("conversionProblem").classList.remove("hidden");
		$("operationProblem").classList.add("hidden");
		$("feedback").textContent = "";
		$("feedback").className = "feedback";
		const host = $("conversionProblem");
		host.replaceChildren();

		const title = document.createElement("div");
		title.className = "conversion-title";
		title.textContent = question.prompt;
		const challenge = document.createElement("div");
		challenge.className = "conversion-decimal";
		challenge.textContent = question.challenge;
		const equals = document.createElement("div");
		equals.className = "conversion-equals";
		equals.textContent = "=";
		const input = document.createElement("input");
		input.className = "decimal-answer-input";
		input.id = "finalNumbersAnswer";
		input.type = "text";
		input.autocomplete = "off";
		input.spellcheck = false;
		input.maxLength = 40;
		input.placeholder = "Enter your answer";
		input.setAttribute("aria-label", "Answer");
		host.append(title, challenge, equals, input);
		const submit = document.createElement("button");
		submit.type = "button";
		submit.className = "submit-answer";
		submit.textContent = "Submit Answer →";
		submit.addEventListener("click", submitAnswer);
		host.appendChild(submit);
		$("questionHint").textContent =
			"Enter the complete answer; include leading zeroes for binary values.";
		show("gameScreen");
		startTimer();
	}

	function createQuestion() {
		const question = window.QuizHubFinalNumbers.createQuestion();
		renderQuestion(question);
		return question;
	}

	function beginGame() {
		state.current = 0;
		state.score = 0;
		state.correct = 0;
		state.incorrect = 0;
		state.accepting = false;
		state.nextPending = false;
		paused = false;
		$("againButton").disabled = false;
		$("resultsMenuButton").textContent = "Leave Party";
		updateStats();
		show("gameScreen");
		updateMusic();
		playSound("begin");
	}

	function applySettings(settings) {
		state.questions = settings.questions;
		state.timerLimit = settings.timerLimit;
		$("timerMinutes").value = String(state.timerLimit || 30);
		$("timerMinutes").disabled = state.timerLimit === 0;
		$("noTimerToggle").classList.toggle("selected", state.timerLimit === 0);
	}

	function getPartySettings() {
		return {
			gameType: "mixed",
			operation: "+",
			questions: state.questions,
			timerLimit: state.timerLimit,
			guide: false,
			decimal: false,
		};
	}

	function startGame() {
		if (party) {
			party.start(getPartySettings());
			return;
		}
		clearInterval(state.timerId);
		state.current = 1;
		state.score = 0;
		state.correct = 0;
		state.incorrect = 0;
		state.accepting = false;
		state.nextPending = false;
		paused = false;
		updateStats();
		show("gameScreen");
		updateMusic();
		playSound("begin");
		createQuestion();
	}

	function finishGame(title = "QUIZ COMPLETE") {
		clearInterval(state.timerId);
		state.accepting = false;
		state.nextPending = false;
		setNextButtonVisible(false);
		$("resultsTitle").textContent = title;
		$("finalScore").textContent = state.score;
		$("finalCorrect").textContent = state.correct;
		$("finalIncorrect").textContent = state.incorrect;
		const total = state.correct + state.incorrect;
		$("finalAccuracy").textContent = total
			? `${Math.round((state.correct / total) * 100)}%`
			: "0%";
		show("resultsScreen");
		playSound("popup");
		if (party) $("againButton").disabled = true;
	}

	function advanceQuestion() {
		if (party) {
			party.next();
			return;
		}
		if (!state.nextPending) return;
		if (state.questions !== "endless" && state.current >= state.questions) {
			finishGame();
			return;
		}
		state.current += 1;
		updateStats();
		createQuestion();
	}

	function submitAnswer() {
		if (!state.accepting || paused) return;
		const answer = $("finalNumbersAnswer")?.value.trim() || "";
		if (!answer) {
			showFeedback("Enter an answer first.", false);
			return;
		}
		if (party) {
			showFeedback("Submitting answer…", true);
			party.sendAnswer(answer);
			return;
		}
		state.accepting = false;
		state.nextPending = true;
		clearInterval(state.timerId);
		setNextButtonVisible(true);
		if (
			normalizeAnswer(answer) ===
			normalizeAnswer(state.question.correctAnswer)
		) {
			state.correct += 1;
			state.score += 100;
			showFeedback("Correct!", true);
			playSound("correct");
		} else {
			state.incorrect += 1;
			showFeedback(
				`Incorrect — ${state.question.correctAnswer}.`,
				false,
			);
			playSound("incorrect");
		}
		updateStats();
	}

	function skipQuestion() {
		if (!state.accepting || party || paused) return;
		state.accepting = false;
		state.nextPending = true;
		clearInterval(state.timerId);
		state.incorrect += 1;
		setNextButtonVisible(true);
		showFeedback("Skipped.", false);
		updateStats();
	}

	function openSetup() {
		if (party) {
			party.leave();
			return;
		}
		clearInterval(state.timerId);
		paused = false;
		$("pauseOverlay").classList.add("hidden");
		music.pause();
		show("setupScreen");
	}

	function togglePause() {
		paused = !paused;
		$("pauseOverlay").classList.toggle("hidden", !paused);
		$("pauseButton").textContent = paused ? "Resume" : "Pause";
		if (paused) music.pause();
		else music.play().catch(() => {});
	}

	$("questionChoices").querySelectorAll(".choice").forEach((button) => {
		button.addEventListener("click", () => {
			$("questionChoices")
				.querySelectorAll(".choice")
				.forEach((choice) => choice.classList.remove("selected"));
			button.classList.add("selected");
			state.questions =
				button.dataset.value === "endless"
					? "endless"
					: Number(button.dataset.value);
		});
	});

	$("timerMinutes").addEventListener("input", (event) => {
		const value = Number(event.currentTarget.value);
		if (!Number.isInteger(value) || value < 1 || value > 60) return;
		state.timerLimit = Math.min(60, Math.max(1, value));
	});
	$("noTimerToggle").addEventListener("click", () => {
		state.timerLimit = state.timerLimit > 0 ? 0 : 30;
		$("timerMinutes").disabled = state.timerLimit === 0;
		$("timerMinutes").value = "30";
		$("noTimerToggle").classList.toggle("selected", state.timerLimit === 0);
		$("noTimerToggle").textContent =
			state.timerLimit === 0 ? "Timer Off" : "No Time Limit";
	});
	$("startButton").addEventListener("click", startGame);
	$("exitSetup").addEventListener("click", () => {
		if (party) party.leave();
		else window.location.href = "index.html";
	});
	$("gameMenuButton").addEventListener("click", () => {
		if (party || window.confirm("Leave this quiz and return to setup?")) {
			openSetup();
		}
	});
	$("endGameButton").addEventListener("click", () => {
		if (party) party.end();
		else finishGame("GAME ENDED");
	});
	$("skipButton").addEventListener("click", skipQuestion);
	$("nextQuestionButton").addEventListener("click", advanceQuestion);
	$("pauseButton").addEventListener("click", togglePause);
	$("resumeButton").addEventListener("click", togglePause);
	$("pauseMenuButton").addEventListener("click", openSetup);
	$("resultsMenuButton").addEventListener("click", openSetup);
	$("againButton").addEventListener("click", startGame);
	$("musicToggle").addEventListener("click", () => {
		state.music = !state.music;
		setToggle($("musicToggle"), state.music);
		$("musicButton").textContent = `♫ Music: ${state.music ? "On" : "Off"}`;
		updateMusic();
	});
	$("soundToggle").addEventListener("click", () => {
		state.sound = !state.sound;
		setToggle($("soundToggle"), state.sound);
		$("soundButton").textContent = `🔊 Sound: ${state.sound ? "On" : "Off"}`;
	});
	$("musicButton").addEventListener("click", () => {
		state.music = !state.music;
		setToggle($("musicToggle"), state.music);
		$("musicButton").textContent = `♫ Music: ${state.music ? "On" : "Off"}`;
		updateMusic();
	});
	$("soundButton").addEventListener("click", () => {
		state.sound = !state.sound;
		setToggle($("soundToggle"), state.sound);
		$("soundButton").textContent = `🔊 Sound: ${state.sound ? "On" : "Off"}`;
	});
	document.addEventListener("input", (event) => {
		if (event.target.id === "finalNumbersAnswer") {
			party?.updateActivity("answering");
		}
	});

	party = window.QuizHubProceduralParty.attach({
		kind: "finalNumbers",
		createQuestion,
		renderQuestion,
		setQuestionNumber: (questionNumber) => {
			state.current = questionNumber + 1;
			updateStats();
		},
		applySettings,
		beginGame,
		setAnswerLocked: () => {
			state.accepting = false;
			clearInterval(state.timerId);
		},
		onReveal: (reveal, playerId) => {
			state.accepting = false;
			clearInterval(state.timerId);
			const ownAnswer = reveal.answers.find(
				(entry) => entry.playerId === playerId,
			);
			if (ownAnswer && !party.isHostDisplay) {
				state.correct += ownAnswer.correct ? 1 : 0;
				state.incorrect += ownAnswer.correct ? 0 : 1;
				state.score = ownAnswer.score;
				updateStats();
			}
			setNextButtonVisible(party.canAdvance);
		},
		onAnswerLocked: () =>
			showFeedback("Answer locked in. Waiting for everyone else.", true),
		onError: (message) => showFeedback(message, false),
		finishGame: () => finishGame(),
	});

	if (party) {
		$("endGameButton").textContent = "End Party Quiz";
		if (!party.canAdvance) $("endGameButton").classList.add("hidden");
		$("pauseButton").classList.add("hidden");
		$("skipButton").classList.add("hidden");
	}
})();
