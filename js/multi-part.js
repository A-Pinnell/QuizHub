(function (root, factory) {
	const shortAnswer =
		typeof module === "object" && module.exports
			? require("./short-answer.js")
			: root?.QuizHubShortAnswer;
	const api = factory(shortAnswer);
	if (typeof module === "object" && module.exports) module.exports = api;
	if (root) root.QuizHubMultiPart = api;
})(typeof window === "undefined" ? null : window, function (shortAnswer) {
	"use strict";

	function isQuestion(question) {
		return question?.interaction?.type === "multi-part";
	}

	function getPartMaximumPoints(part) {
		if (part?.type === "multiple-choice") return 1;
		if (part?.type === "written") return 3;
		throw new Error("A multi-part question has an unsupported part type.");
	}

	function shufflePartOptions(part, random = Math.random) {
		if (part?.type !== "multiple-choice") return part;
		const optionOrder = part.options.map((_, index) => index);
		for (let index = optionOrder.length - 1; index > 0; index--) {
			const swapIndex = Math.min(
				index,
				Math.max(0, Math.floor(random() * (index + 1))),
			);
			[optionOrder[index], optionOrder[swapIndex]] = [
				optionOrder[swapIndex],
				optionOrder[index],
			];
		}
		return {
			...part,
			options: optionOrder.map((index) => part.options[index]),
			correctIndex: optionOrder.indexOf(part.correctIndex),
		};
	}

	function getMaximumPoints(question) {
		if (!isQuestion(question) || !Array.isArray(question.interaction.parts)) {
			throw new Error("A multi-part question has no parts.");
		}
		return question.interaction.parts.reduce(
			(total, part) => total + getPartMaximumPoints(part),
			0,
		);
	}

	function getKeywordPoints(response, keywords) {
		const normalizedResponse = response
			.normalize("NFD")
			.replace(/\p{Diacritic}/gu, "")
			.toLowerCase();
		const matched = keywords.filter((keyword) => {
			const normalizedKeyword = keyword
				.normalize("NFD")
				.replace(/\p{Diacritic}/gu, "")
				.toLowerCase();
			return normalizedResponse.includes(normalizedKeyword);
		}).length;
		const coverage = matched / keywords.length;
		if (coverage >= 0.6) return 3;
		if (coverage >= 0.35) return 2;
		return matched > 0 ? 1 : 0;
	}

	function getPartHint(part) {
		if (part?.type !== "written") return "";
		const keywords = Array.isArray(part.keywords)
			? part.keywords
					.filter((keyword) => typeof keyword === "string")
					.map((keyword) => keyword.trim())
					.filter(Boolean)
			: [];
		if (keywords.length) {
			return `Key ideas to consider: ${keywords.slice(0, 3).join(", ")}.`;
		}
		return "State the main idea, then explain how or why it works.";
	}

	function gradePart(part, response) {
		if (part?.type === "multiple-choice") {
			const correct = response === part.correctIndex;
			return { points: correct ? 1 : 0, maxPoints: 1, correct };
		}
		if (part?.type === "written") {
			if (typeof response !== "string" || !shortAnswer) {
				throw new Error("A written response could not be evaluated.");
			}
			const points = Array.isArray(part.keywords) && part.keywords.length
				? getKeywordPoints(response, part.keywords)
				: shortAnswer.getShortAnswerPoints(response, part.answer);
			return { points, maxPoints: 3, correct: points === 3 };
		}
		throw new Error("A multi-part question has an unsupported part type.");
	}

	return {
		getMaximumPoints,
		getPartMaximumPoints,
		getPartHint,
		gradePart,
		isQuestion,
		shufflePartOptions,
	};
});
