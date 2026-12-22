(function (root, factory) {
	const api = factory();
	if (typeof module === "object" && module.exports) module.exports = api;
	if (root) root.QuizHubDevScenes = api;
})(typeof window === "undefined" ? null : window, function () {
	"use strict";

	const quizCatalog = {
		CompArch: [
			{ id: "quiz1", label: "First Slides Practice", detail: "for Sept 23" },
			{ id: "test1", label: "Midterm Practice", detail: "for Oct 21" },
			{
				id: "binary-quiz",
				label: "Binary Practice",
				detail: "Standalone binary practice",
				external: "binary-quiz.html",
			},
			{
				id: "binary-quiz-2",
				label: "Binary Practice II",
				detail: "IEEE 754 single-precision practice",
				external: "binary-quiz-2.html",
			},
			{
				id: "hexadecimal-quiz",
				label: "Hexadecimal Practice",
				detail: "Standalone hexadecimal practice",
				external: "hexadecimal-quiz.html",
			},
			{ id: "quiz2", label: "5a & 5b Practice", detail: "for Nov 2" },
			{
				id: "quiz3",
				label: "Operating System Support Review",
				detail: "for Nov 11",
			},
			{
				id: "quiz4",
				label: "RISC Review",
				detail: "for Nov 25",
			},
			{
				id: "finalExam",
				label: "Final Exam Practice",
				detail: "for Dec 16",
				focusSections: [
					{ id: "OperatingSystemSupport", label: "Operating System Support" },
					{ id: "instructionPipelining", label: "Instruction Pipelining" },
					{ id: "RISC", label: "RISC Architecture" },
					{ id: "ParallelProcessing", label: "Parallel Processing" },
					{ id: "SuperscalarProcessors", label: "Superscalar Processors" },
					{ id: "MultiPart", label: "Multi-Part Questions" },
				],
			},
			{
				id: "finalNumbers",
				label: "Final Numbers Practice",
				detail: "Mixed binary, IEEE 754, and hexadecimal practice",
				external: "binary-quiz.html?finalNumbers=true",
			},
			{
				id: "formulereview",
				label: "Formulereview",
				detail: "Identify, explain, and apply computer architecture formulas",
				external: "formula-review.html",
			},
		],
		CloudComp: [
			{ id: "quiz1", label: "First Slides Practice", detail: "for Sept 24" },
			{ id: "quiz2", label: "Week 4 Slides Practice", detail: "for Oct 8" },
			{ id: "test1", label: "Midterm Practice", detail: "for Oct 22" },
			{
				id: "quiz3",
				label: "Advanced Cloud Security (SOC, SIEM & SOAR) Review",
				detail: "for Nov 12",
			},
			{
				id: "quiz4",
				label: "Cloud Databases Foundations Review",
				detail: "for Nov 26",
			},
			{
				id: "finalExam",
				label: "Final Exam Practice",
				detail: "for Dec 14",
				focusSections: [
					{
						id: "Week7_Thursday",
						label: "Cloud Databases Security Operations",
					},
					{ id: "Week8_Tuesday", label: "Cloud Databases Foundations" },
					{
						id: "Week9_Tuesday",
						label: "Multi Cloud Architecture Fundamentals",
					},
					{
						id: "Week9_Thursday",
						label: "Multi-Cloud Architecture Implementation & Operations",
					},
					{
						id: "Week10_Tuesday",
						label: "Cloud Data Engineering Foundations",
					},
					{
						id: "Week11_Thursday",
						label: "Cloud AI/ML Services",
					},
					{
						id: "Week12_Tuesday",
						label: "Cloud Governance and FinOps",
					},
					{ id: "MultiPart", label: "Multi-Part Questions" },
				],
			},
		],
		SocIndi: [
			{
				id: "reviewQuiz",
				label: "Exam 1 Quiz",
				detail: "Based on expected Exam 1 material",
			},
			{
				id: "review2Quiz",
				label: "Exam 2 Quiz",
				detail: "Based on expected Exam 2 material",
			},
			{
				id: "finalExam",
				label: "Final Exam Practice",
				detail: "Section-based final exam review",
				focusSections: [
					{ id: "chapter3", label: "Chapter 3" },
					{ id: "chapter22", label: "Chapter 22" },
					{ id: "chapter23", label: "Chapter 23" },
					{ id: "chapter24", label: "Chapter 24" },
				],
			},
			{
				id: "textbookQuiz",
				label: "Textbook Quiz",
				detail: "Based on textbook contents",
			},
		],
		CompGFX: [
			{ id: "test1", label: "Midterm Practice", detail: "for Oct 21" },
			{ id: "lautest", label: "Dr. Lau's Practice", detail: "for Midterm" },
			{
				id: "lautest2",
				label: "Dr. Lau's Final Practice",
				detail: "for Final",
			},
		],
		DataSci: [
			{ id: "test1", label: "Midterm Practice", detail: "for Oct 22" },
			{ id: "lautest", label: "Dr. Lau's Practice", detail: "for Midterm" },
			{
				id: "statisticsPractice",
				label: "Statistic Practice",
				detail: "Math-focused statistics review",
				partyMode: false,
				downloadable: false,
			},
		],
		SoftEngi: [
			{ id: "quiz1", label: "Lectures 1–6 Practice", detail: "for Oct 8" },
			{ id: "quiz2", label: "Lectures 6-7 Practice", detail: "for Nov 12" },
		],
		Assemb: [{ id: "Assembtest", label: "Test", detail: "for testing" }],
		AlgebraI: [{ id: "Algebratest", label: "Test", detail: "for testing" }],
		TopicAI: [{ id: "TopicAItest", label: "Test", detail: "for testing" }],
		GameProg: [{ id: "GameProgtest", label: "Test", detail: "for testing" }],
	};
	const categoryNames = {
		CompArch: "Computer Architecture",
		CloudComp: "Cloud Computing",
		SocIndi: "Tech Society and Indigenous People",
		CompGFX: "Computer Graphics",
		DataSci: "Data Science",
		SoftEngi: "Software Engineering",
		Assemb: "Intro Assembly Lang & Op Sys",
		AlgebraI: "Linear Algebra I",
		TopicAI: "Topics Artificial Intelligence",
		GameProg: "Game Programming",
		Criminal: "Introduction to Criminology",
	};
	const pageScenes = [
		{
			id: "mindgraph",
			label: "The Mindgraph",
			href: "mindgraph/mindgraph.html",
		},
		{ id: "party-join", label: "Party Join Screen", href: "party-join.html" },
		{ id: "party-lobby", label: "Party Lobby", href: "party-lobby.html" },
		{
			id: "win-passed",
			label: "Win Screen — Passed",
			href: "win.html",
			result: "passed",
		},
		{
			id: "win-failed",
			label: "Win Screen — Failed",
			href: "win.html",
			result: "failed",
		},
		{
			id: "perfect-win",
			label: "Perfect Score Win Screen",
			href: "perfect-win.html",
			result: "perfect",
		},
		{
			id: "party-win",
			label: "Party Win Screen",
			href: "party-win.html",
			result: "party",
		},
		{
			id: "secret-message",
			label: "Secret Message Screen",
			href: "secret-message.html?returnTo=index.html",
		},
		{
			id: "dev-menu",
			label: "Standalone Developer Menu",
			href: "dev-menu.html",
		},
	];

	function getSceneGroups() {
		const quizScenes = Object.entries(quizCatalog).flatMap(
			([category, quizzes]) =>
				quizzes.map((quiz) => ({
					id: `quiz:${category}:${quiz.id}`,
					label: `${categoryNames[category]} — ${quiz.label}`,
					category,
					quiz: quiz.id,
					...(quiz.external ? { href: quiz.external } : {}),
				})),
		);
		quizScenes.push({
			id: "quiz:MixedStudy:mixed",
			label: "Mixed Study — Sample Quiz",
			category: "MixedStudy",
			quiz: "mixed",
		});
		const groups = [
			{
				label: "Menu",
				scenes: [
					{ id: "main-menu", label: "Main Menu", href: "index.html" },
					{
						id: "options-menu",
						label: "Options Menu",
						href: "index.html",
					},
				],
			},
			{
				label: "Quizzes",
				scenes: quizScenes,
			},
			{ label: "Other Screens", scenes: pageScenes },
		];
		return groups.map((group) => ({ ...group, scenes: [...group.scenes] }));
	}

	function createResults(kind) {
		if (kind === "perfect") {
			const questionCount = 255;
			return {
				category: "DataSci",
				quizType: "test1",
				longestCombo: questionCount,
				total: questionCount,
				completed: true,
				partyMode: false,
				score: questionCount,
				history: Array.from({ length: questionCount }, (_, questionIndex) => ({
					question: `Sample perfect-run question ${questionIndex + 1}`,
					selected: "Data and information",
					correctAnswer: "Data and information",
					correct: true,
					questionIndex,
				})),
			};
		}
		const base = {
			category: "DataSci",
			quizType: "test1",
			longestCombo: 1,
			total: 2,
			completed: false,
			partyMode: false,
			history: [
				{
					question: "Sample question: What does data science study?",
					selected: "Data and information",
					correctAnswer: "Data and information",
					correct: true,
					questionIndex: 0,
				},
			],
		};
		if (kind === "failed") {
			base.history[0].correct = false;
			base.history[0].selected = "A different answer";
			base.score = 0;
		} else {
			base.history.push({
				question: "Sample question: Is this a preview?",
				selected: "No",
				correctAnswer: "Yes",
				correct: false,
				questionIndex: 1,
			});
			base.score = 1;
		}
		return base;
	}

	function makeTarget(scene, currentUrl) {
		const target = new URL(scene.href || "quiz.html", currentUrl);
		if (scene.id === "options-menu") {
			target.searchParams.set("devScene", "options");
		} else if (scene.id === "main-menu") {
			target.searchParams.delete("devScene");
		} else if (scene.id.startsWith("quiz:")) {
			target.searchParams.set("category", scene.category);
			target.searchParams.set("quiz", scene.quiz);
			if (scene.category === "MixedStudy") {
				target.searchParams.set(
					"mixedSources",
					JSON.stringify([{ category: "CompArch", quiz: "test1" }]),
				);
			}
		} else if (scene.result === "passed" || scene.result === "failed") {
			target.searchParams.set(
				"results",
				JSON.stringify(createResults(scene.result)),
			);
		} else if (scene.result === "perfect") {
			target.searchParams.set(
				"results",
				JSON.stringify(createResults("perfect")),
			);
		} else if (scene.result === "party") {
			window.sessionStorage.setItem(
				"lakeheadQuizResults",
				JSON.stringify({
					category: "DataSci",
					quizType: "test1",
					partyMode: true,
					partyCurrentPlayerId: "scene-player-1",
					partyPlayers: [
						{
							id: "scene-player-1",
							name: "Scene Player",
							color: "#e8505b",
							score: 4,
							longestCombo: 2,
						},
						{
							id: "scene-player-2",
							name: "Guest Player",
							color: "#3686e8",
							score: 3,
							longestCombo: 1,
						},
					],
				}),
			);
		}
		return target;
	}

	function navigate(sceneId, currentUrl = window.location.href) {
		const scene = getSceneGroups()
			.flatMap((group) => group.scenes)
			.find((entry) => entry.id === sceneId);
		if (!scene) throw new Error("Choose a valid scene to open.");
		const baseUrl = new URL(".", currentUrl);
		const target = makeTarget(scene, baseUrl);
		window.location.assign(target.href);
	}

	return { getSceneGroups, navigate, quizCatalog };
});
