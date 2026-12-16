(function (root, factory) {
	const api = factory();
	if (typeof module === "object" && module.exports) module.exports = api;
	if (root) root.QuizHubFormulaReview = api;
})(typeof window === "undefined" ? null : window, function () {
	"use strict";

	const formulas = [
		{
			id: "cpu-time",
			name: "CPU Time equation",
			expression: "CPU Time = IC × CPI × τ",
			symbols: [
				{
					symbol: "CPU Time",
					meaning: "Total processor execution time required to run a program.",
				},
				{
					symbol: "IC",
					meaning: "Total number of machine instructions executed by the CPU.",
				},
				{
					symbol: "CPI",
					meaning: "Average number of clock cycles required for one instruction.",
				},
				{
					symbol: "τ",
					meaning: "Duration of one clock cycle; the reciprocal of clock frequency.",
				},
			],
			questions: [
				{
					prompt:
						"A program executes 5 instructions at 5 cycles per instruction. With a 1 ns clock cycle, what is its CPU time in ns?",
					answer: 25,
					displayAnswer: "25 ns",
					explanation: "5 × 5 × 1 ns = 25 ns.",
				},
			],
		},
		{
			id: "mips-rate",
			name: "MIPS Rate equation",
			expression: "MIPS Rate = f × IPC",
			symbols: [
				{
					symbol: "MIPS Rate",
					meaning: "Millions of instructions executed per second.",
				},
				{
					symbol: "f",
					meaning: "Processor clock frequency, expressed in MHz or GHz.",
				},
				{
					symbol: "IPC",
					meaning: "Average number of instructions executed per clock cycle.",
				},
			],
			questions: [
				{
					prompt:
						"A processor runs at 1 GHz and has an IPC of 0.2. What is its MIPS rate? Convert GHz to MHz first.",
					answer: 200,
					displayAnswer: "200 MIPS",
					explanation: "1 GHz = 1000 MHz; 1000 × 0.2 = 200 MIPS.",
				},
			],
		},
		{
			id: "sequential-time",
			name: "Sequential Execution Time",
			expression: "T_sequential = n × k",
			symbols: [
				{
					symbol: "T_sequential",
					meaning: "Total clock cycles to execute instructions one at a time.",
				},
				{
					symbol: "n",
					meaning: "Total number of instructions in the sequence.",
				},
				{
					symbol: "k",
					meaning: "Number of stages in the instruction pipeline.",
				},
			],
			questions: [
				{
					prompt: "How many cycles are needed sequentially for n = 5 and k = 5?",
					answer: 25,
					displayAnswer: "25 cycles",
					explanation: "T_sequential = 5 × 5 = 25 cycles.",
				},
			],
		},
		{
			id: "ideal-pipeline-time",
			name: "Ideal Pipelined Execution Time",
			expression: "T_pipeline = k + n − 1",
			symbols: [
				{
					symbol: "T_pipeline",
					meaning: "Total cycles for ideal pipelined execution of the instruction sequence.",
				},
				{
					symbol: "k",
					meaning: "Number of stages in the instruction pipeline.",
				},
				{
					symbol: "n",
					meaning: "Total number of instructions in the sequence.",
				},
				{
					symbol: "1",
					meaning: "Adjustment for filling the pipeline before one instruction completes each following cycle.",
				},
			],
			questions: [
				{
					prompt:
						"An ideal 5-stage pipeline executes 5 instructions. How many clock cycles does it take?",
					answer: 9,
					displayAnswer: "9 cycles",
					explanation: "T_pipeline = 5 + 5 − 1 = 9 cycles.",
				},
			],
		},
		{
			id: "ideal-pipeline-speedup",
			name: "Ideal Pipeline Speedup",
			expression:
				"S = T_sequential / T_pipeline = (n × k) / (k + n − 1)",
			symbols: [
				{
					symbol: "S",
					meaning: "Ideal pipeline speedup compared with sequential execution.",
				},
				{
					symbol: "T_sequential",
					meaning: "Total clock cycles to execute instructions one at a time.",
				},
				{
					symbol: "T_pipeline",
					meaning: "Total cycles for ideal pipelined execution of the instruction sequence.",
				},
				{
					symbol: "n",
					meaning: "Total number of instructions in the sequence.",
				},
				{
					symbol: "k",
					meaning: "Number of stages in the instruction pipeline.",
				},
				{
					symbol: "1",
					meaning: "Adjustment for filling the pipeline before one instruction completes each following cycle.",
				},
			],
			questions: [
				{
					prompt:
						"For n = 5 instructions and k = 5 stages, what is the ideal pipeline speedup? Round to two decimal places.",
					answer: 25 / 9,
					tolerance: 0.02,
					displayAnswer: "2.78×",
					explanation: "S = (5 × 5) / (5 + 5 − 1) = 25 / 9 ≈ 2.78×.",
				},
			],
		},
		{
			id: "maximum-pipeline-speedup",
			name: "Maximum Theoretical Pipeline Speedup",
			expression: "lim_(n → ∞) S_k = k",
			symbols: [
				{
					symbol: "n → ∞",
					meaning: "The number of instructions grows without limit.",
				},
				{
					symbol: "S_k",
					meaning: "Ideal speedup for a pipeline with k stages.",
				},
				{
					symbol: "k",
					meaning: "The pipeline depth and the limiting maximum speedup.",
				},
			],
			questions: [
				{
					prompt:
						"As the instruction count grows without limit, what is the maximum ideal speedup of a 5-stage pipeline?",
					answer: 5,
					displayAnswer: "5×",
					explanation: "The theoretical speedup limit is k, so it is 5×.",
				},
			],
		},
		{
			id: "stalled-pipeline-time",
			name: "Stalled Pipelined Execution Time",
			expression: "T_with_stalls = T_pipeline + d_stall = (k + n − 1) + d_stall",
			symbols: [
				{
					symbol: "T_with_stalls",
					meaning: "Pipelined execution time after adding cycles lost to stalls.",
				},
				{
					symbol: "T_pipeline",
					meaning: "Total cycles for ideal pipelined execution of the instruction sequence.",
				},
				{
					symbol: "d_stall",
					meaning: "Extra cycles inserted because of hazards, resource conflicts, or branch mispredictions.",
				},
				{
					symbol: "k",
					meaning: "Number of stages in the instruction pipeline.",
				},
				{
					symbol: "n",
					meaning: "Total number of instructions in the sequence.",
				},
				{
					symbol: "1",
					meaning: "Adjustment for filling the pipeline before one instruction completes each following cycle.",
				},
			],
			questions: [
				{
					prompt:
						"A 5-stage pipeline executes 5 instructions and has 2 stall cycles. What is the total execution time?",
					answer: 11,
					displayAnswer: "11 cycles",
					explanation: "(5 + 5 − 1) + 2 = 11 cycles.",
				},
			],
		},
		{
			id: "stalled-speedup",
			name: "Speedup with Stalls",
			expression:
				"S_stalled = T_sequential / T_with_stalls = (n × k) / ((k + n − 1) + d_stall)",
			symbols: [
				{
					symbol: "S_stalled",
					meaning: "Speedup achieved by the pipeline after accounting for stalls.",
				},
				{
					symbol: "T_sequential",
					meaning: "Total clock cycles to execute instructions one at a time.",
				},
				{
					symbol: "T_with_stalls",
					meaning: "Pipelined execution time after adding cycles lost to stalls.",
				},
				{
					symbol: "n",
					meaning: "Total number of instructions in the sequence.",
				},
				{
					symbol: "k",
					meaning: "Number of stages in the instruction pipeline.",
				},
				{
					symbol: "1",
					meaning: "Adjustment for filling the pipeline before one instruction completes each following cycle.",
				},
				{
					symbol: "d_stall",
					meaning: "Extra cycles inserted because of hazards, resource conflicts, or branch mispredictions.",
				},
			],
			questions: [
				{
					prompt:
						"For n = 5, k = 5, and d_stall = 2, what is the speedup with stalls? Round to two decimal places.",
					answer: 25 / 11,
					tolerance: 0.02,
					displayAnswer: "2.27×",
					explanation: "S_stalled = 25 / 11 ≈ 2.27×.",
				},
			],
		},
		{
			id: "time-sharing-speed",
			name: "Effective Computer Speed Per User",
			expression: "Effective Speed Per User = (1 / n) × Total System Capacity",
			symbols: [
				{
					symbol: "Effective Speed Per User",
					meaning: "Average computer speed or capacity available to one active user.",
				},
				{
					symbol: "n",
					meaning: "Number of active users simultaneously requesting compute service.",
				},
				{
					symbol: "Total System Capacity",
					meaning: "The full processor speed or performance capacity of the computer.",
				},
			],
			questions: [
				{
					prompt:
						"At 100% processor capacity, 10 users share the system equally. What percentage of total speed does each user receive?",
					answer: 10,
					displayAnswer: "10%",
					explanation: "Each user receives 1 / 10 = 10% of the total capacity.",
				},
			],
		},
		{
			id: "parallel-speedup-ratio",
			name: "Parallel Speedup Ratio",
			expression: "Speedup = Execution Time on 1 Core / Execution Time on N Cores",
			symbols: [
				{
					symbol: "Speedup",
					meaning: "Execution time on one core divided by execution time on N cores.",
				},
				{
					symbol: "Execution Time on 1 Core",
					meaning: "Time required to run the program on a single processor core.",
				},
				{
					symbol: "Execution Time on N Cores",
					meaning: "Time required to run the program on N processor cores.",
				},
			],
			questions: [
				{
					prompt:
						"A program takes 100 seconds on one core and 32.5 seconds on four cores. What is its speedup? Round to two decimal places.",
					answer: 100 / 32.5,
					tolerance: 0.02,
					displayAnswer: "3.08×",
					explanation: "Speedup = 100 / 32.5 ≈ 3.08×.",
				},
			],
		},
		{
			id: "amdahl-speedup",
			name: "Amdahl's Law Speedup",
			expression: "S(N) = 1 / (s + (1 − s) / N)",
			symbols: [
				{
					symbol: "S(N)",
					meaning: "Theoretical speedup when a program runs on N processor cores.",
				},
				{
					symbol: "1",
					meaning: "The whole program's execution time, represented as 100%.",
				},
				{
					symbol: "s",
					meaning: "Fraction of execution time that must run sequentially.",
				},
				{
					symbol: "1 − s",
					meaning: "Fraction of execution time that can be parallelized.",
				},
				{
					symbol: "N",
					meaning: "Number of available processor cores or units.",
				},
			],
			questions: [
				{
					prompt:
						"A program is 10% sequential and runs on 4 cores. What speedup does Amdahl's Law predict? Round to two decimal places.",
					answer: 1 / (0.1 + 0.9 / 4),
					tolerance: 0.02,
					displayAnswer: "3.08×",
					explanation: "S(4) = 1 / (0.10 + 0.90 / 4) ≈ 3.08×.",
				},
			],
		},
		{
			id: "amdahl-maximum-speedup",
			name: "Maximum Theoretical Amdahl Speedup",
			expression: "S_max = 1 / s   (as N → ∞)",
			symbols: [
				{
					symbol: "S_max",
					meaning: "Absolute upper limit on speedup, even with infinitely many cores.",
				},
				{
					symbol: "s",
					meaning: "Fraction of execution time that must run sequentially.",
				},
				{
					symbol: "N → ∞",
					meaning: "The number of processor cores grows without limit.",
				},
			],
			questions: [
				{
					prompt: "If 10% of a program is sequential, what is its maximum theoretical speedup?",
					answer: 10,
					displayAnswer: "10×",
					explanation: "S_max = 1 / 0.10 = 10×.",
				},
				{
					prompt: "If 25% of a program is sequential, what is its maximum theoretical speedup?",
					answer: 4,
					displayAnswer: "4×",
					explanation: "S_max = 1 / 0.25 = 4×.",
				},
			],
		},
	];

	const questionsPerFormula = 5;

	function createPracticeQuestion(prompt, answer, unit, explanation, tolerance = 0) {
		const displayValue = tolerance ? answer.toFixed(2) : String(answer);
		const suffix = unit === "%" || unit === "×" ? unit : ` ${unit}`;
		return {
			prompt,
			answer,
			...(tolerance ? { tolerance } : {}),
			displayAnswer: `${displayValue}${suffix}`,
			explanation,
		};
	}

	function generatePracticeQuestions(formula) {
		const q = createPracticeQuestion;
		switch (formula.id) {
			case "cpu-time":
				return [
					[4, 2, 1],
					[6, 3, 0.5],
					[8, 2, 1.5],
					[10, 4, 1],
					[12, 3, 2],
				].map(([instructions, cpi, cycleNs]) =>
					q(
						`A program executes ${instructions} instructions at ${cpi} cycles per instruction. With a ${cycleNs} ns clock cycle, what is its CPU time in ns?`,
						instructions * cpi * cycleNs,
						"ns",
						`${instructions} × ${cpi} × ${cycleNs} ns = ${instructions * cpi * cycleNs} ns.`,
					),
				);
			case "mips-rate":
				return [
					[500, 0.4],
					[800, 0.5],
					[1000, 0.7],
					[2000, 0.25],
					[2500, 0.6],
				].map(([frequencyMHz, ipc]) =>
					q(
						`A processor runs at ${frequencyMHz} MHz with an IPC of ${ipc}. What is its MIPS rate?`,
						frequencyMHz * ipc,
						"MIPS",
						`${frequencyMHz} MHz × ${ipc} instructions per cycle = ${frequencyMHz * ipc} MIPS.`,
					),
				);
			case "sequential-time":
				return [
					[3, 4],
					[4, 5],
					[6, 3],
					[8, 6],
					[10, 4],
				].map(([instructions, stages]) =>
					q(
						`How many cycles are needed sequentially for n = ${instructions} instructions and k = ${stages} stages?`,
						instructions * stages,
						"cycles",
						`T_sequential = ${instructions} × ${stages} = ${instructions * stages} cycles.`,
					),
				);
			case "ideal-pipeline-time":
				return [
					[3, 4],
					[4, 7],
					[5, 10],
					[6, 8],
					[8, 12],
				].map(([stages, instructions]) =>
					q(
						`An ideal ${stages}-stage pipeline executes ${instructions} instructions. How many clock cycles does it take?`,
						stages + instructions - 1,
						"cycles",
						`T_pipeline = ${stages} + ${instructions} − 1 = ${stages + instructions - 1} cycles.`,
					),
				);
			case "ideal-pipeline-speedup":
				return [
					[3, 3],
					[4, 5],
					[6, 4],
					[8, 5],
					[10, 6],
				].map(([instructions, stages]) => {
					const answer = (instructions * stages) / (stages + instructions - 1);
					return q(
						`For n = ${instructions} instructions and k = ${stages} stages, what is the ideal pipeline speedup? Round to two decimal places.`,
						answer,
						"×",
						`S = (${instructions} × ${stages}) / (${stages} + ${instructions} − 1) ≈ ${answer.toFixed(2)}×.`,
						0.02,
					);
				});
			case "maximum-pipeline-speedup":
				return [2, 3, 4, 6, 8].map((stages) =>
					q(
						`As the instruction count grows without limit, what is the maximum ideal speedup of a ${stages}-stage pipeline?`,
						stages,
						"×",
						`The theoretical speedup limit is k, so it is ${stages}×.`,
					),
				);
			case "stalled-pipeline-time":
				return [
					[3, 3, 1],
					[4, 5, 2],
					[6, 3, 3],
					[8, 4, 2],
					[10, 6, 4],
				].map(([instructions, stages, stalls]) => {
					const answer = stages + instructions - 1 + stalls;
					return q(
						`A ${stages}-stage pipeline executes ${instructions} instructions with ${stalls} stall cycles. What is the total execution time?`,
						answer,
						"cycles",
						`(${stages} + ${instructions} − 1) + ${stalls} = ${answer} cycles.`,
					);
				});
			case "stalled-speedup":
				return [
					[3, 3, 1],
					[4, 5, 2],
					[6, 4, 2],
					[8, 5, 3],
					[10, 6, 4],
				].map(([instructions, stages, stalls]) => {
					const answer = (instructions * stages) / (stages + instructions - 1 + stalls);
					return q(
						`For n = ${instructions}, k = ${stages}, and d_stall = ${stalls}, what is the speedup with stalls? Round to two decimal places.`,
						answer,
						"×",
						`S_stalled = (${instructions} × ${stages}) / ((${stages} + ${instructions} − 1) + ${stalls}) ≈ ${answer.toFixed(2)}×.`,
						0.02,
					);
				});
			case "time-sharing-speed":
				return [2, 4, 5, 8, 10].map((users) => {
					const answer = 100 / users;
					return q(
						`At 100% processor capacity, ${users} users share the system equally. What percentage of total speed does each user receive?`,
						answer,
						"%",
						`Each user receives 100% / ${users} = ${answer}% of the total capacity.`,
					);
				});
			case "parallel-speedup-ratio":
				return [
					[2, 60, 30],
					[4, 100, 40],
					[6, 120, 40],
					[8, 100, 25],
					[10, 150, 30],
				].map(([cores, singleCoreSeconds, parallelSeconds]) => {
					const answer = singleCoreSeconds / parallelSeconds;
					return q(
						`A program takes ${singleCoreSeconds} seconds on one core and ${parallelSeconds} seconds on ${cores} cores. What is its speedup?`,
						answer,
						"×",
						`Speedup = ${singleCoreSeconds} / ${parallelSeconds} = ${answer}×.`,
					);
				});
			case "amdahl-speedup":
				return [
					[0.1, 2],
					[0.2, 4],
					[0.25, 5],
					[0.3, 6],
					[0.4, 8],
				].map(([sequentialFraction, cores]) => {
					const answer = 1 / (sequentialFraction + (1 - sequentialFraction) / cores);
					const percentage = sequentialFraction * 100;
					return q(
						`A program is ${percentage}% sequential and runs on ${cores} cores. What speedup does Amdahl's Law predict? Round to two decimal places.`,
						answer,
						"×",
						`S(${cores}) = 1 / (${sequentialFraction} + ${(1 - sequentialFraction).toFixed(2)} / ${cores}) ≈ ${answer.toFixed(2)}×.`,
						0.02,
					);
				});
			case "amdahl-maximum-speedup":
				return [0.1, 0.2, 0.25, 0.4, 0.5].map((sequentialFraction) => {
					const answer = 1 / sequentialFraction;
					const percentage = sequentialFraction * 100;
					return q(
						`If ${percentage}% of a program is sequential, what is its maximum theoretical speedup?`,
						answer,
						"×",
						`S_max = 1 / ${sequentialFraction} = ${answer}×.`,
					);
				});
			default:
				return [];
		}
	}

	const practiceQuestions = new Map(
		formulas.map((formula) => [formula.id, generatePracticeQuestions(formula)]),
	);

	function getPracticeQuestions(formulaId) {
		return practiceQuestions.get(formulaId) || [];
	}

	function getFormulaById(id) {
		return formulas.find((formula) => formula.id === id) || null;
	}

	function shuffleFormulas(random = Math.random) {
		const shuffled = [...formulas];
		for (let index = shuffled.length - 1; index > 0; index -= 1) {
			const swapIndex = Math.floor(random() * (index + 1));
			[shuffled[index], shuffled[swapIndex]] = [
				shuffled[swapIndex],
				shuffled[index],
			];
		}
		return shuffled;
	}

	return {
		formulas,
		getFormulaById,
		getPracticeQuestions,
		questionsPerFormula,
		shuffleFormulas,
	};
});
