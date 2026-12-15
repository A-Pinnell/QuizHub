(function () {
	"use strict";

	const data = window.QuizHubMindgraphData;
	if (!data) {
		document.body.textContent =
			"The Mindgraph course data could not be loaded.";
		return;
	}

	function sendCompetitionAction(type, payload = {}) {
		return partyConnection?.send({
			type,
			code: partyRoomCode,
			...payload,
		});
	}

	function shuffledAnswerOrder(length) {
		const order = Array.from({ length }, (_, index) => index);
		for (let index = order.length - 1; index > 0; index--) {
			const swapIndex = Math.floor(Math.random() * (index + 1));
			[order[index], order[swapIndex]] = [order[swapIndex], order[index]];
		}
		return order;
	}

	function stopGraphMusic() {
		graphMusic.pause();
		graphMusic.currentTime = 0;
	}

	function stopMindgraphQuizMusic() {
		mindgraphQuizMusic.pause();
		mindgraphQuizMusic.currentTime = 0;
	}

	function musicIsMuted() {
		return (
			window.quizHubPreferences?.musicMuted ??
			localStorage.getItem("quizHubMusicMuted") === "true"
		);
	}

	function soundEffectsAreMuted() {
		return (
			window.quizHubPreferences?.soundMuted ??
			localStorage.getItem("quizHubMuted") === "true"
		);
	}

	function partyMusicSuppressed() {
		return partyMode && !partyHost;
	}

	function stopPartyLobbyMusic() {
		stopTitleMusic();
		stopGraphMusic();
		stopMindgraphQuizMusic();
	}

	function updateMindgraphMusicToggle() {
		const muted = musicIsMuted();
		elements.musicToggle.textContent = muted ? "♫̸" : "♫";
		elements.musicToggle.setAttribute(
			"aria-label",
			muted ? "Unmute music" : "Mute music",
		);
		elements.musicToggle.setAttribute("aria-pressed", String(muted));
	}

	function updateMindgraphSoundToggle() {
		const muted = soundEffectsAreMuted();
		elements.soundToggle.textContent = muted ? "SFX ×" : "SFX";
		elements.soundToggle.setAttribute(
			"aria-label",
			muted ? "Unmute sound effects" : "Mute sound effects",
		);
		elements.soundToggle.title = muted
			? "Unmute sound effects"
			: "Mute sound effects";
		elements.soundToggle.setAttribute("aria-pressed", String(muted));
		elements.soundToggle.classList.toggle("muted", muted);
	}

	function updateMindgraphAudioControls() {
		elements.musicPickerButton.hidden = !(
			partyQuizActive ||
			!elements.practiceView.hidden ||
			!elements.finalView.hidden ||
			!elements.guestPartyQuestion.hidden
		);
	}

	function startGraphMusic() {
		stopMindgraphQuizMusic();
		if (musicIsMuted() || partyMusicSuppressed()) return;
		graphMusic.play().catch((error) => {
			console.warn("Could not play the Mindgraph graph music:", error);
		});
	}

	function startMindgraphQuizMusic() {
		stopTitleMusic();
		stopGraphMusic();
		if (musicIsMuted() || partyMusicSuppressed()) return;
		const preferences = window.quizHubPreferences;
		const selection =
			preferences?.quizMusic && preferences.quizMusic !== "default"
				? preferences.quizMusic
				: "rotation";
		if (mindgraphQuizMusicSelection !== selection || !mindgraphQuizMusic.src) {
			mindgraphQuizMusicSelection = selection;
			mindgraphQuizMusic.src = preferences
				? preferences.resolveQuizMusic("./music/QuizMusic.wav", selection)
				: new URL("./music/QuizMusic.wav", location.href).toString();
			mindgraphQuizMusic.loop =
				!preferences?.isQuizMusicRotationValue(selection);
			mindgraphQuizMusic.load();
		}
		mindgraphQuizMusic.play().catch((error) => {
			console.warn("Could not play Mindgraph quiz music:", error);
		});
	}

	function startMindgraphFinalMusic(restart = false) {
		stopTitleMusic();
		stopGraphMusic();
		if (
			restart ||
			mindgraphQuizMusicSelection !== "mindgraphFinal" ||
			!mindgraphFinalMusicSources.includes(mindgraphQuizMusic.src)
		) {
			mindgraphQuizMusicSelection = "mindgraphFinal";
			mindgraphFinalMusicIndex = 0;
			mindgraphQuizMusic.src =
				mindgraphFinalMusicSources[mindgraphFinalMusicIndex];
			mindgraphQuizMusic.loop = false;
			mindgraphQuizMusic.load();
		}
		if (musicIsMuted() || partyMusicSuppressed()) {
			mindgraphQuizMusic.pause();
			return;
		}
		mindgraphQuizMusic.play().catch((error) => {
			console.warn("Could not play Mindgraph final practice music:", error);
		});
	}

	function startMindgraphGameOverMusic(restart = false) {
		stopTitleMusic();
		stopGraphMusic();
		if (
			restart ||
			mindgraphQuizMusicSelection !== "mindgraphGameOver" ||
			mindgraphQuizMusic.src !== mindgraphGameOverMusicSource
		) {
			mindgraphQuizMusicSelection = "mindgraphGameOver";
			mindgraphGameOverFinished = false;
			mindgraphQuizMusic.src = mindgraphGameOverMusicSource;
			mindgraphQuizMusic.loop = false;
			mindgraphQuizMusic.load();
		}
		if (musicIsMuted() || partyMusicSuppressed() || mindgraphGameOverFinished) {
			mindgraphQuizMusic.pause();
			return;
		}
		mindgraphQuizMusic.play().catch((error) => {
			console.warn("Could not play Mindgraph completion music:", error);
		});
	}

	function applyMindgraphQuizMusicSelection(
		shouldPlay,
		reshuffle,
		selection,
		useAlternateTrack9 = false,
	) {
		const preferences = window.quizHubPreferences;
		const effectiveSelection =
			selection && selection !== "default" ? selection : "rotation";
		mindgraphQuizMusicSelection = effectiveSelection;
		mindgraphQuizMusic.src =
			reshuffle && preferences
				? preferences.getNextQuizMusic(
						mindgraphQuizMusic.currentSrc || mindgraphQuizMusic.src,
						"./music/QuizMusic.wav",
						effectiveSelection,
					)
				: preferences
					? preferences.resolveQuizMusic(
							"./music/QuizMusic.wav",
							effectiveSelection,
							useAlternateTrack9,
						)
					: new URL("./music/QuizMusic.wav", location.href).toString();
		mindgraphQuizMusic.loop =
			!preferences?.isQuizMusicRotationValue(effectiveSelection);
		mindgraphQuizMusic.load();
		if (!shouldPlay || musicIsMuted() || partyMusicSuppressed()) return;
		mindgraphQuizMusic.play().catch((error) => {
			console.warn("Could not play the selected Mindgraph quiz music:", error);
		});
	}

	async function submitMindgraphAllIn() {
		if (
			!partyQuizActive ||
			!partyQuestion ||
			partyQuestionAnswered ||
			partyQuestionRevealed ||
			partyAllInLocked ||
			partyAllInPending
		)
			return;
		const player = partyRoomSnapshot?.players?.find(
			(entry) => entry.id === partyPlayerId,
		);
		const score = Number(player?.score) || 0;
		if (score <= 0) {
			showToast("You need points to go All In.");
			updateCompetitionPanel(partyRoomSnapshot);
			return;
		}
		partyAllInPending = true;
		updateCompetitionPanel(partyRoomSnapshot);
		try {
			await sendCompetitionAction("all-in-decision", {
				questionNumber: partyQuestionNumber,
				allIn: true,
			});
		} catch (error) {
			partyAllInPending = false;
			updateCompetitionPanel(partyRoomSnapshot);
			showToast(error.message);
		}
	}

	function bindCompetitionControls() {
		elements.controllerSelect.addEventListener("change", () => {
			sendCompetitionAction("host-display-options", {
				enabled: true,
				playerId: elements.controllerSelect.value,
			}).catch((error) => showToast(error.message));
		});
		[elements.hostAllInButton, elements.guestAllInButton].forEach((button) => {
			button.addEventListener("click", () => {
				submitMindgraphAllIn();
			});
		});
		[elements.hostPowerupButton, elements.guestPowerupButton].forEach(
			(button) => {
				button.addEventListener("click", () => {
					elements.powerupStatus.textContent = "";
					elements.powerupsDialog.showModal();
				});
			},
		);
		elements.powerupsDialog
			.querySelectorAll("[data-mindgraph-powerup]")
			.forEach((button) => {
				button.addEventListener("click", () => {
					if (button.disabled) return;
					elements.powerupStatus.textContent = "";
					const powerup = button.dataset.mindgraphPowerup;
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
						elements.powerupsDialog.close();
						openMindgraphPowerupTargetPicker(powerup);
						return;
					}
					elements.powerupsDialog.close();
					useMindgraphPowerup(powerup);
				});
			});
		elements.powerupTargetConfirm.addEventListener("click", () => {
			confirmMindgraphPowerupTarget();
		});
		elements.powerupTargetChoices.addEventListener(
			"change",
			updateMindgraphThiefLimit,
		);
		elements.thiefPoints.addEventListener("input", updateMindgraphThiefLimit);
		elements.captchaVerify.addEventListener("click", submitMindgraphCaptcha);
		elements.captchaDialog.addEventListener("cancel", (event) => {
			event.preventDefault();
		});
		elements.guestReturnGraphButton.addEventListener("click", () => {
			openMindgraphDialog(elements.leaveQuizDialog);
		});
		document
			.getElementById("cancelLeaveQuizButton")
			.addEventListener("click", () => {
				elements.leaveQuizDialog.close();
			});
		document
			.getElementById("confirmLeaveQuizButton")
			.addEventListener("click", () => {
				elements.leaveQuizDialog.close();
				sendCompetitionAction("mindgraph-return-to-graph", {
					questionNumber: partyQuestionNumber,
					topicComplete: false,
				}).catch((error) => showToast(error.message));
			});
	}

	function startTitleMusic() {
		if (titleMusicStarted || musicIsMuted() || partyMusicSuppressed()) return;
		titleMusicStarted = true;
		titleMusic.play().catch((error) => {
			titleMusicStarted = false;
			console.warn("Could not play the Mindgraph title music:", error);
		});
	}

	function stopTitleMusic() {
		titleMusic.pause();
		titleMusic.currentTime = 0;
		titleMusicStarted = false;
	}

	function returnToQuizHub(event) {
		event.preventDefault();
		if (mindgraphReturnInProgress) return;
		mindgraphReturnInProgress = true;
		const destination = new URL(event.currentTarget.href);
		destination.searchParams.set("fromMindgraph", "1");
		createMindgraphReturnTransition();
		stopTitleMusic();
		stopGraphMusic();
		stopMindgraphQuizMusic();
		window.setTimeout(() => {
			window.location.href = destination.href;
		}, 280);
	}

	function returnToMindgraphTitle(event) {
		event.preventDefault();
		if (mindgraphReturnInProgress) return;
		mindgraphReturnInProgress = true;
		const transition = createMindgraphReturnTransition();
		stopTitleMusic();
		stopGraphMusic();
		stopMindgraphQuizMusic();
		window.setTimeout(() => {
			partyConnection?.close();
			partyConnection = null;
			partyConnectionInitialized = false;
			partyMode = false;
			partyHost = false;
			partyController = false;
			partySessionStarted = false;
			partyUsesCurrentJourney = false;
			partyQuizActive = false;
			partyQuestionNumber = -1;
			partyQuestionAnswered = false;
			partyQuestionSkipped = false;
			partyQuestionRevealed = false;
			partyAllInLocked = false;
			partyAllInPending = false;
			partyPendingQuestionIndex = null;
			partyRoomSnapshot = null;
			shownSuggestionIds.clear();
			window.clearTimeout(partyAdvanceTimer);
			partyAdvanceTimer = null;
			partyRoomCode = "";
			partyPlayerId = "";
			partyQuestion = null;
			elements.journeyScreen.hidden = true;
			elements.guestSessionView.hidden = true;
			elements.entryScreen.hidden = false;
			elements.singleplayerActions.hidden = false;
			elements.multiplayerChoice.hidden = false;
			elements.multiplayerJoinForm.hidden = true;
			elements.multiplayerSession.hidden = true;
			elements.partyPill.hidden = true;
			elements.saveButton.hidden = true;
			elements.completionView.hidden = true;
			elements.completionView.classList.remove("visible");
			document.body.classList.remove("mindgraph-complete");
			elements.scoreboard.hidden = true;
			elements.competitionPanel.hidden = true;
			document.body.classList.remove(
				"mindgraph-controller",
				"mindgraph-player-quiz",
				"mindgraph-spectator",
			);
			updateMindgraphBack();
			animateMindgraphView(elements.entryScreen);
			startTitleMusic();
			transition.classList.add("revealing");
			window.setTimeout(() => {
				transition.remove();
				mindgraphReturnInProgress = false;
			}, 520);
		}, 280);
	}

	function createMindgraphReturnTransition() {
		const transition = document.createElement("div");
		transition.className = "mindgraph-return-transition";
		transition.setAttribute("aria-hidden", "true");
		transition.innerHTML =
			'<span class="transition-node transition-node-a"></span><span class="transition-node transition-node-b"></span><span class="transition-node transition-node-c"></span>';
		document.body.appendChild(transition);
		return transition;
	}

	function handleMindgraphBack(event) {
		if (!elements.journeyScreen.hidden && !elements.graphView.hidden) {
			returnToMindgraphTitle(event);
			return;
		}
		returnToQuizHub(event);
	}

	const storageKey = "quizHubMindgraphJourneys";
	const params = new URLSearchParams(location.search);
	let partyMode = params.get("partyMode") === "true";
	let partyHost = params.get("partyHost") === "true";
	let partyRoomCode = params.get("partyRoom") || "";
	let partyPlayerId = params.get("partyPlayer") || "";
	const maxPartyPlayers = 10;

	const elements = {
		entryScreen: document.getElementById("entryScreen"),
		journeyScreen: document.getElementById("journeyScreen"),
		mindgraphBack: document.getElementById("mindgraphBack"),
		mindgraphBackLabel: document.querySelector(
			"#mindgraphBack span:last-child",
		),
		saveButton: document.getElementById("saveButton"),
		partyPill: document.getElementById("partyPill"),
		musicToggle: document.getElementById("mindgraphMusicToggle"),
		soundToggle: document.getElementById("mindgraphSoundToggle"),
		musicPickerButton: document.getElementById("mindgraphMusicPickerButton"),
		singleplayerActions: document.getElementById("singleplayerActions"),
		multiplayerChoice: document.getElementById("multiplayerChoice"),
		multiplayerJoinForm: document.getElementById("multiplayerJoinForm"),
		multiplayerCodeInput: document.getElementById("multiplayerCodeInput"),
		multiplayerNameInput: document.getElementById("multiplayerNameInput"),
		multiplayerSession: document.getElementById("multiplayerSession"),
		multiplayerRoomCode: document.getElementById("multiplayerRoomCode"),
		multiplayerPlayerList: document.getElementById("multiplayerPlayerList"),
		multiplayerStatus: document.getElementById("multiplayerStatus"),
		startMindgraphSession: document.getElementById("startMindgraphSession"),
		invitePlayersButton: document.getElementById("invitePlayersButton"),
		multiplayerHome: document.getElementById("mindgraphMultiplayerHome"),
		multiplayerSection: document.getElementById("mindgraphMultiplayer"),
		graphPartyDialog: document.getElementById("graphPartyDialog"),
		graphPartyDialogTitle: document.getElementById("graphPartyDialogTitle"),
		graphPartyDialogContent: document.getElementById("graphPartyDialogContent"),
		closeGraphPartyDialogButton: document.getElementById(
			"closeGraphPartyDialog",
		),
		goldStars: document.getElementById("mindgraphGoldStars"),
		goldStarCount: document.getElementById("mindgraphGoldStarCount"),
		controllerPicker: document.getElementById("controllerPicker"),
		controllerSelect: document.getElementById("mindgraphControllerSelect"),
		guestSessionView: document.getElementById("guestSessionView"),
		guestSuggestionPanel: document.getElementById("guestSuggestionPanel"),
		guestSuggestionForm: document.getElementById("guestSuggestionForm"),
		guestSuggestionInput: document.getElementById("guestSuggestionInput"),
		guestSessionStatus: document.getElementById("guestSessionStatus"),
		partySuggestions: document.getElementById("partySuggestions"),
		suggestionList: document.getElementById("suggestionList"),
		scoreboard: document.getElementById("mindgraphScoreboard"),
		scoreList: document.getElementById("mindgraphScoreList"),
		competitionPanel: document.getElementById("mindgraphCompetition"),
		hostPartyCharge: document.getElementById("hostPartyCharge"),
		hostPartyScore: document.getElementById("hostPartyScore"),
		hostAllInButton: document.getElementById("hostAllInButton"),
		hostPowerupButton: document.getElementById("hostPowerupButton"),
		guestPartyQuestion: document.getElementById("guestPartyQuestion"),
		guestReturnGraphButton: document.getElementById("guestReturnGraphButton"),
		guestPartyQuestionNumber: document.getElementById(
			"guestPartyQuestionNumber",
		),
		guestPartyQuestionPrompt: document.getElementById(
			"guestPartyQuestionPrompt",
		),
		guestPartyAnswers: document.getElementById("guestPartyAnswers"),
		guestWrittenActivity: document.getElementById("guestWrittenActivity"),
		guestWrittenDraftList: document.getElementById("guestWrittenDraftList"),
		guestWrittenHintBox: document.getElementById("guestWrittenHintBox"),
		guestWrittenHintText: document.getElementById("guestWrittenHintText"),
		guestWrittenHintButton: document.getElementById("guestWrittenHintButton"),
		guestPartyScore: document.getElementById("guestPartyScore"),
		guestPartyCharge: document.getElementById("guestPartyCharge"),
		guestAllInButton: document.getElementById("guestAllInButton"),
		guestPowerupButton: document.getElementById("guestPowerupButton"),
		guestSkipButton: document.getElementById("guestSkipButton"),
		guestAdvanceButton: document.getElementById("guestAdvanceButton"),
		guestPartyStatus: document.getElementById("guestPartyStatus"),
		mindgraphBountyPanel: document.getElementById("mindgraphBountyPanel"),
		powerupsDialog: document.getElementById("mindgraphPowerupsDialog"),
		powerupStatus: document.getElementById("mindgraphPowerupStatus"),
		powerupTargetDialog: document.getElementById(
			"mindgraphPowerupTargetDialog",
		),
		powerupTargetTitle: document.getElementById("mindgraphPowerupTargetTitle"),
		powerupTargetChoices: document.getElementById(
			"mindgraphPowerupTargetChoices",
		),
		powerupTargetConfirm: document.getElementById(
			"mindgraphPowerupTargetConfirm",
		),
		powerupTargetStatus: document.getElementById(
			"mindgraphPowerupTargetStatus",
		),
		thiefAmount: document.getElementById("mindgraphThiefAmount"),
		thiefPoints: document.getElementById("mindgraphThiefPoints"),
		thiefLimit: document.getElementById("mindgraphThiefLimit"),
		thiefCost: document.getElementById("mindgraphThiefCost"),
		bountyOptions: document.getElementById("mindgraphBountyOptions"),
		captchaDialog: document.getElementById("mindgraphCaptchaDialog"),
		captchaTitle: document.getElementById("mindgraphCaptchaTitle"),
		captchaPrompt: document.getElementById("mindgraphCaptchaPrompt"),
		captchaTimer: document.getElementById("mindgraphCaptchaTimer"),
		captchaGrid: document.getElementById("mindgraphCaptchaGrid"),
		captchaStatus: document.getElementById("mindgraphCaptchaStatus"),
		captchaVerify: document.getElementById("mindgraphCaptchaVerify"),
		leaveQuizDialog: document.getElementById("leaveQuizDialog"),
		journeyCode: document.getElementById("journeyCode"),
		progressLabel: document.getElementById("progressLabel"),
		progressBar: document.getElementById("progressBar"),
		progressTrack: document.querySelector(".progress-track"),
		graphView: document.getElementById("graphView"),
		mindgraphCanvas: document.getElementById("mindgraphCanvas"),
		graphStage: document.getElementById("graphStage"),
		graphConnections: document.getElementById("graphConnections"),
		dayNodes: document.getElementById("dayNodes"),
		topicNodes: document.getElementById("topicNodes"),
		zoomLabel: document.getElementById("zoomLabel"),
		graphCore: document.getElementById("graphCore"),
		finalGraphCard: document.getElementById("finalGraphCard"),
		practiceView: document.getElementById("practiceView"),
		finalQuestionCard: document.getElementById("finalQuestionCard"),
		questionCard: document.getElementById("questionCard"),
		practiceEyebrow: document.getElementById("practiceEyebrow"),
		practiceTitle: document.getElementById("practiceTitle"),
		practiceCounter: document.getElementById("practiceCounter"),
		practiceProgressBar: document.getElementById("practiceProgressBar"),
		questionType: document.getElementById("questionType"),
		questionPrompt: document.getElementById("questionPrompt"),
		answerGrid: document.getElementById("answerGrid"),
		writtenWrap: document.getElementById("writtenWrap"),
		writtenAnswer: document.getElementById("writtenAnswer"),
		partyWrittenActivity: document.getElementById("partyWrittenActivity"),
		partyWrittenDraftList: document.getElementById("partyWrittenDraftList"),
		semanticStatus: document.getElementById("semanticStatus"),
		hintBox: document.getElementById("hintBox"),
		hintText: document.getElementById("hintText"),
		feedbackBox: document.getElementById("feedbackBox"),
		feedbackTitle: document.getElementById("feedbackTitle"),
		feedbackText: document.getElementById("feedbackText"),
		hintButton: document.getElementById("hintButton"),
		submitAnswerButton: document.getElementById("submitAnswerButton"),
		skipQuestionButton: document.getElementById("skipQuestionButton"),
		nextQuestionButton: document.getElementById("nextQuestionButton"),
		advancedUnlock: document.getElementById("advancedUnlock"),
		finalView: document.getElementById("finalView"),
		finalCounter: document.getElementById("finalCounter"),
		finalProgressBar: document.getElementById("finalProgressBar"),
		finalQuestionType: document.getElementById("finalQuestionType"),
		finalQuestionPrompt: document.getElementById("finalQuestionPrompt"),
		finalAnswerArea: document.getElementById("finalAnswerArea"),
		finalFeedback: document.getElementById("finalFeedback"),
		finalFeedbackTitle: document.getElementById("finalFeedbackTitle"),
		finalFeedbackText: document.getElementById("finalFeedbackText"),
		finalSubmitButton: document.getElementById("finalSubmitButton"),
		skipFinalQuestionButton: document.getElementById("skipFinalQuestionButton"),
		finalNextButton: document.getElementById("finalNextButton"),
		finalResults: document.getElementById("finalResults"),
		finalScore: document.getElementById("finalScore"),
		finalResultTitle: document.getElementById("finalResultTitle"),
		finalResultText: document.getElementById("finalResultText"),
		completionView: document.getElementById("finalCompletion"),
		completionScore: document.getElementById("finalCompletionScore"),
		retryCompletedFinalButton: document.getElementById(
			"retryCompletedFinalButton",
		),
		returnToMindgraphTitleButton: document.getElementById(
			"returnToMindgraphTitleButton",
		),
		resumeDialog: document.getElementById("resumeDialog"),
		resumeForm: document.getElementById("resumeForm"),
		resumeError: document.getElementById("resumeError"),
		resumeCodeInput: document.getElementById("resumeCodeInput"),
		saveDialog: document.getElementById("saveDialog"),
		saveDialogCode: document.getElementById("saveDialogCode"),
		topicInsightsDialog: document.getElementById("topicInsightsDialog"),
		topicInsightsTitle: document.getElementById("topicInsightsTitle"),
		topicInsightsSummary: document.getElementById("topicInsightsSummary"),
		topicInsightsBestHeading: document.getElementById(
			"topicInsightsBestHeading",
		),
		topicInsightsReviewHeading: document.getElementById(
			"topicInsightsReviewHeading",
		),
		topicInsightsBest: document.getElementById("topicInsightsBest"),
		topicInsightsReview: document.getElementById("topicInsightsReview"),
		toast: document.getElementById("toast"),
		competitionAnnouncement: document.getElementById(
			"mindgraphCompetitionAnnouncement",
		),
	};

	const goldStarsCookie = "quizHubMindgraphGoldStars";

	function readMindgraphGoldStars() {
		const entry = document.cookie
			.split(";")
			.map((cookie) => cookie.trim())
			.find((cookie) => cookie.startsWith(`${goldStarsCookie}=`));
		const count = Number(entry?.slice(goldStarsCookie.length + 1));
		return Number.isSafeInteger(count) && count > 0 ? count : 0;
	}

	function updateMindgraphGoldStars() {
		const count = readMindgraphGoldStars();
		elements.goldStars.hidden = count === 0;
		elements.goldStarCount.textContent = String(count);
		elements.goldStars.setAttribute(
			"aria-label",
			`${count} gold ${count === 1 ? "star" : "stars"} earned`,
		);
	}

	function addMindgraphGoldStar() {
		const count = readMindgraphGoldStars() + 1;
		const secure = location.protocol === "https:" ? "; Secure" : "";
		document.cookie = `${goldStarsCookie}=${count}; Max-Age=315360000; Path=/; SameSite=Lax${secure}`;
		updateMindgraphGoldStars();
	}

	let currentJourney = null;
	let mindgraphReturnInProgress = false;
	let activeDayId = null;
	let activeTopicId = null;
	let practiceMode = "multiple-choice";
	let questionIndex = 0;
	let advancedPartIndex = 0;
	let advancedScore = 0;
	let advancedQuestionScore = 0;
	let advancedAnsweredParts = 0;
	let advancedPartStatus = "";
	let selectedAnswer = null;
	let topicAnswerOrder = [];
	let questionAnswered = false;
	let topicScore = 0;
	let topicQuizOutcomes = [];
	let finalIndex = 0;
	let finalScore = 0;
	let finalAnswers = [];
	let finalAnswerOrder = [];
	let finalPartAnswerOrders = [];
	let finalAnswered = false;
	let partyConnection = null;
	let applyingPartyState = false;
	let toastTimer = null;
	let graphScale = 0.72;
	let graphPanX = 0;
	let graphPanY = 0;
	let dragStart = null;
	let activeDayPosition = null;
	let graphMoveSoundPending = false;
	let graphDragMoved = false;
	let titleMusicStarted = false;
	let appearSoundTimer = null;
	let partyConnectionInitialized = false;
	let partySessionStarted = false;
	let partyUsesCurrentJourney = false;
	let partyQuestion = null;
	let partyQuizActive = false;
	let partyQuestionNumber = -1;
	let partyQuestionAnswered = false;
	let partyQuestionSkipped = false;
	let partyQuestionRevealed = false;
	let partyQuestionSelectedPosition = -1;
	let partyPracticeMode = "multiple-choice";
	let partyAllInLocked = false;
	let partyAllInPending = false;
	let partySplitUsed = false;
	let partyAdvanceTimer = null;
	let partyPendingQuestionIndex = null;
	let partyWrittenDraftTimer = null;
	let partyWrittenDraftPendingText = "";
	let partyWrittenDrafts = new Map();
	let mindgraphPowerupPending = false;
	let mindgraphTargetPowerup = "";
	let mindgraphIceyTimer = null;
	let mindgraphJinxTimer = null;
	let mindgraphCaptchaTimer = null;
	let mindgraphCaptchaChallengeId = null;
	let mindgraphCaptchaPuzzleId = null;
	let mindgraphCaptchaNumber = 0;
	let mindgraphCaptchaTiles = [];
	let mindgraphCaptchaDeadline = null;
	let mindgraphCaptchaSubmitting = false;
	let mindgraphCaptchaRequestPending = false;
	let mindgraphQuizMusicSelection = null;
	let mindgraphFinalMusicIndex = -1;
	let mindgraphGameOverFinished = false;
	let partyRoomSnapshot = null;
	let partyController = false;
	let shownSuggestionIds = new Set();
	let competitionAnnouncementTimer = null;

	function isMindgraphController() {
		return (
			!partyMode ||
			partyController ||
			(partyHost && !partyRoomSnapshot?.hostDisplayPlayerId)
		);
	}

	const titleMusic = new Audio("music/mindgraph/Title.mp3");
	titleMusic.loop = true;
	titleMusic.preload = "auto";
	titleMusic.volume = 0.5;

	const graphMusic = new Audio("music/mindgraph/graph.mp3");
	graphMusic.loop = true;
	graphMusic.preload = "auto";

	const mindgraphFinalMusicSources = [
		new URL("./music/mindgraph/final2.mp3", location.href).toString(),
		new URL("./music/mindgraph/final.mp3", location.href).toString(),
	];
	const mindgraphGameOverMusicSource = new URL(
		"./music/mindgraph/GAMEOVER.mp3",
		location.href,
	).toString();
	const mindgraphQuizMusic = new Audio();
	mindgraphQuizMusic.preload = "auto";
	mindgraphQuizMusic.volume = 0.45;
	mindgraphQuizMusic.addEventListener("ended", () => {
		if (mindgraphQuizMusicSelection === "mindgraphFinal") {
			mindgraphFinalMusicIndex =
				(mindgraphFinalMusicIndex + 1) % mindgraphFinalMusicSources.length;
			mindgraphQuizMusic.src =
				mindgraphFinalMusicSources[mindgraphFinalMusicIndex];
			mindgraphQuizMusic.loop = false;
			mindgraphQuizMusic.load();
			if (musicIsMuted() || partyMusicSuppressed()) return;
			mindgraphQuizMusic.play().catch((error) => {
				console.warn("Could not continue Mindgraph final practice music:", error);
			});
			return;
		}
		if (mindgraphQuizMusicSelection === "mindgraphGameOver") {
			mindgraphGameOverFinished = true;
			return;
		}
		const preferences = window.quizHubPreferences;
		if (
			!preferences?.isQuizMusicRotationValue(mindgraphQuizMusicSelection) ||
			musicIsMuted() ||
			partyMusicSuppressed()
		) {
			return;
		}
		mindgraphQuizMusic.src = preferences.getNextQuizMusic(
			mindgraphQuizMusic.currentSrc,
			"./music/QuizMusic.wav",
			mindgraphQuizMusicSelection,
		);
		mindgraphQuizMusic.load();
		mindgraphQuizMusic.play().catch((error) => {
			console.warn("Could not continue Mindgraph quiz music rotation:", error);
		});
	});

	const mindgraphSounds = {
		start: new Audio("sfx/mindgraph/HS_SE_001.wav"),
		popupOpen: new Audio("sfx/mindgraph/HS_SE_010.wav"),
		popupClose: new Audio("sfx/mindgraph/HS_SE_011.wav"),
		comeback: new Audio("sfx/mindgraph/comeback.wav"),
		graphMove: new Audio("sfx/mindgraph/HS_SE_018.wav"),
		break: new Audio("sfx/mindgraph/break.wav"),
		correct: new Audio("sfx/mindgraph/HS_SE_036.wav"),
		incorrect: new Audio("sfx/mindgraph/HS_SE_037.wav"),
		appear: new Audio("sfx/mindgraph/appear.wav"),
	};
	const answerColorClasses = [
		"answer-red",
		"answer-green",
		"answer-yellow",
		"answer-blue",
	];

	Object.values(mindgraphSounds).forEach((sound) => {
		sound.preload = "auto";
		sound.volume = 0.5;
		sound.load();
	});

	function playMindgraphSound(name) {
		if (soundEffectsAreMuted()) return;
		const sound = mindgraphSounds[name];
		if (!sound) return;
		try {
			sound.pause();
			sound.currentTime = 0;
			const playback = sound.play();
			playback?.catch((error) => {
				console.warn(`Could not play Mindgraph sound ${name}:`, error);
			});
		} catch (error) {
			console.warn(`Could not play Mindgraph sound ${name}:`, error);
		}
	}

	function openMindgraphDialog(dialog) {
		playMindgraphSound("popupOpen");
		dialog.showModal();
	}

	const insightStopWords = new Set(
		(
			"a an and are as at be because been before being between both but by " +
			"can could did do does for from had has have he her here him his " +
			"how i if in into is it its may more most no not of on or our out " +
			"over she should so than that the their them then there these they " +
			"this those through to too under up us was we were what when where " +
			"which who why will with would you your"
		).split(" "),
	);

	function insightTokens(text) {
		return new Set(
			(text.toLowerCase().match(/[a-z][a-z0-9-]{2,}/g) || []).filter(
				(token) => !insightStopWords.has(token),
			),
		);
	}

	function insightConceptIndex(topic, question, questionIndex) {
		const concepts = topic.advanced.questions;
		if (!concepts.length) return 0;
		const queryTokens = insightTokens(
			`${question.q} ${question.a[question.c]}`,
		);
		let bestIndex = -1;
		let bestScore = 0;
		concepts.forEach((concept, index) => {
			const conceptTokens = insightTokens(
				concept.parts.map((part) => `${part.prompt} ${part.answer}`).join(" "),
			);
			let overlap = 0;
			for (const token of queryTokens) {
				if (conceptTokens.has(token)) overlap++;
			}
			const score =
				overlap / Math.sqrt(queryTokens.size * conceptTokens.size || 1);
			if (score > bestScore) {
				bestIndex = index;
				bestScore = score;
			}
		});
		return bestIndex >= 0
			? bestIndex
			: Math.floor((questionIndex * concepts.length) / topic.questions.length);
	}

	function insightConceptLabel(topic, conceptIndex) {
		const prompt =
			topic.advanced.questions[conceptIndex]?.parts[0]?.prompt || topic.title;
		const sentence = prompt.replace(/\s+/g, " ").trim().split(/[.!?]/, 1)[0];
		if (sentence.length <= 96) return sentence;
		const shortened = sentence.slice(0, 93);
		const wordBoundary = shortened.lastIndexOf(" ");
		return `${shortened.slice(0, wordBoundary > 60 ? wordBoundary : 93).trimEnd()}…`;
	}

	function recordTopicQuizOutcome(
		topic,
		conceptIndex,
		score,
		maxScore,
		attempts = 1,
	) {
		if (maxScore <= 0) return;
		const existing = topicQuizOutcomes.find(
			(outcome) => outcome.conceptIndex === conceptIndex,
		);
		if (existing) {
			existing.score += score;
			existing.maxScore += maxScore;
			existing.attempts += attempts;
			return;
		}
		topicQuizOutcomes.push({
			conceptIndex,
			label: insightConceptLabel(topic, conceptIndex),
			score,
			maxScore,
			attempts,
		});
	}

	function showTopicQuizInsights(topic, isParty = false) {
		if (!topic || topicQuizOutcomes.length === 0) return;
		const concepts = topicQuizOutcomes
			.filter((outcome) => outcome.maxScore > 0)
			.map((outcome) => ({
				...outcome,
				rate: outcome.score / outcome.maxScore,
			}));
		if (concepts.length === 0) return;
		const best = [...concepts]
			.sort((left, right) => right.rate - left.rate)
			.slice(0, 3);
		const needsPractice = [...concepts]
			.filter((outcome) => outcome.score < outcome.maxScore)
			.sort((left, right) => left.rate - right.rate)
			.slice(0, 3);
		const totalAttempts = concepts.reduce(
			(total, outcome) => total + outcome.attempts,
			0,
		);
		elements.topicInsightsTitle.textContent = `${topic.title} · ${
			isParty ? "party results" : "your results"
		}`;
		elements.topicInsightsSummary.textContent = isParty
			? `Based on ${totalAttempts} player answers across this topic.`
			: `Based on ${totalAttempts} responses across this topic.`;
		elements.topicInsightsBestHeading.textContent = isParty
			? "Party strengths"
			: "Best understood";
		elements.topicInsightsReviewHeading.textContent = isParty
			? "Party review areas"
			: "Needs practice";
		const renderList = (list, outcomes, emptyMessage) => {
			list.replaceChildren();
			if (outcomes.length === 0) {
				const item = document.createElement("li");
				item.className = "insight-empty";
				item.textContent = emptyMessage;
				list.append(item);
				return;
			}
			for (const outcome of outcomes) {
				const item = document.createElement("li");
				const label = document.createElement("span");
				label.textContent = outcome.label;
				const result = document.createElement("strong");
				result.textContent = `${Math.round(outcome.rate * 100)}% · ${outcome.score}/${outcome.maxScore}`;
				item.append(label, result);
				list.append(item);
			}
		};
		renderList(
			elements.topicInsightsBest,
			best,
			"Complete a few questions to see a strength.",
		);
		renderList(
			elements.topicInsightsReview,
			needsPractice,
			"No missed answers in this run. Keep these concepts fresh.",
		);
		openMindgraphDialog(elements.topicInsightsDialog);
	}

	function toggleMindgraphMusic() {
		const muted = !musicIsMuted();
		if (window.quizHubPreferences) {
			window.quizHubPreferences.setMusicMuted(muted);
		} else {
			localStorage.setItem("quizHubMusicMuted", String(muted));
		}
		updateMindgraphMusicToggle();
		if (muted) {
			titleMusic.pause();
			graphMusic.pause();
			mindgraphQuizMusic.pause();
			return;
		}
		if (!elements.completionView.hidden) {
			startMindgraphGameOverMusic();
		} else if (!elements.finalView.hidden) {
			startMindgraphFinalMusic();
		} else if (partyQuizActive || !elements.practiceView.hidden) {
			startMindgraphQuizMusic();
		} else if (currentJourney || partySessionStarted) {
			startGraphMusic();
		} else {
			startTitleMusic();
		}
	}

	function toggleMindgraphSound() {
		const muted = !soundEffectsAreMuted();
		if (window.quizHubPreferences) {
			window.quizHubPreferences.setSoundMuted(muted);
		} else {
			localStorage.setItem("quizHubMuted", String(muted));
		}
		updateMindgraphSoundToggle();
	}

	function playGraphMoveSound() {
		if (graphMoveSoundPending) return;
		graphMoveSoundPending = true;
		playMindgraphSound("graphMove");
		window.setTimeout(() => {
			graphMoveSoundPending = false;
		}, 180);
	}

	const dayPositions = {
		"day-7": { x: 250, y: 280 },
		"day-8": { x: 320, y: 660 },
		"day-9": { x: 1120, y: 260 },
		"day-10": { x: 1080, y: 650 },
		"day-11": { x: 700, y: 120 },
	};

	function readJourneys() {
		try {
			const value = JSON.parse(localStorage.getItem(storageKey) || "[]");
			return Array.isArray(value) ? value : [];
		} catch (error) {
			console.error("Could not read saved Mindgraph journeys:", error);
			return [];
		}
	}

	function writeJourneys(journeys) {
		localStorage.setItem(storageKey, JSON.stringify(journeys));
	}

	function makeJourneyId() {
		const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
		const bytes = crypto.getRandomValues(new Uint8Array(6));
		return `MG-${[...bytes].map((byte) => alphabet[byte % alphabet.length]).join("")}`;
	}

	function normalizeJourney(journey) {
		const finalProgress =
			journey.finalProgress?.questionCount === data.finalQuestions.length
				? journey.finalProgress
				: {
						completed: false,
						score: 0,
						maxScore: 0,
						questionCount: data.finalQuestions.length,
					};
		return {
			id: journey.id,
			createdAt: journey.createdAt || new Date().toISOString(),
			updatedAt: journey.updatedAt || new Date().toISOString(),
			topicProgress: journey.topicProgress || {},
			finalProgress,
		};
	}

	function saveCurrentJourney() {
		if (!currentJourney) return;
		currentJourney.updatedAt = new Date().toISOString();
		const journeys = readJourneys();
		const index = journeys.findIndex(
			(journey) => journey.id === currentJourney.id,
		);
		if (index >= 0) journeys[index] = currentJourney;
		else journeys.push(currentJourney);
		writeJourneys(journeys.slice(-10));
	}

	function showToast(message) {
		elements.toast.textContent = message;
		elements.toast.classList.add("visible");
		window.clearTimeout(toastTimer);
		toastTimer = window.setTimeout(
			() => elements.toast.classList.remove("visible"),
			3200,
		);
	}

	function showCompetitionAnnouncement(message) {
		elements.competitionAnnouncement.textContent = message;
		elements.competitionAnnouncement.hidden = false;
		elements.competitionAnnouncement.classList.add("visible");
		window.clearTimeout(competitionAnnouncementTimer);
		competitionAnnouncementTimer = window.setTimeout(() => {
			elements.competitionAnnouncement.classList.remove("visible");
			elements.competitionAnnouncement.hidden = true;
		}, 5000);
	}

	const mindgraphPowerupCosts = {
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

	function partyPlayerHasAnswered(playerId) {
		return (
			partyRoomSnapshot?.answersLocked?.includes(playerId) ||
			partyRoomSnapshot?.activity?.some(
				(entry) => entry.playerId === playerId && entry.status === "answered",
			)
		);
	}

	function getMindgraphPowerupTargets(powerup) {
		const players = (partyRoomSnapshot?.players || []).filter(
			(player) =>
				player.id !== partyPlayerId &&
				!player.host &&
				!player.fakePlayer &&
				player.connected !== false,
		);
		if (powerup === "charge-drain") {
			return players.filter((player) => (player.competitionCharge || 0) > 0);
		}
		if (powerup === "thief") {
			return players.filter((player) => (player.score || 0) > 0);
		}
		if (powerup === "switch") {
			return players.filter((player) => partyPlayerHasAnswered(player.id));
		}
		if (powerup === "jinx") {
			return players.filter((player) => !partyPlayerHasAnswered(player.id));
		}
		if (powerup === "bounty") {
			return players.filter((player) => !partyPlayerHasAnswered(player.id));
		}
		return players;
	}

	function renderCompetitionPowerups() {
		const player = partyRoomSnapshot?.players.find(
			(entry) => entry.id === partyPlayerId,
		);
		const charge = player?.competitionCharge || 0;
		const targets = getMindgraphPowerupTargets("icey");
		const writtenResponse = partyQuestion?.partType === "written";
		const scrambleActive =
			(partyRoomSnapshot?.scrambledPlayers?.length || 0) > 0 ||
			(partyRoomSnapshot?.question?.scrambledPlayerIds?.length || 0) > 0;
		const captchaActive =
			partyRoomSnapshot?.captchaPlayerIds?.includes(partyPlayerId) || false;
		elements.powerupsDialog
			.querySelectorAll("[data-mindgraph-powerup]")
			.forEach((button) => {
				const powerup = button.dataset.mindgraphPowerup;
				const alreadyActive =
					(powerup === "shield" && player?.competitionShield) ||
					(powerup === "streak-bonus" && player?.competitionStreakBonus) ||
					(powerup === "streak-keeper" && player?.competitionStreakKeeper) ||
					(powerup === "top-thief" && partyRoomSnapshot?.topThiefPlayerId) ||
					(powerup === "copycat" &&
						partyRoomSnapshot?.copycatPlayerIds?.includes(partyPlayerId)) ||
					(powerup === "scramble" && scrambleActive) ||
					(powerup === "split" && partySplitUsed) ||
					(powerup === "captcha" &&
						(partyRoomSnapshot?.captchaPlayerIds?.length > 0 ||
							captchaActive)) ||
					(powerup === "reveal-players" &&
						partyRoomSnapshot?.revealPlayersActive);
				const noTarget =
					[
						"icey",
						"ghost",
						"charge-drain",
						"thief",
						"switch",
						"jinx",
						"bounty",
					].includes(powerup) &&
					getMindgraphPowerupTargets(powerup).length === 0;
				const writtenUnavailable =
					writtenResponse &&
					["copycat", "scramble", "split", "switch"].includes(powerup);
				button.hidden =
					powerup === "reveal-players" &&
					partyRoomSnapshot?.partyOptions?.showLockedAnswers === true;
				button.disabled =
					mindgraphPowerupPending ||
					!partyQuestion ||
					partyQuestionRevealed ||
					(partyQuestionAnswered && powerup !== "bounty") ||
					partyAllInLocked ||
					charge < (mindgraphPowerupCosts[powerup] || 0) ||
					(powerup === "thief" && charge < 2) ||
					(powerup === "icey" && charge < 5) ||
					(powerup === "reveal-players" &&
						partyRoomSnapshot?.revealPlayersActive) ||
					noTarget ||
					writtenUnavailable ||
					Boolean(alreadyActive);
			});
	}

	function useMindgraphPowerup(
		powerup,
		targetPlayerIds = null,
		amount = null,
		prediction = null,
		stake = null,
	) {
		if (mindgraphPowerupPending || !partyConnection) return;
		mindgraphPowerupPending = true;
		renderCompetitionPowerups();
		sendCompetitionAction("competition-powerup", {
			powerup,
			...(powerup === "icey" ? { targetPlayerIds } : {}),
			...([
				"ghost",
				"charge-drain",
				"thief",
				"switch",
				"jinx",
				"bounty",
			].includes(powerup)
				? {
						targetPlayerId: Array.isArray(targetPlayerIds)
							? targetPlayerIds[0]
							: targetPlayerIds,
					}
				: {}),
			...(powerup === "thief" ? { amount } : {}),
			...(powerup === "bounty" ? { prediction, stake } : {}),
		}).catch((error) => {
			mindgraphPowerupPending = false;
			elements.powerupTargetStatus.textContent = error.message;
			elements.powerupStatus.textContent = error.message;
			renderCompetitionPowerups();
		});
	}

	function openMindgraphPowerupTargetPicker(powerup) {
		const targets = getMindgraphPowerupTargets(powerup);
		if (!targets.length) {
			elements.powerupStatus.textContent =
				"No eligible players are available for that powerup.";
			return;
		}
		mindgraphTargetPowerup = powerup;
		elements.powerupTargetStatus.textContent = "";
		elements.powerupTargetChoices.replaceChildren(
			...targets.map((player) => {
				const label = document.createElement("label");
				const input = document.createElement("input");
				input.type = powerup === "icey" ? "checkbox" : "radio";
				input.name = "mindgraphPowerupTarget";
				input.value = player.id;
				input.dataset.mindgraphPowerupTarget = "";
				if (powerup === "switch") {
					label.append(
						input,
						document.createTextNode(`${player.name} · already answered`),
					);
				} else if (powerup === "thief") {
					label.append(
						input,
						document.createTextNode(
							`${player.name} · ${player.score || 0} points`,
						),
					);
				} else if (powerup === "charge-drain") {
					label.append(
						input,
						document.createTextNode(
							`${player.name} · ${player.competitionCharge || 0} charge`,
						),
					);
				} else {
					label.append(input, document.createTextNode(player.name));
				}
				return label;
			}),
		);
		elements.thiefAmount.hidden = powerup !== "thief";
		elements.bountyOptions.hidden = powerup !== "bounty";
		elements.thiefPoints.value = "1";
		elements.thiefPoints.disabled = true;
		elements.thiefLimit.textContent = "";
		elements.thiefCost.textContent = "";
		elements.powerupTargetTitle.textContent =
			powerup === "icey"
				? "Choose players for Icey"
				: powerup === "ghost"
					? "Choose a player to inspect"
					: powerup === "charge-drain"
						? "Choose a player to drain"
						: powerup === "thief"
							? "Choose a player to steal from"
							: powerup === "switch"
								? "Choose an answered player"
								: powerup === "jinx"
									? "Choose a player to Jinx"
									: "Set a Bounty";
		elements.powerupTargetConfirm.textContent =
			powerup === "bounty" ? "Set bounty" : "Use powerup";
		if (powerup === "bounty") {
			elements.bountyOptions.querySelector(
				'[name="mindgraphBountyStake"][value="10"]',
			).checked = true;
			elements.bountyOptions.querySelector(
				'[name="mindgraphBountyPrediction"][value="correct"]',
			).checked = true;
		}
		elements.powerupTargetConfirm.disabled = false;
		elements.powerupTargetDialog.showModal();
		updateMindgraphThiefLimit();
	}

	function updateMindgraphThiefLimit() {
		if (mindgraphTargetPowerup !== "thief") return;
		const selectedTargetId = elements.powerupTargetChoices.querySelector(
			"[data-mindgraph-powerup-target]:checked",
		)?.value;
		const target = (partyRoomSnapshot?.players || []).find(
			(player) => player.id === selectedTargetId,
		);
		const charge =
			partyRoomSnapshot?.players.find((player) => player.id === partyPlayerId)
				?.competitionCharge || 0;
		const limit = Math.min(target?.score || 0, Math.floor(charge / 2));
		elements.thiefPoints.max = String(limit);
		elements.thiefPoints.disabled = limit === 0;
		if (Number(elements.thiefPoints.value) > limit) {
			elements.thiefPoints.value = String(Math.max(1, limit));
		}
		elements.thiefLimit.textContent = `Maximum ${limit} point${limit === 1 ? "" : "s"} with your available charge.`;
		const amount = Number(elements.thiefPoints.value);
		elements.thiefCost.textContent =
			Number.isSafeInteger(amount) && amount > 0
				? `This will cost ${amount * 2} charge.`
				: "Enter the number of points to steal.";
	}

	function confirmMindgraphPowerupTarget() {
		const selectedTargets = [
			...elements.powerupTargetChoices.querySelectorAll(
				"[data-mindgraph-powerup-target]:checked",
			),
		].map((input) => input.value);
		if (!selectedTargets.length) {
			elements.powerupTargetStatus.textContent = "Choose at least one player.";
			return;
		}
		if (mindgraphTargetPowerup === "icey") {
			const charge =
				partyRoomSnapshot?.players.find((player) => player.id === partyPlayerId)
					?.competitionCharge || 0;
			if (selectedTargets.length * 5 > charge) {
				elements.powerupTargetStatus.textContent = `Icey costs 5 charge per player; select at most ${Math.floor(charge / 5)}.`;
				return;
			}
		}
		let amount = null;
		if (mindgraphTargetPowerup === "thief") {
			amount = Number(elements.thiefPoints.value);
			const target = (partyRoomSnapshot?.players || []).find(
				(player) => player.id === selectedTargets[0],
			);
			const charge =
				partyRoomSnapshot?.players.find((player) => player.id === partyPlayerId)
					?.competitionCharge || 0;
			if (
				selectedTargets.length !== 1 ||
				!Number.isSafeInteger(amount) ||
				amount < 1 ||
				amount > Math.min(target?.score || 0, Math.floor(charge / 2))
			) {
				elements.powerupTargetStatus.textContent =
					"Choose a valid number of points within your available charge.";
				return;
			}
		}
		let prediction = null;
		let stake = null;
		if (mindgraphTargetPowerup === "bounty") {
			prediction =
				elements.bountyOptions.querySelector(
					'[name="mindgraphBountyPrediction"]:checked',
				)?.value || null;
			stake = Number(
				elements.bountyOptions.querySelector(
					'[name="mindgraphBountyStake"]:checked',
				)?.value,
			);
			const charge =
				partyRoomSnapshot?.players.find((player) => player.id === partyPlayerId)
					?.competitionCharge || 0;
			if (
				!["correct", "wrong"].includes(prediction) ||
				![10, 20, 50].includes(stake) ||
				charge < stake
			) {
				elements.powerupTargetStatus.textContent =
					"Choose a valid prediction and a stake you can afford.";
				return;
			}
		}
		elements.powerupTargetDialog.close();
		useMindgraphPowerup(
			mindgraphTargetPowerup,
			mindgraphTargetPowerup === "icey" ? selectedTargets : selectedTargets[0],
			amount,
			prediction,
			stake,
		);
	}

	function renderMindgraphBounties() {
		const bounties = partyRoomSnapshot?.bounties || [];
		elements.mindgraphBountyPanel.hidden =
			partyHost || !partyQuizActive || bounties.length === 0;
		if (elements.mindgraphBountyPanel.hidden) return;
		const players = partyRoomSnapshot?.players || [];
		const ownPlayer = players.find((player) => player.id === partyPlayerId);
		elements.mindgraphBountyPanel.replaceChildren(
			...bounties.map((bounty) => {
				const card = document.createElement("article");
				card.className = "mindgraph-bounty-card";
				const target = players.find(
					(player) => player.id === bounty.targetPlayerId,
				);
				const creator = players.find((player) => player.id === bounty.playerId);
				const ownBet = bounty.bets?.find(
					(bet) => bet.playerId === partyPlayerId,
				);
				const totalBet = (bounty.bets || []).reduce(
					(total, bet) => total + (Number(bet.amount) || 0),
					0,
				);
				const summary = document.createElement("strong");
				summary.textContent = `${target?.name || "A player"} predicted ${bounty.prediction}.`;
				const detail = document.createElement("small");
				detail.textContent =
					`${creator?.name || "A player"} started with ${bounty.stake} charge · ` +
					`Total bet: ${totalBet} charge`;
				card.append(summary, detail);
				if (ownBet) {
					const locked = document.createElement("small");
					locked.textContent = `Your bet is locked: ${ownBet.amount} charge on ${ownBet.prediction}.`;
					card.appendChild(locked);
				} else if (bounty.playerId !== partyPlayerId && !partyHost) {
					const actions = document.createElement("div");
					actions.className = "mindgraph-bounty-actions";
					for (const amount of [10, 20, 50]) {
						const button = document.createElement("button");
						button.type = "button";
						button.textContent = `Bet ${amount}`;
						button.disabled = (ownPlayer?.competitionCharge || 0) < amount;
						button.addEventListener("click", () => {
							button.disabled = true;
							sendCompetitionAction("bounty-bet", {
								bountyId: bounty.id,
								prediction: bounty.prediction,
								amount,
							}).catch((error) => {
								button.disabled = false;
								elements.guestPartyStatus.textContent = `Could not place bounty bet: ${error.message}`;
							});
						});
						actions.appendChild(button);
					}
					card.appendChild(actions);
				}
				return card;
			}),
		);
	}

	function stopMindgraphCaptcha() {
		if (mindgraphCaptchaTimer !== null) {
			window.clearInterval(mindgraphCaptchaTimer);
			mindgraphCaptchaTimer = null;
		}
		if (elements.captchaDialog.open) elements.captchaDialog.close();
		elements.captchaDialog.hidden = true;
		elements.captchaGrid.replaceChildren();
		elements.captchaVerify.disabled = false;
		mindgraphCaptchaChallengeId = null;
		mindgraphCaptchaPuzzleId = null;
		mindgraphCaptchaNumber = 0;
		mindgraphCaptchaTiles = [];
		mindgraphCaptchaDeadline = null;
		mindgraphCaptchaSubmitting = false;
		mindgraphCaptchaRequestPending = false;
	}

	function updateMindgraphCaptchaTimer() {
		if (mindgraphCaptchaDeadline === null) {
			elements.captchaTimer.hidden = true;
			return;
		}
		const seconds = Math.max(
			0,
			Math.ceil((mindgraphCaptchaDeadline - Date.now()) / 1000),
		);
		elements.captchaTimer.hidden = false;
		elements.captchaTimer.textContent = `Time left: ${seconds}s`;
	}

	function startMindgraphCaptcha(message) {
		if (
			typeof message.challengeId !== "string" ||
			typeof message.puzzleId !== "string" ||
			!Number.isInteger(message.captchaNumber) ||
			message.captchaNumber < 1 ||
			message.captchaNumber > 3 ||
			!Array.isArray(message.tiles) ||
			![9, 16].includes(message.tiles.length) ||
			!message.tiles.every((tile) => typeof tile === "string")
		) {
			showToast("The Captcha puzzle data was invalid.");
			return;
		}
		mindgraphCaptchaRequestPending = false;
		mindgraphCaptchaDeadline =
			typeof message.deadline === "number" && Number.isFinite(message.deadline)
				? message.deadline
				: null;
		if (
			mindgraphCaptchaChallengeId === message.challengeId &&
			mindgraphCaptchaPuzzleId === message.puzzleId
		) {
			updateMindgraphCaptchaTimer();
			return;
		}
		stopMindgraphCaptcha();
		mindgraphCaptchaChallengeId = message.challengeId;
		mindgraphCaptchaPuzzleId = message.puzzleId;
		mindgraphCaptchaNumber = message.captchaNumber;
		mindgraphCaptchaTiles = message.tiles.slice();
		mindgraphCaptchaDeadline =
			typeof message.deadline === "number" && Number.isFinite(message.deadline)
				? message.deadline
				: null;
		elements.captchaTitle.textContent =
			mindgraphCaptchaNumber === 3
				? "Final Captcha - 3 of 3"
				: `Captcha ${mindgraphCaptchaNumber} of 3`;
		elements.captchaPrompt.textContent =
			mindgraphCaptchaNumber === 3
				? `Final puzzle: identify every ${message.targetSymbol} in the 4x4 grid. Similar shapes are included.`
				: `Select every tile showing ${message.targetSymbol}.`;
		elements.captchaStatus.textContent = Number.isFinite(message.pointsLost)
			? `Incorrect. ${message.pointsLost} points lost. Try the new puzzle.`
			: `${message.completedCount || 0} of 3 Captchas completed.`;
		elements.captchaGrid.style.setProperty(
			"--captcha-grid-columns",
			String(Math.sqrt(mindgraphCaptchaTiles.length)),
		);
		elements.captchaGrid.replaceChildren(
			...mindgraphCaptchaTiles.map((symbol, index) => {
				const button = document.createElement("button");
				button.type = "button";
				button.textContent = symbol;
				button.dataset.index = String(index);
				button.setAttribute("aria-label", `Tile ${index + 1}: ${symbol}`);
				button.setAttribute("aria-pressed", "false");
				button.addEventListener("click", () => {
					if (mindgraphCaptchaSubmitting) return;
					button.setAttribute(
						"aria-pressed",
						button.getAttribute("aria-pressed") !== "true" ? "true" : "false",
					);
				});
				return button;
			}),
		);
		elements.captchaVerify.disabled = false;
		elements.captchaDialog.hidden = false;
		if (!elements.captchaDialog.open) elements.captchaDialog.showModal();
		updateMindgraphCaptchaTimer();
		if (mindgraphCaptchaTimer === null) {
			mindgraphCaptchaTimer = window.setInterval(
				updateMindgraphCaptchaTimer,
				250,
			);
		}
	}

	function syncMindgraphCaptcha(room) {
		if (!room?.captchaPlayerIds?.includes(partyPlayerId)) {
			mindgraphCaptchaRequestPending = false;
			if (mindgraphCaptchaChallengeId || !elements.captchaDialog.hidden) {
				stopMindgraphCaptcha();
			}
			return;
		}
		if (
			mindgraphCaptchaChallengeId ||
			mindgraphCaptchaRequestPending ||
			!partyConnection
		) {
			return;
		}
		mindgraphCaptchaRequestPending = true;
		partyConnection
			.send({ type: "captcha-request", code: partyRoomCode })
			.catch((error) => {
				mindgraphCaptchaRequestPending = false;
				elements.guestPartyStatus.textContent = `Could not resume the Captcha: ${error.message}`;
			});
	}

	function submitMindgraphCaptcha() {
		if (!mindgraphCaptchaChallengeId || mindgraphCaptchaSubmitting) return;
		const selectedIndexes = [
			...elements.captchaGrid.querySelectorAll('[aria-pressed="true"]'),
		].map((button) => Number(button.dataset.index));
		mindgraphCaptchaSubmitting = true;
		elements.captchaVerify.disabled = true;
		elements.captchaStatus.textContent = "Checking your selection…";
		partyConnection
			.send({
				type: "captcha-solved",
				code: partyRoomCode,
				challengeId: mindgraphCaptchaChallengeId,
				puzzleId: mindgraphCaptchaPuzzleId,
				captchaNumber: mindgraphCaptchaNumber,
				selectedIndexes,
			})
			.catch((error) => {
				mindgraphCaptchaSubmitting = false;
				elements.captchaVerify.disabled = false;
				elements.captchaStatus.textContent = `Could not verify the Captcha: ${error.message}`;
			});
	}

	function stopMindgraphIcey() {
		if (mindgraphIceyTimer !== null) {
			window.clearTimeout(mindgraphIceyTimer);
			mindgraphIceyTimer = null;
		}
		elements.guestPartyAnswers.querySelectorAll("button").forEach((button) => {
			button.style.removeProperty("transition");
			button.style.removeProperty("transform");
		});
	}

	function startMindgraphIcey() {
		stopMindgraphIcey();
		const buttons = [
			...elements.guestPartyAnswers.querySelectorAll("button:not(:disabled)"),
		];
		if (!buttons.length) return;
		const slide = () => {
			buttons.forEach((button) => {
				const x = (Math.random() - 0.5) * 70;
				const y = (Math.random() - 0.5) * 42;
				const rotation = (Math.random() - 0.5) * 14;
				button.style.transition =
					"transform 700ms cubic-bezier(0.2, 0.7, 0.2, 1)";
				button.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotate(${rotation.toFixed(1)}deg)`;
			});
			mindgraphIceyTimer = window.setTimeout(slide, 850 + Math.random() * 350);
		};
		slide();
	}

	function stopMindgraphJinx() {
		if (mindgraphJinxTimer !== null) {
			window.clearInterval(mindgraphJinxTimer);
			mindgraphJinxTimer = null;
		}
	}

	function startMindgraphJinx() {
		stopMindgraphJinx();
		if (!partyQuestion || partyQuestionAnswered || partyHost) return;
		const deadline = Date.now() + 10000;
		const update = () => {
			if (partyQuestionAnswered || partyQuestionRevealed) {
				stopMindgraphJinx();
				return;
			}
			const seconds = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
			elements.guestPartyStatus.textContent = `Jinxed! Answer in ${seconds} seconds.`;
			if (seconds > 0) return;
			stopMindgraphJinx();
			partyQuestionAnswered = true;
			partyQuestionSkipped = true;
			partyQuestionSelectedPosition = -1;
			elements.guestSkipButton.hidden = true;
			elements.guestPartyAnswers
				.querySelectorAll("button, textarea")
				.forEach((control) => {
					control.disabled = true;
				});
			sendCompetitionAction("answer", {
				questionNumber: partyQuestionNumber,
				answerIndex: null,
			}).catch((error) => showToast(error.message));
		};
		update();
		mindgraphJinxTimer = window.setInterval(update, 250);
	}

	function getTopic(topicId) {
		for (const day of data.days) {
			const topic = day.topics.find((item) => item.id === topicId);
			if (topic) return { day, topic };
		}
		return null;
	}

	function getTopicProgress(topicId) {
		return (
			currentJourney.topicProgress[topicId] || {
				mcComplete: false,
				mcScore: 0,
				advancedComplete: false,
				advancedScore: 0,
			}
		);
	}

	function completedTopicCount() {
		return data.days
			.flatMap((day) => day.topics)
			.filter((topic) => getTopicProgress(topic.id).mcComplete).length;
	}

	function allTopicsComplete() {
		return (
			completedTopicCount() === data.days.flatMap((day) => day.topics).length
		);
	}

	function getProgressPercent() {
		const topicPercent = (completedTopicCount() / 30) * 100;
		const finalPercent = currentJourney.finalProgress.completed ? 100 / 31 : 0;
		return Math.round(topicPercent + finalPercent);
	}

	function updateProgress() {
		const percent = getProgressPercent();
		elements.progressLabel.textContent = `${percent}%`;
		elements.progressBar.style.width = `${percent}%`;
		elements.progressTrack.setAttribute("aria-valuenow", String(percent));
	}

	function startJourney(journey) {
		currentJourney = normalizeJourney(journey);
		stopTitleMusic();
		startGraphMusic();
		window.clearTimeout(appearSoundTimer);
		elements.entryScreen.hidden = true;
		elements.journeyScreen.hidden = false;
		elements.guestSessionView.hidden = true;
		elements.graphView.hidden = false;
		updateMindgraphBack();
		elements.saveButton.hidden = false;
		elements.scoreboard.hidden = !partyMode;
		elements.competitionPanel.hidden = !partyMode || !partyHost;
		elements.journeyCode.textContent = currentJourney.id;
		document.body.classList.remove("mindgraph-player-quiz");
		renderGraph();
		updateProgress();
		saveCurrentJourney();
		if (partyMode) initializeParty();
	}

	function renderGraph() {
		elements.dayNodes.replaceChildren();
		for (const day of data.days) {
			const completed = day.topics.filter(
				(topic) => getTopicProgress(topic.id).mcComplete,
			).length;
			const button = document.createElement("button");
			button.type = "button";
			button.className = "day-node";
			button.classList.toggle("completed", completed === day.topics.length);
			button.dataset.day = String(day.day);
			button.style.setProperty("--node-accent", day.accent);
			const position = dayPositions[day.id];
			button.style.left = `${position.x}px`;
			button.style.top = `${position.y}px`;
			button.innerHTML = `
				<span>Day ${day.day}</span>
				<strong>${day.title}</strong>
				<small>${completed} / ${day.topics.length} topics complete</small>
				<span class="day-progress" aria-hidden="true"><span style="width:${(completed / day.topics.length) * 100}%"></span></span>
			`;
			button.addEventListener("click", () => {
				playMindgraphSound("popupOpen");
				openDay(day.id);
			});
			elements.dayNodes.appendChild(button);
		}
		renderGraphConnections();
		updateFinalCore();
		resetGraphView(false);
	}

	function updateFinalCore() {
		const ready = allTopicsComplete();
		elements.graphCore.classList.toggle("final-ready", ready);
		elements.graphCore.querySelector(".core-content small").textContent = ready
			? "Final Practice Open !"
			: "Final Practice";
	}

	function renderGraphConnections() {
		const namespace = "http://www.w3.org/2000/svg";
		elements.graphConnections.replaceChildren();
		const core = { x: 700, y: 425 };
		for (const day of data.days) {
			if (day.topics.every((topic) => getTopicProgress(topic.id).mcComplete)) {
				continue;
			}
			const position = dayPositions[day.id];
			const path = document.createElementNS(namespace, "path");
			const middleX = (core.x + position.x) / 2;
			path.setAttribute(
				"d",
				`M ${core.x} ${core.y} C ${middleX} ${core.y}, ${middleX} ${position.y}, ${position.x} ${position.y}`,
			);
			elements.graphConnections.appendChild(path);
		}
	}

	function applyGraphTransform() {
		const rect = elements.mindgraphCanvas.getBoundingClientRect();
		const x = rect.width / 2 - 700 * graphScale + graphPanX;
		const y = rect.height / 2 - 425 * graphScale + graphPanY;
		elements.graphStage.style.transform = `translate(${x}px, ${y}px) scale(${graphScale})`;
		elements.zoomLabel.textContent = `${Math.round(graphScale * 100)}%`;
	}

	function resetGraphView(animate = true) {
		graphScale = 0.72;
		graphPanX = 0;
		graphPanY = 0;
		activeDayPosition = null;
		elements.graphStage.style.transition = animate
			? "transform 650ms cubic-bezier(0.16,1,0.3,1)"
			: "none";
		applyGraphTransform();
		elements.topicNodes.replaceChildren();
		elements.finalGraphCard.hidden = true;
		elements.finalGraphCard.classList.remove("visible");
		elements.graphCore.hidden = false;
		renderGraphConnections();
		document
			.querySelectorAll(".day-node")
			.forEach((node) => node.classList.remove("active"));
		if (animate) {
			window.setTimeout(() => {
				elements.graphStage.style.transition = "";
			}, 680);
		}
	}

	function zoomGraph(nextScale, centerX = null, centerY = null) {
		const rect = elements.mindgraphCanvas.getBoundingClientRect();
		const oldScale = graphScale;
		graphScale = Math.max(0.45, Math.min(1.75, nextScale));
		if (centerX !== null && centerY !== null) {
			const worldX = (centerX - rect.width / 2 - graphPanX) / oldScale + 700;
			const worldY = (centerY - rect.height / 2 - graphPanY) / oldScale + 425;
			graphPanX = centerX - rect.width / 2 - (worldX - 700) * graphScale;
			graphPanY = centerY - rect.height / 2 - (worldY - 425) * graphScale;
		}
		elements.graphStage.style.transition = "transform 180ms ease";
		applyGraphTransform();
		window.setTimeout(() => {
			elements.graphStage.style.transition = "";
		}, 190);
	}

	function focusDay(dayId) {
		const position = dayPositions[dayId];
		if (!position) return;
		activeDayPosition = position;
		graphScale = 1.18;
		graphPanX = (700 - position.x) * graphScale;
		graphPanY = (425 - position.y) * graphScale;
		elements.graphStage.style.transition =
			"transform 650ms cubic-bezier(0.16,1,0.3,1)";
		applyGraphTransform();
		window.setTimeout(() => {
			elements.graphStage.style.transition = "";
		}, 680);
	}

	function renderTopicNodes(day) {
		elements.topicNodes.replaceChildren();
		const position = dayPositions[day.id];
		const offsets = [
			{ x: -205, y: -160 },
			{ x: 205, y: -160 },
			{ x: -205, y: 0 },
			{ x: 205, y: 0 },
			{ x: -205, y: 160 },
			{ x: 205, y: 160 },
		];
		const namespace = "http://www.w3.org/2000/svg";
		day.topics.forEach((topic, index) => {
			const offset = offsets[index];
			const topicX = position.x + offset.x;
			const topicY = position.y + offset.y;
			const path = document.createElementNS(namespace, "path");
			path.setAttribute("class", "topic-line");
			path.dataset.topicId = topic.id;
			path.classList.toggle("completed", getTopicProgress(topic.id).mcComplete);
			path.setAttribute(
				"d",
				`M ${position.x} ${position.y} C ${(position.x + topicX) / 2} ${position.y}, ${(position.x + topicX) / 2} ${topicY}, ${topicX} ${topicY}`,
			);
			elements.graphConnections.appendChild(path);

			const progress = getTopicProgress(topic.id);
			const node = document.createElement("article");
			node.className = "topic-node";
			node.style.left = `${topicX}px`;
			node.style.top = `${topicY}px`;
			node.style.setProperty("--topic-accent", day.accent);
			node.style.animationDelay = `${index * 70}ms`;
			node.innerHTML = `
				${progress.mcComplete ? '<span class="topic-complete">✓ COMPLETE</span>' : ""}
				<span class="topic-number">Topic ${index + 1}</span>
				<h3>${topic.title}</h3>
				<p>${topic.summary}</p>
				<div class="topic-actions">
					<button type="button" data-mode="multiple-choice">20 MCs</button>
					<button type="button" class="written-action" data-mode="advanced">20 Written</button>
				</div>
			`;
			node.querySelectorAll("button").forEach((button) =>
				button.addEventListener("click", (event) => {
					event.stopPropagation();
					openTopic(topic.id, button.dataset.mode);
				}),
			);
			elements.topicNodes.appendChild(node);
		});
	}

	function setView(view) {
		const nextView =
			view === "graph"
				? elements.graphView
				: view === "practice"
					? elements.practiceView
					: elements.finalView;
		const shouldAnimate = nextView.hidden;
		elements.graphView.hidden = view !== "graph";
		elements.practiceView.hidden = view !== "practice";
		elements.finalView.hidden = view !== "final";
		elements.completionView.hidden = true;
		elements.completionView.classList.remove("visible");
		document.body.classList.remove("mindgraph-complete");
		updateMindgraphAudioControls();
		if (shouldAnimate) animateMindgraphView(nextView);
		if (view === "graph") {
			if (currentJourney || partySessionStarted) startGraphMusic();
		} else if (view === "final") {
			startMindgraphFinalMusic(shouldAnimate);
		} else {
			startMindgraphQuizMusic();
		}
		window.scrollTo({ top: 0, behavior: "smooth" });
		updateMindgraphBack();
	}

	function updateMindgraphBack() {
		document.body.classList.toggle(
			"mindgraph-title-screen",
			!elements.entryScreen.hidden,
		);
		const showTitle =
			!elements.journeyScreen.hidden && !elements.graphView.hidden;
		elements.mindgraphBackLabel.textContent = showTitle ? "Title" : "QuizHub";
		elements.mindgraphBack.setAttribute(
			"aria-label",
			showTitle ? "Return to the Mindgraph title screen" : "Return to QuizHub",
		);
		elements.mindgraphBack.href = showTitle ? "#mindgraph-title" : "index.html";
	}

	function animateMindgraphView(element) {
		element.classList.remove("mindgraph-view-enter");
		void element.offsetWidth;
		element.classList.add("mindgraph-view-enter");
		element.addEventListener(
			"animationend",
			() => element.classList.remove("mindgraph-view-enter"),
			{ once: true },
		);
	}

	function openDay(dayId, sync = true) {
		const day = data.days.find((item) => item.id === dayId);
		if (!day) return;
		activeDayId = dayId;
		activeTopicId = null;
		setView("graph");
		renderTopicNodes(day);
		focusDay(dayId);
		updateFinalCore();
		document.querySelectorAll(".day-node").forEach((node) => {
			node.classList.toggle("active", node.dataset.day === String(day.day));
		});
		if (sync) syncPartyState("graph");
	}

	function closeActiveDay() {
		if (activeDayId) playMindgraphSound("popupClose");
		activeDayId = null;
		activeTopicId = null;
		resetGraphView();
		syncPartyState("graph");
	}

	function openTopic(topicId, mode = "multiple-choice", sync = true) {
		const found = getTopic(topicId);
		if (!found) return;
		activeTopicId = topicId;
		activeDayId = found.day.id;
		practiceMode = mode;
		questionIndex = 0;
		advancedPartIndex = 0;
		advancedScore = 0;
		advancedQuestionScore = 0;
		advancedAnsweredParts = 0;
		advancedPartStatus = "";
		selectedAnswer = null;
		questionAnswered = false;
		topicScore = 0;
		topicQuizOutcomes = [];
		if (
			partyMode &&
			isMindgraphController() &&
			(mode === "multiple-choice" || mode === "advanced")
		) {
			startPartyTopic(found, mode);
			return;
		}
		setView("practice");
		elements.practiceEyebrow.textContent =
			mode === "advanced"
				? `Day ${found.day.day} · Advanced practice`
				: `Day ${found.day.day} · Topic practice`;
		elements.practiceTitle.textContent = found.topic.title;
		elements.advancedUnlock.hidden = true;
		renderTopicQuestion();
		if (sync) syncPartyState("practice");
	}

	function startPartyTopic(found, mode = "multiple-choice") {
		partyQuestionNumber = 0;
		partyPendingQuestionIndex = null;
		partyPracticeMode = mode;
		sendPartyTopicQuestion(found, 0);
	}

	function sendPartyTopicQuestion(found, index) {
		if (partyPracticeMode === "advanced") {
			const writtenQuestion =
				found.topic.advanced.questions[Math.floor(index / 2)];
			const partIndex = index % 2;
			const part = writtenQuestion?.parts[partIndex];
			if (!part) {
				showToast(
					"This Mindgraph topic has no written question at that position.",
				);
				return;
			}
			sendCompetitionAction("mindgraph-question", {
				topicId: found.topic.id,
				topicTitle: found.topic.title,
				questionIndex: index,
				partType: "written",
				partIndex,
				prompt: part.prompt,
				writtenPart: {
					answer: part.answer,
					keywords: Array.isArray(part.keywords)
						? part.keywords.slice(0, 24)
						: [],
				},
				answers: [
					"Full credit",
					"Partial credit",
					"Limited credit",
					"No credit",
				],
				answerOrder: [0, 1, 2, 3],
				correctIndex: 0,
			}).catch((error) => showToast(error.message));
			return;
		}
		const question = found.topic.questions[index];
		if (!question) {
			showToast("This Mindgraph topic has no question at that position.");
			return;
		}
		const answerOrder = shuffledAnswerOrder(question.a.length);
		sendCompetitionAction("mindgraph-question", {
			topicId: found.topic.id,
			topicTitle: found.topic.title,
			questionIndex: index,
			prompt: question.q,
			answers: answerOrder.map((answerIndex) => question.a[answerIndex]),
			answerOrder,
			correctIndex: question.c,
		}).catch((error) => showToast(error.message));
	}

	function renderTopicQuestion() {
		const found = getTopic(activeTopicId);
		if (!found) return;
		const isAdvanced = practiceMode === "advanced";
		const question = found.topic.questions[questionIndex];
		const writtenQuestion = isAdvanced
			? found.topic.advanced.questions[questionIndex]
			: found.topic.questions[questionIndex];
		const writtenPart = isAdvanced
			? writtenQuestion.parts[advancedPartIndex]
			: null;
		const total = isAdvanced
			? found.topic.advanced.questions.length
			: found.topic.questions.length;
		const totalWrittenParts = isAdvanced
			? found.topic.advanced.questions.reduce(
					(count, item) => count + item.parts.length,
					0,
				)
			: 0;
		elements.practiceCounter.textContent = isAdvanced
			? `Question ${questionIndex + 1} / ${total} · Part ${advancedPartIndex + 1} / ${writtenQuestion.parts.length}`
			: `${questionIndex + 1} / ${total}`;
		elements.practiceProgressBar.style.width = isAdvanced
			? `${(advancedAnsweredParts / totalWrittenParts) * 100}%`
			: `${((questionIndex + 1) / total) * 100}%`;
		elements.questionType.textContent = isAdvanced
			? "Multipart written practice"
			: "Multiple choice";
		elements.questionPrompt.textContent = isAdvanced
			? writtenPart.prompt
			: question.q;
		elements.answerGrid.replaceChildren();
		elements.answerGrid.hidden = isAdvanced;
		elements.writtenWrap.hidden = !isAdvanced;
		elements.writtenAnswer.disabled = false;
		elements.writtenAnswer.value = "";
		elements.semanticStatus.textContent = advancedPartStatus;
		elements.hintBox.hidden = true;
		elements.feedbackBox.hidden = true;
		elements.hintButton.hidden = !isAdvanced;
		elements.hintButton.textContent = "Show hint";
		elements.submitAnswerButton.hidden = !isAdvanced;
		elements.submitAnswerButton.disabled = false;
		elements.submitAnswerButton.textContent = isAdvanced
			? advancedPartIndex === writtenQuestion.parts.length - 1
				? "Finish question"
				: "Next part"
			: "";
		elements.skipQuestionButton.hidden = false;
		elements.skipQuestionButton.disabled = false;
		elements.skipQuestionButton.textContent = "Skip";
		elements.nextQuestionButton.hidden = true;
		selectedAnswer = null;
		questionAnswered = false;

		if (!isAdvanced) {
			topicAnswerOrder = shuffledAnswerOrder(question.a.length);
			topicAnswerOrder.forEach((answerIndex, index) => {
				const button = document.createElement("button");
				button.type = "button";
				button.className = `answer-option ${answerColorClasses[index]}`;
				button.textContent = question.a[answerIndex];
				button.addEventListener("click", () => {
					if (questionAnswered) return;
					selectedAnswer = index;
					elements.answerGrid
						.querySelectorAll(".answer-option")
						.forEach((option, optionIndex) =>
							option.classList.toggle("selected", optionIndex === index),
						);
					void submitTopicAnswer();
				});
				elements.answerGrid.appendChild(button);
			});
		} else {
			elements.writtenAnswer.focus();
		}
	}

	function showTopicFeedback(correct, text, playResultSound = true) {
		if (playResultSound) {
			playMindgraphSound(correct ? "correct" : "incorrect");
		}
		elements.feedbackBox.hidden = false;
		elements.feedbackBox.classList.toggle("correct", correct);
		elements.feedbackBox.classList.toggle("incorrect", !correct);
		elements.feedbackTitle.textContent = correct
			? "Well reasoned"
			: "Review this concept";
		elements.feedbackText.textContent = text;
	}

	function animateWrittenPart() {
		elements.questionCard.classList.remove("written-part-enter");
		requestAnimationFrame(() => {
			elements.questionCard.classList.add("written-part-enter");
		});
	}

	function saveAdvancedScore() {
		currentJourney.topicProgress[activeTopicId] = {
			...getTopicProgress(activeTopicId),
			advancedScore,
		};
		saveCurrentJourney();
	}

	function finishAdvancedWrittenQuestion(found, part, skipped) {
		const writtenQuestion = found.topic.advanced.questions[questionIndex];
		const questionMaxScore = writtenQuestion.parts.length * 3;
		const questionPassed =
			advancedQuestionScore >= Math.ceil((questionMaxScore * 2) / 3);
		const lastQuestion =
			questionIndex === found.topic.advanced.questions.length - 1;
		questionAnswered = true;
		elements.writtenAnswer.disabled = true;
		elements.submitAnswerButton.hidden = true;
		elements.skipQuestionButton.hidden = true;
		elements.nextQuestionButton.hidden = false;
		elements.nextQuestionButton.textContent = lastQuestion
			? "Return to graph"
			: "Next written question";
		const totalParts = found.topic.advanced.questions.reduce(
			(count, item) => count + item.parts.length,
			0,
		);
		elements.practiceProgressBar.style.width = `${(advancedAnsweredParts / totalParts) * 100}%`;
		elements.semanticStatus.textContent = advancedPartStatus;
		showTopicFeedback(
			questionPassed,
			`Written question ${questionIndex + 1}: ${advancedQuestionScore}/${questionMaxScore} points. ${skipped ? "The skipped part received 0 points. " : ""}Expected answer: ${part.answer}`,
		);
		if (lastQuestion) {
			showTopicQuizInsights(found.topic);
			const totalParts = found.topic.advanced.questions.reduce(
				(count, item) => count + item.parts.length,
				0,
			);
			const passed = advancedScore >= Math.ceil(totalParts * 3 * 0.7);
			currentJourney.topicProgress[activeTopicId] = {
				...getTopicProgress(activeTopicId),
				advancedComplete: passed,
				advancedScore,
			};
			saveCurrentJourney();
			syncPartyProgress();
		} else {
			saveAdvancedScore();
		}
	}

	function skipAdvancedPart(found) {
		const writtenQuestion = found.topic.advanced.questions[questionIndex];
		const part = writtenQuestion.parts[advancedPartIndex];
		advancedAnsweredParts++;
		recordTopicQuizOutcome(found.topic, questionIndex, 0, 3);
		advancedPartStatus = `Part ${advancedPartIndex + 1} skipped: 0/3 points. Expected answer: ${part.answer}`;
		if (advancedPartIndex < writtenQuestion.parts.length - 1) {
			advancedPartIndex++;
			questionAnswered = false;
			saveAdvancedScore();
			renderTopicQuestion();
			animateWrittenPart();
			return;
		}
		finishAdvancedWrittenQuestion(found, part, true);
	}

	async function submitTopicAnswer() {
		const found = getTopic(activeTopicId);
		if (!found || questionAnswered) return;
		if (practiceMode === "advanced") {
			const writtenQuestion = found.topic.advanced.questions[questionIndex];
			const part = writtenQuestion.parts[advancedPartIndex];
			const answer = elements.writtenAnswer.value.trim();
			if (!answer) {
				elements.semanticStatus.textContent =
					"Write an explanation before moving to the next part.";
				elements.writtenAnswer.focus();
				return;
			}
			elements.submitAnswerButton.disabled = true;
			elements.skipQuestionButton.disabled = true;
			elements.semanticStatus.textContent =
				"Checking your explanation locally…";
			const result = await gradeWritten(part, answer);
			advancedScore += result.points;
			advancedQuestionScore += result.points;
			advancedAnsweredParts++;
			recordTopicQuizOutcome(found.topic, questionIndex, result.points, 3);
			const checkerStatus =
				result.semantic === null
					? "Checked with local text matching."
					: "Checked with the local semantic model.";
			advancedPartStatus = `Part ${advancedPartIndex + 1}: ${result.points}/3 points. ${checkerStatus}`;
			if (advancedPartIndex < writtenQuestion.parts.length - 1) {
				advancedPartIndex++;
				saveAdvancedScore();
				renderTopicQuestion();
				animateWrittenPart();
				return;
			}
			elements.submitAnswerButton.disabled = false;
			elements.skipQuestionButton.disabled = false;
			finishAdvancedWrittenQuestion(found, part, false);
			return;
		}

		if (selectedAnswer === null) {
			showTopicFeedback(false, "Choose an answer before continuing.", false);
			return;
		}
		elements.skipQuestionButton.hidden = true;
		const question = found.topic.questions[questionIndex];
		const correct = topicAnswerOrder[selectedAnswer] === question.c;
		if (correct) topicScore++;
		recordTopicQuizOutcome(
			found.topic,
			insightConceptIndex(found.topic, question, questionIndex),
			correct ? 1 : 0,
			1,
		);
		questionAnswered = true;
		elements.answerGrid
			.querySelectorAll(".answer-option")
			.forEach((button, index) => {
				button.disabled = true;
				if (topicAnswerOrder[index] === question.c)
					button.classList.add("correct");
				else if (index === selectedAnswer) button.classList.add("incorrect");
			});
		showTopicFeedback(
			correct,
			correct
				? "Correct. This concept is connected to the next part of the path."
				: `The correct answer is: ${question.a[question.c]}`,
		);
		elements.submitAnswerButton.hidden = true;
		elements.nextQuestionButton.hidden = false;
		const lastQuestion = questionIndex === found.topic.questions.length - 1;
		elements.nextQuestionButton.textContent = lastQuestion
			? topicScore >= Math.ceil(found.topic.questions.length * 0.7)
				? "Complete topic"
				: "Retry topic"
			: "Next question";
		if (lastQuestion) saveTopicMultipleChoiceProgress();
	}

	function saveTopicMultipleChoiceProgress() {
		const found = getTopic(activeTopicId);
		if (!found || questionIndex !== found.topic.questions.length - 1) return;
		const passed = topicScore >= Math.ceil(found.topic.questions.length * 0.7);
		currentJourney.topicProgress[activeTopicId] = {
			...getTopicProgress(activeTopicId),
			mcComplete: passed,
			mcScore: topicScore,
		};
		saveCurrentJourney();
		updateProgress();
		renderGraph();
		syncPartyProgress();
	}

	function skipTopicQuestion() {
		const found = getTopic(activeTopicId);
		if (!found || questionAnswered) return;
		questionAnswered = true;
		elements.skipQuestionButton.hidden = true;
		elements.submitAnswerButton.hidden = true;
		elements.nextQuestionButton.hidden = false;

		if (practiceMode === "advanced") {
			skipAdvancedPart(found);
			return;
		}

		const question = found.topic.questions[questionIndex];
		recordTopicQuizOutcome(
			found.topic,
			insightConceptIndex(found.topic, question, questionIndex),
			0,
			1,
		);
		elements.answerGrid.querySelectorAll(".answer-option").forEach((button) => {
			button.disabled = true;
			button.classList.remove("selected");
		});
		const correctButton =
			elements.answerGrid.querySelectorAll(".answer-option")[
				topicAnswerOrder.indexOf(question.c)
			];
		if (correctButton) correctButton.classList.add("correct");
		showTopicFeedback(
			false,
			`Skipped. 0 points. The correct answer is: ${question.a[question.c]}`,
		);
		const lastQuestion = questionIndex === found.topic.questions.length - 1;
		elements.nextQuestionButton.textContent = lastQuestion
			? topicScore >= Math.ceil(found.topic.questions.length * 0.7)
				? "Complete topic"
				: "Retry topic"
			: "Next question";
		if (lastQuestion) saveTopicMultipleChoiceProgress();
	}

	function nextTopicQuestion() {
		const found = getTopic(activeTopicId);
		if (!found) return;
		if (practiceMode === "advanced") {
			if (questionIndex === found.topic.advanced.questions.length - 1) {
				openDay(activeDayId, true);
				return;
			}
			questionIndex++;
			advancedPartIndex = 0;
			advancedQuestionScore = 0;
			advancedPartStatus = "";
			renderTopicQuestion();
			animateWrittenPart();
			return;
		}
		if (questionIndex === found.topic.questions.length - 1) {
			showTopicQuizInsights(found.topic);
			topicQuizOutcomes = [];
			const passed = getTopicProgress(activeTopicId).mcComplete;
			if (passed) {
				elements.advancedUnlock.hidden = false;
				elements.advancedUnlock.scrollIntoView({
					behavior: "smooth",
					block: "center",
				});
				elements.nextQuestionButton.hidden = true;
				elements.practiceProgressBar.style.width = "100%";
			} else {
				questionIndex = 0;
				topicScore = 0;
				renderTopicQuestion();
			}
			return;
		}
		questionIndex++;
		renderTopicQuestion();
	}

	async function gradeWritten(question, answer) {
		let semantic = null;
		if (window.QuizHubSemanticShortAnswer?.initialize) {
			try {
				await window.QuizHubSemanticShortAnswer.initialize();
				semantic = await window.QuizHubSemanticShortAnswer.getSimilarity(
					answer,
					question.answer,
				);
			} catch (error) {
				console.error("Could not run the local semantic checker:", error);
			}
		}
		const textPoints = window.QuizHubShortAnswer.getShortAnswerPoints(
			answer,
			question.answer,
			semantic,
		);
		const normalized = answer.toLowerCase();
		const keywordHits = question.keywords.filter((keyword) =>
			normalized.includes(keyword.toLowerCase()),
		).length;
		const keywordPoints =
			keywordHits >= 4 ? 3 : keywordHits >= 2 ? 2 : keywordHits >= 1 ? 1 : 0;
		return {
			points: Math.max(textPoints, keywordPoints),
			semantic,
		};
	}

	function startFinal(sync = true) {
		if (!allTopicsComplete()) {
			showToast(
				"Complete every topic check before opening the final practice.",
			);
			return;
		}
		if (currentJourney.finalProgress.completed) {
			showFinalCompletion();
			if (sync) syncPartyState("final");
			return;
		}
		setView("final");
		elements.finalResults.hidden = true;
		elements.finalQuestionCard.hidden = false;
		finalIndex = 0;
		finalScore = 0;
		finalAnswers = [];
		renderFinalQuestion();
		if (sync) syncPartyState("final");
	}

	function getFinalMaxScore() {
		return data.finalQuestions.reduce((total, question) => {
			if (question.type === "multiple-choice") return total + 1;
			if (question.type === "written") return total + 3;
			return (
				total +
				question.parts.reduce(
					(sum, part) => sum + (part.type === "written" ? 3 : 1),
					0,
				)
			);
		}, 0);
	}

	function renderFinalQuestion() {
		const question = data.finalQuestions[finalIndex];
		finalAnswered = false;
		finalAnswers = [];
		elements.finalCounter.textContent = `${finalIndex + 1} / ${data.finalQuestions.length}`;
		elements.finalProgressBar.style.width = `${((finalIndex + 1) / data.finalQuestions.length) * 100}%`;
		elements.finalQuestionPrompt.textContent = question.prompt;
		elements.finalAnswerArea.replaceChildren();
		elements.finalFeedback.hidden = true;
		elements.finalSubmitButton.hidden = question.type === "multiple-choice";
		elements.finalSubmitButton.disabled = false;
		elements.skipFinalQuestionButton.hidden = false;
		elements.finalNextButton.hidden = true;
		finalAnswerOrder =
			question.type === "multiple-choice"
				? shuffledAnswerOrder(question.a.length)
				: [];
		finalPartAnswerOrders =
			question.type === "multi-part"
				? question.parts.map((part) =>
						part.type === "multiple-choice"
							? shuffledAnswerOrder(part.options.length)
							: [],
					)
				: [];

		if (question.type === "multiple-choice") {
			elements.finalQuestionType.textContent = "Multiple choice";
			const grid = document.createElement("div");
			grid.className = "answer-grid";
			finalAnswerOrder.forEach((answerIndex, index) => {
				const button = document.createElement("button");
				button.type = "button";
				button.className = `answer-option ${answerColorClasses[index]}`;
				button.textContent = question.a[answerIndex];
				button.addEventListener("click", () => {
					if (finalAnswered) return;
					finalAnswers = [index];
					grid
						.querySelectorAll(".answer-option")
						.forEach((option, optionIndex) =>
							option.classList.toggle("selected", optionIndex === index),
						);
					void submitFinalAnswer();
				});
				grid.appendChild(button);
			});
			elements.finalAnswerArea.appendChild(grid);
		} else if (question.type === "written") {
			elements.finalQuestionType.textContent = "Written synthesis";
			const textarea = document.createElement("textarea");
			textarea.className = "part-written";
			textarea.rows = 6;
			textarea.placeholder = "Explain the concepts and their connection…";
			textarea.addEventListener("input", () => {
				finalAnswers = [textarea.value];
			});
			elements.finalAnswerArea.appendChild(textarea);
		} else {
			elements.finalQuestionType.textContent = "Multi-part scenario";
			question.parts.forEach((part, partIndex) => {
				const wrapper = document.createElement("section");
				wrapper.className = "final-answer-part";
				const heading = document.createElement("h4");
				heading.textContent = `${String.fromCharCode(65 + partIndex)}. ${part.prompt}`;
				wrapper.appendChild(heading);
				if (part.type === "multiple-choice") {
					const options = document.createElement("div");
					options.className = "part-options";
					finalPartAnswerOrders[partIndex].forEach(
						(answerIndex, optionIndex) => {
							const button = document.createElement("button");
							button.type = "button";
							button.className = "part-option";
							button.textContent = part.options[answerIndex];
							button.addEventListener("click", () => {
								if (finalAnswered) return;
								finalAnswers[partIndex] = optionIndex;
								options
									.querySelectorAll(".part-option")
									.forEach((item, itemIndex) =>
										item.classList.toggle(
											"selected",
											itemIndex === optionIndex,
										),
									);
							});
							options.appendChild(button);
						},
					);
					wrapper.appendChild(options);
				} else {
					const textarea = document.createElement("textarea");
					textarea.className = "part-written";
					textarea.rows = 4;
					textarea.addEventListener("input", () => {
						finalAnswers[partIndex] = textarea.value;
					});
					wrapper.appendChild(textarea);
				}
				elements.finalAnswerArea.appendChild(wrapper);
			});
		}
	}

	async function submitFinalAnswer() {
		if (finalAnswered) return;
		const question = data.finalQuestions[finalIndex];
		if (question.type === "multiple-choice" && finalAnswers.length === 0) {
			showFinalFeedback(false, "Choose an answer before continuing.", false);
			return;
		}
		if (question.type === "written" && !finalAnswers[0]?.trim()) {
			showFinalFeedback(
				false,
				"Write an explanation before continuing.",
				false,
			);
			return;
		}
		if (
			question.type === "multi-part" &&
			question.parts.some((part, index) =>
				part.type === "multiple-choice"
					? !Number.isInteger(finalAnswers[index])
					: !finalAnswers[index]?.trim(),
			)
		) {
			showFinalFeedback(false, "Complete every part before continuing.", false);
			return;
		}

		elements.skipFinalQuestionButton.hidden = true;
		elements.finalSubmitButton.disabled = true;
		let points = 0;
		let feedback = [];
		if (question.type === "multiple-choice") {
			points = finalAnswerOrder[finalAnswers[0]] === question.c ? 1 : 0;
			feedback.push(
				points
					? "Correct."
					: `The correct answer is: ${question.a[question.c]}`,
			);
			elements.finalAnswerArea
				.querySelectorAll(".answer-option")
				.forEach((button, index) => {
					button.disabled = true;
					if (finalAnswerOrder[index] === question.c)
						button.classList.add("correct");
					else if (index === finalAnswers[0]) button.classList.add("incorrect");
				});
		} else if (question.type === "written") {
			const result = await gradeWritten(question, finalAnswers[0]);
			points = result.points;
			feedback.push(`${points}/3 points. Expected answer: ${question.answer}`);
		} else {
			for (let partIndex = 0; partIndex < question.parts.length; partIndex++) {
				const part = question.parts[partIndex];
				if (part.type === "multiple-choice") {
					const partAnswerOrder = finalPartAnswerOrders[partIndex];
					const correct =
						partAnswerOrder[finalAnswers[partIndex]] === part.correctIndex;
					points += correct ? 1 : 0;
					feedback.push(
						`${String.fromCharCode(65 + partIndex)}: ${correct ? "Correct." : `Correct answer: ${part.options[part.correctIndex]}`}`,
					);
					const options =
						elements.finalAnswerArea.querySelectorAll(".part-options")[
							partIndex
						];
					options
						.querySelectorAll(".part-option")
						.forEach((button, optionIndex) => {
							button.disabled = true;
							if (partAnswerOrder[optionIndex] === part.correctIndex)
								button.classList.add("correct");
							else if (optionIndex === finalAnswers[partIndex])
								button.classList.add("incorrect");
						});
				} else {
					const result = await gradeWritten(part, finalAnswers[partIndex]);
					points += result.points;
					feedback.push(
						`${String.fromCharCode(65 + partIndex)}: ${result.points}/3 points.`,
					);
				}
			}
		}

		finalScore += points;
		finalAnswered = true;
		showFinalFeedback(points > 0, feedback.join(" "));
		elements.finalSubmitButton.hidden = true;
		elements.finalNextButton.hidden = false;
	}

	function skipFinalQuestion() {
		if (finalAnswered) return;
		const question = data.finalQuestions[finalIndex];
		finalAnswered = true;
		let expectedAnswer = "";
		if (question.type === "multiple-choice") {
			expectedAnswer = ` The correct answer is: ${question.a[question.c]}`;
		} else if (question.type === "written") {
			expectedAnswer = ` Expected answer: ${question.answer}`;
		} else {
			expectedAnswer = ` ${question.parts
				.map((part, index) =>
					part.type === "multiple-choice"
						? `${String.fromCharCode(65 + index)}: ${part.options[part.correctIndex]}`
						: `${String.fromCharCode(65 + index)}: ${part.answer}`,
				)
				.join(" ")}`;
		}
		elements.skipFinalQuestionButton.hidden = true;
		elements.finalSubmitButton.hidden = true;
		elements.finalNextButton.hidden = false;
		elements.finalAnswerArea
			.querySelectorAll("button, textarea")
			.forEach((control) => {
				control.disabled = true;
				control.classList.remove("selected");
			});
		showFinalFeedback(false, `Skipped. 0 points.${expectedAnswer}`);
	}

	function showFinalFeedback(correct, text, playResultSound = true) {
		if (playResultSound) {
			playMindgraphSound(correct ? "correct" : "incorrect");
		}
		elements.finalFeedback.hidden = false;
		elements.finalFeedback.classList.toggle("correct", correct);
		elements.finalFeedback.classList.toggle("incorrect", !correct);
		elements.finalFeedbackTitle.textContent = correct
			? "Response recorded"
			: "Check your response";
		elements.finalFeedbackText.textContent = text;
	}

	function nextFinalQuestion() {
		if (finalIndex === data.finalQuestions.length - 1) {
			const maxScore = getFinalMaxScore();
			currentJourney.finalProgress = {
				completed: true,
				score: finalScore,
				maxScore,
				questionCount: data.finalQuestions.length,
			};
			saveCurrentJourney();
			updateProgress();
			renderGraph();
			addMindgraphGoldStar();
			showFinalResults();
			syncPartyProgress();
			return;
		}
		finalIndex++;
		renderFinalQuestion();
		syncPartyState("final");
	}

	function showFinalResults() {
		const progress = currentJourney.finalProgress;
		const percent = progress.maxScore
			? Math.round((progress.score / progress.maxScore) * 100)
			: 0;
		elements.finalQuestionCard.hidden = true;
		elements.finalResults.hidden = false;
		elements.finalScore.textContent = `${percent}%`;
		elements.finalResultTitle.textContent =
			percent >= 80
				? "Architecture synthesis mastered"
				: percent >= 60
					? "Strong foundation — review the weak links"
					: "Rebuild the map and retry";
		elements.finalResultText.textContent = ``;
		showFinalCompletion();
	}

	function showFinalCompletion(progress = currentJourney.finalProgress) {
		elements.graphView.hidden = true;
		elements.practiceView.hidden = true;
		elements.finalView.hidden = true;
		elements.finalResults.hidden = true;
		elements.completionScore.textContent = `You earned ${progress.score} of ${progress.maxScore} possible points.`;
		elements.completionView.hidden = false;
		document.body.classList.add("mindgraph-complete");
		elements.completionView.classList.remove("visible");
		void elements.completionView.offsetWidth;
		elements.completionView.classList.add("visible");
		updateMindgraphAudioControls();
		updateMindgraphBack();
		stopGraphMusic();
		stopMindgraphQuizMusic();
		startMindgraphGameOverMusic(true);
	}

	function initializeParty() {
		if (!window.QuizHubPartyClient && !partyConnection) {
			showToast("The multiplayer connection is unavailable.");
			return;
		}
		if (partyConnectionInitialized) return;
		partyConnectionInitialized = true;
		elements.partyPill.hidden = false;
		elements.partyPill.textContent = "Connecting to Mindgraph room…";
		partyConnection ??= new window.QuizHubPartyClient();
		partyConnection.on("room-state", (message) => {
			const room = message.room;
			partyRoomSnapshot = room;
			if (
				room?.question?.partType === "written" &&
				room.question.questionNumber === partyQuestionNumber
			) {
				syncMindgraphWrittenDrafts(room.question.writtenDrafts);
			}
			if (room?.capacity > maxPartyPlayers) {
				showToast("This Mindgraph room exceeds the 10-player limit.");
				return;
			}
			renderPartyProgress(room);
			renderMultiplayerRoom(room);
			renderSuggestions(room);
			if (room.category === "Mindgraph") {
				partyController = room.hostDisplayPlayerId === partyPlayerId;
				document.body.classList.toggle(
					"mindgraph-spectator",
					!partyHost && !partyController,
				);
				syncPartyPermissions();
			}
			if (!partyHost && partyController && !partyQuizActive) {
				const controllerJourneyId = `MG-${room.code || partyRoomCode || "PARTY"}`;
				if (currentJourney?.id !== controllerJourneyId) {
					startJourney(normalizeJourney({ id: controllerJourneyId }));
				} else if (!elements.dayNodes.childElementCount) {
					renderGraph();
				}
			}
			applyHostMindgraphProgress(room);
			updateCompetitionPanel(room);
			renderMindgraphBounties();
			syncMindgraphCaptcha(room);
			if (
				(partyHost || partyController) &&
				!partyQuizActive &&
				room?.mindgraphState?.updatedByPlayerId !== partyPlayerId &&
				!applyingPartyState
			) {
				applyingPartyState = true;
				applyPartyState(room.mindgraphState);
				applyingPartyState = false;
			}
		});
		partyConnection.on("close", () => {
			elements.partyPill.textContent = "Multiplayer disconnected";
		});
		partyConnection.on("launch", () => {
			if (!partySessionStarted) {
				partySessionStarted = true;
				partyController =
					partyRoomSnapshot?.hostDisplayPlayerId === partyPlayerId;
				syncPartyPermissions();
				if (partyHost || partyController) {
					if (partyUsesCurrentJourney && currentJourney) {
						syncPartyState("graph");
						syncPartyProgress();
					} else {
						startJourney(
							normalizeJourney({
								id: `MG-${partyRoomCode || "PARTY"}`,
							}),
						);
					}
				} else {
					startGuestSession();
				}
			}
		});
		partyConnection.on("mindgraph-question", (message) => {
			renderPartyQuestion(message);
		});
		partyConnection.on("written-draft", (message) => {
			if (
				partyQuestion?.partType !== "written" ||
				message.questionNumber !== partyQuestionNumber
			) {
				return;
			}
			updateMindgraphWrittenDraft(message);
		});
		partyConnection.on("host-display-music", (message) => {
			if (!partyHost) return;
			applyMindgraphQuizMusicSelection(
				!musicIsMuted(),
				message.reshuffle,
				message.selection,
				message.useAlternateTrack9,
			);
		});
		partyConnection.on("answer-confirmed", (message) => {
			stopMindgraphJinx();
			stopMindgraphIcey();
			if (partyQuestion?.partType === "written") {
				if (!partyHost) {
					partyQuestionAnswered = true;
					elements.guestPartyAnswers
						.querySelectorAll("textarea, button")
						.forEach((control) => {
							control.disabled = true;
						});
					elements.writtenAnswer.disabled = true;
					elements.submitAnswerButton.disabled = true;
					elements.skipQuestionButton.hidden = true;
					elements.guestSkipButton.hidden = true;
					elements.guestPartyStatus.textContent =
						"Response locked. Waiting for the other players…";
				}
				return;
			}
			if (typeof message.correct !== "boolean" || !partyQuestion) return;
			const correctPosition = partyQuestion.answerOrder.indexOf(
				message.correctIndex,
			);
			const answerButtons = partyHost
				? elements.answerGrid.querySelectorAll("button")
				: elements.guestPartyAnswers.querySelectorAll("button");
			answerButtons.forEach((button, index) => {
				button.classList.toggle("correct", index === correctPosition);
				button.classList.toggle(
					"incorrect",
					index === partyQuestionSelectedPosition && index !== correctPosition,
				);
			});
			const correctAnswer = partyQuestion.answers[correctPosition];
			const feedback = partyQuestionSkipped
				? `Skipped. 0 points. The correct answer is ${correctAnswer}.`
				: message.correct
					? "Correct!"
					: `Incorrect. The correct answer is ${correctAnswer}.`;
			if (partyHost) {
				elements.feedbackBox.hidden = false;
				elements.feedbackBox.classList.toggle("correct", message.correct);
				elements.feedbackBox.classList.toggle("incorrect", !message.correct);
				elements.feedbackTitle.textContent = partyQuestionSkipped
					? "Skipped"
					: message.correct
						? "Correct"
						: "Incorrect";
				elements.feedbackText.textContent = feedback;
				playMindgraphSound(message.correct ? "correct" : "incorrect");
			} else {
				elements.guestPartyStatus.textContent = feedback;
			}
			elements.skipQuestionButton.hidden = true;
			elements.guestSkipButton.hidden = true;
		});
		partyConnection.on("reveal", (message) => {
			stopMindgraphJinx();
			stopMindgraphIcey();
			partyQuestionRevealed = true;
			elements.skipQuestionButton.hidden = true;
			elements.guestSkipButton.hidden = true;
			const partyTopic = partyQuestion
				? getTopic(partyQuestion.topicId)?.topic
				: null;
			const hostPlayerId = partyRoomSnapshot?.players?.find(
				(player) => player.host,
			)?.id;
			const respondents = Array.isArray(message.answers)
				? message.answers.filter(
						(entry) =>
							entry.playerId !== hostPlayerId &&
							entry.selectedIndex !== undefined,
					)
				: [];
			if (
				partyTopic &&
				partyQuestion?.partType === "written" &&
				respondents.length > 0
			) {
				recordTopicQuizOutcome(
					partyTopic,
					Math.floor(partyQuestion.topicQuestionIndex / 2),
					respondents.reduce(
						(total, entry) => total + (entry.writtenPoints || 0),
						0,
					),
					respondents.length * 3,
					respondents.length,
				);
			} else if (partyTopic && respondents.length > 0) {
				const partyTopicQuestion =
					partyTopic.questions[partyQuestion?.topicQuestionIndex];
				if (!partyTopicQuestion) return;
				recordTopicQuizOutcome(
					partyTopic,
					insightConceptIndex(
						partyTopic,
						partyTopicQuestion,
						partyQuestion.topicQuestionIndex,
					),
					respondents.filter((entry) => entry.correct).length,
					respondents.length,
					respondents.length,
				);
			}
			const correctPosition =
				partyQuestion?.answerOrder?.indexOf(message.correctIndex) ?? -1;
			const answerButtons = partyHost
				? elements.answerGrid.querySelectorAll("button")
				: elements.guestPartyAnswers.querySelectorAll("button");
			if (partyQuestion?.partType === "written") {
				elements.guestPartyAnswers
					.querySelectorAll("textarea, button")
					.forEach((control) => {
						control.disabled = true;
					});
				elements.writtenAnswer.disabled = true;
				const players = new Map(
					(partyRoomSnapshot?.players || []).map((player) => [
						player.id,
						player,
					]),
				);
				const writtenPart = getPartyWrittenPart();
				const correctAnswer =
					message.correctAnswer || writtenPart?.answer || "No answer provided.";
				const responses = (message.answers || [])
					.filter(
						(entry) =>
							entry.playerId !== hostPlayerId,
					)
					.map((entry) => {
						const playerName = players.get(entry.playerId)?.name || "Player";
						return `${playerName} · ${entry.writtenPoints || 0}/3: ${entry.writtenResponse || "No response"}`;
					});
				const review = [
					`Correct answer: ${correctAnswer}`,
					...responses,
				].join("\n");
				if (partyHost) {
					elements.feedbackBox.hidden = false;
					elements.feedbackBox.classList.remove("correct", "incorrect");
					elements.feedbackTitle.textContent = "Written answer review";
					elements.feedbackText.textContent = review;
				} else {
					elements.guestPartyStatus.textContent = review;
				}
			} else {
				answerButtons.forEach((button, index) => {
					button.classList.toggle("correct", index === correctPosition);
					button.classList.toggle(
						"incorrect",
						index === partyQuestionSelectedPosition &&
							index !== correctPosition,
					);
				});
			}
			const ownAnswer = message.answers?.find(
				(entry) => entry.playerId === partyPlayerId,
			);
			if (partyQuestion?.partType !== "written" && !partyHost && ownAnswer) {
				elements.guestPartyStatus.textContent = partyQuestionSkipped
					? `Skipped. 0 points earned · ${ownAnswer.score} total. Correct answer: ${partyQuestion.answers[correctPosition]}.`
					: `${ownAnswer.pointsEarned} points earned · ${ownAnswer.score} total`;
			}
			elements.nextQuestionButton.hidden = !isMindgraphController();
			elements.guestAdvanceButton.hidden = !isMindgraphController();
			elements.nextQuestionButton.disabled = false;
			elements.guestAdvanceButton.disabled = false;
			const advanceLabel =
				partyQuestion?.topicQuestionIndex >= 19
					? "Finish topic"
					: partyQuestion?.partType === "written"
						? "Next part"
						: "Next question";
			elements.nextQuestionButton.textContent = advanceLabel;
			elements.guestAdvanceButton.textContent = advanceLabel;
			updateCompetitionPanel({
				players:
					message.answers?.map((entry) => ({
						id: entry.playerId,
						score: entry.score,
						competitionCharge: entry.competitionCharge,
						competitionShield: entry.competitionShield,
						competitionStreakBonus: entry.competitionStreakBonus,
						competitionStreakKeeper: entry.competitionStreakKeeper,
					})) || [],
			});
			if (isMindgraphController()) {
				window.clearTimeout(partyAdvanceTimer);
				partyAdvanceTimer = null;
				if (partyQuestion?.partType !== "written") {
					partyAdvanceTimer = window.setTimeout(() => {
						partyAdvanceTimer = null;
						advanceMindgraphPartyQuestion();
					}, 5000);
				}
			}
		});
		partyConnection.on("all-in-locked", (message) => {
			if (message.playerId === partyPlayerId) {
				partyAllInLocked = true;
				partyAllInPending = false;
				updateCompetitionPanel(partyRoomSnapshot);
			}
			const chainCount = Number(message.allInChainCount) || 1;
			const multiplier = Number(message.allInMultiplier) || chainCount + 1;
			const status =
				`All In chain: ${chainCount} player${chainCount === 1 ? "" : "s"} — ` +
				`${multiplier}× points if correct, lose all your points if wrong.`;
			elements.guestPartyStatus.textContent = status;
			elements.powerupStatus.textContent = status;
			showCompetitionAnnouncement(
				`${message.playerName || "A player"} went ALL IN! ` +
					`The chain is now ${multiplier}×.`,
			);
		});
		partyConnection.on("powerup-used", (message) => {
			const names = {
				captcha: "Captcha",
				"charge-drain": "Charge Drainer",
				copycat: "Copycat",
				ghost: "Ghost",
				icey: "Icey",
				jinx: "Jinx",
				"reveal-players": "Reveal Players",
				scramble: "Scramble",
				shield: "Shield",
				split: "Split",
				"streak-bonus": "Streak Bonus",
				"streak-keeper": "Streak Keeper",
				switch: "Switch",
				thief: "Thief",
				"top-thief": "Top Thief",
				bounty: "Bounty",
			};
			const targets =
				message.targets?.map((target) =>
					target.blocked ? `${target.name} (Shield blocked it)` : target.name,
				) || [];
			showCompetitionAnnouncement(
				`${message.player?.name || "A player"} used ${names[message.powerup] || "a powerup"}` +
					(targets.length ? ` on ${targets.join(", ")}` : ""),
			);
		});
		partyConnection.on("powerup-applied", (message) => {
			mindgraphPowerupPending = false;
			if (message.powerup === "split" && partyQuestion) {
				partySplitUsed = true;
				const removedPositions = new Set(
					(message.removedAnswers || [])
						.map((answerIndex) =>
							partyQuestion.answerOrder.indexOf(answerIndex),
						)
						.filter((position) => position >= 0),
				);
				const answerButtons = partyHost
					? elements.answerGrid.querySelectorAll("button")
					: elements.guestPartyAnswers.querySelectorAll("button");
				removedPositions.forEach((position) => {
					const button = answerButtons[position];
					if (!button) return;
					button.disabled = true;
					button.classList.add("removed");
					if (!partyHost) {
						button.textContent = `${String.fromCharCode(65 + position)} — removed`;
					}
				});
			}
			const target = (partyRoomSnapshot?.players || []).find(
				(player) => player.id === message.targetPlayerId,
			);
			const currentAnswerText = (answerIndex) => {
				const answerPosition =
					partyQuestion?.answerOrder?.indexOf(answerIndex) ?? -1;
				return answerPosition >= 0
					? partyQuestion.answers[answerPosition]
					: "skipped";
			};
			const descriptions = {
				captcha: "Captcha is active on every opponent.",
				"charge-drain": `Charge Drainer removed all charge from ${target?.name || "the target"}.`,
				copycat: message.copied
					? `Copycat copied ${message.powerup.replaceAll("-", " ")}.`
					: "Copycat is watching for the next positive powerup.",
				ghost: message.pending
					? `Ghost is watching ${target?.name || "the target"}; their choice will appear after they answer.`
					: Number.isInteger(message.answerIndex)
						? `${target?.name || "The target"} chose: ${currentAnswerText(message.answerIndex)}`
						: `${target?.name || "The target"} skipped this question.`,
				icey: (message.targets || [])
					.map((result) =>
						result.blocked
							? `Shield blocked Icey on ${result.name || "a player"}.`
							: `${result.name || "A player's"} answer buttons are sliding.`,
					)
					.join(" "),
				jinx: `Jinxed ${target?.name || "the target"} for this question.`,
				"reveal-players": "Reveal Players is active.",
				scramble:
					"Scramble will rearrange other players' choices for three questions.",
				shield: "Shield is active against Icey or one wrong All In.",
				split: "Split removed two incorrect answers.",
				"streak-bonus": "Streak Bonus is active for your next correct answer.",
				"streak-keeper":
					"Streak Keeper will protect your combo from one wrong answer.",
				switch: `Switch is locked onto ${target?.name || "the selected player"}.`,
				thief: `Stole ${message.amount} points from ${target?.name || "the target"}.`,
				"top-thief": "Top Thief is active for this question.",
				bounty: `Bounty set on ${target?.name || "the target"}: ${message.prediction}, ${message.stake} charge.`,
			};
			elements.powerupsDialog.close();
			if (elements.powerupTargetDialog.open) {
				elements.powerupTargetDialog.close();
			}
			mindgraphPowerupPending = false;
			const status =
				descriptions[message.powerup] ||
				`${message.powerup.replaceAll("-", " ")} activated.`;
			elements.powerupStatus.textContent = status;
			if (!partyHost) elements.guestPartyStatus.textContent = status;
			renderCompetitionPowerups();
		});
		partyConnection.on("reveal-players-activated", (message) => {
			const names = (message.answeredPlayers || [])
				.map((entry) => entry.playerName || entry.name)
				.filter(Boolean);
			const status = names.length
				? `Already answered: ${names.join(", ")}.`
				: "No one has locked an answer yet.";
			elements.guestPartyStatus.textContent = status;
			elements.powerupStatus.textContent = status;
		});
		partyConnection.on("ghost-answer-revealed", (message) => {
			const target = (partyRoomSnapshot?.players || []).find(
				(player) => player.id === message.targetPlayerId,
			);
			const answerPosition =
				partyQuestion?.answerOrder?.indexOf(message.answerIndex) ?? -1;
			const answer =
				answerPosition >= 0
					? partyQuestion.answers[answerPosition]
					: "skipped this question";
			elements.guestPartyStatus.textContent = `${target?.name || "That player"} chose: ${answer}`;
		});
		partyConnection.on("switch-applied", (message) => {
			const status =
				message.playerId === partyPlayerId ||
				message.targetPlayerId === partyPlayerId
					? "Switch exchanged your answer with another player's."
					: "A Switch powerup exchanged two answers.";
			elements.guestPartyStatus.textContent = status;
			showCompetitionAnnouncement(status);
		});
		partyConnection.on("thief-stolen", (message) => {
			showCompetitionAnnouncement(
				`${message.playerName || "Another player"} stole ${message.amount} points from you.`,
			);
		});
		partyConnection.on("bounty-created", (message) => {
			partyRoomSnapshot.bounties ||= [];
			partyRoomSnapshot.bounties.push({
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
			});
			renderMindgraphBounties();
			showCompetitionAnnouncement(
				`${message.playerName || "A player"} set a ${message.stake}-charge Bounty on ${message.targetName || "a player"}.`,
			);
		});
		partyConnection.on("bounty-bet", (message) => {
			const bounty = partyRoomSnapshot?.bounties?.find(
				(entry) => entry.id === message.bountyId,
			);
			if (bounty) {
				bounty.bets ||= [];
				bounty.bets.push({
					playerId: message.playerId,
					prediction: message.prediction,
					amount: message.amount,
				});
				renderMindgraphBounties();
			}
			showCompetitionAnnouncement(
				`${message.playerName || "A player"} added ${message.amount} charges to a Bounty.`,
			);
		});
		partyConnection.on("bounty-bet-placed", (message) => {
			elements.guestPartyStatus.textContent = `Bounty bet locked: ${message.amount} charges on ${message.prediction}.`;
		});
		partyConnection.on("bounty-settled", (message) => {
			if (Array.isArray(partyRoomSnapshot?.bounties)) {
				partyRoomSnapshot.bounties = partyRoomSnapshot.bounties.filter(
					(bounty) => bounty.id !== message.bountyId,
				);
			}
			renderMindgraphBounties();
			const result = message.results?.find(
				(entry) => entry.playerId === partyPlayerId,
			);
			if (result) {
				showCompetitionAnnouncement(
					result.won
						? `Bounty won! +${result.amount * 2} charges.`
						: "Bounty lost.",
				);
			}
		});
		partyConnection.on("bounty-cancelled", (message) => {
			if (Array.isArray(partyRoomSnapshot?.bounties)) {
				partyRoomSnapshot.bounties = partyRoomSnapshot.bounties.filter(
					(bounty) => bounty.id !== message.bountyId,
				);
			}
			renderMindgraphBounties();
		});
		partyConnection.on("player-icey", (message) => {
			if (message.playerId === partyPlayerId) startMindgraphIcey();
		});
		partyConnection.on("player-jinx", (message) => {
			if (message.playerId === partyPlayerId) startMindgraphJinx();
		});
		partyConnection.on("player-captcha", startMindgraphCaptcha);
		partyConnection.on("captcha-cleared", () => {
			stopMindgraphCaptcha();
			elements.guestPartyStatus.textContent =
				"All three Captchas solved. You can answer now.";
		});
		partyConnection.on("captcha-forfeited", (message) => {
			stopMindgraphCaptcha();
			mindgraphCaptchaRequestPending = false;
			partyQuestionAnswered = true;
			partyQuestionSkipped = true;
			elements.guestSkipButton.hidden = true;
			elements.guestPartyAnswers
				.querySelectorAll("button, textarea")
				.forEach((control) => {
					control.disabled = true;
				});
			elements.guestPartyStatus.textContent = `Captcha timed out. ${message.pointsLost || 0} points lost.`;
		});
		partyConnection.on("error", (message) => {
			if (partyAllInPending) {
				partyAllInPending = false;
				updateCompetitionPanel(partyRoomSnapshot);
			}
			if (mindgraphCaptchaRequestPending) {
				mindgraphCaptchaRequestPending = false;
				elements.captchaStatus.textContent = message.message;
			}
			if (mindgraphPowerupPending) {
				mindgraphPowerupPending = false;
				elements.powerupStatus.textContent = message.message;
				elements.powerupTargetStatus.textContent = message.message;
				renderCompetitionPowerups();
			}
			if (elements.powerupsDialog.open) {
				elements.powerupStatus.textContent = message.message;
				renderCompetitionPowerups();
			}
			if (elements.powerupTargetDialog.open) {
				elements.powerupTargetStatus.textContent = message.message;
				renderCompetitionPowerups();
			}
			if (partyQuizActive && !partyQuestionAnswered && !partyQuestionRevealed) {
				elements.skipQuestionButton.disabled = false;
				elements.guestSkipButton.disabled = false;
			}
			showToast(message.message);
		});
		partyConnection.on("mindgraph-next", () => {
			window.clearTimeout(partyWrittenDraftTimer);
			partyWrittenDraftTimer = null;
			partyQuestion = null;
			syncMindgraphWrittenDrafts([]);
			partyQuestionSkipped = false;
			partyQuestionRevealed = false;
			partyQuestionAnswered = false;
			partyQuestionSelectedPosition = -1;
			partyAllInLocked = false;
			partyAllInPending = false;
			if (
				isMindgraphController() &&
				Number.isInteger(partyPendingQuestionIndex)
			) {
				const found = getTopic(activeTopicId);
				const nextIndex = partyPendingQuestionIndex;
				partyPendingQuestionIndex = null;
				if (found) sendPartyTopicQuestion(found, nextIndex);
			}
		});
		partyConnection.on("mindgraph-graph-return", (message) => {
			window.clearTimeout(partyAdvanceTimer);
			partyAdvanceTimer = null;
			window.clearTimeout(partyWrittenDraftTimer);
			partyWrittenDraftTimer = null;
			stopMindgraphIcey();
			stopMindgraphJinx();
			stopMindgraphCaptcha();
			partyPendingQuestionIndex = null;
			partyQuizActive = false;
			partyQuestion = null;
			syncMindgraphWrittenDrafts([]);
			partyQuestionSkipped = false;
			partyQuestionRevealed = false;
			partyQuestionAnswered = false;
			partyQuestionSelectedPosition = -1;
			partyAllInLocked = false;
			partyAllInPending = false;
			elements.competitionPanel.hidden = true;
			if (message.topicComplete && (partyHost || partyController)) {
				const topicId = message.topicId || activeTopicId;
				if (topicId) {
					currentJourney.topicProgress[topicId] = {
						...getTopicProgress(topicId),
						...(message.mode === "advanced"
							? { advancedComplete: true }
							: {
									mcComplete: true,
									mcScore: getTopic(topicId)?.topic.questions.length || 20,
								}),
					};
					saveCurrentJourney();
					updateProgress();
					renderGraph();
					syncPartyProgress();
				}
			}
			if (partyHost || partyController) {
				document.body.classList.remove("mindgraph-player-quiz");
				elements.guestSessionView.hidden = true;
				openDay(activeDayId || data.days[0].id, false);
				if (isMindgraphController()) syncPartyState("graph");
			} else {
				elements.guestPartyQuestion.hidden = true;
				elements.guestSuggestionPanel.hidden = false;
				elements.guestPartyStatus.textContent = "";
				document.body.classList.remove("mindgraph-player-quiz");
				animateMindgraphView(elements.guestSuggestionPanel);
			}
			if (message.topicComplete) {
				const completedTopic = getTopic(
					message.topicId || activeTopicId,
				)?.topic;
				if (completedTopic) showTopicQuizInsights(completedTopic, true);
			}
			updateMindgraphAudioControls();
		});
		partyConnection.on("hosted", (message) => {
			partyRoomCode = message.room.code;
			partyPlayerId = message.playerId;
			elements.singleplayerActions.hidden = true;
			renderMultiplayerRoom(message.room);
		});
		partyConnection.on("joined", (message) => {
			partyRoomCode = message.room.code;
			partyPlayerId = message.playerId;
			partyRoomSnapshot = message.room;
			partyController = message.room.hostDisplayPlayerId === message.playerId;
			syncPartyPermissions();
			elements.singleplayerActions.hidden = true;
			elements.multiplayerJoinForm.hidden = true;
			elements.multiplayerChoice.hidden = true;
			renderMultiplayerRoom(message.room);
		});
		partyConnection.opened
			.then(() => {
				elements.partyPill.textContent = "Mindgraph room connected";
			})
			.catch((error) => {
				elements.partyPill.textContent = "Multiplayer unavailable";
				showToast(error.message);
			});
	}

	function renderPartyProgress(room) {
		if (!room?.mindgraphProgress) return;
		const entries = Object.values(room.mindgraphProgress);
		const completed = entries.reduce(
			(total, progress) => total + (progress.completedTopics || 0),
			0,
		);
		const players = room.players?.length || 0;
		elements.partyPill.textContent = `${players} players`;
		renderScoreboard(room);
	}

	function applyHostMindgraphProgress(room) {
		if (partyHost || !partyController || !currentJourney) return;
		const hostId = room.players?.find((player) => player.host)?.id;
		const completedTopicIds =
			hostId && room.mindgraphProgress?.[hostId]?.completedTopicIds;
		if (!Array.isArray(completedTopicIds)) return;
		const completed = new Set(completedTopicIds);
		let changed = false;
		for (const topic of data.days.flatMap((day) => day.topics)) {
			if (!completed.has(topic.id)) continue;
			const progress = getTopicProgress(topic.id);
			if (progress.mcComplete) continue;
			currentJourney.topicProgress[topic.id] = {
				...progress,
				mcComplete: true,
				mcScore: topic.questions.length,
			};
			changed = true;
		}
		if (!changed) return;
		saveCurrentJourney();
		updateProgress();
		if (!elements.graphView.hidden) renderGraph();
	}

	function renderScoreboard(room) {
		const players = (room.players || [])
			.filter((player) => !player.host)
			.sort((left, right) => (right.score || 0) - (left.score || 0))
			.slice(0, 5);
		elements.scoreList.replaceChildren(
			...players.map((player) => {
				const item = document.createElement("li");
				const name = document.createElement("span");
				name.textContent = player.name;
				const score = document.createElement("strong");
				score.textContent = `${player.score || 0}`;
				item.append(name, score);
				return item;
			}),
		);
	}

	function revealFinalPracticeCard() {
		if (!allTopicsComplete()) return;
		playMindgraphSound("break");
		elements.graphCore.disabled = true;
		elements.graphCore.classList.add("final-breaking");
		window.setTimeout(() => {
			elements.graphCore.classList.remove("final-breaking");
			elements.graphCore.hidden = true;
			elements.finalGraphCard.hidden = false;
			elements.finalGraphCard.classList.add("visible");
			elements.graphCore.disabled = false;
			playMindgraphSound("popupOpen");
		}, 620);
	}

	function closeFinalPracticeCard() {
		if (elements.finalGraphCard.hidden) return;
		elements.finalGraphCard.hidden = true;
		elements.finalGraphCard.classList.remove("visible");
		elements.graphCore.classList.add("final-returning");
		elements.graphCore.hidden = false;
		window.requestAnimationFrame(() => {
			window.requestAnimationFrame(() => {
				elements.graphCore.classList.remove("final-returning");
				playMindgraphSound("comeback");
			});
		});
	}

	function syncPartyPermissions() {
		const canControl = isMindgraphController();
		document.body.classList.toggle("mindgraph-spectator", !canControl);
		document.body.classList.toggle(
			"mindgraph-controller",
			partyController && !partyHost,
		);
		elements.mindgraphCanvas.querySelectorAll("button").forEach((button) => {
			button.disabled = !canControl;
		});
	}

	function renderMultiplayerRoom(room) {
		elements.multiplayerSession.hidden = false;
		elements.multiplayerRoomCode.textContent = room.code;
		elements.multiplayerPlayerList.replaceChildren(
			...room.players.map((player) => {
				const item = document.createElement("li");
				item.textContent = `${player.name}${player.host ? " · Host Display" : ""}`;
				return item;
			}),
		);
		elements.multiplayerStatus.textContent =
			room.players.length >= room.capacity
				? "This session is full."
				: `Share code ${room.code} to invite players (${room.players.length} of ${room.capacity} connected).`;
		elements.startMindgraphSession.hidden = !partyHost || partySessionStarted;
		elements.startMindgraphSession.disabled = room.players.length < 1;
		elements.controllerPicker.hidden = !partyHost;
		const controller =
			room.hostDisplayPlayerId ||
			room.players.find((player) => player.host)?.id ||
			"";
		elements.controllerSelect.replaceChildren(
			new Option("None — host controls directly", ""),
			...room.players
				.filter((player) => !player.host)
				.map((player) => new Option(player.name, player.id)),
		);
		elements.controllerSelect.value = controller;
	}

	function updateCompetitionPanel(room) {
		const own = room?.players?.find((player) => player.id === partyPlayerId);
		const charge = Number(own?.competitionCharge) || 0;
		const score = Number(own?.score) || 0;
		const allInLocked =
			partyAllInLocked || room?.allInLocked?.includes(partyPlayerId) === true;
		elements.hostPartyCharge.textContent = `${charge} charge`;
		elements.hostPartyScore.textContent = `${score} points`;
		elements.guestPartyCharge.textContent = `${charge} charge`;
		elements.guestPartyScore.textContent = `${score} points`;
		elements.hostAllInButton.hidden = partyHost;
		elements.hostPowerupButton.hidden = partyHost;
		const allInDisabled =
			!partyQuizActive ||
			!partyQuestion ||
			partyQuestionAnswered ||
			partyQuestionRevealed ||
			allInLocked ||
			partyAllInPending ||
			score <= 0;
		elements.hostAllInButton.disabled = allInDisabled;
		elements.guestAllInButton.disabled = allInDisabled;
		renderCompetitionPowerups();
	}

	function skipPartyQuestion() {
		if (!partyQuestion || partyQuestionAnswered || partyQuestionRevealed)
			return;
		const fullQuestionDisplay = partyHost;
		const skipButton = fullQuestionDisplay
			? elements.skipQuestionButton
			: elements.guestSkipButton;
		skipButton.disabled = true;
		if (partyHost) {
			sendCompetitionAction("skip-question", {
				questionNumber: partyQuestionNumber,
			}).catch((error) => {
				skipButton.disabled = false;
				showToast(error.message);
			});
			return;
		}

		partyQuestionAnswered = true;
		partyQuestionSkipped = true;
		partyQuestionSelectedPosition = -1;
		skipButton.hidden = true;
		const answerButtons = fullQuestionDisplay
			? elements.answerGrid
			: elements.guestPartyAnswers;
		answerButtons.querySelectorAll("button, textarea").forEach((button) => {
			button.disabled = true;
		});
		if (fullQuestionDisplay && partyQuestion.partType === "written") {
			elements.writtenAnswer.disabled = true;
			elements.submitAnswerButton.disabled = true;
		}
		updateCompetitionPanel(partyRoomSnapshot);
		partyConnection
			.send({
				type: "answer",
				code: partyRoomCode,
				questionNumber: partyQuestionNumber,
				answerIndex: null,
			})
			.catch((error) => {
				partyQuestionAnswered = false;
				partyQuestionSkipped = false;
				skipButton.hidden = false;
				skipButton.disabled = false;
				answerButtons.querySelectorAll("button, textarea").forEach((button) => {
					button.disabled = false;
				});
				if (fullQuestionDisplay && partyQuestion.partType === "written") {
					elements.writtenAnswer.disabled = false;
					elements.submitAnswerButton.disabled = false;
				}
				updateCompetitionPanel(partyRoomSnapshot);
				showToast(error.message);
			});
	}

	function advanceMindgraphPartyQuestion() {
		if (
			!partyQuestion ||
			!partyQuestionRevealed ||
			!isMindgraphController() ||
			Number.isInteger(partyPendingQuestionIndex)
		) {
			return;
		}
		const found = getTopic(partyQuestion.topicId);
		if (!found) {
			showToast("The active Mindgraph topic could not be found.");
			return;
		}
		const nextIndex = partyQuestion.topicQuestionIndex + 1;
		partyPendingQuestionIndex = nextIndex;
		elements.nextQuestionButton.disabled = true;
		elements.guestAdvanceButton.disabled = true;
		if (nextIndex >= 20) {
			sendCompetitionAction("mindgraph-return-to-graph", {
				questionNumber: partyQuestionNumber,
				topicComplete: true,
				topicId: found.topic.id,
				mode: partyPracticeMode,
			}).catch((error) => {
				partyPendingQuestionIndex = null;
				elements.nextQuestionButton.disabled = false;
				elements.guestAdvanceButton.disabled = false;
				showToast(error.message);
			});
			return;
		}
		sendCompetitionAction("mindgraph-next", {
			questionNumber: partyQuestionNumber,
		}).catch((error) => {
			partyPendingQuestionIndex = null;
			elements.nextQuestionButton.disabled = false;
			elements.guestAdvanceButton.disabled = false;
			showToast(error.message);
		});
	}

	function getPartyWrittenPart(message = partyQuestion) {
		const found = message ? getTopic(message.topicId) : null;
		const questionIndex = Math.floor(message.topicQuestionIndex / 2);
		const partIndex = message.partIndex ?? message.topicQuestionIndex % 2;
		return (
			found?.topic.advanced.questions[questionIndex]?.parts[partIndex] || null
		);
	}

	function renderMindgraphWrittenDraftList(list) {
		list.replaceChildren();
		const drafts = [...partyWrittenDrafts.values()].filter((draft) =>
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

	function renderMindgraphWrittenDrafts() {
		const visible = partyQuestion?.partType === "written";
		elements.partyWrittenActivity.hidden = !visible;
		elements.guestWrittenActivity.hidden = !visible;
		renderMindgraphWrittenDraftList(elements.partyWrittenDraftList);
		renderMindgraphWrittenDraftList(elements.guestWrittenDraftList);
	}

	function syncMindgraphWrittenDrafts(drafts) {
		partyWrittenDrafts = new Map(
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
		renderMindgraphWrittenDrafts();
	}

	function updateMindgraphWrittenDraft(draft) {
		if (
			typeof draft.playerId !== "string" ||
			typeof draft.text !== "string" ||
			typeof draft.playerName !== "string"
		) {
			return;
		}
		if (draft.text.trim()) {
			partyWrittenDrafts.set(draft.playerId, {
				playerName: draft.playerName,
				text: draft.text,
				locked: draft.locked === true,
			});
		} else {
			partyWrittenDrafts.delete(draft.playerId);
		}
		renderMindgraphWrittenDrafts();
	}

	function queueMindgraphWrittenDraft(text) {
		if (!partyQuestion || partyQuestionAnswered || partyQuestionRevealed) return;
		const playerName =
			partyRoomSnapshot?.players?.find(
				(player) => player.id === partyPlayerId,
			)?.name || "You";
		updateMindgraphWrittenDraft({
			playerId: partyPlayerId,
			playerName,
			text,
			locked: false,
		});
		partyWrittenDraftPendingText = text;
		if (partyWrittenDraftTimer !== null) return;
		const questionNumber = partyQuestionNumber;
		partyWrittenDraftTimer = window.setTimeout(() => {
			partyWrittenDraftTimer = null;
			if (partyQuestionNumber !== questionNumber || partyQuestionAnswered) return;
			const draftText = partyWrittenDraftPendingText;
			partyWrittenDraftPendingText = "";
			partyConnection
				.send({
					type: "written-draft",
					code: partyRoomCode,
					questionNumber,
					text: draftText,
				})
				.catch((error) => {
					if (partyQuestionNumber === questionNumber) {
						elements.guestPartyStatus.textContent =
							`Could not share your draft: ${error.message}`;
					}
				});
		}, 100);
	}

	function submitPartyWrittenAnswer(input, button) {
		if (
			partyQuestionAnswered ||
			partyQuestionRevealed ||
			!partyQuestion ||
			partyQuestion.partType !== "written"
		) {
			return;
		}
		const response = input.value.trim();
		if (!response) {
			showToast("Write a response before submitting.");
			input.focus();
			return;
		}
		const part = getPartyWrittenPart();
		if (!part || !window.QuizHubMultiPart?.gradePart) {
			showToast("Written-answer grading is unavailable for this question.");
			return;
		}
		const points = window.QuizHubMultiPart.gradePart(
			{
				...part,
				type: "written",
				keywords: Array.isArray(part.keywords)
					? part.keywords.slice(0, 24)
					: [],
			},
			response,
		).points;
		const answerIndex =
			points === 3
				? partyQuestion.correctIndex
				: partyQuestion.answerOrder.find(
						(index) => index !== partyQuestion.correctIndex,
					);
		if (!Number.isInteger(answerIndex)) {
			showToast("Written-answer grading returned an invalid score.");
			return;
		}
		partyQuestionAnswered = true;
		window.clearTimeout(partyWrittenDraftTimer);
		partyWrittenDraftTimer = null;
		partyWrittenDraftPendingText = "";
		partyQuestionSelectedPosition = answerIndex;
		elements.skipQuestionButton.hidden = true;
		elements.guestSkipButton.hidden = true;
		input.disabled = true;
		button.disabled = true;
		updateCompetitionPanel(partyRoomSnapshot);
		partyConnection
			.send({
				type: "answer",
				code: partyRoomCode,
				questionNumber: partyQuestionNumber,
				answerIndex,
				writtenResponse: response,
			})
			.catch((error) => {
				partyQuestionAnswered = false;
				partyQuestionSelectedPosition = -1;
				elements.skipQuestionButton.hidden = false;
				elements.guestSkipButton.hidden = false;
				input.disabled = false;
				button.disabled = false;
				updateCompetitionPanel(partyRoomSnapshot);
				showToast(error.message);
			});
	}

	function renderPartyQuestion(message) {
		stopMindgraphIcey();
		stopMindgraphJinx();
		partySplitUsed = false;
		if (
			message.partType !== "written" &&
			message.scrambledPlayerIds?.includes(partyPlayerId)
		) {
			const originalAnswers = message.answers;
			const originalOrder = message.answerOrder;
			const scrambleOrder = shuffledAnswerOrder(originalAnswers.length);
			message = {
				...message,
				answers: scrambleOrder.map((position) => originalAnswers[position]),
				answerOrder: scrambleOrder.map((position) => originalOrder[position]),
			};
		}
		partyQuestion = message;
		const isWritten = message.partType === "written";
		window.clearTimeout(partyWrittenDraftTimer);
		partyWrittenDraftTimer = null;
		partyWrittenDraftPendingText = "";
		syncMindgraphWrittenDrafts(message.writtenDrafts);
		const writtenPart = isWritten ? getPartyWrittenPart(message) : null;
		const writtenHint = window.QuizHubMultiPart.getPartHint(writtenPart);
		partyQuizActive = true;
		startMindgraphQuizMusic();
		activeTopicId = message.topicId;
		if (!activeDayId) activeDayId = getTopic(message.topicId)?.day.id || null;
		partyQuestionNumber = message.questionNumber;
		partyQuestionSkipped = false;
		const topicQuestionIndex = Number.isInteger(message.topicQuestionIndex)
			? message.topicQuestionIndex
			: 0;
		if (topicQuestionIndex === 0) topicQuizOutcomes = [];
		partyQuestionAnswered = false;
		partyQuestionRevealed = false;
		partyQuestionSelectedPosition = -1;
		partyAllInLocked = false;
		partyAllInPending = false;
		const fullQuestionDisplay = partyHost;
		document.body.classList.toggle(
			"mindgraph-player-quiz",
			!fullQuestionDisplay,
		);
		const target = fullQuestionDisplay
			? elements.practiceView
			: elements.guestPartyQuestion;
		target.hidden = false;
		updateMindgraphBack();
		animateMindgraphView(target);
		if (!fullQuestionDisplay) {
			elements.practiceView.hidden = true;
			elements.graphView.hidden = true;
			elements.guestSessionView.hidden = false;
			elements.guestSuggestionPanel.hidden = true;
			elements.guestReturnGraphButton.hidden = !partyController;
			elements.guestPartyAnswers.classList.toggle(
				"mindgraph-written-answer",
				isWritten,
			);
			elements.guestWrittenHintBox.hidden = true;
			elements.guestWrittenHintText.textContent = writtenHint;
			elements.guestWrittenHintButton.hidden = !isWritten;
			elements.guestWrittenHintButton.textContent = "Show hint";
			elements.guestAdvanceButton.hidden = true;
			elements.guestAdvanceButton.disabled = false;
			elements.guestPartyQuestionNumber.textContent = isWritten
				? `Written ${Math.floor(topicQuestionIndex / 2) + 1} / 10 · Part ${(message.partIndex ?? topicQuestionIndex % 2) + 1} / 2`
				: `Question ${topicQuestionIndex + 1} / 20`;
			elements.guestPartyStatus.textContent = "";
			elements.guestAllInButton.hidden = partyHost;
			elements.guestPowerupButton.hidden = partyHost;
			elements.guestSkipButton.hidden = partyHost;
			elements.guestSkipButton.disabled = partyHost;
		}
		if (fullQuestionDisplay) {
			elements.guestSessionView.hidden = true;
			elements.guestPartyQuestion.hidden = true;
			elements.guestReturnGraphButton.hidden = true;
			elements.practiceView.hidden = false;
			elements.graphView.hidden = true;
			elements.practiceEyebrow.textContent = "Mindgraph competition";
			elements.practiceTitle.textContent = message.topicTitle;
			elements.practiceCounter.textContent = isWritten
				? `${Math.floor(topicQuestionIndex / 2) + 1} / 10 · Part ${(message.partIndex ?? topicQuestionIndex % 2) + 1} / 2`
				: `${topicQuestionIndex + 1} / 20`;
			elements.practiceProgressBar.style.width = `${((topicQuestionIndex + 1) / 20) * 100}%`;
			elements.questionType.textContent = isWritten
				? "Written practice"
				: "Multiple choice";
			elements.questionPrompt.textContent = message.prompt;
			elements.feedbackBox.hidden = true;
			elements.answerGrid.hidden = isWritten;
			elements.writtenWrap.hidden = !isWritten || partyHost;
			elements.writtenAnswer.value = "";
			elements.writtenAnswer.disabled = false;
			elements.submitAnswerButton.disabled = false;
			elements.hintButton.hidden = !isWritten;
			elements.hintButton.textContent = "Show hint";
			elements.hintText.textContent = writtenHint;
			elements.hintBox.hidden = true;
			elements.submitAnswerButton.hidden = !isWritten || partyHost;
			elements.skipQuestionButton.hidden = false;
			elements.skipQuestionButton.disabled = false;
			elements.skipQuestionButton.textContent = partyHost
				? "Skip for everyone"
				: "Skip";
			elements.nextQuestionButton.hidden = true;
			elements.nextQuestionButton.disabled = false;
			elements.answerGrid.replaceChildren(
				...message.answers.map((answer, index) => {
					const button = document.createElement("button");
					button.type = "button";
					button.className = `answer-option ${answerColorClasses[index]}`;
					button.textContent = `${String.fromCharCode(65 + index)}. ${answer}`;
					button.disabled = partyHost || isWritten;
					if (!partyHost && !isWritten) {
						button.addEventListener("click", () => {
							if (partyQuestionAnswered) return;
							partyQuestionAnswered = true;
							partyQuestionSelectedPosition = index;
							elements.skipQuestionButton.hidden = true;
							button.classList.add("selected");
							elements.answerGrid
								.querySelectorAll("button")
								.forEach((option) => {
									option.disabled = true;
								});
							partyConnection
								.send({
									type: "answer",
									code: partyRoomCode,
									questionNumber: partyQuestionNumber,
									answerIndex: message.answerOrder[index],
								})
								.catch((error) => {
									partyQuestionAnswered = false;
									partyQuestionSelectedPosition = -1;
									elements.skipQuestionButton.hidden = false;
									elements.skipQuestionButton.disabled = false;
									button.classList.remove("selected");
									elements.answerGrid
										.querySelectorAll("button")
										.forEach((option) => {
											option.disabled = partyHost;
										});
									showToast(error.message);
								});
						});
					}
					return button;
				}),
			);
			elements.competitionPanel.hidden = false;
			elements.practiceView.appendChild(elements.competitionPanel);
			elements.competitionPanel.classList.remove("controller-competition");
			elements.hostAllInButton.hidden = partyHost && !partyController;
			elements.hostPowerupButton.hidden = partyHost && !partyController;
		} else {
			elements.guestSessionView.hidden = false;
			elements.guestPartyAnswers.classList.toggle(
				"mindgraph-written-answer",
				isWritten,
			);
			elements.guestSkipButton.hidden = partyHost;
			elements.guestSkipButton.disabled = partyHost;
			elements.guestPartyQuestionNumber.textContent = isWritten
				? `Written ${Math.floor(topicQuestionIndex / 2) + 1} / 10 · Part ${(message.partIndex ?? topicQuestionIndex % 2) + 1} / 2`
				: `Question ${topicQuestionIndex + 1} / 20`;
			elements.guestPartyQuestionPrompt.textContent = message.prompt;
			if (isWritten) {
				const textarea = document.createElement("textarea");
				textarea.className = "part-written";
				textarea.rows = 5;
				textarea.maxLength = 2000;
				textarea.placeholder = "Explain your answer in your own words…";
				textarea.setAttribute("aria-label", "Your written response");
				textarea.addEventListener("input", () => {
					queueMindgraphWrittenDraft(textarea.value);
				});
				const submitButton = document.createElement("button");
				submitButton.type = "button";
				submitButton.className = "primary-button";
				submitButton.textContent = "Submit response";
				submitButton.addEventListener("click", () => {
					submitPartyWrittenAnswer(textarea, submitButton);
				});
				elements.guestPartyAnswers.replaceChildren(textarea, submitButton);
			} else {
				elements.guestPartyAnswers.replaceChildren(
					...message.answers.map((answer, index) => {
						const button = document.createElement("button");
						button.type = "button";
						button.className = `answer-option ${answerColorClasses[index]}`;
						button.textContent = String.fromCharCode(65 + index);
						button.disabled = partyHost;
						button.setAttribute("aria-label", `Answer ${button.textContent}`);
						button.addEventListener("click", () => {
							if (partyQuestionAnswered) return;
							partyQuestionAnswered = true;
							partyQuestionSelectedPosition = index;
							elements.guestSkipButton.hidden = true;
							button.classList.add("selected");
							elements.guestPartyAnswers
								.querySelectorAll("button")
								.forEach((option) => {
									option.disabled = true;
								});
							partyConnection
								.send({
									type: "answer",
									code: partyRoomCode,
									questionNumber: partyQuestionNumber,
									answerIndex: message.answerOrder[index],
								})
								.catch((error) => {
									partyQuestionAnswered = false;
									partyQuestionSelectedPosition = -1;
									elements.guestSkipButton.hidden = false;
									elements.guestSkipButton.disabled = false;
									button.classList.remove("selected");
									elements.guestPartyAnswers
										.querySelectorAll("button")
										.forEach((option) => {
											option.disabled = false;
										});
									showToast(error.message);
								});
						});
						return button;
					}),
				);
			}
		}
		updateCompetitionPanel(partyRoomSnapshot);
		renderMindgraphBounties();
		syncMindgraphCaptcha(partyRoomSnapshot);
		updateMindgraphAudioControls();
	}

	function renderSuggestions(room) {
		elements.partySuggestions.hidden = !partySessionStarted || !partyHost;
		if (elements.partySuggestions.hidden) {
			elements.suggestionList.replaceChildren();
			return;
		}
		const suggestions = room.mindgraphSuggestions || [];
		for (const suggestion of suggestions) {
			if (shownSuggestionIds.has(suggestion.id)) continue;
			shownSuggestionIds.add(suggestion.id);
			const item = document.createElement("li");
			item.textContent = `${suggestion.playerName}: ${suggestion.text}`;
			item.addEventListener("animationend", () => item.remove(), {
				once: true,
			});
			elements.suggestionList.appendChild(item);
		}
	}

	function startGuestSession() {
		partySessionStarted = true;
		stopTitleMusic();
		startGraphMusic();
		elements.entryScreen.hidden = true;
		elements.journeyScreen.hidden = false;
		elements.journeyCode.textContent = `MG-${partyRoomCode || "PARTY"}`;
		if (elements.graphPartyDialog.open) elements.graphPartyDialog.close();
		elements.graphView.hidden = true;
		elements.practiceView.hidden = true;
		elements.finalView.hidden = true;
		elements.guestSessionView.hidden = false;
		elements.guestPartyQuestion.hidden = true;
		elements.guestSuggestionPanel.hidden = false;
		elements.partySuggestions.hidden = true;
		elements.saveButton.hidden = true;
		document.body.classList.remove("mindgraph-player-quiz");
		document.body.classList.add("mindgraph-spectator");
		updateMindgraphBack();
		animateMindgraphView(elements.guestSuggestionPanel);
		elements.guestSuggestionInput.focus();
	}

	async function hostMindgraphSession() {
		if (!window.QuizHubPartyClient) {
			showToast("The multiplayer connection is unavailable.");
			if (partyUsesCurrentJourney) {
				partyUsesCurrentJourney = false;
				elements.multiplayerChoice.hidden = false;
				elements.multiplayerJoinForm.hidden = true;
				elements.multiplayerSession.hidden = true;
			} else {
				elements.singleplayerActions.hidden = false;
				elements.multiplayerChoice.hidden = false;
			}
			return;
		}
		partyMode = true;
		partyHost = true;
		partyConnection = new window.QuizHubPartyClient();
		initializeParty();
		try {
			await partyConnection.send({
				type: "host",
				capacity: 10,
				hostDisplay: true,
				mindgraph: true,
				player: { name: "Host Display", color: "#59e5ff", photo: "" },
			});
		} catch (error) {
			showToast(error.message);
			const keepCurrentJourney = partyUsesCurrentJourney;
			partyConnection?.close();
			partyConnection = null;
			partyConnectionInitialized = false;
			partyMode = false;
			partyHost = false;
			partyUsesCurrentJourney = false;
			partyRoomCode = "";
			partyPlayerId = "";
			elements.partyPill.hidden = true;
			if (keepCurrentJourney) {
				elements.multiplayerChoice.hidden = false;
				elements.multiplayerJoinForm.hidden = true;
			} else {
				elements.singleplayerActions.hidden = false;
				elements.multiplayerChoice.hidden = false;
			}
			elements.multiplayerSession.hidden = true;
			if (keepCurrentJourney) startGraphMusic();
			else startTitleMusic();
		}
	}

	function openGraphInviteLobby() {
		if (partyMode && !partyHost) {
			showToast("Only the host can invite players to this session.");
			return;
		}
		openGraphPartyDialog();
		if (!partyMode) {
			partyUsesCurrentJourney = true;
			void hostMindgraphSession();
		}
	}

	function openGraphPartyDialog() {
		if (!partyMode) {
			elements.multiplayerChoice.hidden = true;
			elements.multiplayerJoinForm.hidden = true;
			elements.multiplayerSession.hidden = false;
			elements.startMindgraphSession.hidden = true;
			elements.multiplayerStatus.textContent =
				"Creating a room for your current journey…";
		}
		elements.graphPartyDialogTitle.textContent = partyMode
			? "Mindgraph session"
			: "Invite players";
		elements.graphPartyDialogContent.append(elements.multiplayerSection);
		elements.graphPartyDialog.showModal();
		playMindgraphSound("popupOpen");
	}

	async function joinMindgraphSession(event) {
		event.preventDefault();
		const code = elements.multiplayerCodeInput.value.trim().toUpperCase();
		const name = elements.multiplayerNameInput.value.trim();
		if (!/^[A-Z]{4}$/.test(code) || !name) {
			elements.multiplayerStatus.textContent =
				"Enter a four-letter code and your name.";
			return;
		}
		if (!window.QuizHubPartyClient) {
			elements.multiplayerStatus.textContent =
				"The multiplayer connection could not load. Check your connection or disable the blocker for QuizHub, then reload.";
			return;
		}
		partyMode = true;
		partyHost = false;
		stopPartyLobbyMusic();
		partyRoomCode = code;
		partyConnection = new window.QuizHubPartyClient();
		initializeParty();
		try {
			await partyConnection.send({
				type: "join",
				code,
				player: { name, color: "#a78bfa", photo: "" },
			});
		} catch (error) {
			showToast(error.message);
		}
	}

	function syncPartyState(view) {
		if (
			!partyMode ||
			!isMindgraphController() ||
			!partyConnection ||
			applyingPartyState
		)
			return;
		partyConnection
			.send({
				type: "mindgraph-state",
				code: partyRoomCode,
				state: {
					view,
					dayId: activeDayId,
					topicId: activeTopicId,
					mode: practiceMode,
					questionIndex,
					finalIndex,
				},
			})
			.catch((error) => showToast(error.message));
	}

	function syncPartyProgress() {
		if (!partyMode || !partyConnection) return;
		partyConnection
			.send({
				type: "mindgraph-progress",
				code: partyRoomCode,
				progress: {
					completedTopics: completedTopicCount(),
					completedTopicIds: data.days
						.flatMap((day) => day.topics)
						.filter((topic) => getTopicProgress(topic.id).mcComplete)
						.map((topic) => topic.id),
					advancedTopics: data.days
						.flatMap((day) => day.topics)
						.filter((topic) => getTopicProgress(topic.id).advancedComplete)
						.length,
					finalCompleted: currentJourney.finalProgress.completed,
					finalScore: currentJourney.finalProgress.score,
				},
			})
			.catch((error) => showToast(error.message));
	}

	function applyPartyState(state) {
		if (!state || typeof state !== "object") return;
		if (state.view === "practice" && state.topicId) {
			openTopic(
				state.topicId,
				state.mode === "advanced" ? "advanced" : "multiple-choice",
				false,
			);
			questionIndex = Number.isInteger(state.questionIndex)
				? Math.min(
						state.questionIndex,
						getTopic(state.topicId)?.topic.questions.length - 1 || 0,
					)
				: 0;
			renderTopicQuestion();
			return;
		}
		if (state.view === "final") {
			startFinal(false);
			finalIndex = Number.isInteger(state.finalIndex)
				? Math.min(state.finalIndex, data.finalQuestions.length - 1)
				: 0;
			renderFinalQuestion();
			return;
		}
		if (state.dayId) openDay(state.dayId, false);
		else {
			setView("graph");
			resetGraphView();
		}
	}

	function createJourney() {
		try {
			const id = makeJourneyId();
			const journey = normalizeJourney({
				id,
			});
			startJourney(journey);
			playMindgraphSound("start");
		} catch (error) {
			console.error("Could not create a Mindgraph journey:", error);
			showToast("Could not create a journey. Please try again.");
		}
	}

	function resumeJourney() {
		const code = elements.resumeCodeInput.value.trim().toUpperCase();
		const journey = readJourneys().find((item) => item.id === code);
		if (!journey) {
			elements.resumeError.textContent = "No journey was found with that code.";
			return;
		}
		elements.resumeDialog.close();
		startJourney(journey);
		playMindgraphSound("start");
		showToast("Journey restored.");
	}

	function refreshMindgraphDevContext(status = "") {
		window.dispatchEvent(
			new CustomEvent("quizhub:dev-menu-context-change", {
				detail: {
					mindgraphJourneyActive: Boolean(currentJourney),
					mindgraphSavedJourneyCount: readJourneys().length,
					status,
				},
			}),
		);
	}

	function applyDevProgressChange() {
		saveCurrentJourney();
		updateProgress();
		renderGraph();
		if (!elements.graphView.hidden && activeDayId) {
			openDay(activeDayId, false);
		}
		syncPartyProgress();
	}

	window.addEventListener("quizhub:dev-menu-context-request", (event) => {
		event.detail.mindgraphJourneyActive = Boolean(currentJourney);
		event.detail.mindgraphSavedJourneyCount = readJourneys().length;
	});

	window.addEventListener("quizhub:dev-menu-action", (event) => {
		const { action, value } = event.detail;
		if (typeof action !== "string" || !action.startsWith("mindgraph-")) return;
		if (action === "mindgraph-delete-journeys") {
			const savedCount = readJourneys().length;
			if (
				!window.confirm(`Delete all ${savedCount} saved Mindgraph journeys?`)
			) {
				refreshMindgraphDevContext("Deletion cancelled.");
				return;
			}
			try {
				localStorage.removeItem(storageKey);
				showToast("All saved Mindgraph journeys were deleted.");
				refreshMindgraphDevContext("Saved journeys deleted.");
			} catch (error) {
				console.error("Could not delete saved Mindgraph journeys:", error);
				refreshMindgraphDevContext("Could not delete saved journeys.");
			}
			return;
		}
		if (action === "mindgraph-preview-completion") {
			if (partyMode) {
				showToast("Exit multiplayer before previewing the completion screen.");
				refreshMindgraphDevContext(
					"Exit multiplayer to preview the end screen.",
				);
				return;
			}
			elements.entryScreen.hidden = true;
			elements.journeyScreen.hidden = false;
			elements.guestSessionView.hidden = true;
			elements.graphView.hidden = true;
			elements.practiceView.hidden = true;
			elements.finalView.hidden = true;
			elements.saveButton.hidden = true;
			showFinalCompletion({ score: 8, maxScore: 10 });
			refreshMindgraphDevContext("Completion screen preview opened.");
			return;
		}
		if (!currentJourney) {
			refreshMindgraphDevContext("Start or resume a journey first.");
			return;
		}
		if (action === "mindgraph-unlock-final") {
			for (const topic of data.days.flatMap((day) => day.topics)) {
				currentJourney.topicProgress[topic.id] = {
					...getTopicProgress(topic.id),
					mcComplete: true,
					mcScore: topic.questions.length,
				};
			}
			applyDevProgressChange();
			if (!elements.graphView.hidden) revealFinalPracticeCard();
			showToast("Final practice unlocked.");
			refreshMindgraphDevContext("Final practice unlocked.");
			return;
		}
		if (action === "mindgraph-complete-day") {
			const day = data.days.find((item) => item.id === value);
			if (!day) {
				refreshMindgraphDevContext("Choose a valid lecture day.");
				return;
			}
			for (const topic of day.topics) {
				currentJourney.topicProgress[topic.id] = {
					...getTopicProgress(topic.id),
					mcComplete: true,
					mcScore: topic.questions.length,
				};
			}
			applyDevProgressChange();
			showToast(`Day ${day.day} marked complete.`);
			refreshMindgraphDevContext(`Day ${day.day} marked complete.`);
		}
	});

	document.getElementById("newJourneyButton").addEventListener("click", () => {
		createJourney();
	});
	document.querySelectorAll(".title-action").forEach((button) => {
		button.addEventListener("pointerenter", playGraphMoveSound);
		button.addEventListener("focus", () => {
			if (button.matches(":focus-visible")) playGraphMoveSound();
		});
	});
	elements.musicToggle.addEventListener("click", toggleMindgraphMusic);
	elements.soundToggle.addEventListener("click", toggleMindgraphSound);
	window.addEventListener("quizhub:preferenceschange", () => {
		updateMindgraphMusicToggle();
		updateMindgraphSoundToggle();
	});
	window.QuizHubMusicPicker.attach({
		button: elements.musicPickerButton,
		isSoundEnabled: () => !soundEffectsAreMuted(),
		isMusicEnabled: () => !musicIsMuted(),
		onSelectionStart() {
			stopMindgraphQuizMusic();
		},
		onTrackSelected(shouldPlay, reshuffle, selection, useAlternateTrack9) {
			if (partyMode && (partyHost || partyController) && partyConnection) {
				sendCompetitionAction("host-display-music", {
					selection,
					reshuffle,
					useAlternateTrack9,
				}).catch((error) => showToast(error.message));
				return;
			}
			applyMindgraphQuizMusicSelection(
				shouldPlay,
				reshuffle,
				selection,
				useAlternateTrack9,
			);
		},
	});
	updateMindgraphMusicToggle();
	updateMindgraphSoundToggle();
	updateMindgraphAudioControls();
	updateMindgraphGoldStars();
	elements.invitePlayersButton.addEventListener("click", openGraphInviteLobby);
	elements.closeGraphPartyDialogButton.addEventListener("click", () => {
		elements.graphPartyDialog.close();
	});
	elements.graphPartyDialog.addEventListener("close", () => {
		elements.multiplayerHome.append(elements.multiplayerSection);
	});
	document
		.getElementById("hostMindgraphButton")
		.addEventListener("click", () => {
			playMindgraphSound("popupOpen");
			partyUsesCurrentJourney =
				elements.graphPartyDialog.open &&
				!elements.journeyScreen.hidden &&
				!elements.graphView.hidden;
			if (partyUsesCurrentJourney) {
				elements.multiplayerChoice.hidden = true;
				elements.multiplayerSession.hidden = false;
				elements.startMindgraphSession.hidden = true;
				elements.multiplayerStatus.textContent =
					"Creating a room for your current journey…";
			}
			elements.singleplayerActions.hidden = true;
			elements.multiplayerChoice.hidden = true;
			void hostMindgraphSession();
		});
	document
		.getElementById("joinMindgraphButton")
		.addEventListener("click", () => {
			playMindgraphSound("popupOpen");
			elements.singleplayerActions.hidden = true;
			elements.multiplayerChoice.hidden = true;
			elements.multiplayerJoinForm.hidden = false;
			elements.multiplayerCodeInput.focus();
		});
	document
		.getElementById("cancelMultiplayerJoin")
		.addEventListener("click", () => {
			elements.multiplayerJoinForm.hidden = true;
			elements.multiplayerChoice.hidden = false;
		});
	elements.multiplayerJoinForm.addEventListener("submit", joinMindgraphSession);
	elements.startMindgraphSession.addEventListener("click", () => {
		partyConnection
			?.send({
				type: "launch",
				code: partyRoomCode,
				category: "Mindgraph",
				quiz: "session",
			})
			.catch((error) => showToast(error.message));
	});
	elements.guestSuggestionForm?.addEventListener("submit", (event) => {
		event.preventDefault();
		const text = elements.guestSuggestionInput.value.trim();
		if (!text) return;
		partyConnection
			?.send({
				type: "mindgraph-suggestion",
				code: partyRoomCode,
				text,
			})
			.then(() => {
				elements.guestSuggestionInput.value = "";
				elements.guestSessionStatus.textContent =
					"Suggestion sent to the host.";
			})
			.catch((error) => showToast(error.message));
	});
	document
		.getElementById("mindgraphBack")
		.addEventListener("click", handleMindgraphBack);
	document
		.getElementById("resumeJourneyButton")
		.addEventListener("click", () => {
			elements.resumeError.textContent = "";
			openMindgraphDialog(elements.resumeDialog);
		});
	elements.resumeDialog.addEventListener("close", () =>
		playMindgraphSound("popupClose"),
	);
	elements.leaveQuizDialog.addEventListener("close", () =>
		playMindgraphSound("popupClose"),
	);
	elements.saveDialog.addEventListener("close", () =>
		playMindgraphSound("popupClose"),
	);
	elements.topicInsightsDialog.addEventListener("close", () =>
		playMindgraphSound("popupClose"),
	);
	document.querySelectorAll("[data-close-dialog]").forEach((button) => {
		button.addEventListener("click", () => {
			document.getElementById(button.dataset.closeDialog)?.close();
		});
	});
	elements.resumeForm.addEventListener("submit", (event) => {
		if (event.submitter?.value !== "default") return;
		event.preventDefault();
		void resumeJourney();
	});
	elements.saveButton.addEventListener("click", () => {
		saveCurrentJourney();
		elements.saveDialogCode.textContent = currentJourney.id;
		openMindgraphDialog(elements.saveDialog);
	});
	document.getElementById("graphCore").addEventListener("click", () => {
		if (allTopicsComplete()) {
			revealFinalPracticeCard();
			return;
		}
		closeActiveDay();
	});
	document
		.getElementById("beginFinalFromGraph")
		.addEventListener("click", () => {
			startFinal();
		});
	document
		.getElementById("closeFinalGraphCard")
		.addEventListener("click", closeFinalPracticeCard);
	document.getElementById("zoomOutButton").addEventListener("click", () => {
		zoomGraph(graphScale - 0.15);
	});
	document.getElementById("zoomInButton").addEventListener("click", () => {
		zoomGraph(graphScale + 0.15);
	});
	document.getElementById("resetGraphButton").addEventListener("click", () => {
		closeActiveDay();
	});
	elements.mindgraphCanvas.addEventListener(
		"wheel",
		(event) => {
			event.preventDefault();
			const rect = elements.mindgraphCanvas.getBoundingClientRect();
			const factor = event.deltaY > 0 ? 0.9 : 1.1;
			zoomGraph(
				graphScale * factor,
				event.clientX - rect.left,
				event.clientY - rect.top,
			);
		},
		{ passive: false },
	);
	elements.mindgraphCanvas.addEventListener("pointerdown", (event) => {
		if (event.target.closest("button")) return;
		graphDragMoved = false;
		dragStart = {
			clientX: event.clientX,
			clientY: event.clientY,
			panX: graphPanX,
			panY: graphPanY,
		};
		elements.mindgraphCanvas.classList.add("dragging");
		elements.mindgraphCanvas.setPointerCapture(event.pointerId);
	});
	elements.mindgraphCanvas.addEventListener("pointermove", (event) => {
		if (!dragStart) return;
		graphPanX = dragStart.panX + event.clientX - dragStart.clientX;
		graphPanY = dragStart.panY + event.clientY - dragStart.clientY;
		if (
			Math.abs(event.clientX - dragStart.clientX) > 4 ||
			Math.abs(event.clientY - dragStart.clientY) > 4
		) {
			graphDragMoved = true;
		}
		applyGraphTransform();
		playGraphMoveSound();
	});
	elements.mindgraphCanvas.addEventListener("pointerup", (event) => {
		if (!dragStart) return;
		dragStart = null;
		elements.mindgraphCanvas.classList.remove("dragging");
		elements.mindgraphCanvas.releasePointerCapture(event.pointerId);
	});
	elements.mindgraphCanvas.addEventListener("pointercancel", () => {
		dragStart = null;
		elements.mindgraphCanvas.classList.remove("dragging");
	});
	elements.mindgraphCanvas.addEventListener(
		"click",
		(event) => {
			if (
				!elements.finalGraphCard.hidden &&
				!elements.finalGraphCard.contains(event.target)
			) {
				event.preventDefault();
				event.stopPropagation();
				closeFinalPracticeCard();
				return;
			}
			if (event.target.closest("button, .graph-controls, .final-graph-card"))
				return;
			if (graphDragMoved) {
				graphDragMoved = false;
				return;
			}
			closeActiveDay();
		},
		true,
	);
	document
		.getElementById("practiceBackButton")
		.addEventListener("click", () => {
			if (partyMode && partyQuizActive) {
				openMindgraphDialog(elements.leaveQuizDialog);
				return;
			}
			openDay(activeDayId);
		});
	document.getElementById("finalBackButton").addEventListener("click", () => {
		openDay(activeDayId || data.days[0].id);
	});
	elements.hintButton.addEventListener("click", () => {
		if (partyQuizActive && partyQuestion?.partType === "written") {
			elements.hintBox.hidden = !elements.hintBox.hidden;
			elements.hintButton.textContent = elements.hintBox.hidden
				? "Show hint"
				: "Hide hint";
			return;
		}
		const found = getTopic(activeTopicId);
		if (!found) return;
		if (practiceMode === "advanced") {
			const part =
				found.topic.advanced.questions[questionIndex]?.parts[
					advancedPartIndex
				];
			elements.hintText.textContent =
				window.QuizHubMultiPart.getPartHint(part);
			elements.hintBox.hidden = false;
			return;
		}
		elements.hintText.textContent = found.topic.questions[questionIndex].hint;
		elements.hintBox.hidden = false;
	});
	elements.guestWrittenHintButton.addEventListener("click", () => {
		elements.guestWrittenHintBox.hidden = !elements.guestWrittenHintBox.hidden;
		elements.guestWrittenHintButton.textContent =
			elements.guestWrittenHintBox.hidden ? "Show hint" : "Hide hint";
	});
	elements.skipQuestionButton.addEventListener("click", () => {
		if (partyQuizActive) skipPartyQuestion();
		else skipTopicQuestion();
	});
	elements.guestSkipButton.addEventListener("click", skipPartyQuestion);
	elements.submitAnswerButton.addEventListener("click", () => {
		if (partyQuizActive && partyQuestion?.partType === "written") {
			submitPartyWrittenAnswer(
				elements.writtenAnswer,
				elements.submitAnswerButton,
			);
			return;
		}
		void submitTopicAnswer();
	});
	elements.nextQuestionButton.addEventListener("click", () => {
		if (partyQuizActive) {
			advanceMindgraphPartyQuestion();
			return;
		}
		nextTopicQuestion();
	});
	elements.guestAdvanceButton.addEventListener(
		"click",
		advanceMindgraphPartyQuestion,
	);
	document
		.getElementById("startAdvancedButton")
		.addEventListener("click", () => {
			openTopic(activeTopicId, "advanced");
		});
	elements.finalSubmitButton.addEventListener("click", () => {
		void submitFinalAnswer();
	});
	elements.skipFinalQuestionButton.addEventListener("click", skipFinalQuestion);
	elements.finalNextButton.addEventListener("click", nextFinalQuestion);
	document.getElementById("retryFinalButton").addEventListener("click", () => {
		currentJourney.finalProgress = {
			completed: false,
			score: 0,
			maxScore: 0,
			questionCount: data.finalQuestions.length,
		};
		saveCurrentJourney();
		startFinal();
	});
	elements.retryCompletedFinalButton.addEventListener("click", () => {
		currentJourney.finalProgress = {
			completed: false,
			score: 0,
			maxScore: 0,
			questionCount: data.finalQuestions.length,
		};
		saveCurrentJourney();
		startFinal();
	});
	elements.returnToMindgraphTitleButton.addEventListener(
		"click",
		returnToMindgraphTitle,
	);
	document.getElementById("returnGraphButton").addEventListener("click", () => {
		openDay(activeDayId || data.days[0].id);
	});

	bindCompetitionControls();
	if (partyMode) {
		startJourney(
			normalizeJourney({
				id: `MG-${partyRoomCode || "PARTY"}`,
			}),
		);
	} else {
		startTitleMusic();
		appearSoundTimer = window.setTimeout(() => {
			playMindgraphSound("appear");
		}, 1550);
		document.addEventListener(
			"pointerdown",
			() => {
				startTitleMusic();
			},
			{ once: true },
		);
	}
})();
