(() => {
	"use strict";

	const $ = (id) => document.getElementById(id);
	const {
		formulas,
		getPracticeQuestions,
		questionsPerFormula,
		shuffleFormulas,
	} = window.QuizHubFormulaReview;
	const definitions = [
		...new Set(formulas.flatMap((formula) => formula.symbols.map((item) => item.meaning))),
	];
	const state = {
		formulaOrder: [...formulas],
		formulaIndex: 0,
		reviewMode: "full",
		phase: "identify",
		symbolIndex: 0,
		questionIndex: 0,
		partyRoundIndex: -1,
		score: 0,
		correctSteps: 0,
		incorrectAttempts: 0,
		awaitingContinue: false,
	};
	let partyRounds = [];
	let party = null;

	function currentFormula() {
		return state.formulaOrder[state.formulaIndex];
	}

	function currentQuestions() {
		return state.reviewMode === "questions-only"
			? getPracticeQuestions(currentFormula().id)
			: currentFormula().questions;
	}

	function rebuildPartyRounds() {
		partyRounds = state.formulaOrder.flatMap((formula, formulaIndex) =>
			state.reviewMode === "questions-only"
				? getPracticeQuestions(formula.id).map((_, questionIndex) => ({
						formulaIndex,
						phase: "questions",
						questionIndex,
					}))
				: [
						{ formulaIndex, phase: "identify" },
						...formula.symbols.map((_, symbolIndex) => ({
							formulaIndex,
							phase: "elements",
							symbolIndex,
						})),
						...formula.questions.map((_, questionIndex) => ({
							formulaIndex,
							phase: "questions",
							questionIndex,
						})),
					],
		);
	}
	rebuildPartyRounds();

	function show(screenId) {
		["setupScreen", "gameScreen", "resultsScreen"].forEach((id) => {
			$(id).classList.toggle("hidden", id !== screenId);
		});
	}

	function renderHeader() {
		$("score").textContent = state.score;
		$("correctSteps").textContent = state.correctSteps;
		$("incorrectAttempts").textContent = state.incorrectAttempts;
		$("formulaNumber").textContent = `${state.formulaIndex + 1} / ${formulas.length}`;
		$("formulaExpression").textContent = currentFormula().expression;
	}

	function renderFeedback(text, good, detail = "") {
		$("feedback").replaceChildren();
		$("feedback").textContent = text;
		$("feedback").className = `feedback ${good ? "good" : "bad"}`;
		if (!detail) return;
		const explanation = document.createElement("span");
		explanation.className = "formula-feedback-detail";
		explanation.textContent = ` ${detail}`;
		$("feedback").appendChild(explanation);
	}

	function setStage(phase, position) {
		$("stageBadge").textContent =
			phase === "identify"
				? "IDENTIFY FORMULA"
				: phase === "elements"
					? "IDENTIFY ELEMENTS"
					: "APPLY FORMULA";
		$("stageProgress").textContent = position;
	}

	function shuffle(items) {
		const shuffled = [...items];
		for (let index = shuffled.length - 1; index > 0; index -= 1) {
			const swapIndex = Math.floor(Math.random() * (index + 1));
			[shuffled[index], shuffled[swapIndex]] = [
				shuffled[swapIndex],
				shuffled[index],
			];
		}
		return shuffled;
	}

	function renderContinue(detail) {
		state.awaitingContinue = true;
		const content = $("stepContent");
		const button = document.createElement("button");
		button.type = "button";
		button.className = "formula-continue";
		button.textContent = "Continue →";
		button.addEventListener("click", advanceStep);
		content.appendChild(button);
		if (detail) {
			const explanation = document.createElement("p");
			explanation.className = "formula-answer-hint";
			explanation.textContent = detail;
			content.appendChild(explanation);
		}
	}

	function completeStep(message, detail = "", correct = true) {
		if (correct) {
			state.score += 100;
			state.correctSteps += 1;
		} else {
			state.incorrectAttempts += 1;
		}
		renderHeader();
		renderFeedback(message, correct);
		renderContinue(detail);
	}

	function renderIdentification() {
		setStage("identify", "ID");
		$("stepTitle").textContent = "Which formula is shown?";
		const form = document.createElement("form");
		const select = document.createElement("select");
		select.className = "formula-select";
		select.id = "formulaName";
		select.required = true;
		const placeholder = document.createElement("option");
		placeholder.value = "";
		placeholder.textContent = "Choose a formula";
		select.appendChild(placeholder);
		formulas.forEach((formula) => {
			const option = document.createElement("option");
			option.value = formula.id;
			option.textContent = formula.name;
			select.appendChild(option);
		});
		const submit = document.createElement("button");
		submit.type = "submit";
		submit.className = "formula-submit";
		submit.textContent = "Check Formula";
		form.append(select, submit);
		form.addEventListener("submit", (event) => {
			event.preventDefault();
			select.disabled = true;
			submit.disabled = true;
			const correct = select.value === currentFormula().id;
			completeStep(
				correct ? "Correct formula." : "Incorrect formula.",
				`Correct answer: ${currentFormula().name}`,
				correct,
			);
		});
		$("stepContent").appendChild(form);
	}

	function renderElement() {
		const formula = currentFormula();
		const element = formula.symbols[state.symbolIndex];
		setStage("elements", `${state.symbolIndex + 1} / ${formula.symbols.length}`);
		$("stepTitle").textContent = `What does “${element.symbol}” represent?`;
		const progress = document.createElement("p");
		progress.className = "formula-answer-hint";
		progress.textContent = "Match the formula elements from left to right.";
		$("stepContent").appendChild(progress);
		const choices = shuffle([
			element.meaning,
			...shuffle(definitions.filter((meaning) => meaning !== element.meaning)).slice(0, 3),
		]);
		const list = document.createElement("div");
		list.className = "formula-choice-list";
		choices.forEach((meaning) => {
			const button = document.createElement("button");
			button.type = "button";
			button.className = "formula-choice";
			button.textContent = meaning;
			button.addEventListener("click", () => {
				if (state.awaitingContinue) return;
				const correct = meaning === element.meaning;
				list.querySelectorAll("button").forEach((choice) => {
					choice.disabled = true;
					if (choice.textContent === element.meaning) {
						choice.classList.add("formula-choice-correct");
					}
					if (choice === button && !correct) {
						choice.classList.add("formula-choice-incorrect");
					}
				});
				completeStep(
					correct ? "Correct definition." : "Incorrect definition.",
					`${element.symbol} means: ${element.meaning}`,
					correct,
				);
			});
			list.appendChild(button);
		});
		$("stepContent").appendChild(list);
	}

	function renderPracticeQuestion() {
		const formula = currentFormula();
		const questions = currentQuestions();
		const question = questions[state.questionIndex];
		setStage(
			"questions",
			`${state.questionIndex + 1} / ${questions.length}`,
		);
		$("stepTitle").textContent = "Apply the formula";
		const form = document.createElement("form");
		const prompt = document.createElement("p");
		prompt.className = "formula-question-prompt";
		prompt.textContent = question.prompt;
		const input = document.createElement("input");
		input.className = "formula-answer";
		input.id = "formulaAnswer";
		input.type = "number";
		input.step = "any";
		input.inputMode = "decimal";
		input.required = true;
		input.setAttribute("aria-label", "Numerical answer");
		const hint = document.createElement("p");
		hint.className = "formula-answer-hint";
		hint.textContent = "Enter the numerical answer only; units appear with the solution.";
		const submit = document.createElement("button");
		submit.type = "submit";
		submit.className = "formula-submit";
		submit.textContent = "Check Answer";
		form.append(prompt, input, hint, submit);
		form.addEventListener("submit", (event) => {
			event.preventDefault();
			const answer = Number(input.value);
			if (!Number.isFinite(answer)) {
				renderFeedback("Enter a valid number.", false);
				return;
			}
			const tolerance = question.tolerance ?? 0.001;
			if (Math.abs(answer - question.answer) > tolerance) {
				state.incorrectAttempts += 1;
				$("incorrectAttempts").textContent = state.incorrectAttempts;
				renderFeedback("Not quite. Check your calculation and try again.", false);
				return;
			}
			input.disabled = true;
			submit.disabled = true;
			completeStep(`Correct — ${question.displayAnswer}.`, question.explanation);
		});
		$("stepContent").appendChild(form);
	}

	function renderStage() {
		renderHeader();
		$("stepContent").replaceChildren();
		$("feedback").textContent = "";
		$("feedback").className = "feedback";
		state.awaitingContinue = false;
		const phase = state.phase;
		if (phase === "identify") renderIdentification();
		else if (phase === "elements") renderElement();
		else renderPracticeQuestion();
	}

	function partyRound() {
		return partyRounds[state.partyRoundIndex];
	}

	function setPartyQuestionNumber(questionNumber) {
		state.partyRoundIndex = questionNumber;
		const round = partyRound();
		if (!round) return;
		state.formulaIndex = round.formulaIndex;
		state.phase = round.phase;
		state.symbolIndex = round.symbolIndex || 0;
		state.questionIndex = round.questionIndex || 0;
	}

	function createPartyQuestion() {
		const round = partyRound();
		const formula = currentFormula();
		const base = {
			badge: round.phase === "identify"
				? "IDENTIFY FORMULA"
				: round.phase === "elements"
					? `ELEMENT ${round.symbolIndex + 1}/${formula.symbols.length}`
					: "APPLY FORMULA",
			prompt: "",
			challenge: formula.expression,
		};
		if (round.phase === "identify") {
			const options = shuffle(formulas.map((item) => item.name));
			return {
				...base,
				prompt: "Which formula is shown?",
				answerKind: "choice",
				options,
				correctAnswer: formula.name,
			};
		}
		if (round.phase === "elements") {
			const element = formula.symbols[round.symbolIndex];
			const options = shuffle([
				element.meaning,
				...shuffle(definitions.filter((meaning) => meaning !== element.meaning)).slice(0, 3),
			]);
			return {
				...base,
				prompt: `What does ${element.symbol} represent?`,
				challenge: element.symbol,
				answerKind: "choice",
				options,
				correctAnswer: element.meaning,
			};
		}
		const question = currentQuestions()[round.questionIndex];
		return {
			...base,
			prompt: question.prompt,
			answerKind: "freeText",
			correctAnswer: String(question.answer),
			...(question.tolerance ? { tolerance: question.tolerance } : {}),
			displayAnswer: question.displayAnswer,
		};
	}

	function renderPartyQuestion(question) {
		const round = partyRound();
		if (!round) return;
		const formula = currentFormula();
		const questions = currentQuestions();
		$("stepContent").replaceChildren();
		$("feedback").textContent = "";
		$("feedback").className = "feedback";
		$("stageBadge").textContent = question.badge;
		$("stageProgress").textContent = `${round.phase === "identify" ? "ID" : round.phase === "elements"
			? `${round.symbolIndex + 1} / ${formula.symbols.length}`
			: `${round.questionIndex + 1} / ${questions.length}`}`;
		renderHeader();
		$("stepTitle").textContent = question.prompt;
		const challenge = document.createElement("p");
		challenge.className = "formula-question-prompt";
		challenge.textContent = question.challenge;
		$("stepContent").appendChild(challenge);

		if (question.answerKind === "choice" && round.phase === "identify") {
			const form = document.createElement("form");
			const select = document.createElement("select");
			select.className = "formula-select";
			select.required = true;
			const placeholder = document.createElement("option");
			placeholder.value = "";
			placeholder.textContent = "Choose a formula";
			select.appendChild(placeholder);
			question.options.forEach((optionText) => {
				const option = document.createElement("option");
				option.value = optionText;
				option.textContent = optionText;
				select.appendChild(option);
			});
			const submit = document.createElement("button");
			submit.type = "submit";
			submit.className = "formula-submit";
			submit.textContent = "Submit Selection";
			form.append(select, submit);
			form.addEventListener("submit", (event) => {
				event.preventDefault();
				if (select.value) party.sendAnswer(select.value);
			});
			$("stepContent").appendChild(form);
			disableHostDisplayAnswering();
			return;
		}

		if (question.answerKind === "choice") {
			const list = document.createElement("div");
			list.className = "formula-choice-list";
			question.options.forEach((optionText) => {
				const button = document.createElement("button");
				button.type = "button";
				button.className = "formula-choice";
				button.textContent = optionText;
				button.addEventListener("click", () => party.sendAnswer(optionText));
				list.appendChild(button);
			});
			$("stepContent").appendChild(list);
			disableHostDisplayAnswering();
			return;
		}

		const form = document.createElement("form");
		const input = document.createElement("input");
		input.className = "formula-answer";
		input.type = "number";
		input.step = "any";
		input.inputMode = "decimal";
		input.required = true;
		input.setAttribute("aria-label", "Numerical answer");
		const submit = document.createElement("button");
		submit.type = "submit";
		submit.className = "formula-submit";
		submit.textContent = "Submit Answer";
		form.append(input, submit);
		form.addEventListener("submit", (event) => {
			event.preventDefault();
			if (input.value && Number.isFinite(Number(input.value))) party.sendAnswer(input.value);
		});
		$("stepContent").appendChild(form);
		disableHostDisplayAnswering();
	}

	function disableHostDisplayAnswering() {
		if (!party?.isHostDisplay) return;
		$("stepContent").querySelectorAll("button, select, input").forEach((control) => {
			control.disabled = true;
		});
		const note = document.createElement("p");
		note.className = "formula-answer-hint";
		note.textContent = "The selected player answers on their device.";
		$("stepContent").appendChild(note);
	}

	function lockPartyAnswer() {
		$("stepContent").querySelectorAll("button, select, input").forEach((control) => {
			control.disabled = true;
		});
	}

	function handlePartyReveal(reveal, playerId) {
		const answer = reveal.answers.find((entry) => entry.playerId === playerId);
		if (answer?.correct) {
			state.correctSteps += 1;
		} else if (answer?.answer) {
			state.incorrectAttempts += 1;
		}
		state.score = answer?.score ?? state.score;
		renderHeader();
		renderFeedback(
			answer?.correct ? "Correct." : answer?.answer ? "Incorrect." : "No answer submitted.",
			answer?.correct === true,
		);
		$("partyNextButton").hidden = !party.canAdvance;
		$("partyNextButton").classList.toggle("hidden", !party.canAdvance);
	}

	function advanceStep() {
		if (!state.awaitingContinue) return;
		const formula = currentFormula();
		if (state.phase === "identify") {
			state.phase = "elements";
			state.symbolIndex = 0;
		} else if (state.phase === "elements") {
			state.symbolIndex += 1;
			if (state.symbolIndex >= formula.symbols.length) {
				state.phase = "questions";
				state.questionIndex = 0;
			}
		} else {
			state.questionIndex += 1;
			if (state.questionIndex >= currentQuestions().length) {
				state.formulaIndex += 1;
				if (state.formulaIndex >= formulas.length) {
					showResults();
					return;
				}
				state.phase = state.reviewMode === "questions-only" ? "questions" : "identify";
				state.questionIndex = 0;
			}
		}
		renderStage();
	}

	function showResults() {
		$("finalScore").textContent = state.score;
		$("finalFormulas").textContent = formulas.length;
		$("finalCorrectSteps").textContent = state.correctSteps;
		$("finalIncorrectAttempts").textContent = state.incorrectAttempts;
		show("resultsScreen");
	}

	function startReview() {
		state.reviewMode = $("reviewMode").value;
		state.formulaOrder = shuffleFormulas();
		rebuildPartyRounds();
		if (party) {
			party.start({
				gameType: "sequence",
				reviewMode: state.reviewMode,
				operation: "+",
				questions: partyRounds.length,
				timerLimit: 0,
				guide: false,
				decimal: false,
				formulaOrder: state.formulaOrder.map((formula) => formula.id),
			});
			return;
		}
		state.formulaIndex = 0;
		state.phase = state.reviewMode === "questions-only" ? "questions" : "identify";
		state.symbolIndex = 0;
		state.questionIndex = 0;
		state.score = 0;
		state.correctSteps = 0;
		state.incorrectAttempts = 0;
		show("gameScreen");
		renderStage();
	}

	function applyPartySettings(settings) {
		const formulaById = new Map(formulas.map((formula) => [formula.id, formula]));
		const formulaOrder = settings.formulaOrder;
		if (!["full", "questions-only"].includes(settings.reviewMode) ||
			!Array.isArray(formulaOrder) || formulaOrder.length !== formulas.length ||
			new Set(formulaOrder).size !== formulas.length ||
			!formulaOrder.every((formulaId) => formulaById.has(formulaId))) {
			throw new Error("The party received invalid Formulereview settings.");
		}
		state.reviewMode = settings.reviewMode;
		state.formulaOrder = formulaOrder.map((formulaId) => formulaById.get(formulaId));
		rebuildPartyRounds();
	}

	function exitToMenu() {
		window.location.href = "index.html";
	}

	$("startButton").addEventListener("click", startReview);
	$("againButton").addEventListener("click", startReview);
	$("exitSetup").addEventListener("click", exitToMenu);
	$("resultsMenuButton").addEventListener("click", exitToMenu);
	$("menuButton").addEventListener("click", () => {
		if (window.confirm("Leave this review and return to the menu?")) exitToMenu();
	});

	party = window.QuizHubProceduralParty.attach({
		kind: "formulereview",
		showHostDisplayQuestion: true,
		applySettings: applyPartySettings,
		beginGame: () => show("gameScreen"),
		createQuestion: createPartyQuestion,
		finishGame: showResults,
		onError: (message) => renderFeedback(message, false),
		onReveal: handlePartyReveal,
		renderQuestion: renderPartyQuestion,
		setAnswerLocked: lockPartyAnswer,
		setQuestionNumber: setPartyQuestionNumber,
	});
	if (party) {
		$("againButton").hidden = true;
		$("reviewMode").disabled = !party.isHost;
		$("partyNextButton").addEventListener("click", () => {
			$("partyNextButton").hidden = true;
			$("partyNextButton").classList.add("hidden");
			party.next();
		});
		$("exitSetup").addEventListener("click", () => party.leave());
		$("resultsMenuButton").addEventListener("click", () => party.leave());
		$("menuButton").addEventListener("click", () => party.leave());
	}
})();
