const statisticsPracticeNumber = (
	question,
	answer,
	section,
	tolerance = 0,
	details = {},
) => ({
	q: question,
	a: [String(answer)],
	c: 0,
	interaction: { type: "numeric-answer", section, tolerance, ...details },
});
const statisticsPracticeMedian = (values) => {
	const middle = Math.floor(values.length / 2);
	return values.length % 2
		? values[middle]
		: (values[middle - 1] + values[middle]) / 2;
};
const statisticsPracticeQuartiles = (values) => {
	const middle = values.length / 2;
	const lower = values.slice(0, middle);
	const upper = values.slice(Math.ceil(values.length / 2));
	return {
		q1: statisticsPracticeMedian(lower),
		median: statisticsPracticeMedian(values),
		q3: statisticsPracticeMedian(upper),
	};
};
const statisticsPracticeMeanQuestions = [
	{ type: "arithmetic", values: [4, 6, 8, 10, 12] },
	{ type: "arithmetic", values: [3, 5, 7, 9] },
	{ type: "arithmetic", values: [2, 4, 6, 8, 10, 12] },
	{ type: "arithmetic", values: [5, 5, 8, 10] },
	{ type: "arithmetic", values: [12, 15, 18, 21] },
	{ type: "geometric", values: [2, 8] },
	{ type: "geometric", values: [4, 16] },
	{ type: "geometric", values: [3, 12] },
	{ type: "geometric", values: [1, 9] },
	{ type: "geometric", values: [2, 18] },
].map(({ type, values }) => {
	const name = type === "arithmetic" ? "arithmetic" : "geometric";
	const answer =
		type === "arithmetic"
			? values.reduce((sum, value) => sum + value, 0) / values.length
			: Math.pow(
					values.reduce((product, value) => product * value, 1),
					1 / values.length,
				);
	return statisticsPracticeNumber(
		`Calculate the ${name} mean of ${values.join(", ")}. Enter the number.`,
		answer,
		"central-tendency",
	);
});
const statisticsPracticeCentralQuestions = [
	{ type: "median", values: [1, 3, 5, 7, 9] },
	{ type: "median", values: [2, 4, 8, 10] },
	{ type: "median", values: [11, 13, 15, 17, 19, 21, 23] },
	{ type: "median", values: [4, 6, 8, 10, 12, 14] },
	{ type: "median", values: [3, 3, 6, 9, 12] },
	{ type: "mode", values: [2, 3, 3, 4, 5] },
	{ type: "mode", values: [1, 1, 1, 4, 7] },
	{ type: "mode", values: [5, 6, 6, 8, 9, 6] },
	{ type: "mode", values: [10, 12, 12, 14, 16] },
	{ type: "mode", values: [2, 4, 4, 4, 6, 8, 8] },
].map(({ type, values }) => {
	if (type === "median") {
		const sorted = [...values].sort((left, right) => left - right);
		return statisticsPracticeNumber(
			`Find the median of ${sorted.join(", ")}. Enter the number.`,
			statisticsPracticeMedian(sorted),
			"central-tendency",
		);
	}
	const frequencies = new Map();
	values.forEach((value) =>
		frequencies.set(value, (frequencies.get(value) || 0) + 1),
	);
	const mode = [...frequencies].sort(
		(left, right) => right[1] - left[1] || left[0] - right[0],
	)[0][0];
	return statisticsPracticeNumber(
		`Find the mode of ${values.join(", ")}. Enter the number.`,
		mode,
		"central-tendency",
	);
});
const statisticsPracticeRangeQuestions = [
	[4, 7, 9, 12, 19],
	[2, 8, 11, 15],
	[-3, 0, 4, 9],
	[14, 18, 22, 30],
	[5, 5, 5, 5],
	[-10, -4, 0, 6],
	[1, 3, 7, 13, 21],
	[25, 30, 35, 40, 45],
	[-8, -2, 3, 12],
	[100, 105, 115, 130],
].map((values) =>
	statisticsPracticeNumber(
		`Calculate the range of ${values.join(", ")}. Enter the number.`,
		Math.max(...values) - Math.min(...values),
		"spread",
	),
);
const statisticsPracticeVarianceQuestions = [
	[1, 1, 3, 3],
	[2, 4, 6, 8],
	[5, 5, 5, 5],
	[0, 2, 4, 6],
	[3, 7, 11],
	[2, 2, 6, 6],
	[10, 12, 14, 16],
	[1, 2, 3, 4, 5],
	[4, 8, 12],
	[0, 0, 4, 4],
].map((values) => {
	const mean = values.reduce((sum, value) => sum + value, 0) / values.length;
	const variance =
		values.reduce((sum, value) => sum + (value - mean) ** 2, 0) / values.length;
	const answer = Math.round(variance * 100) / 100;
	return statisticsPracticeNumber(
		`Treat ${values.join(", ")} as the entire population. Calculate its variance and enter the answer rounded to 2 decimal places.`,
		answer,
		"spread",
		0.01,
	);
});
const statisticsPracticeDeviationQuestions = [
	[1, 1, 3, 3],
	[2, 4, 6, 8],
	[5, 5, 5, 5],
	[0, 2, 4, 6],
	[3, 7, 11],
	[2, 2, 6, 6],
	[10, 12, 14, 16],
	[1, 2, 3, 4, 5],
	[4, 8, 12],
	[0, 0, 4, 4],
].map((values) => {
	const mean = values.reduce((sum, value) => sum + value, 0) / values.length;
	const variance =
		values.reduce((sum, value) => sum + (value - mean) ** 2, 0) / values.length;
	const answer = Math.round(Math.sqrt(variance) * 100) / 100;
	return statisticsPracticeNumber(
		`Treat ${values.join(", ")} as the entire population. Calculate its standard deviation and enter the answer rounded to 2 decimal places.`,
		answer,
		"spread",
		0.01,
	);
});
const statisticsPracticeIqrQuestions = [
	[1, 2, 3, 4, 5, 6, 7, 8],
	[2, 4, 6, 8, 10, 12, 14, 16],
	[3, 5, 7, 9, 11, 13, 15, 17],
	[10, 20, 30, 40, 50, 60, 70, 80],
	[1, 3, 5, 7, 9, 11, 13, 15],
	[4, 5, 6, 7, 8, 9, 10, 11],
	[12, 14, 16, 18, 20, 22, 24, 26],
	[0, 2, 4, 6, 8, 10, 12, 14],
	[5, 10, 15, 20, 25, 30, 35, 40],
	[6, 9, 12, 15, 18, 21, 24, 27],
].map((values) => {
	const sorted = [...values].sort((left, right) => left - right);
	const { q1, q3 } = statisticsPracticeQuartiles(sorted);
	return statisticsPracticeNumber(
		`Using the median-of-halves method, calculate the IQR of ${sorted.join(", ")}. Enter Q3 - Q1.`,
		q3 - q1,
		"spread",
	);
});
const statisticsPracticeFrequencyQuestions = [
	{ values: [4, 4, 5, 6, 6, 6, 7], target: 6, relative: false },
	{ values: [1, 2, 2, 3, 4, 4, 4, 5], target: 4, relative: false },
	{ values: [3, 3, 3, 5, 5, 7], target: 3, relative: true },
	{ values: [0, 1, 1, 1, 2, 2, 3, 3, 3, 3], target: 3, relative: true },
	{ values: [10, 10, 12, 12, 12, 14], target: 10, relative: false },
	{ values: [2, 2, 4, 4, 4, 6, 8, 8], target: 8, relative: true },
	{ values: [5, 5, 5, 6, 7, 7, 8], target: 7, relative: false },
	{ values: [1, 1, 2, 3, 3, 3, 4, 4, 5, 5], target: 1, relative: true },
	{ values: [9, 10, 10, 11, 11, 11, 12], target: 11, relative: false },
	{ values: [2, 3, 3, 4, 4, 4, 5, 6], target: 2, relative: true },
].map(({ values, target, relative }) => {
	const frequency = values.filter((value) => value === target).length;
	const answer = relative
		? Math.round((frequency / values.length) * 10000) / 100
		: frequency;
	return statisticsPracticeNumber(
		relative
			? `In ${values.join(", ")}, what is the relative frequency of ${target} as a percentage? Enter the number without the % sign.`
			: `In ${values.join(", ")}, how many times does ${target} occur? Enter its frequency.`,
		answer,
		"frequency",
	);
});
const statisticsPracticeCorrelationQuestions = [
	{ x: [1, 2, 3, 4, 5], y: [2, 4, 6, 8, 10] },
	{ x: [1, 2, 3, 4, 5], y: [10, 8, 6, 4, 2] },
	{ x: [1, 2, 3, 4, 5], y: [1, 4, 2, 5, 3] },
	{ x: [2, 4, 6, 8], y: [3, 6, 9, 12] },
	{ x: [1, 2, 3, 4], y: [8, 6, 4, 2] },
	{ x: [1, 2, 3, 4, 5], y: [1, 2, 1, 2, 1] },
	{ x: [2, 4, 6, 8, 10], y: [5, 7, 9, 11, 13] },
	{ x: [1, 2, 3, 4, 5], y: [9, 7, 8, 6, 5] },
	{ x: [1, 2, 3, 4, 5], y: [3, 1, 4, 2, 5] },
	{ x: [1, 2, 3, 4, 5], y: [5, 4, 3, 2, 1] },
].map(({ x, y }) => {
	const meanX = x.reduce((sum, value) => sum + value, 0) / x.length;
	const meanY = y.reduce((sum, value) => sum + value, 0) / y.length;
	const numerator = x.reduce(
		(sum, value, index) => sum + (value - meanX) * (y[index] - meanY),
		0,
	);
	const denominator = Math.sqrt(
		x.reduce((sum, value) => sum + (value - meanX) ** 2, 0) *
			y.reduce((sum, value) => sum + (value - meanY) ** 2, 0),
	);
	const answer = Math.round((numerator / denominator) * 100) / 100;
	return statisticsPracticeNumber(
		`Calculate the Pearson correlation coefficient for x = ${x.join(", ")} and y = ${y.join(", ")}. Enter r rounded to 2 decimal places.`,
		answer,
		"correlation",
		0.01,
	);
});
const statisticsPracticeSkewnessQuestions = [
	[1, 2, 3, 4, 5, 6, 7, 8],
	[1, 2, 3, 4, 5, 6, 7, 10],
	[1, 2, 3, 4, 5, 6, 9, 10],
	[1, 2, 3, 4, 5, 8, 9, 10],
	[1, 2, 3, 4, 7, 8, 9, 10],
	[1, 2, 3, 6, 7, 8, 9, 10],
	[1, 2, 5, 6, 7, 8, 9, 10],
	[1, 4, 5, 6, 7, 8, 9, 10],
	[3, 4, 5, 6, 7, 8, 9, 10],
	[1, 1, 2, 3, 4, 5, 8, 10],
].map((values) => {
	const sorted = [...values].sort((left, right) => left - right);
	const { q1, median, q3 } = statisticsPracticeQuartiles(sorted);
	const answer = Math.round(((q3 + q1 - 2 * median) / (q3 - q1)) * 100) / 100;
	return statisticsPracticeNumber(
		`Using Bowley's skewness coefficient (Q3 + Q1 - 2 × median) / (Q3 - Q1) and the median-of-halves method, calculate the skewness of ${sorted.join(", ")}. Enter the result rounded to 2 decimal places.`,
		answer,
		"skewness",
		0.01,
	);
});
const statisticsPracticeNormalizationQuestions = [
	{ type: "min-max", value: 20, minimum: 10, maximum: 30 },
	{ type: "min-max", value: 15, minimum: 5, maximum: 25 },
	{ type: "min-max", value: 8, minimum: 0, maximum: 20 },
	{ type: "min-max", value: 42, minimum: 30, maximum: 50 },
	{ type: "min-max", value: 7, minimum: 2, maximum: 12 },
	{ type: "z-score", value: 80, mean: 70, standardDeviation: 5 },
	{ type: "z-score", value: 60, mean: 50, standardDeviation: 5 },
	{ type: "z-score", value: 12, mean: 20, standardDeviation: 4 },
	{ type: "z-score", value: 105, mean: 100, standardDeviation: 2 },
	{ type: "z-score", value: 3, mean: 5, standardDeviation: 4 },
].map((item) => {
	if (item.type === "min-max") {
		const answer =
			Math.round(
				((item.value - item.minimum) / (item.maximum - item.minimum)) * 100,
			) / 100;
		return statisticsPracticeNumber(
			`Using min-max normalization to [0, 1], normalize x = ${item.value} when the minimum is ${item.minimum} and maximum is ${item.maximum}. Enter the result rounded to 2 decimal places.`,
			answer,
			"normalized-data",
			0.01,
		);
	}
	const answer =
		Math.round(((item.value - item.mean) / item.standardDeviation) * 100) / 100;
	return statisticsPracticeNumber(
		`Using z-score normalization, calculate z for x = ${item.value}, mean = ${item.mean}, and standard deviation = ${item.standardDeviation}. Enter the result rounded to 2 decimal places.`,
		answer,
		"normalized-data",
		0.01,
	);
});
const statisticsPracticeRandomInteger = (minimum, maximum) =>
	Math.floor(Math.random() * (maximum - minimum + 1)) + minimum;
const statisticsPracticeRandomValues = (count, minimum = 1, maximum = 30) =>
	Array.from({ length: count }, () =>
		statisticsPracticeRandomInteger(minimum, maximum),
	);
const statisticsPracticeUniqueRandomValues = (count, minimum, maximum) => {
	const values = Array.from(
		{ length: maximum - minimum + 1 },
		(_, index) => minimum + index,
	);
	for (let index = 0; index < count; index++) {
		const swapIndex = statisticsPracticeRandomInteger(index, values.length - 1);
		[values[index], values[swapIndex]] = [values[swapIndex], values[index]];
	}
	return values.slice(0, count);
};
const statisticsPracticeRound = (value) => Math.round(value * 100) / 100;
const statisticsPracticeMean = (values) =>
	values.reduce((sum, value) => sum + value, 0) / values.length;
const statisticsPracticeCorrelation = (x, y) => {
	const meanX = statisticsPracticeMean(x);
	const meanY = statisticsPracticeMean(y);
	const covariance = x.reduce(
		(sum, value, index) => sum + (value - meanX) * (y[index] - meanY),
		0,
	);
	const denominator = Math.sqrt(
		x.reduce((sum, value) => sum + (value - meanX) ** 2, 0) *
			y.reduce((sum, value) => sum + (value - meanY) ** 2, 0),
	);
	return covariance / denominator;
};
const statisticsPracticeRandomQuestionFactories = {
	"central-tendency": [
		() => {
			const values = statisticsPracticeRandomValues(
				statisticsPracticeRandomInteger(4, 7),
				2,
				30,
			);
			const answer = statisticsPracticeRound(statisticsPracticeMean(values));
			return statisticsPracticeNumber(
				`Calculate the arithmetic mean of ${values.join(", ")}. Enter the answer rounded to 2 decimal places.`,
				answer,
				"central-tendency",
				0.011,
				{ template: "arithmetic-mean", values },
			);
		},
		() => {
			const base = statisticsPracticeRandomInteger(2, 12);
			const multiplier = [4, 9, 16][statisticsPracticeRandomInteger(0, 2)];
			const values = [base, base * multiplier];
			const answer = base * Math.sqrt(multiplier);
			return statisticsPracticeNumber(
				`Calculate the geometric mean of ${values.join(", ")}. Enter the number.`,
				answer,
				"central-tendency",
				0,
				{ template: "geometric-mean", values },
			);
		},
		() => {
			const values = statisticsPracticeRandomValues(
				statisticsPracticeRandomInteger(5, 8),
				1,
				40,
			).sort((left, right) => left - right);
			const answer = statisticsPracticeMedian(values);
			return statisticsPracticeNumber(
				`Find the median of ${values.join(", ")}. Enter the number.`,
				answer,
				"central-tendency",
				0,
				{ template: "median", values },
			);
		},
		() => {
			const mode = statisticsPracticeRandomInteger(1, 30);
			const values = [
				mode,
				mode,
				mode,
				...statisticsPracticeRandomValues(
					statisticsPracticeRandomInteger(4, 7),
					31,
					60,
				),
			].sort((left, right) => left - right);
			return statisticsPracticeNumber(
				`Find the mode of ${values.join(", ")}. Enter the number.`,
				mode,
				"central-tendency",
				0,
				{ template: "mode", values, target: mode },
			);
		},
	],
	spread: [
		() => {
			const values = statisticsPracticeRandomValues(
				statisticsPracticeRandomInteger(4, 8),
				-20,
				50,
			);
			const answer = Math.max(...values) - Math.min(...values);
			return statisticsPracticeNumber(
				`Calculate the range of ${values.join(", ")}. Enter the number.`,
				answer,
				"spread",
				0,
				{ template: "range", values },
			);
		},
		() => {
			const values = statisticsPracticeRandomValues(
				statisticsPracticeRandomInteger(4, 7),
				-15,
				35,
			);
			const mean = statisticsPracticeMean(values);
			const variance = statisticsPracticeRound(
				statisticsPracticeMean(values.map((value) => (value - mean) ** 2)),
			);
			return statisticsPracticeNumber(
				`Treat ${values.join(", ")} as the entire population. Calculate its variance and enter the answer rounded to 2 decimal places.`,
				variance,
				"spread",
				0.011,
				{ template: "population-variance", values },
			);
		},
		() => {
			const values = statisticsPracticeRandomValues(
				statisticsPracticeRandomInteger(4, 7),
				-15,
				35,
			);
			const mean = statisticsPracticeMean(values);
			const variance = statisticsPracticeMean(
				values.map((value) => (value - mean) ** 2),
			);
			const answer = statisticsPracticeRound(Math.sqrt(variance));
			return statisticsPracticeNumber(
				`Treat ${values.join(", ")} as the entire population. Calculate its standard deviation and enter the answer rounded to 2 decimal places.`,
				answer,
				"spread",
				0.011,
				{ template: "population-standard-deviation", values },
			);
		},
		() => {
			const values = statisticsPracticeRandomValues(8, -20, 50).sort(
				(left, right) => left - right,
			);
			const { q1, q3 } = statisticsPracticeQuartiles(values);
			return statisticsPracticeNumber(
				`Using the median-of-halves method, calculate the IQR of ${values.join(", ")}. Enter Q3 - Q1.`,
				q3 - q1,
				"spread",
				0,
				{ template: "iqr", values },
			);
		},
	],
	correlation: [
		() => {
			const x = [1, 2, 3, 4, 5];
			let y;
			let correlation;
			do {
				const slope =
					statisticsPracticeRandomInteger(1, 5) *
					(statisticsPracticeRandomInteger(0, 1) ? 1 : -1);
				const intercept = statisticsPracticeRandomInteger(-10, 10);
				y = x.map(
					(value) =>
						slope * value + intercept + statisticsPracticeRandomInteger(-4, 4),
				);
				correlation = statisticsPracticeCorrelation(x, y);
			} while (!Number.isFinite(correlation));
			const answer = statisticsPracticeRound(correlation);
			return statisticsPracticeNumber(
				`Calculate the Pearson correlation coefficient for x = ${x.join(", ")} and y = ${y.join(", ")}. Enter r rounded to 2 decimal places.`,
				answer,
				"correlation",
				0.011,
				{ template: "pearson-correlation", x, y },
			);
		},
	],
	frequency: [
		() => {
			const target = statisticsPracticeRandomInteger(1, 20);
			const values = [
				...Array.from(
					{ length: statisticsPracticeRandomInteger(2, 5) },
					() => target,
				),
				...statisticsPracticeRandomValues(
					statisticsPracticeRandomInteger(4, 8),
					21,
					40,
				),
			].sort((left, right) => left - right);
			const relative = Boolean(statisticsPracticeRandomInteger(0, 1));
			const frequency = values.filter((value) => value === target).length;
			const answer = relative
				? statisticsPracticeRound((frequency / values.length) * 100)
				: frequency;
			return statisticsPracticeNumber(
				relative
					? `In ${values.join(", ")}, what is the relative frequency of ${target} as a percentage? Enter the number without the % sign.`
					: `In ${values.join(", ")}, how many times does ${target} occur? Enter its frequency.`,
				answer,
				"frequency",
				relative ? 0.011 : 0,
				{
					template: relative ? "relative-frequency" : "frequency",
					values,
					target,
				},
			);
		},
	],
	skewness: [
		() => {
			const values = statisticsPracticeUniqueRandomValues(8, 1, 50).sort(
				(left, right) => left - right,
			);
			const { q1, median, q3 } = statisticsPracticeQuartiles(values);
			const answer = statisticsPracticeRound(
				(q3 + q1 - 2 * median) / (q3 - q1),
			);
			return statisticsPracticeNumber(
				`Using Bowley's skewness coefficient (Q3 + Q1 - 2 × median) / (Q3 - Q1) and the median-of-halves method, calculate the skewness of ${values.join(", ")}. Enter the result rounded to 2 decimal places.`,
				answer,
				"skewness",
				0.011,
				{ template: "bowley-skewness", values },
			);
		},
	],
	"normalized-data": [
		() => {
			const minimum = statisticsPracticeRandomInteger(-30, 10);
			const maximum = minimum + statisticsPracticeRandomInteger(10, 60);
			const value = statisticsPracticeRandomInteger(minimum, maximum);
			const answer = statisticsPracticeRound(
				(value - minimum) / (maximum - minimum),
			);
			return statisticsPracticeNumber(
				`Using min-max normalization to [0, 1], normalize x = ${value} when the minimum is ${minimum} and maximum is ${maximum}. Enter the result rounded to 2 decimal places.`,
				answer,
				"normalized-data",
				0.011,
				{
					template: "min-max-normalization",
					value,
					minimum,
					maximum,
				},
			);
		},
		() => {
			const mean = statisticsPracticeRandomInteger(-20, 50);
			const standardDeviation = statisticsPracticeRandomInteger(2, 15);
			const value =
				mean + statisticsPracticeRandomInteger(-4, 4) * standardDeviation;
			const answer = statisticsPracticeRound(
				(value - mean) / standardDeviation,
			);
			return statisticsPracticeNumber(
				`Using z-score normalization, calculate z for x = ${value}, mean = ${mean}, and standard deviation = ${standardDeviation}. Enter the result rounded to 2 decimal places.`,
				answer,
				"normalized-data",
				0.011,
				{
					template: "z-score",
					value,
					mean,
					standardDeviation,
				},
			);
		},
	],
};
const statisticsPracticeTemplates = Object.entries(
	statisticsPracticeRandomQuestionFactories,
).map(([section, factories]) => factories[0]());
const statisticsPracticeQuestions = [
	...new Map(
		statisticsPracticeTemplates.map((question) => [
			question.interaction.section,
			question,
		]),
	).values(),
];
const generateStatisticsPracticeQuestions = (count, sections) => {
	if (!Number.isInteger(count) || count < 1 || count > 1000) {
		throw new RangeError("Statistics practice supports 1 to 1000 questions.");
	}
	const enabledSections = [...new Set(sections)].filter(
		(section) => statisticsPracticeRandomQuestionFactories[section],
	);
	const availableFactories = enabledSections.flatMap((section) =>
		statisticsPracticeRandomQuestionFactories[section].map((factory) => ({
			section,
			factory,
		})),
	);
	if (!availableFactories.length) {
		throw new Error("Select at least one statistics practice topic.");
	}
	statisticsPracticePreviousSection = null;
	return Array.from({ length: count }, (_, index) => {
		const choices = availableFactories.filter(
			(choice) => choice.section !== statisticsPracticePreviousSection,
		);
		const nextChoices = choices.length ? choices : availableFactories;
		const choice =
			nextChoices[statisticsPracticeRandomInteger(0, nextChoices.length - 1)];
		statisticsPracticePreviousSection = choice.section;
		return choice.factory();
	});
};
let statisticsPracticePreviousSection = null;
window.QuizHubStatisticsPractice = {
	generateQuestions: generateStatisticsPracticeQuestions,
};

window.archiveBank = {
	DataSci: {
		test1: [
			// =========================
			// INTRODUCTION TO DATA SCIENCE
			// =========================

			{
				q: "What is essentially at the heart of the information revolution?",
				a: [
					"The collection and analysis of data",
					"The creation of video games",
					"The development of operating systems",
					"The invention of databases",
				],
				c: 0,
			},
			{
				q: "What is the ultimate goal of data science?",
				a: [
					"To gain knowledge and communicate conclusions drawn from data",
					"To store as much data as possible",
					"To replace all human decisions",
					"To create computer hardware",
				],
				c: 0,
			},
			{
				q: "Why does society need people who understand data science?",
				a: [
					"To make sense of data and visualize it for others",
					"To build only databases",
					"To replace computer programmers",
					"To create more data",
				],
				c: 0,
			},
			{
				q: "What problem does YouTube have when reviewing uploaded videos?",
				a: [
					"There is not enough human time and resources to review all videos",
					"Videos cannot be stored",
					"Users cannot upload videos",
					"Videos cannot contain advertisements",
				],
				c: 0,
			},
			{
				q: "How can data analysis help YouTube with videos?",
				a: [
					"By judging videos as appropriate or monetizable",
					"By deleting every uploaded video",
					"By converting videos into text",
					"By increasing video resolution",
				],
				c: 0,
			},
			{
				q: "According to the lecture, what is an important takeaway from the YouTube example?",
				a: [
					"Data analysis is always easy to get right",
					"There is not always a good technological solution to a social problem",
					"Humans should never review data",
					"All social problems can be solved with software",
				],
				c: 1,
			},
			{
				q: "Which of the following is an example of data?",
				a: [
					"Numbers and values",
					"Only computer programs",
					"Only databases",
					"Only written documents",
				],
				c: 0,
			},
			{
				q: "What is the singular form of data mentioned in the lecture?",
				a: ["Datum", "Datae", "Datas", "Daton"],
				c: 0,
			},
			{
				q: "Which of the following is listed as a source of data?",
				a: [
					"Measurements",
					"Keyboard drivers",
					"Logic gates",
					"Operating systems",
				],
				c: 0,
			},
			{
				q: "Which of the following is another source of data?",
				a: ["Transactions", "Compilers", "CPUs", "Monitors"],
				c: 0,
			},

			// =========================
			// TYPES OF DATA
			// =========================

			{
				q: "What are the two large categories that data tends to fall into?",
				a: [
					"Quantitative and categorical",
					"Binary and hexadecimal",
					"Text and binary",
					"Continuous and nominal",
				],
				c: 0,
			},
			{
				q: "What is quantitative data?",
				a: [
					"Numerical values that can be measured and ordered",
					"Values belonging to categories with no numbers",
					"Only text values",
					"Only Boolean values",
				],
				c: 0,
			},
			{
				q: "Which is an example of quantitative data?",
				a: ["Temperature", "Colour name", "University name", "Music genre"],
				c: 0,
			},
			{
				q: "What is categorical data?",
				a: [
					"Values normally belonging to the same category",
					"Numerical values that are always continuous",
					"Only measurements",
					"Values that must be calculated",
				],
				c: 0,
			},
			{
				q: "Which is an example of categorical data?",
				a: ["Music genre", "Temperature", "Distance", "Speed"],
				c: 0,
			},
			{
				q: "What are the two types of quantitative data discussed in the lecture?",
				a: [
					"Continuous and discrete",
					"Nominal and ordinal",
					"Binary and text",
					"Measured and categorical",
				],
				c: 0,
			},
			{
				q: "What is continuous data?",
				a: [
					"Numerical values that are infinite along a range",
					"Countable values that are finite within a range",
					"Labels with no order",
					"Labels with an order",
				],
				c: 0,
			},
			{
				q: "Which is an example of continuous data?",
				a: [
					"Temperature of 22.25C",
					"Number of computers in a lab",
					"Number of fingers",
					"Population count",
				],
				c: 0,
			},
			{
				q: "What is discrete data?",
				a: [
					"Countable numerical values that are finite within a range",
					"Numerical values that are infinite along a range",
					"Labels with no order",
					"Text that represents categories",
				],
				c: 0,
			},
			{
				q: "Which is an example of discrete data?",
				a: [
					"Number of computers in a lab",
					"Speed of a car",
					"Temperature",
					"Distance",
				],
				c: 0,
			},
			{
				q: "What are the two types of categorical data discussed in the lecture?",
				a: [
					"Nominal and ordinal",
					"Continuous and discrete",
					"Binary and hexadecimal",
					"Text and numerical",
				],
				c: 0,
			},
			{
				q: "What is nominal data?",
				a: [
					"Values in categories with no order",
					"Values in categories with an ordering",
					"Infinite numerical values",
					"Finite numerical values",
				],
				c: 0,
			},
			{
				q: "Which is an example of nominal data?",
				a: ["Colour", "Letter grade", "Movie rating", "Sentiment level"],
				c: 0,
			},
			{
				q: "What is ordinal data?",
				a: [
					"Values in a category with an ordering",
					"Values in categories with no order",
					"Numerical values that are infinite",
					"Numerical values that are countable",
				],
				c: 0,
			},
			{
				q: "Which is an example of ordinal data?",
				a: ["Letter grades", "Country of birth", "Colour", "University name"],
				c: 0,
			},

			// =========================
			// DATA REPRESENTATION
			// =========================

			{
				q: "How can data be represented by humans?",
				a: [
					"Writing, drawings, speech, and body language",
					"Only binary numbers",
					"Only databases",
					"Only computer files",
				],
				c: 0,
			},
			{
				q: "How is data represented by computers?",
				a: [
					"Using bits and binary interpretation",
					"Using only decimal numbers",
					"Using only text",
					"Using only images",
				],
				c: 0,
			},
			{
				q: "Where can data be located according to the lecture?",
				a: [
					"In memory and in files",
					"Only in RAM",
					"Only in databases",
					"Only in cloud services",
				],
				c: 0,
			},
			{
				q: "What is the basic representation of data in computers?",
				a: ["Bits", "Pixels", "Characters", "Files"],
				c: 0,
			},
			{
				q: "What is the interpretation of computer data based on?",
				a: ["Binary", "Decimal only", "Hexadecimal only", "ASCII only"],
				c: 0,
			},
			{
				q: "What is the decimal value of binary 0110?",
				a: ["4", "5", "6", "7"],
				c: 2,
			},
			{
				q: "What is hexadecimal A equal to in decimal?",
				a: ["8", "9", "10", "11"],
				c: 2,
			},
			{
				q: "What is hexadecimal F equal to in decimal?",
				a: ["13", "14", "15", "16"],
				c: 2,
			},
			{
				q: "What is ASCII used for?",
				a: [
					"Converting numbers to characters",
					"Compressing images",
					"Storing databases",
					"Creating binary files",
				],
				c: 0,
			},
			{
				q: "What does Unicode provide compared to ASCII?",
				a: [
					"More characters, including other languages, math symbols, and emoji",
					"Fewer characters using less storage",
					"Only numbers",
					"Only English letters",
				],
				c: 0,
			},
			{
				q: "How are images represented according to the lecture?",
				a: ["As pixels", "As database tables", "As text only", "As XML tags"],
				c: 0,
			},
			{
				q: "What three colours are represented by the three bytes in the example?",
				a: [
					"Red, green, and blue",
					"Red, yellow, and blue",
					"Cyan, magenta, and yellow",
					"Black, white, and grey",
				],
				c: 0,
			},
			{
				q: "How can the RGB colour value 79, 38, 131 be represented?",
				a: ["#4F2683", "#793813", "#4F8313", "#26834F"],
				c: 0,
			},

			// =========================
			// FILE FORMATS
			// =========================

			{
				q: "Which three types of file formats are discussed in the lecture?",
				a: [
					"Text, binary, and XML",
					"JPEG, PNG, and GIF",
					"RAM, ROM, and CPU",
					"ASCII, RGB, and HTML",
				],
				c: 0,
			},
			{
				q: "How are text files commonly encoded?",
				a: [
					"ASCII, UTF, or Unicode",
					"RGB only",
					"Binary images only",
					"XML only",
				],
				c: 0,
			},
			{
				q: "What can invisible characters in text files represent?",
				a: [
					"Spaces and line breaks",
					"Colours and pixels",
					"Database tables",
					"CPU instructions only",
				],
				c: 0,
			},
			{
				q: "What is a characteristic of binary files?",
				a: [
					"They define their own format or encoding",
					"They are always human readable",
					"They only contain text",
					"They cannot store images",
				],
				c: 0,
			},
			{
				q: "Which is an advantage of binary files?",
				a: [
					"They can store data more compactly",
					"They are easier for humans to read",
					"They always use more storage",
					"They are not specific to programs",
				],
				c: 0,
			},
			{
				q: "Which is a disadvantage of binary files?",
				a: [
					"They are harder for humans to read and program",
					"They require no special format",
					"They always use less processing time",
					"They cannot store data",
				],
				c: 0,
			},
			{
				q: "Which is an example of a binary file?",
				a: ["PNG image", "Plain text document", "XML document", "ASCII text"],
				c: 0,
			},
			{
				q: "What is XML?",
				a: [
					"A text file format that is both human and machine readable",
					"A binary-only format",
					"A type of processor",
					"A type of database hardware",
				],
				c: 0,
			},
			{
				q: "What is one advantage of XML?",
				a: [
					"It can represent complex data objects",
					"It always requires less space than binary",
					"It cannot be read by humans",
					"It is not structured",
				],
				c: 0,
			},
			{
				q: "What is one disadvantage of XML?",
				a: [
					"It can require more space than binary or text files",
					"It cannot represent structured data",
					"It cannot be read by computers",
					"It cannot transport data",
				],
				c: 0,
			},

			// =========================
			// DATA PIPELINE
			// =========================

			{
				q: "What is the first stage of the data pipeline?",
				a: ["Collect or create", "Analyze", "Visualize", "Store"],
				c: 0,
			},
			{
				q: "Which stage of the data pipeline deals with invalid and untrusted data?",
				a: ["Validate", "Visualize", "Analyze", "Combine"],
				c: 0,
			},
			{
				q: "What is the purpose of cleaning data?",
				a: [
					"To fix or remove incorrect, broken, duplicate, or missing information",
					"To create more duplicate information",
					"To visualize the dataset",
					"To convert all data to binary",
				],
				c: 0,
			},
			{
				q: "Which stage removes unneeded and redundant data?",
				a: ["Filter", "Collect", "Visualize", "Analyze"],
				c: 0,
			},
			{
				q: "Which stage of the data pipeline involves putting data into storage?",
				a: ["Store", "Analyze", "Clean", "Collect"],
				c: 0,
			},
			{
				q: "Which stage combines data from different sources?",
				a: ["Combine", "Validate", "Filter", "Visualize"],
				c: 0,
			},
			{
				q: "Which stage is used to examine data and find useful information?",
				a: ["Analyze", "Store", "Collect", "Filter"],
				c: 0,
			},
			{
				q: "What is the final stage shown in the data pipeline?",
				a: ["Visualize", "Collect", "Validate", "Clean"],
				c: 0,
			},
			{
				q: "Which can provide data for the data pipeline?",
				a: [
					"Databases, sensors, measurements, and transactions",
					"Only CPUs",
					"Only text files",
					"Only cloud services",
				],
				c: 0,
			},
			{
				q: "What does data science focus on in this course?",
				a: [
					"Methods for analyzing data sets",
					"Building computer hardware",
					"Designing operating systems",
					"Creating databases only",
				],
				c: 0,
			},

			// DATASETS & DATA PREPARATION
			{
				q: "What are three problems that data science datasets can be used to solve?",
				a: [
					"Classification, regression, and clustering",
					"Sorting, searching, and compiling",
					"Encryption, compression, and networking",
					"Testing, debugging, and deployment",
				],
				c: 0,
			},
			{
				q: "What does a typical dataset contain besides features?",
				a: [
					"A class or output",
					"Only text",
					"A file extension",
					"A regular expression",
				],
				c: 0,
			},
			{
				q: "What is data preparation also called by data scientists?",
				a: [
					"Data wrangling",
					"Data compiling",
					"Data rendering",
					"Data modeling",
				],
				c: 0,
			},
			{
				q: "What is another term used for data preparation?",
				a: ["Data munging", "Data rendering", "Data indexing", "Data encoding"],
				c: 0,
			},
			{
				q: "What is another informal term for data preparation?",
				a: [
					"Data janitor work",
					"Data engineering",
					"Data mining",
					"Data processing",
				],
				c: 0,
			},
			{
				q: "Approximately what percentage of their time can data scientists spend collecting and preparing unruly digital data?",
				a: ["50% to 80%", "5% to 10%", "10% to 20%", "90% to 100%"],
				c: 0,
			},
			{
				q: "Why is data preparation necessary before exploring data?",
				a: [
					"The data may need to be cleaned and organized",
					"It automatically creates a machine learning model",
					"It converts all data into images",
					"It removes the need for analysis",
				],
				c: 0,
			},
			{
				q: "What can happen when data is copied and pasted from a web page or document?",
				a: [
					"The data can have an incomplete or irregular format",
					"The data always becomes perfectly formatted",
					"The data is automatically converted to binary",
					"The data is automatically analyzed",
				],
				c: 0,
			},
			{
				q: "What is one problem that can occur when pasting data into a spreadsheet?",
				a: [
					"All the data may be placed into one cell",
					"All the data is deleted",
					"The data becomes encrypted",
					"The spreadsheet becomes a database",
				],
				c: 0,
			},
			{
				q: "Why might editing a data file by hand be impractical?",
				a: [
					"The file could contain millions of lines",
					"The file may contain only one line",
					"The file cannot contain numbers",
					"The file is always encrypted",
				],
				c: 0,
			},

			// DATA CLEANING EXAMPLE
			{
				q: "In the wine spending example, what could be stored in the same cell?",
				a: [
					"The college name and amount spent on wine",
					"A password and username",
					"A date and file name",
					"A city and country",
				],
				c: 0,
			},
			{
				q: "What type of unwanted information can appear in a dataset?",
				a: ["Unwanted text", "Only numbers", "Only formulas", "Only headers"],
				c: 0,
			},
			{
				q: "What is another issue that can occur in a poorly prepared dataset?",
				a: [
					"Extra rows",
					"Automatic sorting",
					"Automatic validation",
					"Encrypted columns",
				],
				c: 0,
			},
			{
				q: "What kind of information may be missing from an incomplete dataset?",
				a: [
					"Required data values",
					"File extensions",
					"Computer programs",
					"Regular expressions",
				],
				c: 0,
			},
			{
				q: "What was an example of text that was incorrectly included with a value in the wine dataset?",
				a: ["A pound sign", "An HTML tag", "An IP address", "A comma"],
				c: 0,
			},
			{
				q: "What format can be used to separate fields using tabs?",
				a: ["TSV", "XML", "PNG", "MP3"],
				c: 0,
			},
			{
				q: "What does TSV stand for?",
				a: [
					"Tab-Separated Values",
					"Text-Structured Variables",
					"Typed Spreadsheet Values",
					"Table-Separated Variables",
				],
				c: 0,
			},
			{
				q: "What does CSV stand for?",
				a: [
					"Comma-Separated Values",
					"Computer-Separated Variables",
					"Categorical Structured Values",
					"Column-Sorted Values",
				],
				c: 0,
			},
			{
				q: "What can potentially be used to modify messy data automatically?",
				a: [
					"Regex or a program",
					"A video editor",
					"A graphics editor",
					"A media player",
				],
				c: 0,
			},
			{
				q: "When can editing a short data file by hand be reasonable?",
				a: [
					"When the file has around 30 lines",
					"When the file has 30 million lines",
					"When the file is encrypted",
					"When the file contains only images",
				],
				c: 0,
			},

			// REGULAR EXPRESSIONS
			{
				q: "What is a regular expression?",
				a: [
					"A language used to describe text patterns",
					"A database format",
					"A type of spreadsheet",
					"A programming language for graphics",
				],
				c: 0,
			},
			{
				q: "What does a regular expression describe?",
				a: [
					"A certain amount or pattern of text",
					"A computer's hardware",
					"A database schema",
					"A file's storage size",
				],
				c: 0,
			},
			{
				q: "What is required to use regular expressions?",
				a: [
					"A regular expression engine",
					"A graphics card",
					"A database server",
					"An XML file",
				],
				c: 0,
			},
			{
				q: "What does a regular expression engine do?",
				a: [
					"Processes expressions and attempts to match them to a string",
					"Converts images into pixels",
					"Stores data in a database",
					"Calculates averages",
				],
				c: 0,
			},
			{
				q: "Which programming language has a regular expression engine?",
				a: ["Python", "C#", "Swift", "Kotlin"],
				c: 0,
			},
			{
				q: "Which programming language has a regular expression engine?",
				a: ["Java", "C++", "JavaScript", "R"],
				c: 0,
			},
			{
				q: "Are regular expressions always completely compatible between different languages and tools?",
				a: [
					"No, they can use slightly different syntax",
					"Yes, they always use identical syntax",
					"Only in Python",
					"Only in Java",
				],
				c: 0,
			},
			{
				q: "What is one use of Regex in data preparation?",
				a: [
					"Identifying, cleaning, and transforming messy text",
					"Creating images",
					"Running databases",
					"Calculating hardware performance",
				],
				c: 0,
			},
			{
				q: "How can Regex help with data cleaning and standardization?",
				a: [
					"It can locate variations and standardize them",
					"It automatically creates new datasets",
					"It converts all data to images",
					"It deletes every text value",
				],
				c: 0,
			},
			{
				q: "What Regex concept can be used to find non-digit characters?",
				a: ["\\D", "\\s+", "\\d+", "\\W"],
				c: 0,
			},

			// REGEX USES
			{
				q: "What can \\s+ be used to help clean?",
				a: ["Whitespace", "Numbers", "Images", "Dates only"],
				c: 0,
			},
			{
				q: "What can Regex remove from numerical data?",
				a: [
					"Currency symbols, parentheses, or dashes",
					"Only decimal points",
					"Database tables",
					"File extensions",
				],
				c: 0,
			},
			{
				q: "What can Regex help remove from text?",
				a: [
					"HTML tags or markdown markers",
					"Computer hardware",
					"Database records",
					"Image pixels",
				],
				c: 0,
			},
			{
				q: "What is one use of Regex for information extraction?",
				a: [
					"Extracting timestamps from logs",
					"Calculating variance",
					"Creating spreadsheets",
					"Sorting images",
				],
				c: 0,
			},
			{
				q: "What can Regex extract from server log files?",
				a: [
					"IP addresses or error codes",
					"Images or videos",
					"Excel formulas",
					"Audio files",
				],
				c: 0,
			},
			{
				q: "What can Regex do with a raw email string?",
				a: [
					"Pull out a domain name",
					"Convert it into an image",
					"Calculate its mean",
					"Store it as binary",
				],
				c: 0,
			},
			{
				q: "How can Regex help with dates?",
				a: [
					"Break a date into components such as day, month, and year",
					"Automatically predict future dates",
					"Remove every date",
					"Convert dates into images",
				],
				c: 0,
			},
			{
				q: "What date format is given as an example for universal formatting?",
				a: ["YYYY-MM-DD", "DD-YYYY-MM", "MM-DD-YYYY", "YYYY-DD-MM"],
				c: 0,
			},
			{
				q: "How can Regex be used for data validation?",
				a: [
					"It can check whether incoming text fits required patterns",
					"It automatically fills in missing values",
					"It calculates standard deviation",
					"It creates charts",
				],
				c: 0,
			},
			{
				q: "What can Regex validate?",
				a: [
					"Email addresses, ZIP codes, and Social Security Numbers",
					"Images, videos, and audio",
					"Means, medians, and modes",
					"Databases and spreadsheets",
				],
				c: 0,
			},

			// STATISTICS
			{
				q: "What are three types of statistical measures?",
				a: [
					"Central tendency, spread, and correlations",
					"Classification, regression, and clustering",
					"Mean, XML, and Regex",
					"Text, binary, and categorical",
				],
				c: 0,
			},
			{
				q: "What is the mean?",
				a: [
					"The sum of the values divided by the number of values",
					"The most common value",
					"The middle value only",
					"The largest value",
				],
				c: 0,
			},
			{
				q: "What is another name for the mean?",
				a: ["Average", "Median", "Mode", "Range"],
				c: 0,
			},
			{
				q: "What is the median?",
				a: [
					"The value separating the higher half from the lower half",
					"The most frequently occurring value",
					"The largest value",
					"The difference between two values",
				],
				c: 0,
			},
			{
				q: "What is the mode?",
				a: [
					"The value that appears most often",
					"The middle value",
					"The average value",
					"The smallest value",
				],
				c: 0,
			},
			{
				q: "What is the range?",
				a: [
					"The difference between the largest and smallest values",
					"The average of all values",
					"The middle value",
					"The most common value",
				],
				c: 0,
			},
			{
				q: "What is variance used to describe?",
				a: [
					"How far a set of numbers is spread out from its average",
					"The middle value of a dataset",
					"The most common value",
					"The largest value",
				],
				c: 0,
			},
			{
				q: "What is standard deviation?",
				a: [
					"The square root of the variance",
					"The square of the variance",
					"The average of the dataset",
					"The difference between the mean and median",
				],
				c: 0,
			},
			{
				q: "What does Pearson correlation measure?",
				a: [
					"The strength of the connection between two variables",
					"The number of values in a dataset",
					"The largest value in a dataset",
					"The amount of missing data",
				],
				c: 0,
			},
			{
				q: "What range can Pearson correlation have?",
				a: ["-1 to 1", "0 to 100", "-100 to 100", "1 to 10"],
				c: 0,
			},

			// CORRELATION
			{
				q: "What does a Pearson correlation of -1 represent?",
				a: [
					"A perfect negative correlation",
					"No correlation",
					"A perfect positive correlation",
					"A weak correlation",
				],
				c: 0,
			},
			{
				q: "What does a Pearson correlation of 0 represent?",
				a: [
					"No correlation",
					"A perfect negative correlation",
					"A perfect positive correlation",
					"A perfect nonlinear correlation",
				],
				c: 0,
			},
			{
				q: "What does a Pearson correlation of 1 represent?",
				a: [
					"A perfect positive correlation",
					"No correlation",
					"A perfect negative correlation",
					"A weak correlation",
				],
				c: 0,
			},
			{
				q: "What does Pearson correlation basically attempt to do?",
				a: [
					"Draw a line of best fit through the data",
					"Remove missing values",
					"Calculate the median",
					"Group data into categories",
				],
				c: 0,
			},
			{
				q: "What type of correlations does Pearson correlation work for?",
				a: [
					"Linear correlations",
					"Only categorical correlations",
					"Only nonlinear correlations",
					"Only text correlations",
				],
				c: 0,
			},
			{
				q: "Does finding a correlation necessarily mean that one variable causes another?",
				a: [
					"No",
					"Yes",
					"Only when the correlation is 1",
					"Only when the correlation is -1",
				],
				c: 0,
			},

			// DATASETS & STATISTICS
			{
				q: "What are three problems that data science datasets can be used to solve?",
				a: [
					"Classification, regression, and clustering",
					"Sorting, searching, and compiling",
					"Encryption, compression, and networking",
					"Testing, debugging, and deployment",
				],
				c: 0,
			},
			{
				q: "What are the two main types of statistics?",
				a: [
					"Descriptive and inferential statistics",
					"Quantitative and categorical statistics",
					"Linear and nonlinear statistics",
					"Discrete and continuous statistics",
				],
				c: 0,
			},
			{
				q: "What does descriptive statistics help us do?",
				a: [
					"Simplify and organize large amounts of data",
					"Predict the future with certainty",
					"Create machine learning models",
					"Remove all outliers",
				],
				c: 0,
			},
			{
				q: "Why is descriptive statistics useful?",
				a: [
					"It makes large amounts of data easier to understand",
					"It guarantees accurate predictions",
					"It removes the need for data collection",
					"It converts data into binary",
				],
				c: 0,
			},
			{
				q: "What does inferential statistics use to make conclusions about a larger group?",
				a: [
					"A small amount of data",
					"Every possible data point",
					"Only categorical data",
					"Only historical data",
				],
				c: 0,
			},
			{
				q: "What larger group are inferential statistics used to draw conclusions about?",
				a: ["A population", "A sample", "A variable", "A dataset column"],
				c: 0,
			},

			// MEASURES OF CENTRAL TENDENCY
			{
				q: "What is the arithmetic mean?",
				a: [
					"The sum of the values divided by the number of values",
					"The most frequently occurring value",
					"The middle value",
					"The largest value",
				],
				c: 0,
			},
			{
				q: "What is another name for the arithmetic mean?",
				a: ["Average", "Mode", "Median", "Range"],
				c: 0,
			},
			{
				q: "What is the geometric mean useful for?",
				a: [
					"Comparing values that change over time",
					"Finding the largest value",
					"Finding the middle value",
					"Counting categories",
				],
				c: 0,
			},
			{
				q: "What type of values is the geometric mean especially useful for?",
				a: [
					"Growth rates or percentages",
					"Only whole numbers",
					"Only categorical values",
					"Only negative values",
				],
				c: 0,
			},
			{
				q: "Which is an example where the geometric mean can be useful?",
				a: [
					"Investment returns",
					"Finding a student's mode",
					"Counting computers",
					"Finding the maximum value",
				],
				c: 0,
			},
			{
				q: "When values vary greatly, which mean can be useful?",
				a: ["Geometric mean", "Mode", "Median", "Range"],
				c: 0,
			},
			{
				q: "What is the mode?",
				a: [
					"The value that has the maximum frequency",
					"The value in the middle",
					"The average of all values",
					"The largest value",
				],
				c: 0,
			},
			{
				q: "What is the median?",
				a: [
					"The value that divides a set into two equal parts",
					"The most common value",
					"The average of all values",
					"The difference between two values",
				],
				c: 0,
			},
			{
				q: "In a dataset, what does the median separate?",
				a: [
					"The observations above and below it",
					"The largest and smallest values",
					"The positive and negative values",
					"The categorical and numerical values",
				],
				c: 0,
			},

			// VARIABILITY & STANDARD DEVIATION
			{
				q: "What do measures of spread describe?",
				a: [
					"Variability in the data",
					"The most common value",
					"The middle value",
					"The number of categories",
				],
				c: 0,
			},
			{
				q: "What is standard deviation?",
				a: [
					"The square root of the variance",
					"The square of the variance",
					"The average of the values",
					"The difference between the mean and median",
				],
				c: 0,
			},
			{
				q: "Why is standard deviation calculated as the square root of variance?",
				a: [
					"So it has the same units as the individual values",
					"So it becomes a percentage",
					"So it removes outliers",
					"So it becomes a correlation",
				],
				c: 0,
			},
			{
				q: "What problem occurs with the units of variance?",
				a: [
					"They are not the same as the units of the individual values",
					"They cannot contain numbers",
					"They are always percentages",
					"They are always negative",
				],
				c: 0,
			},
			{
				q: "What does standard deviation allow us to do regarding units?",
				a: [
					"Use the same units as the individual data values",
					"Remove the units completely",
					"Convert the values to percentages",
					"Change the values into categories",
				],
				c: 0,
			},

			// CORRELATION & COVARIANCE
			{
				q: "What does correlation measure?",
				a: [
					"The relationship between two variables",
					"The number of observations",
					"The spread of one variable",
					"The middle of a dataset",
				],
				c: 0,
			},
			{
				q: "What is the possible range of a correlation value?",
				a: ["-1 to 1", "0 to 100", "-100 to 100", "1 to 10"],
				c: 0,
			},
			{
				q: "What does a correlation of -1 represent?",
				a: [
					"A perfect negative correlation",
					"No correlation",
					"A perfect positive correlation",
					"A weak correlation",
				],
				c: 0,
			},
			{
				q: "What does a correlation of 0 represent?",
				a: [
					"No correlation at all",
					"A perfect negative correlation",
					"A perfect positive correlation",
					"Maximum correlation",
				],
				c: 0,
			},
			{
				q: "What does a correlation of 1 represent?",
				a: [
					"A perfect correlation",
					"No correlation",
					"A perfect negative correlation",
					"A weak correlation",
				],
				c: 0,
			},
			{
				q: "What does covariance measure?",
				a: [
					"The relationship between two variables",
					"The middle value of a dataset",
					"The frequency of a value",
					"The number of categories",
				],
				c: 0,
			},
			{
				q: "What range can covariance take?",
				a: [
					"Negative infinity to positive infinity",
					"-1 to 1",
					"0 to 1",
					"0 to 100",
				],
				c: 0,
			},
			{
				q: "What does covariance help us understand?",
				a: [
					"The direction of a relationship",
					"Only the strength of a relationship",
					"The median of a dataset",
					"The number of outliers",
				],
				c: 0,
			},
			{
				q: "What does covariance assess?",
				a: [
					"How much two variables change together",
					"How many values are in a dataset",
					"How far values are from zero",
					"How many categories exist",
				],
				c: 0,
			},
			{
				q: "What does correlation show compared with covariance?",
				a: [
					"Both direction and strength",
					"Only direction",
					"Only frequency",
					"Only the average",
				],
				c: 0,
			},
			{
				q: "What does covariance mainly show?",
				a: [
					"The direction of the relationship",
					"The exact strength on a -1 to 1 scale",
					"The median",
					"The standard deviation",
				],
				c: 0,
			},
			{
				q: "If two variables increase together, what type of relationship would covariance indicate?",
				a: [
					"A positive relationship",
					"A negative relationship",
					"No relationship",
					"A categorical relationship",
				],
				c: 0,
			},

			// QUARTILES & IQR
			{
				q: "What do quartiles divide a dataset into?",
				a: [
					"Four equal parts",
					"Two equal parts",
					"Three equal parts",
					"Five equal parts",
				],
				c: 0,
			},
			{
				q: "What does Q1 represent?",
				a: [
					"The first quartile and the median of the lower half",
					"The middle value of the entire dataset",
					"The median of the upper half",
					"The largest value",
				],
				c: 0,
			},
			{
				q: "What percentage of the data is below Q1?",
				a: ["25%", "50%", "75%", "100%"],
				c: 0,
			},
			{
				q: "What is Q2?",
				a: [
					"The second quartile or median",
					"The first quartile",
					"The third quartile",
					"The range",
				],
				c: 0,
			},
			{
				q: "What does Q2 divide the dataset into?",
				a: [
					"Two equal parts",
					"Four equal parts",
					"Three equal parts",
					"Two unequal parts",
				],
				c: 0,
			},
			{
				q: "What does Q3 represent?",
				a: [
					"The median of the upper half",
					"The median of the lower half",
					"The middle value of the entire dataset",
					"The minimum value",
				],
				c: 0,
			},
			{
				q: "What percentage of the data does Q3 separate from the top?",
				a: ["25%", "50%", "75%", "10%"],
				c: 0,
			},
			{
				q: "What does IQR stand for?",
				a: [
					"Interquartile Range",
					"Internal Quartile Range",
					"Individual Quantitative Range",
					"Interrelated Quartile Range",
				],
				c: 0,
			},
			{
				q: "What is the interquartile range?",
				a: [
					"The range between Q1 and Q3",
					"The range between the minimum and maximum",
					"The difference between the mean and median",
					"The range between Q2 and Q3",
				],
				c: 0,
			},
			{
				q: "Why is IQR useful when compared with the regular range?",
				a: [
					"It is less sensitive to extreme values",
					"It always has a larger value",
					"It removes the median",
					"It measures correlation",
				],
				c: 0,
			},
			{
				q: "What should be done before calculating Q1 and Q3 for IQR?",
				a: [
					"Arrange the data in ascending order",
					"Remove the median",
					"Calculate the correlation",
					"Convert the data to percentages",
				],
				c: 0,
			},

			// OUTLIERS & SKEWNESS
			{
				q: "What can IQR be used for?",
				a: [
					"Outlier detection",
					"Calculating correlation",
					"Finding the mode only",
					"Creating categorical data",
				],
				c: 0,
			},
			{
				q: "In which areas is IQR being used for outlier detection?",
				a: [
					"Finance, healthcare, and quality control",
					"Gaming, networking, and programming",
					"Education, music, and art",
					"Sports, travel, and weather",
				],
				c: 0,
			},
			{
				q: "When is a data point considered an outlier using the IQR method?",
				a: [
					"When it falls outside Q1 - 1.5 × IQR or Q3 + 1.5 × IQR",
					"When it is equal to the median",
					"When it is below Q2",
					"When it is equal to Q1",
				],
				c: 0,
			},
			{
				q: "What does skewness tell us?",
				a: [
					"Whether data points are skewed left or right in relation to the mean",
					"How many values are in a dataset",
					"The correlation between two variables",
					"The number of categories",
				],
				c: 0,
			},
			{
				q: "What does skewness based on quartiles examine?",
				a: [
					"The distances between the quartiles",
					"The number of observations",
					"The maximum and minimum values only",
					"The correlation between variables",
				],
				c: 0,
			},
			{
				q: "In a symmetric distribution, what should ideally be equal?",
				a: [
					"Q3 minus the median and the median minus Q1",
					"Q1 and Q3",
					"The mean and mode only",
					"The minimum and maximum",
				],
				c: 0,
			},

			// DISTRIBUTIONS & FREQUENCY
			{
				q: "What does a histogram represent?",
				a: [
					"The frequency of each interval of continuous data",
					"The relationship between two variables",
					"Only categorical data",
					"The median of a dataset",
				],
				c: 0,
			},
			{
				q: "How are the bars in a histogram described?",
				a: [
					"They have equal width",
					"They have random widths",
					"They overlap completely",
					"They are circular",
				],
				c: 0,
			},
			{
				q: "What does a frequency polygon use to represent frequency?",
				a: [
					"Lines connecting frequency points",
					"Circular slices",
					"Bars only",
					"Quartiles",
				],
				c: 0,
			},
			{
				q: "How is a frequency polygon different from a histogram?",
				a: [
					"It uses lines instead of bars",
					"It only displays categorical data",
					"It does not display frequency",
					"It only displays outliers",
				],
				c: 0,
			},
			{
				q: "What does a pie chart show?",
				a: [
					"Proportional sizes as slices of a circle",
					"Continuous data using bars",
					"Correlation between variables",
					"The median of a dataset",
				],
				c: 0,
			},
			{
				q: "What is a normal distribution?",
				a: [
					"A symmetrical, bell-shaped distribution with data concentrated around the mean",
					"A distribution with only negative values",
					"A distribution with no mean",
					"A distribution containing only outliers",
				],
				c: 0,
			},
			{
				q: "What is a skewed distribution?",
				a: [
					"A distribution that is not symmetric",
					"A perfectly symmetrical distribution",
					"A distribution with no median",
					"A distribution with no variables",
				],
				c: 0,
			},

			// INFERENTIAL STATISTICS & CONFIDENCE INTERVALS
			{
				q: "Why is analyzing an entire population often impossible?",
				a: [
					"The entire population may be too large to analyze",
					"Populations cannot contain data",
					"Populations only contain categorical data",
					"Statistics cannot be used on populations",
				],
				c: 0,
			},
			{
				q: "What do we collect instead of analyzing an entire population?",
				a: ["A sample", "A histogram", "A quartile", "A correlation"],
				c: 0,
			},
			{
				q: "What can inferential statistics help us do with a sample?",
				a: [
					"Make conclusions about the whole population",
					"Remove the population",
					"Guarantee the result",
					"Convert the sample into binary",
				],
				c: 0,
			},
			{
				q: "What do confidence intervals help quantify?",
				a: [
					"Uncertainty of an estimate",
					"The mode of a dataset",
					"The number of variables",
					"The correlation strength",
				],
				c: 0,
			},
			{
				q: "What does a confidence interval provide?",
				a: [
					"A range of values",
					"A single guaranteed value",
					"A frequency table",
					"A correlation coefficient",
				],
				c: 0,
			},
			{
				q: "In the example, if the mean is 4.63 and the standard deviation is 0.54, what is the stated 95% confidence interval?",
				a: ["4.480 to 4.780", "3.63 to 5.63", "4.09 to 5.17", "0.54 to 4.63"],
				c: 0,
			},

			// PYTHON
			{
				q: "What programming language does the final slide introduce?",
				a: ["Python", "Java", "C++", "C#"],
				c: 0,
			},
			{
				q: "What does Python have that is useful for data analysis and learning?",
				a: [
					"Many functions and libraries",
					"Only graphics tools",
					"Only database tools",
					"Only networking libraries",
				],
				c: 0,
			},

			// R BASICS
			{
				q: "What programming language is introduced in Unit 02b?",
				a: ["R", "Python", "Java", "C++"],
				c: 0,
			},
			{
				q: "What topics are mentioned as part of R basics?",
				a: [
					"Variables, vectors, and loops",
					"Classes, objects, and inheritance",
					"HTML, CSS, and JavaScript",
					"Threads, sockets, and processes",
				],
				c: 0,
			},
			{
				q: "What can be used when help is needed for R functions?",
				a: [
					"The help() function",
					"The assist() function",
					"The guide() function",
					"The manual() function",
				],
				c: 0,
			},
			{
				q: "What example is given for getting help with a function such as mean?",
				a: ["help(mean)", "mean(help)", "?mean only", "gethelp(mean)"],
				c: 0,
			},

			// CENTRAL TENDENCY WITH R
			{
				q: "Which statistical topic is demonstrated using R?",
				a: [
					"Measures of central tendency",
					"Network security",
					"File compression",
					"Machine learning classification",
				],
				c: 0,
			},
			{
				q: "Which R function can be used to calculate the mean?",
				a: ["mean()", "average()", "avg()", "central()"],
				c: 0,
			},
			{
				q: "What type of statistical measure does mean() calculate?",
				a: ["Mean", "Median", "Mode", "Range"],
				c: 0,
			},
			{
				q: "What can you use when you need information about how to use mean() in R?",
				a: ["help(mean)", "mean.info()", "info(mean)", "describe(mean)"],
				c: 0,
			},

			// SPREAD & VARIABILITY
			{
				q: "Which R function is used to calculate variance?",
				a: ["var()", "variance()", "spread()", "sdvar()"],
				c: 0,
			},
			{
				q: "What statistical concept does var() calculate?",
				a: ["Variance", "Mean", "Median", "Correlation"],
				c: 0,
			},
			{
				q: "Which topic is demonstrated with the var() function?",
				a: [
					"Measures of spread or variability",
					"Measures of central tendency only",
					"Frequency labels",
					"Data visualization only",
				],
				c: 0,
			},
			{
				q: "Which R function is associated with calculating quartiles and summary statistics?",
				a: ["quantile()", "quartile()", "fourparts()", "split()"],
				c: 0,
			},
			{
				q: "Which R function can provide a statistical summary of data?",
				a: ["summary()", "statistics()", "statsummary()", "describeData()"],
				c: 0,
			},
			{
				q: "Which R function is listed alongside summary(), quantile(), and IQR()?",
				a: ["fivenum()", "fournum()", "fivevalues()", "five()"],
				c: 0,
			},
			{
				q: "What does IQR() represent?",
				a: [
					"Interquartile range",
					"Individual quantitative range",
					"Internal quantity ratio",
					"Indexed quartile result",
				],
				c: 0,
			},
			{
				q: "Which R function can calculate the interquartile range?",
				a: ["IQR()", "range4()", "quartileRange()", "spread()"],
				c: 0,
			},
			{
				q: "Which R function can calculate quantiles?",
				a: ["quantile()", "quartiles()", "q()", "percentile()"],
				c: 0,
			},
			{
				q: "What does the PDF note about calculating the 25% quantile in R?",
				a: [
					"R is a little different from the demonstrated method",
					"R cannot calculate it",
					"R always gives the same result as the manual method",
					"R only supports 50% quantiles",
				],
				c: 0,
			},

			// CORRELATION & COVARIANCE
			{
				q: "Which R function is used for correlation?",
				a: ["cor()", "corr()", "correlation()", "relate()"],
				c: 0,
			},
			{
				q: "What statistical relationship can be calculated with cor()?",
				a: ["Correlation", "Variance", "Median", "Frequency"],
				c: 0,
			},
			{
				q: "Which R function is used for covariance?",
				a: ["cov()", "covariance()", "co()", "relationship()"],
				c: 0,
			},
			{
				q: "What statistical relationship can be calculated with cov()?",
				a: ["Covariance", "Correlation", "Mode", "IQR"],
				c: 0,
			},
			{
				q: "Which function would you use to calculate correlation between two columns in R?",
				a: ["cor()", "cov()", "mean()", "hist()"],
				c: 0,
			},
			{
				q: "Which function would you use to calculate covariance between two columns in R?",
				a: ["cov()", "cor()", "var()", "plot()"],
				c: 0,
			},

			// HISTOGRAMS
			{
				q: "What type of graph is demonstrated in R using hist()?",
				a: ["Histogram", "Scatter plot", "Pie chart", "Frequency polygon"],
				c: 0,
			},
			{
				q: "Which R function creates a histogram?",
				a: ["hist()", "histogram()", "bar()", "frequency()"],
				c: 0,
			},
			{
				q: "What function is used in the example with x <- c(40, 41, 42, 43, 50)?",
				a: ["hist(x)", "plot(x)", "pie(x)", "graph(x)"],
				c: 0,
			},
			{
				q: "What type of skew does the histogram example with 40, 41, 42, 43, and 50 have?",
				a: ["Positive skew", "Negative skew", "No skew", "Perfect symmetry"],
				c: 0,
			},
			{
				q: "Which function is used to create another histogram after changing the values of x?",
				a: ["hist()", "plot()", "pie()", "lines()"],
				c: 0,
			},
			{
				q: "What type of data visualization is a histogram?",
				a: [
					"A frequency distribution graph",
					"A relationship graph between two variables",
					"A circular graph",
					"A line graph",
				],
				c: 0,
			},

			// SCATTER PLOTS
			{
				q: "Which R function is used to create scatter plots?",
				a: ["plot()", "scatter()", "points()", "graph()"],
				c: 0,
			},
			{
				q: "What type of graph is demonstrated using plot()?",
				a: ["Scatter plot", "Histogram", "Pie chart", "Frequency polygon"],
				c: 0,
			},
			{
				q: "What can the plot() function be used for in the examples?",
				a: [
					"Creating scatter plots",
					"Calculating variance",
					"Finding quartiles",
					"Calculating covariance only",
				],
				c: 0,
			},
			{
				q: "Which R function can be used to add lines to plots?",
				a: ["lines()", "addline()", "line()", "drawlines()"],
				c: 0,
			},
			{
				q: "What does the lines() function allow you to do?",
				a: [
					"Add lines to plots",
					"Calculate correlation",
					"Create a data frame",
					"Calculate the mean",
				],
				c: 0,
			},

			// PIE CHARTS
			{
				q: "Which R function is used to create a pie chart?",
				a: ["pie()", "chart()", "circle()", "piechart()"],
				c: 0,
			},
			{
				q: "What type of graph does pie() create?",
				a: ["Pie chart", "Histogram", "Scatter plot", "Frequency polygon"],
				c: 0,
			},

			{
				q: "What does lbls contain in the pie chart example?",
				a: [
					"Labels such as US, UK, and Australia",
					"Numerical slice values",
					"The percentages",
					"The chart title",
				],
				c: 0,
			},
			{
				q: "What function is used to calculate percentages in the pie chart example?",
				a: ["round()", "percent()", "percentage()", "calcpercent()"],
				c: 0,
			},
			{
				q: "What operation is used to calculate the percentages for the pie chart?",
				a: [
					"slices/sum(slices)*100",
					"slices*sum(slices)",
					"sum(slices)/100",
					"slices/100",
				],
				c: 0,
			},
			{
				q: "What function is used to combine the labels and percentages?",
				a: ["paste()", "combine()", "join()", "merge()"],
				c: 0,
			},
			{
				q: "What argument is used to specify the labels in the pie() function?",
				a: ["labels", "lbl", "names", "text"],
				c: 0,
			},
			{
				q: "What argument is used to specify the title of the pie chart?",
				a: ["main", "title", "heading", "caption"],
				c: 0,
			},

			// ARRAYS & DATA FRAMES
			{
				q: "What data structure is specifically demonstrated after arrays?",
				a: ["Data frame", "Linked list", "Hash table", "Binary tree"],
				c: 0,
			},
			{
				q: "Which built-in R dataset is used to demonstrate data frames?",
				a: ["mtcars", "iris", "wine", "diabetes"],
				c: 0,
			},
			{
				q: "What does mtcars[1,] select?",
				a: [
					"The first row of mtcars",
					"The first column of mtcars",
					"Rows 1 through 3",
					"The mpg column",
				],
				c: 0,
			},
			{
				q: "What does mtcars[1:3,] select?",
				a: [
					"Rows 1 through 3",
					"Columns 1 through 3",
					"The first three values",
					"The first three named columns",
				],
				c: 0,
			},
			{
				q: "What does mtcars[1] select?",
				a: [
					"The first column",
					"The first row",
					"The first three rows",
					"The mpg column only",
				],
				c: 0,
			},
			{
				q: 'What does mtcars["mpg"] access?',
				a: [
					"The mpg column",
					"The first row",
					"The first three rows",
					"The hp column",
				],
				c: 0,
			},
			{
				q: 'What does mtcars[c("mpg", "hp")] access?',
				a: [
					"The mpg and hp columns",
					"Rows 1 and 2",
					"The first two values",
					"Only the mpg column",
				],
				c: 0,
			},
			{
				q: "What symbol is used to read columns from a dataset in R?",
				a: ["$", "@", "#", "%"],
				c: 0,
			},
			{
				q: "Which dataset is used in the final example of the PDF?",
				a: [
					"Iris plants data",
					"California Housing",
					"Diabetes",
					"mtcars only",
				],
				c: 0,
			},
			{
				q: "Which function is used to display the first part of the iris dataset?",
				a: ["head(iris)", "first(iris)", "show(iris)", "top(iris)"],
				c: 0,
			},
			{
				q: "Which function is used to create plots of the iris dataset?",
				a: ["plot()", "irisplot()", "graph()", "draw()"],
				c: 0,
			},

			{
				q: "What software is covered in Unit/Week 03a?",
				a: ["Python and R", "C++ and Java", "SQL and C#", "JavaScript and PHP"],
				c: 0,
			},
			{
				q: "What software can be installed using WinPython?",
				a: ["Python", "R", "SQL", "Java"],
				c: 0,
			},
			{
				q: "What type of file is used in the Python diabetes example?",
				a: ["CSV", "JSON", "XML", "TXT"],
				c: 0,
			},
			{
				q: "What dataset is used in the Python CSV reading example?",
				a: ["diabetes.csv", "iris.csv", "faithful.csv", "plants.csv"],
				c: 0,
			},
			{
				q: "What is one task performed on the diabetes data in Python?",
				a: [
					"Removing outliers",
					"Creating a website",
					"Encrypting the data",
					"Converting it to audio",
				],
				c: 0,
			},
			{
				q: "What type of visualization is used for correlations in Python?",
				a: ["Heatmap", "Pie chart", "Box plot", "Cumulative graph"],
				c: 0,
			},
			{
				q: "What is plotted when examining the distribution of a variable in Python?",
				a: [
					"The distribution of the variable",
					"Only categorical labels",
					"Only outliers",
					"The file size",
				],
				c: 0,
			},
			{
				q: "What is the purpose of normalizing data?",
				a: [
					"To make the minimum 0 and maximum 1",
					"To remove every value below zero",
					"To make every value equal",
					"To convert numbers into text",
				],
				c: 0,
			},
			{
				q: "What value should the minimum become after normalization?",
				a: ["0", "1", "-1", "100"],
				c: 0,
			},
			{
				q: "What value should the maximum become after normalization?",
				a: ["1", "0", "-1", "100"],
				c: 0,
			},
			{
				q: "What is subtracted from a value during normalization?",
				a: ["The minimum", "The maximum", "The mean", "The median"],
				c: 0,
			},
			{
				q: "What is the denominator used in the normalization process?",
				a: [
					"The range (max-min)",
					"The mean",
					"The median",
					"The standard deviation",
				],
				c: 0,
			},
			{
				q: "Which formula represents the normalization process described in the slides?",
				a: [
					"(value-min)/(max-min)",
					"(value+min)/(max-min)",
					"(value-max)/(max+min)",
					"value/(mean+median)",
				],
				c: 0,
			},
			{
				q: "What is the normalized minimum of the dataset (1,2,3,3,3,4,5)?",
				a: ["0", "1", "-1", "5"],
				c: 0,
			},
			{
				q: "What is the normalized maximum of the dataset (1,2,3,3,3,4,5)?",
				a: ["1", "0", "5", "-1"],
				c: 0,
			},
			{
				q: "What is the range of the dataset (1,2,3,3,3,4,5)?",
				a: ["4", "5", "3", "6"],
				c: 0,
			},
			{
				q: "What is the range of the dataset (6,7,8,8,8,9,10)?",
				a: ["4", "10", "6", "8"],
				c: 0,
			},
			{
				q: "What is the range of the dataset (1,2,4,8,16,101)?",
				a: ["100", "101", "99", "102"],
				c: 0,
			},
			{
				q: "Which Python topic follows the introduction of normalization?",
				a: [
					"Standardizing data",
					"Reading CSV files",
					"Correlation heatmaps",
					"Removing outliers",
				],
				c: 0,
			},
			{
				q: "What is another data preprocessing technique covered in Unit 03a?",
				a: [
					"Standardizing data",
					"Sorting alphabetically",
					"Encrypting files",
					"Compressing images",
				],
				c: 0,
			},
			{
				q: "What is one advantage of data preprocessing?",
				a: [
					"Improves data quality",
					"Removes the need for analysis",
					"Makes all data identical",
					"Prevents data from being stored",
				],
				c: 0,
			},
			{
				q: "How does data preprocessing improve data quality?",
				a: [
					"It cleans and organizes raw data",
					"It deletes all numerical data",
					"It converts data into images",
					"It removes every feature",
				],
				c: 0,
			},
			{
				q: "How can data preprocessing enhance model accuracy?",
				a: [
					"By removing noise and irrelevant data",
					"By increasing the number of errors",
					"By deleting the target variable",
					"By making every value identical",
				],
				c: 0,
			},
			{
				q: "How can preprocessing help reduce overfitting?",
				a: [
					"By handling outliers and redundant features",
					"By adding random errors",
					"By removing all training data",
					"By avoiding model evaluation",
				],
				c: 0,
			},
			{
				q: "How can scaled data affect training speed?",
				a: [
					"It can reduce computation time",
					"It always doubles computation time",
					"It prevents training",
					"It makes computation impossible",
				],
				c: 0,
			},
			{
				q: "Why does preprocessing help ensure algorithm compatibility?",
				a: [
					"It converts data into suitable formats for learning models",
					"It removes all algorithms",
					"It converts models into spreadsheets",
					"It prevents data from being analyzed",
				],
				c: 0,
			},
			{
				q: "Which dataset is used in the Python example involving iris plants?",
				a: ["iris.csv", "diabetes.csv", "faithful.csv", "plants.txt"],
				c: 0,
			},
			{
				q: "What type of plot is discussed in R with numerical data?",
				a: ["Scatter plot", "Pie chart", "Bar chart", "Histogram only"],
				c: 0,
			},
			{
				q: "Which R dataset is used for the scatter plot example?",
				a: ["faithful", "iris.csv", "diabetes", "mtcars"],
				c: 0,
			},
			{
				q: "What does the R 'faithful' dataset contain?",
				a: [
					"Observations of the Old Faithful geyser",
					"Measurements of iris flowers",
					"Diabetes patient records",
					"Car specifications",
				],
				c: 0,
			},
			{
				q: "Where is the Old Faithful geyser located according to the slides?",
				a: [
					"Yellowstone National Park",
					"Banff National Park",
					"Algonquin Park",
					"Jasper National Park",
				],
				c: 0,
			},
			{
				q: "What does the first feature in the faithful dataset represent?",
				a: [
					"Duration of geyser eruptions",
					"Waiting time until an eruption",
					"Temperature",
					"Number of eruptions",
				],
				c: 0,
			},
			{
				q: "What unit is used for eruption duration in the faithful dataset?",
				a: ["Minutes", "Seconds", "Hours", "Days"],
				c: 0,
			},
			{
				q: "What does the second feature in the faithful dataset represent?",
				a: [
					"Waiting period until the next eruption",
					"Duration of the eruption",
					"Temperature of the geyser",
					"Height of the geyser",
				],
				c: 0,
			},
			{
				q: "What can scatter plots be used to visually examine?",
				a: [
					"Correlations",
					"File sizes",
					"Passwords",
					"Program execution time",
				],
				c: 0,
			},
			{
				q: "Which other R dataset is suggested for visually seeing correlations?",
				a: ["iris", "faithful", "diabetes", "cars"],
				c: 0,
			},
			{
				q: "What type of graph is discussed for cumulative relative frequency in R?",
				a: [
					"Cumulative relative frequency graph",
					"Pie chart",
					"Scatter plot only",
					"Heatmap",
				],
				c: 0,
			},
			{
				q: "What does a cumulative relative frequency graph show?",
				a: [
					"The cumulative relative frequency distribution of a quantitative variable",
					"Only categorical labels",
					"Only the mean",
					"Only the maximum value",
				],
				c: 0,
			},
			{
				q: "In the faithful example, what does a point on the cumulative relative frequency graph represent?",
				a: [
					"The frequency proportion of eruptions with durations less than or equal to a given level",
					"The average waiting time",
					"The maximum eruption duration",
					"The number of geysers",
				],
				c: 0,
			},
			{
				q: "What type of data is specifically discussed in the R categorical data section?",
				a: [
					"Categorical data",
					"Only continuous data",
					"Only time-series data",
					"Only image data",
				],
				c: 0,
			},
			{
				q: "How does R compute skewness according to the slides?",
				a: [
					"Using central moments",
					"Using only the median",
					"Using only the range",
					"Using a pie chart",
				],
				c: 0,
			},
			{
				q: "What statistical concept has a dedicated section after central moments?",
				a: [
					"Skewness",
					"Normalization",
					"Correlation heatmaps",
					"Outlier removal",
				],
				c: 0,
			},
			{
				q: "Which statistical concept has a dedicated section after skewness?",
				a: ["Kurtosis", "Normalization", "Covariance", "IQR"],
				c: 0,
			},
			{
				q: "What R help command is suggested for learning about kurtosis?",
				a: ["help(kurtosis)", "help(skewness)", "help(normal)", "help(plot)"],
				c: 0,
			},
			{
				q: "Which distribution is specifically covered in R near the end of Unit 03a?",
				a: [
					"Normal distribution",
					"Binomial distribution",
					"Poisson distribution",
					"Uniform distribution",
				],
				c: 0,
			},
			{
				q: "What type of plot is covered on the final page of Unit 03a?",
				a: ["Box plot", "Pie chart", "Heatmap", "Scatter plot"],
				c: 0,
			},
			{
				q: "Which topic is scheduled for Week 04 after Python and R?",
				a: [
					"Supervised Learning and Model Evaluations",
					"Unsupervised Learning only",
					"Data Preparation",
					"Test 1",
				],
				c: 0,
			},
			{
				q: "Which topic is scheduled for Week 05?",
				a: [
					"Unsupervised Learning and Clustering",
					"Python and R",
					"Data Preparation",
					"Model Evaluations only",
				],
				c: 0,
			},
			{
				q: "What occurs during Week 06 according to the tentative schedule?",
				a: [
					"Fall Study Week",
					"Test 1",
					"Introduction to Data Science",
					"Supervised Learning",
				],
				c: 0,
			},
			{
				q: "What is scheduled for Week 07?",
				a: [
					"Review on Tuesday and Test 1 on Thursday",
					"Fall Study Week",
					"Python installation",
					"Supervised Learning",
				],
				c: 0,
			},
			{
				q: "What review calculation is given at the beginning of Unit 03a?",
				a: [
					"Computing the IQR and determining outliers",
					"Computing a correlation heatmap",
					"Normalizing the data",
					"Creating a box plot",
				],
				c: 0,
			},

			{
				q: "What software is covered in Unit/Week 03b?",
				a: ["Python and R", "C++ and Java", "SQL and C#", "JavaScript and PHP"],
				c: 0,
			},
			{
				q: "What is one topic reviewed at the beginning of Unit 03b?",
				a: [
					"Python code calculations",
					"Database design",
					"Web development",
					"Object-oriented programming",
				],
				c: 0,
			},
			{
				q: "What does the R plot() review question involve?",
				a: [
					"Using 2 variables",
					"Using 10 variables",
					"Using only categorical data",
					"Using no variables",
				],
				c: 0,
			},
			{
				q: "What can an R plot with two variables help show?",
				a: [
					"The relationship between the variables",
					"The file size",
					"The program's memory usage",
					"The number of Python libraries",
				],
				c: 0,
			},
			{
				q: "What does a correlation heatmap show?",
				a: [
					"Correlations between variables",
					"Only variable names",
					"Only missing values",
					"The order of rows",
				],
				c: 0,
			},
			{
				q: "What should be identified when examining a correlation heatmap?",
				a: [
					"The largest and smallest correlations",
					"Only the first variable",
					"Only the diagonal values",
					"The number of rows",
				],
				c: 0,
			},
			{
				q: "What can the largest and smallest correlations help explain?",
				a: [
					"Relationships between variables",
					"The computer's CPU speed",
					"The size of a CSV file",
					"The number of Python packages",
				],
				c: 0,
			},
			{
				q: "Which Python library is described as Numerical Python?",
				a: ["numpy", "pandas", "matplotlib", "scipy"],
				c: 0,
			},
			{
				q: "What is numpy primarily used for?",
				a: [
					"Scientific computing, data science, and machine learning",
					"Creating websites",
					"Managing email",
					"Editing documents",
				],
				c: 0,
			},
			{
				q: "What type of arrays does numpy provide?",
				a: [
					"N-dimensional arrays (ndarray)",
					"Only one-dimensional strings",
					"Only text arrays",
					"Only image arrays",
				],
				c: 0,
			},
			{
				q: "What are numpy ndarrays useful for handling?",
				a: [
					"Vectors and matrices",
					"Only paragraphs",
					"Only web pages",
					"Only audio files",
				],
				c: 0,
			},
			{
				q: "How are numpy ndarrays described in the slides?",
				a: [
					"Fast, flexible, fixed-size structures",
					"Slow, variable-size files",
					"Text-only structures",
					"Database tables",
				],
				c: 0,
			},
			{
				q: "What does the numpy mathematical engine provide?",
				a: [
					"Statistics, linear algebra, random numbers, and trigonometry",
					"Web hosting and networking",
					"Video editing and audio recording",
					"Database authentication",
				],
				c: 0,
			},
			{
				q: "Which Python library is designed for data manipulation, analysis, and cleaning?",
				a: ["pandas", "numpy", "kNN", "R"],
				c: 0,
			},
			{
				q: "What is a pandas DataFrame?",
				a: [
					"A two-dimensional tabular data structure",
					"A one-dimensional array only",
					"A Python function",
					"A mathematical formula",
				],
				c: 0,
			},
			{
				q: "What does a pandas DataFrame have as labels?",
				a: [
					"Rows and columns",
					"Only columns",
					"Only rows",
					"Neither rows nor columns",
				],
				c: 0,
			},
			{
				q: "What is a pandas DataFrame similar to?",
				a: ["A spreadsheet", "A video", "A web browser", "A text editor"],
				c: 0,
			},
			{
				q: "What does pandas provide for data ingestion?",
				a: [
					"Methods for loading data from various formats",
					"Methods for creating animations",
					"Methods for compiling Python",
					"Methods for encrypting files",
				],
				c: 0,
			},
			{
				q: "Which pandas method can load a CSV file?",
				a: ["pd.read_csv()", "pd.load_csv()", "pd.csv_read()", "pd.open_csv()"],
				c: 0,
			},
			{
				q: "Which pandas method can load an Excel file?",
				a: [
					"pd.read_excel()",
					"pd.excel_read()",
					"pd.load_excel()",
					"pd.open_xlsx()",
				],
				c: 0,
			},
			{
				q: "Which pandas method can provide a quick look at the beginning of data?",
				a: [".head()", " .start()", " .first()", " .begin()"],
				c: 0,
			},
			{
				q: "Which pandas method provides information about a DataFrame?",
				a: [".info()", " .details()", " .data()", " .inspect()"],
				c: 0,
			},
			{
				q: "Which pandas method generates descriptive statistics?",
				a: [".describe()", " .statistics()", " .summary_stats()", " .stats()"],
				c: 0,
			},
			{
				q: "What is an expected value?",
				a: [
					"The long-term average outcome of a variable",
					"The largest possible value",
					"The smallest possible value",
					"The median value only",
				],
				c: 0,
			},
			{
				q: "How is an expected value calculated?",
				a: [
					"Multiply each possible result by its likelihood and add the results",
					"Add all values and divide by the maximum",
					"Multiply all values together",
					"Subtract the probabilities from each value",
				],
				c: 0,
			},
			{
				q: "What does expected value describe over the long term?",
				a: [
					"The average outcome",
					"The maximum outcome",
					"The minimum outcome",
					"The most unusual outcome",
				],
				c: 0,
			},
			{
				q: "What type of dice is used in the expected value example?",
				a: [
					"A fair 6-sided die",
					"A biased 4-sided die",
					"A fair 8-sided die",
					"A 20-sided die",
				],
				c: 0,
			},
			{
				q: "What are the possible values when rolling a fair 6-sided die?",
				a: [
					"1, 2, 3, 4, 5, and 6",
					"0, 1, 2, 3, 4, and 5",
					"2, 4, 6, 8, 10, and 12",
					"1, 3, 5, 7, 9, and 11",
				],
				c: 0,
			},
			{
				q: "What is the probability of each result when rolling a fair 6-sided die?",
				a: ["1/6", "1/4", "1/8", "1/2"],
				c: 0,
			},
			{
				q: "What is the expected value of a fair 6-sided die?",
				a: ["3.5", "3", "4", "6"],
				c: 0,
			},
			{
				q: "Can you actually roll a 3.5 on a single throw of a standard die?",
				a: ["No", "Yes", "Only with a biased die", "Only after six throws"],
				c: 0,
			},
			{
				q: "What does the long-run average of a fair 6-sided die converge to?",
				a: ["3.5", "1", "6", "0"],
				c: 0,
			},
			{
				q: "Why do casinos rely on negative expected value for players?",
				a: [
					"To guarantee their baseline profits",
					"To guarantee players always win",
					"To eliminate probability",
					"To make every game fair",
				],
				c: 0,
			},
			{
				q: "In the biased 6-sided dice practice question, which values occur twice as often as the others?",
				a: ["1 and 2", "3 and 4", "5 and 6", "All values equally often"],
				c: 0,
			},
			{
				q: "What is calculated for the biased dice practice problem?",
				a: [
					"The long-run average or expected value",
					"The median only",
					"The range only",
					"The standard deviation only",
				],
				c: 0,
			},
			{
				q: "What is asked for the fair 8-sided dice practice problem?",
				a: ["The expected value", "The correlation", "The IQR", "The variance"],
				c: 0,
			},
			{
				q: "In the casino practice question, how much does it cost to play the game?",
				a: ["$11", "$5", "$20", "$24"],
				c: 0,
			},
			{
				q: "In the casino practice question, how often do you win $5?",
				a: [
					"Half of the time",
					"One quarter of the time",
					"One eighth of the time",
					"Every time",
				],
				c: 0,
			},
			{
				q: "In the casino practice question, how often do you win $20?",
				a: [
					"One quarter of the time",
					"Half of the time",
					"One eighth of the time",
					"Never",
				],
				c: 0,
			},
			{
				q: "In the casino practice question, how often do you win $24?",
				a: [
					"One eighth of the time",
					"Half of the time",
					"One quarter of the time",
					"Every time",
				],
				c: 0,
			},
			{
				q: "What happens for the remaining eighth of the casino game?",
				a: ["You win $0", "You win $5", "You win $20", "You win $24"],
				c: 0,
			},
			{
				q: "What is the casino practice question asking you to consider?",
				a: [
					"Whether you would play the game many times",
					"Whether the game uses Python",
					"Whether the game needs a DataFrame",
					"Whether the game has correlations",
				],
				c: 0,
			},
			{
				q: "Which function is used to filter data stored in DataFrames?",
				a: ["filter()", "select()", "mutate()", "arrange()"],
				c: 0,
			},
			{
				q: "Which function is used to select data stored in DataFrames?",
				a: ["select()", "filter()", "mutate()", "arrange()"],
				c: 0,
			},
			{
				q: "Which function is used to modify or create data in a DataFrame?",
				a: ["mutate()", "filter()", "select()", "arrange()"],
				c: 0,
			},
			{
				q: "Which function is used to arrange data in a DataFrame?",
				a: ["arrange()", "filter()", "select()", "mutate()"],
				c: 0,
			},
			{
				q: "What is kNN short for?",
				a: [
					"K Nearest Neighbor",
					"Known Numerical Network",
					"Kernel Nearest Number",
					"K-Normalized Network",
				],
				c: 0,
			},
			{
				q: "What can kNN predict?",
				a: [
					"Discrete classes or numerical values",
					"Only text",
					"Only images",
					"Only file names",
				],
				c: 0,
			},
			{
				q: "What values can k be changed to in the kNN examples?",
				a: ["1, 3, 5, and so on", "Only 2 and 4", "Only 10", "Only 0"],
				c: 0,
			},
			{
				q: "What can kNN use on numerical values?",
				a: ["Weights", "Colors", "File names", "Passwords"],
				c: 0,
			},
			{
				q: "In the weighted kNN formula, what does w represent?",
				a: [
					"A weight calculated as 1/d",
					"The predicted class",
					"The number of variables",
					"The total number of rows",
				],
				c: 0,
			},
			{
				q: "Which topics are covered in Week 04 according to the schedule?",
				a: [
					"Supervised Learning and Model Evaluations",
					"Python and R",
					"Statistics and Data Analysis",
					"Unsupervised Learning only",
				],
				c: 0,
			},
			{
				q: "What are the three types of problems mentioned when discussing datasets?",
				a: [
					"Classification, regression, clustering",
					"Sorting, searching, hashing",
					"Prediction, storage, networking",
					"Normalization, scaling, cleaning",
				],
				c: 0,
			},
			{
				q: "What is the general goal of prediction in supervised learning?",
				a: [
					"Estimate a function f(x) so that y = f(x)",
					"Remove all features from the dataset",
					"Convert categorical data into text",
					"Create a database",
				],
				c: 0,
			},
			{
				q: "In the prediction equation y = f(x), what does x represent?",
				a: [
					"Input features",
					"The output class only",
					"The test result",
					"The model accuracy",
				],
				c: 0,
			},
			{
				q: "In the prediction equation y = f(x), what does y represent?",
				a: [
					"The output",
					"The input features",
					"The distance metric",
					"The training set",
				],
				c: 0,
			},
			{
				q: "What type of output corresponds to regression?",
				a: [
					"A real number",
					"A categorical label",
					"Only +1 or -1",
					"A Boolean value only",
				],
				c: 0,
			},
			{
				q: "What type of output corresponds to classification?",
				a: [
					"A categorical value",
					"A real number only",
					"A distance",
					"A probability only",
				],
				c: 0,
			},
			{
				q: "What does it mean when data is labeled?",
				a: [
					"There are many pairs of (x,y) values",
					"There are no output values",
					"All values are missing",
					"The data contains only categories",
				],
				c: 0,
			},
			{
				q: "What can the feature vector x contain?",
				a: [
					"Binary, categorical, and real-valued features",
					"Only real numbers",
					"Only binary values",
					"Only text",
				],
				c: 0,
			},
			{
				q: "What can y represent in the supervised learning examples?",
				a: [
					"A class such as +1/-1 or a real number",
					"Only a real number",
					"Only a string",
					"Only a Boolean value",
				],
				c: 0,
			},
			{
				q: "What is the task given data (X,Y)?",
				a: [
					"Build a model f() to predict Y' based on X'",
					"Delete the training data",
					"Find the smallest feature",
					"Convert X into Y",
				],
				c: 0,
			},
			{
				q: "What is the purpose of training data?",
				a: [
					"To estimate the model",
					"To evaluate only unseen data",
					"To remove outliers",
					"To create the test labels",
				],
				c: 0,
			},
			{
				q: "What is test data used for?",
				a: [
					"Testing how well the model predicts unseen data",
					"Training the model only",
					"Creating features",
					"Removing categorical values",
				],
				c: 0,
			},
			{
				q: "What is generalization?",
				a: [
					"The hope that the same f(x) works on unseen data",
					"The process of deleting test data",
					"The process of adding more features",
					"The conversion of categories to numbers",
				],
				c: 0,
			},
			{
				q: "What is overfitting?",
				a: [
					"When f(x) predicts Y well but cannot predict Y' well",
					"When a model performs equally well on all data",
					"When there are too few features",
					"When the dataset has no labels",
				],
				c: 0,
			},
			{
				q: "What kind of model do we want to build?",
				a: [
					"One that generalizes well to unseen data",
					"One that only works on training data",
					"One that memorizes every test value",
					"One that ignores the features",
				],
				c: 0,
			},
			{
				q: "Which method is described as instance-based learning?",
				a: [
					"k-Nearest Neighbor",
					"Logistic Regression",
					"Neural Networks",
					"Linear Regression",
				],
				c: 0,
			},
			{
				q: "What does k-Nearest Neighbor use to make predictions?",
				a: [
					"Nearby data points",
					"Only the mean",
					"A sigmoid curve",
					"Only the training labels",
				],
				c: 0,
			},
			{
				q: "What does logistic regression output according to the slides?",
				a: ["0 or 1", "Only real numbers", "+1 or -1 only", "Three categories"],
				c: 0,
			},
			{
				q: "Which method is mentioned as a later supervised learning method?",
				a: [
					"Neural Networks",
					"Clustering",
					"Principal Component Analysis",
					"Decision Trees",
				],
				c: 0,
			},
			{
				q: "What is the main question concerning training a model?",
				a: [
					"How to efficiently train or build the model",
					"How to delete the dataset",
					"How to remove all features",
					"How to create more test data",
				],
				c: 0,
			},
			{
				q: "What distance metric is used in the nearest neighbor examples?",
				a: [
					"Euclidean distance",
					"Manhattan distance",
					"Cosine distance",
					"Hamming distance",
				],
				c: 0,
			},
			{
				q: "In the simplest nearest neighbor example, how many neighbors are considered?",
				a: ["One", "Two", "Three", "Five"],
				c: 0,
			},
			{
				q: "In the simplest nearest neighbor example, is a weighting function used?",
				a: [
					"No",
					"Yes, always",
					"Only for classification",
					"Only for regression",
				],
				c: 0,
			},
			{
				q: "How does the simplest nearest neighbor method make a prediction?",
				a: [
					"It predicts the same output as the nearest neighbor",
					"It predicts the average of every point",
					"It randomly selects an output",
					"It uses a sigmoid function",
				],
				c: 0,
			},
			{
				q: "In the more general kNN method, how many neighbors are considered?",
				a: ["k", "One only", "Zero", "All possible datasets"],
				c: 0,
			},
			{
				q: "What does the optional weighting function in kNN do?",
				a: [
					"Weights each output based on the distance from the query",
					"Removes the nearest neighbor",
					"Changes categorical data to text",
					"Determines the number of features",
				],
				c: 0,
			},
			{
				q: "For numerical outputs, what can kNN predict from the k nearest neighbors?",
				a: [
					"The average output",
					"The largest output only",
					"The smallest output only",
					"A random output",
				],
				c: 0,
			},
			{
				q: "What is one way machine learning models can be plotted easily?",
				a: [
					"Using 1, 2, or 3 features",
					"Using only 10 features",
					"Using no features",
					"Using only categorical variables",
				],
				c: 0,
			},
			{
				q: "What does each feature generally represent when plotting a model?",
				a: ["A dimension", "A class", "A label", "A probability"],
				c: 0,
			},
			{
				q: "Why can going beyond three features cause problems when plotting models?",
				a: [
					"The number of dimensions becomes difficult to visualize",
					"The model cannot be trained",
					"The data becomes categorical",
					"The features disappear",
				],
				c: 0,
			},
			{
				q: "What is one main-memory approach mentioned for handling nearest neighbor data?",
				a: ["Linear scan", "Binary search only", "Hashing", "Sorting"],
				c: 0,
			},
			{
				q: "What type of structure is mentioned as a tree-based approach?",
				a: ["Quadtree", "Binary tree", "Decision tree", "AVL tree"],
				c: 0,
			},
			{
				q: "In the kNN example, what value of k is used?",
				a: ["3", "1", "5", "10"],
				c: 0,
			},
			{
				q: "In the kNN example, what are the possible output classes?",
				a: ["c1 and c2", "0 and 1", "Yes and No", "A and B and C"],
				c: 0,
			},
			{
				q: "What is the output of sample1 in the classification example?",
				a: ["c1", "c2", "0", "1"],
				c: 0,
			},
			{
				q: "What is the output of sample3 in the classification example?",
				a: ["c2", "c1", "0", "1"],
				c: 0,
			},
			{
				q: "What is the first step in the listed classification workflow?",
				a: [
					"Choose and import classifiers",
					"Fit the data to the model",
					"Split the dataset",
					"Test the model",
				],
				c: 0,
			},
			{
				q: "What is loaded after choosing and importing classifiers?",
				a: [
					"The dataset with classification labels or outputs",
					"Only the test set",
					"Only the model parameters",
					"A correlation heatmap",
				],
				c: 0,
			},
			{
				q: "How is the dataset typically divided into training and testing sets?",
				a: ["70/30 or 80/20", "50/50 only", "90/10 only", "25/75 only"],
				c: 0,
			},
			{
				q: "What happens after splitting the dataset?",
				a: [
					"The data is fitted to a learning model",
					"The dataset is deleted",
					"The test labels are removed",
					"The features are converted to text",
				],
				c: 0,
			},
			{
				q: "What is the final step in the listed classification workflow?",
				a: [
					"See how well the model runs on test data",
					"Import the classifier",
					"Load the dataset",
					"Split the dataset",
				],
				c: 0,
			},
			{
				q: "What is a true positive?",
				a: [
					"A sick person correctly identified as sick",
					"A healthy person incorrectly identified as sick",
					"A sick person identified as healthy",
					"A healthy person correctly identified as healthy",
				],
				c: 0,
			},
			{
				q: "What is a true negative?",
				a: [
					"A correct negative prediction",
					"A sick person incorrectly identified as sick",
					"A positive prediction that is wrong",
					"A missing prediction",
				],
				c: 0,
			},
			{
				q: "What is a false positive?",
				a: [
					"Someone identified as sick when they are not",
					"A sick person correctly identified as sick",
					"A healthy person correctly identified as healthy",
					"Someone identified as healthy when they are healthy",
				],
				c: 0,
			},
			{
				q: "What is a false negative?",
				a: [
					"A negative prediction that is incorrect",
					"A positive prediction that is correct",
					"A negative prediction that is correct",
					"A positive prediction that is incorrect",
				],
				c: 0,
			},
			{
				q: "What happens to the confusion categories if there are more than two output categories?",
				a: [
					"They could be a bit different",
					"They disappear completely",
					"They always remain exactly the same",
					"They become regression outputs",
				],
				c: 0,
			},
			{
				q: "What type of classification is logistic regression primarily used for?",
				a: [
					"Binary classification",
					"Clustering",
					"Unsupervised learning",
					"Multi-dimensional plotting",
				],
				c: 0,
			},
			{
				q: "What values does the dependent variable have in the logistic regression example?",
				a: ["0 or 1", "1 through 10", "-1 through 1 only", "Any text string"],
				c: 0,
			},
			{
				q: "What does logistic regression learn from x and y?",
				a: [
					"Parameters of a curve to estimate the data points",
					"A distance metric only",
					"A quadtree",
					"A random forest",
				],
				c: 0,
			},
			{
				q: "What does logistic regression convert independent variables into?",
				a: [
					"A categorical decision such as yes/no",
					"A continuous image",
					"A database table",
					"A training/test split",
				],
				c: 0,
			},
			{
				q: "What is the first step described in how logistic regression works?",
				a: [
					"Compute a weighted sum of input features",
					"Apply a decision threshold",
					"Calculate an average",
					"Find the nearest neighbor",
				],
				c: 0,
			},
			{
				q: "What is the second step in logistic regression?",
				a: [
					"Pass the result through a sigmoid activation function",
					"Split the dataset",
					"Find the nearest neighbor",
					"Calculate the IQR",
				],
				c: 0,
			},
			{
				q: "What does the sigmoid function produce?",
				a: [
					"A probability",
					"A distance",
					"A feature vector",
					"A class label directly",
				],
				c: 0,
			},
			{
				q: "What is the usual decision threshold for logistic regression?",
				a: ["0.5", "0", "1", "0.25"],
				c: 0,
			},
			{
				q: "What happens when the calculated probability is compared against the threshold?",
				a: [
					"A final categorical classification is made",
					"The dataset is normalized",
					"The model is deleted",
					"The nearest neighbor is found",
				],
				c: 0,
			},
			{
				q: "What does logistic regression find during training?",
				a: [
					"The best coefficients (β values)",
					"The nearest neighbors",
					"The number of rows",
					"The number of categories only",
				],
				c: 0,
			},
			{
				q: "What shape does logistic regression use to fit the data?",
				a: ["An S-curve", "A straight line only", "A circle", "A box"],
				c: 0,
			},
			{
				q: "What does the S-curve attempt to maximize?",
				a: [
					"The probability of correctly guessing the observed data",
					"The number of features",
					"The dataset size",
					"The training time",
				],
				c: 0,
			},
			{
				q: "What optimization algorithm is specifically mentioned for logistic regression training?",
				a: [
					"Gradient descent",
					"K-means",
					"Nearest neighbor search",
					"Linear scanning",
				],
				c: 0,
			},
			{
				q: "What does logistic regression provide in addition to categorical predictions?",
				a: [
					"Probability estimates",
					"Only class names",
					"Only distances",
					"Only feature rankings",
				],
				c: 0,
			},
			{
				q: "Why can probability estimates from logistic regression be useful?",
				a: [
					"They are useful in decision-making",
					"They remove the need for training",
					"They eliminate all errors",
					"They prevent classification",
				],
				c: 0,
			},
			{
				q: "What type of classification is logistic regression used for?",
				a: [
					"Binary classification such as Yes/No or Spam/Not Spam",
					"Only clustering",
					"Only regression",
					"Only three-class classification",
				],
				c: 0,
			},
			{
				q: "What is one advantage of logistic regression mentioned in the slides?",
				a: [
					"It requires less computational power than deep learning models",
					"It always requires more computational power",
					"It cannot work with small datasets",
					"It only works with images",
				],
				c: 0,
			},
			{
				q: "What size of dataset can logistic regression work well with according to the slides?",
				a: [
					"Small datasets",
					"Only extremely large datasets",
					"Only one observation",
					"Only millions of observations",
				],
				c: 0,
			},
			{
				q: "What can logistic regression predict before the output is converted to a category?",
				a: [
					"A value between 0 and 1",
					"Only negative values",
					"Only values greater than 1",
					"Any integer",
				],
				c: 0,
			},
			{
				q: "What does logistic regression ultimately convert its output into?",
				a: ["0 or 1", "0 through 10", "A real number only", "A text string"],
				c: 0,
			},
			{
				q: "Why is logistic regression more like classification despite its name?",
				a: [
					"Its output is converted to 0 or 1",
					"It only works with real numbers",
					"It does not use training data",
					"It cannot make predictions",
				],
				c: 0,
			},
			{
				q: "What is the first step in the general classification/regression process?",
				a: [
					"Import the classifier or regression model",
					"Split the dataset",
					"Fit the data",
					"Test the model",
				],
				c: 0,
			},
			{
				q: "What is loaded in the second step of the general process?",
				a: [
					"The dataset with labels or predicted values",
					"Only the testing data",
					"Only the training labels",
					"The model parameters",
				],
				c: 0,
			},
			{
				q: "What happens in the third step of the general process?",
				a: [
					"The dataset is split into train/test sets",
					"The model is tested",
					"The model is imported",
					"The coefficients are deleted",
				],
				c: 0,
			},
			{
				q: "What happens after splitting the dataset?",
				a: [
					"The data is fitted to a learning model",
					"The dataset is discarded",
					"The test data is normalized",
					"The model is deleted",
				],
				c: 0,
			},
			{
				q: "What is the final step in the general classification/regression process?",
				a: [
					"See how well the model runs on test data",
					"Import the model",
					"Load the dataset",
					"Split the dataset",
				],
				c: 0,
			},
			{
				q: "What is linear regression?",
				a: [
					"A simple approach to supervised learning",
					"An unsupervised clustering technique",
					"A type of neural network",
					"A data cleaning method",
				],
				c: 0,
			},
			{
				q: "What does linear regression assume about the dependence of Y on X1, X2, ..., Xp?",
				a: [
					"It is linear",
					"It is always categorical",
					"It is random",
					"It is exponential",
				],
				c: 0,
			},
			{
				q: "What does linear regression predict instead of a class?",
				a: [
					"A predicted value",
					"A category only",
					"A Boolean value only",
					"A distance",
				],
				c: 0,
			},
			{
				q: "According to the slides, are true regression functions ever perfectly linear?",
				a: [
					"No",
					"Yes, always",
					"Only with one predictor",
					"Only with categorical data",
				],
				c: 0,
			},
			{
				q: "Despite being simplistic, how is linear regression described?",
				a: [
					"Extremely useful conceptually and practically",
					"Generally useless",
					"Only useful for classification",
					"Only useful for visualization",
				],
				c: 0,
			},
			{
				q: "What type of data is used as an example for linear regression?",
				a: [
					"Advertising data",
					"Iris data only",
					"Medical data only",
					"Traffic data",
				],
				c: 0,
			},
			{
				q: "What relationship is investigated in the advertising data?",
				a: [
					"Advertising budget and sales",
					"Temperature and rainfall",
					"Age and height",
					"Distance and speed",
				],
				c: 0,
			},
			{
				q: "What is one question asked about the advertising data?",
				a: [
					"How strong is the relationship between advertising budget and sales?",
					"How many rows are in the dataset?",
					"How large is the file?",
					"Which programming language created it?",
				],
				c: 0,
			},
			{
				q: "What does the advertising example ask about different media?",
				a: [
					"Which media contribute to sales",
					"Which media contain missing values",
					"Which media are categorical",
					"Which media are cheapest",
				],
				c: 0,
			},
			{
				q: "What prediction question is asked about the advertising data?",
				a: [
					"How accurately can future sales be predicted?",
					"How many advertisements exist?",
					"How many features should be removed?",
					"How large should the training set be?",
				],
				c: 0,
			},
			{
				q: "What type of relationship is investigated in the advertising example?",
				a: [
					"Whether the relationship is linear",
					"Whether the relationship is categorical",
					"Whether the relationship is random",
					"Whether the relationship is exponential",
				],
				c: 0,
			},
			{
				q: "What additional relationship between advertising media is considered?",
				a: [
					"Synergy among the advertising media",
					"Distance between media",
					"The average media cost",
					"The number of media files",
				],
				c: 0,
			},
			{
				q: "How many predictors are used in simple linear regression?",
				a: [
					"A single predictor X",
					"Two predictors only",
					"Three predictors only",
					"No predictors",
				],
				c: 0,
			},
			{
				q: "What do B0 and B1 represent in simple linear regression?",
				a: [
					"The intercept and slope",
					"The mean and median",
					"The training and test sets",
					"The class and probability",
				],
				c: 0,
			},
			{
				q: "What are B0 and B1 also called?",
				a: [
					"Coefficients or parameters",
					"Features or labels",
					"Residuals or errors",
					"Classes or categories",
				],
				c: 0,
			},
			{
				q: "What is a residual?",
				a: [
					"The difference between the actual value and the predicted value",
					"The average of all predictions",
					"The slope of the line",
					"The number of features",
				],
				c: 0,
			},
			{
				q: "What is the formula for a residual given in the slides?",
				a: ["y - ŷ", "y + ŷ", "ŷ - x", "x - y"],
				c: 0,
			},
			{
				q: "What does the vertical distance between a data point and the regression line represent?",
				a: [
					"The residual",
					"The intercept",
					"The slope",
					"The predicted class",
				],
				c: 0,
			},
			{
				q: "How can error be simply thought of in the regression example?",
				a: [
					"The average distance that data points are from the regression line",
					"The number of features",
					"The largest predicted value",
					"The number of training examples",
				],
				c: 0,
			},
			{
				q: "What is demonstrated with linear regression in Python?",
				a: [
					"Setting data and finding model parameters",
					"Only loading an image",
					"Only creating a DataFrame",
					"Only calculating an IQR",
				],
				c: 0,
			},
			{
				q: "What can be printed after finding the linear regression parameters?",
				a: [
					"The parameters and R²",
					"Only the residuals",
					"Only the dataset size",
					"Only the mean",
				],
				c: 0,
			},
			{
				q: "What can linear regression in Python predict given the original x values?",
				a: [
					"y values",
					"Only x values",
					"Only categories",
					"Only probabilities",
				],
				c: 0,
			},
			{
				q: "What can be done with a new x value in the Python example?",
				a: [
					"Predict the corresponding new y value",
					"Delete the value",
					"Convert it into a category",
					"Calculate only its distance",
				],
				c: 0,
			},
			{
				q: "What type of linear regression uses inputs x0 and x1 with output y?",
				a: [
					"Multiple linear regression",
					"Simple linear regression",
					"Logistic regression",
					"kNN",
				],
				c: 0,
			},
			{
				q: "What is the purpose of assessing the performance of a learning algorithm?",
				a: [
					"To determine how well the learning algorithm performs",
					"To remove all training data",
					"To create more features",
					"To change categorical data",
				],
				c: 0,
			},
			{
				q: "How can examples be divided when assessing a learning algorithm?",
				a: [
					"Into training and testing sets",
					"Into only validation sets",
					"Into three equal sets always",
					"Into input and output only",
				],
				c: 0,
			},
			{
				q: "What are two typical training/testing percentages mentioned?",
				a: [
					"70%/30% and 80%/20%",
					"50%/50% and 60%/40%",
					"90%/10% and 95%/5%",
					"25%/75% and 40%/60%",
				],
				c: 0,
			},
			{
				q: "What is another way to choose examples for training and testing?",
				a: [
					"Randomly select examples for each set",
					"Always use the first half",
					"Always use the last half",
					"Use only the largest values",
				],
				c: 0,
			},
			{
				q: "What type of curve can be shown when assessing model performance?",
				a: [
					"A learning curve",
					"A sigmoid curve only",
					"A bell curve only",
					"A pie curve",
				],
				c: 0,
			},
			{
				q: "What is overfitting?",
				a: [
					"Finding meaningless regularity in the data",
					"Improving model generalization",
					"Increasing the testing set",
					"Reducing the number of features",
				],
				c: 0,
			},
			{
				q: "Why can many possible hypotheses cause a problem?",
				a: [
					"They can lead to meaningless regularities in the data",
					"They always improve predictions",
					"They eliminate overfitting",
					"They remove the need for testing",
				],
				c: 0,
			},
			{
				q: "What does the dice example illustrate about overfitting?",
				a: [
					"A pattern can appear meaningful even when it is not",
					"Dice always produce the same value",
					"Training data is always accurate",
					"Randomness does not exist",
				],
				c: 0,
			},
			{
				q: "What additional dataset can be used besides training and testing data?",
				a: [
					"A validation dataset",
					"A clustering dataset",
					"A prediction-only dataset",
					"A residual dataset",
				],
				c: 0,
			},
			{
				q: "What is one split of the original data suggested when using validation data?",
				a: [
					"70% training, 15% validation, 15% testing",
					"50% training, 25% validation, 25% testing",
					"80% training, 10% validation, 10% testing",
					"60% training, 20% validation, 20% testing",
				],
				c: 0,
			},
			{
				q: "What is the validation data used for?",
				a: [
					"Evaluating model performance and tuning hyperparameters",
					"Training the final model exclusively",
					"Replacing the training data",
					"Calculating only the residuals",
				],
				c: 0,
			},
			{
				q: "What are hyperparameters?",
				a: [
					"Constants in a model that can be tuned during training",
					"The actual output values",
					"The rows in a dataset",
					"The residuals",
				],
				c: 0,
			},
			{
				q: "What is the testing data used for after training?",
				a: [
					"Providing an unbiased assessment of the final model",
					"Choosing the training algorithm",
					"Tuning the model repeatedly",
					"Creating the validation set",
				],
				c: 0,
			},
			{
				q: "Why is it important that testing data is unseen during training?",
				a: [
					"It allows an unbiased performance assessment",
					"It makes training faster",
					"It increases the number of features",
					"It guarantees 100% accuracy",
				],
				c: 0,
			},
			{
				q: "How many samples are in the iris dataset example?",
				a: ["150", "100", "115", "20"],
				c: 0,
			},
			{
				q: "How many iris samples are used for training in the validation example?",
				a: ["115", "150", "15", "20"],
				c: 0,
			},
			{
				q: "How many iris samples are used for validation?",
				a: ["15", "115", "20", "150"],
				c: 0,
			},
			{
				q: "How many iris samples are used for testing?",
				a: ["20", "15", "115", "150"],
				c: 0,
			},
			{
				q: "For kNN with k=1, how many of the 15 validation samples are correctly predicted in the example?",
				a: ["10", "12", "14", "15"],
				c: 0,
			},
			{
				q: "For kNN with k=3, how many of the 15 validation samples are correctly predicted?",
				a: ["14", "10", "12", "15"],
				c: 0,
			},
			{
				q: "For kNN with k=5, how many of the 15 validation samples are correctly predicted?",
				a: ["12", "10", "14", "15"],
				c: 0,
			},
			{
				q: "Which kNN model is selected as the best model in the example?",
				a: ["k=3", "k=1", "k=5", "k=10"],
				c: 0,
			},
			{
				q: "How many of the 20 testing samples does the selected k=3 model correctly predict?",
				a: ["17", "14", "12", "20"],
				c: 0,
			},
			{
				q: "What is the testing accuracy in the kNN example?",
				a: ["85%", "70%", "75%", "90%"],
				c: 0,
			},
			{
				q: "What is K-fold cross-validation?",
				a: [
					"Splitting training data into k equally sized folds",
					"Splitting data into only training and testing sets",
					"Using only one validation sample",
					"Training the model once",
				],
				c: 0,
			},
			{
				q: "During K-fold cross-validation, what happens to each fold?",
				a: [
					"Each fold is used once as validation while the others are used for training",
					"Each fold is always used for testing",
					"Every fold is discarded after training",
					"Every fold is used only for training",
				],
				c: 0,
			},
			{
				q: "How many times are the model trained and validated during K-fold cross-validation?",
				a: ["k times", "Once", "Twice", "10 times always"],
				c: 0,
			},
			{
				q: "Which are common choices for k in K-fold cross-validation?",
				a: ["5 or 10", "1 or 2", "3 or 4", "20 or 30"],
				c: 0,
			},
			{
				q: "What is the final topic covered in Unit 04b?",
				a: [
					"Confusion Matrix",
					"Linear Regression",
					"K-fold Cross-validation",
					"Logistic Regression",
				],
				c: 0,
			},
			{
				q: "In the confusion matrix example, how many samples are there in total?",
				a: ["12", "8", "4", "20"],
				c: 0,
			},
			{
				q: "In the confusion matrix example, how many samples are actually classified as yes?",
				a: ["8", "4", "12", "6"],
				c: 0,
			},
			{
				q: "In the confusion matrix example, how many samples are classified as no?",
				a: ["4", "8", "12", "6"],
				c: 0,
			},
			{
				q: "What is the main difference between supervised and unsupervised learning presented in the dataset format?",
				a: [
					"Unsupervised learning does not require class or output labels",
					"Unsupervised learning always requires more labels",
					"Supervised learning has no features",
					"Supervised learning cannot use numerical data",
				],
				c: 0,
			},
			{
				q: "What is customer segmentation an application of?",
				a: [
					"Unsupervised learning",
					"Linear regression only",
					"Data normalization only",
					"Supervised classification only",
				],
				c: 0,
			},
			{
				q: "How can customer segmentation help a supermarket?",
				a: [
					"It can help determine what to stock and when and where",
					"It removes the need for customers",
					"It guarantees all customers buy the same products",
					"It converts all products into numerical values",
				],
				c: 0,
			},
			{
				q: "What does anomaly detection identify?",
				a: [
					"Unusual patterns in data",
					"Only the largest clusters",
					"The average of every feature",
					"Only labeled classes",
				],
				c: 0,
			},
			{
				q: "Which of the following is an application of anomaly detection?",
				a: [
					"Fraud detection",
					"CD purchasing",
					"Document formatting",
					"Data entry",
				],
				c: 0,
			},
			{
				q: "What do recommendation systems analyze to suggest products, movies, or music?",
				a: [
					"User behavior and preferences",
					"Only the number of clusters",
					"Only Euclidean distances",
					"Only document length",
				],
				c: 0,
			},
			{
				q: "What can image and text clustering be used for?",
				a: [
					"Grouping similar images or documents",
					"Predicting exact sales values",
					"Calculating regression coefficients",
					"Removing all outliers",
				],
				c: 0,
			},
			{
				q: "What can social network analysis detect?",
				a: [
					"Communities or trends in user interactions",
					"Regression slopes",
					"Centroids only",
					"Normal distributions",
				],
				c: 0,
			},
			{
				q: "What is one advantage of unsupervised learning?",
				a: [
					"It does not need labeled data",
					"It always produces known categories",
					"It requires every data point to be labeled",
					"It eliminates all noise",
				],
				c: 0,
			},
			{
				q: "Why can unsupervised learning save time and effort on data annotation?",
				a: [
					"It works with raw, unlabeled data",
					"It automatically labels every point correctly",
					"It requires manual labeling before clustering",
					"It only works with small datasets",
				],
				c: 0,
			},
			{
				q: "What can unsupervised learning discover?",
				a: [
					"Hidden patterns and natural groupings",
					"Only predefined classes",
					"Only regression coefficients",
					"Only labeled examples",
				],
				c: 0,
			},
			{
				q: "What type of datasets can unsupervised learning handle effectively?",
				a: [
					"High-dimensional or very large datasets",
					"Only two-dimensional datasets",
					"Only datasets with two samples",
					"Only labeled datasets",
				],
				c: 0,
			},
			{
				q: "How can unsupervised learning be useful for anomaly detection?",
				a: [
					"It can identify outliers without prior examples",
					"It requires every anomaly to be labeled first",
					"It removes all unusual data automatically",
					"It only detects anomalies in two dimensions",
				],
				c: 0,
			},
			{
				q: "How can noisy data affect unsupervised learning?",
				a: [
					"Outliers and noise can distort patterns",
					"It always improves clustering",
					"It guarantees clearer clusters",
					"It eliminates the need for distance measures",
				],
				c: 0,
			},
			{
				q: "What is assumption dependence in unsupervised learning?",
				a: [
					"Algorithms may rely on assumptions such as cluster shapes that do not match the actual data",
					"Algorithms always require labeled classes",
					"Algorithms cannot use distance measures",
					"Algorithms only work with text",
				],
				c: 0,
			},
			{
				q: "What does the absence of labels cause in unsupervised learning?",
				a: [
					"Limited guidance toward specific outcomes",
					"Automatic perfect classification",
					"More accurate ground truth",
					"Guaranteed meaningful clusters",
				],
				c: 0,
			},
			{
				q: "What is a possible problem with cluster interpretability?",
				a: [
					"Clusters may lack clear meaning or alignment with real-world categories",
					"Clusters always have predefined meanings",
					"Clusters cannot contain more than one point",
					"Clusters must correspond to labels",
				],
				c: 0,
			},
			{
				q: "Why can hyperparameters be important in unsupervised learning?",
				a: [
					"Many algorithms require careful tuning, such as the number of clusters in k-means",
					"Hyperparameters are never used in clustering",
					"They automatically label every point",
					"They remove the need for distance measures",
				],
				c: 0,
			},
			{
				q: "Why is evaluating unsupervised learning results difficult?",
				a: [
					"There is no labeled ground truth",
					"There are always too many labels",
					"Every cluster has a known correct answer",
					"All algorithms use the same distance",
				],
				c: 0,
			},
			{
				q: "What is the goal of clustering?",
				a: [
					"To group points so members of a cluster are similar and members of different clusters are dissimilar",
					"To assign every point a regression value",
					"To remove every outlier",
					"To create as many clusters as possible",
				],
				c: 0,
			},
			{
				q: "What is usually used to define similarity between points in clustering?",
				a: [
					"A distance measure",
					"A regression coefficient",
					"A class label",
					"A validation set",
				],
				c: 0,
			},
			{
				q: "Which distance measure is commonly used in clustering?",
				a: [
					"Euclidean distance",
					"Regression distance",
					"Validation distance",
					"Classification distance",
				],
				c: 0,
			},
			{
				q: "What other distance measure is mentioned as an option besides Euclidean distance?",
				a: [
					"Cosine distance",
					"Manhattan regression",
					"Centroid distance only",
					"Cluster-label distance",
				],
				c: 0,
			},
			{
				q: "In clustering, what should members of the same cluster be?",
				a: [
					"Close or similar to each other",
					"As far apart as possible",
					"Assigned different labels",
					"Outside the data space",
				],
				c: 0,
			},
			{
				q: "In clustering, what should members of different clusters be?",
				a: ["Dissimilar", "Identical", "Always adjacent", "The same point"],
				c: 0,
			},
			{
				q: "Why can clustering become difficult in high-dimensional spaces?",
				a: [
					"Almost all pairs of points can be at about the same distance",
					"There are no points in high-dimensional spaces",
					"Every point becomes an outlier",
					"Distances cannot be calculated",
				],
				c: 0,
			},
			{
				q: "How many dimensions can some applications involve according to the lecture?",
				a: [
					"10 or 10,000 dimensions",
					"Only 2 dimensions",
					"Exactly 3 dimensions",
					"Only 100 dimensions",
				],
				c: 0,
			},
			{
				q: "How can a CD be represented for clustering based on customer purchases?",
				a: [
					"As a set of customers who bought it",
					"As a regression coefficient",
					"As a class label only",
					"As a single distance value",
				],
				c: 0,
			},
			{
				q: "What is the relationship between similar CDs and their sets of customers?",
				a: [
					"Similar CDs have similar sets of customers",
					"Similar CDs always have completely different customers",
					"Similar CDs must have identical prices",
					"Similar CDs cannot be clustered",
				],
				c: 0,
			},
			{
				q: "In the CD representation, what does each dimension represent?",
				a: ["A customer", "A CD genre", "A cluster", "A distance"],
				c: 0,
			},
			{
				q: "In the CD space example, what values can a dimension have?",
				a: ["0 or 1", "Only 2", "Any negative value", "Only 10 or 100"],
				c: 0,
			},
			{
				q: "What does xi = 1 mean in the CD representation?",
				a: [
					"The ith customer bought the CD",
					"The ith customer disliked the CD",
					"The CD belongs to cluster i",
					"The CD has i dimensions",
				],
				c: 0,
			},
			{
				q: "How many dimensions can the Amazon CD example have?",
				a: ["Tens of millions", "Exactly two", "Exactly ten", "One hundred"],
				c: 0,
			},
			{
				q: "What is the task when clustering CDs?",
				a: [
					"Find clusters of similar CDs",
					"Predict the price of every CD",
					"Assign every CD a regression slope",
					"Remove every CD without a label",
				],
				c: 0,
			},
			{
				q: "How can a document be represented for finding topics?",
				a: [
					"As a vector based on the words appearing in it",
					"As a single class label",
					"As a regression line",
					"As a centroid only",
				],
				c: 0,
			},
			{
				q: "What does xi = 1 mean in the document representation?",
				a: [
					"The ith word appears in the document",
					"The ith document is in cluster one",
					"The document has one page",
					"The ith word is the longest word",
				],
				c: 0,
			},
			{
				q: "What may documents with similar sets of words be about?",
				a: [
					"The same topic",
					"Different regression models",
					"Different distance metrics",
					"The same customer",
				],
				c: 0,
			},
			{
				q: "Which distance can be used when documents are represented as vectors?",
				a: [
					"Cosine distance",
					"Only Euclidean distance",
					"Only regression distance",
					"Only centroid distance",
				],
				c: 0,
			},
			{
				q: "Which distance can be used when documents are treated as points?",
				a: [
					"Euclidean distance",
					"Only cosine distance",
					"Only classification distance",
					"Only validation distance",
				],
				c: 0,
			},
			{
				q: "What does Euclidean distance represent?",
				a: [
					"The straight-line length between two points",
					"The number of clusters in a dataset",
					"The average number of features",
					"The number of labels",
				],
				c: 0,
			},
			{
				q: "What is Euclidean distance calculated using?",
				a: [
					"The Pythagorean theorem",
					"The logistic function",
					"A confusion matrix",
					"A validation split",
				],
				c: 0,
			},
			{
				q: "What is hierarchical clustering?",
				a: [
					"A clustering approach that builds or splits clusters hierarchically",
					"A method that only predicts classes",
					"A regression method",
					"A method that requires labeled outputs",
				],
				c: 0,
			},
			{
				q: "What happens initially in agglomerative hierarchical clustering?",
				a: [
					"Each point is its own cluster",
					"All points are in one cluster",
					"All points are discarded",
					"Each point is assigned a class label",
				],
				c: 0,
			},
			{
				q: "What is the main operation in agglomerative clustering?",
				a: [
					"Repeatedly combine the two nearest clusters",
					"Repeatedly remove the farthest point",
					"Predict a new output value",
					"Randomly label every point",
				],
				c: 0,
			},
			{
				q: "What does divisive hierarchical clustering do?",
				a: [
					"Starts with one cluster and recursively splits it",
					"Starts with every point as a cluster and combines them",
					"Predicts a continuous value",
					"Uses only labeled data",
				],
				c: 0,
			},
			{
				q: "What does point assignment clustering do?",
				a: [
					"Maintains a set of clusters and assigns points to the nearest cluster",
					"Starts with one cluster and always splits it",
					"Removes all points outside the centroid",
					"Requires every point to have a class label",
				],
				c: 0,
			},
			{
				q: "In hierarchical clustering, how can a cluster containing many points be represented in the Euclidean case?",
				a: [
					"By its centroid, the average of its points",
					"By its largest point only",
					"By its first point only",
					"By a class label",
				],
				c: 0,
			},
			{
				q: "How can the nearness of clusters be determined in the centroid approach?",
				a: [
					"By measuring distances between their centroids",
					"By comparing their class labels",
					"By counting their dimensions",
					"By using only the largest point",
				],
				c: 0,
			},
			{
				q: "What is a clustroid?",
				a: [
					"An existing data point that is closest to the other points in a cluster",
					"The average of all points in a cluster",
					"A point that is always outside the cluster",
					"The number of clusters in k-means",
				],
				c: 0,
			},
			{
				q: "What is the key difference between a centroid and a clustroid?",
				a: [
					"A centroid is an average and may be artificial, while a clustroid is an existing data point",
					"A centroid is always an existing point while a clustroid is always artificial",
					"They are exactly the same thing",
					"A clustroid can only be used with labeled data",
				],
				c: 0,
			},
			{
				q: "What does k represent in k-means clustering?",
				a: [
					"The number of clusters",
					"The number of features",
					"The number of data points",
					"The number of labels",
				],
				c: 0,
			},
			{
				q: "What assumption does k-means make according to the lecture?",
				a: [
					"It assumes Euclidean space and distance",
					"It assumes every point has a class label",
					"It assumes all data is text",
					"It assumes there is only one cluster",
				],
				c: 0,
			},
			{
				q: "What is the first major step when starting k-means?",
				a: [
					"Pick k, the number of clusters",
					"Calculate a confusion matrix",
					"Split the data into training and testing sets",
					"Assign every point a final label",
				],
				c: 0,
			},
			{
				q: "How can k-means initialize its clusters?",
				a: [
					"By picking one point per cluster",
					"By deleting the furthest points",
					"By assigning every point to every cluster",
					"By selecting only outliers",
				],
				c: 0,
			},
			{
				q: "During k-means assignment, where is each point placed?",
				a: [
					"In the cluster whose current centroid is nearest",
					"In the cluster with the most points",
					"In a randomly selected cluster every time",
					"In the cluster with the farthest centroid",
				],
				c: 0,
			},
			{
				q: "What happens after all points are assigned in k-means?",
				a: [
					"The locations of the centroids are updated",
					"All clusters are deleted",
					"The value of k is automatically changed",
					"All points become outliers",
				],
				c: 0,
			},
			{
				q: "What happens after centroids are updated in k-means?",
				a: [
					"Points are reassigned to their closest centroid",
					"The dataset is discarded",
					"The number of dimensions is reduced to zero",
					"The algorithm immediately stops",
				],
				c: 0,
			},
			{
				q: "What does convergence mean in the k-means process?",
				a: [
					"Points stop moving between clusters and centroids stabilize",
					"Every point becomes an outlier",
					"The number of clusters becomes zero",
					"All points receive different labels",
				],
				c: 0,
			},
			{
				q: "What are the three important questions in hierarchical clustering?",
				a: [
					"How to represent clusters, determine cluster nearness, and decide when to stop combining",
					"How to label data, remove features, and calculate regression",
					"How to normalize data, split data, and calculate accuracy",
					"How to choose Python, R, and SQL",
				],
				c: 0,
			},
		],
		lautest: [
			{
				q: "What is 1111₂ in base 10?",
				a: ["15", "11", "13", "17"],
				c: 0,
			},
			{
				q: "What is CBA₁₆ in base 10?",
				a: ["3264", "3450", "3210", "3514"],
				c: 1,
			},
			{
				q: "What RGB values correspond to the hex color #50C878?",
				a: [
					"(80, 200, 120)",
					"(50, 200, 120)",
					"(80, 120, 200)",
					"(80, 200, 78)",
				],
				c: 0,
			},
			{
				q: "What color is represented by the hex code #50C878?",
				a: ["Emerald green", "Royal blue", "Bright orange", "Deep purple"],
				c: 0,
			},
			{
				q: "In the handwritten digits dataset, what does each value in an 8×8 array represent?",
				a: [
					"A pixel's intensity in the digit image",
					"The coordinates of a handwritten word",
					"The probability of a digit being correct",
					"The number of characters in a sample",
				],
				c: 0,
			},
			{
				q: "The diabetes dataset is set up such that we can predict “average blood pressure” from the “blood sugar level”.",
				a: ["True", "False", "BLANK", "BLANK"],
				c: 1,
			},
			{
				q: "Why is it incorrect to assume that the diabetes dataset predicts average blood pressure directly from blood sugar level?",
				a: [
					"Blood pressure is a categorical target variable, whereas blood sugar level is a discrete binary label",
					'Both "average blood pressure" (bp / BloodPressure) and "blood sugar level" (s6 glu / Glucose) are input feature variables used together to predict a separate target variable',
					"Blood sugar level is the target output variable of the model, while all other physiological measurements are ignored.",
					"Linear regression models require categorical inputs, but blood pressure and blood sugar level are quantitative numbers",
				],
				c: 1,
			},
			{
				q: "Which type of string does the regular expression x*y+ match?",
				a: [
					"Zero or more x characters followed by one or more y characters",
					"One or more x characters followed by zero or more y characters",
					"Any string containing exactly one x and one y",
					"Any string containing only x characters",
				],
				c: 0,
			},
			{
				q: 'Which regular expression matches both "y" and "xy"?',
				a: ["x?y", "xy+", "x+y", "x*y*"],
				c: 0,
			},
			{
				q: "Which is a practical use of regular expressions?",
				a: [
					"Validating whether text follows a required pattern",
					"Calculating the arithmetic mean of a dataset",
					"Training a k-means clustering model",
					"Measuring the distance between two points",
				],
				c: 0,
			},
			{
				q: "Which measure of central tendency represents the arithmetic average?",
				a: ["Mean", "Median", "Mode", "Range"],
				c: 0,
			},
			{
				q: "Which measure of central tendency identifies the middle value of sorted data?",
				a: ["Median", "Mean", "Variance", "Standard deviation"],
				c: 0,
			},
			{
				q: "Which measure identifies the most frequently occurring value?",
				a: ["Mode", "Median", "Range", "Correlation"],
				c: 0,
			},
			{
				q: "Which measure describes the difference between the maximum and minimum values?",
				a: ["Range", "Variance", "Mean", "Mode"],
				c: 0,
			},
			{
				q: "What does standard deviation describe?",
				a: [
					"The typical spread of values around their mean",
					"The most frequently occurring observation",
					"The difference between two variable names",
					"The number of features in a dataset",
				],
				c: 0,
			},
			{
				q: "Which Python expression calculates the mean of a list named values using NumPy?",
				a: [
					"np.mean(values)",
					"np.median(values)",
					"np.mode(values)",
					"np.range(values)",
				],
				c: 0,
			},
			{
				q: "Which Python expression calculates the median of a list named values using NumPy?",
				a: [
					"np.median(values)",
					"np.mean(values)",
					"np.var(values)",
					"np.std(values)",
				],
				c: 0,
			},
			{
				q: "Which Python expression calculates the population variance using NumPy?",
				a: [
					"np.var(values)",
					"np.std(values)",
					"np.mean(values)",
					"np.median(values)",
				],
				c: 0,
			},
			{
				q: "Which Python expression calculates the population standard deviation using NumPy?",
				a: [
					"np.std(values)",
					"np.var(values)",
					"np.max(values)",
					"np.min(values)",
				],
				c: 0,
			},
			{
				q: "Which Python expression calculates the Pearson correlation between arrays x and y?",
				a: [
					"np.corrcoef(x, y)[0, 1]",
					"np.mean(x, y)",
					"np.var(x, y)",
					"np.median(x, y)",
				],
				c: 0,
			},
			{
				q: "Given values = [2, 4, 4, 6, 9], what does np.mean(values) return?",
				a: ["5.0", "4.0", "6.0", "25.0"],
				c: 0,
			},
			{
				q: "Which Python expression counts the occurrences of each category in a pandas Series named data?",
				a: [
					"data.value_counts()",
					"data.mean()",
					"data.corr()",
					"data.describe()",
				],
				c: 0,
			},
			{
				q: "Which R function calculates the mean of a numeric vector named values?",
				a: ["mean(values)", "median(values)", "var(values)", "sd(values)"],
				c: 0,
			},
			{
				q: "Which R function calculates the median of a numeric vector named values?",
				a: ["median(values)", "mean(values)", "range(values)", "table(values)"],
				c: 0,
			},
			{
				q: "Which R function calculates the variance of a numeric vector named values?",
				a: ["var(values)", "sd(values)", "mean(values)", "median(values)"],
				c: 0,
			},
			{
				q: "Which R function calculates the standard deviation of a numeric vector named values?",
				a: ["sd(values)", "var(values)", "range(values)", "mean(values)"],
				c: 0,
			},
			{
				q: "Which R expression calculates the Pearson correlation between vectors x and y?",
				a: ["cor(x, y)", "mean(x, y)", "var(x, y)", "range(x, y)"],
				c: 0,
			},
			{
				q: "Given values <- c(2, 4, 4, 6, 9), what does median(values) return?",
				a: ["4", "5", "6", "4.5"],
				c: 0,
			},
			{
				q: "Which R function creates a frequency table showing how often each category occurs?",
				a: ["table(data)", "mean(data)", "sd(data)", "cor(data)"],
				c: 0,
			},
			{
				q: "Which set of five integers has a mean of 4 and a mode of 6?",
				a: ["1, 3, 6, 6, 4", "2, 3, 4, 5, 6", "1, 4, 4, 5, 6", "3, 3, 4, 6, 7"],
				c: 0,
				interaction: {
					type: "statistics-set",
					valueCount: 5,
					targetMean: 4,
					targetMode: 6,
				},
			},
			{
				q: "What is the variance of the values (3, 4, 5, 6, 7)?",
				a: ["2", "2.5", "4", "1.5"],
				c: 0,
			},
			{
				q: "As the number of hours spent studying increases, exam scores tend to increase. What type of correlation is this?",
				a: [
					"Positive correlation",
					"Negative correlation",
					"No correlation",
					"Perfect negative correlation",
				],
				c: 0,
			},
			{
				q: "As the number of hours spent gaming increases, hours of sleep tend to decrease. What type of correlation is this?",
				a: [
					"Negative correlation",
					"Positive correlation",
					"No correlation",
					"Perfect positive correlation",
				],
				c: 0,
			},
			{
				q: "A scatter plot shows points scattered randomly with no clear upward or downward pattern. What does this suggest?",
				a: [
					"Little or no correlation",
					"A strong positive correlation",
					"A strong negative correlation",
					"A perfect linear correlation",
				],
				c: 0,
			},
			{
				q: "When two variables have a positive correlation, what generally happens as one variable increases?",
				a: [
					"The other variable tends to increase",
					"The other variable always decreases",
					"The other variable remains constant",
					"The variables become unrelated",
				],
				c: 0,
			},
			{
				q: "When two variables have a negative correlation, what generally happens as one variable increases?",
				a: [
					"The other variable tends to decrease",
					"The other variable tends to increase",
					"Both variables always remain constant",
					"The variables must have identical values",
				],
				c: 0,
			},
			{
				q: "A correlation coefficient is close to +1. What does this indicate?",
				a: [
					"A strong positive linear relationship",
					"A strong negative linear relationship",
					"Little or no linear relationship",
					"A relationship where one variable causes the other",
				],
				c: 0,
			},
			{
				q: "A correlation coefficient is close to -1. What does this indicate?",
				a: [
					"A strong negative linear relationship",
					"A strong positive linear relationship",
					"No relationship between the variables",
					"A perfect positive relationship",
				],
				c: 0,
			},
			{
				q: "A correlation coefficient is close to 0. What does this usually indicate?",
				a: [
					"Little or no linear relationship",
					"A strong positive linear relationship",
					"A strong negative linear relationship",
					"One variable directly causes the other",
				],
				c: 0,
			},
			{
				q: "Two variables have a correlation coefficient of 0.85. How would you describe their linear relationship?",
				a: [
					"Strong positive correlation",
					"Strong negative correlation",
					"Little or no linear correlation",
					"Perfect negative correlation",
				],
				c: 0,
			},
			{
				q: "Two variables have a correlation coefficient of -0.15. Which interpretation is most appropriate?",
				a: [
					"Weak negative linear correlation",
					"Strong positive linear correlation",
					"Perfect negative linear correlation",
					"Strong positive causal relationship",
				],
				c: 0,
			},
			{
				q: "A study finds a correlation between ice cream sales and swimming incidents. What can be concluded from this alone?",
				a: [
					"The correlation does not prove that one causes the other",
					"Ice cream sales directly cause swimming incidents",
					"Swimming incidents directly cause ice cream sales",
					"The two variables cannot be correlated",
				],
				c: 0,
			},
			{
				q: "A scatter plot forms a clear upward-sloping straight-line pattern. Which type of correlation does it show?",
				a: [
					"Positive correlation",
					"Negative correlation",
					"No correlation",
					"Non-numerical correlation only",
				],
				c: 0,
			},
			{
				q: "A scatter plot forms a clear downward-sloping straight-line pattern. Which type of correlation does it show?",
				a: [
					"Negative correlation",
					"Positive correlation",
					"No correlation",
					"Perfect positive correlation",
				],
				c: 0,
			},
			{
				q: "If two variables have a correlation coefficient of exactly +1, what does this mean?",
				a: [
					"They have a perfect positive linear relationship",
					"They have no linear relationship",
					"They have a perfect negative linear relationship",
					"One variable must cause the other",
				],
				c: 0,
			},
			{
				q: "If two variables have a correlation coefficient of exactly -1, what does this mean?",
				a: [
					"They have a perfect negative linear relationship",
					"They have a perfect positive linear relationship",
					"They have no linear relationship",
					"Both variables always increase together",
				],
				c: 0,
			},
			{
				q: "Can two variables have a strong nonlinear relationship even if their Pearson correlation is close to zero?",
				a: [
					"Yes, because Pearson correlation measures linear relationships",
					"No, because zero correlation means no relationship of any kind",
					"No, because all relationships must be linear",
					"Yes, but only when both variables are categorical",
				],
				c: 0,
			},
			{
				q: "What does a Pearson correlation coefficient of 0 indicate?",
				a: [
					"There is no linear correlation between the variables",
					"The variables have a perfect positive linear relationship",
					"The variables have identical values",
					"The variables must have a perfect nonlinear relationship",
				],
				c: 0,
			},
			{
				q: "Can two variables have a Pearson correlation of 0 while still having a relationship?",
				a: [
					"Yes, they may have a nonlinear relationship",
					"No, a correlation of 0 means they are always unrelated",
					"No, a correlation of 0 means both variables are constant",
					"Yes, but only if both variables are categorical",
				],
				c: 0,
			},
			{
				q: "What does a positive Pearson correlation indicate?",
				a: [
					"Higher values of one variable tend to accompany higher values of the other",
					"Higher values of one variable always produce lower values of the other",
					"Both variables must have identical numerical values",
					"Neither variable has any variation",
				],
				c: 0,
			},
			{
				q: "For these 3 plots of (x,y) values, why do they all have a Pearson Correlation of 0?",
				a: [
					"They have no linear correlation, even though their patterns may differ",
					"They contain the same data points in different orders",
					"They all have identical x and y values",
					"They all show a perfect negative linear relationship",
				],
				c: 0,
				i: "./assets/quizimages/lau-datscimidtermpractice/image1.png",
			},
			{
				q: "For n=5 students, and the following data, compute the Correlation between h and s.",
				a: ["0.95", "0.00", "-0.95", "0.50"],
				c: 0,
				i: "./assets/quizimages/lau-datscimidtermpractice/image2.png",
			},
			{
				q: "For the values (2, 4, 8, 16, 32), what is the geometric mean?",
				a: ["8", "12.4", "16", "10"],
				c: 0,
			},
			{
				q: "For the values (2, 4, 8, 16, 32), what is the arithmetic mean?",
				a: ["12.4", "8", "16", "10.5"],
				c: 0,
			},
			{
				q: "Why might the geometric mean be more suitable than the arithmetic mean for values that grow multiplicatively?",
				a: [
					"It accounts for multiplicative growth and proportional changes",
					"It always produces a larger value than the arithmetic mean",
					"It ignores every value except the largest observation",
					"It measures the difference between the largest and smallest values",
				],
				c: 0,
			},
			{
				q: "For the weekly TV sales data (4,5,3,4,5,5,3), what is the unit of the range?",
				a: [
					"TVs sold, because the range uses the original data values",
					"TVs squared, because the values are squared",
					"No units, because the range is a ratio",
					"Days, because the data covers one week",
				],
				c: 0,
			},
			{
				q: "For the weekly TV sales data (4,5,3,4,5,5,3), what is the unit of the variance?",
				a: [
					"TVs squared, because variance uses squared deviations",
					"TVs sold, because variance uses the original values",
					"No units, because variance is dimensionless",
					"Days squared, because the data covers one week",
				],
				c: 0,
			},
			{
				q: "For the weekly TV sales data (4,5,3,4,5,5,3), what is the unit of the standard deviation?",
				a: [
					"TVs sold, because standard deviation is the square root of variance",
					"TVs squared, because standard deviation squares deviations",
					"No units, because standard deviation is dimensionless",
					"Days, because the data covers one week",
				],
				c: 0,
			},
			{
				q: "For the sorted table lengths (55, 66, 67, 69, 70, 72, 78), what is the interquartile range using the median-of-halves method?",
				a: ["6 cm", "12 cm", "15 cm", "7 cm"],
				c: 0,
			},
			{
				q: "Using the 1.5 × IQR rule, which table length is an outlier in (55, 66, 67, 69, 70, 72, 78)?",
				a: ["55 cm", "66 cm", "70 cm", "72 cm"],
				c: 0,
			},
			{
				q: "What does positive skewness indicate about a data distribution?",
				a: [
					"The distribution has a longer tail toward larger values",
					"The distribution has a longer tail toward smaller values",
					"Every value occurs with equal frequency",
					"The distribution must be perfectly symmetric",
				],
				c: 0,
			},
			{
				q: "Given the values (2, 3, 4, 5, 16), what type of skewness does the dataset most likely have?",
				a: [
					"Positive skewness",
					"Negative skewness",
					"Zero skewness",
					"Perfectly uniform distribution",
				],
				c: 0,
			},
			{
				q: "A dataset contains many high values and a few unusually low values, creating a long tail on the left. What type of skewness does it have?",
				a: [
					"Negative skewness",
					"Positive skewness",
					"Zero skewness",
					"No variability",
				],
				c: 0,
			},
			{
				q: "A distribution is approximately symmetrical, with similar tails on both sides. What type of skewness would you expect?",
				a: [
					"Zero skewness",
					"Positive skewness",
					"Negative skewness",
					"Maximum positive skewness",
				],
				c: 0,
			},
			{
				q: "A dataset has most of its values clustered on the left, with a few extremely large values extending the tail to the right. How is the distribution skewed?",
				a: [
					"Positively skewed",
					"Negatively skewed",
					"Symmetrical",
					"Uniformly distributed",
				],
				c: 0,
			},
			{
				q: "What does a histogram display?",
				a: [
					"The frequency of numerical values grouped into intervals",
					"The relationship between two numerical variables",
					"The proportion of each category as slices of a circle",
					"The cumulative total of observations in a dataset",
				],
				c: 0,
			},
			{
				q: "What does a bar chart display?",
				a: [
					"The frequency or value associated with each category",
					"The distribution of continuous values using connected points",
					"The correlation between two numerical variables",
					"The cumulative frequency across numerical intervals",
				],
				c: 0,
			},
			{
				q: "What does a pie chart display?",
				a: [
					"Each category's proportion of the overall total",
					"The frequency of values across continuous intervals",
					"The relationship between two numerical variables",
					"The spread of values around the mean",
				],
				c: 0,
			},
			{
				q: "What does a frequency polygon display?",
				a: [
					"Frequencies for intervals connected by line segments",
					"Categories represented as separate rectangular bars",
					"Proportions represented as slices of a circle",
					"Individual observations plotted against two variables",
				],
				c: 0,
			},
			{
				q: "What does an ogive (cumulative frequency graph) display?",
				a: [
					"The running total of frequencies up to each value or interval",
					"The proportion of each category in a circular chart",
					"The frequency of each category using separate bars",
					"The relationship between two numerical variables",
				],
				c: 0,
			},
			{
				q: "What does a scatter plot display?",
				a: [
					"The relationship between two numerical variables",
					"The frequency of a single variable grouped into intervals",
					"The proportion of each category in a dataset",
					"The cumulative frequency of observations",
				],
				c: 0,
			},
			{
				q: "What does a box plot display?",
				a: [
					"The median, quartiles, spread, and potential outliers",
					"The frequency of each category as rectangular bars",
					"The relationship between two categorical variables",
					"The cumulative frequency across all observations",
				],
				c: 0,
			},
			{
				q: "What does a frequency table show?",
				a: [
					"The number of times each value or category occurs",
					"The correlation coefficient between two variables",
					"The mean and standard deviation of every category",
					"The order in which observations were collected",
				],
				c: 0,
			},
			{
				q: "Which chart is most appropriate for showing how a numerical variable is distributed across intervals?",
				a: ["Histogram", "Pie chart", "Scatter plot", "Network diagram"],
				c: 0,
			},
			{
				q: "Which chart is best for comparing frequencies across distinct categories?",
				a: ["Bar chart", "Histogram", "Ogive", "Scatter plot"],
				c: 0,
			},
			{
				q: "Which chart is best for showing how a total is divided among categories?",
				a: ["Pie chart", "Scatter plot", "Frequency polygon", "Box plot"],
				c: 0,
			},
			{
				q: "Which graph is useful for identifying the median, quartiles, and potential outliers?",
				a: ["Box plot", "Pie chart", "Frequency polygon", "Bar chart"],
				c: 0,
			},
			{
				q: "In R, what does the statement dx = x - mean(x) do?",
				a: [
					"Subtracts the mean of x from every value in x",
					"Adds the mean of x to every value in x",
					"Sorts x from smallest to largest",
					"Divides every value in x by its mean",
				],
				c: 0,
			},
			{
				q: "Which R command computes the correlation between iris petal length and petal width?",
				a: [
					"cor(iris$Petal.Length, iris$Petal.Width)",
					"mean(iris$Petal.Length, iris$Petal.Width)",
					"plot(iris$Petal.Length, iris$Petal.Width)",
					"var(iris$Petal.Length + iris$Petal.Width)",
				],
				c: 0,
			},
			{
				q: "What is a data frame in R?",
				a: [
					"A tabular structure containing rows and columns",
					"A single numeric value representing the mean",
					"A function that automatically trains a classifier",
					"A chart that displays only categorical frequencies",
				],
				c: 0,
			},
			{
				q: "Which R function is commonly used to create a basic scatter plot?",
				a: ["plot(x, y)", "scatter(x, y)", "graph(x, y)", "array(x, y)"],
				c: 0,
			},
			{
				q: "In R, what do the arguments x and y represent in plot(x, y) when creating a scatter plot?",
				a: [
					"The x-axis and y-axis values for each point",
					"The minimum and maximum values of the dataset",
					"The mean and standard deviation of the data",
					"The title and labels of the graph",
				],
				c: 0,
			},
			{
				q: "Which R code correctly creates a scatter plot using two numeric vectors named height and weight?",
				a: [
					"plot(height, weight)",
					"scatter(height, weight)",
					"array(height, weight)",
					"cor(height, weight)",
				],
				c: 0,
			},
			{
				q: "Which R function creates a one-dimensional array or vector of values?",
				a: [
					"c(2, 4, 6, 8)",
					"plot(2, 4, 6, 8)",
					"cor(2, 4, 6, 8)",
					"mean(2, 4, 6, 8)",
				],
				c: 0,
			},
			{
				q: "What does the R expression values <- c(3, 5, 7, 9) do?",
				a: [
					"Stores four values in a vector named values",
					"Creates a scatter plot of four points",
					"Calculates the average of the four values",
					"Calculates the correlation between four variables",
				],
				c: 0,
			},
			{
				q: "Given values <- c(10, 20, 30, 40), what does values[2] return in R?",
				a: ["20", "10", "30", "40"],
				c: 0,
			},
			{
				q: "How do you access the third element of a vector named scores in R?",
				a: ["scores[3]", "scores(3)", "scores{3}", "scores[2]"],
				c: 0,
			},
			{
				q: "Given x <- c(1, 2, 3) and y <- c(4, 5, 6), what does plot(x, y) display?",
				a: [
					"Three points: (1,4), (2,5), and (3,6)",
					"A bar chart comparing the two vectors",
					"A histogram of all six values",
					"A single point showing the mean of each vector",
				],
				c: 0,
			},
			{
				q: "What must generally be true of two vectors used as x and y values in an R scatter plot?",
				a: [
					"They must have the same length so each x value pairs with a y value",
					"They must contain exactly the same numerical values",
					"They must both contain only positive numbers",
					"They must be sorted in descending order",
				],
				c: 0,
			},
			{
				q: "Which R function combines multiple values into a single vector?",
				a: ["c()", "plot()", "cor()", "sd()"],
				c: 0,
			},
			{
				q: "Given the values (2, 4, 6, 8), what are the min-max normalized values using the formula (x - min) / (max - min)?",
				a: [
					"0, 0.33, 0.67, 1",
					"0.25, 0.5, 0.75, 1",
					"2, 4, 6, 8",
					"0, 0.5, 1, 1.5",
				],
				c: 0,
			},
			{
				q: "In Python, which code correctly draws a correlation heatmap for a DataFrame named df?",
				a: [
					"sns.heatmap(df.corr(), annot=True)",
					"plt.scatter(df.corr(), annot=True)",
					"df.plot(correlation=True)",
					"sns.histplot(df.corr(), annot=True)",
				],
				c: 0,
			},
			{
				q: "When analyzing a correlation heatmap, how do you identify which variables have the strongest linear relationship?",
				a: [
					"Look for correlation values closest to +1 or -1",
					"Look for correlation values closest to 0",
					"Look for the variables with the largest averages",
					"Look for the darkest cells regardless of their values",
				],
				c: 0,
			},
			{
				q: "A correlation heatmap shows a value of -0.92 between two variables. What does this indicate?",
				a: [
					"A strong negative linear relationship",
					"A strong positive linear relationship",
					"Little or no linear relationship",
					"One variable directly causes the other",
				],
				c: 0,
			},
			{
				q: "When examining a correlation heatmap, what does a value close to 0 between two variables indicate?",
				a: [
					"Little or no linear relationship",
					"A strong positive linear relationship",
					"A strong negative linear relationship",
					"The variables have identical values",
				],
				c: 0,
			},
			{
				q: "In R, which command draws a box plot for the values stored in a vector named scores?",
				a: [
					"boxplot(scores)",
					"hist(scores)",
					"plot(scores)",
					"barplot(scores)",
				],
				c: 0,
			},
			{
				q: "In R, which code correctly draws a box plot for the values 4, 7, 8, 10, and 15?",
				a: [
					"boxplot(c(4, 7, 8, 10, 15))",
					"hist(c(4, 7, 8, 10, 15))",
					"boxplot(4, 7, 8, 10, 15)",
					"plotbox(c(4, 7, 8, 10, 15))",
				],
				c: 0,
			},
			{
				q: "In R, what does the command boxplot(c(2, 5, 7, 9, 12)) produce?",
				a: [
					"A box plot summarizing the distribution of the values",
					"A histogram showing the frequency of each value",
					"A scatter plot comparing two variables",
					"A table listing the values in ascending order",
				],
				c: 0,
			},
			{
				q: "What is the expected value of a fair four-sided die numbered 1 through 4?",
				a: ["2.5", "2", "3", "4"],
				c: 0,
			},
			{
				q: "How is the expected value of a discrete random variable calculated?",
				a: [
					"Multiply each possible value by its probability and sum the products",
					"Add all possible values and divide by the number of variables",
					"Multiply all possible values together and take the square root",
					"Subtract the smallest value from the largest value",
				],
				c: 0,
			},
			{
				q: "What is supervised learning?",
				a: [
					"Learning from examples that include known target outputs",
					"Finding patterns in data without target labels",
					"Sorting records alphabetically without using their features",
					"Reducing a dataset to a single observation",
				],
				c: 0,
			},
			{
				q: "What is unsupervised learning?",
				a: [
					"Finding patterns or structure in data without known target labels",
					"Learning exclusively from examples with known answers",
					"Using only manually assigned output categories",
					"Calculating a target value from a fixed equation",
				],
				c: 0,
			},
			{
				q: "What is the main idea behind k-nearest neighbors (kNN) classification?",
				a: [
					"Classify a new data point using the labels of its nearest neighbors",
					"Classify data by sorting all values alphabetically",
					"Assign every data point to the most common class in the dataset",
					"Predict a class by calculating the mean of all features",
				],
				c: 0,
			},
			{
				q: "When using kNN classification, how do you determine the nearest neighbors of a new query point?",
				a: [
					"Calculate the distance from the query to each training point and select the smallest distances",
					"Select the training points with the largest feature values",
					"Choose the training points with the most common class labels",
					"Calculate the average distance between every pair of training points",
				],
				c: 0,
			},
			{
				q: "A kNN classifier uses k = 3. The three nearest neighbors have labels A, B, and A. What class is predicted?",
				a: [
					"Class A, because it receives the majority of the votes",
					"Class B, because it is different from the other labels",
					"Neither class, because all labels must match",
					"Class B, because it has the smallest number of votes",
				],
				c: 0,
			},
			{
				q: "What type of problem is logistic regression primarily used for?",
				a: [
					"Classification, especially predicting between two classes",
					"Clustering data into groups without labels",
					"Predicting continuous numerical values only",
					"Sorting data points by their distance from the mean",
				],
				c: 0,
			},
			{
				q: "Which type of target data is logistic regression best suited for?",
				a: [
					"Categorical outcomes, such as yes/no or pass/fail",
					"Continuous outcomes, such as temperature or height",
					"Unlabeled data with no known categories",
					"Numerical measurements that must be sorted",
				],
				c: 0,
			},
			{
				q: "Why does logistic regression use the sigmoid activation function?",
				a: [
					"To convert a model's output into a value between 0 and 1",
					"To convert every input into a negative number",
					"To calculate the distance between two data points",
					"To guarantee that every prediction is exactly 0 or 1",
				],
				c: 0,
			},
			{
				q: "A logistic regression model outputs a sigmoid value of 0.85. How can this value be interpreted in binary classification?",
				a: [
					"The model estimates an 85% probability of the positive class",
					"The model predicts a value of exactly 85 for the target",
					"The model estimates an 85% probability of the negative class",
					"The model guarantees that the positive class is correct",
				],
				c: 0,
			},
			{
				q: "How does logistic regression typically turn a sigmoid output into a binary class prediction?",
				a: [
					"It compares the output to a threshold, often 0.5",
					"It rounds every output up to the nearest whole number",
					"It selects the class with the largest feature value",
					"It compares the output to the mean of the input data",
				],
				c: 0,
			},
			{
				q: "Which is an example of a problem where logistic regression would be useful?",
				a: [
					"Predicting whether a student passes or fails based on study hours",
					"Predicting the exact temperature tomorrow in degrees",
					"Grouping customers without knowing their categories",
					"Calculating the average height of a group of students",
				],
				c: 0,
			},
			{
				q: "When creating example data by hand for logistic regression, what should the target labels represent?",
				a: [
					"The category to predict, such as pass (1) or fail (0)",
					"The average of all input feature values",
					"The distance between each pair of observations",
					"The name of the Python library being used",
				],
				c: 0,
			},
			{
				q: "Given the linear regression equation Y = 5 + 2X, what is the predicted Y value when X = 3?",
				a: ["11", "10", "8", "15"],
				c: 0,
			},
			{
				q: "Using the equation Y = 5 + 2X, what are the corresponding Y values when X = 1, 2, 3, 4, and 5?",
				a: [
					"7, 9, 11, 13, 15",
					"5, 7, 9, 11, 13",
					"2, 4, 6, 8, 10",
					"7, 8, 9, 10, 11",
				],
				c: 0,
			},
			{
				q: "In the linear regression equation Y = β₀ + β₁X, what does β₀ represent?",
				a: [
					"The Y-intercept of the regression line",
					"The slope of the regression line",
					"The sum of squared residuals",
					"The total variation in Y",
				],
				c: 0,
			},
			{
				q: "In the linear regression equation Y = β₀ + β₁X, what does β₁ represent?",
				a: [
					"The change in predicted Y for each one-unit increase in X",
					"The predicted value of Y when X equals zero",
					"The average of all observed Y values",
					"The total number of observations",
				],
				c: 0,
			},
			{
				q: "Given the data points (1, 7), (2, 9), (3, 11), (4, 13), and (5, 15), what are β₀ and β₁ for the best-fit linear regression line?",
				a: [
					"β₀ = 5 and β₁ = 2",
					"β₀ = 2 and β₁ = 5",
					"β₀ = 7 and β₁ = 1",
					"β₀ = 0 and β₁ = 3",
				],
				c: 0,
			},
			{
				q: "In linear regression, what does the residual for an observation represent?",
				a: [
					"The actual Y value minus the predicted Y value",
					"The predicted Y value minus the actual X value",
					"The difference between the mean X and mean Y",
					"The sum of all predicted Y values",
				],
				c: 0,
			},
			{
				q: "What does RSS (Residual Sum of Squares) measure in linear regression?",
				a: [
					"The sum of squared differences between actual and predicted Y values",
					"The sum of all actual Y values",
					"The squared difference between the largest and smallest X values",
					"The total number of observations multiplied by the mean",
				],
				c: 0,
			},
			{
				q: "What does TSS (Total Sum of Squares) measure in linear regression?",
				a: [
					"The total squared variation of actual Y values around their mean",
					"The sum of squared differences between X and predicted Y",
					"The total number of correctly predicted observations",
					"The squared difference between the slope and intercept",
				],
				c: 0,
			},
			{
				q: "A linear regression model has TSS = 100 and RSS = 25. Using R² = 1 - RSS/TSS, what is R²?",
				a: ["0.75", "0.25", "0.50", "0.95"],
				c: 0,
			},
			{
				q: "What does an R² value of 0.90 indicate for a linear regression model?",
				a: [
					"The model explains 90% of the variation in the response variable",
					"The model predicts every observation with 90% accuracy",
					"The model has a residual sum of squares equal to 90",
					"The model's slope must be equal to 0.90",
				],
				c: 0,
			},
			{
				q: "In Python, which library can be used to fit a linear regression model and estimate its intercept and coefficient?",
				a: [
					"sklearn.linear_model.LinearRegression",
					"seaborn.heatmap",
					"sklearn.cluster.KMeans",
					"matplotlib.pyplot.hist",
				],
				c: 0,
			},
			{
				q: "In Python, after fitting a LinearRegression model named model, which attributes provide the intercept and slope for a single-feature model?",
				a: [
					"model.intercept_ and model.coef_",
					"model.mean_ and model.median_",
					"model.rss_ and model.tss_",
					"model.x_values and model.y_values",
				],
				c: 0,
			},
			{
				q: "What distinguishes multiple linear regression from simple linear regression?",
				a: [
					"It uses two or more input features to predict a response variable",
					"It predicts multiple response variables using no input features",
					"It uses only one input feature but fits several lines",
					"It classifies observations into categories instead of predicting values",
				],
				c: 0,
			},
			{
				q: "Which equation represents multiple linear regression with two input features, X₁ and X₂?",
				a: [
					"Y = β₀ + β₁X₁ + β₂X₂",
					"Y = β₀ + β₁X",
					"Y = X₁ × X₂",
					"Y = β₀ + β₁ + β₂",
				],
				c: 0,
			},
			{
				q: "For the plot on the right, why the curves for the training set and test set would look like that.",
				a: [
					"Training accuracy increases as the model learns, while test accuracy eventually decreases due to overfitting",
					"Both curves increase continuously because more training data always improves accuracy on every dataset",
					"Training accuracy decreases as the model learns, while test accuracy increases due to overfitting",
					"Test accuracy increases continuously because the model memorizes the training data more accurately",
				],
				c: 0,
				i: "./assets/quizimages/lau-datscimidtermpractice/image3.png",
			},
			{
				q: "How would you use a validation dataset when developing a machine learning model?",
				a: [
					"To compare model settings and help select the best model",
					"To train the model using every available observation",
					"To replace the testing dataset during final evaluation",
					"To store the model's predicted values permanently",
				],
				c: 0,
			},
			{
				q: "What is the main difference between a validation dataset and a testing dataset?",
				a: [
					"Validation helps tune the model, while testing evaluates its final performance",
					"Validation trains the model, while testing adjusts its parameters",
					"Validation contains input data, while testing contains only labels",
					"Validation measures training speed, while testing measures memory usage",
				],
				c: 0,
			},
			{
				q: "Are validation and testing datasets both used to judge the accuracy of a trained model?",
				a: [
					"Yes, validation helps with model selection and testing assesses final accuracy",
					"No, only the training dataset can be used to measure accuracy",
					"Yes, both datasets must be used to train the model's parameters",
					"No, neither dataset can be used to evaluate model performance",
				],
				c: 0,
			},
			{
				q: "For 2-fold cross validation, you split the whole data set into one part for training (50% of it) and one part for validation (50%). How is this then different than just taking 50% of the whole set as the validation data set?",
				a: [
					"Each half takes a turn being used for validation, so both halves are used for training and validation",
					"The model is trained on the entire dataset and validated using the same data",
					"Only the first half is used for training, while the second half is always used for validation",
					"The dataset is divided into two parts, but neither part is used to validate the model",
				],
				c: 0,
			},
			{
				q: "Describe the main concepts of k-fold cross-validation in your own words.",
				a: [
					"Split the dataset into k parts, then repeatedly train on k-1 parts and validate on the remaining part",
					"Split the dataset into k parts and use all of them only for training the model",
					"Train the model once on half the dataset and test it on the other half",
					"Create k models that all use exactly the same training and validation data",
				],
				c: 0,
			},
			{
				q: "For a problem with 2 output classes, given a set of actual classification outputs and predicted outputs, what should a confusion matrix show?",
				a: [
					"The counts of correct and incorrect predictions for each class",
					"The average value of the input features for each class",
					"The training and validation accuracy for each fold",
					"The correlation between the actual and predicted numerical values",
				],
				c: 0,
			},
			{
				q: "For a problem with 2 output classes, a confusion matrix shows 8 true positives, 3 false positives, 2 false negatives, and 7 true negatives. How many predictions were classified correctly?",
				a: ["15", "10", "13", "20"],
				c: 0,
			},
			{
				q: "For a problem with 2 output classes, what does a false positive in a confusion matrix mean?",
				a: [
					"The predicted class is positive, but the actual class is negative",
					"The predicted class is negative, but the actual class is positive",
					"The predicted class is positive, and the actual class is positive",
					"The predicted class is negative, and the actual class is negative",
				],
				c: 0,
			},
			{
				q: "For linear regression, what does the RSS (Residual Sum of Squares) term describe?",
				a: [
					"The sum of squared differences between actual and predicted Y values",
					"The sum of all actual Y values in the dataset",
					"The average difference between the input and output values",
					"The total variation of X values around their mean",
				],
				c: 0,
			},
			{
				q: "In linear regression, how is RSS related to the function y = f(x)?",
				a: [
					"It measures how far the predicted values from f(x) are from the actual Y values",
					"It measures the average of all input X values used by f(x)",
					"It measures how many input features are included in f(x)",
					"It measures the difference between the slope and intercept of f(x)",
				],
				c: 0,
			},
			{
				q: "How does RSS work intuitively in linear regression?",
				a: [
					"It squares and adds the prediction errors to measure how far predictions are from actual values",
					"It adds all predicted values together to determine the model's slope",
					"It counts how many observations are included in the training dataset",
					"It measures the distance between every pair of input values",
				],
				c: 0,
			},
			{
				q: "What happens to RSS when a trained linear regression model fits the data well?",
				a: [
					"RSS is small because the predicted values are close to the actual values",
					"RSS is large because the predicted values are close to the actual values",
					"RSS must equal the number of samples in the dataset",
					"RSS becomes negative when the model predicts accurately",
				],
				c: 0,
			},
			{
				q: "What happens to RSS when a trained linear regression model does not fit the data well?",
				a: [
					"RSS is generally large because the prediction errors are larger",
					"RSS becomes zero because the model cannot fit the data",
					"RSS becomes negative because the errors are squared",
					"RSS always equals the mean of the actual Y values",
				],
				c: 0,
			},
		],
		statisticsPractice: statisticsPracticeQuestions,
	},

	SoftEngi: {
		quiz1: [
			{
				q: "What is software engineering?",
				a: [
					"A branch of computer science and engineering focused on designing, developing, testing, and maintaining software",
					"A practice focused on producing source code as quickly as possible, without broader system concerns",
					"A discipline concerned only with checking finished software for defects before release",
					"A field focused on designing physical computer components rather than software systems",
				],
				c: 0,
			},
			{
				q: "Why is programming alone not enough when building large software systems?",
				a: [
					"Large systems must also address requirements, reliability, security, maintainability, scalability, and change",
					"Programming languages are inherently unsuitable for applications with many users or features",
					"Programming is useful only for database tasks and cannot support other system components",
					"Large systems can be released without testing because their size prevents meaningful checks",
				],
				c: 0,
			},
			{
				q: "What is the main difference between programming and software engineering?",
				a: [
					"Programming focuses on making code work, while software engineering focuses on making the entire system succeed",
					"Programming is mainly about defining requirements, while software engineering only implements code",
					"Programming is a hardware design activity, while software engineering is limited to software testing",
					"The terms describe the same activity and differ only in how developers name their work",
				],
				c: 0,
			},
			{
				q: "Which sequence best represents the software engineering process?",
				a: [
					"Requirements → Design → Code → Test → Deploy → Evolve",
					"Code → Deploy → Requirements → Design → Test → Delete",
					"Design → Code → Requirements → Deploy → Test → Evolve",
					"Test → Code → Design → Requirements → Deploy → Evolve",
				],
				c: 0,
			},
			{
				q: "A developer creates an application that works correctly on their laptop, but it cannot handle thousands of users. What concept from the lecture does this demonstrate?",
				a: [
					"A system can work technically while still failing to meet software engineering requirements such as scalability",
					"An application is good software whenever it runs on its developer's computer, regardless of its limits",
					"The main problem is that the developer chose a programming language that cannot support many users",
					"Testing is unnecessary once an application works for one person on a single computer",
				],
				c: 0,
			},
			{
				q: "Which of the following is NOT one of the qualities of good software?",
				a: [
					"Dependable and secure",
					"Maintainable",
					"Efficient",
					"Guaranteed to require no future changes",
				],
				c: 3,
			},
			{
				q: "A banking application calculates every balance correctly but allows users to access other customers' accounts. Which software quality is most clearly suffering?",
				a: ["Security", "Efficiency", "Maintainability", "Compatibility"],
				c: 0,
			},
			{
				q: "A video streaming application is easy to use and fast, but every modification breaks another feature. Which quality is suffering?",
				a: [
					"Maintainability",
					"Efficiency",
					"Acceptability",
					"Physical safety",
				],
				c: 0,
			},
			{
				q: "A banking application works correctly, but every page takes 25 seconds to load. Which quality is most clearly affected?",
				a: ["Efficiency", "Security", "Maintainability", "Acceptability"],
				c: 0,
			},
			{
				q: "Why is maintainability important according to the slideshow?",
				a: [
					"Software changes are inevitable, so adding or modifying features should be manageable",
					"Software should remain unchanged after release so developers do not introduce new defects",
					"Maintainability matters only while the initial version is being written and tested",
					"Maintainable code makes testing unnecessary because future changes are always safe",
				],
				c: 0,
			},
			{
				q: "What does it mean for software to be dependable and secure?",
				a: [
					"It should avoid causing physical or economic harm and prevent malicious attacks",
					"It should always be implemented with the newest programming language available",
					"It should be designed so that developers never need to maintain it after release",
					"It should run on one carefully selected computer rather than a range of environments",
				],
				c: 0,
			},
			{
				q: "A team builds software without discussing requirements first. Different developers make incompatible assumptions about the system. What is a likely result?",
				a: [
					"Integration failures, defects, security risks, rework, and missed deadlines",
					"The project will automatically become more efficient",
					"The lack of requirements will eliminate defects",
					"The project will require less communication but have no other consequences",
				],
				c: 0,
			},
			{
				q: "Why does the slideshow emphasize that software engineering should be systematic rather than ad-hoc?",
				a: [
					"A structured approach provides defined processes, methods, and evidence instead of relying on unplanned coding",
					"Ad-hoc development is unreliable mainly because it tends to use too many programming languages",
					"Systematic development replaces the need for people to make engineering decisions",
					"Following a defined process guarantees that the finished software will contain no defects",
				],
				c: 0,
			},
			{
				q: "A software team receives new requirements every week. Which software engineering mindset is most appropriate?",
				a: [
					"Treat the software as evolutionary and prepare for continual change",
					"Assume the original requirements can never change",
					"Rewrite the entire application after every requirement change",
					"Stop testing once Version 1.0 works",
				],
				c: 0,
			},
			{
				q: "Which statement best explains why building software is difficult?",
				a: [
					"Users, technology, regulations, security threats, scale, teams, budgets, and requirements can all change",
					"Software is difficult primarily because programming languages cannot be understood consistently",
					"Software projects are difficult only before release because finished systems do not change",
					"Hardware limitations are the sole source of difficulty in building software systems",
				],
				c: 0,
			},
			{
				q: "A team successfully releases Version 1.0 but struggles when users request major changes. What lesson from the slideshow best applies?",
				a: [
					"Software engineering must prepare software to survive future versions and changing conditions",
					"A Version 1.0 release should be treated as the final product, with no planned revisions",
					"Requested changes should be postponed until the current version stops working entirely",
					"The team should stop gathering user feedback so requirements cannot continue to evolve",
				],
				c: 0,
			},
			{
				q: "What is a software process?",
				a: [
					"A structured way of building software",
					"A programming language used to build software",
					"A tool used exclusively for debugging",
					"A document containing only source code",
				],
				c: 0,
			},
			{
				q: "What question does the Specification/Requirements stage answer?",
				a: [
					"What should we build?",
					"How should we deploy it?",
					"Did we build it correctly?",
					"How should we modify the code next year?",
				],
				c: 0,
			},
			{
				q: "What question does the Design stage answer?",
				a: [
					"How should we build it?",
					"What should the customer buy?",
					"Did we test every line of code?",
					"When should the software be retired?",
				],
				c: 0,
			},
			{
				q: "What is the purpose of Verification and Validation?",
				a: [
					"To determine whether the software was built correctly and meets the intended needs",
					"To select the programming language and tools before requirements are considered",
					"To replace the documented requirements with implementation code as the project proceeds",
					"To remove users from the process once developers have completed the initial design",
				],
				c: 0,
			},
			{
				q: "What does the Evolution stage of the software process address?",
				a: [
					"What happens when the software needs to change",
					"How to write the first line of code",
					"How to purchase computer hardware",
					"How to remove all documentation",
				],
				c: 0,
			},
			{
				q: "A process step has a clearly defined objective, input, and output. Why is this useful?",
				a: [
					"It makes the work more structured and allows the result of the step to be checked",
					"It guarantees that developers cannot make mistakes while performing the process step",
					"It allows the work to be completed without people who have specialized skills",
					"It removes the need to identify requirements before development begins",
				],
				c: 0,
			},
			{
				q: "Why should a good software process support early detection of faults?",
				a: [
					"Late detection is more costly and can lead to more rework",
					"Early detection makes testing unnecessary",
					"Faults found early cannot affect software quality",
					"Late detection is always cheaper",
				],
				c: 0,
			},
			{
				q: "A development team follows the same defined process across several projects and can predict what activities will occur. Which characteristic of a good process does this demonstrate?",
				a: [
					"Predictability and repeatability",
					"Randomness",
					"Ad-hoc development",
					"Elimination of testing",
				],
				c: 0,
			},
			{
				q: "Why should a software process support testing and maintainability?",
				a: [
					"A good process should produce testable outcomes and make the software easier to adapt to changes",
					"Testing should prevent any future changes by ensuring the first release is permanently complete",
					"Maintainability means keeping the software fixed so developers cannot modify its behavior",
					"Testing should be delayed until the project has been abandoned and is no longer maintained",
				],
				c: 0,
			},
			{
				q: "A team decides to immediately code a hospital database without clearly determining what the system should do. Why is this a poor software engineering decision?",
				a: [
					"Unclear requirements can lead to incompatible designs, defects, security risks, rework, and missed deadlines",
					"Starting implementation first guarantees the intended requirements will become clear without discussion",
					"Database systems do not need requirements because their behavior is determined entirely by data",
					"Hospital software is simple enough that a defined development process would add no value",
				],
				c: 0,
			},
			{
				q: "Why would simply hiring more programmers not necessarily solve the problems of a growing software system?",
				a: [
					"More developers do not automatically solve problems involving requirements, coordination, security, scalability, maintainability, and process",
					"Adding developers always makes a project less reliable, regardless of how the team is organized",
					"Software programming cannot be divided among people working together on one system",
					"Hiring additional programmers prevents stakeholders from revising the system's requirements",
				],
				c: 0,
			},
			{
				q: "A team has software that works but only one developer understands the code. From a software engineering perspective, what is the main concern?",
				a: [
					"Maintainability and understandability are poor because the system is difficult for others to safely modify",
					"The system should be considered efficient simply because one developer can operate it",
					"The system cannot have requirements if only one developer understands its implementation",
					"The system must be secure because knowledge of the code is limited to one person",
				],
				c: 0,
			},
			{
				q: "Which statement best justifies the idea that 'good software' means more than 'software that works'?",
				a: [
					"Software must also consider qualities such as security, reliability, usability, efficiency, maintainability, and scalability",
					"Software that runs successfully does not need any further testing or quality evaluation",
					"Correctness is unimportant as long as users can open the software and interact with it",
					"Software quality can be measured entirely by counting the lines of source code",
				],
				c: 0,
			},
			{
				q: "A team uses GitHub pull requests and code reviews during development. Which modern software engineering practice from the slideshow does this represent?",
				a: [
					"Collaborative development",
					"Cloud-native systems",
					"AI-assisted engineering",
					"Only traditional programming",
				],
				c: 0,
			},
			{
				q: "A company automatically runs tests whenever developers submit changes and uses automated deployment pipelines. Which modern practice does this best represent?",
				a: [
					"Continuous engineering using automated tests and CI/CD",
					"Only manual development",
					"Traditional waterfall-only development",
					"Requirements gathering",
				],
				c: 0,
			},
			{
				q: "A team uses Scrum and repeatedly gathers feedback while developing a product. Which modern software engineering approach is being demonstrated?",
				a: [
					"Iterative development",
					"Hardware engineering",
					"Database normalization",
					"Manual deployment",
				],
				c: 0,
			},
			{
				q: "A system is built using APIs, services, containers, and cloud infrastructure. Which modern software engineering area from the slideshow does this represent?",
				a: [
					"Cloud-native systems",
					"Collaborative development only",
					"Manual testing",
					"Traditional debugging",
				],
				c: 0,
			},
			{
				q: "A team uses AI to help generate code, create tests, review code, and produce documentation. Which concept from the slideshow does this demonstrate?",
				a: [
					"AI-assisted engineering",
					"Cloud-native development",
					"Only requirements engineering",
					"Manual software engineering",
				],
				c: 0,
			},
			{
				q: "A team is deciding whether to prioritize making a feature work quickly or designing it so that future developers can safely modify it. Which decision better reflects software engineering, and why?",
				a: [
					"Designing for future modification because software engineering prepares systems for change and maintainability",
					"Making it work once because future changes are never expected",
					"Avoiding both approaches because software engineering only concerns testing",
					"Writing more code because more code always means better software",
				],
				c: 0,
			},
			{
				q: "What is the main idea behind the statement 'We don't just build software. We engineer software that can survive change'?",
				a: [
					"Software should be designed to handle future changes and evolve over time",
					"Software should never be modified after release",
					"Software should only focus on making the first version work",
					"Software should avoid user feedback",
				],
				c: 0,
			},
			{
				q: "Which sequence represents the learning approach?",
				a: [
					"Learn → Apply → Build → Break → Improve → Change → Evolve",
					"Build → Learn → Deploy → Forget → Replace → Repeat",
					"Code → Test → Submit → Finish → Stop → Restart",
					"Plan → Code → Submit → Ignore → Deploy → Finish",
				],
				c: 0,
			},
			{
				q: "Why does the course emphasize practice rather than only listening to lectures?",
				a: [
					"Software engineering skills require students to apply concepts and practice engineering decisions",
					"Software engineering can only be learned through programming competitions",
					"Lectures are not part of the course",
					"Practice eliminates the need to understand concepts",
				],
				c: 0,
			},
			{
				q: "Which topic belongs to the Foundations portion of the course?",
				a: [
					"Software Engineering, SDLC, processes, Agile, XP, Scrum, planning, and risk",
					"Modern APIs and cloud services, without the software process and planning topics",
					"Software testing and refactoring practices, without the introductory foundations",
					"Ethical practice and responsible AI, without development or project-process content",
				],
				c: 0,
			},
			{
				q: "Which topics are included in the Design portion of the software engineering journey?",
				a: [
					"Requirements, User Stories, UML, Design Patterns, and Architecture",
					"Testing, TDD, CI, and version control",
					"Cloud, APIs, and microservices only",
					"Ethics, accountability, and responsible AI only",
				],
				c: 0,
			},
			{
				q: "Which topics are part of Build & Verify?",
				a: [
					"Clean Code, SOLID, Testing, TDD, Version Control, and CI",
					"User Stories, UML, and Architecture only",
					"Distributed Systems and Microservices only",
					"Planning, risk, and Scrum only",
				],
				c: 0,
			},
			{
				q: "A developer finishes a feature but the code contains duplicated logic and is difficult to modify. Which part of the course journey is most relevant?",
				a: [
					"Improve & Evolve, including code smells and refactoring",
					"Foundations only",
					"Professional Practice only",
					"Project team formation",
				],
				c: 0,
			},
			{
				q: "Why is technical debt included in the Improve & Evolve portion of the course?",
				a: [
					"Software may accumulate problems that make future changes more difficult and require improvement",
					"Technical debt means a project has borrowed money",
					"Technical debt guarantees that software will become faster",
					"Technical debt eliminates the need for maintenance",
				],
				c: 0,
			},
			{
				q: "Which topic belongs to Modern Software Engineering?",
				a: [
					"Distributed Systems, APIs, Microservices, Cloud, AI-Assisted SE, and Agentic SE",
					"UML and requirements analysis, without distributed or cloud-based systems",
					"Scrum and Extreme Programming practices, without modern architecture topics",
					"Clean code and SOLID design principles, without cloud or AI-assisted work",
				],
				c: 0,
			},
			{
				q: "A developer uses an AI system to help generate code but reviews the output before accepting it. Which course area does this relate to?",
				a: [
					"AI-Assisted Software Engineering and professional engineering responsibility",
					"Forming a project team and assigning responsibilities without using engineering tools",
					"Modeling software structure with UML diagrams without evaluating AI-generated code",
					"Tracking source changes in version control without reviewing generated output",
				],
				c: 0,
			},
			{
				q: "Why does the course include Professional Practice as part of software engineering?",
				a: [
					"Engineering involves responsibility, including human oversight, ethics, accountability, and responsible AI",
					"Professional practice is limited to increasing the amount of code an engineer produces",
					"Software engineering decisions have no consequences for users or other affected people",
					"Professional conduct is intended to replace technical knowledge and engineering skills",
				],
				c: 0,
			},
			{
				q: "What is the purpose of lectures in the course?",
				a: [
					"To understand concepts, examples, real-world cases, and demonstrations",
					"To complete and submit the entire team software project during class meetings",
					"To replace practical labs and individual assignments with instructor presentations",
					"To perform programming exercises without discussing concepts or real-world cases",
				],
				c: 0,
			},
			{
				q: "What is the main purpose of labs?",
				a: [
					"To practice Git, testing, UML, refactoring, tools, and development workflows",
					"To replace every lecture and cover all course concepts without demonstrations",
					"To complete quizzes for marks without practicing software engineering skills",
					"To avoid development tools and workflows while learning software engineering",
				],
				c: 0,
			},
			{
				q: "What makes the assignments different from simple coding exercises?",
				a: [
					"They involve individual engineering challenges and require engineering decisions",
					"They focus on memorizing programming syntax without making engineering decisions",
					"They are completed only through team collaboration rather than individual work",
					"They assess coding output while excluding software engineering concepts and practices",
				],
				c: 0,
			},
			{
				q: "What is the purpose of the team project?",
				a: [
					"To build and evolve a real software system as an engineering team",
					"To submit one final code file without development history",
					"To practice programming individually without collaboration",
					"To avoid using version control",
				],
				c: 0,
			},
			{
				q: "A student receives feedback on a failed test, revises the implementation, and adapts the solution. Which course learning activity does this demonstrate?",
				a: [
					"Feedback and reflection",
					"Project formation",
					"Assessment weighting",
					"Repository setup",
				],
				c: 0,
			},
			{
				q: "Which sequence best describes the broader learning cycle shown in the course?",
				a: [
					"Hear it → See it → Try it → Apply it → Explain it → Improve it",
					"Hear it → Memorize it → Submit it → Forget it → Repeat it",
					"Code it → Submit it → Ignore it → Finish it",
					"Read it → Test it → Delete it → Replace it",
				],
				c: 0,
			},
			{
				q: "What does 'Assessment = Show Me You Can Engineer' emphasize?",
				a: [
					"Students are expected to demonstrate engineering ability rather than simply produce working code",
					"Students are evaluated exclusively on the speed at which they can produce code",
					"Students can demonstrate achievement by memorizing course terminology alone",
					"Assessment does not consider the decisions students make while engineering software",
				],
				c: 0,
			},
			{
				q: "A student completes an assignment but cannot explain why they selected their architecture. Based on the course assessment philosophy, what is missing?",
				a: [
					"Engineering reasoning and justification for the decision",
					"More lines of source code",
					"A second programming language",
					"A larger GitHub repository",
				],
				c: 0,
			},
			{
				q: "Which topics are specifically associated with Assignment A1?",
				a: [
					"Requirements, Process, Planning, and Risk",
					"Testing, Quality, Refactoring, and Change",
					"UML, Architecture, Trade-offs, and AI Critique",
					"Cloud, APIs, and Microservices",
				],
				c: 0,
			},
			{
				q: "Which topics are specifically associated with Assignment A2?",
				a: [
					"Testing, Quality, Refactoring, and Change",
					"Requirements, Process, Planning, and Risk",
					"UML, Architecture, Trade-offs, and AI Critique",
					"GitHub, teamwork, and project formation",
				],
				c: 0,
			},
			{
				q: "Which topics are specifically associated with Assignment A3?",
				a: [
					"UML, Architecture, Trade-offs, and AI Critique",
					"Requirements, Process, Planning, and Risk",
					"Testing, Quality, Refactoring, and Change",
					"Only Scrum and XP",
				],
				c: 0,
			},
			{
				q: "A team creates a working application, but the architecture is difficult to maintain. Which project evaluation category is most directly concerned with this issue?",
				a: [
					"Engineering Quality",
					"Correctness only",
					"Process Evidence only",
					"Team Formation",
				],
				c: 0,
			},
			{
				q: "A team can demonstrate that its application works, but cannot explain how it knows the system works. Which evaluation category is most directly affected?",
				a: [
					"Verification",
					"Engineering Quality",
					"Reasoning",
					"Team Formation",
				],
				c: 0,
			},
			{
				q: "Why is 'Because it works' not always considered an engineering justification?",
				a: [
					"A working result does not explain why a particular decision was made or provide evidence of the engineering process",
					"Working software has no value unless it is produced without any engineering process",
					"Engineering decisions should be accepted without explaining their reasoning or evidence",
					"A system cannot be checked against requirements once implementation is complete",
				],
				c: 0,
			},
			{
				q: "A team chooses a database technology because it is popular but cannot explain how it fits the project's requirements. What would the course expect the team to provide?",
				a: [
					"Reasoning that explains and justifies the engineering decision",
					"Only a screenshot of the database",
					"More GitHub commits without explanations",
					"A different programming language",
				],
				c: 0,
			},
			{
				q: "What is the first mandatory step in the project journey?",
				a: [
					"Team and project repository setup",
					"Final Engineering Release",
					"Iteration Release II",
					"Demo and Engineering Defense",
				],
				c: 0,
			},
			{
				q: "Why does the project use multiple engineering iterations instead of only one final submission?",
				a: [
					"The project is intended to be built and evolved through multiple stages of engineering work",
					"Multiple iterations prevent students from using version control",
					"The final release is not important",
					"Iteration makes requirements unnecessary",
				],
				c: 0,
			},
			{
				q: "What does the project Requirements + Plan stage provide before later development?",
				a: [
					"A defined understanding of requirements and a plan for the project",
					"A completed production application before design and implementation begin",
					"A repository README without analyzed requirements or a plan for project work",
					"A deployed software product before the team starts later development stages",
				],
				c: 0,
			},
			{
				q: "A team waits until the night before submission to create its GitHub commits so the repository looks active. Why does this conflict with the course expectations?",
				a: [
					"GitHub is intended to show the actual story and evolution of the project, not manufactured history",
					"GitHub repositories cannot record commits or preserve a history of project changes",
					"Course teams are prohibited from creating branches while collaborating on assignments",
					"Pull requests are intended for individual assignments and cannot be used by teams",
				],
				c: 0,
			},
			{
				q: "What can GitHub commits tell an instructor about a project?",
				a: [
					"What changed during development",
					"Which programming language the instructor prefers",
					"How much money the project cost",
					"Whether the project will never need maintenance",
				],
				c: 0,
			},
			{
				q: "What can branches demonstrate in the project's GitHub repository?",
				a: [
					"How work was organized",
					"Whether users liked the application",
					"How many students are in the university",
					"Whether the application is physically secure",
				],
				c: 0,
			},
			{
				q: "What can pull requests and reviews demonstrate?",
				a: [
					"How team members collaborated and reviewed changes",
					"Which requirements were written before the project began",
					"How much cloud storage was purchased",
					"Whether the application is guaranteed to be bug-free",
				],
				c: 0,
			},
			{
				q: "What can issues and backlog information show?",
				a: [
					"What the team was working on",
					"Which programming language is objectively best",
					"How many lines of code are required for the project",
					"Whether the instructor approved every commit",
				],
				c: 0,
			},
			{
				q: "A team has extensive GitHub history showing commits, branches, pull requests, tests, and changes over time. Why is this valuable according to the slideshow?",
				a: [
					"The repository provides evidence of how the team engineered and evolved the software",
					"GitHub automatically proves that the software has no defects",
					"The repository replaces the need for testing",
					"GitHub makes project requirements unnecessary",
				],
				c: 0,
			},
			{
				q: "What are the three major elements of successful software engineering?",
				a: [
					"People, Process, and Technology",
					"Code, Hardware, and Networks",
					"Users, Databases, and Servers",
					"Planning, Coding, and Deployment",
				],
				c: 0,
			},
			{
				q: "What is the main role of the people involved in software engineering?",
				a: [
					"They provide skills, collaboration, communication, creativity, and human judgment",
					"They are responsible only for writing source code and contribute no other skills",
					"They coordinate informally so a defined software development process is unnecessary",
					"They remove the need for software tools and technology throughout development",
				],
				c: 0,
			},
			{
				q: "According to the slideshow, what is the main purpose of a software process?",
				a: [
					"To structure and coordinate how software development work gets done",
					"To replace developers with automated tools",
					"To ensure every project uses exactly the same model",
					"To eliminate all changes to requirements",
				],
				c: 0,
			},
			{
				q: "Why can great technology become a liability when used without the right people and process?",
				a: [
					"Technology alone cannot replace human judgment, coordination, and engineering discipline",
					"Using advanced technology inevitably creates software that is unreliable and difficult to maintain",
					"Software developers cannot use technology tools as part of their engineering work",
					"Technology tools prevent team members from communicating or coordinating their work",
				],
				c: 0,
			},
			{
				q: "Which sequence represents the Software Development Life Cycle presented?",
				a: [
					"Specification → Design → Implementation → Validation → Maintenance & Evolution",
					"Design → Implementation → Specification → Maintenance → Validation",
					"Implementation → Specification → Design → Validation → Maintenance",
					"Validation → Design → Specification → Implementation → Maintenance",
				],
				c: 0,
			},
			{
				q: "What is the purpose of the Specification stage?",
				a: [
					"To specify what the software should do and its constraints",
					"To convert the design into working code",
					"To test individual units",
					"To modify the system after release",
				],
				c: 0,
			},
			{
				q: "What happens during the Design stage?",
				a: [
					"The organization of the software's components is defined",
					"Customer requirements are completely ignored",
					"The system is immediately deployed",
					"Only maintenance tasks are performed",
				],
				c: 0,
			},
			{
				q: "What is the purpose of the Implementation stage?",
				a: [
					"To convert the conceptual design into a real software system",
					"To determine whether the customer wants the product",
					"To gather only future requirements",
					"To replace the software process",
				],
				c: 0,
			},
			{
				q: "What does Validation check?",
				a: [
					"Whether the software does what the customer wants",
					"Whether developers used the same programming language",
					"Whether the design document is long enough",
					"Whether the project has enough developers",
				],
				c: 0,
			},
			{
				q: "What is the purpose of Maintenance and Evolution?",
				a: [
					"To change the system in response to changing customer or market needs",
					"To prevent any changes after deployment",
					"To rewrite the entire system after every release",
					"To remove customer feedback",
				],
				c: 0,
			},
			{
				q: "What is the Opportunistic model?",
				a: [
					"An ad-hoc approach where developers directly build the software without systematically applying software engineering principles",
					"A rigorously structured lifecycle that defines formal verification activities for every stage",
					"A development approach that relies exclusively on customer-facing prototypes for its planning",
					"An iterative lifecycle that selects each activity according to a systematic risk analysis",
				],
				c: 0,
			},
			{
				q: "A beginner immediately starts coding without defining requirements, design, testing, or maintenance plans. Which model does this most closely represent?",
				a: ["Opportunistic development", "Waterfall", "V-Model", "Prototyping"],
				c: 0,
			},
			{
				q: "What is a major danger of the Opportunistic model?",
				a: [
					"Client requirements may not be properly met because there is no systematic process",
					"Client requirements may become excessively detailed and slow the team down",
					"Testing may begin before implementation is complete and disrupt development",
					"Frequent changes may occur even when the system is well planned",
				],
				c: 0,
			},
			{
				q: "Why can Opportunistic development result in high maintenance costs?",
				a: [
					"There is no clear plan for maintenance and design can deteriorate, making future changes difficult",
					"The model produces excessive documentation that must be maintained after every change",
					"The model requires repeated testing stages that make each maintenance task more expensive",
					"The model prevents developers from modifying the source code after the first release",
				],
				c: 0,
			},
			{
				q: "What is the central idea of the Waterfall model?",
				a: [
					"Complete one major stage before moving to the next, with defined outcomes for each stage",
					"Continuously change requirements throughout development",
					"Build multiple prototypes and discard them",
					"Perform testing before defining requirements",
				],
				c: 0,
			},
			{
				q: "Which project would be the best fit for the Waterfall model?",
				a: [
					"A project with stable, well-understood requirements and clear milestones and deliverables",
					"A project whose requirements change frequently as users review each new version",
					"A project in which customers need prototypes to discover their requirements",
					"A project that depends on continual experiments to reduce technical uncertainty",
				],
				c: 0,
			},
			{
				q: "Why does Waterfall struggle when requirements change frequently?",
				a: [
					"Changes can require significant rework across design, code, and testing",
					"Waterfall has no documentation",
					"Waterfall does not have defined stages",
					"Waterfall prevents developers from writing code",
				],
				c: 0,
			},
			{
				q: "A government project has stable requirements, strict documentation requirements, and contract-driven milestones. Which process model may be appropriate?",
				a: [
					"Waterfall",
					"Opportunistic",
					"Evolutionary Prototyping",
					"Only Agile",
				],
				c: 0,
			},
			{
				q: "A company discovers a major requirement mistake late in a Waterfall project. Why could fixing it be expensive?",
				a: [
					"The mistake may affect completed design, code, and testing stages and require significant rework",
					"Waterfall projects cannot define or document requirements at any stage of development",
					"The Waterfall process automatically erases completed project work when requirements change",
					"Waterfall projects prohibit testing, so teams must rebuild the system to check it",
				],
				c: 0,
			},
			{
				q: "Which statement best describes a limitation of Waterfall?",
				a: [
					"It provides structure and predictability but handles changing requirements poorly",
					"It has no defined stages",
					"It does not allow documentation",
					"It is designed specifically for constantly changing requirements",
				],
				c: 0,
			},
			{
				q: "What is the V-Model?",
				a: [
					"An extension of Waterfall that connects development activities with corresponding testing activities",
					"An ad-hoc process that skips implementation and has no planned testing activities",
					"A lifecycle that removes requirements definition from the software development process",
					"A development approach that builds prototypes but never implements a production system",
				],
				c: 0,
			},
			{
				q: "What is the main difference between Verification and Validation in the V-Model?",
				a: [
					"Verification asks whether we are building the product right, while Validation asks whether we are building the right product",
					"Verification asks what customers want, while Validation writes the code",
					"Verification happens only after deployment, while Validation happens before requirements",
					"There is no difference between them",
				],
				c: 0,
			},
			{
				q: "A developer reviews a design against its specification without executing the software. Is this primarily verification or validation?",
				a: ["Verification", "Validation", "Maintenance", "Implementation"],
				c: 0,
			},
			{
				q: "A testing team executes the completed software to determine whether it meets customer needs. Is this primarily verification or validation?",
				a: ["Validation", "Verification", "Specification", "Design"],
				c: 0,
			},
			{
				q: "In the V-Model, what testing activity corresponds to Business Requirements?",
				a: [
					"Acceptance Testing",
					"Unit Testing",
					"Component Testing",
					"System/Integration Testing",
				],
				c: 0,
			},
			{
				q: "In the V-Model, what testing activity corresponds to Low-Level Design?",
				a: [
					"Unit Testing",
					"Acceptance Testing",
					"System Testing",
					"Integration Testing",
				],
				c: 0,
			},
			{
				q: "Why does the V-Model encourage thinking about testing while requirements and design are being created?",
				a: [
					"Development decisions on the left side guide corresponding testing activities on the right side",
					"Testing must be finished before a team is allowed to document any requirements",
					"Planning tests during design prevents developers from implementing the software",
					"Connecting development and testing activities removes the need to validate the product",
				],
				c: 0,
			},
			{
				q: "What is a major strength of the V-Model?",
				a: [
					"Testing is considered early and systematically, with a clear relationship between development and testing",
					"It guarantees that project teams will never need to revisit completed work",
					"It is particularly effective when requirements change continuously throughout development",
					"It completes development without producing or maintaining project documentation",
				],
				c: 0,
			},
			{
				q: "What is a major limitation of the V-Model?",
				a: [
					"It remains relatively rigid and can have difficulty accommodating changing requirements",
					"It has no connection between development and testing",
					"It does not support defect detection",
					"It has no defined development stages",
				],
				c: 0,
			},
			{
				q: "What is the central idea behind the Prototyping model?",
				a: [
					"Build an early version, let customers evaluate it, refine requirements, and repeat until requirements are better understood",
					"Finalize every requirement before customers are shown any early version of the system",
					"Withhold prototypes and customer feedback until the complete product is ready for deployment",
					"Implement the production system immediately without experiments or intermediate versions",
				],
				c: 0,
			},
			{
				q: "A customer cannot clearly explain what they want from a new application. Which process model is particularly appropriate according to the slideshow?",
				a: [
					"Prototyping",
					"Waterfall",
					"Opportunistic development",
					"V-Model only",
				],
				c: 0,
			},
			{
				q: "Why are prototypes useful when requirements are unclear?",
				a: [
					"Customers can evaluate something concrete and provide feedback that helps clarify missing or misunderstood requirements",
					"Prototypes let developers determine requirements without involving customers at any stage",
					"Evaluating a prototype guarantees the finished system will contain no software defects",
					"Prototypes ensure that customer requirements remain fixed throughout development",
				],
				c: 0,
			},
			{
				q: "What is the key difference between throw-away and evolutionary prototyping?",
				a: [
					"Throw-away prototypes are discarded after learning, while evolutionary prototypes are progressively refined toward the required system",
					"Throw-away prototypes become the final product while evolutionary prototypes are discarded",
					"Both approaches always produce the final system immediately",
					"There is no difference between the two",
				],
				c: 0,
			},
			{
				q: "A team creates a quick user-interface prototype to discover what customers actually want, then discards the prototype before building the real system. What type of prototyping is this?",
				a: [
					"Throw-away prototyping",
					"Evolutionary prototyping",
					"Waterfall prototyping",
					"V-Model prototyping",
				],
				c: 0,
			},
			{
				q: "A team repeatedly improves its prototype based on user feedback until the prototype becomes the required system. What type of prototyping is this?",
				a: [
					"Evolutionary prototyping",
					"Throw-away prototyping",
					"Opportunistic development",
					"Waterfall",
				],
				c: 0,
			},
			{
				q: "A customer assumes that a prototype is ready for production even though it was built only to answer specific questions. What problem does this demonstrate?",
				a: [
					"A prototype may be mistaken for a finished product even though its purpose is learning and evaluation",
					"Waterfall can prevent teams from changing requirements after they have been documented",
					"The V-Model cannot connect software development activities with testing activities",
					"Customers are unable to review prototypes or provide feedback during development",
				],
				c: 0,
			},
			{
				q: "What is the main focus of the Spiral Model?",
				a: [
					"Identifying and reducing important risks throughout development",
					"Completing all requirements before any development begins",
					"Delivering the entire system before collecting feedback",
					"Avoiding prototypes and experiments during development",
				],
				c: 0,
			},
			{
				q: "A team understands the requirements for a new AI-based feature, but they are unsure whether the technology will perform accurately enough. Which process model best addresses this situation?",
				a: [
					"Spiral Model because it uses risk analysis to investigate uncertain solutions",
					"Waterfall because all requirements should be completed before development",
					"Opportunistic development because the team should immediately start coding",
					"V-Model because testing only happens after the implementation is complete",
				],
				c: 0,
			},
			{
				q: "What are the four main sectors of the Spiral Model?",
				a: [
					"Determine objectives, identify and resolve risks, develop the next version, review and plan the next phase",
					"Gather requirements, write documentation, deploy the system, retire the system",
					"Design the interface, write code, release the product, collect complaints",
					"Plan the entire project, build everything, test everything, deliver everything",
				],
				c: 0,
			},
			{
				q: "In the Spiral Model, what happens during the 'Determine Objectives' sector?",
				a: [
					"The team identifies objectives, alternatives, and constraints for the next cycle",
					"The team deploys the finished product to all users",
					"The team performs only final acceptance testing",
					"The team removes all previous prototypes from the project",
				],
				c: 0,
			},
			{
				q: "What is the purpose of the 'Identify & Resolve Risks' sector in the Spiral Model?",
				a: [
					"To analyze risks, explore alternatives, and reduce uncertainty before making larger commitments",
					"To ensure every requirement is permanently fixed before development starts",
					"To replace all testing with customer interviews",
					"To complete the final system documentation before coding begins",
				],
				c: 0,
			},
			{
				q: "A Spiral Model loop has finished development and validation. What should happen next?",
				a: [
					"The team reviews what was learned and plans the next phase",
					"The team automatically ends the entire project",
					"The team returns to the original requirements without considering new information",
					"The team discards the software regardless of its quality",
				],
				c: 0,
			},
			{
				q: "What does moving outward through the Spiral Model loops generally represent?",
				a: [
					"More knowledge, more investment, and a more complete system",
					"Less testing, less knowledge, and fewer project commitments",
					"A reduction in requirements and a smaller final system",
					"A move away from risk analysis toward completely fixed planning",
				],
				c: 0,
			},
			{
				q: "What is the purpose of the first Spiral Model loop?",
				a: [
					"To explore whether the idea can work using techniques such as experiments, prototypes, or feasibility studies",
					"To deliver every feature in the complete plan before evaluating technical feasibility",
					"To finish the production system so it can be released without further development loops",
					"To maintain an existing system without investigating the feasibility of new ideas",
				],
				c: 0,
			},
			{
				q: "A team uses a small experiment to determine whether a new technology is feasible before committing significant resources. Which Spiral loop activity does this best represent?",
				a: [
					"Loop 1 — Explore",
					"Loop 2 — Understand & Refine",
					"Loop 3 — Develop Further",
					"Later loops — Toward the Complete System",
				],
				c: 0,
			},
			{
				q: "What is the main purpose of Loop 2 in the Spiral Model?",
				a: [
					"To understand what has been learned, refine requirements, and investigate remaining risks and alternatives",
					"To release the complete production system to customers before evaluating remaining risks",
					"To end all planning activities so the team can proceed without revisiting decisions",
					"To perform final acceptance testing without refining requirements or examining alternatives",
				],
				c: 0,
			},
			{
				q: "Which activities are associated with Loop 3 of the Spiral Model?",
				a: [
					"Design, implementation, and testing to further develop and validate the solution",
					"Only brainstorming and identifying initial project objectives",
					"Only gathering customer opinions without building anything",
					"Only planning the project's budget and schedule",
				],
				c: 0,
			},
			{
				q: "Which statement correctly describes the relationship between the Spiral Model and prototyping?",
				a: [
					"Prototypes can be used as risk-reduction techniques within the Spiral Model, but the Spiral Model is not the same as prototyping",
					"The Spiral Model and prototyping are interchangeable names for the same development lifecycle",
					"Spiral development prohibits prototypes because risks can only be assessed after implementation",
					"The Spiral Model is another term for refining one prototype until it becomes the final system",
				],
				c: 0,
			},
			{
				q: "What is a major strength of the Spiral Model?",
				a: [
					"Major risks can be identified and addressed before larger commitments are made",
					"All project requirements are guaranteed to remain unchanged",
					"It eliminates the need for experienced risk analysis",
					"It always requires exactly four development loops",
				],
				c: 0,
			},
			{
				q: "Why can the Spiral Model have significant management overhead?",
				a: [
					"Repeated risk analysis, development, and evaluation require additional effort",
					"Every loop must produce a completely separate final product",
					"The model does not allow any automation",
					"The model requires every developer to work independently",
				],
				c: 0,
			},
			{
				q: "Why does the Spiral Model require risk expertise?",
				a: [
					"Effective identification and analysis of important risks can be difficult",
					"Every project must use the same predetermined risk list",
					"Risk analysis is performed only after deployment",
					"Risk expertise is needed to prevent developers from writing code",
				],
				c: 0,
			},
			{
				q: "Which project is the best fit for the Spiral Model?",
				a: [
					"A large, complex system with significant technical uncertainty and high-risk decisions",
					"A tiny project with no significant uncertainty and a very small scope",
					"A simple program where requirements and implementation are already completely known",
					"A small script that will be discarded after one use",
				],
				c: 0,
			},
			{
				q: "What is the key idea behind choosing a software process model?",
				a: [
					"Different projects have different needs, so the process should match the project's requirements, change, feedback, risk, and context",
					"All projects should follow one standard process regardless of their scope or constraints",
					"Agile should be chosen for every project without considering its risks or requirements",
					"The process with the longest history is always the best fit for a new project",
				],
				c: 0,
			},
			{
				q: "What is the main difference between Plan-Driven and Agile development?",
				a: [
					"Plan-Driven emphasizes more planning upfront, while Agile plans throughout development and adapts to change",
					"Plan-Driven does not involve planning, while Agile requires all planning before coding",
					"Plan-Driven uses testing while Agile does not",
					"Agile requires all requirements to be finalized before development",
				],
				c: 0,
			},
			{
				q: "How are requirements generally handled in Plan-Driven development compared with Agile development?",
				a: [
					"Plan-Driven defines requirements earlier, while Agile allows requirements to evolve",
					"Plan-Driven avoids requirements, while Agile fixes every requirement permanently",
					"Both approaches require all requirements to remain unchanged",
					"Agile defines all requirements before development and Plan-Driven discovers them after deployment",
				],
				c: 0,
			},
			{
				q: "A project uses short iterations, regularly delivers increments, and incorporates changing requirements. Which approach does this describe?",
				a: [
					"Agile development",
					"Opportunistic development",
					"Traditional Waterfall development",
					"Strictly plan-driven development",
				],
				c: 0,
			},
			{
				q: "Which statement about planning in Agile is correct?",
				a: [
					"Agile involves planning throughout development rather than eliminating planning",
					"Agile means the team does not need a plan",
					"Agile requires every project decision to be made before development begins",
					"Agile replaces planning with random development",
				],
				c: 0,
			},
			{
				q: "Why can Agile be useful for software projects?",
				a: [
					"Teams often learn what they really need while building the software and receiving feedback",
					"Software requirements never change once development begins",
					"Agile prevents customers from changing priorities",
					"Agile eliminates the need for users to provide feedback",
				],
				c: 0,
			},
			{
				q: "A team delivers a working feature, receives user feedback, learns from it, and changes the next version. Which Agile cycle does this demonstrate?",
				a: [
					"Deliver → Feedback → Learn → Adapt → Deliver Again",
					"Plan → Freeze → Document → Deploy → Stop",
					"Design → Code → Ignore Feedback → Release → Repeat",
					"Requirements → Contract → Implementation → Retirement",
				],
				c: 0,
			},
			{
				q: "Why does the lecture emphasize that Agile is more than simply being fast?",
				a: [
					"Moving quickly without feedback can result in moving quickly in the wrong direction",
					"Agile requires developers to avoid delivering software quickly",
					"Agile means completing the entire project before collecting feedback",
					"Being fast automatically guarantees software quality",
				],
				c: 0,
			},
			{
				q: "Which of the following best describes the Agile mindset?",
				a: [
					"Deliver value, collaborate, learn from feedback, embrace useful change, and improve continuously",
					"Follow the original plan regardless of new information",
					"Avoid customer involvement until the project is complete",
					"Focus primarily on producing documentation instead of working software",
				],
				c: 0,
			},
			{
				q: "Which statement is one of the four Agile Manifesto values?",
				a: [
					"Individuals and interactions over processes and tools",
					"Processes and tools over individuals and interactions",
					"Comprehensive documentation over working software",
					"Following a plan over responding to change",
				],
				c: 0,
			},
			{
				q: "A customer requests an important change after seeing the first working version of a system. According to the Agile Manifesto in practice, what should the team do?",
				a: [
					"Discuss the value and impact of the change, then adapt appropriately",
					"Reject the request because the original requirements were finalized",
					"Implement the change immediately without discussing its impact",
					"Ignore the request until the entire system is completed",
				],
				c: 0,
			},
			{
				q: "What does 'Working software over comprehensive documentation' mean in the Agile Manifesto?",
				a: [
					"Working software is valued more, while documentation still has value",
					"Agile teams should never create documentation",
					"Documentation is always more important than working software",
					"Agile teams should only document the project after it is cancelled",
				],
				c: 0,
			},
			{
				q: "Which Agile theme focuses on delivering useful software early and frequently?",
				a: ["Value", "Change", "People", "Quality & Improvement"],
				c: 0,
			},
			{
				q: "Which Agile theme emphasizes collaboration, communication, and trust within the team?",
				a: ["People", "Value", "Change", "Quality & Improvement"],
				c: 0,
			},
			{
				q: "When is Agile particularly helpful?",
				a: [
					"When requirements may evolve, frequent delivery creates value, and customers can provide feedback",
					"When requirements must never change and customer feedback is impossible",
					"When the project cannot be divided into useful increments",
					"When stakeholders are unavailable throughout development",
				],
				c: 0,
			},
			{
				q: "A team cannot regularly access customers for feedback and the project requires strict regulatory traceability. What should the team recognize about Agile?",
				a: [
					"Agile may face challenges because customer availability and compliance requirements can affect how it is applied",
					"Agile automatically eliminates the need for customer involvement and traceability",
					"Agile requires the team to remove all documentation",
					"Agile guarantees that regulatory requirements no longer apply",
				],
				c: 0,
			},
			{
				q: "Why can too little documentation become a problem for an Agile project?",
				a: [
					"It can make maintenance and onboarding more difficult",
					"It guarantees that requirements will never change",
					"It prevents working software from being delivered",
					"It eliminates the need for technical discipline",
				],
				c: 0,
			},
			{
				q: "What is the relationship between Agile and Scrum?",
				a: [
					"Agile is a set of values, principles, and a mindset, while Scrum is one framework for applying Agile ideas",
					"Agile and Scrum are exactly the same thing",
					"Scrum is a software development language and Agile is a testing tool",
					"Agile is a Scrum-specific documentation standard",
				],
				c: 0,
			},
			{
				q: "A team argues that Agile means accepting every requirement change immediately. Which response is most accurate?",
				a: [
					"Agile welcomes useful change, but teams still need to discuss value, impact, and appropriate adaptation",
					"Agile requires every requested change to be implemented immediately",
					"Agile prohibits all requirement changes after development starts",
					"Agile means requirements do not need to be evaluated",
				],
				c: 0,
			},
			{
				q: "What is the main idea behind Extreme Programming (XP)?",
				a: [
					"Take proven software-development practices and apply them continuously and intensively",
					"Avoid automated testing so developers can work faster",
					"Complete all requirements before writing any code",
					"Use large releases with long periods between feedback",
				],
				c: 0,
			},
			{
				q: "When is XP particularly applicable?",
				a: [
					"When requirements change frequently, the team is small and collaborative, and automated testing is possible",
					"When requirements never change and the team works independently",
					"When customer feedback is unavailable and testing cannot be automated",
					"When development consists of one large release with no intermediate versions",
				],
				c: 0,
			},
			{
				q: "What does XP require regarding tests and builds?",
				a: [
					"All tests should run with each build and all tests must pass for the build to be accepted",
					"Tests should only be performed after the entire project is completed",
					"Only the newest feature needs to be tested after each release",
					"Tests are optional when the development team is experienced",
				],
				c: 0,
			},
			{
				q: "What is incremental planning in XP?",
				a: [
					"Selecting release stories based on available time and relative priority, then breaking stories into development tasks",
					"Creating a complete detailed plan that cannot change during development",
					"Allowing developers to choose features without considering priorities",
					"Planning only after the final software release",
				],
				c: 0,
			},
			{
				q: "What is the goal of small releases in XP?",
				a: [
					"Develop minimal useful functionality that provides business value and release it frequently",
					"Delay all releases until every planned feature is completed",
					"Release large amounts of functionality as rarely as possible",
					"Release unfinished software without collecting feedback",
				],
				c: 0,
			},
			{
				q: "What does the XP practice of simple design recommend?",
				a: [
					"Do enough design to meet the current requirements and no more",
					"Design every possible future feature before development begins",
					"Avoid design completely and immediately begin coding",
					"Create the most complex architecture possible for future expansion",
				],
				c: 0,
			},
			{
				q: "What is Test-First Development in XP?",
				a: [
					"Writing automated unit tests for new functionality before implementing the functionality",
					"Writing tests only after the software has been released",
					"Testing only the user interface before writing the application logic",
					"Allowing customers to manually test every line of code",
				],
				c: 0,
			},
			{
				q: "A developer notices that an existing section of code can be simplified without changing its behavior. Which XP practice addresses this?",
				a: [
					"Refactoring",
					"Collective Ownership",
					"Planning Game",
					"On-Site Customer",
				],
				c: 0,
			},
			{
				q: "What is pair programming?",
				a: [
					"Two developers work together, checking each other's work and providing continuous support",
					"Two customers independently write requirements for the same feature",
					"Two teams develop completely separate versions of the same system",
					"A developer writes code while another developer performs only project management",
				],
				c: 0,
			},
			{
				q: "What is the purpose of collective ownership in XP?",
				a: [
					"All developers share responsibility for the code so that no isolated islands of expertise develop",
					"Only the original developer is allowed to modify a section of code",
					"Each developer owns a permanent section of the system and cannot modify other areas",
					"Customers are given direct control over the source code",
				],
				c: 0,
			},
			{
				q: "What happens during continuous integration in XP?",
				a: [
					"Completed work is integrated into the whole system and the unit tests must pass after integration",
					"Developers wait until the end of the project before combining their code",
					"Only documentation is integrated after each task",
					"The entire system is rewritten after every completed task",
				],
				c: 0,
			},
			{
				q: "Why does XP promote a sustainable pace?",
				a: [
					"Excessive overtime can reduce code quality and medium-term productivity",
					"Developers should work as many hours as possible to maximize output",
					"Shorter work hours eliminate the need for testing",
					"Sustainable pace allows teams to avoid releasing software frequently",
				],
				c: 0,
			},
			{
				q: "What is the role of the on-site customer in XP?",
				a: [
					"A representative of the end user is available to the team and brings system requirements to them",
					"The customer writes all of the source code for the development team",
					"The customer is responsible only for testing after deployment",
					"The customer manages the development team's working hours",
				],
				c: 0,
			},
			{
				q: "What is the main purpose of fine-grained feedback in XP?",
				a: [
					"To shorten the feedback loop so problems and misunderstandings can be discovered earlier",
					"To reduce communication between developers and customers",
					"To postpone feedback until after the final release",
					"To eliminate the need for automated testing",
				],
				c: 0,
			},
			{
				q: "Which sequence best represents the continuous process emphasized in XP?",
				a: [
					"Integrate → Test → Improve → Deliver → Repeat",
					"Plan → Freeze → Code → Stop → Deploy",
					"Design → Document → Wait → Release → Retire",
					"Code → Release → Ignore feedback → Rewrite → Stop",
				],
				c: 0,
			},
			{
				q: "A development team wants to prevent knowledge about the system from becoming concentrated in one developer. Which XP practices are most directly relevant?",
				a: [
					"Collective ownership, pair programming, and shared understanding",
					"Small releases, simple design, and planning only",
					"Sprint planning, velocity, and product backlog",
					"Acceptance criteria, user stories, and story points",
				],
				c: 0,
			},
			{
				q: "What is Scrum?",
				a: [
					"An Agile framework for organizing iterative development",
					"A programming language used to implement Agile systems",
					"A testing method that replaces unit testing",
					"A documentation standard for software projects",
				],
				c: 0,
			},
			{
				q: "What is a Product Backlog?",
				a: [
					"A list of work the Scrum team may need to address",
					"A list containing only completed features",
					"A list of bugs that cannot be fixed",
					"A schedule containing only developer vacations",
				],
				c: 0,
			},
			{
				q: "Which item could appear in a Product Backlog?",
				a: [
					"Features, user stories, engineering improvements, architecture work, documentation, or investigation",
					"Only customer-facing features that will appear in the final interface",
					"Only tasks assigned to the ScrumMaster",
					"Only defects discovered after deployment",
				],
				c: 0,
			},
			{
				q: "What is the purpose of a Sprint?",
				a: [
					"To complete a selected amount of work within a fixed-length period and produce a product increment",
					"To continue indefinitely until every Product Backlog item is completed",
					"To replace the Product Backlog with a permanent project plan",
					"To perform only documentation work",
				],
				c: 0,
			},
			{
				q: "What happens to unfinished work when a Sprint ends?",
				a: [
					"It does not extend the Sprint and returns to the Product Backlog",
					"The Sprint is automatically extended until the work is finished",
					"It is permanently deleted from the Product Backlog",
					"It automatically becomes part of the next Sprint without replanning",
				],
				c: 0,
			},
			{
				q: "What is velocity in Scrum?",
				a: [
					"An estimate of how much Product Backlog effort a team can cover in one Sprint",
					"The number of developers assigned to a Scrum team",
					"The number of bugs found during testing",
					"The amount of time remaining before a Sprint ends",
				],
				c: 0,
			},
			{
				q: "How should previous Sprint velocity be used?",
				a: [
					"Observed velocity can help the team determine how much work it can reasonably select for the next Sprint",
					"Previous velocity should be ignored because every Sprint must contain the same amount of work",
					"Velocity determines which programming language the team must use",
					"Velocity guarantees that every future Sprint will have identical results",
				],
				c: 0,
			},
			{
				q: "What is the purpose of the Daily Scrum?",
				a: [
					"To review progress, identify problems, and coordinate what the team plans to do next",
					"To allow the ScrumMaster to assign every task individually",
					"To replace Sprint Reviews and Retrospectives",
					"To create the entire Product Backlog from scratch each day",
				],
				c: 0,
			},
			{
				q: "Which sequence best represents the purpose of the end-of-Sprint review process?",
				a: [
					"Review the product → review how the team worked → learn → feed improvements into the next Sprint",
					"Deploy the product → freeze requirements → stop testing → begin a new project",
					"Write requirements → code everything → avoid feedback → repeat the same Sprint",
					"Assign tasks → remove the Product Backlog → restart development",
				],
				c: 0,
			},
			{
				q: "What is a user story?",
				a: [
					"A short description of functionality from the perspective of a user or stakeholder",
					"A detailed technical design document written only for developers",
					"A list of programming tasks without a user or business purpose",
					"A complete specification of every system component",
				],
				c: 0,
			},
			{
				q: "Which format best represents a typical user story?",
				a: [
					"As a <type of user>, I want <user requirement> so that <rationale or benefit>",
					"The system must <technical implementation> using <programming language> because <developer preference>",
					"Developer: <task>; Tester: <bug>; Customer: <deadline>",
					"If <developer action>, then <database query>, because <technical constraint>",
				],
				c: 0,
			},
			{
				q: "Which user story is strongest according to the lecture?",
				a: [
					"As a student, I want to book an available counselling appointment so that I can receive support without calling the clinic",
					"As a user, I want a good website",
					"As a student, I want login, booking, cancellation, payment, reminders, profile editing, and AI recommendations",
					"Build the wellness system with all required features",
				],
				c: 0,
			},
			{
				q: "What does the 'I' in INVEST stand for?",
				a: ["Independent", "Integrated", "Iterative", "Important"],
				c: 0,
			},
			{
				q: "What does the 'N' in INVEST mean?",
				a: ["Negotiable", "Necessary", "Networked", "Normalized"],
				c: 0,
			},
			{
				q: "What does the 'V' in INVEST mean?",
				a: ["Valuable", "Verified", "Versioned", "Visual"],
				c: 0,
			},
			{
				q: "What does the 'T' in INVEST mean?",
				a: ["Testable", "Traceable", "Technical", "Timed"],
				c: 0,
			},
			{
				q: "What are the Three C's of a User Story?",
				a: [
					"Card → Conversation → Confirmation",
					"Code → Compile → Commit",
					"Customer → Coding → Completion",
					"Create → Change → Correct",
				],
				c: 0,
			},
			{
				q: "What is the purpose of the Conversation in the Three C's?",
				a: [
					"To discuss the story with stakeholders and explore its real value and details",
					"To automatically generate the source code for the story",
					"To permanently finalize every technical implementation detail",
					"To replace acceptance tests with informal discussion",
				],
				c: 0,
			},
			{
				q: "What is the purpose of acceptance criteria?",
				a: [
					"To define the conditions that must be satisfied for a user story to be accepted",
					"To determine which developer should receive the story",
					"To estimate the team's velocity without testing the story",
					"To describe the complete architecture of the software",
				],
				c: 0,
			},
			{
				q: "Which format is used for the acceptance-test structure shown in the lecture?",
				a: [
					"Given → When → Then",
					"Who → What → Why",
					"Plan → Build → Release",
					"Card → Conversation → Confirmation",
				],
				c: 0,
			},
			{
				q: "What is the main purpose of the Planning Game?",
				a: [
					"To plan work by combining customer priorities with developer estimates and risk information",
					"To allow developers to choose requirements without customer involvement",
					"To create a fixed plan that cannot change during development",
					"To replace user stories with technical documentation",
				],
				c: 0,
			},
			{
				q: "Who participates in Release Planning?",
				a: [
					"The customer and developers",
					"Only the developers",
					"Only the customer",
					"Only the project manager",
				],
				c: 0,
			},
			{
				q: "What is the main goal of Release Planning?",
				a: [
					"Select user stories and decide the schedule",
					"Convert every user story into programming tasks immediately",
					"Assign individual tasks to specific developers",
					"Review completed software from the previous iteration",
				],
				c: 0,
			},
			{
				q: "What is the main goal of Iteration Planning?",
				a: [
					"Convert user stories into tasks and assign them",
					"Determine the long-term business strategy of the organization",
					"Select the product's entire feature set",
					"Create the final project budget",
				],
				c: 0,
			},
			{
				q: "What is the customer's primary responsibility during the Planning Game?",
				a: [
					"Make decisions about requirements",
					"Provide developer effort estimates",
					"Calculate team velocity",
					"Assign programming tasks to developers",
				],
				c: 0,
			},
			{
				q: "What is the developer's responsibility during Release Planning?",
				a: [
					"Provide effort estimates, estimation confidence, risk assessment, and team velocity",
					"Determine which requirements are most valuable to customers",
					"Approve all business requirements without customer input",
					"Set the organization's marketing priorities",
				],
				c: 0,
			},
			{
				q: "During the Exploration phase of the Planning Game, what happens?",
				a: [
					"Customers provide or confirm stories while developers estimate difficulty, ask questions, and break large stories into smaller ones",
					"Customers choose stories for release and developers begin implementation without estimating them",
					"Developers assign every task to individuals before clarifying the customer stories",
					"The team evaluates the finished product and closes the project before planning stories",
				],
				c: 0,
			},
			{
				q: "During the Commitment phase of the Planning Game, what happens?",
				a: [
					"Customers prioritize stories by business value while developers consider risk and velocity before stories are selected",
					"Developers write acceptance tests while customers perform software testing",
					"Customers assign tasks directly to individual developers",
					"Developers permanently freeze the Product Backlog",
				],
				c: 0,
			},
			{
				q: "What is the purpose of the Steering phase of the Planning Game?",
				a: [
					"Adjust the plan during the iteration as new stories, changes, or removals arise",
					"Prevent any changes to the plan after the iteration begins",
					"Estimate all future projects at the beginning of development",
					"Replace the customer with the development team",
				],
				c: 0,
			},
			{
				q: "Why is exact effort estimation difficult?",
				a: [
					"Software work is difficult to predict precisely and estimates can be affected by complexity, uncertainty, and incomplete knowledge",
					"Software tasks have fixed durations that remain identical across teams and project conditions",
					"Developers receive complete information about every requirement before making an estimate",
					"Software projects use the same technology, scope, and requirements, making estimates uniform",
				],
				c: 0,
			},
			{
				q: "Which approach uses formulas derived from historical data for effort estimation?",
				a: [
					"Formal estimation models such as COCOMO, SLIM, and SEER-SEM",
					"Group estimation through discussion and card-based planning poker sessions",
					"Judgment provided exclusively by one or more experienced developers",
					"Tracking completed story points to forecast a team's future iteration capacity",
				],
				c: 0,
			},
			{
				q: "What is expert estimation?",
				a: [
					"Using the judgment and opinions of one or more expert developers to estimate effort",
					"Using only a mathematical formula based on historical project data",
					"Allowing customers to assign story points without developer input",
					"Calculating effort only after the work has been completed",
				],
				c: 0,
			},
			{
				q: "What is combination-based estimation?",
				a: [
					"Using both formal estimation models and expert judgment",
					"Using only customer opinions",
					"Using only the team's previous velocity",
					"Using only the number of lines of code",
				],
				c: 0,
			},
			{
				q: "What is the main idea behind story points?",
				a: [
					"They estimate relative effort by comparing one user story with another",
					"They represent exact numbers of hours required to complete a story",
					"They measure only the financial cost of a user story",
					"They measure only the number of developers assigned to a story",
				],
				c: 0,
			},
			{
				q: "Which three factors are considered when estimating story points?",
				a: [
					"Amount of work, complexity of work, and risk or uncertainty",
					"Number of developers, project budget, and customer satisfaction",
					"Programming language, documentation size, and office location",
					"Schedule length, number of meetings, and number of customers",
				],
				c: 0,
			},
			{
				q: "Story A requires more work, is technically more difficult, and has greater uncertainty than Story B. What should generally happen to their story-point estimates?",
				a: [
					"Story A should receive more story points than Story B",
					"Story A should receive fewer story points than Story B",
					"Both stories should automatically receive the same number of points",
					"Story points cannot be used to compare the stories",
				],
				c: 0,
			},
			{
				q: "Why does the lecture emphasize relative effort rather than absolute effort when using story points?",
				a: [
					"Comparing stories helps teams estimate difficulty without pretending that an exact amount of time can be predicted",
					"Story points are intended to represent exact hours for every developer",
					"Relative estimates eliminate the need to compare different stories",
					"Story points are calculated directly from project salary costs",
				],
				c: 0,
			},
			{
				q: "Why can estimating software work directly in hours be difficult?",
				a: [
					"Humans are poor at estimating time and development work does not progress linearly",
					"Hours always produce estimates that are too large",
					"Software development always takes exactly the same amount of time",
					"Hours cannot be used to measure any form of software work",
				],
				c: 0,
			},
			{
				q: "What is a characteristic of story points in Scrum according to the lecture?",
				a: [
					"They represent relative effort and may use a Fibonacci sequence such as 1, 2, 3, 5, 8, 13, and 21",
					"They measure exact amounts of effort in one-hour units for every development task",
					"They are calculated by counting the lines of code required to implement each story",
					"They are assigned exclusively by the customer without estimates from developers",
				],
				c: 0,
			},
			{
				q: "What happens first in Planning Poker?",
				a: [
					"A story is selected for effort estimation",
					"The highest estimate is automatically accepted",
					"The customer assigns points to each developer",
					"The team calculates its final velocity",
				],
				c: 0,
			},
			{
				q: "During Planning Poker, what happens after everyone secretly selects an estimate?",
				a: [
					"Everyone reveals their cards simultaneously",
					"The developer with the highest estimate automatically wins",
					"Only the customer reveals their estimate",
					"The lowest estimate becomes the final answer",
				],
				c: 0,
			},
			{
				q: "During Planning Poker, two developers choose very different estimates. What should happen next?",
				a: [
					"The developers with the lowest and highest estimates explain their reasoning, then everyone revises their estimates",
					"The team should accept the highest estimate without discussing why it was selected",
					"The team should accept the lowest estimate without considering the other developer's reasoning",
					"The team should remove the story from the Product Backlog whenever estimates differ",
				],
				c: 0,
			},
			{
				q: "What is team velocity?",
				a: [
					"The amount of story points completed by a team during an iteration",
					"The number of developers working during an iteration",
					"The amount of time remaining in an iteration",
					"The number of user stories currently in the Product Backlog",
				],
				c: 0,
			},
			{
				q: "How can a team improve its estimates over multiple iterations?",
				a: [
					"Use previous performance, compare similar stories, and build domain knowledge from experience",
					"Ignore previous iterations and estimate every story from scratch",
					"Increase every estimate by the same number of story points",
					"Allow customers to determine all future story-point values",
				],
				c: 0,
			},
			{
				q: "What does the 'Yesterday's Weather' rule suggest about future team velocity?",
				a: [
					"The team's recent performance is a useful guide because today's results are likely to be more similar to recent results than unrelated values",
					"The team should plan to complete twice as much work as it finished in its most recent iteration",
					"The team should ignore its previous results when forecasting what it can complete next",
					"The team should use its highest recorded velocity as the guaranteed future rate",
				],
				c: 0,
			},
			{
				q: "When should risk management take place?",
				a: [
					"At the start of a project, at the start of Agile iterations, and at the start of major phases",
					"Only after the software is released and its risks can no longer affect development",
					"Only when a customer reports a defect in the product after it has been deployed",
					"Only after the final project review, when the team has finished all planned work",
				],
				c: 0,
			},
			{
				q: "What are the four steps of risk management presented in the lecture?",
				a: [
					"Risk identification, risk analysis, risk management planning, and risk review",
					"Risk coding, risk testing, risk deployment, and risk retirement",
					"Risk estimation, risk programming, risk release, and risk maintenance",
					"Risk planning, coding, documentation, and customer approval",
				],
				c: 0,
			},
			{
				q: "Which of the following is a project risk?",
				a: [
					"A risk affecting the project schedule, development process, or resources",
					"A risk affecting only the quality of the finished software",
					"A risk affecting only the organization's competitors",
					"A risk affecting only the user interface design",
				],
				c: 0,
			},
			{
				q: "A development team adopts a new game engine and is unsure whether it will perform well. What type of risk is this?",
				a: ["Product risk", "Project risk", "Business risk", "Scheduling risk"],
				c: 0,
			},
			{
				q: "A competitor releases a new product and the company's sales may decrease. What type of risk is this?",
				a: [
					"Business risk",
					"Product risk",
					"Project risk",
					"Implementation risk",
				],
				c: 0,
			},
			{
				q: "When analyzing the risk of a user story, what does completeness measure?",
				a: [
					"How well the details of the story are known",
					"How many developers are assigned to the story",
					"How many lines of code the story requires",
					"How much money the customer will spend",
				],
				c: 0,
			},
			{
				q: "A user story is highly likely to change during development. Which risk-analysis factor does this describe?",
				a: [
					"High volatility",
					"High completeness",
					"High simplicity",
					"Low complexity",
				],
				c: 0,
			},
			{
				q: "A user story is technically difficult and complicated to implement. Which risk-analysis factor should receive a higher value?",
				a: ["Complexity", "Completeness", "Volatility", "Priority"],
				c: 0,
			},
			{
				q: "A user story has a risk score of 5 using the lecture's completeness, volatility, and complexity scoring. How is the risk classified?",
				a: ["High risk", "Low risk", "Medium risk", "No risk"],
				c: 0,
			},
			{
				q: "A user story has Complete = 0, Medium Volatility = 1, and Complex = 2. What is its total risk score and classification?",
				a: [
					"3, which is Medium risk",
					"2, which is Medium risk",
					"4, which is High risk",
					"5, which is High risk",
				],
				c: 0,
			},
		],
		quiz2: [
			{
				q: "What does the term code smell describe?",
				a: [
					"A surface indication that usually points to a deeper problem in the system",
					"A testing technique used to prove that every method is correct",
					"A visible software error that always prevents the program from running",
					"A performance measurement that identifies slow hardware components",
				],
				c: 0,
			},
			{
				q: "Which areas are examined when identifying and addressing code smells?",
				a: [
					"Code smells, test smells, and smell detection tools",
					"Clean code rules, naming conventions, and exception handling",
					"Refactoring, UML diagrams, and software architecture patterns",
					"Unit testing, integration testing, and deployment automation",
				],
				c: 0,
			},
			{
				q: "According to Martin Fowler, what is a code smell?",
				a: [
					"A coding convention that must be followed by every programming language",
					"A performance issue that can only be detected while the program executes",
					"A confirmed defect that causes the system to return an incorrect result",
					"A surface indication that usually corresponds to a deeper problem in the system",
				],
				c: 3,
			},
			{
				q: "How does a code smell differ from a software bug?",
				a: [
					"It does not necessarily stop the code from working, but it can degrade quality and maintainability",
					"It is an error in test data that disappears when the application is restarted",
					"It always prevents the application from compiling, but does not affect maintainability",
					"It changes the program's external behaviour, but improves the internal design",
				],
				c: 0,
			},
			{
				q: "Why is technical debt compared with regular debt?",
				a: [
					"A developer can avoid maintenance costs by postponing all testing activities",
					"A small amount of borrowed money becomes a software license after several years",
					"A program's execution time decreases as more code is added over time",
					"A small cost of addressing poor code now can become a much larger cost later",
				],
				c: 3,
			},
			{
				q: "Which practices help prevent code smells from accumulating?",
				a: [
					"Use as few classes as possible, skip reviews, and postpone all maintenance",
					"Preserve architecture, follow standards, update documentation, and test exhaustively",
					"Prioritize speed, avoid documentation, minimize testing, and remove architecture rules",
					"Add features quickly, duplicate existing code, and reduce resource usage",
				],
				c: 1,
			},
			{
				q: "Why should developers discuss and recognize code smells during maintenance?",
				a: [
					"Developers should recognize recurring warning signs in the code they maintain",
					"Code smells are only relevant when a project uses object-oriented programming",
					"Teams should replace every existing class whenever a new feature is requested",
					"Developers should avoid discussing code quality until a software failure occurs",
				],
				c: 0,
			},
			{
				q: "Which description correctly matches the five code-smell categories?",
				a: [
					"Bloaters, inheritance errors, resource optimists, lazy tests, and message chains",
					"Large classes, conditional statements, test failures, duplicated tests, and exceptions",
					"Bloaters, object-orientation abusers, change preventers, dispensables, and couplers",
					"Change preventers, design patterns, testing tools, documentation issues, and bugs",
				],
				c: 2,
			},
			{
				q: "What makes a method an example of the Long Method smell?",
				a: [
					"It accepts too many objects and has become difficult to instantiate or test",
					"It returns too many values and has become difficult to compile or execute",
					"It calls too many external services and has become difficult to deploy",
					"It contains too many lines and has become difficult to understand or maintain",
				],
				c: 3,
			},
			{
				q: "What characterizes a God Class or Large Class?",
				a: [
					"A class has too many constructors but contains only a few fields",
					"A class contains too many fields, methods, or lines of code",
					"A class contains several short methods that each have one responsibility",
					"A class inherits too many interfaces but contains no implementation methods",
				],
				c: 1,
			},
			{
				q: "According to the lecture, when is a Long Parameter List smell present?",
				a: [
					"A class contains three or more public methods",
					"A method contains more than five local variables",
					"A method returns three or more values",
					"A method contains three or more parameters",
				],
				c: 3,
			},
			{
				q: "What is Primitive Obsession?",
				a: [
					"Replacing every class field with a separate inheritance relationship",
					"Excessive use of primitive types instead of objects for tasks such as currency or ranges",
					"Using primitive types only when a method has more than three parameters",
					"Excessive use of objects instead of primitive types for simple calculations",
				],
				c: 1,
			},
			{
				q: "What are Data Clumps?",
				a: [
					"Multiple classes inherit the same methods from a shared superclass",
					"A single object stores primitive values that are never accessed together",
					"The same set of variables appears together in different parts of the code",
					"Several methods in one class contain different sets of unrelated variables",
				],
				c: 2,
			},
			{
				q: "Which five categories are used in Martin Fowler's classification?",
				a: [
					"Conditional complexity, inheritance, divergent change, comments, and coupling",
					"Bloaters, object-orientation abusers, change preventers, dispensables, and couplers",
					"Bloaters, data classes, test smells, object relations, and code detectors",
					"Long methods, large classes, duplicate code, dead code, and lazy classes",
				],
				c: 1,
			},
			{
				q: "What is the recommended treatment for complex switch-case statements?",
				a: [
					"Use an object-oriented solution such as polymorphism",
					"Move every case into a separate file and retain the central switch statement",
					"Convert each case into a primitive field and store it in the calling class",
					"Replace the switch with a longer sequence of nested conditional expressions",
				],
				c: 0,
			},
			{
				q: "What does replacing a conditional with polymorphism aim to achieve?",
				a: [
					"Move behaviour into appropriate object types instead of relying on complex conditionals",
					"Replace object types with numeric flags evaluated by a single method",
					"Combine unrelated object behaviours into one shared conditional method",
					"Move every conditional expression into the user interface layer",
				],
				c: 0,
			},
			{
				q: "What is Refused Bequest or Inheritance?",
				a: [
					"A superclass uses only a few of the methods declared by its subclasses",
					"A subclass overrides every inherited method with an identical implementation",
					"A subclass uses only a few of the methods inherited from its superclass",
					"Two unrelated classes inherit methods from different parent classes",
				],
				c: 2,
			},
			{
				q: "What describes Alternative Classes with Different Interfaces?",
				a: [
					"Two classes perform different tasks while sharing the same method signatures",
					"Two methods perform the same task and are declared inside one class",
					"Two classes perform the same tasks but use different class or method names",
					"Two subclasses inherit the same interface but implement unrelated behaviours",
				],
				c: 2,
			},
			{
				q: "Which statement about code smells is accurate?",
				a: [
					"Primitive obsession is caused by excessive use of inheritance",
					"Switch statements can sometimes be replaced with polymorphism",
					"A maximum of four parameters is recommended for every method",
					"The term code smell was coined by Martin Fowler in the 1990s",
				],
				c: 1,
			},
			{
				q: "Which category contains smells where a change in one place triggers many other changes?",
				a: ["Bloaters", "Change Preventers", "Dispensables", "Couplers"],
				c: 1,
			},
			{
				q: "What is Divergent Change?",
				a: [
					"A method accesses another object's data more often than its own data",
					"A simple change to a class triggers many unrelated method changes within that class",
					"A simple change to one class triggers changes across many different classes",
					"A class delegates one operation to another class without adding behaviour",
				],
				c: 1,
			},
			{
				q: "What does the Divergent Change example illustrate?",
				a: [
					"Unrelated responsibilities grouped in one class can make a single change affect several methods",
					"A subclass can inherit unnecessary methods from a class with unrelated responsibilities",
					"A method can depend on a chain of objects to retrieve a value",
					"A single responsibility split across many classes can make one change affect each class",
				],
				c: 0,
			},
			{
				q: "What is Shotgun Surgery?",
				a: [
					"A simple change in one class triggers many unrelated method changes in that same class",
					"A class contains too many fields and methods to maintain efficiently",
					"A simple change in one class triggers changes to multiple classes",
					"A method delegates its entire task to another class without adding behaviour",
				],
				c: 2,
			},
			{
				q: "Which five categories are used in Martin Fowler's code-smell grouping?",
				a: [
					"Large classes, long methods, primitive types, data clumps, and dead code",
					"Inheritance, aggregation, composition, association, and generalization",
					"Bloaters, object-orientation abusers, change preventers, dispensables, and couplers",
					"Bloaters, test smells, resource optimism, message chains, and lazy classes",
				],
				c: 2,
			},
			{
				q: "What is the Comments code smell described in the lecture?",
				a: [
					"A method is filled with explanatory comments because its code is not intuitive enough",
					"A method contains no comments even though its implementation is already self-explanatory",
					"A project uses comments to record the external resources required by its tests",
					"A class contains comments that document every public field and getter method",
				],
				c: 0,
			},
			{
				q: "What is the main idea behind self-documenting code?",
				a: [
					"Use abbreviations in method names so the source code takes up less space",
					"Use clear names and structure so the code explains its intent without excessive comments",
					"Move all implementation details into external documentation files",
					"Add a detailed comment above every statement so the implementation is fully repeated",
				],
				c: 1,
			},
			{
				q: "How should duplicated code generally be addressed?",
				a: [
					"Move all copies into one large method with a conditional for each original location",
					"Replace each duplicated block with a new subclass containing the same code",
					"Keep each copy separate and add comments explaining why it is repeated",
					"Remove duplication by extracting a method or class that can be reused",
				],
				c: 3,
			},
			{
				q: "What is a Lazy Class?",
				a: [
					"A class that takes a long time to execute because it contains many methods",
					"A class that contains many fields but delegates all behaviour to its subclasses",
					"A class that delays creating objects until every inherited method has been called",
					"A class that does not do much and may no longer justify the cost of maintaining it",
				],
				c: 3,
			},
			{
				q: "What characterizes a Data Class?",
				a: [
					"It contains public fields and getter/setter methods but little or no behaviour",
					"It contains many private methods and performs most of the system's business logic",
					"It stores repeated groups of variables that appear in unrelated methods",
					"It contains only static methods and cannot be instantiated by client code",
				],
				c: 0,
			},
			{
				q: "What is Dead Code?",
				a: [
					"A method that is called frequently but returns an unchanged value",
					"A class that contains public fields and no behaviour of its own",
					"A variable, parameter, method, or class that is no longer used",
					"A variable that is initialized only after an external resource is loaded",
				],
				c: 2,
			},
			{
				q: "Which five categories are listed in Martin Fowler's code-smell classification?",
				a: [
					"Object-orientation abusers, test smells, assertion roulette, and resource optimism",
					"Bloaters, object-orientation abusers, change preventers, dispensables, and couplers",
					"Change preventers, code detectors, design patterns, and test fixtures",
					"Bloaters, data clumps, dead code, lazy classes, and message chains",
				],
				c: 1,
			},
			{
				q: "What is Feature Envy?",
				a: [
					"A method accesses another object's data more often than it accesses its own data",
					"A method delegates a task to another class without using any of its data",
					"A method contains many parameters that represent the same primitive value",
					"A class accesses its own fields more often than it accesses another object's fields",
				],
				c: 0,
			},
			{
				q: "What is Inappropriate Intimacy?",
				a: [
					"One class uses the internal fields or methods of another class",
					"One class exposes only public methods and hides its internal implementation",
					"A class contains several unrelated methods that should be moved elsewhere",
					"Two classes perform similar tasks but use different method names",
				],
				c: 0,
			},
			{
				q: "What is a Message Chain?",
				a: [
					"A method that accesses another object's fields without calling its methods",
					"A series of method calls in which each object depends on another object",
					"A class that delegates one operation to a server through a single method",
					"A sequence of unrelated messages sent by different actors to one object",
				],
				c: 1,
			},
			{
				q: "What characterizes the Middle-man smell?",
				a: [
					"A class uses another class's internal fields to complete its own behaviour",
					"A method accesses another object's data more often than its own data",
					"A class performs only one task by delegating to another class",
					"A class performs several unrelated tasks and owns too many methods",
				],
				c: 2,
			},
			{
				q: "Which five categories are repeated in the lecture's summary?",
				a: [
					"Bloaters, object-orientation abusers, change preventers, dispensables, and couplers",
					"Change preventers, long methods, comments, duplicate code, and dead code",
					"Object-orientation abusers, inheritance, association, aggregation, and composition",
					"Bloaters, lazy classes, test smells, message chains, and feature envy",
				],
				c: 0,
			},
			{
				q: "Which smell occurs when one class accesses another class's internal fields or methods?",
				a: [
					"Feature Envy",
					"Divergent Change",
					"Inappropriate Intimacy",
					"Refused Bequest",
				],
				c: 2,
			},
			{
				q: "What is the main focus of Test Smells?",
				a: [
					"Code-quality problems that occur in software testing code",
					"Runtime errors that occur only in production application code",
					"Performance problems caused by external software dependencies",
					"Design problems that occur only in object-oriented class hierarchies",
				],
				c: 0,
			},
			{
				q: "What is a Mystery Guest test smell?",
				a: [
					"A test checks multiple methods of a class in one test method",
					"A test uses external resources, such as a file containing test data, and is not independent",
					"A test assumes an external resource exists and is already in the required state",
					"A test contains several assertions without explaining their purpose",
				],
				c: 1,
			},
			{
				q: "What distinguishes an Eager Test from a Lazy Test?",
				a: [
					"An Eager Test repeats one assertion, while a Lazy Test checks multiple unrelated classes",
					"An Eager Test checks multiple methods, while a Lazy Test has several tests checking the same method with the same fixture",
					"An Eager Test assumes resources exist, while a Lazy Test uses external test data",
					"An Eager Test checks another class, while a Lazy Test adds methods only for tests",
				],
				c: 1,
			},
			{
				q: "What is Assertion Roulette?",
				a: [
					"A test method contains multiple assertions without explanations",
					"A test class checks a different production class than its own counterpart",
					"A test method depends on external files that are not initialized in setup",
					"Several test methods check the same method using an identical fixture",
				],
				c: 0,
			},
			{
				q: "What is the For Testers Only smell?",
				a: [
					"Test code contains methods that exist only for production execution",
					"Production code contains methods that exist only for testing purposes",
					"A test method assumes that external resources have already been created",
					"A production method checks several classes using the same fixture",
				],
				c: 1,
			},
			{
				q: "Which statement best explains why developers should address code-quality problems deliberately?",
				a: [
					"Testing tools can automatically refactor every class without developer review",
					"Code quality requires deliberate attention rather than simply allowing code to accumulate",
					"Code comments are the only reliable way to preserve software design",
					"Every code smell is a runtime bug that must be fixed before release",
				],
				c: 1,
			},
			{
				q: "Which tool is listed as a popular code-smell detection tool?",
				a: ["JUnit", "SonarQube", "JUnit Runner", "Maven"],
				c: 1,
			},
			{
				q: "Why can software that works correctly still require attention to code smells?",
				a: [
					"Working code is always well designed if it passes the available test suite",
					"Code smells are errors that must be fixed by adding more comments",
					"Code quality depends mainly on choosing a particular detection tool",
					"Working code can still have deeper design problems that make it hard to change and maintain",
				],
				c: 3,
			},
			{
				q: "Which resources would help a developer apply clean-code practices more consistently?",
				a: [
					"It points learners toward further material about code quality and code smells",
					"It introduces new code-smell categories not discussed in the lecture",
					"It provides test data files that must be loaded before running the examples",
					"It lists the required software tools for building and deploying an application",
				],
				c: 0,
			},
			{
				q: "What is the practical value of recognizing code smells during software maintenance?",
				a: [
					"The lecture concludes with a software-engineering discussion and questions",
					"The lecture introduces a new category of code smells for future study",
					"The lecture compares the runtime performance of different detection tools",
					"The lecture demonstrates a complete automated refactoring workflow",
				],
				c: 0,
			},
			{
				q: "What is the primary goal of refactoring?",
				a: [
					"To improve the internal structure of existing code without changing its external behaviour",
					"To add new user-facing features while leaving the existing structure unchanged",
					"To rewrite a working system in a different programming language",
					"To increase execution speed by replacing the existing test suite",
				],
				c: 0,
			},
			{
				q: "Which activities are central to improving existing code through refactoring?",
				a: [
					"Refactoring and the refactoring catalog",
					"UML structure diagrams and behaviour diagrams",
					"Clean code rules and technology reviews",
					"Code smells and test-smell detection tools",
				],
				c: 0,
			},
			{
				q: "What is refactoring?",
				a: [
					"A code optimization that changes the observable output of a method",
					"A large change to external behaviour that adds a new software feature",
					"A small change to internal code structure that does not change external behaviour",
					"A rewrite that replaces the existing architecture with a new system",
				],
				c: 2,
			},
			{
				q: "How do Fowler and Beck describe refactoring?",
				a: [
					"Changing external behaviour while preserving the original source-code structure",
					"Adding features while improving performance and changing method signatures",
					"Replacing the entire system while keeping its user interface unchanged",
					"Changing internal structure while preserving behaviour and improving qualities such as understandability",
				],
				c: 3,
			},
			{
				q: "Which activity is explicitly not considered refactoring in the lecture?",
				a: [
					"Moving a method to a more appropriate class",
					"Adding a new feature to the software",
					"Renaming a method while preserving its behaviour",
					"Extracting a repeated code block into a method",
				],
				c: 1,
			},
			{
				q: "Which statement summarizes the history of refactoring presented in the lecture?",
				a: [
					"Opdyke, Johnson, Griswold, Fowler, Beck, and others contributed to its development",
					"Refactoring began with UML 2.5 and was later adopted by object-oriented languages",
					"Martin Fowler first introduced refactoring in 1990 without earlier contributors",
					"Kent Beck created the first refactoring catalog before Opdyke's research",
				],
				c: 0,
			},
			{
				q: "Which is a benefit of refactoring?",
				a: [
					"Adding new external features while keeping all internal structures unchanged",
					"Improving design and making code easier to understand, debug, and change",
					"Removing the need for tests by making every method self-validating",
					"Guaranteeing faster execution regardless of the changes made to the code",
				],
				c: 1,
			},
			{
				q: "When does the lecture recommend refactoring?",
				a: [
					"Only when the project has no automated tests or deadlines",
					"Whenever a new feature is added, regardless of the current code structure",
					"Only after a production release has been completed and archived",
					"When code smells appear, before adding features, or before fixing bugs",
				],
				c: 3,
			},
			{
				q: "When should developers consider not refactoring?",
				a: [
					"Whenever the code has a test suite that can be run after each change",
					"Before adding a feature, even when the existing code is easy to understand",
					"When the cost is too high, tests are absent, a deadline is near, or no clear benefit exists",
					"Whenever a method contains duplicate code or a class has many responsibilities",
				],
				c: 2,
			},
			{
				q: "What is the Rule of Three?",
				a: [
					"Refactor every code smell three times before adding a new feature",
					"Write three test cases before making any internal code change",
					"Create three alternative implementations before choosing a refactoring",
					"After encountering similar bad code for a third time, refactor it",
				],
				c: 3,
			},
			{
				q: "What is the purpose of having a solid test suite before refactoring?",
				a: [
					"Tests allow developers to change external behaviour without updating requirements",
					"Automated tests help catch errors introduced by small structural changes",
					"Tests automatically choose which refactoring technique should be applied",
					"A test suite replaces the need to commit changes after refactoring",
				],
				c: 1,
			},
			{
				q: "Which is one of Martin Fowler's six broad refactoring technique groups?",
				a: [
					"Optimizing database queries",
					"Composing methods",
					"Generating UML diagrams",
					"Detecting runtime exceptions",
				],
				c: 1,
			},
			{
				q: "What is the purpose of Moving Features Between Objects?",
				a: [
					"Changing method parameters while preserving the current class responsibilities",
					"Replacing primitive values with richer data structures and constants",
					"Combining several conditional expressions into one shared decision method",
					"Moving behaviour or data to suitable classes and hiding implementation details",
				],
				c: 3,
			},
			{
				q: "What does the Organizing Data technique group focus on?",
				a: [
					"Replacing primitives with richer class features and untangling class associations",
					"Moving methods between classes and hiding delegate relationships",
					"Extracting long methods and replacing temporary variables with queries",
					"Replacing nested conditionals with polymorphism and guard clauses",
				],
				c: 0,
			},
			{
				q: "What is the goal of Simplifying Conditional Expressions?",
				a: [
					"Reducing the number of subclasses in an inheritance hierarchy",
					"Reducing complexity in conditional logic",
					"Reducing the number of fields stored inside data classes",
					"Reducing the number of parameters passed between methods",
				],
				c: 1,
			},
			{
				q: "What is the purpose of Simplifying Method Calls?",
				a: [
					"Making interfaces and interactions between classes simpler",
					"Making object fields public so that callers can access them directly",
					"Making class inheritance hierarchies deeper and more reusable",
					"Making conditional expressions shorter without changing their logic",
				],
				c: 0,
			},
			{
				q: "What does Dealing with Generalization involve?",
				a: [
					"Moving conditional fragments into separate switch statements",
					"Moving method parameters into a shared data object",
					"Moving temporary variables into local method expressions",
					"Moving methods and fields along the class inheritance hierarchy",
				],
				c: 3,
			},
			{
				q: "What does the linked Refactoring Guru resource provide?",
				a: [
					"A checklist of naming conventions for clean source code",
					"A list of test-smell categories and their detection tools",
					"A guide to UML symbols used for class and sequence diagrams",
					"A reference to the broader catalog of refactoring techniques",
				],
				c: 3,
			},
			{
				q: "What does Replace Method with Method Object do?",
				a: [
					"Turns a separate class into a method that delegates all behaviour elsewhere",
					"Replaces a method's parameters with a single primitive return value",
					"Turns a complex method into a separate object that can hold its logic and data",
					"Moves every method in a class into its superclass without changing structure",
				],
				c: 2,
			},
			{
				q: "Why might a developer replace a method with a method object?",
				a: [
					"To ensure a method can return multiple unrelated values at once",
					"To replace automated tests with a single reusable production method",
					"To make a complex method's logic easier to organize and work with",
					"To avoid creating objects when a method contains only a few statements",
				],
				c: 2,
			},
			{
				q: "Which technique belongs to the Composing Methods group?",
				a: [
					"Extract Method",
					"Pull Up Constructor Body",
					"Move Field",
					"Replace Type Code with Subclasses",
				],
				c: 0,
			},
			{
				q: "What does the Tiny Quiz Challenge emphasize about refactoring?",
				a: [
					"Refactoring is a multi-day rewrite that changes external behaviour",
					"Refactoring is only appropriate after every code smell has been removed",
					"Refactoring should continue without tests and should include bug fixes",
					"Refactoring should be supported by tests and should not be confused with optimization",
				],
				c: 3,
			},
			{
				q: "Which technique is listed under Moving Features Between Objects?",
				a: [
					"Move Method",
					"Extract Variable",
					"Consolidate Conditional Expression",
					"Replace Magic Number with Symbolic Constant",
				],
				c: 0,
			},
			{
				q: "Which refactoring is suggested for Feature Envy?",
				a: [
					"Move the method to the class whose data it uses most",
					"Replace the method with a conditional expression in the client",
					"Remove the data class and duplicate its fields in every caller",
					"Move the fields into the class that currently contains the method",
				],
				c: 0,
			},
			{
				q: "What is the recommended treatment for a Middle-man smell?",
				a: [
					"Move the server's methods into the client while preserving the delegate",
					"Add another delegation layer between the client and server",
					"Replace the delegate with a new superclass and retain the middle-man",
					"Remove the middle-man class when it only delegates work",
				],
				c: 3,
			},
			{
				q: "Which is an example of an Organizing Data refactoring?",
				a: [
					"Extract Method",
					"Replace Data Value with Object",
					"Pull Up Method",
					"Replace Conditional with Polymorphism",
				],
				c: 1,
			},
			{
				q: "Which technique belongs to Simplifying Conditional Expressions?",
				a: [
					"Replace Array with Object",
					"Replace Nested Conditional with Guard Clauses",
					"Push Down Field",
					"Introduce Parameter Object",
				],
				c: 1,
			},
			{
				q: "Which technique belongs to Simplifying Method Calls?",
				a: [
					"Introduce Parameter Object",
					"Change Value to Reference",
					"Extract Superclass",
					"Consolidate Duplicate Conditional Fragments",
				],
				c: 0,
			},
			{
				q: "Which technique belongs to Dealing with Generalization?",
				a: [
					"Remove Parameter",
					"Pull Up Method",
					"Extract Variable",
					"Replace Type Code with State/Strategy",
				],
				c: 1,
			},
			{
				q: "What does the second Tiny Quiz Challenge ask learners to identify?",
				a: [
					"Techniques for primitive obsession and dead code, and whether comments are required",
					"Techniques for Feature Envy and duplicate code, and whether lengthy cleanup is refactoring",
					"Techniques for resource optimism and assertion roulette, and whether tests can be skipped",
					"Techniques for aggregation and composition, and whether UML replaces code",
				],
				c: 1,
			},
			{
				q: "How can an integrated development environment support refactoring?",
				a: [
					"An IDE can provide built-in support for common refactoring operations",
					"An IDE can generate every UML diagram directly from requirements",
					"An IDE can automatically replace the need for a test suite",
					"An IDE can detect all design problems without developer review",
				],
				c: 0,
			},
			{
				q: "Which practice is emphasized in the lecture's takeaways?",
				a: [
					"Make small changes, preserve behaviour, test, and commit regularly",
					"Make large changes, introduce features, and test only after deployment",
					"Optimize performance first, then decide whether the code's behaviour changed",
					"Rewrite entire classes, remove automated tests, and defer commits",
				],
				c: 0,
			},
			{
				q: "Which resources would help a developer apply clean-code practices more consistently?",
				a: [
					"It lists the IDE plugins required to run the lecture's examples",
					"It provides an implementation of every refactoring technique in one file",
					"It directs learners to further refactoring technique and catalog references",
					"It introduces extra code-smell categories that replace the lecture's catalog",
				],
				c: 2,
			},
			{
				q: "What is the long-term purpose of refactoring software?",
				a: [
					"Software quality depends on adding features faster than competitors",
					"Software should be rewritten whenever its internal structure becomes complex",
					"Software should avoid structural changes once its first release is complete",
					"Software is continuously improved through changes that make it easier to understand and maintain",
				],
				c: 3,
			},
			{
				q: "What is the main topic of this presentation?",
				a: [
					"Refactoring and the catalog of structural code transformations",
					"UML diagrams and the relationships used to model software systems",
					"Clean Code and the rules used to make software easier to understand and maintain",
					"Code smells and the tools used to detect poor software design",
				],
				c: 2,
			},
			{
				q: "Which activities are central to improving existing code through refactoring?",
				a: [
					"Code smells, test smells, and smell detection tools",
					"Clean code, clean-code rules, and technology reviews",
					"UML introductions, behaviour diagrams, and class relationships",
					"Refactoring history, benefits, and technique catalogs",
				],
				c: 1,
			},
			{
				q: "Which description best matches the lecture's definition of Clean Code?",
				a: [
					"Code that others can understand and enhance, while adding business value",
					"Code that uses the fewest possible classes regardless of its business purpose",
					"Code that contains extensive comments and exposes all internal data structures",
					"Code that executes quickly and avoids using external libraries or dependencies",
				],
				c: 0,
			},
			{
				q: "Which statement best describes how developers improve their coding practices over time?",
				a: [
					"Developers should avoid changing code once it has passed its first test",
					"Consistent practice helps developers improve their coding skills over time",
					"Clean code can be achieved by following a checklist only once",
					"Software quality depends mainly on using a particular programming language",
				],
				c: 1,
			},
			{
				q: "Which set contains the clean-code rule categories listed in the lecture?",
				a: [
					"General, design, understandability, naming, function, comment, structure, data, exception, and test rules",
					"Naming, UML, refactoring, code-smell, deployment, and architecture rules",
					"Design, testing, debugging, networking, versioning, compilation, and packaging rules",
					"General, deployment, inheritance, database, interface, performance, and security rules",
				],
				c: 0,
			},
			{
				q: "What does the Boy Scout Rule recommend?",
				a: [
					"Remove all comments and documentation before adding a new feature",
					"Avoid modifying code that was written by another developer",
					"Keep every existing implementation unchanged until a rewrite is approved",
					"Leave the code cleaner than you found it",
				],
				c: 3,
			},
			{
				q: "What is the purpose of keeping configurable data at a high level?",
				a: [
					"Move configuration values into each object that uses them independently",
					"Make every variable configurable so that the system supports more options",
					"Make customization visible and accessible without scattering configuration throughout the code",
					"Hide all configuration inside low-level methods to prevent client changes",
				],
				c: 2,
			},
			{
				q: "Why should multithreading code be separated from single-threaded code?",
				a: [
					"Concurrency bugs are more complex and harder to find or reproduce",
					"Separating the code removes the need to synchronize shared resources",
					"Multithreading code always runs more slowly when it is separated into classes",
					"Single-threaded code cannot call methods that are used by multiple threads",
				],
				c: 0,
			},
			{
				q: "What is the Law of Demeter's main recommendation?",
				a: [
					"A class should access the internal fields of its collaborators directly",
					"A class should know every object in the system to avoid repeated method calls",
					"A class should know only its direct dependencies or collaborators",
					"A class should delegate all behaviour to objects several levels away",
				],
				c: 2,
			},
			{
				q: "Why does the lecture recommend polymorphism over switch-case constructs?",
				a: [
					"Switch statements prevent object-oriented code from using inheritance",
					"Switch statements cannot be used when a class contains multiple methods",
					"Polymorphism combines all conditional branches into one central method",
					"Polymorphism can place behaviour in appropriate types instead of complex conditionals",
				],
				c: 3,
			},
			{
				q: "What does consistency mean in the Understandability Tips section?",
				a: [
					"Use a different naming and formatting approach in every method",
					"Use the same approach for similar things throughout the code",
					"Use one variable name for different concepts to reduce the number of identifiers",
					"Keep all similar methods in separate classes regardless of their responsibilities",
				],
				c: 1,
			},
			{
				q: "Why use explanatory variables?",
				a: [
					"They reduce the number of statements by hiding the expression's purpose",
					"They replace descriptive method names with shorter primitive identifiers",
					"They communicate the intent and meaning of an expression",
					"They allow a method to reuse the same temporary value across unrelated tasks",
				],
				c: 2,
			},
			{
				q: "Why should developers prefer dedicated objects to primitive types?",
				a: [
					"Dedicated objects can encapsulate related values and avoid primitive obsession",
					"Primitive types always create logical dependencies between methods",
					"Primitive types cannot represent values used by more than one method",
					"Dedicated objects eliminate the need for methods and class responsibilities",
				],
				c: 0,
			},
			{
				q: "Which naming practice is recommended by the lecture?",
				a: [
					"Choose names that are similar across unrelated concepts and methods",
					"Choose descriptive, unambiguous, pronounceable, and searchable names",
					"Choose short, abbreviated, encoded, and interchangeable names",
					"Choose names based on data type and avoid communicating intent",
				],
				c: 1,
			},
			{
				q: "How should identifier length relate to scope?",
				a: [
					"Use the same name length for fields, parameters, locals, and loop variables",
					"Use shorter names for long scopes and longer names for local loop variables",
					"Use longer names for long scopes and shorter names for short scopes",
					"Use long names only for temporary variables and short names for class fields",
				],
				c: 2,
			},
			{
				q: "How should names reflect abstraction?",
				a: [
					"Classes or interfaces should generally be nouns, while methods should be verbs or verbal phrases",
					"Classes should use action phrases, while methods should use object names",
					"Classes and methods should both use abbreviations that describe their data types",
					"Classes should generally be verbs, while methods should be nouns or adjectives",
				],
				c: 0,
			},
			{
				q: "Which naming practice makes a method easier to understand?",
				a: [
					"A method name should be abbreviated when it has more than one parameter",
					"A method name should hide whether it creates a value or returns an existing value",
					"A method name should describe only its return type rather than its purpose",
					"A descriptive method name should communicate what the method does and its side effects",
				],
				c: 3,
			},
			{
				q: "Which combination of practices supports understandable, maintainable code?",
				a: [
					"Keep threaded and single-threaded code together, use noun-based method names, and make loop variables long",
					"Prefer switch statements, use static methods for collaborators, and give all identifiers the same length",
					"Avoid direct dependencies, initialize collaborators inside clients, and use long names for every local variable",
					"Follow the Law of Demeter, use dependency injection, and keep loop-variable names short within their scope",
				],
				c: 3,
			},
			{
				q: "Which statement about method naming is recommended?",
				a: [
					"Method names should be nouns and avoid describing the operation performed",
					"Method names should be short even when their purpose becomes ambiguous",
					"Method names should use type prefixes to reveal their implementation details",
					"Method names should communicate intent and should not hide side effects",
				],
				c: 3,
			},
			{
				q: "What is one of the Function/Method Rules?",
				a: [
					"A method should perform several tasks when they share the same return type",
					"A method should be small, have few parameters, and do only one thing",
					"A method should accept unused parameters to support future functionality",
					"A method should be long enough to contain all related operations and branches",
				],
				c: 1,
			},
			{
				q: "Why should methods avoid flag arguments?",
				a: [
					"A Boolean flag forces a method to use a static implementation",
					"A Boolean flag prevents a method from returning a value to its caller",
					"A Boolean flag can indicate that the method performs more than one thing",
					"A Boolean flag makes every method depend on another method's response",
				],
				c: 2,
			},
			{
				q: "Which statement about method behaviour is recommended?",
				a: [
					"Use static methods for every operation to simplify object construction",
					"Add side effects to make methods more reusable across different classes",
					"Prefer methods that return void and remain unused until future releases",
					"Avoid unexpected side effects and dead methods that are never called",
				],
				c: 3,
			},
			{
				q: "What is a key recommendation from the code example and method rules?",
				a: [
					"Use Boolean flags to select between several independent method behaviours",
					"Combine multiple unrelated tasks into one method to reduce method count",
					"Keep methods focused and avoid unexpected side effects beyond their return value",
					"Retain unused parameters so the method can support more future use cases",
				],
				c: 2,
			},
			{
				q: "What should comments record according to the lecture?",
				a: [
					"A copy of the code so future developers can restore it if deleted",
					"A list of every variable's type and every method's return value",
					"A line-by-line explanation of every operation in the implementation",
					"The intent of the code rather than a repetition of its implementation",
				],
				c: 3,
			},
			{
				q: "What does the newspaper metaphor recommend for source-code structure?",
				a: [
					"Group all variables at the end of the file and separate related methods",
					"Align every statement horizontally and place unrelated methods together",
					"Separate concepts vertically and place related code close together",
					"Place the most detailed implementation first and the public interface last",
				],
				c: 2,
			},
			{
				q: "Which formatting practice is recommended for source code?",
				a: [
					"Use whitespace meaningfully and maintain consistent indentation",
					"Remove blank lines between unrelated concepts to reduce file length",
					"Use horizontal alignment for every assignment and break indentation when needed",
					"Align all method bodies to the same column regardless of nesting",
				],
				c: 0,
			},
			{
				q: "Which rule applies to Object and Data Structures?",
				a: [
					"Hide internal structures and keep classes small with a single responsibility",
					"Use static methods for all behaviour and inherit constants from base classes",
					"Increase instance variables so each class can manage multiple responsibilities",
					"Expose internal fields and let parent classes depend on their children",
				],
				c: 0,
			},
			{
				q: "When should a method catch an exception?",
				a: [
					"Whenever it needs to use an exception as a replacement for control flow",
					"Only when the exception can be ignored without changing program state",
					"Whenever an exception occurs, even if it cannot respond to it",
					"Only when it can react to the exception meaningfully",
				],
				c: 3,
			},
			{
				q: "Why should exceptions not be used for control flow?",
				a: [
					"Exceptions always cause the program to terminate before cleanup can occur",
					"Exceptions cannot be caught by methods that return values",
					"Doing so makes it harder to separate real exceptional conditions from normal logic",
					"Control flow requires every exception to be converted into a Boolean",
				],
				c: 2,
			},
			{
				q: "Which set describes the Test Rules in the lecture?",
				a: [
					"Tests should be long, shared, dependent, and non-repeatable, with multiple assertions",
					"Tests should inherit from production classes and use external resources without setup",
					"Tests should execute slowly and rely on the order in which other tests run",
					"Tests should be readable, fast, independent, and repeatable, with one assertion per test",
				],
				c: 3,
			},
			{
				q: "Which set of concerns should developers consider when designing clean methods and source code?",
				a: [
					"Method abstraction level, side effects, source layout, inheritance knowledge, and exception handling",
					"Code-smell categories, refactoring history, and detection tools",
					"UML relationship types, actor roles, class attributes, and sequence lifelines",
					"Naming conventions, package management, deployment, and application configuration",
				],
				c: 0,
			},
			{
				q: "What is the main takeaway of the Clean Code lecture?",
				a: [
					"Write code with extensive comments and public fields to make every detail visible",
					"Write code for computers by prioritizing compactness over clarity and consistency",
					"Write code for people by keeping it understandable, focused, organized, and maintainable",
					"Write code once and avoid revisiting it after the first successful execution",
				],
				c: 2,
			},
			{
				q: "Which resources would help a developer apply clean-code practices more consistently?",
				a: [
					"It lists software packages required to compile and execute all lecture examples",
					"It introduces a new clean-code category that replaces the ten rule groups",
					"It provides further checklists, cheat sheets, and examples for clean-code practices",
					"It provides a set of production tests that must be run before refactoring",
				],
				c: 2,
			},
			{
				q: "What is the long-term purpose of refactoring software?",
				a: [
					"Clean code is defined by the number of comments included in each class",
					"Clean code is achieved once the application passes its first compilation",
					"Clean code should remain easy to read, understand, test, and maintain",
					"Clean code requires every method to use static variables and public fields",
				],
				c: 2,
			},
			{
				q: "What does Unified Modeling Language (UML) provide for software development?",
				a: [
					"A standardized visual language for specifying, visualizing, and documenting software systems",
					"A programming language for implementing object-oriented classes and methods",
					"A testing framework for verifying the runtime behaviour of software systems",
					"A deployment notation for configuring servers and distributing executable files",
				],
				c: 0,
			},
			{
				q: "Which set of concepts is central to using UML to model software systems?",
				a: [
					"Clean code rules, naming conventions, and source organization",
					"Code smells, test smells, and software quality tools",
					"Refactoring definitions, history, and technique catalogs",
					"UML introduction, UML diagram types, and practical examples",
				],
				c: 3,
			},
			{
				q: "What does UML stand for and what is its purpose?",
				a: [
					"Universal Modeling Logic, used to execute, test, deploy, and monitor software modules",
					"Unified Method Language, used to compile, optimize, debug, and package software projects",
					"Unified Modeling Language, used to specify, visualize, construct, and document software artifacts",
					"Universal Markup Language, used to describe, store, transfer, and validate source code",
				],
				c: 2,
			},
			{
				q: "What does system modeling provide?",
				a: [
					"A testing report that records all runtime errors and performance measurements",
					"An abstract graphical representation that hides details and captures system perspectives",
					"A complete implementation of the system that exposes every internal detail",
					"A source-code listing that defines every method and variable in execution order",
				],
				c: 1,
			},
			{
				q: "How does UML relate to Agile and XP according to the discussion?",
				a: [
					"Modeling and documentation must be considered alongside Agile priorities such as working code and collaboration",
					"XP requires every UML diagram to be completed before any implementation begins",
					"UML requires teams to prioritize documentation over people and working code",
					"Agile methods prohibit diagrams because they are considered formal documentation",
				],
				c: 0,
			},
			{
				q: "Which statement matches the Agile Manifesto comparison shown?",
				a: [
					"Comprehensive documentation is valued over working software",
					"Processes and tools are valued over people and interactions",
					"Following a plan is valued over responding to change",
					"People and interactions are valued over processes and tools",
				],
				c: 3,
			},
			{
				q: "What is the focus of the XP Practices slide?",
				a: [
					"It presents themes and practices associated with Extreme Programming",
					"It compares the different types of relationships in a class diagram",
					"It explains the historical development of object-oriented programming",
					"It lists the five structural diagrams defined by UML",
				],
				c: 0,
			},
			{
				q: "In object-oriented terminology, what do attributes or fields represent?",
				a: [
					"The relationships connecting multiple classes in a system model",
					"The data of an object, generally hidden from the outside world",
					"The messages exchanged between objects during program execution",
					"The behaviours of an object, generally exposed as public operations",
				],
				c: 1,
			},
			{
				q: "What is an Association relationship?",
				a: [
					"An inheritance relationship in which one class derives from another",
					"A whole-part relationship in which parts cannot exist independently",
					"A whole-part relationship in which the whole completely owns its parts",
					"A general relationship in which one class uses or relates to another class",
				],
				c: 3,
			},
			{
				q: "What does HAS-A represent in the object relations discussion?",
				a: [
					"Aggregation or composition, where a class extends its capabilities using another object",
					"Dependency, where one class permanently replaces another class's behaviour",
					"Association only, where two classes have no relationship beyond inheritance",
					"Generalization, where a subclass inherits the features of a parent class",
				],
				c: 0,
			},
			{
				q: "What are the two major types of UML diagrams?",
				a: [
					"Use-case diagrams and class diagrams",
					"Static diagrams and dynamic diagrams",
					"Association diagrams and inheritance diagrams",
					"Structure diagrams and behaviour diagrams",
				],
				c: 3,
			},
			{
				q: "Which diagram is listed as a structure diagram among the five popular UML diagrams?",
				a: [
					"Class Diagram",
					"Sequence Diagram",
					"Activity Diagram",
					"Use-case Diagram",
				],
				c: 0,
			},
			{
				q: "What is the main goal of a Use-Case Diagram?",
				a: [
					"To explain the order of messages exchanged between objects over time",
					"To explain the internal data structure and static relationships of classes",
					"To explain the control flow and parallel activities within a process",
					"To explain intended system uses and the system's environment",
				],
				c: 3,
			},
			{
				q: "What are the three components identified for a Use-Case Diagram?",
				a: [
					"Class, attribute, and operation",
					"Actor, action, and association",
					"State, transition, and entry action",
					"Lifeline, activation, and reply",
				],
				c: 1,
			},
			{
				q: "In the D2L use-case example, what does the diagram help represent?",
				a: [
					"The sequence of method calls required to authenticate a user",
					"Actors and the actions they can perform in the system",
					"The states that a student account moves through during a session",
					"The internal fields and operations of each D2L class",
				],
				c: 1,
			},
			{
				q: "What is the purpose of the Bank ATM use-case example?",
				a: [
					"To illustrate the inheritance hierarchy of bank account classes",
					"To illustrate the internal control flow of an ATM transaction",
					"To illustrate the order of synchronous calls among ATM objects",
					"To illustrate actors and the actions available through an ATM system",
				],
				c: 3,
			},
			{
				q: "What does an Activity Diagram explain?",
				a: [
					"The messages and replies exchanged between lifelines over time",
					"The control flow or data flow of a system, including sequence and conditions",
					"The static relationships and attributes that exist among classes",
					"The intended uses and external actors of a software system",
				],
				c: 1,
			},
			{
				q: "Which component of an Activity Diagram represents a decision point?",
				a: [
					"A decision node used to choose a path based on a condition",
					"An object node used to represent stored data",
					"A fork or join node used only to represent the start of a process",
					"An action node used to represent a completed operation",
				],
				c: 0,
			},
			{
				q: "Which relationship represents inheritance: association, generalization, or aggregation?",
				a: ["Association", "Aggregation", "Generalization", "Composition"],
				c: 2,
			},
			{
				q: "Which diagram type is best suited to showing the order of messages between objects?",
				a: [
					"Use-Case Diagram",
					"Sequence Diagram",
					"Activity Diagram",
					"Class Diagram",
				],
				c: 1,
			},
			{
				q: "What does a Sequence Diagram explain?",
				a: [
					"The static features and relationships that exist among classes",
					"The intended uses and environment of a software system",
					"The states and transitions of a finite state machine",
					"The sequence and interchange of messages among lifelines",
				],
				c: 3,
			},
			{
				q: "What is a lifeline in a Sequence Diagram?",
				a: [
					"A horizontal activity bar that represents a conditional decision",
					"A named element or individual participant involved in message exchanges",
					"A class attribute that stores the state of an external resource",
					"A vertical connector that represents the full inheritance hierarchy",
				],
				c: 1,
			},
			{
				q: "What is a synchronous call in a Sequence Diagram?",
				a: [
					"A message that represents the end of an object's lifetime",
					"A message that transfers control to a parallel activity without a response",
					"A message where execution stops while waiting for the object's reply",
					"A message where execution continues without waiting for a reply",
				],
				c: 2,
			},
			{
				q: "What does the Facebook OAuth 2.0 sequence example emphasize?",
				a: [
					"Actors, use cases, associations, and multiplicity constraints",
					"Classes, attributes, operations, inheritance, and static relationships",
					"States, entry actions, exit actions, and decision points",
					"Actors, objects, lifelines, synchronous calls, replies, and vertical ordering",
				],
				c: 3,
			},
			{
				q: "Which diagram is one of the four behaviour diagrams listed in the lecture?",
				a: [
					"Class Diagram",
					"Component Diagram",
					"State Diagram",
					"Deployment Diagram",
				],
				c: 2,
			},
			{
				q: "What does a State Machine Diagram explain?",
				a: [
					"The messages exchanged between objects and the order in which they reply",
					"The discrete behaviour of a finite state machine and its possible states",
					"The static structure of classes and the relationships between their fields",
					"The intended uses of a system and the actors that initiate those uses",
				],
				c: 1,
			},
			{
				q: "What does the Microwave Oven state-machine example encourage designers to check?",
				a: [
					"Whether all possible states and transitions have been considered",
					"Whether every message call is synchronous and receives a reply",
					"Whether all class attributes are public and all methods are static",
					"Whether all actors can access every use case in the system",
				],
				c: 0,
			},
			{
				q: "Which UML diagram is the main structure diagram among the five popular types?",
				a: [
					"State Diagram",
					"Activity Diagram",
					"Class Diagram",
					"Use-Case Diagram",
				],
				c: 2,
			},
			{
				q: "What does a Class Diagram explain?",
				a: [
					"Classes and their static relationships, features, constraints, and operations",
					"The discrete states and event-driven transitions of a system",
					"The sequence of messages exchanged by objects during runtime",
					"The control flow and data flow through a business process",
				],
				c: 0,
			},
			{
				q: "What does Generalization represent in a Class Diagram?",
				a: [
					"A HAS-A relationship where parts cannot exist outside the whole",
					"A HAS-A relationship where a whole object manages independent parts",
					"An IS-A relationship where a specific class inherits from a more general class",
					"An association where one class uses another without inheritance",
				],
				c: 2,
			},
			{
				q: "What does Aggregation represent?",
				a: [
					"A HAS-A relationship where parts cannot exist outside the whole",
					"A dependency where one class calls another class's private methods",
					"An IS-A relationship where a subclass inherits the features of a parent",
					"A HAS-A relationship where parts can exist or be managed outside the whole",
				],
				c: 3,
			},
			{
				q: "What distinguishes Composition from Aggregation?",
				a: [
					"Composition represents any association between two unrelated classes",
					"Composition represents an IS-A relationship between a specific and general class",
					"Composition has parts that do not exist outside the whole, which manages them completely",
					"Composition has parts that are managed independently outside the whole",
				],
				c: 2,
			},
			{
				q: "What does the class diagram example communicate about Student, Instructor, and User?",
				a: [
					"Student and Instructor are associations of each other but have no Course",
					"Student and Instructor inherit from Course, which inherits from User",
					"Student and Instructor are Users, and both have a Course relationship",
					"Course inherits from Student and Instructor, which are unrelated to User",
				],
				c: 2,
			},
			{
				q: "Which relationship is used when part objects cannot exist outside the whole?",
				a: ["Aggregation", "Association", "Generalization", "Composition"],
				c: 3,
			},
			{
				q: "Where can developers turn to deepen their understanding of UML diagrams and modeling?",
				a: [
					"To introduce extra UML relationship types not covered in the lecture",
					"To point learners toward references and tools for further UML study",
					"To list the required source files for implementing a class diagram",
					"To provide a complete code implementation of the example system",
				],
				c: 1,
			},
			{
				q: "What is the main takeaway of the UML lecture?",
				a: [
					"UML helps visualize, communicate, and design software structure and behaviour before coding",
					"UML is limited to representing class inheritance in object-oriented systems",
					"UML replaces implementation and testing by providing a complete system model",
					"UML is primarily used to document code after the system has been deployed",
				],
				c: 0,
			},
			{
				q: "How can UML diagrams help developers communicate a software design?",
				a: [
					"It presents a new relationship that replaces aggregation and composition",
					"It summarizes the complete syntax for writing UML diagrams in code",
					"It concludes the presentation and invites further discussion or questions",
					"It introduces a sixth major UML diagram type for advanced systems",
				],
				c: 2,
			},
		],
	},

	CompGFX: {
		test1: [
			{
				q: "Which of the following best describes imaging in computer graphics?",
				a: [
					"Representing two-dimensional images for visual display",
					"Constructing three-dimensional objects from physical materials",
					"Simulating changes in objects over a period of time",
					"Calculating the movement of objects through three-dimensional space",
				],
				c: 0,
			},
			{
				q: "What is the primary purpose of modeling in computer graphics?",
				a: [
					"Representing three-dimensional objects and their geometry",
					"Converting rendered images into different colour models",
					"Simulating changes in an animation over time",
					"Applying filters to improve the appearance of photographs",
				],
				c: 0,
			},
			{
				q: "Which statement best describes rendering?",
				a: [
					"Constructing two-dimensional images from three-dimensional models",
					"Creating three-dimensional geometry from sampled image pixels",
					"Recording the physical movements of a person for later analysis",
					"Dividing a two-dimensional image into smaller regions for processing",
				],
				c: 0,
			},
			{
				q: "In computer graphics, what does animation primarily involve?",
				a: [
					"Simulating changes in objects or scenes over time",
					"Representing the geometry of objects using polygon meshes",
					"Converting continuous image values into discrete colour levels",
					"Constructing two-dimensional images from static three-dimensional models",
				],
				c: 0,
			},
			{
				q: "Which of the following is an example of image processing rather than 3D modeling?",
				a: [
					"Applying a filter to modify an existing image",
					"Constructing a polygon mesh to represent a character",
					"Creating a solid object using constructive solid geometry",
					"Defining a parametric curve to represent part of a model",
				],
				c: 0,
			},
			{
				q: "What is the purpose of sampling in image representation?",
				a: [
					"Representing an image by taking measurements at discrete spatial locations",
					"Determining how a 3D model should respond to lighting",
					"Defining the joints and degrees of freedom of an animated figure",
					"Combining multiple solid objects into a single geometric representation",
				],
				c: 0,
			},
			{
				q: "Which statement best describes quantization in image representation?",
				a: [
					"Mapping measured image values to a finite set of representable levels",
					"Increasing the number of geometric surfaces in a 3D model",
					"Calculating how light travels between objects in a scene",
					"Defining the sequence of key poses used in an animation",
				],
				c: 0,
			},
			{
				q: "What is aliasing associated with in computer graphics?",
				a: [
					"Artifacts that can occur when continuous visual information is represented discretely",
					"The process of combining solid objects using geometric operations",
					"The organization of objects into a hierarchical scene graph",
					"The simulation of coordinated movements among many animated characters",
				],
				c: 0,
			},
			{
				q: "Which of the following is listed as an image-processing operation?",
				a: [
					"Morphing an image from one appearance or shape toward another",
					"Creating a polygon mesh to represent a complex 3D object",
					"Applying inverse kinematics to determine joint configurations",
					"Using a scene graph to organize objects in a 3D environment",
				],
				c: 0,
			},
			{
				q: "What is the role of texture mapping in the 3D rendering pipeline?",
				a: [
					"Applying image-based surface detail to a three-dimensional model",
					"Converting a sequence of keyframes into motion-capture recordings",
					"Dividing three-dimensional space into smaller spatial regions",
					"Reconstructing a continuous image from a set of sampled values",
				],
				c: 0,
			},
			{
				q: "Which statement best distinguishes direct and global illumination as topics in rendering?",
				a: [
					"They concern approaches to representing how illumination affects a scene",
					"They describe different ways to organize animation keyframes",
					"They are methods for converting polygon meshes into point clouds",
					"They refer to different techniques for sampling two-dimensional images",
				],
				c: 0,
			},
			{
				q: "What is the purpose of viewing transformations in the rendering pipeline?",
				a: [
					"To establish how a scene is positioned and viewed from a viewing perspective",
					"To determine the number of colours available in a raster image",
					"To record the movement of joints during a live performance",
					"To convert a collection of surfaces into a solid using geometric operations",
				],
				c: 0,
			},
			{
				q: "Which geometric representation describes an object using a collection of points in space?",
				a: ["Point cloud", "Polygon mesh", "Scene graph", "Keyframe sequence"],
				c: 0,
			},
			{
				q: "What is a polygon mesh primarily used to represent?",
				a: [
					"A surface using connected polygonal elements",
					"An animation using a sequence of timed poses",
					"A photograph using a finite grid of colour values",
					"A hierarchy describing relationships between scene objects only",
				],
				c: 0,
			},
			{
				q: "Which statement best describes parametric curves and surfaces in 3D modeling?",
				a: [
					"They use parameters to define geometric curves or surfaces",
					"They store only the final two-dimensional pixels of a rendered image",
					"They record the positions of people using motion-capture equipment",
					"They simulate lighting by tracing the paths of individual rays",
				],
				c: 0,
			},
			{
				q: "What is constructive solid geometry primarily concerned with?",
				a: [
					"Constructing complex solids using operations on simpler geometric solids",
					"Animating crowds by coordinating the movement of individual characters",
					"Changing image colours through quantization and filtering",
					"Recording facial expressions for use in keyframe animation",
				],
				c: 0,
			},
			{
				q: "What is the main idea behind procedural modeling?",
				a: [
					"Generating geometric models through defined procedures or rules",
					"Manually changing every pixel of a finished rendered image",
					"Recording a person's movements and directly displaying the recordings",
					"Using a viewing transformation to determine the camera perspective",
				],
				c: 0,
			},
			{
				q: "Which statement best describes a scene graph in computer graphics?",
				a: [
					"A hierarchical structure for organizing objects and their relationships in a scene",
					"A sequence of image samples used to reconstruct a photograph",
					"A collection of recorded movements used to animate a character",
					"A technique for combining colours into a raster image",
				],
				c: 0,
			},
			{
				q: "What is the main purpose of motion capture in animation?",
				a: [
					"Recording real-world movement data for use in digital animation",
					"Automatically generating all object geometry from polygonal surfaces",
					"Converting a rendered scene into a collection of sampled pixels",
					"Applying geometric operations to combine several solid objects",
				],
				c: 0,
			},
			{
				q: "How does inverse kinematics differ conceptually from forward kinematics?",
				a: [
					"Inverse kinematics determines joint configurations from a desired end position, while forward kinematics calculates the resulting position from joint configurations",
					"Inverse kinematics reconstructs images from samples, while forward kinematics applies image filters",
					"Inverse kinematics records real-world motion, while forward kinematics creates polygon meshes",
					"Inverse kinematics calculates colour values, while forward kinematics determines texture coordinates",
				],
				c: 0,
			},
			{
				q: "Computer graphics is used only for entertainment and has no applications in scientific or educational settings.",
				a: ["True", "False", "BLANK", "BLANK"],
				c: 1,
			},
			{
				q: "Subdivision surfaces are included among the topics related to three-dimensional object representations and modeling.",
				a: ["True", "False", "BLANK", "BLANK"],
				c: 0,
			},
			{
				q: "Rendering and modeling refer to exactly the same process because both involve creating three-dimensional objects.",
				a: ["True", "False", "BLANK", "BLANK"],
				c: 1,
			},
			{
				q: "The slideshow identifies computer-aided design, scientific visualization, training, education, e-commerce, and computer art as applications of computer graphics.",
				a: ["True", "False", "BLANK", "BLANK"],
				c: 0,
			},
			{
				q: "Photorealistic and non-photorealistic graphics are both identified as possible goals of computer graphics.",
				a: ["True", "False", "BLANK", "BLANK"],
				c: 0,
			},
			{
				q: "Why are different representations used to model 3D objects in computer graphics?",
				a: [
					"Different tasks have different requirements for acquisition, rendering, manipulation, animation, and analysis",
					"Different representations are required because every 3D object must use a different programming language",
					"Different representations are used primarily to ensure all objects require identical amounts of storage",
					"Different representations are necessary because computers cannot display objects defined using other methods",
				],
				c: 0,
			},
			{
				q: "How can the choice of a data structure influence a computer graphics application?",
				a: [
					"It determines which algorithms can be applied and how efficiently they operate",
					"It determines the physical dimensions of the computer running the application",
					"It ensures that every representation produces an identical rendering time",
					"It prevents the application from converting objects into other representations",
				],
				c: 0,
			},
			{
				q: "Which statement best describes a range image?",
				a: [
					"A two-dimensional grid whose pixel values represent distances or depth from a viewpoint",
					"An unstructured collection of three-dimensional points without a fixed spatial arrangement",
					"A hierarchy of solid objects combined through Boolean operations",
					"A connected collection of polygons that approximates an object's surface",
				],
				c: 0,
			},
			{
				q: "How can a range camera or scanner determine depth information?",
				a: [
					"It illuminates an object and uses the captured pattern together with known camera and light positions and orientations",
					"It records the object's colour and assumes that every pixel has the same depth",
					"It divides the object into voxels and measures the temperature of each volume element",
					"It connects sampled surface points into polygons and calculates depth from their colours",
				],
				c: 0,
			},
			{
				q: "What distinguishes a point cloud from a range image?",
				a: [
					"A point cloud is an unstructured set of 3D points, while a range image organizes depth measurements in a 2D grid",
					"A point cloud represents only solid interiors, while a range image represents only object colours",
					"A point cloud requires a fixed grid, while a range image contains points with unrestricted spatial organization",
					"A point cloud uses Boolean operations, while a range image uses hierarchical object instances",
				],
				c: 0,
			},
			{
				q: "Which statement describes how a point cloud can be acquired?",
				a: [
					"A 3D scanner measures distances to unobstructed surface locations, using contact or non-contact methods",
					"A rendering pipeline calculates the object's final colours and stores them as depth measurements",
					"A scene graph combines simple solids and records the resulting object's temperature",
					"A parametric equation generates every surface point without requiring measurements or geometric definitions",
				],
				c: 0,
			},
			{
				q: "What is a common purpose of collecting points on an object's external surface?",
				a: [
					"The collected points can later be used to reconstruct the object's surface",
					"The points automatically define every joint required for character animation",
					"The points directly specify all illumination calculations for the final image",
					"The points eliminate the need for any geometric representation of the object",
				],
				c: 0,
			},
			{
				q: "Which statement best describes a polygonal mesh?",
				a: [
					"A connected collection of polygons, commonly triangles, used to represent a 3D surface",
					"A regular three-dimensional array storing properties throughout a solid's interior",
					"A mathematical equation whose zero values define an implicit surface",
					"A hierarchy of simpler solid objects combined through Boolean operations",
				],
				c: 0,
			},
			{
				q: "How do subdivision surfaces produce smoother or more complex geometry?",
				a: [
					"They repeatedly refine an original coarse mesh according to a subdivision rule",
					"They increase image resolution by adding more pixels to the rendered image",
					"They rotate a curve around an axis to generate a surface of revolution",
					"They classify spatial regions into solid and empty cells using a binary tree",
				],
				c: 0,
			},
			{
				q: "How does a parametric surface define its geometry?",
				a: [
					"Parameters such as u and v are varied to trace a continuous set of three-dimensional points",
					"All points are selected independently without a mathematical relationship between them",
					"The object is divided into volume pixels, each storing a separate occupancy value",
					"The surface is defined exclusively by combining simpler solids through intersection and difference",
				],
				c: 0,
			},
			{
				q: "What happens to an ellipsoid's shape when its three radii are equal in the examples presented?",
				a: [
					"The surface becomes a sphere",
					"The surface becomes a flat polygonal mesh",
					"The surface becomes an unstructured point cloud",
					"The surface becomes a rectangular voxel grid",
				],
				c: 0,
			},
			{
				q: "Which statement best describes an implicit surface?",
				a: [
					"It consists of points satisfying an equation such as f(x, y, z) = 0",
					"It consists exclusively of connected triangular polygons with explicitly stored vertices",
					"It is generated only by rotating a curve around a specified axis",
					"It is a collection of depth values organized in a two-dimensional image",
				],
				c: 0,
			},
			{
				q: "For the implicit function, what do negative and positive function values indicate?",
				a: [
					"Negative values indicate points inside the surface, while positive values indicate points outside",
					"Negative values indicate points outside the surface, while positive values indicate points inside",
					"Negative values indicate the surface itself, while positive values always indicate the object's boundary",
					"Negative and positive values both indicate points that must lie directly on the surface",
				],
				c: 0,
			},
			{
				q: "What is the stated advantage of parametric surfaces for rendering?",
				a: [
					"Their parameters allow efficient traversal or marching along the surface",
					"Their equations automatically eliminate all storage requirements for geometric information",
					"Their structure makes every Boolean operation trivial regardless of the represented object",
					"Their points remain unchanged in number and position under every geometric transformation",
				],
				c: 0,
			},
			{
				q: "According to the slideshow, what is an advantage of implicit surfaces?",
				a: [
					"Their equation can make intersection calculations efficient",
					"Their regular grid guarantees that rotations preserve the exact voxel count",
					"Their hierarchy allows the same object definition to be reused without transformations",
					"Their connected polygons make subdivision rules unnecessary for smooth surfaces",
				],
				c: 0,
			},
			{
				q: "What is a voxel?",
				a: [
					"A volume pixel representing a sample in a regular three-dimensional array",
					"A polygon that connects three or more points on a surface",
					"A parameter that traces a curve across a three-dimensional model",
					"A node that stores only the parent-child relationships of a scene graph",
				],
				c: 0,
			},
			{
				q: "Which set of properties could be stored within individual voxels?",
				a: [
					"Occupancy, colour, density, and temperature",
					"Parent nodes, child nodes, and animation keyframe timestamps only",
					"Polygon connectivity, subdivision rules, and camera orientation only",
					"Curve parameters, surface intersections, and Boolean operation sequences only",
				],
				c: 0,
			},
			{
				q: "Why are voxels useful for representing the interiors of solid objects?",
				a: [
					"A 3D grid can store information throughout an object's volume rather than only along its surface",
					"They represent every object using a continuous equation without any discrete samples",
					"They require every object to have the same number of surface polygons",
					"They store only external surface points and cannot represent interior properties",
				],
				c: 0,
			},
			{
				q: "What is a major storage disadvantage of a dense voxel grid with n samples along each dimension?",
				a: [
					"Its storage requirement grows proportionally to n cubed",
					"Its storage requirement remains constant regardless of grid resolution",
					"Its storage requirement grows proportionally only to the square root of n",
					"Its storage requirement depends exclusively on the number of surface polygons",
				],
				c: 0,
			},
			{
				q: "What does it mean that voxel representations are not affine invariant in the rotation example?",
				a: [
					"A shape can occupy a different number of grid cells after rotation even though its actual shape has not changed",
					"A voxel object cannot be rotated because its three-dimensional grid has no coordinate system",
					"A rotation always changes the object's physical shape and therefore requires a new geometric definition",
					"A voxel grid preserves every occupied cell during rotation without introducing approximation",
				],
				c: 0,
			},
			{
				q: "Which combination lists advantages of voxel representations?",
				a: [
					"Simple and intuitive representation, consistent complexity, and straightforward Boolean operations",
					"Continuous surface definition, minimal storage, and exact preservation under rotation",
					"Efficient surface traversal, automatic smoothness, and compact parametric equations",
					"Reusable object definitions, hierarchical animation, and independent local coordinate systems",
				],
				c: 0,
			},
			{
				q: "How does a binary space partitioning (BSP) tree represent an object?",
				a: [
					"It recursively divides space using lines or planes and stores the resulting partitions in a binary tree",
					"It stores a regular grid of volume samples with colour and density in each cell",
					"It describes a surface by varying two parameters to generate continuous 3D points",
					"It repeatedly refines a coarse polygon mesh using a sequence of subdivision rules",
				],
				c: 0,
			},
			{
				q: "What is the main idea behind constructive solid geometry (CSG)?",
				a: [
					"Representing complex solids as hierarchies of Boolean operations on simpler shapes",
					"Representing an object's surface as an unstructured collection of measured 3D points",
					"Representing object depth as pixel values in a two-dimensional image",
					"Representing animation by recording and replaying the positions of moving joints",
				],
				c: 0,
			},
			{
				q: "Which operations are identified as fundamental Boolean operations in constructive solid geometry?",
				a: [
					"Union, intersection, and difference",
					"Sampling, reconstruction, and quantization",
					"Translation, rotation, and colour correction",
					"Subdivision, interpolation, and texture mapping",
				],
				c: 0,
			},
			{
				q: "How does a swept volume differ conceptually from a surface of revolution?",
				a: [
					"A swept volume moves a curve along another curve's path, while a surface of revolution rotates a curve about an axis",
					"A swept volume stores interior temperature values, while a surface of revolution stores only object colours",
					"A swept volume divides space with planes, while a surface of revolution combines solids using intersection",
					"A swept volume samples a two-dimensional image, while a surface of revolution records motion capture",
				],
				c: 0,
			},
			{
				q: "What is the primary purpose of a scene graph in 3D modeling?",
				a: [
					"Organizing objects into a hierarchy that describes their spatial and logical relationships",
					"Storing every point in a model as an independent sample with no relationships",
					"Representing a solid exclusively through a regular array of volume pixels",
					"Converting captured depth measurements directly into a final two-dimensional image",
				],
				c: 0,
			},
			{
				q: "What is the difference between an object definition and an instance in a scene graph?",
				a: [
					"A definition describes the object's geometry, while an instance places it in the scene using transformations such as translation, rotation, or scaling",
					"A definition stores the object's rendered pixels, while an instance records its physical temperature",
					"A definition records animation timing, while an instance converts the animation into a point cloud",
					"A definition describes the camera position, while an instance replaces the object's geometry with voxels",
				],
				c: 0,
			},
			{
				q: "Which of the following is a possible component of a scene graph node?",
				a: [
					"A geometry representation, modeling transformation, parent or child relationships, or bounding volume",
					"A mandatory collection of depth pixels without any geometric or hierarchical information",
					"A list of image filters that replaces all object definitions and transformations",
					"A set of Boolean operations that cannot contain references to other objects",
				],
				c: 0,
			},
			{
				q: "Which is an advantage of scene graphs?",
				a: [
					"They support reusable object definitions, hierarchical processing, and articulated animation",
					"They eliminate the need for geometry by storing only the final rendered image",
					"They guarantee that every object uses the same coordinate system and transformation",
					"They prevent objects from appearing multiple times within a single scene",
				],
				c: 0,
			},
			{
				q: "The slideshow states that every fundamental 3D representation has sufficient expressive power to model any geometric object's shape, and that all geometric operations can be performed using any fundamental representation.",
				a: ["True", "False", "BLANK", "BLANK"],
				c: 0,
			},
			{
				q: "A range image and a point cloud are identical because both must store every 3D point in a fixed two-dimensional grid.",
				a: ["True", "False", "BLANK", "BLANK"],
				c: 1,
			},
			{
				q: "A voxel representation can store information about the interior of a solid, but a dense grid can require substantial storage as its resolution increases.",
				a: ["True", "False", "BLANK", "BLANK"],
				c: 0,
			},
			{
				q: "An implicit surface is defined by varying parameters u and v to trace out a continuous set of three-dimensional points.",
				a: ["True", "False", "BLANK", "BLANK"],
				c: 1,
			},
			{
				q: "Scene graphs can support the reuse of a geometric object definition by placing multiple instances of that object into a scene.",
				a: ["True", "False", "BLANK", "BLANK"],
				c: 0,
			},
			{
				q: "What is a 3D polygonal mesh designed to represent?",
				a: [
					"A two-dimensional surface embedded in three-dimensional space",
					"A solid represented exclusively by a regular grid of volume samples",
					"A sequence of images used to simulate changes over time",
					"A mathematical equation that defines all points inside a solid",
				],
				c: 0,
			},
			{
				q: "Which statement best describes the structure of a polygonal mesh?",
				a: [
					"It consists of polygons arranged to represent a surface in 3D space",
					"It consists of independent points without any connections between them",
					"It consists of image pixels arranged in a two-dimensional grid",
					"It consists of simple solids combined using Boolean operations",
				],
				c: 0,
			},
			{
				q: "What is the primary purpose of a vertex table in a polygonal mesh?",
				a: [
					"To record the vertices that define the geometry of the mesh",
					"To record the lighting conditions used to render every polygon",
					"To store the animation timing for each face of the model",
					"To describe the hierarchy of objects within a scene graph",
				],
				c: 0,
			},
			{
				q: "What information does a face table typically contain in the mesh representation discussed in the slideshow?",
				a: [
					"References to the vertices that make up each face",
					"The colour and temperature of every point inside the solid",
					"The sequence of camera positions used to view the model",
					"The mathematical parameters used to define a continuous surface",
				],
				c: 0,
			},
			{
				q: "Why can multiple faces in a polygonal mesh reference the same vertex?",
				a: [
					"Adjacent faces can share vertices along their common boundaries",
					"Every face must have a completely separate copy of every vertex",
					"Shared vertices are required to store the colour of each image pixel",
					"Vertices can only be shared when the mesh represents a flat surface",
				],
				c: 0,
			},
			{
				q: "What is an important relationship between vertex tables and face tables?",
				a: [
					"Face entries refer to vertices recorded in the vertex table",
					"Vertex entries must contain the complete vertex list of every face",
					"Face entries store only the transformations applied to the whole model",
					"Vertex entries specify the order in which the model is rendered",
				],
				c: 0,
			},
			{
				q: "Why is sharing vertex references useful when representing a polygonal mesh?",
				a: [
					"It allows connected faces to use common geometric points rather than duplicating them",
					"It ensures that each polygon has a separate coordinate system",
					"It removes the need to describe which vertices belong to each face",
					"It converts a surface mesh into a collection of independent volume pixels",
				],
				c: 0,
			},
			{
				q: "Which statement best explains how a polygonal mesh represents a 3D object's surface?",
				a: [
					"Vertices define geometric points, and faces connect selected vertices to form polygons",
					"Pixels store depth values, and each pixel directly represents a complete polygon",
					"Equations classify all points as inside or outside without using vertices",
					"A hierarchy of Boolean operations combines simpler solid objects into a surface",
				],
				c: 0,
			},
			{
				q: "What is the role of MeshLab in the material covered by this slideshow?",
				a: [
					"It is used to display and examine examples of polygonal meshes",
					"It is used exclusively to create equations for implicit surfaces",
					"It automatically records real-world motion for character animation",
					"It is used to calculate the temperature stored in individual voxels",
				],
				c: 0,
			},
			{
				q: "What is the purpose of the standard OBJ file example in the slideshow?",
				a: [
					"To demonstrate a file-based representation of a 3D polygonal mesh",
					"To demonstrate how to record animation timing from motion capture",
					"To demonstrate how to store an image using colour quantization",
					"To demonstrate how to organize lighting sources in a rendering pipeline",
				],
				c: 0,
			},
			{
				q: "Why is it useful to represent polygon faces using vertex references instead of describing every face independently?",
				a: [
					"It provides a structured way to describe connected geometry and shared points",
					"It guarantees that the mesh can only contain triangular faces",
					"It prevents the mesh from being loaded into 3D visualization software",
					"It removes the distinction between vertices and faces in the model",
				],
				c: 0,
			},
			{
				q: "What kind of information would be needed to construct a vertex table for a triangular prism?",
				a: [
					"The coordinates of the prism's vertices",
					"The camera's complete animation sequence",
					"The temperature and density of every internal voxel",
					"The lighting and shading settings for each rendered pixel",
				],
				c: 0,
			},
			{
				q: "What kind of information would be needed to construct a face table for a triangular prism?",
				a: [
					"The vertex references that define each polygonal face",
					"The colour values of every pixel in the final image",
					"The parameters of every light source in the scene",
					"The sequence of transformations applied to the viewing camera",
				],
				c: 0,
			},
			{
				q: "Why does the slideshow use a triangular prism as a practice question for vertex and face tables?",
				a: [
					"It provides a geometric object whose vertices and faces can be represented in tables",
					"It demonstrates how a continuous surface is defined by an implicit equation",
					"It demonstrates how volume samples store properties throughout an object's interior",
					"It demonstrates how a hierarchy of animated joints records human movement",
				],
				c: 0,
			},
			{
				q: "A 3D polygonal mesh represents a two-dimensional surface embedded in three-dimensional space.",
				a: ["True", "False", "BLANK", "BLANK"],
				c: 0,
			},
			{
				q: "In a polygonal mesh, each face must use entirely separate vertices that cannot be shared with other faces.",
				a: ["True", "False", "BLANK", "BLANK"],
				c: 1,
			},
			{
				q: "A face table can describe a polygon by listing references to the vertices that form that face.",
				a: ["True", "False", "BLANK", "BLANK"],
				c: 0,
			},
			{
				q: "The slideshow introduces vertex and face tables as part of understanding polygonal mesh representations.",
				a: ["True", "False", "BLANK", "BLANK"],
				c: 0,
			},
			{
				q: "The standard OBJ file example in the slideshow uses an example file named example_cube.obj.",
				a: ["True", "False", "BLANK", "BLANK"],
				c: 0,
			},
			{
				q: "MeshLab is mentioned as a tool for displaying examples of polygonal meshes.",
				a: ["True", "False", "BLANK", "BLANK"],
				c: 0,
			},
			{
				q: "The slideshow states that polygonal meshes can only represent objects made entirely from triangular faces.",
				a: ["True", "False", "BLANK", "BLANK"],
				c: 1,
			},
			{
				q: "A vertex table and a face table serve identical purposes because both store only the coordinates of vertices.",
				a: ["True", "False", "BLANK", "BLANK"],
				c: 1,
			},
			{
				q: "The slideshow includes writing vertex and face tables for a triangular prism as a practice exercise.",
				a: ["True", "False", "BLANK", "BLANK"],
				c: 0,
			},
			{
				q: "A polygonal mesh represents a surface using polygons rather than representing it exclusively as a regular 3D array of voxels.",
				a: ["True", "False", "BLANK", "BLANK"],
				c: 0,
			},
			{
				q: "In the mesh representation described in the slideshow, faces refer to vertices that define their geometry.",
				a: ["True", "False", "BLANK", "BLANK"],
				c: 0,
			},
			{
				q: "The slideshow's outline includes more polygonal mesh examples, vertex and face tables, and the standard OBJ file format.",
				a: ["True", "False", "BLANK", "BLANK"],
				c: 0,
			},
			{
				q: "An OBJ file example is used to demonstrate a representation unrelated to polygonal meshes.",
				a: ["True", "False", "BLANK", "BLANK"],
				c: 1,
			},
			{
				q: "The slideshow introduces vertex and face tables as a way to describe the structure of a polygonal mesh.",
				a: ["True", "False", "BLANK", "BLANK"],
				c: 0,
			},
			{
				q: "A triangular prism practice exercise requires thinking about how the object's vertices and faces can be represented using tables.",
				a: ["True", "False", "BLANK", "BLANK"],
				c: 0,
			},
			{
				q: "What is the primary purpose of subdivision surfaces in computer graphics?",
				a: [
					"To create more complex and smoother surfaces by repeatedly refining a coarse mesh",
					"To represent an object's interior using a regular three-dimensional array of samples",
					"To calculate lighting by tracing rays through a rendered scene",
					"To record the positions of joints during real-world character movement",
				],
				c: 0,
			},
			{
				q: "Which industries commonly use subdivision surfaces according to the slideshow?",
				a: [
					"Film and game industries",
					"Database administration and network security industries",
					"Spreadsheet development and word processing industries",
					"Operating system development and computer manufacturing industries",
				],
				c: 0,
			},
			{
				q: "Which two steps are repeatedly applied in subdivision surface methods?",
				a: [
					"Topology refinement and geometry refinement",
					"Image sampling and image reconstruction",
					"Lighting calculation and texture mapping",
					"Object acquisition and motion capture",
				],
				c: 0,
			},
			{
				q: "What happens during topology refinement?",
				a: [
					"Faces are split to create a more refined mesh structure",
					"Existing vertex positions are averaged without changing the mesh structure",
					"Lighting values are calculated for every surface point",
					"The object is converted into a two-dimensional image",
				],
				c: 0,
			},
			{
				q: "What happens during geometry refinement?",
				a: [
					"Vertex positions are updated using weighted averaging rules",
					"Faces are divided into smaller faces without changing any vertex positions",
					"The mesh is converted into a hierarchy of Boolean operations",
					"The camera is moved to change the viewing transformation",
				],
				c: 0,
			},
			{
				q: "What is the limit surface in subdivision modeling?",
				a: [
					"The smooth surface approached by repeatedly applying subdivision refinements",
					"The original coarse mesh before any subdivision operation occurs",
					"The boundary of the screen area in which the model is displayed",
					"The set of edges that are permanently excluded from all geometric calculations",
				],
				c: 0,
			},
			{
				q: "Which of the following is a factor that distinguishes different subdivision schemes?",
				a: [
					"The type of input mesh they accept",
					"The programming language used to create the modeling application",
					"The number of lights required to display the final surface",
					"The file extension used to store the finished rendered image",
				],
				c: 0,
			},
			{
				q: "What is a consideration when choosing a topology refinement rule for a subdivision scheme?",
				a: [
					"Whether the rule is straightforward to implement and produces the desired mesh structure",
					"Whether the rule eliminates the need to store vertex positions",
					"Whether the rule converts every surface into a point cloud",
					"Whether the rule guarantees that all meshes contain the same number of faces",
				],
				c: 0,
			},
			{
				q: "What is an important goal of geometry refinement rules?",
				a: [
					"Providing smoothness guarantees for the resulting limit surface",
					"Ensuring that every face is represented by a separate coordinate system",
					"Preventing the mesh from being refined more than once",
					"Converting the mesh into an image without performing rendering",
				],
				c: 0,
			},
			{
				q: "Which type of mesh is used as the input for linear subdivision in the slideshow?",
				a: [
					"A quadrilateral mesh",
					"A triangular mesh only",
					"A point cloud with no faces",
					"A voxel grid containing volume samples",
				],
				c: 0,
			},
			{
				q: "What is the topology refinement rule for linear subdivision?",
				a: [
					"Split every quadrilateral into four smaller quadrilaterals at the midpoints",
					"Split every triangle into four triangles by inserting a new point at its centre",
					"Replace every vertex with a separate polygonal solid",
					"Rotate each quadrilateral around an axis to generate a surface of revolution",
				],
				c: 0,
			},
			{
				q: "Which statement about vertices in linear subdivision is consistent with the slideshow?",
				a: [
					"The refinement process distinguishes new vertices, new vertices on existing edges, and existing vertices",
					"Every vertex is removed and replaced by a point selected independently of its neighbours",
					"Only vertices located at the centre of each original face are retained",
					"All vertices must be positioned on the same plane after refinement",
				],
				c: 0,
			},
			{
				q: "How are vertex positions updated during linear subdivision?",
				a: [
					"Using weighted averages that depend on the type of vertex being updated",
					"By randomly selecting new coordinates within the object's bounding volume",
					"By copying the camera position to every vertex in the mesh",
					"By assigning every vertex the same coordinates as the original mesh centre",
				],
				c: 0,
			},
			{
				q: "Why is linear subdivision described as a useful example even though it is not common in practice?",
				a: [
					"It demonstrates the basic process of topology and geometry refinement",
					"It is the only subdivision scheme that can represent smooth surfaces",
					"It eliminates the need for geometry refinement in every modeling application",
					"It is required before any triangular mesh can be displayed in Blender",
				],
				c: 0,
			},
			{
				q: "Which type of mesh does Loop subdivision use as its input?",
				a: [
					"A triangular mesh",
					"A quadrilateral mesh only",
					"A regular two-dimensional image grid",
					"A point cloud with no connectivity information",
				],
				c: 0,
			},
			{
				q: "What is the topology refinement rule for Loop subdivision?",
				a: [
					"Split every triangle into four smaller triangles",
					"Split every quadrilateral into four smaller quadrilaterals",
					"Replace each triangle with a single voxel",
					"Combine adjacent triangles until the entire object becomes one polygon",
				],
				c: 0,
			},
			{
				q: "What do the terms odd and even vertices refer to in the context of Loop subdivision?",
				a: [
					"Different vertex categories that use different geometry refinement weights",
					"Two different file formats used to store triangular meshes",
					"The two types of lighting used to shade a subdivided surface",
					"Two alternative methods for representing an object's interior with voxels",
				],
				c: 0,
			},
			{
				q: "Why might a subdivision scheme need special rules for extraordinary vertices and boundaries?",
				a: [
					"These mesh locations require consideration beyond the ordinary vertex refinement rules",
					"These locations cannot be represented using vertices or faces",
					"These locations are always removed before the first subdivision iteration",
					"These locations can only appear in a mesh used for image processing",
				],
				c: 0,
			},
			{
				q: "What is the purpose of allowing non-stationary subdivision rules?",
				a: [
					"To change subdivision behaviour locally for additional effects or specific mesh requirements",
					"To force every mesh region to undergo exactly the same number of refinements",
					"To ensure that all vertices remain fixed throughout every refinement step",
					"To prevent a subdivision algorithm from using triangular faces",
				],
				c: 0,
			},
			{
				q: "What is adaptive subdivision intended to achieve?",
				a: [
					"A good approximation of a smooth limit surface while staying within a limited triangle budget",
					"The maximum possible number of triangles regardless of storage or processing costs",
					"A representation in which all triangles have identical sizes and positions",
					"A method that removes all curvature from a three-dimensional surface",
				],
				c: 0,
			},
			{
				q: "Which measures can help evaluate the quality of an adaptive subdivision approximation?",
				a: [
					"The projected screen area of final triangles and the local surface curvature",
					"The number of textures in the scene and the colour of the background",
					"The file size of the original mesh and the name of the modeling software",
					"The number of lights in the scene and the duration of the animation",
				],
				c: 0,
			},
			{
				q: "How does adaptive subdivision control the amount of refinement across a surface?",
				a: [
					"It stops subdivision at different levels according to a quality-based stopping criterion",
					"It subdivides every triangle until all regions contain the same number of vertices",
					"It removes the original mesh and replaces it with a single polygon",
					"It randomly selects regions to refine without considering approximation quality",
				],
				c: 0,
			},
			{
				q: "Why might vertices be projected onto the limit surface during adaptive subdivision?",
				a: [
					"To help refined geometry approximate the intended smooth limit surface",
					"To convert vertex coordinates into camera positions for rendering",
					"To assign a unique colour to every triangle in the original mesh",
					"To ensure that all vertices are moved to the centre of the object",
				],
				c: 0,
			},
			{
				q: "What is the purpose of balanced subdivision?",
				a: [
					"To ensure neighbouring subdivision levels differ by no more than one",
					"To ensure every face has exactly the same number of vertices",
					"To prevent any two triangles from sharing an edge",
					"To make every vertex have the same position after refinement",
				],
				c: 0,
			},
			{
				q: "Which is an advantage of subdivision surfaces identified in the slideshow?",
				a: [
					"They provide a relatively simple method for describing complex surfaces and are fairly easy to implement",
					"They guarantee that intersections between all meshes can be computed easily",
					"They eliminate the need to define an initial mesh",
					"They require less geometric information than every other representation in all situations",
				],
				c: 0,
			},
			{
				q: "Which difficulty associated with subdivision surfaces is identified in the slideshow?",
				a: [
					"Specifying the initial mesh may not be intuitive, and computing mesh intersections is difficult",
					"Subdivision surfaces cannot represent complex shapes or smooth boundaries",
					"Subdivision surfaces can only be used in applications designed for film production",
					"Subdivision surfaces cannot be implemented using computer algorithms",
				],
				c: 0,
			},
			{
				q: "Linear subdivision and Loop subdivision use identical input meshes and identical topology refinement rules.",
				a: ["True", "False", "BLANK", "BLANK"],
				c: 1,
			},
			{
				q: "Subdivision surfaces are generated by repeatedly refining a coarse mesh to produce a more complex and smoother surface.",
				a: ["True", "False", "BLANK", "BLANK"],
				c: 0,
			},
			{
				q: "Topology refinement changes the mesh structure, while geometry refinement updates vertex positions through weighted averaging.",
				a: ["True", "False", "BLANK", "BLANK"],
				c: 0,
			},
			{
				q: "Adaptive subdivision can use local surface curvature and projected screen area when deciding how to refine a mesh.",
				a: ["True", "False", "BLANK", "BLANK"],
				c: 0,
			},
			{
				q: "Which of the following best describes a translation in two-dimensional computer graphics?",
				a: [
					"Moving a point by adding horizontal and vertical displacement values to its coordinates",
					"Changing a point's size by multiplying its coordinates by scaling factors",
					"Changing the shape of an object by adding one coordinate to the other",
					"Rotating a point around the origin using sine and cosine values",
				],
				c: 0,
			},
			{
				q: "What is the main purpose of a scaling transformation?",
				a: [
					"To change an object's size by multiplying its coordinates by scaling factors",
					"To move an object to a new position without changing its size",
					"To reflect an object across an axis while preserving its dimensions",
					"To change an object's position by adding translation values to its coordinates",
				],
				c: 0,
			},
			{
				q: "How does a shear transformation modify a two-dimensional object?",
				a: [
					"It shifts coordinates in one direction according to the coordinate in another direction",
					"It moves every point by the same horizontal and vertical displacement",
					"It multiplies all coordinates by the same factor to change the object's size",
					"It rotates every point around the origin while preserving its orientation",
				],
				c: 0,
			},
			{
				q: "Which mathematical functions are used in the two-dimensional rotation equations presented in the slideshow?",
				a: [
					"Sine and cosine of the rotation angle",
					"Exponential and logarithmic functions of the coordinates",
					"Square roots and absolute values of the coordinates",
					"Only addition and multiplication of translation values",
				],
				c: 0,
			},
			{
				q: "What is the main advantage of representing transformations using matrices?",
				a: [
					"They provide a convenient and efficient way to represent and combine transformations",
					"They eliminate the need to represent object coordinates mathematically",
					"They ensure that every transformation preserves the original object's size",
					"They allow translation to be represented by any two-by-two matrix",
				],
				c: 0,
			},
			{
				q: "What does multiplying a transformation matrix by a column vector accomplish?",
				a: [
					"It applies the represented transformation to the point",
					"It converts the point into a polygonal face table",
					"It automatically generates a three-dimensional mesh from an image",
					"It determines the lighting and shading values of the point",
				],
				c: 0,
			},
			{
				q: "Which group contains only linear two-dimensional transformations identified in the slideshow?",
				a: [
					"Scaling, rotation, shear, and reflection",
					"Translation, scaling, rotation, and perspective projection",
					"Translation, reflection, texture mapping, and lighting",
					"Translation, shearing, rendering, and image reconstruction",
				],
				c: 0,
			},
			{
				q: "Why can a general two-dimensional translation not be represented using only a two-by-two matrix acting on ordinary point coordinates?",
				a: [
					"A two-by-two matrix represents linear transformations, and translation does not generally map the origin to itself",
					"A two-by-two matrix can represent scaling but cannot represent rotation or reflection",
					"A two-by-two matrix requires every point to have three-dimensional coordinates",
					"A two-by-two matrix can only transform points whose coordinates are both positive",
				],
				c: 0,
			},
			{
				q: "Which property is satisfied by linear transformations according to the slideshow?",
				a: [
					"The origin maps to the origin, and parallel lines remain parallel",
					"The origin can move to any location, and parallel lines may intersect",
					"Every line becomes curved, and coordinate ratios are not preserved",
					"Every point moves by the same displacement regardless of the transformation",
				],
				c: 0,
			},
			{
				q: "What is the purpose of homogeneous coordinates in two-dimensional transformations?",
				a: [
					"They add a third coordinate so transformations such as translation can be represented using three-by-three matrices",
					"They add a third spatial dimension so every two-dimensional point becomes a three-dimensional object",
					"They eliminate the need for matrices when applying rotation and scaling",
					"They represent each point using its colour, depth, and lighting intensity",
				],
				c: 0,
			},
			{
				q: "In homogeneous coordinates, how is a point represented by (x, y, w) interpreted when w is nonzero?",
				a: [
					"Its ordinary coordinates are (x/w, y/w)",
					"Its ordinary coordinates are (x multiplied by w, y multiplied by w)",
					"Its ordinary coordinates are (x+w, y+w)",
					"Its ordinary coordinates are (w/x, w/y)",
				],
				c: 0,
			},
			{
				q: "What does a homogeneous coordinate representation of (x, y, 0) indicate in the slideshow?",
				a: [
					"A point at infinity",
					"The origin of the coordinate system",
					"A point whose ordinary coordinates are (x, y)",
					"A point that must be translated to become a valid finite point",
				],
				c: 0,
			},
			{
				q: "Which homogeneous coordinate vector is explicitly identified as not allowed in the slideshow?",
				a: ["(0, 0, 0)", "(1, 0, 1)", "(0, 1, 1)", "(2, 3, 1)"],
				c: 0,
			},
			{
				q: "How are affine transformations defined in the slideshow?",
				a: [
					"As combinations of linear transformations and translations",
					"As combinations of image filters and texture mapping",
					"As transformations that only change an object's size",
					"As transformations that always preserve the origin's position",
				],
				c: 0,
			},
			{
				q: "Which property distinguishes affine transformations from linear transformations?",
				a: [
					"An affine transformation does not necessarily map the origin to the origin",
					"An affine transformation cannot map lines to lines",
					"An affine transformation always changes parallel lines into intersecting lines",
					"An affine transformation cannot be composed with another transformation",
				],
				c: 0,
			},
			{
				q: "What does it mean that affine transformations are closed under composition?",
				a: [
					"Combining affine transformations produces another affine transformation",
					"Combining affine transformations always cancels their effects",
					"Affine transformations can only be combined if they use identical matrices",
					"Affine transformations cannot be combined with translations",
				],
				c: 0,
			},
			{
				q: "Why is matrix multiplication useful when combining several transformations?",
				a: [
					"It allows a sequence of transformations to be represented by a composite matrix",
					"It ensures that transformations can be applied in any order with identical results",
					"It eliminates the need to know which transformation should occur first",
					"It converts every nonlinear transformation into a translation",
				],
				c: 0,
			},
			{
				q: "What does it mean that matrix multiplication is associative?",
				a: [
					"The grouping of matrices in a product can change without changing the product's result",
					"The order of matrices can always be reversed without changing the result",
					"Multiplying any two transformation matrices always produces the identity matrix",
					"Every matrix multiplication produces the same result regardless of its operands",
				],
				c: 0,
			},
			{
				q: "Why does the order of transformations matter when combining transformation matrices?",
				a: [
					"Matrix multiplication is not commutative, so reversing the order can change the result",
					"Matrix multiplication is not associative, so changing grouping always changes the result",
					"Transformation matrices can only be multiplied when their entries are identical",
					"The order matters only when all transformations are translations",
				],
				c: 0,
			},
			{
				q: "How can a rotation around an arbitrary point (a, b) be performed using the method in the slideshow?",
				a: [
					"Translate the point to the origin, rotate around the origin, and translate back",
					"Rotate around the origin, scale the object, and remove the original vertices",
					"Translate the point away from the origin, reflect it, and discard the translation",
					"Scale around the origin, rotate around the new position, and convert to homogeneous coordinates",
				],
				c: 0,
			},
			{
				q: "Which matrix composition represents scaling around an arbitrary point (a, b) according to the slideshow?",
				a: [
					"M = T(a,b) * S(sx,sy) * T(-a,-b)",
					"M = S(sx,sy) * T(a,b) * T(-a,-b)",
					"M = T(-a,-b) * S(sx,sy) * T(a,b)",
					"M = T(a,b) * T(-a,-b) * S(sx,sy)",
				],
				c: 0,
			},
			{
				q: "What is the key difference between the homogeneous coordinate systems used for two-dimensional and three-dimensional transformations?",
				a: [
					"Two-dimensional points use three homogeneous coordinates, while three-dimensional points use four",
					"Two-dimensional points use four homogeneous coordinates, while three-dimensional points use three",
					"Both systems use exactly two coordinates because the extra coordinates are only used for rotation",
					"Three-dimensional transformations do not use homogeneous coordinates or matrices",
				],
				c: 0,
			},
			{
				q: "Which matrix size is generally used to represent three-dimensional modeling transformations in the slideshow?",
				a: [
					"A four-by-four matrix",
					"A two-by-two matrix",
					"A three-by-three matrix only",
					"A one-by-four matrix",
				],
				c: 0,
			},
			{
				q: "Which axes are specifically identified for basic three-dimensional rotation transformations?",
				a: [
					"The X, Y, and Z axes",
					"Only the X and Y axes",
					"Only the vertical and horizontal screen axes",
					"The camera, lighting, and viewing axes",
				],
				c: 0,
			},
			{
				q: "The slideshow states that linear transformations include scaling, rotation, shear, and reflection, but not translation.",
				a: ["True", "False", "BLANK", "BLANK"],
				c: 0,
			},
			{
				q: "A two-by-two matrix is sufficient to represent every two-dimensional transformation, including general translation, using ordinary point coordinates.",
				a: ["True", "False", "BLANK", "BLANK"],
				c: 1,
			},
			{
				q: "Affine transformations preserve lines and parallelism, but they do not necessarily map the origin to the origin.",
				a: ["True", "False", "BLANK", "BLANK"],
				c: 0,
			},
			{
				q: "Matrix multiplication is commutative, meaning that reversing the order of two transformation matrices always produces the same result.",
				a: ["True", "False", "BLANK", "BLANK"],
				c: 1,
			},
			{
				q: "Three-dimensional modeling transformations can be represented using four-by-four matrices and combined through matrix multiplication, with the order of transformations mattering.",
				a: ["True", "False", "BLANK", "BLANK"],
				c: 0,
			},
			{
				q: "What objects are included in Blender's default scene?",
				a: [
					"A cube, a camera, and a light",
					"A sphere, a camera, and a plane",
					"A cylinder, a light, and a mesh grid",
					"A cube, a camera, and a rendering engine",
				],
				c: 0,
			},
			{
				q: "Which mouse action is used to orient the 3D view in Blender according to the slideshow?",
				a: [
					"Hold the middle mouse button and move the mouse",
					"Hold Shift and the left mouse button",
					"Scroll the mouse wheel while holding Alt",
					"Hold Ctrl and the right mouse button",
				],
				c: 0,
			},
			{
				q: "How can you pan the 3D view in Blender using the mouse?",
				a: [
					"Hold Shift and the middle mouse button",
					"Hold Ctrl and the left mouse button",
					"Scroll the mouse wheel without moving the mouse",
					"Hold Alt and the right mouse button",
				],
				c: 0,
			},
			{
				q: "Which action is used to zoom the 3D view in Blender?",
				a: [
					"Scroll with the middle mouse button or hold Ctrl with the middle mouse button",
					"Hold Shift and the middle mouse button while moving horizontally",
					"Click the left mouse button repeatedly over the object",
					"Hold Alt and the left mouse button while rotating the view",
				],
				c: 0,
			},
			{
				q: "What is the main purpose of Object Mode in Blender as demonstrated in the slideshow?",
				a: [
					"Select, move, rotate, and scale entire objects",
					"Edit only individual vertices and edges of a mesh",
					"Create materials and assign lighting properties to faces",
					"Automatically generate a smooth subdivision surface",
				],
				c: 0,
			},
			{
				q: "What is the main purpose of Edit Mode in Blender?",
				a: [
					"Modify mesh components such as vertices, edges, and faces",
					"Change only the position of the camera and lights",
					"Adjust the zoom and orientation of the 3D view",
					"Add objects without changing existing mesh geometry",
				],
				c: 0,
			},
			{
				q: "Which mesh components can be edited in Edit Mode according to the slideshow?",
				a: [
					"Vertices, edges, and faces",
					"Only vertices and cameras",
					"Only faces and lights",
					"Objects, cameras, and materials only",
				],
				c: 0,
			},
			{
				q: "What happens when the Subdivide operation is applied to selected mesh geometry?",
				a: [
					"It adds additional geometry by splitting the selected mesh elements",
					"It removes the selected vertices and merges the surrounding faces",
					"It converts the entire mesh into a camera object",
					"It automatically translates the selected geometry to the origin",
				],
				c: 0,
			},
			{
				q: "In the demonstrated subdivision example, what action follows selecting the top four vertices of the cube?",
				a: [
					"Right-click and choose Subdivide",
					"Open Object Mode and select Scale",
					"Add a cylinder through the Mesh menu",
					"Apply a Subdivision Surface modifier to the entire scene",
				],
				c: 0,
			},
			{
				q: "What is the purpose of the Move or Translate operation in Blender?",
				a: [
					"Change the position of a selected object or mesh component",
					"Change the viewing direction without changing object coordinates",
					"Create new vertices along every selected edge",
					"Smooth a mesh by adding a subdivision modifier",
				],
				c: 0,
			},
			{
				q: "Which operation changes an object's orientation?",
				a: ["Rotate", "Inset Faces", "Loop Cut", "Subdivide"],
				c: 0,
			},
			{
				q: "Which operation changes an object's size?",
				a: ["Scale", "Translate", "Knife", "Inset Faces"],
				c: 0,
			},
			{
				q: "What does the Inset Faces tool do in the demonstrated modeling workflow?",
				a: [
					"Creates a face inside an existing face",
					"Deletes half of the selected mesh faces",
					"Adds a camera at the center of the selected face",
					"Smooths all edges and vertices of the mesh",
				],
				c: 0,
			},
			{
				q: "What is the purpose of the Extrude Region operation?",
				a: [
					"Extends a selected face or region to create additional geometry",
					"Moves the 3D view without changing the mesh",
					"Removes vertices from the selected region",
					"Converts a polygon mesh into an image reference",
				],
				c: 0,
			},
			{
				q: "Which pair of tools is demonstrated for adding structure around a shape in Edit Mode?",
				a: [
					"Loop Cut and Extrude",
					"Zoom and Pan",
					"Rotate and Toggle X-Ray",
					"Camera and Light",
				],
				c: 0,
			},
			{
				q: "What is the purpose of the Loop Cut tool in the slideshow's modeling examples?",
				a: [
					"Add cuts that introduce additional mesh geometry around a shape",
					"Change the camera's viewing angle without altering the mesh",
					"Apply a material to every face in a selected region",
					"Automatically create a smooth surface without adding edges",
				],
				c: 0,
			},
			{
				q: "What is the Knife Tool used for in the demonstrated workflow?",
				a: [
					"Creating cuts in a mesh by selecting points and confirming the cut",
					"Scaling an entire object around its center",
					"Adding a light source inside a mesh",
					"Automatically converting triangles into quadrilaterals",
				],
				c: 0,
			},
			{
				q: "After making a cut with the Knife Tool in the demonstrated example, what additional operation is performed?",
				a: [
					"Select and delete half of the faces",
					"Apply a Subdivision Surface modifier to the camera",
					"Move the light to the origin",
					"Convert the mesh into a reference image",
				],
				c: 0,
			},
			{
				q: "How does the slideshow demonstrate creating a cylinder in Blender?",
				a: [
					"Use Object Mode and choose Add, then Mesh, then Cylinder",
					"Use Edit Mode and choose Add, then Camera, then Cylinder",
					"Use the Knife Tool to convert a cube into a cylinder",
					"Use Inset Faces to create a cylinder automatically",
				],
				c: 0,
			},
			{
				q: "What modeling approach is suggested for creating repeated patterns on a mesh?",
				a: [
					"Use Loop Cut several times, select faces, and extrude them",
					"Repeatedly scale the camera and rotate the light",
					"Delete all faces and use only the original vertices",
					"Apply the Subdivision Surface modifier without adding any cuts",
				],
				c: 0,
			},
			{
				q: "What is the purpose of the Subdivision Surface modifier demonstrated with an IcoSphere?",
				a: [
					"Make the mesh appear smoother by increasing subdivision levels",
					"Create an image reference from the existing mesh",
					"Remove all faces and retain only the original vertices",
					"Move the object along the X, Y, and Z axes",
				],
				c: 0,
			},
			{
				q: "In the IcoSphere example, what effect does increasing the subdivision level have?",
				a: [
					"The object becomes progressively smoother",
					"The object automatically changes into a cylinder",
					"The object loses its camera and lighting settings",
					"The object becomes less detailed as the level increases",
				],
				c: 0,
			},
			{
				q: "Why does the slideshow caution that subdivision may not work well when modeling a chair with a more regular shape?",
				a: [
					"The Subdivision Surface modifier does not always produce the desired shape for every model",
					"Subdivision can only be applied to objects containing no faces",
					"The modifier works only on image references, not on meshes",
					"Subdivision automatically deletes every extruded region",
				],
				c: 0,
			},
			{
				q: "Which modeling method is demonstrated for creating a chair seat, legs, and back?",
				a: [
					"Start with a cube and use Loop Cut and Extrude",
					"Start with a camera and use Inset Faces and Pan",
					"Start with a light and use the Knife Tool to create a reference image",
					"Start with an IcoSphere and use only the Subdivision Surface modifier",
				],
				c: 0,
			},
			{
				q: "Which sequence is demonstrated as one way to model a chess piece from a cylinder?",
				a: [
					"Select the top face, then extrude and scale it",
					"Select the camera, then subdivide and translate it",
					"Select the bottom face, then delete every vertex",
					"Select the light, then use Loop Cut and Toggle X-Ray",
				],
				c: 0,
			},
			{
				q: "What is one use of an image reference when modeling in Blender?",
				a: [
					"Providing visual guidance for constructing a 3D model, such as a cat",
					"Automatically converting any image into a fully modeled 3D object",
					"Replacing all vertices and faces with a camera",
					"Removing the need to manipulate mesh geometry",
				],
				c: 0,
			},
			{
				q: "Which approach does the slideshow recommend when beginning to create a 3D model?",
				a: [
					"Start with a primitive mesh and build upon it",
					"Begin by deleting every object and creating all geometry without primitives",
					"Create a reference image and avoid using mesh components",
					"Apply subdivision repeatedly before adding any geometry",
				],
				c: 0,
			},
			{
				q: "The slideshow recommends using Loop Cut or the Knife Tool to add vertices, edges, and faces when building a mesh.",
				a: ["True", "False", "BLANK", "BLANK"],
				c: 0,
			},
			{
				q: "The Subdivision Surface modifier is guaranteed to work well for every type of 3D model, including regular shapes such as a chair.",
				a: ["True", "False", "BLANK", "BLANK"],
				c: 1,
			},
			{
				q: "The slideshow recommends repeatedly moving vertices and extruding faces to extend smaller parts of a larger shape.",
				a: ["True", "False", "BLANK", "BLANK"],
				c: 0,
			},
			{
				q: "What is the purpose of UV mapping in 3D modeling?",
				a: [
					"Mapping parts of a 2D image onto the surface of a 3D model",
					"Converting a 3D model into a lighting parameter file",
					"Changing the position of a model along the X, Y, and Z axes",
					"Increasing the number of vertices in a mesh automatically",
				],
				c: 0,
			},
			{
				q: "Which Blender feature is used to assign a texture image to a 3D object's material?",
				a: [
					"Image Texture",
					"Subdivision Surface",
					"Loop Cut",
					"Extrude Region",
				],
				c: 0,
			},
			{
				q: "Where does the slideshow instruct users to go to add a new material to an object?",
				a: [
					"Material Properties in the right panel",
					"UV Editor in the left panel",
					"Object Mode in the top toolbar",
					"Image menu in the UV Editor",
				],
				c: 0,
			},
			{
				q: "After creating a new material, which sequence is described for selecting an image texture?",
				a: [
					"Surface, Background, Color dot, Image Texture, then Open",
					"Surface, Subdivision, Extrude, then Open",
					"UV Editor, Mark Seam, Translate, then Save",
					"Object Mode, Mesh, Cylinder, then Image Texture",
				],
				c: 0,
			},
			{
				q: "After selecting an image texture for a material, what additional step may be needed to see it on the object?",
				a: [
					"Adjust the settings near the top right to display the texture",
					"Delete the material and recreate the object's mesh",
					"Export the object as an OBJ file before viewing it",
					"Apply the Knife Tool to every face of the object",
				],
				c: 0,
			},
			{
				q: "Which Blender workspace does the slideshow recommend selecting to work with UV layouts?",
				a: ["UV Editing", "Animation", "Compositing", "Scripting"],
				c: 0,
			},
			{
				q: "In the UV Unwrap example, what transformation is applied after selecting one vertex in the left panel?",
				a: ["Translate", "Rotate", "Scale", "Extrude"],
				c: 0,
			},
			{
				q: "In the next UV Unwrap example, what transformation is applied after selecting four vertices in the left panel?",
				a: ["Rotate", "Translate", "Subdivide", "Inset Faces"],
				c: 0,
			},
			{
				q: "What is a UV seam used for in the demonstrated UV mapping workflow?",
				a: [
					"Marking edges where the sphere's surface can be separated for mapping",
					"Identifying the edges that should be deleted from the mesh",
					"Specifying the direction of the sphere's rotation",
					"Defining where the object's material must be removed",
				],
				c: 0,
			},
			{
				q: "How does the slideshow demonstrate selecting edges around the UV sphere to mark a seam?",
				a: [
					"Hold Shift and left-click edges around the sphere's equator",
					"Hold Ctrl and right-click vertices around the sphere's poles",
					"Hold Alt and scroll over the sphere's surface",
					"Hold Shift and middle-click faces around the sphere's center",
				],
				c: 0,
			},
			{
				q: "After selecting the desired edges around the sphere, which command marks the UV seam?",
				a: [
					"Mark Seam from the UV menu",
					"Extrude Region from the Mesh menu",
					"Add Material from the Image menu",
					"Subdivision Surface from the Object menu",
				],
				c: 0,
			},
			{
				q: "Where does the slideshow instruct users to open the 2D Earth image for UV mapping?",
				a: [
					"In the UV Editor, through Image > Open",
					"In Material Properties, through Subdivision > Open",
					"In Object Mode, through Mesh > Open",
					"In the 3D viewport, through Camera > Open",
				],
				c: 0,
			},
			{
				q: "In the Earth texture example, what is the relationship between the 2D image and the 3D sphere?",
				a: [
					"Parts of the 2D Earth image are mapped onto corresponding faces of the sphere",
					"The 2D image replaces the sphere's geometry entirely",
					"The 2D image is used only to determine the sphere's rotation",
					"Each pixel in the image becomes a separate camera object",
				],
				c: 0,
			},
			{
				q: "Which object does the slideshow instruct users to add for the Earth UV mapping example?",
				a: ["A UV Sphere", "A Cylinder", "A Cube", "An IcoSphere"],
				c: 0,
			},
			{
				q: "In the Earth texture example, what must be added to the sphere in addition to loading the image in the UV Editor?",
				a: [
					"A material that uses the Earth image as its texture",
					"A camera with the image assigned as its geometry",
					"A subdivision modifier that contains the image file",
					"A light source named after the image file",
				],
				c: 0,
			},
			{
				q: "What file extension is used for the mesh when exporting from Blender in the demonstrated workflow?",
				a: [".obj", ".mtl", ".jpg", ".uv"],
				c: 0,
			},
			{
				q: "What additional file does Blender create alongside the OBJ file in the demonstrated export process?",
				a: [
					"An MTL file containing material or lighting parameters",
					"A JPG file containing the complete 3D mesh",
					"A UV file containing only the camera settings",
					"A PNG file containing all the object's vertices",
				],
				c: 0,
			},
			{
				q: "What is the role of the MTL file in the export workflow described in the slideshow?",
				a: [
					"It stores material-related information, including lighting parameters",
					"It stores the complete geometry of the mesh instead of the OBJ file",
					"It contains the original 2D texture image itself",
					"It records the steps used to translate vertices in Blender",
				],
				c: 0,
			},
			{
				q: "Which application is used in the slideshow to open the exported mesh with its texture?",
				a: ["MeshLab", "Photoshop", "Unity", "Visual Studio"],
				c: 0,
			},
			{
				q: "How does the slideshow instruct users to open the exported OBJ file in MeshLab?",
				a: [
					"Drag and drop the OBJ file directly into MeshLab",
					"Open the MTL file in Blender and export it as a JPG",
					"Copy the mesh vertices into the UV Editor manually",
					"Import the texture image first and convert it into an OBJ file",
				],
				c: 0,
			},
			{
				q: "Which line may need to be added to the MTL file to specify the Earth texture image?",
				a: [
					"map_Kd earth_2Dmap.jpg",
					"texture_uv earth_2Dmap.obj",
					"image_map earth_2Dmap.mtl",
					"surface_Kd earth_2Dmap.png",
				],
				c: 0,
			},
			{
				q: "What is the purpose of the line `map_Kd earth_2Dmap.jpg` in the demonstrated workflow?",
				a: [
					"It identifies the image file used as the diffuse texture map",
					"It defines the number of vertices in the exported mesh",
					"It specifies the position of the camera relative to the sphere",
					"It instructs Blender to subdivide the sphere into additional faces",
				],
				c: 0,
			},
			{
				q: "Which of the following best describes the workflow for applying an image texture to a Blender model?",
				a: [
					"Create a material, select an Image Texture, open the image, and adjust the display settings",
					"Export the model first, delete its material, and create a UV seam in MeshLab",
					"Create a camera, add a light, and use the Knife Tool to load the image",
					"Subdivide every face, translate the vertices, and save the scene as a JPG",
				],
				c: 0,
			},
			{
				q: "The slideshow demonstrates that UV mapping can be used to apply a 2D Earth map to a 3D sphere.",
				a: ["True", "False", "BLANK", "BLANK"],
				c: 0,
			},
			{
				q: "In the UV Unwrap examples, selected vertices in the left panel can be translated or rotated.",
				a: ["True", "False", "BLANK", "BLANK"],
				c: 0,
			},
			{
				q: "The slideshow states that Blender exports an OBJ file without creating any accompanying MTL file.",
				a: ["True", "False", "BLANK", "BLANK"],
				c: 1,
			},
			{
				q: "The slideshow recommends marking a seam around selected edges of the UV sphere before continuing with the UV mapping workflow.",
				a: ["True", "False", "BLANK", "BLANK"],
				c: 0,
			},
			{
				q: "The slideshow demonstrates opening an exported OBJ file in MeshLab by dragging and dropping it into the application.",
				a: ["True", "False", "BLANK", "BLANK"],
				c: 0,
			},
			{
				q: "What does it mean for a line, curve, or surface to be represented parametrically?",
				a: [
					"Its points are defined by functions of one or more parameters",
					"Its geometry is stored only as a collection of disconnected triangles",
					"Its shape is determined exclusively by lighting and material properties",
					"Its coordinates must remain constant throughout the model",
				],
				c: 0,
			},
			{
				q: "As parameter u varies from 0 to 1, what does a 2D parametric curve produce?",
				a: [
					"Points with coordinates defined by fx(u) and fy(u)",
					"Points with three coordinates defined by fx(u), fy(u), and fz(u)",
					"A surface defined by independent parameters u and v",
					"A fixed point that does not depend on the parameter",
				],
				c: 0,
			},
			{
				q: "Which coordinate functions are used to describe points on a 3D parametric line or curve in the slideshow?",
				a: [
					"fx(u), fy(u), and fz(u)",
					"fx(u,v) and fy(u,v) only",
					"fx(u), fy(v), and fz(w)",
					"fx(v), fy(v), and fz(v) only",
				],
				c: 0,
			},
			{
				q: "How many independent parameters are used in the slideshow's general representation of a parametric 3D surface?",
				a: [
					"Two parameters, u and v",
					"One parameter, u",
					"Three parameters, u, v, and w",
					"Four parameters, x, y, z, and w",
				],
				c: 0,
			},
			{
				q: "What determines the boundary of a parametric line in the slideshow's formulation?",
				a: [
					"Functions that define its x and y coordinates using a parameter",
					"A collection of material properties and lighting values",
					"A matrix that must contain only translation values",
					"A set of faces that must form a closed polygon mesh",
				],
				c: 0,
			},
			{
				q: "Which shape is used as an example of a parametric curve?",
				a: ["An ellipse", "A cube", "A polygon mesh", "A subdivision sphere"],
				c: 0,
			},
			{
				q: "How can arbitrary parametric curves be defined using the approach introduced in the slideshow?",
				a: [
					"Use blending functions to combine control points",
					"Use only a single fixed coordinate without control points",
					"Apply lighting parameters to a polygon mesh",
					"Represent the curve exclusively as a rectangular surface",
				],
				c: 0,
			},
			{
				q: "What is the role of control points in the blending-function approach to parametric curves?",
				a: [
					"They provide points that the blending functions use to define the curve",
					"They determine the lighting settings of the curve's material",
					"They specify the number of cameras needed to render the curve",
					"They replace the parameter with a fixed coordinate value",
				],
				c: 0,
			},
			{
				q: "What does the term 'piecewise parametric curve' mean in the slideshow?",
				a: [
					"A curve divided into segments, each defined by a subset of control points",
					"A single curve that must use every control point at the same time",
					"A curve whose coordinates are defined only by surface parameters",
					"A curve represented exclusively by one straight line segment",
				],
				c: 0,
			},
			{
				q: "Which two types of cubic parametric curves are specifically listed in the slideshow?",
				a: [
					"Cubic B-spline and cubic Bézier",
					"Cubic ellipse and cubic polygon",
					"Cubic translation and cubic rotation",
					"Cubic mesh and cubic voxel",
				],
				c: 0,
			},
			{
				q: "How many control points are specified for the cubic Bézier curve example?",
				a: [
					"Four control points",
					"Two control points",
					"Three control points",
					"Eight control points",
				],
				c: 0,
			},
			{
				q: "As parameter t goes from 0 to 1 in the cubic Bézier example, what happens?",
				a: [
					"Points on the curve are traced out",
					"The control points are automatically deleted",
					"The curve is converted into a 3D surface",
					"The parameter becomes a lighting coefficient",
				],
				c: 0,
			},
			{
				q: "Which two methods for generating cubic Bézier curves are described in the slideshow?",
				a: [
					"Using a formula and drawing the curve geometrically",
					"Using a camera and applying a texture",
					"Using polygon subdivision and deleting faces",
					"Using translation matrices and rotating the coordinate system",
				],
				c: 0,
			},
			{
				q: "What can be done with multiple Bézier curves to create a longer curve?",
				a: [
					"Connect the curves together",
					"Convert all control points into surface normals",
					"Remove the parameter from each curve",
					"Replace the curves with a single quadrilateral face",
				],
				c: 0,
			},
			{
				q: "What is the purpose of blending functions in a cubic curve representation?",
				a: [
					"To determine how control points contribute to points on the curve",
					"To calculate the lighting parameters stored in a material file",
					"To determine which camera observes the curve",
					"To specify how a polygon mesh is exported to another application",
				],
				c: 0,
			},
			{
				q: "What does a parametric surface use to define its 3D coordinates?",
				a: [
					"Functions of two parameters, u and v",
					"A single parameter that defines only x and y",
					"Four independent parameters that each represent a coordinate axis",
					"A fixed list of lighting parameters without coordinate functions",
				],
				c: 0,
			},
			{
				q: "Which set of functions matches the slideshow's representation of a parametric surface?",
				a: [
					"x=fx(u,v), y=fy(u,v), z=fz(u,v)",
					"x=fx(u), y=fy(u), z=fz(u) only",
					"x=fx(v), y=fy(w), z=fz(t)",
					"x=fx(u,v), y=fy(u), z=fz(v,w)",
				],
				c: 0,
			},
			{
				q: "Which examples are used to illustrate parametric surfaces in the slideshow?",
				a: [
					"A quadrilateral and an ellipsoid",
					"A cube and a camera",
					"A cylinder and a polygonal line",
					"A Bézier curve and a B-spline curve",
				],
				c: 0,
			},
			{
				q: "What is a piecewise parametric surface divided into?",
				a: [
					"Parametric patches",
					"Independent lighting systems",
					"Camera coordinate frames",
					"Unrelated control-point matrices",
				],
				c: 0,
			},
			{
				q: "How are parametric patches defined according to the slideshow?",
				a: [
					"By blending control points to determine points on the patch",
					"By storing only a list of disconnected vertices",
					"By assigning a separate camera to every surface point",
					"By replacing all surface coordinates with material colours",
				],
				c: 0,
			},
			{
				q: "What does Q(u,v) represent in the discussion of parametric patches?",
				a: [
					"A point on the patch defined using the parameters u and v",
					"The number of control points in a cubic curve",
					"A matrix that stores only surface lighting parameters",
					"The fixed origin of every patch regardless of its shape",
				],
				c: 0,
			},
			{
				q: "In the parametric patch formulation, what does matrix M describe?",
				a: [
					"The blending functions for a parametric cubic curve, such as Bézier or B-spline",
					"The camera projection used to render the surface",
					"The material properties used to colour the surface",
					"The number of vertices that must be deleted from the control mesh",
				],
				c: 0,
			},
			{
				q: "Which two types of patches are specifically illustrated in the slideshow?",
				a: [
					"B-spline patches and Bézier patches",
					"Voxel patches and camera patches",
					"Translation patches and rotation patches",
					"Polygon patches and lighting patches",
				],
				c: 0,
			},
			{
				q: "Which is listed as an advantage of parametric surfaces?",
				a: [
					"Points on the surface are easy to enumerate",
					"Continuity constraints are always trivial to maintain",
					"Surface intersections are always easy to find",
					"The control mesh can use any arrangement without restrictions",
				],
				c: 0,
			},
			{
				q: "Which limitation of parametric surfaces is identified in the slideshow?",
				a: [
					"The control mesh must consist of quadrilaterals",
					"The surface cannot describe complex shapes",
					"Points on the surface cannot be calculated",
					"Parametric surfaces cannot be used for 3D modeling",
				],
				c: 0,
			},
			{
				q: "Which difficulty is listed among the disadvantages of parametric surfaces?",
				a: [
					"Maintaining continuity constraints can be difficult",
					"Generating points on the surface is impossible",
					"The method cannot use blending functions",
					"Parametric surfaces cannot be divided into patches",
				],
				c: 0,
			},
			{
				q: "Which application of parametric surfaces is described in the slideshow?",
				a: [
					"Designing smooth 3D shapes such as cars and ships",
					"Representing only the movement of a camera",
					"Storing material and lighting parameters for exported meshes",
					"Creating polygonal edges without defining surface geometry",
				],
				c: 0,
			},
			{
				q: "How are parametric curves used in keyframe animation according to the slideshow?",
				a: [
					"An artist specifies control points and smooth curves are generated along them",
					"An artist specifies lighting values and the software generates polygon faces",
					"The animator manually enters every point without using a curve",
					"The curves automatically replace all keyframes with a single fixed point",
				],
				c: 0,
			},
			{
				q: "A parametric 3D surface uses two parameters, u and v, to define its points in three-dimensional space.",
				a: ["True", "False", "BLANK", "BLANK"],
				c: 0,
			},
			{
				q: "A cubic Bézier curve in the slideshow's example is defined using four control points, and its points are traced as t ranges from 0 to 1.",
				a: ["True", "False", "BLANK", "BLANK"],
				c: 0,
			},
			{
				q: "The slideshow states that parametric surfaces have no difficulty maintaining continuity constraints or finding intersections.",
				a: ["True", "False", "BLANK", "BLANK"],
				c: 1,
			},
			{
				q: "What does OpenGL stand for?",
				a: [
					"Open Graphics Library",
					"Open Geometry Language",
					"Object Graphics Layer",
					"Optimized Graphics Library",
				],
				c: 0,
			},
			{
				q: "What is OpenGL primarily used for?",
				a: [
					"Creating 2D and 3D graphics, including rendering, modeling, imaging, and animation",
					"Designing databases and managing files for graphics applications",
					"Automatically converting photographs into complete 3D models",
					"Creating user interfaces without handling graphical objects",
				],
				c: 0,
			},
			{
				q: "How does OpenGL compare to graphics software such as Blender?",
				a: [
					"OpenGL provides a more general, low-level programming approach",
					"OpenGL is a high-level modeling interface that requires no programming",
					"OpenGL only supports editing textures on existing models",
					"OpenGL is a file format used exclusively to store Blender scenes",
				],
				c: 0,
			},
			{
				q: "What does OpenGL allow programmers to create?",
				a: [
					"Their own 2D and 3D virtual worlds",
					"Only flat images with no geometric descriptions",
					"Only prebuilt objects that cannot be transformed",
					"Only animations that use previously recorded video",
				],
				c: 0,
			},
			{
				q: "Which of the following does OpenGL consider a geometric primitive?",
				a: [
					"Points, lines, polygons, and images",
					"Cameras, keyboards, and mouse controls",
					"Materials, lighting settings, and animation timelines only",
					"Complete scenes, applications, and operating systems",
				],
				c: 0,
			},
			{
				q: "How can OpenGL be used to construct a 3D scene?",
				a: [
					"Create objects from geometric primitives and arrange them in 3D space",
					"Import a finished video and convert each frame into a polygon",
					"Use lighting alone to generate all object geometry",
					"Create a texture image and treat it as the entire virtual world",
				],
				c: 0,
			},
			{
				q: "What does selecting a vantage point accomplish when creating a scene in OpenGL?",
				a: [
					"It determines the viewpoint from which the composed scene is viewed",
					"It changes the number of vertices used to define every object",
					"It assigns the same colour to every polygon in the scene",
					"It converts all 3D objects into independent 2D images",
				],
				c: 0,
			},
			{
				q: "According to the slideshow, how can the colour of an object be determined in OpenGL?",
				a: [
					"By assigning colour directly, using lighting, applying textures, or combining these methods",
					"Only by assigning a fixed colour before creating the geometry",
					"Only by calculating shadows from the camera position",
					"Only by loading an external image as the object's geometry",
				],
				c: 0,
			},
			{
				q: "What is the purpose of converting mathematical object descriptions and colour information into pixels?",
				a: [
					"To produce the displayed image on the screen",
					"To convert all objects into editable control points",
					"To determine the source code's programming language",
					"To replace geometric primitives with texture files",
				],
				c: 0,
			},
			{
				q: "What is a wireframe rendering in the examples intended to demonstrate?",
				a: [
					"A view constructed from primitives such as lines and polygons that can reveal objects through other objects",
					"A rendering that displays only textures and hides all object boundaries",
					"A rendering that removes all geometry and displays only lighting",
					"A view in which every object is represented as a solid, opaque colour",
				],
				c: 0,
			},
			{
				q: "In which year does the slideshow state that OpenGL was developed?",
				a: ["1992", "1982", "2002", "2012"],
				c: 0,
			},
			{
				q: "Which of the following is listed as an area where OpenGL is widely used?",
				a: [
					"Virtual reality, visualization, flight simulation, and video games",
					"Word processing, spreadsheet calculation, and database indexing",
					"Audio compression, email delivery, and network routing",
					"Document formatting, file archiving, and operating system installation",
				],
				c: 0,
			},
			{
				q: "Which alternative graphics and game programming technology is mentioned for comparison with OpenGL?",
				a: [
					"Microsoft DirectX",
					"Adobe Photoshop",
					"Microsoft Excel",
					"Blender's UV Editor",
				],
				c: 0,
			},
			{
				q: "What is the main purpose of drawing primitives in OpenGL?",
				a: [
					"To use basic geometric elements as building blocks for shapes and scenes",
					"To automatically generate lighting without any object geometry",
					"To create texture files without defining any objects",
					"To store complete scenes as a sequence of camera movements",
				],
				c: 0,
			},
			{
				q: "How could an approximate circle be drawn using geometric primitives, based on the slideshow's discussion?",
				a: [
					"Connect multiple points with line segments arranged around a circular path",
					"Use a single point and enlarge it until it becomes a circle",
					"Apply a translation to a straight line without changing its shape",
					"Place several textures on a square without changing its geometry",
				],
				c: 0,
			},
			{
				q: "Which OpenGL function is shown for translating an object in 2D?",
				a: [
					"glTranslatef(tx, ty, 0.0)",
					"glRotatef(angle, 0.0, 0.0, 1.0)",
					"glScalef(sx, sy, 1.0)",
					"glTranslatef(angle, sx, sy)",
				],
				c: 0,
			},
			{
				q: "Which OpenGL function is shown for rotating a 2D object around the z-axis?",
				a: [
					"glRotatef(angle, 0.0, 0.0, 1.0)",
					"glTranslatef(tx, ty, 0.0)",
					"glScalef(sx, sy, 1.0)",
					"glRotatef(tx, ty, angle)",
				],
				c: 0,
			},
			{
				q: "Which OpenGL function is shown for scaling an object in 2D?",
				a: [
					"glScalef(sx, sy, 1.0)",
					"glTranslatef(tx, ty, 0.0)",
					"glRotatef(angle, 0.0, 0.0, 1.0)",
					"glScalef(angle, tx, ty)",
				],
				c: 0,
			},
			{
				q: "What does the third argument of glTranslatef(tx, ty, 0.0) represent in the 2D example?",
				a: [
					"The translation along the z-axis, set to zero for the 2D transformation",
					"The rotation angle used to orient the object",
					"The scaling factor applied to the object's height",
					"The number of primitives used to draw the object",
				],
				c: 0,
			},
			{
				q: "What does the slideshow demonstrate about the order of 2D transformations?",
				a: [
					"Changing the order of transformations can produce different results",
					"Transformations always produce identical results regardless of their order",
					"Translation must always be performed after scaling",
					"Rotation can only be applied before an object is created",
				],
				c: 0,
			},
			{
				q: "Which OpenGL function is shown for translating an object in 3D?",
				a: [
					"glTranslatef(tx, ty, tz)",
					"glTranslatef(tx, ty, 0.0) only",
					"glRotatef(angle, 1.0, 0.0, 0.0)",
					"glScalef(sx, sy, sz)",
				],
				c: 0,
			},
			{
				q: "Which axis is specified by the rotation call glRotatef(angle, 1.0, 0.0, 0.0)?",
				a: [
					"The x-axis",
					"The y-axis",
					"The z-axis",
					"The axis defined by the object's translation",
				],
				c: 0,
			},
			{
				q: "Which rotation call specifies rotation around the y-axis?",
				a: [
					"glRotatef(angle, 0.0, 1.0, 0.0)",
					"glRotatef(angle, 1.0, 0.0, 0.0)",
					"glRotatef(angle, 0.0, 0.0, 1.0)",
					"glTranslatef(0.0, angle, 0.0)",
				],
				c: 0,
			},
			{
				q: "Which OpenGL function is shown for scaling an object in 3D?",
				a: [
					"glScalef(sx, sy, sz)",
					"glScalef(sx, sy, 1.0) only",
					"glTranslatef(sx, sy, sz)",
					"glRotatef(sx, sy, sz, 0.0)",
				],
				c: 0,
			},
			{
				q: "What does a negative scaling factor such as -0.5 in glScalef(2.0, -0.5, 1.0) indicate?",
				a: [
					"Scaling along that axis includes a reflection of the coordinate direction",
					"The object cannot be displayed because all scaling factors must be positive",
					"The object is translated by negative half a unit along that axis",
					"The object rotates by negative half a degree around that axis",
				],
				c: 0,
			},
			{
				q: "OpenGL can convert mathematical descriptions of objects and their colour information into pixels for display.",
				a: ["True", "False", "BLANK", "BLANK"],
				c: 0,
			},
			{
				q: "Applying a translation and then a rotation always produces the same result as applying the rotation and then the translation.",
				a: ["True", "False", "BLANK", "BLANK"],
				c: 1,
			},
			{
				q: "OpenGL is described in the slideshow as a multi-platform graphics library used in applications such as virtual reality and video games.",
				a: ["True", "False", "BLANK", "BLANK"],
				c: 0,
			},
			{
				q: "Which objects are included in Blender's default scene?",
				a: [
					"A cube, a camera, and a light",
					"A sphere, a cylinder, and a camera",
					"A plane, a light, and a mesh grid",
					"A cube, a material, and a texture",
				],
				c: 0,
			},
			{
				q: "Which mouse control is used to zoom the 3D viewport in Blender, according to the slides?",
				a: [
					"Scroll with the middle mouse button",
					"Hold Shift and the middle mouse button",
					"Hold the middle mouse button and press Enter",
					"Left-click the object and drag horizontally",
				],
				c: 0,
			},
			{
				q: "How do you orient or rotate the view in Blender's 3D viewport using the demonstrated mouse controls?",
				a: [
					"Hold the middle mouse button and move the mouse",
					"Hold Shift and the middle mouse button",
					"Scroll the mouse wheel while holding Ctrl",
					"Hold the left mouse button and press Shift",
				],
				c: 0,
			},
			{
				q: "How do you pan the 3D viewport using the mouse controls described in the slides?",
				a: [
					"Hold Shift and the middle mouse button",
					"Hold Ctrl and the left mouse button",
					"Hold the middle mouse button without moving the mouse",
					"Scroll the mouse wheel while holding Alt",
				],
				c: 0,
			},
			{
				q: "Which Blender mode is used to select, move, rotate, and scale an entire object?",
				a: [
					"Object Mode",
					"Edit Mode",
					"UV Editing mode only",
					"Material Preview mode",
				],
				c: 0,
			},
			{
				q: "Which Blender mode allows you to modify individual vertices, edges, and faces of a mesh?",
				a: [
					"Edit Mode",
					"Object Mode",
					"Camera View mode",
					"Material Properties mode",
				],
				c: 0,
			},
			{
				q: "You want to move a single vertex without moving the entire object. Which approach should you use?",
				a: [
					"Enter Edit Mode, select the vertex, and translate it",
					"Stay in Object Mode and scale the entire object",
					"Open Material Properties and change the surface colour",
					"Open the UV Editor and mark a seam on the object",
				],
				c: 0,
			},
			{
				q: "Which operation would you use to change the position of an object or selected mesh component?",
				a: ["Move or Translate", "Rotate", "Scale", "Subdivide"],
				c: 0,
			},
			{
				q: "Which operation would you use to change the orientation of a selected object?",
				a: ["Rotate", "Translate", "Inset Faces", "Loop Cut"],
				c: 0,
			},
			{
				q: "Which operation changes the size of a selected object or mesh component?",
				a: ["Scale", "Knife", "Mark Seam", "Extrude Region"],
				c: 0,
			},
			{
				q: "You want to add more geometry by splitting selected mesh elements. Which operation from the slides should you use?",
				a: ["Subdivide", "Inset Faces", "Translate", "Mark Seam"],
				c: 0,
			},
			{
				q: "Which tool creates additional cuts in a mesh to add edges and faces around a shape?",
				a: ["Loop Cut", "Pan", "Image Texture", "Material Properties"],
				c: 0,
			},
			{
				q: "You want to create a cut through a mesh by choosing points and confirming the cut. Which tool should you use?",
				a: [
					"Knife Tool",
					"Subdivision Surface modifier",
					"UV Editor",
					"Extrude Region",
				],
				c: 0,
			},
			{
				q: "Which tool creates a smaller face inside an existing face?",
				a: ["Inset Faces", "Loop Cut", "Knife Tool", "Translate"],
				c: 0,
			},
			{
				q: "You select a face and want to extend it outward or inward to create additional geometry. Which tool should you use?",
				a: ["Extrude Region", "Mark Seam", "Rotate View", "Image Texture"],
				c: 0,
			},
			{
				q: "You want to create a more detailed shape by adding cuts and extending selected faces. Which combination of tools best matches the modeling techniques shown in the slides?",
				a: [
					"Loop Cut and Extrude",
					"Zoom and Pan",
					"Mark Seam and Image Texture",
					"Camera and Light",
				],
				c: 0,
			},
			{
				q: "Which Blender option is demonstrated for making a mesh smoother by increasing its subdivision level?",
				a: [
					"Subdivision Surface modifier",
					"Knife Tool",
					"Inset Faces",
					"UV Unwrap",
				],
				c: 0,
			},
			{
				q: "You want to add a cylinder to a Blender scene. Which menu sequence is shown in the slides?",
				a: [
					"Object Mode > Add > Mesh > Cylinder",
					"Edit Mode > UV > Mark Seam > Cylinder",
					"Material Properties > Surface > Background > Cylinder",
					"UV Editing > Image > Open > Cylinder",
				],
				c: 0,
			},
			{
				q: "Which workspace should you choose to work with UV layouts in Blender?",
				a: [
					"UV Editing",
					"Object Mode",
					"Material Properties",
					"3D Viewport only",
				],
				c: 0,
			},
			{
				q: "You want to mark a seam on a UV sphere. What sequence matches the demonstrated workflow?",
				a: [
					"Enter Edit Mode, select edges, then choose Mark Seam from the UV menu",
					"Enter Object Mode, select faces, then choose Extrude Region",
					"Open Material Properties, select a colour, then choose Subdivide",
					"Open the UV Editor, select an image, then choose Loop Cut",
				],
				c: 0,
			},
			{
				q: "Where do you go to assign an image texture to an object's material in the demonstrated Blender workflow?",
				a: [
					"Material Properties, then Surface and Image Texture",
					"The Knife Tool, then the UV menu",
					"Object Mode, then the camera settings",
					"The Loop Cut tool, then the Subdivision menu",
				],
				c: 0,
			},
			{
				q: "After selecting Image Texture for a material, which action loads an image file?",
				a: [
					"Click Open and choose the texture file",
					"Choose Mark Seam and select a mesh edge",
					"Use Extrude Region to create a new face",
					"Select Subdivide and choose an image from the viewport",
				],
				c: 0,
			},
			{
				q: "When exporting a textured mesh from Blender using the workflow in the slides, which file is created for the mesh?",
				a: ["An OBJ file", "An MTL file only", "A JPG file", "A UV file"],
				c: 0,
			},
			{
				q: "Blender's Edit Mode can be used to edit vertices, edges, and faces, while Object Mode is used to manipulate an entire object.",
				a: ["True", "False", "BLANK", "BLANK"],
				c: 0,
			},
			{
				q: "The slides demonstrate using Blender's Material Properties to assign an image texture to a model.",
				a: ["True", "False", "BLANK", "BLANK"],
				c: 0,
			},
		],
		lautest: [
			{
				q: "How can this object be represented in a computer?",
				a: ["Point Cloud", "Voxel Grid", "Polygon Mesh", "Parametric Surface"],
				c: 0,
				i: "./assets/quizimages/lau-gfxmidtermpractice/image1.png",
			},
			{
				q: "How can this object be represented in a computer?",
				a: ["CSG", "SVG", "Point Cloud", "Parametric Surface"],
				c: 0,
				i: "./assets/quizimages/lau-gfxmidtermpractice/image21.png",
			},
			{
				q: "How can this object be represented in a computer?",
				a: ["Voxel", "SVG", "Point Cloud", "Parametric Surface"],
				c: 0,
				i: "./assets/quizimages/lau-gfxmidtermpractice/image22.png",
			},
			{
				q: "How can this object be represented in a computer?",
				a: [
					"Polygonal Mesh",
					"Voxel Grid",
					"Polygon Dividor",
					"Parametric Surface",
				],
				c: 0,
				i: "./assets/quizimages/lau-gfxmidtermpractice/image23.png",
			},
			{
				q: "Which tables are used to represent the vertices and faces of a triangular pyramid?",
				a: [
					"A vertex table and a face table",
					"A coordinate table and a transformation table",
					"A polygon table and a texture table",
					"A normal table and a lighting table",
				],
				c: 0,
			},
			{
				q: "A range image is the same as a usual image.",
				a: ["True", "False", "BLANK", "BLANK"],
				c: 1,
			},
			{
				q: "Why is a range image different from a usual image?",
				a: [
					"It represents distance or depth information for points in a scene",
					"It only stores the colours used to shade a three-dimensional model",
					"It records the order in which objects appear in a scene",
					"It stores only the edges and faces of a polygon mesh",
				],
				c: 0,
			},
			{
				q: "A point cloud should have the same density of points everywhere.",
				a: ["True", "False", "BLANK", "BLANK"],
				c: 1,
			},
			{
				q: "Why might a point cloud have different point densities in different parts of a scene?",
				a: [
					"Some regions may require more points to capture more detail accurately",
					"Every region must contain exactly the same number of points",
					"Point density is determined only by the colours of the objects",
					"Point clouds cannot represent surfaces with varying detail",
				],
				c: 0,
			},
			{
				q: "What do the three equations shown on the image define?",
				a: [
					"The surface of an ellipsoid",
					"The surface area of a cube",
					"The position of a 3D object in Blender",
					"How far a 3D object has to travel",
				],
				c: 0,
				i: "./assets/quizimages/lau-gfxmidtermpractice/image2.png",
			},
			{
				q: "Explain how these three equations shown on the image define the surface of an ellipsoid?",
				a: [
					"U and V are parameters between 0° to 360°. We place the values into the equations to get the 3D points of an ellipsoid.",
					"U and V are parameters between 0° to 180°. We place the values into the equations to get the 3D points of an ellipsoid.",
					"U and V are coordinates between 0° to 360°. We place the values into the equations to get the 2D points of an ellipsoid.",
					"U and V are parameters between 0° to 360°. We place the values into the equations to get the 3D points of a cylinder.",
				],
				c: 0,
				i: "./assets/quizimages/lau-gfxmidtermpractice/image2.png",
			},
			{
				q: "What does the equation f(x, y, z) = 0 (on surface) define?",
				a: [
					"An equation used in Blender to conduct rotational properties",
					"The point lies outside of the object ",
					"an Implicit Surface",
					"The point lies on the sides of the object",
				],
				c: 2,
			},
			{
				q: "Explain how the equation f(x, y, z) = 0 (on surface) defines an Implicit Surface",
				a: [
					"All points that satisfy the equation are points that lie on the surface",
					"All points that satisfy the equation are points that lie inside the surface",
					"All points that satisfy the equation are points that lie outside the surface",
					"All points that satisfy the equation are points that define the surface's vertices",
				],
				c: 0,
			},
			{
				q: "Voxels are affine invariant.",
				a: ["True", "False", "BLANK", "BLANK"],
				c: 1,
			},
			{
				q: "What does it mean that voxels are not affine invariant?",
				a: [
					"Transformation can cause voxels to take up a different number of pixels",
					"Transformation does not change the size or shape of voxels",
					"Transformation can cause voxels to preserve their original positions",
					"Transformation prevents voxels from representing 3D objects",
				],
				c: 0,
				i: false,
			},
			{
				q: "Why are voxels only an approximate representation?",
				a: [
					"They cannot represent a smooth surface",
					"They cannot store any information about object positions",
					"They only work when a model contains triangular faces",
					"They cannot ensure every object has the same coordinates",
				],
				c: 0,
				i: false,
			},
			{
				q: "In the scene graph shown, if a new object intersects the rectangle at node B, what should we do to see whether this new object intersects with any of the other objects?",
				a: [
					"Check Node C first, then move up to Node A and test every object in the scene graph",
					"Avoid computation with Node C and go down the Node B tree to check if it intersects with any of its children",
					"Restart the intersection test from the root node and compare the new object against every leaf node",
					"Ignore the Node B subtree and check only the objects stored in Node A and Node C",
				],
				c: 0,
				i: "./assets/quizimages/lau-gfxmidtermpractice/image3.png",
			},
			{
				q: "Why don't we store every possible mesh for Subdivision Surfaces and select the one we need?",
				a: [
					"Storing every level of detail would require too much memory",
					"Subdivision Surfaces cannot produce more than one mesh",
					"Every subdivision iteration removes the original mesh",
					"Meshes cannot be stored in computer memory",
				],
				c: 0,
				i: "./assets/quizimages/lau-gfxmidtermpractice/image4.png",
			},
			{
				q: "After two iterations of topology refinement in Loop Subdivision, what happens to the gray triangle?",
				a: [
					"It is subdivided into smaller triangles",
					"It is replaced by a single larger triangle",
					"It is removed from the mesh",
					"It changes into a rectangular face",
				],
				c: 0,
				i: "./assets/quizimages/lau-gfxmidtermpractice/image5.png",
			},
			{
				q: "How would you apply the subdivision rule shown in the image? FIX",
				a: [
					"Move the red vertex to the average position of all surrounding vertices, giving each vertex an equal weight.",
					"Multiply the red vertex's position by (\frac12), multiply each blue vertex's position by (\frac14), and add the weighted positions together.",
					"Multiply the red vertex's position by (\frac14), multiply each blue vertex's position by (\frac12), and add the weighted positions together.",
					"Use the rule to remove all vertices from the mesh",
				],
				c: 0,
				i: "./assets/quizimages/lau-gfxmidtermpractice/image6.png",
			},
			{
				q: "In Linear Subdivision, what is the new value of the point (2,2,2) after one iteration?",
				a: [
					"(1.67, 1.67, 1.67)",
					"(1.5, 1.5, 1.5)",
					"(1.33, 1.33, 1.33)",
					"(2.67, 2.67, 2.67)",
				],
				c: 0,
				i: "./assets/quizimages/lau-gfxmidtermpractice/image7.png",
			},
			{
				q: "What do the displayed formulas for scaling 2D objects in 2D space mean? FIX",
				a: [
					"They change an object's size along the coordinate axes",
					"They rotate an object around the origin",
					"They move an object without changing its size",
					"They reflect an object across the Y axis",
				],
				c: 0,
				i: "./assets/quizimages/lau-gfxmidtermpractice/image8.png",
			},
			{
				q: "Why does the displayed matrix perform a 2D mirror over the Y axis?",
				a: [
					"It reverses the x-coordinate while keeping the y-coordinate unchanged",
					"It reverses the y-coordinate while keeping the x-coordinate unchanged",
					"It adds the same value to both coordinates",
					"It swaps the x- and y-coordinates",
				],
				c: 0,
				i: "./assets/quizimages/lau-gfxmidtermpractice/image9.png",
			},
			{
				q: "Why does the displayed matrix perform a 3D translation?",
				a: [
					"It adds displacement values to a point's coordinates",
					"It changes the point's size along all three axes",
					"It reverses the direction of the point's coordinates",
					"It converts the point into a surface normal",
				],
				c: 0,
				i: "./assets/quizimages/lau-gfxmidtermpractice/image10.png",
			},
			{
				q: "True or False: Matrix multiplication is associative.",
				a: ["True", "False", "BLANK", "BLANK"],
				c: 0,
			},
			{
				q: "What does it mean that matrix multiplication is associative for the matrices T, R, and S?",
				a: [
					"The grouping of the matrix multiplications can change without changing the result",
					"The order of the matrices can change without changing the result",
					"The matrices must all contain the same values",
					"The matrices must be multiplied by their inverses",
				],
				c: 0,
			},
			{
				q: "True or False: Matrix multiplication is commutative.",
				a: ["True", "False", "BLANK", "BLANK"],
				c: 1,
			},
			{
				q: "What does it mean that matrix multiplication is not commutative?",
				a: [
					"Changing the order of transformations will change the result",
					"Changing the grouping of matrices always changes the result",
					"Every matrix multiplication produces the identity matrix",
					"Matrices cannot be multiplied in a sequence",
				],
				c: 0,
			},
			{
				q: "In the Blender screenshot, what is the relationship between the left and right windows, especially regarding the image?",
				a: [
					"The left image maps onto the right image as a texture",
					"The windows display two unrelated projects",
					"The right image is a duplicate of the left image with no changes",
					"The windows show different parts of the same project in separate workspaces",
				],
				c: 0,
				i: "./assets/quizimages/lau-gfxmidtermpractice/image11.png",
			},
			{
				q: "This formula is a type of line in the OBJ file format. For the cube shown, how many such lines would there be? How many v, vt, and vn lines are there?",
				a: ["(8, 14, 6)", "(12, 8, 16)", "(10, 10, 10)", "(6, 14, 8)"],
				c: 0,
				i: "./assets/quizimages/lau-gfxmidtermpractice/image12.png",
			},
			{
				q: "For a line segment with P₀ = (1,2) and P₁ = (3,4), what point is obtained when u = 0.25?",
				a: ["(1.5, 2.5)", "(2, 3)", "(2.5, 3.5)", "(3, 4)"],
				c: 0,
				i: "./assets/quizimages/lau-gfxmidtermpractice/image13.png",
			},
			{
				q: "Why should the blending function B₁(u) for the parametric curve start with the shape shown in the image?",
				a: [
					"It helps control how the associated control point influences the curve",
					"It ensures that every control point has zero influence",
					"It makes the curve a straight line in every case",
					"It determines the colour of the curve at each point",
				],
				c: 0,
				i: "./assets/quizimages/lau-gfxmidtermpractice/image14.png",
			},
			{
				q: "This is the formula for a cubic Bézier curve. How would you use these blending functions to create points on the curve?",
				a: [
					"Evaluate the functions at values of u and combine the control points using the results",
					"Use the functions to calculate the colour of each control point",
					"Apply each function once to create a separate polygon face",
					"Use the functions to determine the camera's viewing direction",
				],
				c: 0,
				i: "./assets/quizimages/lau-gfxmidtermpractice/image15.png",
			},
			{
				q: "This is the formula for a Parametric patch. Explain how you would use it to create points on such a surface.",
				a: [
					"Evaluate the blending functions for u and v and combine the control points",
					"Use u and v only to determine the surface's colour",
					"Apply the formula to calculate the number of vertices in a cube",
					"Use the formula to rotate the camera around the surface",
				],
				c: 0,
				i: "./assets/quizimages/lau-gfxmidtermpractice/image16.png",
			},
			{
				q: "Write the sequence of OpenGL 2D transformations that maps the given shape on the left to the shape on the right.",
				a: [
					"glTranslatef(2.0, 3.0, 0.0);\nglRotatef(45.0, 0.0, 0.0, 1.0);\nglScalef(1.0, 2.0, 1.0);",
					"glScalef(1.0, 2.0, 1.0);\nglRotatef(45.0, 0.0, 0.0, 1.0);\nglTranslatef(2.0, 3.0, 0.0);",
					"glTranslatef(2.0, 3.0, 0.0);\nglScalef(1.0, 2.0, 1.0);",
					"glRotatef(45.0, 0.0, 0.0, 1.0);\nglTranslatef(2.0, 3.0, 0.0);\nglScalef(1.0, 2.0, 1.0);",
				],
				c: 0,
				i: "./assets/quizimages/lau-gfxmidtermpractice/image17.png",
				interaction: {
					type: "opengl-transform-sequence",
					solution: [
						{ function: "translate", tx: 2, ty: 3 },
						{ function: "rotate", angle: 45 },
						{ function: "scale", sx: 1, sy: 2 },
					],
				},
			},
			{
				q: "True or False: The OpenGL code shown draws three points and three triangles.",
				a: ["True", "False", "BLANK", "BLANK"],
				c: 1,
				i: "./assets/quizimages/lau-gfxmidtermpractice/image18.png",
			},
			{
				q: "Why doesn't the OpenGL code shown draw three points and three triangles?",
				a: [
					"GL_POINTS draws three points, but GL_TRIANGLES uses three vertices to draw only one triangle",
					"Each vertex automatically creates a separate triangle",
					"OpenGL requires six vertices to draw three triangles",
					"GL_POINTS and GL_TRIANGLES both draw only one shape",
				],
				c: 0,
				i: "./assets/quizimages/lau-gfxmidtermpractice/image18.png",
			},
			{
				q: "Which gluLookAt() parameters would position the camera as shown?",
				a: [
					"gluLookAt(eyeX, eyeY, eyeZ, centerX, centerY, centerZ, upX, upY, upZ)",
					"gluLookAt(centerX, centerY, centerZ, eyeX, eyeY, eyeZ, upX, upY, upZ)",
					"gluLookAt(eyeX, eyeY, eyeZ, upX, upY, upZ, centerX, centerY, centerZ)",
					"gluLookAt(eyeX, eyeY, centerX, eyeZ, centerZ, upX, upY, upZ, upZ)",
				],
				c: 0,
				i: "./assets/quizimages/lau-gfxmidtermpractice/image19.png",
			},
			{
				q: "Which 3D model representation stores depth or distance measurements for pixels in an image?",
				a: ["Range image", "Point cloud", "Polygonal mesh", "Scene graph"],
				c: 0,
				i: false,
			},
			{
				q: "Which 3D model representation stores a collection of points sampled from an object's surface?",
				a: ["CSG", "Point cloud", "BSP tree", "Subdivision surface"],
				c: 1,
				i: false,
			},
			{
				q: "Which 3D model representation describes an object's surface using vertices, edges, and polygonal faces?",
				a: ["Implicit surface", "Voxel model", "Polygonal mesh", "Range image"],
				c: 2,
				i: false,
			},
			{
				q: "Which 3D model representation creates smoother surfaces by repeatedly refining a polygonal mesh?",
				a: ["Scene graph", "Subdivision surface", "CSG", "Point cloud"],
				c: 1,
				i: false,
			},
			{
				q: "Which 3D model representation defines a surface using parameters and functions to calculate points on it?",
				a: ["Parametric surface", "BSP tree", "Voxel model", "Range image"],
				c: 0,
				i: false,
			},
			{
				q: "Which 3D model representation defines a surface using an equation that determines whether points lie on, inside, or outside it?",
				a: ["Polygonal mesh", "Scene graph", "Implicit surface", "Point cloud"],
				c: 2,
				i: false,
			},
			{
				q: "Which 3D model representation divides space into a regular grid of volumetric elements?",
				a: ["Voxel model", "Parametric surface", "Polygonal mesh", "BSP tree"],
				c: 0,
				i: false,
			},
			{
				q: "Which 3D model representation recursively partitions space using planes to organize objects or regions?",
				a: [
					"Subdivision surface",
					"BSP tree",
					"Range image",
					"Sweep representation",
				],
				c: 1,
				i: false,
			},
			{
				q: "Which 3D model representation constructs complex solid objects by combining primitives using operations such as union, intersection, and difference?",
				a: [
					"Point cloud",
					"Scene graph",
					"Constructive Solid Geometry (CSG)",
					"Implicit surface",
				],
				c: 2,
				i: false,
			},
			{
				q: "Which 3D model representation creates a shape by moving a 2D profile along a specified path?",
				a: [
					"Sweep representation",
					"Range image",
					"BSP tree",
					"Subdivision surface",
				],
				c: 0,
				i: false,
			},
			{
				q: "Which 3D model representation organizes objects and their relationships in a hierarchical structure?",
				a: [
					"Voxel model",
					"Polygonal mesh",
					"Scene graph",
					"Parametric surface",
				],
				c: 2,
				i: false,
			},
			{
				q: "Take a primitive 3D shape with 10 vertices. Write a vertex table for the shape.",
				a: [
					"Enter the X, Y, and Z coordinates for vertices v0 through v9",
					"Enter one camera position for each face",
					"Enter the material and colour for each vertex",
					"Enter the face normals in place of vertex coordinates",
				],
				c: 0,
				i: "./assets/quizimages/lau-gfxmidtermpractice/Image20.png",
				interaction: {
					type: "mesh-table",
					table: "vertices",
					rowPrefix: "v",
					columnHeaders: ["X", "Y", "Z"],
					correctTable: [
						["2", "0", "0"],
						["1", "2", "0"],
						["-1", "2", "0"],
						["-2", "0", "0"],
						["0", "-2", "0"],
						["2", "0", "3"],
						["1", "2", "3"],
						["-1", "2", "3"],
						["-2", "0", "3"],
						["0", "-2", "3"],
					],
				},
			},
			{
				q: "Take a primitive 3D shape with 10 vertices. Write a face table for the shape. The vertex table has been provided in the image.",
				a: [
					"Enter the vertex numbers for each face, separated by commas",
					"Enter the X, Y, and Z coordinates for each face",
					"Enter a texture name for each vertex",
					"Enter one camera position for each face",
				],
				c: 0,
				i: "./assets/quizimages/lau-gfxmidtermpractice/Image20.png",
				interaction: {
					type: "mesh-table",
					table: "faces",
					rowPrefix: "f",
					columnHeaders: ["Vertex numbers (comma-separated)"],
					correctTable: [
						["V1, V2, V3, V4, V5"],
						["V6, V7, V8, V9, V10"],
						["V1, V2, V7, V6"],
						["V2, V3, V8, V7"],
						["V3, V4, V9, V8"],
						["V4, V5, V10, V9"],
						["V5, V1, V6, V10"],
					],
				},
			},
			{
				q: "For a triangular pyramid, how would you use Loop Subdivision to update the location of one vertex?",
				a: [
					"Apply the Loop Subdivision vertex-update rule to the vertex and its neighbours",
					"Move the vertex to the origin regardless of its neighbours",
					"Replace the vertex with a texture coordinate",
					"Delete the vertex and leave its adjacent faces unchanged",
				],
				c: 0,
				i: false,
			},
		],
		lautest2: [
			{
				q: "In a pixel art drawing program such as Piskel, what is the primary function of the Color Picker (Eyedropper) tool?",
				a: [
					"To sample and select an existing color directly from a pixel on the canvas",
					"To fill a contiguous enclosed area of pixels with color",
					"To automatically smooth out jaggies along diagonal lines",
					"To resize the overall grid dimensions of the canvas",
				],
				c: 0,
			},
			{
				q: "In a pixel art drawing program such as Piskel, what is the primary function of the Paint Bucket tool?",
				a: [
					"To fill a contiguous region of matching pixels with a selected color",
					"To sample a color from an existing pixel on the canvas",
					"To draw single-pixel precise outlines around shapes",
					"To create smooth anti-aliased gradients automatically",
				],
				c: 0,
			},
			{
				q: "When drawing pixel art, what constitutes a 'bad line' on the pixel grid?",
				a: [
					"A line whose pixel step ratios change or vary along its length, creating jaggies or doubles",
					"A straight horizontal or vertical line made of a single continuous row of pixels",
					"A diagonal line that maintains a consistent 1:1 or 1:2 pixel step ratio throughout",
					"A curved line that gradually transitions its pixel ratio smoothly (e.g., 4-3-2-1-1-2-3-4)",
				],
				c: 0,
			},
			{
				q: "In pixel art, what best describes what 'jaggies' are?",
				a: [
					"Stair-step artifacts or jagged distortions along lines caused by inconsistent pixel step ratios",
					"Unwanted extra pixels that connect diagonally at corners, creating thick spots",
					"Smooth color transitions created by blending intermediate shades along boundaries",
					"Distortions caused by reducing the total number of colors in an image palette",
				],
				c: 0,
			},
			{
				q: "How do you fix jaggies along a line or curve in pixel artwork?",
				a: [
					"Adjust the pixel placement so that the step ratios are consistent or transition smoothly along the length of the line",
					"Flood-fill adjacent background pixels using the paint bucket tool to blur the edges",
					"Double the number of pixels at every step corner to make the line thicker",
					"Scale down the canvas grid size without changing the original pixel coordinates",
				],
				c: 0,
			},
			{
				q: "In pixel art, what best describes what 'doubles' are?",
				a: [
					"Pixels that are connected to two or more adjacent pixels along an outline, creating unwanted thick spots or corners",
					"Pixels that are rendered with twice the normal opacity or brightness",
					"Duplicate layers created when copying and pasting artwork in an editor",
					"Pixels that change color dynamically during a color cycling animation",
				],
				c: 0,
			},
			{
				q: "How do you fix 'doubles' in a pixel artwork?",
				a: [
					"Erase or remove the redundant extra pixels along the line so that it maintains a clean, single-pixel width",
					"Apply a Gaussian blur filter to smooth out the extra pixels into the background",
					"Increase the canvas grid size from 32x32 to 64x64 to hide the extra pixels",
					"Use the Paint Bucket tool to fill the surrounding area with an intermediate shade",
				],
				c: 0,
			},
			{
				q: "Use the mini Piskel below to fix the jaggies and doubles in cat_outline. Open the Canvas, choose the Eraser or Pencil, and clean the outline.",
				a: [
					"I repaired the outline so it has consistent steps and no redundant pixels",
					"I left the jaggies and doubles unchanged",
					"I filled the entire canvas with a solid color",
					"I blurred the image instead of editing individual pixels",
				],
				c: 0,
				i: false,
				interaction: {
					type: "piskel-practice",
					width: 32,
					height: 32,
					pixels:
						"12,6 13,6 17,6 18,6 12,7 14,7 17,7 19,7 12,8 15,8 16,8 19,8 11,9 20,9 11,10 20,10 11,11 20,11 10,12 21,12 10,13 21,13 9,14 22,14 9,15 22,15 9,16 22,16 9,17 22,17 8,18 23,18 8,19 23,19 26,19 27,19 8,20 23,20 25,20 28,20 8,21 23,21 26,21 28,21 8,22 12,22 19,22 23,22 26,22 28,22 8,23 12,23 14,23 17,23 19,23 23,23 24,23 25,23 28,23 9,24 12,24 14,24 17,24 19,24 22,24 27,24 10,25 11,25 12,25 14,25 15,25 16,25 17,25 19,25 20,25 21,25 22,25 23,25 24,25 25,25 26,25 12,26 13,26 14,26 17,26 18,26 19,26",
					solutionPixels:
						"13,6 18,6 12,7 14,7 17,7 19,7 12,8 15,8 16,8 19,8 11,9 20,9 11,10 20,10 11,11 20,11 10,12 21,12 10,13 21,13 9,14 22,14 9,15 22,15 9,16 22,16 9,17 22,17 8,18 23,18 8,19 23,19 26,19 27,19 8,20 23,20 25,20 28,20 8,21 23,21 26,21 28,21 8,22 12,22 19,22 23,22 26,22 28,22 8,23 12,23 14,23 17,23 19,23 23,23 24,23 25,23 28,23 9,24 12,24 14,24 17,24 19,24 22,24 27,24 10,25 11,25 12,25 14,25 15,25 16,25 17,25 19,25 20,25 21,25 23,25 24,25 25,25 26,25 12,26 13,26 14,26 17,26 18,26 19,26",
				},
			},
			{
				q: "In pixel art anti-aliasing, how do you determine which boundary pixels along an edge should be adjusted?",
				a: [
					"Select pixels along the boundary or diagonal steps between distinct color regions where harsh, irregular transitions occur",
					"Select all pixels along the outer border of the entire canvas grid",
					"Select only the interior pixels located at the center of the largest shape",
					"Select pixels that already share identical color values with all adjacent neighbors",
				],
				c: 0,
			},
			{
				q: "In pixel art anti-aliasing, what intermediate colors should be assigned to the adjusted boundary pixels?",
				a: [
					"In-between (blend) colors calculated between the foreground object color and the background color to soften the edge transition",
					"Pure black or pure white regardless of the colors of the surrounding regions",
					"Highly saturated primary colors to sharpen the boundary contrast",
					"Random palette colors to create a dithered noise texture",
				],
				c: 0,
			},
			// {
			// 	q: "Anti-alias the blue_green_pattern in the mini Piskel. Add intermediate blue-green blend pixels along the pattern boundary.",
			// 	a: [
			// 		"I identified the blue-green boundary pixels and replaced selected edge pixels with intermediate blue-green blend colors.",
			// 		"I deleted every boundary pixel and left the canvas transparent.",
			// 		"I filled the pattern with one solid color.",
			// 		"I used only the original blue and green colors without any intermediate edge pixels.",
			// 	],
			// 	c: 0,
			// 	i: false,
			// 	interaction: {
			// 		type: "piskel-practice",
			// 		width: 32,
			// 		height: 32,
			// 		palette: ["#0000ff", "#0080c0", "#008080", "#40c040", "#00ff00"],
			// 		pixels:
			// 			"................................\n................................\n................................\n................................\n................................\n................................\n................................\n.....BBBBBBBBBGGGGGGGGGGG.......\n.....BBBBBBBBBGGGGGGGGGGG.......\n.....BBBBBBBBBGGGGGGGGGGG.......\n.....BBBBBBBBBGGGGGGGGGGG.......\n.....BBBBBBBBBBBBGGGGGGGG.......\n.....BBBBBBBBBBBBBBGGBGBB.......\n.....BBBBBBBBBBBBBBBBGBGG.......\n.....BBBBBBBBBGGGGGGGGGGG.......\n.....BBBBBBBBBGGGGGGGGGGG.......\n.....BBBBBBBBBGGGGGGGGGGG.......\n.....BBBBBBBBBBGGGGGGGGGG.......\n.....BBBBBBBBBBBBGGGGGGGG.......\n.....BBBBBBBBBBGGGGGGGGGG.......\n.....BBBBBBBBBGGGGGGGGGGG.......\n.....BBBBBBBBBGGGGGGGGGGG.......\n.....BBBBBBBBBBGGGGGGGGGG.......\n.....BBBBBBBBBBBBGGBGBGBG.......\n.....BBBBBBBBBBBBGBGBGBGG.......\n.....BBBBBBBBBBBBBBGGGGGG.......\n.....BBBBBBBBBGGGGGGGGGGG.......\n.....BBBBBBBBBGGGGGGGGGGG.......\n.....BBBBBBBBBGGGGGGGGGGG.......\n.....BBBBBBBBBGGGGGGGGGGG.......\n................................\n................................",
			// 		solutionChangedPixels:
			// 			"12,12:#008080 14,13:#0080c0 16,18:#40c040 14,23:#008080 17,23:#0080c0 19,24:#40c040",
			// 	},
			// },
			{
				q: "Select all warm, or happy, colors.",
				a: ["Red", "Orange", "Yellow", "Blue", "Purple", "Brown", "Grey"],
				c: 0,
				i: false,
				interaction: {
					type: "multi-select",
					options: [
						"Red",
						"Orange",
						"Yellow",
						"Blue",
						"Purple",
						"Brown",
						"Grey",
					],
					correctAnswers: ["Red", "Orange", "Yellow"],
				},
			},
			{
				q: "Select all cool, or sad, colors.",
				a: ["Red", "Orange", "Yellow", "Blue", "Purple", "Brown", "Grey"],
				c: 3,
				i: false,
				interaction: {
					type: "multi-select",
					options: [
						"Red",
						"Orange",
						"Yellow",
						"Blue",
						"Purple",
						"Brown",
						"Grey",
					],
					correctAnswers: ["Blue", "Purple"],
				},
			},
			{
				q: "Select all neutral colors.",
				a: ["Red", "Orange", "Yellow", "Blue", "Purple", "Brown", "Grey"],
				c: 5,
				i: false,
				interaction: {
					type: "multi-select",
					options: [
						"Red",
						"Orange",
						"Yellow",
						"Blue",
						"Purple",
						"Brown",
						"Grey",
					],
					correctAnswers: ["Brown", "Grey"],
				},
			},
			{
				q: "In pixel art, how is 'color cycling' performed to simulate motion (such as flowing water, fire, or rising smoke)?",
				a: [
					"By sequentially shifting palette colors so that the colors visually move along the intended direction of motion without changing pixel positions",
					"By recalculating and moving the physical pixel x,y coordinates frame by frame across the canvas",
					"By dynamically scaling the grid resolution while applying 3D spline keyframe interpolation",
					"By applying a convolution filter that randomly scatters pixel colors across the screen",
				],
				c: 0,
			},
			{
				q: "Given a specific light source location in a pixel artwork, how do you determine which pixels on an object to edit for highlights and shadows?",
				a: [
					"Identify surfaces directly facing toward the light source to add highlights (tints) and surfaces facing away to add shadows (shades)",
					"Color all outer boundary pixels along the edges of the object inward toward the center (pillow shading)",
					"Select pixels randomly across the flat fill area regardless of light direction",
					"Edit only the diagonal corner pixels to perform anti-aliasing",
				],
				c: 0,
			},
			{
				q: "In pixel art, how does the Hue Shift method define what colors to edit pixels to when applying highlights (tints) versus shadows (shades)?",
				a: [
					"Tints decrease Hue and Saturation while increasing Brightness; shades increase Hue and Saturation while decreasing Brightness",
					"Tints increase Hue and Saturation while decreasing Brightness; shades decrease Hue and Saturation while increasing Brightness",
					"Tints and shades are created exclusively by blending pure white or pure black over the base color",
					"Tints double the RGB values, while shades halve the RGB values without shifting Hue",
				],
				c: 0,
			},
			{
				q: "In pixel art, what is the primary purpose of 'shading', and what common shading error should be avoided?",
				a: [
					"Shading uses color gradients based on a light source to create 3D depth, and artists should avoid 'pillow shading', which incorrectly shades inward equally from all outer edges.",
					"Shading scales up the resolution of the canvas grid to hide pixelation, and artists should avoid using dark color palettes.",
					"Shading replaces line outlines with anti-aliased pixels, and artists should avoid using more than one color shade per object.",
					"Shading shifts the hue of diagonal lines, and artists should avoid drawing smooth curves.",
				],
				c: 0,
			},
			{
				q: "In pixel art, what is 'dithering' and why is it used?",
				a: [
					"Dithering uses interleaved pixel patterns (such as checkerboards or dot grids) of a limited set of colors to simulate smooth color gradients or in-between shades.",
					"Dithering automatically detects and erases duplicate pixels along single-pixel outlines.",
					"Dithering increases spatial resolution by interpolating extra pixels between existing grid cells.",
					"Dithering shifts palette colors sequentially across frames to animate water or fire without moving pixels.",
				],
				c: 0,
			},
			{
				q: "What are the three primary sources of error that lead to information loss when representing continuous images as digital point samples?",
				a: [
					"Intensity quantization, spatial aliasing, and temporal aliasing",
					"Pillow shading, banding, and jaggies",
					"Direct illumination, global illumination, and specular reflection",
					"Forward kinematics, inverse kinematics, and cyclic coordinate descent",
				],
				c: 0,
			},
			{
				q: "In image processing, how is brightness typically adjusted for a digital image, and how are pixel values constrained?",
				a: [
					"By multiplying pixel values by a scaling constant c (c &gt; 1 to brighten, c &lt; 1 to darken) and clamping results between 0 and 255",
					"By adding a constant shift to all pixels without enforcing any upper or lower bounding limits",
					"By swapping the red and blue color channels across all pixels on the grid",
					"By calculating a 2D derivative filter and taking finite difference convolutions",
				],
				c: 0,
			},
			{
				q: "How is image contrast adjusted relative to mean luminance (L)?",
				a: [
					"By scaling each color channel's deviation from mean luminance using a factor s: Color\_new = L + s \* (Color - L)",
					"By multiplying all pixels by mean luminance and dividing by 255",
					"By subtracting mean luminance from all pixels to turn the image completely black",
					"By shifting palette indices sequentially without modifying pixel brightness",
				],
				c: 0,
			},
			{
				q: "How does a 2D convolution filter process a digital image to compute new pixel values?",
				a: [
					"By sliding a matrix kernel across the image grid, multiplying overlapping filter weights with neighbor pixel values, and summing the products together",
					"By sequentially shifting color palette indices over time while keeping pixel grid coordinates stationary",
					"By scaling pixel coordinate dimensions to eliminate stair-step jaggies along diagonal lines",
					"By tracing rays from a camera position to calculate intersections with geometric primitives",
				],
				c: 0,
			},
			{
				q: "What does this filter do?",
				a: [
					"Gaussian smoothing (blurring) and noise reduction by computing a center-weighted average of neighboring pixels",
					"Edge detection by calculating spatial intensity differences along image boundaries",
					"High-pass sharpening by amplifying high-frequency contrast details",
					"Color cycling animation by shifting palette indices sequentially over time",
				],
				c: 0,
				i: "./assets/quizimages/lau-gfxfinalpractice/image1.png",
			},
			{
				q: "In image processing, what is the primary function of a Horizontal Sobel filter?",
				a: [
					"To compute horizontal spatial derivatives along adjacent columns, detecting vertical edges and lines in an image",
					"To compute vertical spatial derivatives along adjacent rows, detecting horizontal edges and lines in an image",
					"To apply uniform Gaussian blurring across all pixels to reduce high-frequency noise",
					"To shift palette colors sequentially over time to create a color cycling animation",
				],
				c: 0,
			},
			{
				q: "In image processing, what is the primary function of a Vertical Sobel filter?",
				a: [
					"To compute vertical spatial derivatives along adjacent rows, detecting horizontal edges and lines in an image",
					"To compute horizontal spatial derivatives along adjacent columns, detecting vertical edges and lines in an image",
					"To scale pixel values by a constant factor c to adjust global image contrast",
					"To sample pixel colors directly from the canvas using an eyedropper tool",
				],
				c: 0,
			},
			{
				q: "Why is Motion Capture primarily used in 3D animation and game development?",
				a: [
					"To easily record the naturalness, subtlety, and complex nuance of real human motion that is tedious to keyframe manually",
					"To generate 3D polygonal surface meshes from 2D raster images automatically",
					"To bypass spatial aliasing and intensity quantization errors during image rendering",
					"To eliminate the need for joint degrees of freedom in skeletal rigging",
				],
				c: 0,
			},
			{
				q: "Which of the following represents the main alternatives to Motion Capture for generating 3D character motion?",
				a: [
					"Keyframe animation (with spline interpolation), Forward/Inverse Kinematics, and physics-based or procedural animation",
					"Color cycling, dithering, and anti-aliasing pixel placement",
					"Horizontal and vertical Sobel filtering combined with Gaussian blurring",
					"Ray casting, direct illumination, and bounding volume hierarchy acceleration",
				],
				c: 0,
			},
			{
				q: "Which motion capture system offers high accuracy and facial tracking capabilities but suffers from camera occlusions and requires manual post-processing?",
				a: [
					"Optical Motion Capture",
					"Magnetic Motion Capture",
					"Mechanical Motion Capture",
					"Inertial Trackers",
				],
				c: 0,
			},
			{
				q: "What is the primary technical limitation of Inertial Trackers when used for motion capture?",
				a: [
					"Rapid accumulated integration drift error over time, requiring periodic resetting",
					"Frequent line-of-sight occlusions caused by overlapping body parts",
					"High sensitivity to interference from surrounding metallic objects",
					"A strict 2–3 meter radius boundary around a central transmitter",
				],
				c: 0,
			},
			{
				q: "Which principle of animation defines the rigidity and mass of an object by distorting its shape during movement while keeping its total volume strictly constant?",
				a: [
					"Squash and Stretch",
					"Slow In and Slow Out",
					"Secondary Action",
					"Straight Ahead Action",
				],
				c: 0,
			},
			{
				q: "Which principle of animation uses the frame spacing of an action to define the weight, mass, size, and emotional state of an object or character?",
				a: ["Timing", "Follow Through", "Staging", "Secondary Action"],
				c: 0,
			},
			{
				q: "Which principle prepares the audience for a major action through a preliminary movement, such as crouching down before a jump or pulling back a foot before kicking?",
				a: [
					"Anticipation",
					"Secondary Action",
					"Exaggeration",
					"Slow In and Slow Out",
				],
				c: 0,
			},
			{
				q: "Which principle ensures that an idea, expression, or mood is unmistakably clear to the audience by directing their focus to the main focal point (often utilizing clear silhouettes)?",
				a: ["Staging", "Squash and Stretch", "Arcs", "Follow Through"],
				c: 0,
			},
			{
				q: "Which principle describes loose appendages continuing to move past a stopping point and starting a new motion before the previous one completes?",
				a: [
					"Follow Through and Overlapping Action",
					"Straight Ahead vs. Pose-to-Pose",
					"Exaggeration",
					"Slow In and Slow Out",
				],
				c: 0,
			},
			{
				q: "Which principle contrasts creating motion sequentially frame-by-frame for spontaneous action (Straight Ahead) with planning key poses first and filling inbetweens for controlled timing (Pose-to-Pose)?",
				a: [
					"Straight Ahead Action and Pose-to-Pose Action",
					"Forward Kinematics vs. Inverse Kinematics",
					"Color Cycling and Palette Swapping",
					"Follow Through and Overlapping Action",
				],
				c: 0,
			},
			{
				q: "Which principle adjusts inbetween frame spacing closer to extreme poses so that objects accelerate smoothly out of one pose and decelerate into the next?",
				a: [
					"Slow In and Slow Out",
					"Squash and Stretch",
					"Follow Through",
					"Secondary Action",
				],
				c: 0,
			},
			{
				q: "Which principle dictates that natural visual paths of action for living forms follow curved pathways rather than stiff, linear trajectories?",
				a: ["Arcs", "Staging", "Exaggeration", "Appeal"],
				c: 0,
			},
			{
				q: "Which principle accentuates the core essence of an emotion, action, or design to make it more believable and entertaining without breaking the scene's internal logic?",
				a: ["Exaggeration", "Timing", "Anticipation", "Straight Ahead Action"],
				c: 0,
			},
			{
				q: "Which principle refers to a subordinate action that results directly from a primary action (such as facial expressions shifting during body movement) to heighten scene interest?",
				a: [
					"Secondary Action",
					"Anticipation",
					"Overlapping Action",
					"Squash and Stretch",
				],
				c: 0,
			},
			{
				q: "Which principle creates charm, pleasing design, and character charisma while explicitly avoiding stiff, symmetrical 'twin' poses?",
				a: ["Appeal", "Staging", "Timing", "Arcs"],
				c: 0,
			},
			{
				q: "Which of the following room examples represents a 1 Degree-of-Freedom (DOF) hinge joint?",
				a: [
					"A standard room door connected to its frame, rotating strictly around a single axis",
					"A swivel desktop camera mount allowing full pitch, roll, and yaw rotations",
					"A computer mouse moving across a flat desk in two translational directions",
					"A ceiling fan attached via a multi-directional ball-and-socket mount",
				],
				c: 0,
			},
			{
				q: "Which of the following room examples represents a 3 Degrees-of-Freedom (DOF) gimbal joint?",
				a: [
					"Your elbow joint allowing flexion/extension and pronation/supination",
					"A cabinet door that opens and closes along a single fixed hinge axis",
					"A laptop lid opening and closing relative to its keyboard base",
					"A desk drawer pulling straight out along a linear track",
				],
				c: 0,
			},

			{
				q: "For the robot arm on the right, how many degrees of freedom does it have?",
				a: ["3", "4", "5", "6"],
				c: 3,
				i: "./assets/quizimages/lau-gfxfinalpractice/image2.png",
			},

			{
				q: "In 3D keyframe animation (such as in Blender), how should keyframe timing be adjusted to make a bouncing ball appear lighter?",
				a: [
					"Move keyframes closer together to reduce frame counts, causing the ball to move faster and react quickly due to lower mass and momentum",
					"Space keyframes farther apart to increase overall frame duration and slow down all movements",
					"Keep keyframes evenly spaced at equal intervals without accelerating or decelerating",
					"Lock all keyframe position channels to prevent spatial movement",
				],
				c: 0,
			},
			{
				q: "How should scale keyframes be modified on impact to communicate that a bouncing ball is lighter and more flexible?",
				a: [
					"Increase squash deformation on the impact keyframe (flattening along the impact axis while expanding horizontally), and stretch along the path of action before/after impact",
					"Lock scale values strictly to (1.0, 1.0, 1.0) to maintain rigid geometric symmetry",
					"Scale down the ball's dimensions equally in all directions by 50% upon hitting the ground",
					"Invert the scale values so the ball expands vertically and shrinks horizontally during ground contact",
				],
				c: 0,
			},
			{
				q: "What is the primary operational difference between Forward Kinematics (FK) and Inverse Kinematics (IK) in character posing?",
				a: [
					"In FK, the animator specifies joint angles to compute end-effector positions; in IK, the animator specifies the target end-effector position to compute required joint angles.",
					"In FK, character motion is calculated using physical forces; in IK, motion is keyframed frame-by-frame by hand.",
					"In FK, joints are restricted to 1 Degree-of-Freedom hinges; in IK, joints operate as 3 Degree-of-Freedom gimbals.",
					"In FK, end-effector locations are fixed in space; in IK, joint rotations cannot be modified after rigging.",
				],
				c: 0,
			},
			{
				q: "Why is Inverse Kinematics (IK) computationally more challenging to solve than Forward Kinematics (FK)?",
				a: [
					"IK can yield multiple possible joint angle solutions for a single target position or no solution if the target is out of reach, requiring complex optimization algorithms.",
					"IK requires rendering ray-surface intersections across the entire 3D mesh before computing bone locations.",
					"IK converts vector skeleton transforms into 2D raster point samples, causing spatial aliasing errors.",
					"IK requires manual keyframe placement for every intermediate frame without computer interpolation.",
				],
				c: 0,
			},
			{
				q: "What key similarity is shared between Forward Kinematics and Inverse Kinematics?",
				a: [
					"Both systems operate on hierarchical skeletal chains of joints and links to pose articulated structures for keyframe animation.",
					"Both systems rely on 2D convolution filters to detect spatial intensity boundaries.",
					"Both systems cycle color palette indices over time to simulate physical motion without moving mesh vertices.",
					"Both systems resolve temporal aliasing artifacts by adjusting camera shutter speeds.",
				],
				c: 0,
			},
			{
				q: "In Cyclic Coordinate Descent (CCD) for Inverse Kinematics, in what order are joint axes 1 through 5 evaluated for a robotic arm whose Joint 1 is at the base and Joint 5 is closest to the end-effector?",
				a: [
					"Axis 5 -&gt; Axis 4 -&gt; Axis 3 -&gt; Axis 2 -&gt; Axis 1 (starting closest to the end-effector and moving toward the base)",
					"Axis 1 -&gt; Axis 2 -&gt; Axis 3 -&gt; Axis 4 -&gt; Axis 5 (starting at the base and moving toward the end-effector)",
					"Axis 1 and Axis 5 simultaneously, followed by Axis 2, Axis 3, and Axis 4",
					"In random sequence determined at each solver iteration",
				],
				c: 0,
			},
			{
				q: "In Inverse Kinematics using Cyclic Coordinate Descent (CCD), how many times is each joint evaluated before the solver stops?",
				a: [
					"It repeats iteratively until the end-effector reaches the target, or until a pre-specified maximum iteration limit is reached",
					"Exactly once per skeletal hierarchy chain regardless of target distance",
					"Always exactly 10 times, after which it produces an analytical error",
					"Zero times, because CCD evaluates joint rotations simultaneously in a single matrix pass",
				],
				c: 0,
			},
			{
				q: "For the blue robot arm, what happens to the circled joint (the outermost joint) in the first step of Cyclic Coordinate Descent?",
				a: [
					"The joint rotates to minimize the distance between the end-effector (tip) and the green target point.",
					"The joint moves directly toward the target without rotating.",
					"The joint closest to the base rotates first.",
					"All joints rotate simultaneously toward the target.",
				],
				c: 0,
				i: "./assets/quizimages/lau-gfxfinalpractice/image3.png",
			},
			{
				q: "In the Jacobian method for Inverse Kinematics, what do the 3 rows and N columns of the Jacobian matrix (J) represent for a single end-effector?",
				a: [
					"Rows represent spatial Cartesian coordinates (ex, ey, ez) of the end-effector in 3D world space, and columns represent each of the N joint DOFs (q1, q2, ..., qn)",
					"Rows represent animation frame numbers, and columns represent 2D pixel grid indices",
					"Rows represent joint rotation angles, and columns represent bone material densities",
					"Rows represent light source positions, and columns represent camera FOV angles",
				],
				c: 0,
				i: "./assets/quizimages/lau-gfxfinalpractice/image4.png",
			},
			{
				q: "For the Jacobian method, what do these two lines mean?",
				a: [
					"Calculate the required changes to the joint degrees of freedom using the pseudo-inverse of the Jacobian, then apply those changes by updating the joint positions/angles by a small step.",
					"Calculate the distance to the target, then move the entire arm directly toward it.",
					"Calculate the rotation of the end-effector, then reset all joint angles.",
					"Calculate the current joint positions, then move every joint simultaneously to the target.",
				],
				c: 0,
				i: "./assets/quizimages/lau-gfxfinalpractice/image5.png",
			},
			{
				q: "For Cyclic Coordinate Descent, what happens to this bone structure from this point onwards?",
				a: [
					"Bone 2 rotates first around its joint to minimize the distance between the end-effector and target. Then Bone 1 rotates, and the process repeats.",
					"Bone 1 rotates first, followed by Bone 2.",
					"Both bones rotate simultaneously toward the target.",
					"The bones move independently without changing their joint angles.",
				],
				c: 0,
				i: "./assets/quizimages/lau-gfxfinalpractice/image6.png",
			},

			{
				q: "In the Boids model, what is the primary purpose of the 'Separation' rule?",
				a: [
					"To avoid crowding and prevent collisions with nearby flockmates",
					"To match heading direction and movement speed with nearby flockmates",
					"To steer toward the average center position of nearby flockmates",
					"To push boids away from static environment obstacles",
				],
				c: 0,
			},
			{
				q: "In the Boids model, how does the 'Alignment' rule govern an individual boid's steering?",
				a: [
					"It steers the boid to match its velocity (speed and heading direction) with nearby flockmates",
					"It calculates the shortest path to an external target point in world space",
					"It forces all boids to maintain identical 3D scale transforms across frames",
					"It steers the boid away from the center of mass of the local group",
				],
				c: 0,
			},
			{
				q: "In the Boids model, what is the function of the 'Cohesion' rule?",
				a: [
					"To steer each boid toward the average position (flock center) of its nearby flockmates to keep the group together",
					"To maintain a mandatory minimum distance between adjacent boids to prevent overlapping meshes",
					"To align the local coordinate system of each boid with global world axes",
					"To accelerate boids out of scene boundaries back into view",
				],
				c: 0,
			},
			{
				q: "How does the Seek steering behavior calculate a boid's desired velocity relative to a target?",
				a: [
					"It sets a vector pointing directly from the boid's current position toward the target position at maximum speed",
					"It sets a vector pointing directly away from the target position at maximum speed",
					"It calculates the average velocity of all surrounding boids in the neighborhood",
					"It projects a perpendicular offset vector relative to a 3D path curve",
				],
				c: 0,
			},
			{
				q: "What is the primary difference in desired velocity calculation between Seek and Flee steering behaviors?",
				a: [
					"Seek sets desired velocity toward the target (target - boid position), while Flee sets desired velocity directly away from the target (boid position - target)",
					"Seek uses joint rotation angles, while Flee uses end-effector world coordinates",
					"Seek applies a 2D convolution matrix, while Flee scales luminance contrast",
					"Seek requires global illumination, while Flee uses direct ray casting",
				],
				c: 0,
			},
			{
				q: "How does the Arrival steering behavior modify a boid's desired velocity as it approaches a target point?",
				a: [
					"It scales desired speed down proportionally to the remaining distance once inside a slowing radius, enabling a smooth stop at the target",
					"It maintains maximum speed through the target and reverses direction immediately after passing it",
					"It pushes the boid away at maximum speed whenever the target is within a 3-meter boundary",
					"It matches the average velocity vector of all nearby flockmates to maintain group formation",
				],
				c: 0,
			},
			{
				q: "How does the Path Following steering behavior determine whether a boid needs to apply a steering force?",
				a: [
					"It predicts the boid's future position, projects it onto the path spine, and applies a Seek force if the projected point strays outside the path corridor radius",
					"It locks the boid's transform strictly to a spline curve parameter t, preventing any lateral deviation",
					"It applies a constant Flee vector away from all path waypoints to avoid environmental collisions",
					"It calculates the Jacobian inverse matrix of the boid's local skeletal chain at every frame",
				],
				c: 0,
			},
			{
				q: "What underlying basic steering behavior is triggered when a boid strays outside its path boundary during Path Following?",
				a: [
					"Seek (directed toward a target point projected further ahead along the path spine)",
					"Flee (directed away from the center of mass of nearby flockmates)",
					"Obstacle Avoidance (producing outward repelling vectors from static geometry)",
					"Forward Kinematics (evaluating joint rotation angles explicitly)",
				],
				c: 0,
			},
			{
				q: "What are the primary inputs required by a Ray Casting rendering function?",
				a: [
					"A 3D scene (containing a camera, light sources, and surface geometry) along with target image dimensions (width and height)",
					"A 2D raster bitmap, a 3x3 Gaussian convolution matrix, and a color gradient palette",
					"An articulated skeleton hierarchy, joint rotation angles, and end-effector target positions",
					"A set of keyframe splines, squash and stretch scale factors, and boid neighborhood radii",
				],
				c: 0,
			},
			{
				q: "What is the primary output generated by a Ray Casting algorithm?",
				a: [
					"A 2D image where each pixel stores the radiance computed at the first ray-surface intersection point in the 3D scene",
					"A 3D polygonal mesh generated by subdividing coarse control cages",
					"A list of joint rotation increments derived from a Jacobian inverse solver",
					"A 1D array of velocity steering vectors for crowd boids",
				],
				c: 0,
			},
			{
				q: "Geometrically on a continuous View Plane, how many mathematical points P exist versus computationally during digital Ray Casting?",
				a: [
					"Infinitely many points geometrically on a continuous plane, but exactly width x height discrete sample points P when discretized into a digital pixel grid",
					"Exactly 256 points geometrically, and infinitely many points when rendered to a digital pixel grid",
					"Always exactly 4 points P corresponding strictly to the four corners of the camera frustum",
					"Zero points P, because light rays intersect scene primitives directly without passing through a view plane",
				],
				c: 0,
			},
			{
				q: "In the 3D parametric ray equation P = P0 + tV, what does the parameter 't' represent?",
				a: [
					"A scalar parameter representing distance along direction vector V from origin P0 to point P",
					"The 3D Cartesian coordinates of the virtual camera lens center",
					"The color intensity value of the background environment map",
					"The 2D pixel index along the height of the target view plane",
				],
				c: 0,
			},
			{
				q: "Why are Ray-Triangle intersection tests essential in 3D ray casting and ray tracing?",
				a: [
					"Because triangles are the primary geometric primitive for complex 3D meshes, and finding the closest triangle intersection identifies the visible surface at a pixel",
					"Because triangles convert 3D vertex coordinates into 2D raster pixels without evaluating light source radiance",
					"Because testing triangles eliminates the need for bounding volume hierarchy acceleration structures",
					"Because triangles automatically enforce joint rotation limits in character inverse kinematics",
				],
				c: 0,
			},
			{
				q: "When a ray does not intersect a simple bounding volume, skipping the intersection tests for all objects contained inside that volume makes the ray tracing computation:",
				a: [
					"Faster, because it immediately prunes expensive ray-primitive intersection tests for all enclosed objects",
					"Slower, because bounding volume tests add algorithmic overhead without eliminating candidate primitives",
					"Neither faster nor slower, because bounding volumes are only used for camera view plane projections",
					"Slower, because it requires re-evaluating joint rotation angles across the entire scene graph",
				],
				c: 0,
			},
			{
				q: "How does a Bounding Volume Hierarchy (BVH) organize bounding volumes across a scene graph?",
				a: [
					"It arranges bounding volumes in a tree hierarchy where the bounding volume of an interior node contains all of its child nodes",
					"It partitions 3D space into a uniform grid of fixed-size cubic cells",
					"It projects all mesh geometry onto a flat 2D view plane without parent-child nodes",
					"It sorts surface primitives strictly by their material transparency coefficients",
				],
				c: 0,
			},
			{
				q: "Why does hierarchical bounding volume traversal accelerate ray-scene intersection testing?",
				a: [
					"If a ray misses a parent node's bounding volume, the algorithm can skip testing all child primitives inside that branch",
					"It replaces 3D vector equations with 2D convolution matrix multiplication",
					"It forces all secondary shadow rays to evaluate at a fixed constant speed",
					"It locks all camera frustum angles to prevent spatial aliasing distortions",
				],
				c: 0,
			},
			{
				q: "If a ray intersects the bounding box of node 3 in a Bounding Volume Hierarchy, what do we do?",
				a: [
					"Ignore node 3 because the ray has already intersected its bounding box.",
					"Test the bounding boxes of node 3's children (D, E, and F), then test the actual objects in any intersected leaf nodes.",
					"Immediately test every object in the entire scene.",
					"Stop tracing the ray because an intersection has been found.",
				],
				c: 1,
				i: "./assets/quizimages/lau-gfxfinalpractice/image7.png",
			},
			{
				q: "For the Uniform Grid and ray in the figure, which objects do we not need to perform ray intersection with?",
				a: ["A and B", "D, E, and F", "A, D, and E", "B, C, and F"],
				c: 1,
				i: "./assets/quizimages/lau-gfxfinalpractice/image8.png",
			},
			{
				q: "In the figure with the red rectangle and blue circle, explain why the grid is split up this way.",
				a: [
					"To create smaller cells around objects and larger cells in empty areas, reducing unnecessary intersection tests.",
					"To make every grid cell the same size.",
					"To ensure rays intersect every object in the scene.",
					"To increase the number of intersection tests performed.",
				],
				c: 0,
				i: "./assets/quizimages/lau-gfxfinalpractice/image9.png",
			},
			{
				q: "What does the bottom part of the fraction do in the lighting formula?",
				a: [
					"Controls how much light intensity decreases with distance from the light source through constant, linear, and quadratic attenuation.",
					"Controls the direction the light travels.",
					"Determines how reflective the object's surface is.",
					"Controls the angle at which light reflects toward the viewer.",
				],
				c: 0,
				i: "./assets/quizimages/lau-gfxfinalpractice/image10.png",
			},
			{
				q: "For a Spot Light, why do we take the dot product of vectors D and L?",
				a: [
					"To calculate the distance between the light source and the object.",
					"To determine how closely the light's direction aligns with the direction toward the object, controlling spotlight falloff.",
					"To determine how much light reflects off the object's surface.",
					"To calculate the angle between the viewer and the reflected light.",
				],
				c: 1,
				i: "./assets/quizimages/lau-gfxfinalpractice/image11.png",
			},
			{
				q: "For the specular component of Phong's model, what is the effect of taking the dot product of vectors V and R?",
				a: [
					"Determines how much light is absorbed by the surface.",
					"Calculates the distance between the viewer and the object.",
					"Measures how closely the viewer's direction aligns with the reflected light direction, controlling specular brightness.",
					"Determines the direction of the light source.",
				],
				c: 2,
				i: "./assets/quizimages/lau-gfxfinalpractice/image12.png",
			},
			{
				q: "In a 3D mesh of an indoor room scene, which polygon surface would have a non-zero Emission component (IE) in its illumination calculation?",
				a: [
					"A polygon belonging to a ceiling light fixture panel or light bulb emitting light directly into the room",
					"A polygon belonging to a wooden desk surface reflecting diffuse light from an overhead lamp",
					"A polygon belonging to a glass mirror reflecting sharp specular highlights",
					"A polygon belonging to a carpeted floor receiving indirect ambient light",
				],
				c: 0,
			},
			{
				q: "If there are X number of light sources, how many diffuse component terms do we compute? How many ambient terms do we compute?",
				a: [
					"X diffuse terms and X ambient terms.",
					"1 diffuse term and X ambient terms.",
					"X diffuse terms and 1 ambient term.",
					"1 diffuse term and 1 ambient term.",
				],
				c: 2,
				i: "./assets/quizimages/lau-gfxfinalpractice/image13.png",
			},
			{
				q: "If there are X number of light sources, how many diffuse component terms do we compute? How many ambient terms do we compute?",
				a: [
					"X diffuse terms and X ambient terms.",
					"1 diffuse term and X ambient terms.",
					"X diffuse terms and 1 ambient term.",
					"1 diffuse term and 1 ambient term.",
				],
				c: 2,
				i: "./assets/quizimages/lau-gfxfinalpractice/image14.png",
			},
		],
	},
	SocIndi: {
		review2: {
			"CHAPTER 5": [
				{
					q: "What does technological diffusion refer to?",
					a: [
						"The process through which technologies spread from their original sources to other settings",
						"The process through which technologies become increasingly complex within their original industries",
						"The process through which technologies are replaced by newer systems in established markets",
						"The process through which technologies become restricted to their original countries of development",
					],
					c: 0,
				},
				{
					q: "Why is the exchange of foreign technologies important to technological advancement?",
					a: [
						"It allows countries to eliminate the need for domestic research and development",
						"It provides ideas, tools, and materials that can support further technological development",
						"It allows countries to replace their existing industries with imported manufacturing systems",
						"It prevents domestic industries from developing competing technological alternatives",
					],
					c: 1,
				},
				{
					q: "How did the adoption of Chinese inventions contribute to European technological development?",
					a: [
						"It allowed European countries to eliminate their dependence on agricultural production",
						"It encouraged European countries to abandon existing manufacturing techniques",
						"It provided technologies that supported navigation, communication, and military development",
						"It allowed European countries to restrict the movement of technological knowledge",
					],
					c: 2,
				},
				{
					q: "What contributed to China's historical reluctance to adopt foreign technologies?",
					a: [
						"A shortage of domestic resources made foreign equipment difficult to maintain",
						"Foreign technologies were generally considered too expensive for Chinese industries",
						"Domestic industries lacked the organizational structures needed to manufacture imported goods",
						"A belief in China's own cultural and technological superiority discouraged foreign influences",
					],
					c: 3,
				},
				{
					q: "What characterized Japan's approach to technological development following the Meiji Restoration?",
					a: [
						"Importing foreign technologies and improving them through domestic industrial experience",
						"Rejecting foreign machinery and concentrating exclusively on traditional production methods",
						"Limiting industrial development until domestic inventions replaced foreign manufacturing systems",
						"Purchasing foreign products without developing the skills needed to manufacture them",
					],
					c: 0,
				},
				{
					q: "How did Samuel Slater contribute to early American industrialization?",
					a: [
						"He introduced European railway systems and established American transportation networks",
						"He used knowledge acquired in England to establish a mechanized spinning factory",
						"He developed the first American electrical generator using imported European machinery",
						"He introduced automated steel production through the transfer of Japanese manufacturing methods",
					],
					c: 1,
				},
				{
					q: "Why can the movement of people contribute significantly to technological diffusion?",
					a: [
						"Immigrants generally replace the need for imported machinery and industrial materials",
						"Workers moving abroad prevent technological knowledge from remaining within one country",
						"People carry specialized knowledge and practical skills that can support development elsewhere",
						"The movement of workers allows foreign governments to control domestic industrial production",
					],
					c: 2,
				},
				{
					q: "Why is copying an existing technology often more difficult than it initially appears?",
					a: [
						"The original technology must always be redesigned to meet international patent requirements",
						"Imported technologies cannot operate without the original manufacturer's involvement",
						"Foreign technologies generally require completely different materials in every country",
						"Successful copying requires complementary knowledge, skills, and supporting technological systems",
					],
					c: 3,
				},
				{
					q: "What does the concept of technological leapfrogging describe?",
					a: [
						"Skipping certain stages of development by adopting more advanced existing technologies",
						"Replacing advanced technologies with older systems that require fewer financial resources",
						"Developing technologies independently without relying on previous technological achievements",
						"Transferring manufacturing operations abroad before establishing domestic industries",
					],
					c: 0,
				},
				{
					q: "What is required for a country to make effective use of imported technologies?",
					a: [
						"A complete separation between domestic industries and foreign technical organizations",
						"A sufficiently developed domestic workforce with the skills to operate and adapt technologies",
						"An exclusive dependence on foreign engineers to maintain imported production equipment",
						"A restriction on domestic research to prevent modifications to imported technologies",
					],
					c: 1,
				},
				{
					q: "What does technological adaptation involve during the diffusion process?",
					a: [
						"Replacing imported technologies with entirely unrelated domestic inventions",
						"Preserving the original technology without changing its operation or intended purpose",
						"Modifying technologies to accommodate different conditions, materials, or requirements",
						"Restricting technological improvements until the original invention becomes outdated",
					],
					c: 2,
				},
				{
					q: "How does the historical development of European gunpowder weapons demonstrate technological adaptation?",
					a: [
						"Europeans abandoned gunpowder after discovering that its original applications were ineffective",
						"Europeans adopted Chinese fireworks without making changes to their intended applications",
						"Europeans developed gunpowder independently without receiving knowledge from other civilizations",
						"Europeans transformed an imported technology into increasingly powerful military weapons",
					],
					c: 3,
				},
				{
					q: "What lesson does the development of Japan's steel industry illustrate?",
					a: [
						"Successful technology transfer requires combining imported expertise with domestic capabilities",
						"Industrial development depends primarily on purchasing foreign equipment without modification",
						"Imported production techniques are generally more effective than locally developed alternatives",
						"Foreign technical assistance prevents domestic workers from developing specialized expertise",
					],
					c: 0,
				},
				{
					q: "Why did some early Japanese attempts to manufacture steel using foreign expertise fail?",
					a: [
						"Japanese manufacturers refused to purchase the machinery required for modern steel production",
						"Foreign experts did not adequately account for the characteristics of Japanese coal and iron ore",
						"Japanese workers lacked access to imported technical publications describing steel production",
						"Domestic industries attempted to manufacture steel without using imported production techniques",
					],
					c: 1,
				},
				{
					q: "What is the primary purpose of appropriate technology?",
					a: [
						"To introduce the most sophisticated industrial equipment available in developed countries",
						"To maximize the replacement of human workers through capital-intensive production systems",
						"To select technologies that suit the economic, social, and environmental conditions of a society",
						"To standardize manufacturing methods regardless of differences between developing countries",
					],
					c: 2,
				},
				{
					q: "Why might advanced labor-saving technologies be unsuitable for poorer countries?",
					a: [
						"They generally require workers to possess fewer technical and organizational skills",
						"They prevent developing countries from participating in international trade agreements",
						"They eliminate the possibility of improving existing domestic manufacturing industries",
						"They may require substantial capital while reducing employment opportunities for abundant workers",
					],
					c: 3,
				},
				{
					q: "What problem occurred when large tractors were introduced into certain regions of Pakistan?",
					a: [
						"Farm laborers were displaced without substantial improvements in agricultural productivity",
						"Agricultural production increased while the demand for imported machinery declined",
						"Farm owners were unable to replace traditional farming methods with mechanized equipment",
						"Rural employment expanded while the availability of agricultural land decreased",
					],
					c: 0,
				},
				{
					q: "Why is selecting technology solely to maximize employment potentially problematic?",
					a: [
						"Labor-intensive technologies always require more advanced machinery than automated alternatives",
						"Higher production costs can reduce affordability, sales, and employment elsewhere in the economy",
						"Employing additional workers necessarily decreases the quality of every manufactured product",
						"Technologies that employ more workers generally prevent businesses from expanding production",
					],
					c: 1,
				},
				{
					q: "How can powerful organizations influence the selection of technologies in developing countries?",
					a: [
						"By eliminating the influence of international economic relationships on domestic industries",
						"By ensuring that domestic communities independently determine all technological investments",
						"By using their financial and institutional influence to favor particular technological choices",
						"By preventing multinational corporations from participating in technological development",
					],
					c: 2,
				},
				{
					q: "What does the theory of cultural lag describe?",
					a: [
						"The tendency for technologies to become less advanced when transferred between countries",
						"The tendency for traditional industries to disappear before replacement technologies become available",
						"The tendency for cultural practices to develop independently of economic and technological changes",
						"The tendency for social values, habits, and institutions to change more slowly than technology",
					],
					c: 3,
				},
				{
					q: "Why can cultural lag create difficulties when new technologies become widespread?",
					a: [
						"Existing laws, values, and social practices may not adequately address the new circumstances",
						"Technological innovations immediately eliminate the cultural practices of previous generations",
						"Social institutions generally develop faster than technologies and prevent their continued adoption",
						"New technologies prevent societies from maintaining their existing legal and political structures",
					],
					c: 0,
				},
				{
					q: "What does cultural convergence refer to in relation to globalization?",
					a: [
						"The preservation of completely separate cultural identities through technological isolation",
						"The increasing similarity of cultural practices and lifestyles across different societies",
						"The replacement of international communication with locally developed media systems",
						"The elimination of technological differences between developed and developing economies",
					],
					c: 1,
				},
				{
					q: "Why does technological globalization not necessarily produce complete cultural convergence?",
					a: [
						"Technological systems cannot transfer information between societies with different traditions",
						"International trade generally prevents the adoption of foreign cultural practices",
						"Local traditions, identities, and institutions can resist or modify external influences",
						"Technological innovations generally become less accessible as international communication expands",
					],
					c: 2,
				},
				{
					q: "What is meant by cultural fragmentation in the context of globalization?",
					a: [
						"The complete disappearance of local identities through the expansion of international markets",
						"The replacement of cultural differences with a single internationally accepted system",
						"The elimination of local traditions through the standardization of consumer technologies",
						"The persistence or emergence of distinct cultural identities despite increasing global connections",
					],
					c: 3,
				},
				{
					q: "How can the patent system encourage technological innovation while also restricting diffusion?",
					a: [
						"It rewards inventors with exclusive rights while limiting unauthorized use of their inventions",
						"It allows every organization to freely reproduce inventions while eliminating ownership claims",
						"It prevents inventors from disclosing their designs while guaranteeing unrestricted technological access",
						"It transfers ownership of inventions to governments while preventing private technological development",
					],
					c: 0,
				},
			],
			"CHAPTER 12": [
				{
					q: "What was the original purpose of ARPANET?",
					a: [
						"To provide commercial businesses with a worldwide electronic marketplace",
						"To facilitate communication between defense and university research laboratories",
						"To establish a public network for distributing entertainment and digital media",
						"To connect personal computers through a centralized international communication system",
					],
					c: 1,
				},
				{
					q: "Which organization sponsored the development of ARPANET?",
					a: [
						"The National Science Foundation's Computer Science Network",
						"The European Organization for Nuclear Research",
						"The United States Department of Defense's Advanced Research Projects Agency",
						"The United States Federal Communications Commission's telecommunications division",
					],
					c: 2,
				},
				{
					q: "What was an important advantage of packet switching in computer communications?",
					a: [
						"It allowed information to be transmitted only through a permanently established connection",
						"It required every message to travel through a single centralized communication server",
						"It prevented communication networks from exchanging information with other systems",
						"It allowed information to travel through different routes rather than depending on one pathway",
					],
					c: 3,
				},
				{
					q: "Why was the development of TCP important to the expansion of computer networks?",
					a: [
						"It helped provide efficient methods for routing and transmitting digital information",
						"It allowed computer networks to operate without exchanging information between systems",
						"It restricted access to network resources through centralized commercial ownership",
						"It replaced digital communication with traditional telephone-based transmission methods",
					],
					c: 0,
				},
				{
					q: "What was Tim Berners-Lee's major contribution to the development of the Internet?",
					a: [
						"He established the original military network used to connect defense laboratories",
						"He developed the World Wide Web using technologies that allowed linked information to be accessed",
						"He created the first commercial social networking platform for personal communications",
						"He introduced the original system for transmitting electronic messages between universities",
					],
					c: 1,
				},
				{
					q: "Why was CERN's decision not to patent the underlying technology of the World Wide Web significant?",
					a: [
						"It allowed CERN to maintain exclusive control over all websites and network services",
						"It required commercial organizations to purchase licenses before creating websites",
						"It removed major restrictions that could have limited participation in the developing web",
						"It prevented private organizations from developing competing internet communication systems",
					],
					c: 2,
				},
				{
					q: "What does e-commerce refer to?",
					a: [
						"The use of electronic systems to manufacture products within industrial facilities",
						"The use of computer networks to monitor employees and coordinate workplace activities",
						"The use of digital technologies to manage government records and public institutions",
						"The buying and selling of goods and services through electronic networks",
					],
					c: 3,
				},
				{
					q: "Why does successful e-commerce require more than simply having internet access?",
					a: [
						"It also depends on payment systems, security measures, inventory handling, and delivery infrastructure",
						"It requires businesses to replace their existing transportation systems with digital communication networks",
						"It depends primarily on customers having access to specialized manufacturing and programming equipment",
						"It requires online retailers to maintain their own independent telecommunications infrastructure",
					],
					c: 0,
				},
				{
					q: "What is net neutrality?",
					a: [
						"The requirement that internet users purchase access from multiple competing service providers",
						"The expectation that internet content remains accessible without discriminatory treatment by providers",
						"The requirement that internet service providers prioritize websites based on their commercial relationships",
						"The expectation that governments maintain exclusive control over all internet communication systems",
					],
					c: 1,
				},
				{
					q: "What could happen if an internet service provider violates the principles of net neutrality?",
					a: [
						"Users would automatically receive unrestricted access to every competing internet service",
						"Websites would become independent of the communication infrastructure used to access them",
						"The provider could favor selected websites while restricting access to competing services",
						"Internet users would become responsible for maintaining the physical network infrastructure",
					],
					c: 2,
				},
				{
					q: "What does the term walled garden describe in the context of internet access?",
					a: [
						"An internet system where users are required to communicate through encrypted private networks",
						"A network that allows users to access websites without commercial or organizational restrictions",
						"A communication system that prevents websites from collecting information about their visitors",
						"A controlled online environment where users primarily access selected services and content",
					],
					c: 3,
				},
				{
					q: "What is the network effect?",
					a: [
						"The increasing value of a communication network as additional people and organizations join it",
						"The decreasing value of communication networks as the number of connected users increases",
						"The tendency for communication systems to become less useful as more services become available",
						"The ability of individual devices to operate without connecting to other network participants",
					],
					c: 0,
				},
				{
					q: "How does positive feedback contribute to the growth of social networking platforms?",
					a: [
						"Existing users discourage additional participants by increasing competition within the network",
						"Additional users increase network value, encouraging even more people to participate",
						"The expansion of a network reduces the number of connections available to existing users",
						"Growing networks become increasingly dependent on limiting participation to established members",
					],
					c: 1,
				},
				{
					q: "Why did social networking platforms become so valuable as their user populations expanded?",
					a: [
						"Their growth allowed them to eliminate the need for internet service providers",
						"Their larger populations made individual communication networks less dependent on connectivity",
						"Their increasing membership created opportunities to connect with much larger numbers of people",
						"Their expansion allowed them to replace existing forms of communication and social interaction",
					],
					c: 2,
				},
				{
					q: "What is one important difference between social networking platforms and traditional communication systems?",
					a: [
						"Social networking platforms require physical proximity between participants to exchange information",
						"Traditional communication systems allow unlimited participation without requiring network infrastructure",
						"Traditional communication systems generally provide more interactive forms of communication than social media",
						"Digital social networks can connect enormous numbers of users through rapidly expanding online communities",
					],
					c: 3,
				},
				{
					q: "What is meant by the Age of Continuous Connection?",
					a: [
						"A period in which mobile devices allow people to remain connected and communicate almost constantly",
						"A period in which communication technologies are restricted to scheduled workplace activities",
						"A period in which internet connections are primarily available through stationary computer systems",
						"A period in which digital communication replaces the need for all face-to-face interactions",
					],
					c: 0,
				},
				{
					q: "How have smartphones changed the way people interact with internet-based services?",
					a: [
						"They have restricted internet activities to communication and basic telephone functions",
						"They have expanded access to applications, navigation, social networking, and digital services",
						"They have eliminated the need for software applications and specialized online platforms",
						"They have transferred most internet activities from mobile devices to stationary computers",
					],
					c: 1,
				},
				{
					q: "How have mobile phones contributed to communication in developing countries?",
					a: [
						"They have required communities to construct expensive wired telephone infrastructure",
						"They have replaced local economic activities with internationally managed communication services",
						"They have provided communication access without requiring extensive traditional telephone networks",
						"They have eliminated the need for local businesses to exchange information with customers",
					],
					c: 2,
				},
				{
					q: "How can mobile phones support economic activities in poorer regions?",
					a: [
						"By replacing local markets with centralized international manufacturing organizations",
						"By preventing workers and farmers from receiving information from external sources",
						"By restricting financial transactions to traditional banking institutions and physical locations",
						"By helping farmers obtain market information and allowing users to conduct mobile financial transactions",
					],
					c: 3,
				},
				{
					q: "How can social media contribute to the organization of social movements?",
					a: [
						"By helping individuals communicate grievances, establish group identities, and coordinate collective actions",
						"By eliminating the need for shared political interests among members of a social movement",
						"By transferring responsibility for political organization entirely to commercial technology companies",
						"By restricting communication between individuals who participate in different social networks",
					],
					c: 0,
				},
				{
					q: "What role did social media play during the Arab Spring in Egypt?",
					a: [
						"It independently created the political dissatisfaction that caused the existing government to collapse",
						"It helped protesters share information, organize demonstrations, and communicate their grievances",
						"It replaced political organizations and traditional opposition movements with online commercial groups",
						"It prevented government authorities from monitoring the activities of political opponents",
					],
					c: 1,
				},
				{
					q: "Why is it inaccurate to describe social media as an independent cause of political revolutions?",
					a: [
						"Social media cannot transmit information between people who have different political opinions",
						"Online communication systems generally prevent individuals from developing shared political interests",
						"Existing political, economic, and social grievances provide important conditions for collective action",
						"Political revolutions generally occur before communication technologies become widely available",
					],
					c: 2,
				},
				{
					q: "How can authoritarian governments use digital communication technologies?",
					a: [
						"By eliminating the ability of citizens to exchange information through private communication networks",
						"By preventing government agencies from accessing information shared through online platforms",
						"By guaranteeing that political opponents can communicate without being identified or monitored",
						"By monitoring dissidents, censoring information, and spreading misleading material about opponents",
					],
					c: 3,
				},
				{
					q: "What does the digital divide refer to?",
					a: [
						"The inequalities between individuals and communities in access to and effective use of digital technologies",
						"The differences between organizations that manufacture computers and those that manufacture smartphones",
						"The separation between traditional communication systems and modern digital entertainment platforms",
						"The differences between countries that develop software and those that manufacture electronic equipment",
					],
					c: 0,
				},
				{
					q: "Why does widespread internet availability not necessarily eliminate social inequality?",
					a: [
						"Internet access automatically provides every individual with identical economic opportunities",
						"Differences in income, geography, and digital skills continue to influence access and effective usage",
						"Digital technologies prevent disadvantaged communities from participating in educational activities",
						"Internet infrastructure generally distributes information equally regardless of social circumstances",
					],
					c: 1,
				},
			],
			"CHAPTER 13": [
				{
					q: "How did industrialization change the organization of production?",
					a: [
						"It replaced large-scale production with smaller workshops operated by independent craftsmen",
						"It introduced large factories where machinery and coordinated labor supported mass production",
						"It eliminated the need for specialized workers by returning production to household environments",
						"It transferred manufacturing activities from centralized factories to independent agricultural communities",
					],
					c: 1,
				},
				{
					q: "Why was the introduction of new energy sources important to industrial production?",
					a: [
						"It allowed manufacturers to eliminate the need for mechanical equipment and specialized workers",
						"It reduced the amount of production that could be completed within a working day",
						"It allowed industrial machinery to increase production while reducing certain physical labor requirements",
						"It encouraged businesses to replace large manufacturing facilities with smaller production workshops",
					],
					c: 2,
				},
				{
					q: "What role did water turbines play in the development of industrial production?",
					a: [
						"They provided more powerful sources of mechanical energy than traditional water wheels",
						"They replaced the need for industrial machinery by generating electricity for individual households",
						"They allowed factories to operate independently of rivers and other sources of moving water",
						"They introduced the first systems for automatically controlling the speed of manufacturing equipment",
					],
					c: 0,
				},
				{
					q: "What improvement did James Watt introduce to the steam engine?",
					a: [
						"He developed the first automated system for assembling identical industrial components",
						"He introduced a mechanism that converted electrical energy directly into mechanical power",
						"He developed a water turbine that eliminated the need for steam-powered machinery",
						"He improved steam engine efficiency through the introduction of a separate condenser",
					],
					c: 3,
				},
				{
					q: "Why were machine tools important to the development of industrial manufacturing?",
					a: [
						"They allowed individual craftsmen to manufacture products without relying on mechanical assistance",
						"They made it possible to produce large quantities of identical components more efficiently",
						"They eliminated the need for standardized measurements in industrial manufacturing operations",
						"They allowed factories to replace specialized production equipment with general-purpose hand tools",
					],
					c: 1,
				},
				{
					q: "How did the factory system change the relationship between workers and employers?",
					a: [
						"Workers became increasingly independent producers who controlled their own manufacturing equipment",
						"Workers gained ownership of the machinery and facilities used in industrial production",
						"Workers increasingly became employees who depended on businesses for their tools and workplaces",
						"Workers returned to household production while employers became responsible for distributing finished goods",
					],
					c: 2,
				},
				{
					q: "Why did industrial factories require new methods of organizational management?",
					a: [
						"Large numbers of employees needed to be coordinated through schedules, rules, and managerial supervision",
						"Independent craftsmen needed greater flexibility to determine their own production schedules",
						"Industrial workers required fewer organizational structures because machinery controlled every activity",
						"Manufacturing businesses needed to eliminate communication between different production departments",
					],
					c: 0,
				},
				{
					q: "Why did industrial machinery contribute to more strictly scheduled working hours?",
					a: [
						"Machinery required workers to complete their tasks independently of production schedules",
						"Industrial machines could only operate during daylight hours because of their energy requirements",
						"Factory owners generally preferred production schedules based on traditional agricultural working patterns",
						"Expensive machinery needed to operate regularly so that businesses could use their investments efficiently",
					],
					c: 3,
				},
				{
					q: "How did the development of railroads influence the measurement of time?",
					a: [
						"It encouraged communities to maintain separate local times based on their geographic positions",
						"It increased the importance of standardized schedules and contributed to the establishment of standard time zones",
						"It eliminated the need for accurate clocks because railway operations became increasingly automated",
						"It allowed industrial workers to determine their working hours independently of transportation schedules",
					],
					c: 1,
				},
				{
					q: "What is meant by machine-paced labor?",
					a: [
						"A production arrangement where workers determine their own schedules and production speeds",
						"A working arrangement where employees alternate between manual tasks and independent production activities",
						"A production arrangement where machinery determines the speed and timing of workers' activities",
						"A working arrangement where employees operate machinery without following standardized production procedures",
					],
					c: 2,
				},
				{
					q: "Why did many industrial occupations require relatively few specialized skills from individual workers?",
					a: [
						"Machines increasingly embodied technical skills that previously had to be performed by individual workers",
						"Industrial businesses generally stopped introducing specialized machinery into their production facilities",
						"Workers became responsible for designing and manufacturing every component of their products",
						"Factory production relied increasingly on employees performing complete manufacturing processes independently",
					],
					c: 0,
				},
				{
					q: "How did the factory system affect worker autonomy?",
					a: [
						"It increased worker independence by allowing employees to control production machinery",
						"It encouraged workers to determine their own production schedules and task assignments",
						"It transferred responsibility for workplace organization from managers to individual craftsmen",
						"It often reduced independence by placing workers under strict supervision and machine-controlled schedules",
					],
					c: 3,
				},
				{
					q: "Why did some employers prefer centralized factory production over the domestic putting-out system?",
					a: [
						"It allowed workers to avoid standardized production schedules and managerial supervision",
						"It provided greater opportunities to supervise workers and control production quality and timing",
						"It eliminated the need for businesses to supply raw materials and production equipment",
						"It allowed employees to retain greater control over the distribution of finished products",
					],
					c: 1,
				},
				{
					q: "Why were industrial technologies sometimes developed to satisfy management interests rather than simply improve productivity?",
					a: [
						"Employers wanted workers to become more independent and less dependent on centralized organizations",
						"Managers wanted to transfer all responsibility for production decisions to skilled employees",
						"Machinery offered a way to regulate worker behavior and production without relying exclusively on supervision",
						"Factory owners wanted to eliminate standardized procedures and return to traditional craft production",
					],
					c: 2,
				},
				{
					q: "What is the division of labor in industrial production?",
					a: [
						"Breaking production into specialized tasks performed by different workers",
						"Assigning complete manufacturing processes to individual employees with different responsibilities",
						"Separating industrial production from the organizations responsible for distributing finished goods",
						"Dividing factory operations between independent businesses that manufacture identical products",
					],
					c: 0,
				},
				{
					q: "Why can the division of labor benefit industrial management?",
					a: [
						"It allows skilled workers to control every stage of production without managerial involvement",
						"It eliminates the need for coordinating specialized manufacturing operations",
						"It increases the amount of training required before workers can perform basic production tasks",
						"It allows businesses to assign simpler tasks to less expensive workers and maintain managerial control",
					],
					c: 3,
				},
				{
					q: "What is the assembly line?",
					a: [
						"A production system where workers manufacture complete products independently at individual workstations",
						"A production system where products move through stations as workers perform specialized, repetitive operations",
						"A production system where machinery performs all manufacturing activities without human involvement",
						"A production system where employees rotate between unrelated manufacturing departments throughout the day",
					],
					c: 1,
				},
				{
					q: "How did Henry Ford's introduction of the moving assembly line affect automobile production?",
					a: [
						"It increased manufacturing costs by requiring highly skilled craftsmen to assemble complete vehicles",
						"It reduced production capacity by introducing additional stages of inspection between manufacturing tasks",
						"It reduced manufacturing time and costs by dividing automobile assembly into specialized operations",
						"It eliminated the need for standardized automobile components by encouraging individual customization",
					],
					c: 2,
				},
				{
					q: "What is scientific management?",
					a: [
						"An approach that uses systematic planning and measurement to organize and control workers' activities",
						"An approach that allows employees to determine production methods through individual experience",
						"An approach that eliminates managerial involvement by allowing machinery to organize industrial production",
						"An approach that encourages workers to develop independent production schedules and specialized techniques",
					],
					c: 0,
				},
				{
					q: "What was Frederick Taylor's primary objective in developing scientific management?",
					a: [
						"To increase worker independence by allowing employees to control their production procedures",
						"To eliminate the distinction between managers responsible for planning and workers performing tasks",
						"To encourage employees to develop their own methods for organizing industrial production",
						"To improve efficiency by having management determine the precise methods and timing of work",
					],
					c: 3,
				},
				{
					q: "What did Taylor mean by removing brain work from the shop floor?",
					a: [
						"Workers should receive additional technical training to independently redesign production equipment",
						"Planning and decision-making should be centralized in management rather than left to individual workers",
						"Workers should be responsible for developing production instructions without managerial supervision",
						"Manufacturing operations should be organized so that employees no longer need specialized machinery",
					],
					c: 1,
				},
				{
					q: "Why can completely deskilling industrial workers be harmful to businesses?",
					a: [
						"It increases the number of employees needed to perform standardized manufacturing operations",
						"It prevents businesses from introducing new technologies into existing production facilities",
						"It removes valuable practical knowledge that workers need to identify and resolve production problems",
						"It requires managers to transfer all manufacturing responsibilities to external engineering organizations",
					],
					c: 2,
				},
				{
					q: "Why might modern manufacturing require greater worker flexibility than traditional mass production?",
					a: [
						"Customized products and changing production requirements often demand specialized knowledge and problem-solving",
						"Standardized manufacturing has become impossible because industrial machinery cannot produce identical products",
						"Modern manufacturing generally relies on workers performing fewer specialized tasks under stricter supervision",
						"Industrial businesses have eliminated the need for technical knowledge through increasingly simple machinery",
					],
					c: 0,
				},
				{
					q: "How can workplace technologies affect white-collar employees?",
					a: [
						"They generally eliminate the need for managers to monitor employees' work activities",
						"They prevent office workers from accessing information previously restricted to senior management",
						"They ensure that technological improvements produce identical working conditions for all employees",
						"They can expand access to information while also increasing workplace monitoring and supervision",
					],
					c: 3,
				},
				{
					q: "What is telework?",
					a: [
						"A working arrangement where employees perform their duties exclusively within centralized industrial facilities",
						"A working arrangement where employees use communication technologies to perform work away from conventional workplaces",
						"A working arrangement where independent contractors manufacture products using employer-provided factory equipment",
						"A working arrangement where employees rotate between different physical departments within an organization",
					],
					c: 1,
				},
			],
			"CHAPTER 16": [
				{
					q: "What was the original purpose of ARPANET?",
					a: [
						"To provide commercial businesses with a worldwide electronic marketplace",
						"To facilitate communication between defense and university research laboratories",
						"To establish a public network for distributing entertainment and digital media",
						"To connect personal computers through a centralized international communication system",
					],
					c: 1,
				},
				{
					q: "Which organization sponsored the development of ARPANET?",
					a: [
						"The National Science Foundation's Computer Science Network",
						"The European Organization for Nuclear Research",
						"The United States Department of Defense's Advanced Research Projects Agency",
						"The United States Federal Communications Commission's telecommunications division",
					],
					c: 2,
				},
				{
					q: "What was an important advantage of packet switching in computer communications?",
					a: [
						"It allowed information to be transmitted only through a permanently established connection",
						"It required every message to travel through a single centralized communication server",
						"It prevented communication networks from exchanging information with other systems",
						"It allowed information to travel through different routes rather than depending on one pathway",
					],
					c: 3,
				},
				{
					q: "Why was the development of TCP important to the expansion of computer networks?",
					a: [
						"It helped provide efficient methods for routing and transmitting digital information",
						"It allowed computer networks to operate without exchanging information between systems",
						"It restricted access to network resources through centralized commercial ownership",
						"It replaced digital communication with traditional telephone-based transmission methods",
					],
					c: 0,
				},
				{
					q: "What was Tim Berners-Lee's major contribution to the development of the Internet?",
					a: [
						"He established the original military network used to connect defense laboratories",
						"He developed the World Wide Web using technologies that allowed linked information to be accessed",
						"He created the first commercial social networking platform for personal communications",
						"He introduced the original system for transmitting electronic messages between universities",
					],
					c: 1,
				},
				{
					q: "Why was CERN's decision not to patent the underlying technology of the World Wide Web significant?",
					a: [
						"It allowed CERN to maintain exclusive control over all websites and network services",
						"It required commercial organizations to purchase licenses before creating websites",
						"It removed major restrictions that could have limited participation in the developing web",
						"It prevented private organizations from developing competing internet communication systems",
					],
					c: 2,
				},
				{
					q: "What does e-commerce refer to?",
					a: [
						"The use of electronic systems to manufacture products within industrial facilities",
						"The use of computer networks to monitor employees and coordinate workplace activities",
						"The use of digital technologies to manage government records and public institutions",
						"The buying and selling of goods and services through electronic networks",
					],
					c: 3,
				},
				{
					q: "Why does successful e-commerce require more than simply having internet access?",
					a: [
						"It also depends on payment systems, security measures, inventory handling, and delivery infrastructure",
						"It requires businesses to replace their existing transportation systems with digital communication networks",
						"It depends primarily on customers having access to specialized manufacturing and programming equipment",
						"It requires online retailers to maintain their own independent telecommunications infrastructure",
					],
					c: 0,
				},
				{
					q: "What is net neutrality?",
					a: [
						"The requirement that internet users purchase access from multiple competing service providers",
						"The expectation that internet content remains accessible without discriminatory treatment by providers",
						"The requirement that internet service providers prioritize websites based on their commercial relationships",
						"The expectation that governments maintain exclusive control over all internet communication systems",
					],
					c: 1,
				},
				{
					q: "What could happen if an internet service provider violates the principles of net neutrality?",
					a: [
						"Users would automatically receive unrestricted access to every competing internet service",
						"Websites would become independent of the communication infrastructure used to access them",
						"The provider could favor selected websites while restricting access to competing services",
						"Internet users would become responsible for maintaining the physical network infrastructure",
					],
					c: 2,
				},
				{
					q: "What does the term walled garden describe in the context of internet access?",
					a: [
						"An internet system where users are required to communicate through encrypted private networks",
						"A network that allows users to access websites without commercial or organizational restrictions",
						"A communication system that prevents websites from collecting information about their visitors",
						"A controlled online environment where users primarily access selected services and content",
					],
					c: 3,
				},
				{
					q: "What is the network effect?",
					a: [
						"The increasing value of a communication network as additional people and organizations join it",
						"The decreasing value of communication networks as the number of connected users increases",
						"The tendency for communication systems to become less useful as more services become available",
						"The ability of individual devices to operate without connecting to other network participants",
					],
					c: 0,
				},
				{
					q: "How does positive feedback contribute to the growth of social networking platforms?",
					a: [
						"Existing users discourage additional participants by increasing competition within the network",
						"Additional users increase network value, encouraging even more people to participate",
						"The expansion of a network reduces the number of connections available to existing users",
						"Growing networks become increasingly dependent on limiting participation to established members",
					],
					c: 1,
				},
				{
					q: "Why did social networking platforms become so valuable as their user populations expanded?",
					a: [
						"Their growth allowed them to eliminate the need for internet service providers",
						"Their larger populations made individual communication networks less dependent on connectivity",
						"Their increasing membership created opportunities to connect with much larger numbers of people",
						"Their expansion allowed them to replace existing forms of communication and social interaction",
					],
					c: 2,
				},
				{
					q: "What is one important difference between social networking platforms and traditional communication systems?",
					a: [
						"Social networking platforms require physical proximity between participants to exchange information",
						"Traditional communication systems allow unlimited participation without requiring network infrastructure",
						"Traditional communication systems generally provide more interactive forms of communication than social media",
						"Digital social networks can connect enormous numbers of users through rapidly expanding online communities",
					],
					c: 3,
				},
				{
					q: "What is meant by the Age of Continuous Connection?",
					a: [
						"A period in which mobile devices allow people to remain connected and communicate almost constantly",
						"A period in which communication technologies are restricted to scheduled workplace activities",
						"A period in which internet connections are primarily available through stationary computer systems",
						"A period in which digital communication replaces the need for all face-to-face interactions",
					],
					c: 0,
				},
				{
					q: "How have smartphones changed the way people interact with internet-based services?",
					a: [
						"They have restricted internet activities to communication and basic telephone functions",
						"They have expanded access to applications, navigation, social networking, and digital services",
						"They have eliminated the need for software applications and specialized online platforms",
						"They have transferred most internet activities from mobile devices to stationary computers",
					],
					c: 1,
				},
				{
					q: "How have mobile phones contributed to communication in developing countries?",
					a: [
						"They have required communities to construct expensive wired telephone infrastructure",
						"They have replaced local economic activities with internationally managed communication services",
						"They have provided communication access without requiring extensive traditional telephone networks",
						"They have eliminated the need for local businesses to exchange information with customers",
					],
					c: 2,
				},
				{
					q: "How can mobile phones support economic activities in poorer regions?",
					a: [
						"By replacing local markets with centralized international manufacturing organizations",
						"By preventing workers and farmers from receiving information from external sources",
						"By restricting financial transactions to traditional banking institutions and physical locations",
						"By helping farmers obtain market information and allowing users to conduct mobile financial transactions",
					],
					c: 3,
				},
				{
					q: "How can social media contribute to the organization of social movements?",
					a: [
						"By helping individuals communicate grievances, establish group identities, and coordinate collective actions",
						"By eliminating the need for shared political interests among members of a social movement",
						"By transferring responsibility for political organization entirely to commercial technology companies",
						"By restricting communication between individuals who participate in different social networks",
					],
					c: 0,
				},
				{
					q: "What role did social media play during the Arab Spring in Egypt?",
					a: [
						"It independently created the political dissatisfaction that caused the existing government to collapse",
						"It helped protesters share information, organize demonstrations, and communicate their grievances",
						"It replaced political organizations and traditional opposition movements with online commercial groups",
						"It prevented government authorities from monitoring the activities of political opponents",
					],
					c: 1,
				},
				{
					q: "Why is it inaccurate to describe social media as an independent cause of political revolutions?",
					a: [
						"Social media cannot transmit information between people who have different political opinions",
						"Online communication systems generally prevent individuals from developing shared political interests",
						"Existing political, economic, and social grievances provide important conditions for collective action",
						"Political revolutions generally occur before communication technologies become widely available",
					],
					c: 2,
				},
				{
					q: "How can authoritarian governments use digital communication technologies?",
					a: [
						"By eliminating the ability of citizens to exchange information through private communication networks",
						"By preventing government agencies from accessing information shared through online platforms",
						"By guaranteeing that political opponents can communicate without being identified or monitored",
						"By monitoring dissidents, censoring information, and spreading misleading material about opponents",
					],
					c: 3,
				},
				{
					q: "What does the digital divide refer to?",
					a: [
						"The inequalities between individuals and communities in access to and effective use of digital technologies",
						"The differences between organizations that manufacture computers and those that manufacture smartphones",
						"The separation between traditional communication systems and modern digital entertainment platforms",
						"The differences between countries that develop software and those that manufacture electronic equipment",
					],
					c: 0,
				},
				{
					q: "Why does widespread internet availability not necessarily eliminate social inequality?",
					a: [
						"Internet access automatically provides every individual with identical economic opportunities",
						"Differences in income, geography, and digital skills continue to influence access and effective usage",
						"Digital technologies prevent disadvantaged communities from participating in educational activities",
						"Internet infrastructure generally distributes information equally regardless of social circumstances",
					],
					c: 1,
				},
			],
			"Indigenous Peoples and Empowerment via Technology": [
				{
					q: "Why do the authors define the digital divide primarily in terms of differences in opportunity rather than focusing only on technical factors such as internet speed, reliability, and access?",
					a: [
						"Because technical improvements automatically eliminate differences in education, healthcare, and employment between communities",
						"Because the central issue is whether people can use technology to access meaningful opportunities and services, not simply whether a connection exists",
						"Because internet infrastructure is less important than the number of computers owned by individual households",
						"Because differences in internet access are mainly caused by individual decisions rather than social and economic conditions",
					],
					c: 1,
				},
				{
					q: "According to the 2016–2017 CRTC information discussed by the authors, how did internet access differ between metropolitan residential users and people in remote Indigenous communities, and what major barrier persisted even where infrastructure improved?",
					a: [
						"Metropolitan users generally had access to faster terrestrial broadband, while remote communities often relied on slower satellite connections; the high cost of service remained a major barrier",
						"Metropolitan users mainly relied on satellite connections, while remote communities received faster fibre service; the main remaining barrier was a lack of personal computers",
						"Both groups generally had comparable connection speeds, but remote communities experienced higher costs because fewer households subscribed to internet services",
						"Remote communities had more reliable broadband than metropolitan areas, but differences in access continued because urban residents received more government funding",
					],
					c: 0,
				},
				{
					q: "Why do the authors argue that the Western model of providing public computer and internet access may not adequately support remote Indigenous communities, and what alternative do they describe?",
					a: [
						"The Western model emphasizes individual ownership, while Indigenous communities prefer technology to remain exclusively within government institutions and schools",
						"The Western model relies on expensive private subscriptions, while the alternative is to replace internet access with traditional forms of communication",
						"The Western model often separates learning from family and community life, while alternatives such as virtual Marae and community gathering spaces integrate technology with Indigenous knowledge-sharing and social structures",
						"The Western model prioritizes cultural education over technical skills, while the alternative focuses on providing computers without involving community members",
					],
					c: 2,
				},
				{
					q: "Which combination of factors do the authors identify as contributing to lower educational attainment among Indigenous students in Quebec and other Canadian communities?",
					a: [
						"Insufficient school funding and resources, the distance from post-secondary institutions, and the cultural and personal difficulties associated with leaving one's community to pursue education",
						"Limited student interest in higher education, excessive access to online learning, and the concentration of schools within large metropolitan communities",
						"A lack of employment opportunities for graduates, differences in school admission standards, and the widespread replacement of teachers with digital technology",
						"The high cost of university textbooks, an oversupply of local post-secondary institutions, and a shortage of internet access in major Canadian cities",
					],
					c: 0,
				},
				{
					q: "Why do the authors argue that educational programs for Indigenous students should incorporate decolonizing methodologies, self-determination, and recognition of Indigenous cultures and worldviews?",
					a: [
						"These approaches allow educational institutions to replace existing academic standards with technology-based instruction designed outside Indigenous communities",
						"These approaches reduce the need for local leadership by allowing outside educators to determine which cultural traditions should be included in lessons",
						"These approaches ensure that Indigenous students receive the same education as non-Indigenous students by removing cultural and linguistic differences from the classroom",
						"These approaches help students feel that their identities, languages, and experiences are valued, strengthening their sense of belonging and supporting educational success",
					],
					c: 3,
				},
				{
					q: "How can digital technologies help strengthen the use of Indigenous languages in formal education settings?",
					a: [
						"By replacing Indigenous language instruction with standardized online translation tools that allow students to complete lessons primarily in English or French",
						"By providing language-learning applications, syllabic keyboards, and digital writing tools that allow students to use Indigenous languages in classrooms and online communication",
						"By limiting Indigenous language resources to cultural websites outside the curriculum so that students can study them independently",
						"By using automated language software to replace Indigenous language speakers and reduce the need for bilingual teachers",
					],
					c: 1,
				},
				{
					q: "Which combination best describes how reliable, affordable internet access could improve healthcare delivery in remote Indigenous communities, according to the article?",
					a: [
						"It could replace local healthcare workers, eliminate the need for hospitals, and allow patients to receive all medical treatment through automated online systems",
						"It could increase the number of patients transported to urban hospitals, centralize addiction services, and reduce the need for communication between families and healthcare providers",
						"It could support telehealth consultations with specialists, remote monitoring and prenatal care, online addiction and mental-health support, and communication between patients and their families",
						"It could focus healthcare resources on general medical information, reduce the use of local health centres, and transfer responsibility for treatment to online community groups",
					],
					c: 2,
				},
				{
					q: "What is the central argument of the article regarding the relationship between digital technology and equality for Indigenous peoples?",
					a: [
						"Expanding internet infrastructure is sufficient to eliminate inequality because access to the same technology automatically provides communities with equal opportunities",
						"Digital technology should be introduced using standardized Western educational and healthcare systems so that remote communities can adopt the same practices as urban populations",
						"The main priority should be increasing individual ownership of computers, since cultural traditions and community leadership have little influence on how technology is used",
						"Improving access is important, but technology must also reflect Indigenous cultures, values, and self-determination and be adapted to the specific educational and healthcare needs of each community",
					],
					c: 3,
				},
			],
			"Resource Extraction and Aboriginal Communities in Northern Canada": [
				{
					q: "Why is the industrialization of resource extraction an important issue for Indigenous peoples in northern Canada, and what types of activities can it generate?",
					a: [
						"It creates opportunities for tourism and cultural education, primarily involving the construction of schools, community centres, and transportation services",
						"It provides employment opportunities but can threaten traditional lifestyles and the environment through exploration, mining, oil and gas development, pipelines, road construction, and hydroelectric projects",
						"It increases access to traditional hunting grounds while mainly generating activities related to fishing, wildlife conservation, and the restoration of natural habitats",
						"It encourages communities to replace traditional economies with manufacturing industries, including factories, commercial agriculture, and large-scale food production",
					],
					c: 1,
				},
				{
					q: "How are traditional Indigenous knowledge and Geographical Information Systems (GIS) being incorporated into resource extraction and environmental management?",
					a: [
						"GIS allows companies to replace oral histories with standardized environmental measurements, focusing primarily on mineral deposits and industrial transportation routes",
						"Traditional knowledge is collected after resource extraction is completed, allowing communities to identify environmental damage and determine which areas should be abandoned",
						"Elders' knowledge is recorded and mapped through GIS, documenting traditional place names, sacred sites, hunting routes, wildlife migration patterns, food-gathering areas, and culturally important locations to guide environmental planning",
						"GIS is primarily used to identify locations for future industrial development, while traditional knowledge is kept separate from environmental reviews to protect cultural information",
					],
					c: 2,
				},
				{
					q: "What is meant by the northern dual economy, and how can participation in a wage economy both benefit and undermine the health and wellness of northern Indigenous communities?",
					a: [
						"It describes the combination of traditional harvesting and participation in the cash economy; wages help purchase hunting equipment and supplies, but wage employment can reduce sharing, weaken local economic ties, and limit time spent harvesting traditional foods",
						"It describes the separation of traditional harvesting from industrial employment; wages provide financial independence, while traditional activities mainly create difficulties because they prevent workers from purchasing modern equipment",
						"It refers to the replacement of traditional food gathering with government assistance; this provides stable income but reduces community wellness because traditional harvesting becomes financially unnecessary",
						"It describes the movement of workers between northern and southern communities; this increases access to employment and healthcare but creates economic problems because traditional foods become more expensive to transport",
					],
					c: 0,
				},
				{
					q: "According to the article, what measures are generally required by Canadian governments during the closure and reclamation of major resource extraction projects?",
					a: [
						"Companies must transfer ownership of the project to local Indigenous governments, preserve existing industrial buildings, and provide permanent employment for affected community members",
						"Companies must compensate nearby communities for lost employment, remove contaminated wildlife, and replace traditional harvesting areas with newly developed recreational land",
						"Companies must monitor wildlife populations and provide financial assistance for future resource projects, while leaving roads and industrial facilities in place for community use",
						"Companies must prepare closure and reclamation plans before projects begin, remove buildings and infrastructure, monitor water quality, restore topsoil, landscape the site, and replant vegetation; financial deposits may also be required",
					],
					c: 3,
				},
				{
					q: "What is country food, why has access to it declined in some northern Indigenous communities, and what health consequences can result?",
					a: [
						"Country food refers to imported foods sold in northern grocery stores; access has declined because of transportation costs, resulting mainly in reduced access to processed foods and packaged products",
						"Country food refers to traditionally harvested foods such as caribou, moose, fish, and other wildlife; industrial development can damage habitats and disrupt harvesting, contributing to greater reliance on market foods and increased risks of obesity, diabetes, and heart disease",
						"Country food refers to food produced through commercial farming in northern communities; access has declined because industrial companies have purchased agricultural land, resulting mainly in vitamin deficiencies",
						"Country food refers to government-supplied food distributed to remote communities; access has declined because of changing employment patterns, resulting primarily in increased dependence on locally harvested vegetables",
					],
					c: 1,
				},
				{
					q: "What does cultural continuity mean in the context of northern Indigenous communities, and which effects of industrialized resource extraction can threaten it?",
					a: [
						"It refers to maintaining permanent employment and economic growth across generations; its main threats are unstable commodity prices, limited industrial training, and competition between mining companies",
						"It refers to preserving access to modern services and infrastructure; its main threats are insufficient transportation networks, limited housing construction, and a lack of industrial investment",
						"It refers to maintaining cultural traditions, knowledge, relationships, and ways of life across generations; resource projects can threaten it through environmental damage, reduced access to traditional foods, weakened community relationships, and the disruption caused by outside workers",
						"It refers to maintaining Indigenous ownership of resource extraction companies; its main threats are government regulations, restrictions on industrial expansion, and disagreements over international trade",
					],
					c: 2,
				},
			],
		},
		review: {
			"CHAPTER 1": [
				{
					q: "What are the main components of technology in the textbook's definition?",
					a: [
						"Science, politics, law, and education",
						"Tools, techniques, knowledge, and organization",
						"Energy, materials, trade, and transportation",
						"Machines, factories, money, and markets",
					],
					c: 1,
				},
				{
					q: "How does the textbook broadly define technology?",
					a: [
						"A collection of machines used for industrial production",
						"A human-created system using knowledge and organization",
						"Physical objects developed without social influences",
						"Scientific knowledge converted directly into useful products",
					],
					c: 1,
				},
				{
					q: "Why is organization included in the definition of technology?",
					a: [
						"Organizations provide the scientific theories behind every invention",
						"Organizational structures are simply another type of machine",
						"Technological systems require coordinated human and material resources",
						"Technology cannot exist unless governments operate it",
					],
					c: 2,
				},
				{
					q: "What does the goose-quill pen example illustrate?",
					a: [
						"Organic materials cannot be considered technological resources",
						"Writing technologies have remained essentially unchanged",
						"Industrial products always require more skill than older tools",
						"Handicraft technology can require substantial skill from its user",
					],
					c: 3,
				},
				{
					q: "How did the steel-nib pen differ from the goose quill?",
					a: [
						"It depended primarily on organic materials and manual production",
						"It was mass-produced through more complex industrial processes",
						"It required substantially more skill and personal adaptation",
						"It was individually shaped by users from locally gathered materials",
					],
					c: 1,
				},
				{
					q: "What does the ballpoint pen illustrate in Mumford's analysis?",
					a: [
						"Industrial manufacturing eliminates specialization in production",
						"Technological development has returned writing to organic materials",
						"Industrial technology can place sophisticated production behind simple use",
						"Modern products generally require more craftsmanship from users",
					],
					c: 2,
				},
				{
					q: "Why can technological systems be fragile?",
					a: [
						"Technological systems depend entirely on one physical machine",
						"Disruptions in one area can affect connected organizational and technical components",
						"Technological components normally operate independently of supply chains",
						"Modern systems cannot be supported by organizational structures",
					],
					c: 1,
				},
				{
					q: "What does the 'law of the hammer' illustrate?",
					a: [
						"Available technologies can influence which problems people perceive and address",
						"Every technology is invented only after a specific social need appears",
						"Technological systems are developed without regard to existing problems",
						"Tools become less influential when societies become technologically advanced",
					],
					c: 0,
				},
				{
					q: "How can technology create new perceived needs?",
					a: [
						"New inventions cannot change what people consider useful or necessary",
						"Technological needs must always exist before an invention is developed",
						"A new technology can encourage people to treat something as a problem requiring intervention",
						"Medical technologies are always developed without any practical purpose",
					],
					c: 2,
				},
				{
					q: "What does it mean for technological change to be cumulative?",
					a: [
						"Each new technology must be developed independently of earlier systems",
						"Earlier advances provide knowledge and resources for later developments",
						"Technologies become advanced only when older systems are abandoned",
						"Technological progress requires replacing all existing knowledge",
					],
					c: 1,
				},
				{
					q: "Why is technological change described as dynamic?",
					a: [
						"Dynamic change refers mainly to increases in technology prices",
						"Existing technologies can continually be modified and improved",
						"Technological systems improve only when governments mandate changes",
						"Technologies normally remain unchanged once they become successful",
					],
					c: 1,
				},
				{
					q: "What is a reverse salient?",
					a: [
						"A technology that becomes obsolete immediately after invention",
						"A system designed specifically to reverse technological development",
						"A social group that refuses to use a completed technology",
						"A component or subsystem that holds back progress in the larger system",
					],
					c: 3,
				},
				{
					q: "What held back nineteenth-century electrification in the example?",
					a: [
						"A lack of electrical generators prevented electricity production",
						"Consumers rejected electric lighting because it was too inexpensive",
						"The absence of scientific knowledge prevented electrical experiments",
						"Problems with long-distance transmission limited further development",
					],
					c: 3,
				},
				{
					q: "What does presentism mean when evaluating older technologies?",
					a: [
						"Studying only technologies developed during the present era",
						"Treating technological history as independent of social conditions",
						"Assuming future technologies will always outperform current systems",
						"Judging past technologies using assumptions based on the present",
					],
					c: 3,
				},
				{
					q: "Why can presentism distort judgments about older technologies?",
					a: [
						"It prevents comparisons between technologies from different periods",
						"It guarantees that historical technologies are evaluated objectively",
						"It can overlook the circumstances and purposes surrounding their original use",
						"It focuses too heavily on the social conditions of earlier societies",
					],
					c: 2,
				},
				{
					q: "How does the textbook distinguish technological advance from progress?",
					a: [
						"Progress refers only to technologies that are no longer widely used",
						"Technological advance and social progress always have identical meanings",
						"Technological advance is defined mainly by political approval",
						"Technical improvement does not automatically mean social improvement",
					],
					c: 3,
				},
				{
					q: "Why does the textbook question the simple image of progress?",
					a: [
						"Technologies can improve performance while creating costs or disruptions",
						"Technological progress can be measured without considering consequences",
						"Technological change occurs only when societies reject existing systems",
						"Technological development has produced no measurable improvements in history",
					],
					c: 0,
				},
				{
					q: "What is technological determinism primarily concerned with?",
					a: [
						"The claim that society completely controls every technological decision",
						"The belief that technology has no effects outside laboratories",
						"The idea that technology can strongly influence social change",
						"The argument that technology requires government approval",
					],
					c: 2,
				},
				{
					q: "Why does the textbook avoid treating technology as completely autonomous?",
					a: [
						"Technology develops only through natural processes outside human control",
						"Technological systems are created and shaped through human and social processes",
						"Technological systems have no relationship with organizational decisions",
						"Technology determines every social outcome regardless of human choices",
					],
					c: 1,
				},
				{
					q: "What role can rational thought play in technological development?",
					a: [
						"It prevents designers from considering practical circumstances",
						"It removes creativity and imagination from technological work",
						"It requires every invention to begin with an established theory",
						"It supports testing, problem solving, measurement, and systematic reasoning",
					],
					c: 3,
				},
				{
					q: "Why can technological change involve social disruption?",
					a: [
						"Social disruption occurs only when a technology fails completely",
						"Technological change affects objects but never social arrangements",
						"Technological systems normally operate without changing how people work",
						"New systems may require changes in skills, organizations, habits, and institutions",
					],
					c: 3,
				},
				{
					q: "What does the textbook suggest about technologies and existing needs?",
					a: [
						"Existing needs always determine the exact form of new technologies",
						"Some technologies respond to needs, while others can create new perceived needs",
						"Every technology is invented only after users formally request it",
						"Technologies never influence what people consider useful or necessary",
					],
					c: 1,
				},
				{
					q: "Why can technology not substitute for effective governance?",
					a: [
						"Technical methods cannot by themselves resolve political and social questions",
						"Governance problems are primarily engineering problems with technical solutions",
						"Technological systems can automatically establish fair political institutions",
						"Technological expertise eliminates the need for public participation",
					],
					c: 0,
				},
				{
					q: "What broader lesson does the textbook draw from technological systems?",
					a: [
						"Technical choices connect with organizational, social, economic, and political conditions",
						"Technological development is mainly about producing better physical objects",
						"Social institutions have little relevance once technology begins operating",
						"Technical components can always be studied independently of their surroundings",
					],
					c: 0,
				},
				{
					q: "What does the textbook emphasize about the development of technological systems?",
					a: [
						"They may require many social, psychological, economic, and political adjustments",
						"They depend only on technical improvements rather than social changes",
						"They develop smoothly whenever engineers have enough scientific knowledge",
						"They normally emerge fully formed with every component working immediately",
					],
					c: 0,
				},
			],
			"CHAPTER 2": [
				{
					q: "Why can technological change create both winners and losers?",
					a: [
						"Technologies affect only people who directly purchase them",
						"Technological change normally provides identical benefits to every group",
						"Benefits and costs can be distributed differently among social groups",
						"Technological change has no meaningful economic consequences",
					],
					c: 2,
				},
				{
					q: "What concern is central to 'Whose Technology?'",
					a: [
						"Which scientist first discovered the principles behind modern technology",
						"Which country has produced the greatest number of inventions",
						"Which machines can operate without human workers",
						"Who controls technological choices and who receives their benefits",
					],
					c: 3,
				},
				{
					q: "Who were the Luddites?",
					a: [
						"Scientists who organized early research laboratories in England",
						"English workers who resisted aspects of industrial technological change",
						"Farmers who introduced mechanical harvesting throughout Europe",
						"Government officials who promoted industrial automation",
					],
					c: 1,
				},
				{
					q: "What was an important concern behind Luddite resistance?",
					a: [
						"Industrial machines were considered too unreliable for factory production",
						"Workers believed all forms of scientific knowledge were dangerous",
						"Machinery could threaten established work arrangements and livelihoods",
						"The movement primarily opposed the development of electrical power",
					],
					c: 2,
				},
				{
					q: "Why should the Luddites not simply be portrayed as enemies of technology?",
					a: [
						"Their resistance reflected economic and social concerns about how technology was used",
						"Their movement had no connection to changes in employment or production",
						"The Luddites supported machinery whenever it reduced production costs",
						"The Luddites were inventors who designed the machines they opposed",
					],
					c: 0,
				},
				{
					q: "What broader issue does the Luddite example illustrate?",
					a: [
						"Technological adoption always benefits workers before business owners",
						"Technological choices affect machines but cannot influence workers",
						"Technological resistance occurs only when people misunderstand science",
						"Technological choices can redistribute economic power and opportunities",
					],
					c: 3,
				},
				{
					q: "What does neo-Luddism generally refer to?",
					a: [
						"A historical movement that supported factory automation",
						"A government program designed to accelerate innovation",
						"Modern criticism of technologies viewed as harmful or socially disruptive",
						"A scientific theory explaining industrial productivity",
					],
					c: 2,
				},
				{
					q: "Why can technological advance undermine established businesses?",
					a: [
						"Technological advances normally protect established businesses from competition",
						"Businesses are affected only when governments prohibit older technologies",
						"New technologies cannot alter consumer expectations or purchasing habits",
						"New methods can change how goods and services are produced or distributed",
					],
					c: 3,
				},
				{
					q: "What Internet-related disruption does the chapter discuss?",
					a: [
						"Internet commerce can threaten conventional brick-and-mortar retailers",
						"Digital commerce primarily affected government agencies rather than firms",
						"The Internet had little effect on businesses serving local customers",
						"Online commerce mainly increased demand for traditional physical stores",
					],
					c: 0,
				},
				{
					q: "What is a technological 'fix'?",
					a: [
						"Using a technological solution to address a problem that may have social causes",
						"Using technology only when no political decisions are involved",
						"Replacing every older technology with a newer version regardless of need",
						"Designing machines specifically to prevent organizations from changing",
					],
					c: 0,
				},
				{
					q: "Why can technological fixes be limited?",
					a: [
						"Technical solutions always create larger problems than the original issue",
						"Technological fixes work only without public involvement",
						"Technological solutions are incapable of changing physical conditions",
						"A technical solution may not address the social conditions creating the problem",
					],
					c: 3,
				},
				{
					q: "What can technological change do to productivity?",
					a: [
						"Higher productivity always guarantees higher income for every worker",
						"It can increase output while changing employment and economic relationships",
						"Productivity improvements have no effect on economic benefits",
						"Technological productivity is unrelated to business organization",
					],
					c: 1,
				},
				{
					q: "Why can technological effects differ between groups?",
					a: [
						"All groups interact with technology in identical economic circumstances",
						"Technological systems distribute benefits equally when productivity rises",
						"Technology affects groups only according to geographic location",
						"Groups have different resources, positions, skills, and exposure to change",
					],
					c: 3,
				},
				{
					q: "What does 'who wins and who loses' mean for technology?",
					a: [
						"Every technology produces fixed winners and losers before anyone uses it",
						"Technological development prevents conflicts between economic interests",
						"Choosing one technological path can advantage some interests over others",
						"Technological decisions matter only when governments choose winners",
					],
					c: 2,
				},
				{
					q: "Why should affected parties participate in technological choices?",
					a: [
						"Public participation guarantees that every technology will succeed",
						"Participation is needed because experts cannot evaluate technology",
						"Only affected parties possess the scientific knowledge needed to invent technology",
						"Those choices can have significant consequences for different groups",
					],
					c: 3,
				},
				{
					q: "What is a limitation of using technology to solve social problems?",
					a: [
						"Technical improvements cannot replace effective political and social institutions",
						"Political institutions become unnecessary when technology becomes sophisticated",
						"Technology can solve social problems whenever political choices are avoided",
						"Social problems disappear automatically when technical efficiency improves",
					],
					c: 0,
				},
				{
					q: "What does the chapter suggest about technology and justice?",
					a: [
						"Technological innovation removes the need to consider competing interests",
						"Technical progress does not automatically produce a just distribution of benefits",
						"Justice can be measured entirely through technological performance",
						"Technological progress guarantees equal outcomes across social groups",
					],
					c: 1,
				},
				{
					q: "What is a technocrat in the chapter's discussion?",
					a: [
						"A scientist whose work is limited to purely theoretical questions",
						"A worker who operates machinery without making policy decisions",
						"An entrepreneur who refuses to use scientific expertise",
						"A political decision-maker strongly associated with technical expertise",
					],
					c: 3,
				},
				{
					q: "Why might calling a political leader a technocrat carry implications?",
					a: [
						"It indicates that the leader works for a technology company",
						"It guarantees that the leader supports every technological change",
						"It means the leader has no interest in science or technology",
						"It can suggest that technical expertise is emphasized in political decisions",
					],
					c: 3,
				},
				{
					q: "What does the chapter suggest about technology and political choice?",
					a: [
						"Technological decisions are purely technical and outside politics",
						"Political choices become unnecessary whenever experts are available",
						"Technical decisions can involve values and competing interests beyond engineering",
						"Technology can determine the correct political outcome without debate",
					],
					c: 2,
				},
				{
					q: "Why can a successful technology still create social problems?",
					a: [
						"Its benefits may be accompanied by costs, disruptions, or unequal effects",
						"Technical success guarantees that every group benefits equally",
						"Successful technologies cannot affect employment or markets",
						"Social problems arise only when a technology fails to operate",
					],
					c: 0,
				},
				{
					q: "What does the chapter emphasize about technological limitations?",
					a: [
						"Technology is powerful within its realm but cannot address every social problem",
						"Technical expertise has little value outside research laboratories",
						"Technological methods can replace political institutions when implemented properly",
						"Technology is generally ineffective at solving practical problems",
					],
					c: 0,
				},
				{
					q: "How should technology be evaluated according to the chapter?",
					a: [
						"Evaluate technologies only by whether they increase production",
						"Focus on invention while ignoring adoption and use",
						"Judge technologies mainly by how advanced their physical components appear",
						"Consider technical achievements and the social distribution of their effects",
					],
					c: 3,
				},
				{
					q: "Why connect technological choices with participation?",
					a: [
						"Participation is needed because technologies cannot be evaluated technically",
						"Public participation ensures that no technology will cause disruption",
						"Participation matters only while a technology is being invented",
						"Those choices can determine which groups gain influence, benefits, or opportunities",
					],
					c: 3,
				},
				{
					q: "What broad lesson does the chapter draw from technological change?",
					a: [
						"Technological development can improve some conditions while disrupting others",
						"Technological change consistently produces equal gains for society",
						"Technological progress automatically resolves conflicts over resources",
						"Technological development is mainly a technical process without social effects",
					],
					c: 0,
				},
			],
			"CHAPTER 4": [
				{
					q: "What misconception about science and technology does Chapter 4 challenge?",
					a: [
						"Technology is not simply scientific knowledge applied directly to practical problems",
						"Technology developed only after modern scientific institutions appeared",
						"Science and technology have completely unrelated goals and methods",
						"Scientific discoveries always become technologies immediately",
					],
					c: 0,
				},
				{
					q: "How does the chapter distinguish the typical aims of science and technology?",
					a: [
						"Science seeks knowledge, while technology uses knowledge to accomplish purposes",
						"Science and technology have identical goals but different equipment",
						"Science creates practical devices, while technology studies nature for its own sake",
						"Technology seeks knowledge alone, while science focuses mainly on manufacturing",
					],
					c: 0,
				},
				{
					q: "What did Project Hindsight investigate?",
					a: [
						"The contribution of scientific research to developing major weapons systems",
						"The role of universities in patenting genetic information",
						"The development of commercial radio and television",
						"The effects of industrial technology on factory workers",
					],
					c: 0,
				},
				{
					q: "How many events in Project Hindsight's sample resulted from basic scientific research?",
					a: [
						"Nearly all of the 710 events studied resulted from basic research",
						"About half of the 710 events studied resulted from basic research",
						"None of the 710 events involved scientific knowledge",
						"Two of the 710 events studied were attributed to basic research",
					],
					c: 3,
				},
				{
					q: "What percentage of Project Hindsight's events came from basic research?",
					a: [
						"About 6.7 percent of the events examined",
						"About 92 percent of the events examined",
						"About 0.3 percent of the events examined",
						"About 2 percent of the events examined",
					],
					c: 2,
				},
				{
					q: "What did Project Hindsight suggest about science and technology?",
					a: [
						"Basic research had no relationship to military technology",
						"Technology generally developed without scientific concepts",
						"Most technologies were created directly from newly completed research",
						"Many technologies relied on established knowledge rather than recent basic research",
					],
					c: 3,
				},
				{
					q: "What limitation of Project Hindsight does the chapter identify?",
					a: [
						"The researchers focused entirely on commercial technologies",
						"The study measured science without considering technological applications",
						"Its method did not fully capture the long-term influence of earlier science",
						"The study examined too many technological systems from different industries",
					],
					c: 2,
				},
				{
					q: "What median delay did Hindsight find between research and application?",
					a: [
						"About one hundred years separated research completion and application",
						"About nine years separated research completion and technological application",
						"About nine months separated research completion and technological application",
						"About thirty years separated research completion and application",
					],
					c: 1,
				},
				{
					q: "What systems were examined by Project Hindsight Revisited?",
					a: [
						"Penicillin, open-heart surgery, cloning, and gene therapy",
						"The Apache, Abrams, Stinger, and Javelin military systems",
						"The radio, television, Internet, and printing press",
						"The steam engine, spinning jenny, telegraph, and automobile",
					],
					c: 1,
				},
				{
					q: "What did the later Hindsight study note about relevant research?",
					a: [
						"The systems depended entirely on research for specific designs",
						"The projects had no connection to earlier research",
						"Nearly all relevant research was performed after each project launched",
						"Much of it had been completed before the military projects began",
					],
					c: 3,
				},
				{
					q: "What did the TRACES study add to the discussion?",
					a: [
						"It showed that science never influences technological development",
						"It demonstrated that technology always develops before science",
						"It found examples of innovations connected to earlier scientific research",
						"It examined only military weapons and found no scientific connections",
					],
					c: 2,
				},
				{
					q: "Why is the science-technology relationship not linear?",
					a: [
						"Technology develops only after every scientific problem is solved",
						"Science can influence technology, while technology can also contribute to science",
						"Scientific discoveries always occur after technological applications",
						"Science and technology follow paths that never intersect",
					],
					c: 1,
				},
				{
					q: "How can technology contribute to scientific discovery?",
					a: [
						"Scientific discovery occurs only after technology reaches perfection",
						"Technology prevents scientists from testing ideas independently",
						"New instruments and techniques can make previously inaccessible observations possible",
						"Technological devices replace the need for scientific theories",
					],
					c: 2,
				},
				{
					q: "What does John Ambrose Fleming illustrate?",
					a: [
						"A scientifically trained engineer can translate scientific knowledge into technology",
						"Technological invention always requires a commercial company",
						"A pure scientist can develop practical technology without engineering knowledge",
						"Scientific and engineering work must remain completely separate",
					],
					c: 0,
				},
				{
					q: "What did Fleming's background help him do?",
					a: [
						"Prevent electrical research from industrial influence",
						"Develop technologies without scientific knowledge or training",
						"Connect scientific understanding with practical electrical technology",
						"Replace electrical engineering with theoretical scientific research",
					],
					c: 2,
				},
				{
					q: "What do science and technology have in common?",
					a: [
						"Both operate independently from social institutions",
						"Both pursue exactly the same goals and methods",
						"Both depend mainly on replacing previous knowledge",
						"Both build cumulatively on knowledge produced by earlier work",
					],
					c: 3,
				},
				{
					q: "What does 'standing on the shoulders of giants' illustrate?",
					a: [
						"New achievements depend on knowledge produced by earlier work",
						"Scientific progress occurs independently of earlier achievements",
						"Technological development advances by abandoning established techniques",
						"Scientific discovery requires rejecting all previous theories",
					],
					c: 0,
				},
				{
					q: "What shared intellectual approach do science and technology often use?",
					a: [
						"Avoidance of measurement when evaluating claims",
						"Observation, testing, experimentation, and systematic measurement",
						"Dependence on authority rather than evidence",
						"Reliance on tradition without testing explanations",
					],
					c: 1,
				},
				{
					q: "What example from Pirsig illustrates scientific and technological reasoning?",
					a: [
						"A scientist builds a motorcycle from theoretical equations",
						"A mechanic repairs a motorcycle by following tradition without testing",
						"An engineer avoids experiments because problems can be solved intuitively",
						"A mechanic tests hypotheses systematically while diagnosing a motorcycle problem",
					],
					c: 3,
				},
				{
					q: "Why does the chapter caution against calling science completely rational?",
					a: [
						"Scientific work depends entirely on political decisions",
						"Scientific theories and interpretations still involve creativity and human judgment",
						"Scientific research never uses observation or logical reasoning",
						"Scientific theories cannot be evaluated through testing",
					],
					c: 1,
				},
				{
					q: "What role does mathematics play in science and technology?",
					a: [
						"It is mainly relevant to historical technologies",
						"It replaces experiments and observations in both fields",
						"It is used only by scientists and not by engineers",
						"It serves as an important language and analytical tool for both fields",
					],
					c: 3,
				},
				{
					q: "Why can translating scientific knowledge into technology be difficult?",
					a: [
						"Technological applications require no decisions beyond discovery",
						"Practical applications require different purposes, constraints, and forms of knowledge",
						"Technology can use science only after every theory is finished",
						"Scientific knowledge automatically determines every useful device",
					],
					c: 1,
				},
				{
					q: "What does social construction of science mean in the chapter?",
					a: [
						"Science has no methods for evaluating explanations",
						"Scientific findings are simply invented without evidence",
						"Scientific knowledge exists independently of institutions",
						"Scientific activity can be influenced by social, political, organizational, and economic conditions",
					],
					c: 3,
				},
				{
					q: "What is the chapter's overall conclusion about science and technology?",
					a: [
						"Science develops independently while technology follows a separate path",
						"They are distinct enterprises that often intersect and influence one another",
						"Science and technology have identical purposes despite different terminology",
						"Technology is simply science applied immediately to practical problems",
					],
					c: 1,
				},
				{
					q: "Why can science and technology benefit from close contact?",
					a: [
						"Each can provide knowledge, tools, or methods that support the other's development",
						"They must become identical enterprises to make progress",
						"Technology can progress only when science controls every technical decision",
						"Scientific research becomes unnecessary once technology develops",
					],
					c: 0,
				},
			],
			"CHAPTER 10": [
				{
					q: "What did Thomas Hunt Morgan's research help establish about genes?",
					a: [
						"Chromosomes were identified as the location of key agents of heredity",
						"DNA was shown to be unrelated to inherited characteristics",
						"Genetic traits were found to develop independently of cells",
						"Genes were shown to exist only outside chromosomes",
					],
					c: 0,
				},
				{
					q: "What discovery in the 1940s clarified the molecular basis of genes?",
					a: [
						"DNA was identified as a key constituent of genes",
						"Genes were shown to consist mainly of environmental experiences",
						"Proteins were shown to be unrelated to cell reproduction",
						"Chromosomes were shown to contain no hereditary information",
					],
					c: 0,
				},
				{
					q: "What did Watson and Crick determine in 1953?",
					a: [
						"The first practical use of PCR machines",
						"The complete sequence of every human gene",
						"The first successful transfer of genes between organisms",
						"The molecular structure of DNA as a double helix",
					],
					c: 3,
				},
				{
					q: "Why was the 1953 DNA discovery important?",
					a: [
						"It provided a foundation for expanding knowledge of genetic function",
						"It immediately allowed scientists to edit every human gene safely",
						"It eliminated the need for further genetic research",
						"It proved all traits could be predicted from one chromosome",
					],
					c: 0,
				},
				{
					q: "What advance occurred in the 1970s?",
					a: [
						"Researchers learned to separate and isolate portions of DNA",
						"Researchers developed the first commercial GM crops",
						"Researchers cloned the first adult human being",
						"Researchers completed the full human genome sequence",
					],
					c: 0,
				},
				{
					q: "What did isolating portions of DNA make possible?",
					a: [
						"Preventing DNA from reproducing inside living cells",
						"Transferring genetic material from one organism to another",
						"Replacing chromosomes with manufactured proteins",
						"Determining every environmental cause of inherited traits",
					],
					c: 1,
				},
				{
					q: "What did polymerase chain reaction machines allow?",
					a: [
						"Researchers could obtain and analyze large amounts of DNA",
						"Researchers could replace DNA sequencing with visual inspection",
						"Researchers could create complete organisms from nonliving material",
						"Researchers could eliminate mutations from populations",
					],
					c: 0,
				},
				{
					q: "What did automated sequencing and mapping machines contribute?",
					a: [
						"They helped make large-scale genome sequencing increasingly feasible",
						"They replaced computers in genetic information analysis",
						"They made genetic mapping unnecessary for heredity research",
						"They prevented researchers from identifying gene sequences",
					],
					c: 0,
				},
				{
					q: "What was the Human Genome Project?",
					a: [
						"A private program designed only to patent human genes",
						"An international effort to determine and map the human genetic sequence",
						"A medical program focused only on genetic disease treatment",
						"A farming project designed to create modified crops",
					],
					c: 1,
				},
				{
					q: "Which organizations coordinated the Human Genome Project?",
					a: [
						"The FDA and Department of Agriculture",
						"The National Science Foundation and Department of Defense alone",
						"The World Health Organization and United Nations",
						"The U.S. Department of Energy and National Institutes of Health",
					],
					c: 3,
				},
				{
					q: "What was Celera Genomics' role in the Human Genome era?",
					a: [
						"It was a private company that also worked to decode the human genome",
						"It was a university laboratory opposing genome sequencing",
						"It was a government agency regulating genetic patents",
						"It was a medical organization specializing in counseling",
					],
					c: 0,
				},
				{
					q: "What happened in early 2001 regarding the human genome?",
					a: [
						"The Human Genome Project ended before publishing sequence information",
						"Celera became the sole organization responsible for sequencing",
						"The Human Genome Project and Celera separately published rough drafts",
						"The complete human genome was edited to remove diseases",
					],
					c: 2,
				},
				{
					q: "Why did gene sequencing create patenting controversies?",
					a: [
						"It raised questions about ownership and intellectual property over biological information",
						"Scientists agreed biological discoveries could never have value",
						"Gene sequencing made intellectual property law unnecessary",
						"Gene patents automatically prevented genetic research",
					],
					c: 0,
				},
				{
					q: "What is the 'genetic fix'?",
					a: [
						"A farming method replacing crops with synthetic plants",
						"Using computers to repair genetic databases",
						"A diagnostic method avoiding genetic information",
						"The expectation that genetic intervention can correct particular biological problems",
					],
					c: 3,
				},
				{
					q: "What does genetic screening allow?",
					a: [
						"Removal of all harmful genes from an individual's cells",
						"Identification of genetic characteristics or risks associated with conditions",
						"Replacement of medical diagnosis with genetic information alone",
						"Guaranteed prediction of every person's future health outcome",
					],
					c: 1,
				},
				{
					q: "What is genetic mapping used for?",
					a: [
						"Preventing comparisons among genetic differences",
						"Replacing DNA with artificial chromosomes in every cell",
						"Determining social characteristics without biological information",
						"Locating and identifying patterns or sequences within genetic information",
					],
					c: 3,
				},
				{
					q: "What concern is associated with genetic information privacy?",
					a: [
						"Genetic testing makes discrimination impossible",
						"Genetic information has no relationship to personal privacy",
						"Genetic information can always be interpreted without uncertainty",
						"Genetic information could affect how people are treated by institutions",
					],
					c: 3,
				},
				{
					q: "What is GINA?",
					a: [
						"A biotechnology company specializing in modified crops",
						"A U.S. law addressing discrimination based on genetic information",
						"A research program that completed the Human Genome Project",
						"A genetic screening technique for inherited mutations",
					],
					c: 1,
				},
				{
					q: "What major issue surrounds genetically modified crops?",
					a: [
						"They have no agricultural benefits or practical applications",
						"Their benefits, risks, limitations, and agricultural effects are debated",
						"They are identical to conventionally bred crops in every respect",
						"They eliminate every environmental and economic farming problem",
					],
					c: 1,
				},
				{
					q: "What does the chapter discuss about GM crops?",
					a: [
						"Genetic technologies can alter traits while raising questions about risks and control",
						"GM crops are used only for medical research",
						"Agricultural biotechnology removes the need for farmers",
						"Genetic modification has no effect on crop characteristics",
					],
					c: 0,
				},
				{
					q: "What is cloning in genetic technologies?",
					a: [
						"Sequencing DNA without reproducing biological material",
						"Using genetic screening to compare unrelated people",
						"Changing every gene to create a completely unrelated individual",
						"Producing a genetically similar organism or biological material from a source",
					],
					c: 3,
				},
				{
					q: "Why does cloning raise ethical questions?",
					a: [
						"Cloning automatically produces identical adults and experiences",
						"It raises issues involving identity, reproduction, safety, and acceptable uses",
						"Cloning has no biological effects and creates no ethical questions",
						"Ethical concerns arise only because cloning lacks scientific research",
					],
					c: 1,
				},
				{
					q: "What does pluripotency mean in stem-cell research?",
					a: [
						"The inability of cells to develop into specialized structures",
						"The capacity of cells to develop into multiple specialized cell types",
						"The ability of cells to survive without genetic information",
						"The ability of a cell to produce only one specialized tissue",
					],
					c: 1,
				},
				{
					q: "What is a potential benefit of stem-cell technologies?",
					a: [
						"They make genetic screening unnecessary for medicine",
						"They may contribute to future therapies using specialized cells or tissues",
						"They guarantee cures for every inherited disease",
						"They eliminate ethical questions around genetic technology",
					],
					c: 1,
				},
				{
					q: "Why does Chapter 10 discuss eugenics?",
					a: [
						"Eugenics was unrelated to heredity or reproductive control",
						"Historical efforts to control reproduction raise concerns about genetic intervention",
						"Eugenics demonstrated that genetic technologies are always successful",
						"Historical eugenics programs focused only on agricultural crops",
					],
					c: 1,
				},
			],
			"Tharakan Article": [
				{
					q: "What does indigenous knowledge (IK) refer to in Tharakan’s discussion?",
					a: [
						"Knowledge created only by governments",
						"Knowledge limited to modern industry",
						"Knowledge unique to a given culture",
						"Knowledge produced only by universities",
					],
					c: 2,
				},
				{
					q: "What distinguishes the modern scientific knowledge system (MSKS) from IKS?",
					a: [
						"MSKS is rooted in formal academic research",
						"MSKS is restricted to agricultural communities",
						"MSKS is passed mainly through oral traditions",
						"MSKS develops only through local trial and error",
					],
					c: 0,
				},
				{
					q: "Which examples does Tharakan identify as indigenous knowledge systems that have survived?",
					a: [
						"Ayurveda, universities, and industrial science",
						"Ayurveda, Unani, and acupuncture",
						"Panchayathi Raj, MSKS, and PCR",
						"Vrikshaturveda, MSKS, and patents",
					],
					c: 1,
				},
				{
					q: "At the community level, what role can IKS play?",
					a: [
						"It replaces every form of formal government",
						"It focuses only on preserving historical records",
						"It helps communities make decisions about local issues",
						"It prevents communities from adopting outside ideas",
					],
					c: 2,
				},
				{
					q: "What difficulty does Tharakan identify when defining who is indigenous?",
					a: [
						"Social and cultural contexts can make identification difficult",
						"Governments use exactly the same definition everywhere",
						"Indigenous knowledge has no connection to geography",
						"Indigenous groups always reject their own traditions",
					],
					c: 0,
				},
				{
					q: "Which term is presented as closely related to indigenous knowledge?",
					a: [
						"Industrial knowledge",
						"Traditional knowledge",
						"Corporate knowledge",
						"Automated knowledge",
					],
					c: 1,
				},
				{
					q: "What is a major characteristic of an indigenous knowledge system?",
					a: [
						"It must be formally published before being used",
						"It is separated from everyday community activities",
						"It is locally based and grounded in culture and geography",
						"It depends entirely on advanced laboratory equipment",
					],
					c: 2,
				},
				{
					q: "How is much indigenous knowledge traditionally transmitted?",
					a: [
						"Through oral tradition, mimicry, and practical application",
						"Through universities, exams, and professional licensing",
						"Through patents, journals, and laboratory reports",
						"Through international agencies and formal certification",
					],
					c: 0,
				},
				{
					q: "How does IKS commonly develop according to Tharakan?",
					a: [
						"Through theoretical research conducted in universities",
						"Through international standards imposed on communities",
						"Through commercial testing by large corporations",
						"Through daily engagement and trial and error",
					],
					c: 3,
				},
				{
					q: "Why does Tharakan reject the idea that indigenous knowledge is static?",
					a: [
						"IKS can only change when governments approve it",
						"IKS is replaced whenever modern science becomes available",
						"IKS changes in response to environmental and social stressors",
						"IKS must remain unchanged to preserve cultural identity",
					],
					c: 2,
				},
				{
					q: "What is generally expected regarding intellectual property within IKS?",
					a: [
						"Knowledge is always privately owned by individual inventors",
						"Knowledge must be patented before community use",
						"Knowledge is normally sold to outside organizations",
						"Knowledge is commonly shared for community benefit",
					],
					c: 3,
				},
				{
					q: "How can indigenous knowledge be distributed within a community?",
					a: [
						"It is restricted to government officials and researchers",
						"It can vary by age, seniority, gender, or subgroup",
						"It is always equally distributed among every resident",
						"It is automatically available only to international organizations",
					],
					c: 1,
				},
				{
					q: "Who may be recognized as an expert and knowledge bearer in an IKS community?",
					a: [
						"Only a government employee with formal certification",
						"Only a person who has registered a patent",
						"Only a scientist with a university research position",
						"A respected person with experience or recognized authority",
					],
					c: 3,
				},
				{
					q: "What does Tharakan identify as an example of local-level IKS decision-making?",
					a: [
						"The international patent registration system",
						"The panchayathi raj form of local government",
						"The modern university research system",
						"The global industrial manufacturing system",
					],
					c: 1,
				},
				{
					q: "Why are IKS important for community capacity building?",
					a: [
						"They can support technologies that address community challenges",
						"They prevent communities from using modern technologies",
						"They focus exclusively on producing commercial exports",
						"They eliminate the need for community participation",
					],
					c: 0,
				},
				{
					q: "What is an important philosophy behind appropriate technology (AT)?",
					a: [
						"Replacing local resources with imported equipment",
						"Maximizing production regardless of local conditions",
						"Empowering communities while addressing basic needs",
						"Concentrating technology ownership outside the community",
					],
					c: 2,
				},
				{
					q: "Which characteristic is commonly associated with appropriate technologies in the paper?",
					a: [
						"Operating only at large industrial scales",
						"Depending entirely on imported machinery",
						"Requiring very large amounts of capital",
						"Using local materials and resources",
					],
					c: 3,
				},
				{
					q: "What community role is emphasized throughout the development of appropriate technology?",
					a: [
						"The community should be included throughout the development process",
						"The community should participate only after evaluation is finished",
						"The community should only receive the completed technology",
						"The community should be excluded from technical decisions",
					],
					c: 0,
				},
				{
					q: "At what stage should local community inclusion in AT development begin?",
					a: [
						"After the technology has been commercially marketed",
						"At the technology conceptualization stage",
						"Only after outside experts complete all testing",
						"Only after the technology has been implemented",
					],
					c: 1,
				},
				{
					q: "What qualities should an appropriate technology have regarding changing circumstances?",
					a: [
						"It should require specialized imported materials",
						"It should remain fixed after its initial design",
						"It should be adaptable and flexible",
						"It should avoid modification by local users",
					],
					c: 2,
				},
				{
					q: "What environmental principle does Tharakan associate with appropriate technology?",
					a: [
						"It should eliminate adverse environmental impacts",
						"It should depend on increasingly scarce resources",
						"It should avoid considering environmental consequences",
						"It should prioritize production over environmental effects",
					],
					c: 0,
				},
				{
					q: "Which basic needs are identified as targets for appropriate technologies?",
					a: [
						"Clean water, safe food, healthcare, and education",
						"Military equipment, exports, and financial services",
						"Large factories, highways, and commercial buildings",
						"Luxury products, entertainment, and tourism",
					],
					c: 0,
				},
				{
					q: "How can IKS contribute to the development of appropriate technology?",
					a: [
						"It can provide only historical information with no practical value",
						"It can replace every scientific method used in technology development",
						"It can prevent communities from adapting existing technologies",
						"It can provide locally developed knowledge for addressing community needs",
					],
					c: 3,
				},
				{
					q: "What does Tharakan suggest should happen after community needs are identified?",
					a: [
						"Relevant IKS practices should be identified through community engagement",
						"Outside technologies should automatically be selected",
						"Only international development agencies should determine the solution",
						"All local practices should immediately be discarded",
					],
					c: 0,
				},
				{
					q: "What is one sustainability benefit of drawing from IKS for AT development?",
					a: [
						"It prevents communities from developing new approaches",
						"It can strengthen practices suited to local conditions",
						"It guarantees that every traditional practice is environmentally harmless",
						"It removes the need to evaluate technologies scientifically",
					],
					c: 1,
				},
				{
					q: "What plant is highlighted as an example of indigenous knowledge used in health and agriculture?",
					a: ["Wheat", "Bamboo", "Neem", "Corn"],
					c: 2,
				},
				{
					q: "For which areas has turmeric been used in indigenous practices according to the paper?",
					a: [
						"Only construction, transportation, and mining",
						"Only water treatment, housing, and electricity",
						"Only communication, education, and finance",
						"Agriculture, animal husbandry, and health",
					],
					c: 3,
				},
				{
					q: "What is vrikshaturveda described as?",
					a: [
						"A laboratory method for sequencing agricultural genomes",
						"An older IKS focused on organic and natural agricultural practices",
						"A modern industrial system for producing synthetic fertilizers",
						"A government program for patenting agricultural inventions",
					],
					c: 1,
				},
				{
					q: "What traditional inputs are discussed in relation to vrikshaturveda?",
					a: [
						"Cow dung and biomass waste",
						"Metal alloys and processed plastics",
						"Imported fertilizers and industrial solvents",
						"Synthetic pesticides and petroleum products",
					],
					c: 0,
				},
				{
					q: "Which ingredients are described as being used in a traditional plant spray discussed by Tharakan?",
					a: [
						"Turmeric, rice, wheat, and bamboo",
						"Water, sand, charcoal, and limestone",
						"Neem oil, salt, sugar, and vinegar",
						"Cow urine, yogurt, milk, and ghee",
					],
					c: 3,
				},
				{
					q: "Why is indigenous water knowledge important to appropriate technology?",
					a: [
						"It requires replacing traditional systems with centralized infrastructure",
						"It prevents communities from responding to seasonal rainfall patterns",
						"It includes local approaches to sourcing, conserving, storing, and treating water",
						"It focuses only on transporting water between major cities",
					],
					c: 2,
				},
				{
					q: "Which traditional water tank systems are mentioned as examples from India?",
					a: [
						"Ayurveda, Unani, and acupuncture",
						"Ghee, biomass, and vrikshaturveda",
						"Ery, kere, and cheruva",
						"Panchayathi, neem, and turmeric",
					],
					c: 2,
				},
				{
					q: "Why does Tharakan discuss scientific study of practices such as turmeric use?",
					a: [
						"To prevent traditional knowledge from being shared locally",
						"To prove that all traditional practices are automatically effective",
						"To replace all indigenous practitioners with laboratory scientists",
						"To understand the mechanisms behind potential health effects",
					],
					c: 3,
				},
				{
					q: "Why has the Chinese government supported institutes studying traditional medical practices?",
					a: [
						"To restrict acupuncture to private commercial organizations",
						"To provide systematic and scientific study of those practices",
						"To eliminate traditional medicine from Chinese healthcare",
						"To prevent biomedical researchers from studying indigenous practices",
					],
					c: 1,
				},
				{
					q: "What issue does Tharakan identify as important for protecting IKS-based technologies?",
					a: [
						"International advertising and product branding",
						"University rankings and research funding",
						"Intellectual property and protection of knowledge bearers",
						"Transportation costs and industrial automation",
					],
					c: 2,
				},
				{
					q: "What does Tharakan suggest regarding indigenous knowledge and patents?",
					a: [
						"IK should be researched and given due credit when relevant",
						"Only outside researchers should receive credit for indigenous discoveries",
						"IK should never be considered in intellectual property decisions",
						"Traditional knowledge should automatically become private property",
					],
					c: 0,
				},
				{
					q: "What government-supported effort in India is mentioned for documenting indigenous knowledge?",
					a: [
						"The National Industrial Agriculture Program",
						"The Global Indigenous Technology Registry",
						"The National Mission for Manuscripts",
						"The International Technology Patent Authority",
					],
					c: 2,
				},
				{
					q: "What kinds of activities should institutions support for indigenous knowledge management?",
					a: [
						"Access, documentation, sharing, and digital dissemination",
						"Secrecy, privatization, export restrictions, and commercialization",
						"Industrial production, patenting, advertising, and licensing",
						"Centralization, replacement, automation, and standardization",
					],
					c: 0,
				},
				{
					q: "How does the holistic approach of IKS differ from a disciplinary approach?",
					a: [
						"IKS considers problems systemically rather than separating them into isolated parts",
						"IKS studies only one scientific discipline at a time",
						"IKS avoids considering relationships between environmental factors",
						"IKS focuses exclusively on theoretical explanations of problems",
					],
					c: 0,
				},
				{
					q: "What problem can occur when development institutions fail to reflect the needs of stakeholders equitably?",
					a: [
						"Technologies and resource-management practices can fail",
						"All stakeholders receive identical benefits from the project",
						"Traditional knowledge automatically becomes more widely accepted",
						"Community participation becomes unnecessary for development",
					],
					c: 0,
				},
				{
					q: "Why could focusing only on farmers create problems in water management?",
					a: [
						"Industrial users would always receive too much water by law",
						"Water demand would disappear once agricultural needs were met",
						"Other major water users, such as commerce and industry, may be ignored",
						"Farmers would automatically control every community water source",
					],
					c: 2,
				},
				{
					q: "What question does Tharakan recommend asking before developing an appropriate technology?",
					a: [
						"Can the local community be removed from the process?",
						"Has the problem been tackled before?",
						"Can the technology be patented immediately?",
						"Can outside experts make every decision without consultation?",
					],
					c: 1,
				},
				{
					q: "What equity-related questions should be considered in AT development?",
					a: [
						"Which technology requires the most imported equipment?",
						"Which outside company can maximize its profits?",
						"Who benefits and who bears the costs or burdens?",
						"Which community members can be excluded from decisions?",
					],
					c: 2,
				},
				{
					q: "What does Tharakan argue about outside-community experts?",
					a: [
						"They should automatically replace local knowledge holders",
						"Their involvement should be considered rather than assumed to be necessary",
						"They should be excluded from every technology project",
						"They should always control the development process",
					],
					c: 1,
				},
				{
					q: "How does Tharakan characterize the traditional development model criticized in the conclusion?",
					a: [
						"It often follows a top-down approach centered on modern scientific knowledge",
						"It is primarily based on grassroots community decision-making",
						"It is designed mainly around small-scale community technologies",
						"It always begins with indigenous knowledge and local institutions",
					],
					c: 0,
				},
				{
					q: "What basic problem does Tharakan say remains in many developing communities?",
					a: [
						"Basic needs such as clean water and healthcare remain unmet",
						"Appropriate technologies are already available to every household",
						"Traditional knowledge has completely disappeared from rural areas",
						"All communities have equal access to advanced technologies",
					],
					c: 0,
				},
				{
					q: "What historical figure is connected to the early rationale of the appropriate technology movement?",
					a: [
						"Thomas Edison",
						"Mahatma Gandhi",
						"Alexander Graham Bell",
						"Isaac Newton",
					],
					c: 1,
				},
				{
					q: "Which publication is associated in the paper with the articulation of appropriate technology in the 1970s?",
					a: [
						"Wiener’s Cybernetics",
						"Darwin’s On the Origin of Species",
						"Schumacher’s Small Is Beautiful",
						"Smith’s The Wealth of Nations",
					],
					c: 2,
				},
				{
					q: "What does the paper propose about IKS and MSKS?",
					a: [
						"They can be integrated while recognizing their complementary strengths",
						"MSKS should always replace IKS in development projects",
						"IKS should replace all formal scientific research",
						"They are completely incompatible and must remain separate",
					],
					c: 0,
				},
				{
					q: "How can MSKS contribute to IKS according to the conclusion?",
					a: [
						"MSKS can help validate indigenous knowledge through rigorous study",
						"MSKS should eliminate community participation in technology development",
						"MSKS should prevent indigenous practices from being documented",
						"MSKS should treat all indigenous practices as scientifically invalid",
					],
					c: 0,
				},
			],
			"Young Article": [
				{
					q: "What is the main focus of Young’s article?",
					a: [
						"How digital mapping replaces traditional geographic research",
						"How social media increases economic growth in northern cities",
						"How digital technologies reshape knowledge politics in Indigenous communities",
						"How urban governments regulate broadband infrastructure",
					],
					c: 2,
				},
				{
					q: "Which community is the central case study?",
					a: [
						"A rural community in the American Midwest",
						"An Indigenous community in northern Australia",
						"A First Nations community in southern Ontario",
						"An Inuit community in the Canadian Arctic",
					],
					c: 3,
				},
				{
					q: "What does “knowledge politics” refer to?",
					a: [
						"Processes that shape which forms of knowledge receive visibility and authority",
						"Government policies determining who may attend universities",
						"Technical standards organizing computer networks",
						"Political debates about the cost of digital devices",
					],
					c: 0,
				},
				{
					q: "What is Inuit Qaujimaningit (IQ)?",
					a: [
						"The Inuit knowledge system discussed in the article",
						"A Canadian government telecommunications program",
						"A system for measuring Arctic Internet access",
						"A digital mapping platform used in Nunavut",
					],
					c: 0,
				},
				{
					q: "What can digital engagement do to local Indigenous knowledge systems?",
					a: [
						"It always strengthens traditional knowledge by making it more accessible",
						"It completely eliminates the need for experiential learning",
						"It can erode practices needed to transmit and reproduce local knowledge",
						"It affects only economic activity and not cultural practices",
					],
					c: 2,
				},
				{
					q: "Where does most previous critical ICT research focus?",
					a: [
						"Urban geographies in the Global North",
						"Rural communities throughout the Global South",
						"Traditional knowledge systems in developing countries",
						"Remote Indigenous communities in the Arctic",
					],
					c: 0,
				},
				{
					q: "What assumption about digital participation does Young criticize?",
					a: [
						"That digital participation is automatically beneficial in instrumental ways",
						"That digital technologies can only be used for entertainment",
						"That Indigenous communities generally reject digital technologies",
						"That Internet access has no economic or political benefits",
					],
					c: 0,
				},
				{
					q: "What benefits are often assumed to result from digital participation?",
					a: [
						"Reduced access to services and fewer economic opportunities",
						"Less communication with people outside the community",
						"Economic advances and access to better services and governance",
						"Greater dependence on local oral traditions and hunting",
					],
					c: 2,
				},
				{
					q: "What is less investigated than digital access questions?",
					a: [
						"The knowledge politics that shape and constrain digital engagement",
						"The number of digital devices owned by government agencies",
						"The economic value of computer hardware manufacturers",
						"The technical speed of Internet connections in urban centers",
					],
					c: 0,
				},
				{
					q: "What does Young call for in ICT for development research?",
					a: [
						"Greater attention to local context and postcolonial perspectives",
						"A stronger focus on urban Global North communities",
						"Less attention to Indigenous experiences of technology",
						"Greater reliance on universal technical standards",
					],
					c: 0,
				},
				{
					q: "How does Young describe IQ as a knowledge system?",
					a: [
						"It focuses exclusively on empirical observations of weather",
						"It is seamless, without strict divisions between spiritual, empirical, and sociocultural knowledge",
						"It consists primarily of written information stored in digital archives",
						"It is divided into separate scientific, spiritual, and economic departments",
					],
					c: 1,
				},
				{
					q: "How is the Arctic environment viewed within IQ?",
					a: [
						"As only a collection of physical resources",
						"As unrelated to social and spiritual life",
						"As something understood primarily through digital representations",
						"As a moral agent that can be angered by disrespect",
					],
					c: 3,
				},
				{
					q: "Why are rituals of respect important?",
					a: [
						"They are required by Canadian environmental regulations",
						"They allow digital technologies to function more effectively outdoors",
						"They help ensure material activities such as hunting respect spiritual relationships",
						"They are mainly used to record information for government agencies",
					],
					c: 2,
				},
				{
					q: "Why is Arctic environmental knowledge described as a matter of survival?",
					a: [
						"Modern technologies cannot operate anywhere in the Arctic",
						"Inuit communities have historically had no social systems",
						"The Arctic is one of the least hospitable environments in the world",
						"The Arctic contains no resources that can support human life",
					],
					c: 2,
				},
				{
					q: "How is learning within IQ characterized?",
					a: [
						"As dependent on formal examinations and written certification",
						"As experiential, relational, and deeply contextual",
						"As primarily classroom-based and text-centered",
						"As separated from physical activities and social relationships",
					],
					c: 1,
				},
				{
					q: "Where must knowledge be produced according to IQ’s experiential learning model?",
					a: [
						"Through embodied practices out on the land",
						"Through written reports produced by outside researchers",
						"Only inside schools and community offices",
						"Primarily through online courses and social media",
					],
					c: 0,
				},
				{
					q: "Why is experiential learning important to IQ?",
					a: [
						"It prevents people from learning practical skills from elders",
						"It separates knowledge from material action and the environment",
						"It allows abstract representations to replace direct experience",
						"It helps people interpret and adapt to changing and inhospitable conditions",
					],
					c: 3,
				},
				{
					q: "How does IQ differ from knowledge simply held and recited?",
					a: [
						"It is primarily stored in books rather than practiced in daily life",
						"It involves skills that must be constantly practiced and adapted",
						"It is preserved by avoiding changes in environmental conditions",
						"It depends mainly on memorizing information without applying it",
					],
					c: 1,
				},
				{
					q: "What role does the natural world play in IQ?",
					a: [
						"It is mainly a backdrop for classroom education",
						"It is important only for recreational activities",
						"It is a key site for knowledge transmission and learning",
						"It is avoided because knowledge is learned indoors",
					],
					c: 2,
				},
				{
					q: "Which two Inuktitut terms distinguish forms of learning?",
					a: [
						"Isuma and Igloolik",
						"Qaujimaningit and Nunavut",
						"Inuktitut and Qiniq",
						"Pilimmaksaq- and ilinniaq-",
					],
					c: 3,
				},
				{
					q: "What does pilimmaksaq- describe?",
					a: [
						"Learning through formal written examinations",
						"Learning through receiving classroom instruction",
						"Learning by reading digital materials",
						"Learning by doing through experiential practice",
					],
					c: 3,
				},
				{
					q: "What does ilinniaq- describe?",
					a: [
						"Learning by receiving teaching in a classroom-based model",
						"Learning through social media interaction",
						"Learning through direct work on the land",
						"Learning through family hunting activities",
					],
					c: 0,
				},
				{
					q: "What role do family members and elders play?",
					a: [
						"They mainly teach through online video platforms",
						"They transmit knowledge orally, particularly through stories",
						"They primarily provide formal classroom instruction",
						"They focus on teaching digital technology skills",
					],
					c: 1,
				},
				{
					q: "What happened to outdoor activity among many children in Igloolik?",
					a: [
						"Children increasingly spent free time building traditional boats outdoors",
						"Children spent substantially more time visiting elders outside the community",
						"Many children were observed spending more time indoors using digital devices",
						"Children stopped using the Internet and returned to traditional activities",
					],
					c: 2,
				},
				{
					q: "Why does staying indoors matter for IQ transmission?",
					a: [
						"It reduces participation in embodied and collective practices that teach knowledge",
						"It allows children to experience the land through digital representations",
						"It increases opportunities for children to learn traditional skills directly",
						"It strengthens relationships between youth and elders through online communication",
					],
					c: 0,
				},
				{
					q: "Which activities did participants describe as declining?",
					a: [
						"Attending schools and participating in classroom activities",
						"Watching movies and communicating through digital services",
						"Using computers, smartphones, and online games",
						"Playing with wagons, homemade boats, and street sports",
					],
					c: 3,
				},
				{
					q: "Why are wooden boats and team activities important examples?",
					a: [
						"They are embodied activities that teach practical survival skills",
						"They demonstrate why digital technologies should replace traditional practices",
						"They allow children to avoid interacting with elders",
						"They are recreational activities without a connection to IQ",
					],
					c: 0,
				},
				{
					q: "What effect did participants associate with Internet use on Inuktitut?",
					a: [
						"They believed it made Inuktitut the dominant language of the Web",
						"They believed it could contribute to reduced use of Inuktitut",
						"They found that Internet use had no relationship to language use",
						"They reported that Internet use eliminated English from digital spaces",
					],
					c: 1,
				},
				{
					q: "How did Internet use affect some family and social relationships?",
					a: [
						"It eliminated disagreements within families and communities",
						"Participants reported reduced in-person interaction and more individualized behavior",
						"It made people more likely to spend time together outdoors",
						"It consistently increased visits between families and elders",
					],
					c: 1,
				},
				{
					q: "Why are elders particularly vulnerable to being left out of digital spaces?",
					a: [
						"Some have limited infrastructure access or difficulty navigating the English-dominated Web",
						"Elders are prohibited from using social media by community rules",
						"Elders generally refuse to communicate with younger generations",
						"Elders have no role in Inuit knowledge transmission",
					],
					c: 0,
				},
				{
					q: "Why is reduced interaction between youth and elders significant?",
					a: [
						"Youth depend on elders mainly for learning computer programming",
						"Elders play a central role in transmitting IQ",
						"Elders are the only people who use digital communication in Igloolik",
						"Elders are primarily responsible for maintaining Internet infrastructure",
					],
					c: 1,
				},
				{
					q: "What earlier colonial changes reduced youth-elder interaction?",
					a: [
						"The creation of community social visits and traditional storytelling",
						"The development of Inuit hunting camps and traditional education",
						"The increased use of Inuktitut and land-based experiential learning",
						"Resettlement into larger communities and Western-style education and jobs",
					],
					c: 3,
				},
				{
					q: "How does digital engagement relate to those earlier colonial changes?",
					a: [
						"It can reinforce and amplify them by further reducing youth-elder interaction",
						"It prevents Western-style education from affecting Inuit communities",
						"It has no relationship to previous changes in family and community structure",
						"It completely reverses their effects by restoring traditional knowledge transmission",
					],
					c: 0,
				},
				{
					q: "What online behavior did some participants criticize?",
					a: [
						"Outdoor activities organized through digital groups",
						"Judgmental, critical, gossiping, and antagonistic behavior",
						"Digital preservation of Inuit language and culture",
						"Collaborative storytelling and respectful knowledge sharing",
					],
					c: 1,
				},
				{
					q: "How did some participants describe social media’s effect on community norms?",
					a: [
						"It prevented people from criticizing or teasing one another",
						"It consistently strengthened traditional community norms in every situation",
						"It made online relationships identical to face-to-face relationships",
						"It could allow people to escape community norms and say things they would not say in person",
					],
					c: 3,
				},
				{
					q: "What limitation does Young identify about quantitative evidence?",
					a: [
						"There were no historical records concerning Inuit communities",
						"There were no quantitative longitudinal studies documenting time spent with technology versus socializing or being outside",
						"There were no observations of people using computers or television",
						"There were no interviews with community members about digital technologies",
					],
					c: 1,
				},
				{
					q: "What two aspects of IQ does digital engagement undermine?",
					a: [
						"Government services and Internet infrastructure",
						"Economic development and digital entrepreneurship",
						"Written communication and formal classroom education",
						"Embodied socialization and experiential learning out on the land",
					],
					c: 3,
				},
				{
					q: "Why can digital representations be a poor substitute for IQ?",
					a: [
						"Digital media cannot contain any information about Inuit culture",
						"Digital representations always provide inaccurate information about the Arctic",
						"IQ cannot be fully represented digitally and depends heavily on embodied experience",
						"Inuit communities do not use digital technologies under any circumstances",
					],
					c: 2,
				},
				{
					q: "What can happen when technology accompanies Inuit out on the land?",
					a: [
						"It eliminates the need for knowledge passed down by elders",
						"It always strengthens direct experiential learning and traditional practices",
						"It prevents people from using digital information while hunting",
						"It can replace experiential learning with more instrumental modes of thinking",
					],
					c: 3,
				},
				{
					q: "How can digital engagement relate to Western governance and classroom education?",
					a: [
						"It can reinforce forms that marginalize the role of IQ within Inuit communities",
						"It completely removes Western influences from Inuit knowledge systems",
						"It prevents governance structures from affecting Indigenous knowledge",
						"It makes classroom education identical to experiential learning",
					],
					c: 0,
				},
				{
					q: "What is the broader meaning of “epistemic violence” in the article?",
					a: [
						"Physical violence caused directly by digital devices",
						"The destruction of computer networks through political conflict",
						"Violence between individuals caused only by online arguments",
						"Processes that undermine or marginalize local ways of knowing",
					],
					c: 3,
				},
				{
					q: "Does Young present digital technology as entirely harmful?",
					a: [
						"Yes; he argues that all Internet use should be eliminated",
						"No; he emphasizes that digital engagement can be both empowering and marginalizing",
						"No; he argues that digital technologies have only positive effects",
						"Yes; he argues that digital technology provides no useful benefits",
					],
					c: 1,
				},
				{
					q: "What positive uses of digital technology did participants identify?",
					a: [
						"Digital friendships, entertainment, online bill payment, and cultural projects",
						"Replacing all land-based learning with online education",
						"Eliminating traditional foods and cultural practices",
						"Reducing communication among Inuit communities",
					],
					c: 0,
				},
				{
					q: "How did Zacharias Kunuk describe a positive use of digital technology?",
					a: [
						"Using social media to replace land-based hunting knowledge",
						"Using digital audio and video to support storage of Inuit culture and knowledge",
						"Using technology to eliminate the need for Inuit cultural practices",
						"Using digital platforms to prevent youth from learning Inuktitut",
					],
					c: 1,
				},
				{
					q: "How could mobile games and Inuktitut content support youth?",
					a: [
						"They could help youth remain more connected to their culture",
						"They could make land-based learning unnecessary",
						"They could encourage youth to abandon the Inuit language",
						"They could replace all interactions with elders and families",
					],
					c: 0,
				},
				{
					q: "What is the Nunavut Hunting Stories of the Day Facebook group intended to do?",
					a: [
						"Provide online entertainment unrelated to Inuit hunting practices",
						"Restrict knowledge sharing to government officials",
						"Share hunting stories and knowledge and encourage youth to go out on the land",
						"Replace hunting with virtual games and simulations",
					],
					c: 2,
				},
				{
					q: "How can the hunting stories group contribute to IQ?",
					a: [
						"It can move all hunting knowledge into English-language digital spaces",
						"It can prevent knowledge from being shared between communities",
						"It can facilitate knowledge exchanges and help rejuvenate lost local hunting knowledge",
						"It can eliminate the need for youth to learn directly on the land",
					],
					c: 2,
				},
				{
					q: "What does Young suggest about improved Arctic connectivity?",
					a: [
						"It will have no effect on cultural and knowledge practices",
						"It will always strengthen IQ without creating any risks",
						"It will necessarily eliminate traditional Inuit knowledge",
						"It may support IQ in some ways while marginalizing it in others",
					],
					c: 3,
				},
				{
					q: "What broader research agenda does Young call for?",
					a: [
						"More research focused exclusively on urban communities in the Global North",
						"Less research into the social effects of ICTs",
						"More critical research on digital knowledge politics in Indigenous, rural, and Global South communities",
						"Research limited to measuring Internet infrastructure and access",
					],
					c: 2,
				},
				{
					q: "What central tension does the article identify about digital engagement?",
					a: [
						"Digital technology separates communities completely from global networks",
						"Digital technology always empowers communities while eliminating traditional practices",
						"Digital technology can simultaneously empower communities and marginalize local knowledge",
						"Digital technology always marginalizes communities and provides no benefits",
					],
					c: 2,
				},
				{
					q: "What is the main lesson for ICT4D practitioners?",
					a: [
						"They should assume connectivity benefits every community in the same way",
						"They should anticipate unintended consequences and consider local knowledge politics",
						"They should avoid examining technology’s interaction with local cultural practices",
						"They should focus only on increasing access to digital infrastructure",
					],
					c: 1,
				},
			],
			"Chapter 1 and 4 Review": [
				{
					q: "Which description best matches Volti’s definition of technology?",
					a: [
						"A social institution created primarily to distribute goods and services equally",
						"A scientific method focused on discovering universal laws through controlled experiments",
						"A system based on knowledge, physical objects, and organization for specific goals",
						"A collection of machines designed mainly for entertainment and personal convenience",
					],
					c: 2,
				},
				{
					q: "Which set correctly identifies the principal components of technology in Volti’s definition?",
					a: [
						"Machines, mathematics, experiments, and scientific theories",
						"Objects, inventions, industries, and government institutions",
						"Science, politics, economics, and cultural values",
						"Artifacts, knowledge, technique, and organization",
					],
					c: 3,
				},
				{
					q: "What is one limitation of Volti’s definition of technology?",
					a: [
						"It assumes technologies are created to meet existing needs, although some seek applications",
						"It assumes technology is always controlled by governments rather than individual inventors",
						"It excludes physical artifacts and focuses entirely on knowledge and social relationships",
						"It argues that technological development always produces practical solutions to urgent problems",
					],
					c: 0,
				},
				{
					q: "What do the Greek roots of the word technology indicate about its original meaning?",
					a: [
						"Tekne referred to the art or skill of doing, while logos referred to informed knowledge",
						"Tekne referred to scientific progress, while logos referred to physical machines and tools",
						"Tekne referred to written laws, while logos referred to practical engineering techniques",
						"Tekne referred to social organization, while logos referred to economic production and trade",
					],
					c: 0,
				},
				{
					q: "Why has technology been important to the survival of Homo sapiens?",
					a: [
						"Technology allows humans to avoid all environmental challenges through scientific prediction",
						"Technology makes humans naturally stronger, faster, and more physically capable than other species",
						"Technology compensates for physical limitations through imagination, creativity, and tool use",
						"Technology eliminates the need for social cooperation by allowing individuals to solve problems alone",
					],
					c: 2,
				},
				{
					q: "What does McLuhan’s statement about shaping technologies and being shaped by them emphasize?",
					a: [
						"Technology and social organization have a reciprocal relationship that influences human behaviour",
						"Social organization determines every technological development without technologies affecting society",
						"Technology only changes physical environments and has little influence on social behaviour",
						"Technology develops independently of society and eventually controls all social organization",
					],
					c: 0,
				},
				{
					q: "Why is social organization considered an essential component of technology?",
					a: [
						"Technologies require social relationships to create, maintain, operate, and support them",
						"Social organization replaces artifacts by providing the physical objects needed for technological systems",
						"Social organization provides the scientific theories required to make every technology function",
						"Social organization ensures that every technological invention is used for practical human needs",
					],
					c: 0,
				},
				{
					q: "Which statement best explains why technology is often associated with social progress?",
					a: [
						"Technology always improves social justice and guarantees a more equal distribution of goods",
						"Technology automatically produces moral improvement whenever new inventions are introduced",
						"Technological development is dynamic and cumulative, involving continuous improvement of existing technologies",
						"Technological change is measured more easily than every other form of human cultural development",
					],
					c: 2,
				},
				{
					q: "Why does the text argue that technological progress does not necessarily equal overall social progress?",
					a: [
						"A society can be technologically advanced while remaining deficient in social justice and other areas",
						"Technological development usually prevents societies from developing strong artistic and social relationships",
						"Technological progress is impossible unless a society first achieves complete political and economic equality",
						"A society cannot be considered technologically advanced unless all citizens have identical resources",
					],
					c: 0,
				},
				{
					q: "What does the concept of technology as a metaphor demonstrate?",
					a: [
						"Technological principles can influence how people understand and organize areas of social life",
						"Technological development is mainly a linguistic process rather than a material or organizational one",
						"Technological metaphors are limited to machines and cannot be applied to social institutions",
						"Technologies are primarily symbols that have no practical influence on human behaviour",
					],
					c: 0,
				},
				{
					q: "What does rationality mean in the context of technological development?",
					a: [
						"Problems can only be solved when scientists discover a single universally accepted explanation",
						"Problems can be studied systematically and solutions can be pursued through objective reasoning",
						"Technological decisions should prioritize moral values even when objective analysis is unavailable",
						"Problems should be solved according to tradition without questioning established assumptions",
					],
					c: 1,
				},
				{
					q: "Why does the text caution against assuming that rationality always produces moral superiority?",
					a: [
						"Rational thought prevents technological development by making people reject practical solutions",
						"Rationality requires subjective interpretation, which prevents people from making systematic technological decisions",
						"Rational approaches are useful only for simple problems and cannot be applied to large social issues",
						"Extreme rational thought can contribute to tragic moral transgressions such as those associated with Nazi Germany",
					],
					c: 3,
				},
				{
					q: "What does technological determinism emphasize when explaining social change?",
					a: [
						"Social and cultural factors are given priority, with human agency controlling technological development",
						"Economic and political institutions are considered more important than technological factors in every situation",
						"Technological factors are given priority, with technology viewed as having a life of its own",
						"Technological development is viewed as a deliberate process controlled entirely by individual users",
					],
					c: 2,
				},
				{
					q: "What does social constructivism emphasize when explaining technological change?",
					a: [
						"Technologies are viewed as systems that develop without influence from political or economic conditions",
						"Technological development is treated as an independent force that operates outside social influence",
						"Socio-cultural factors and human agency are given priority in shaping technological development",
						"Scientific discoveries are considered the only major factors responsible for technological development",
					],
					c: 2,
				},
				{
					q: "Why are technological determinism and social constructivism both limited as complete explanations?",
					a: [
						"Human agency controls technology completely, so technological factors have no influence on social change",
						"Technology affects society, but social, economic, political, and cultural factors also influence its development",
						"Technology is completely independent of society, making social explanations unnecessary in technological studies",
						"Technology develops only from scientific discoveries, making both perspectives incomplete for that reason",
					],
					c: 1,
				},
				{
					q: "How does technological alienation arise in a modern technological society?",
					a: [
						"People may rely on technologies they do not understand, leaving them feeling powerless or alienated",
						"People experience alienation because technologies eliminate all opportunities for social organization",
						"People become alienated because modern technologies are unavailable to most members of society",
						"People become technologically alienated only when they reject all forms of scientific knowledge",
					],
					c: 0,
				},
				{
					q: "How does the history of high-speed aircraft illustrate technological change?",
					a: [
						"Aircraft technology developed from a single scientific discovery that immediately produced modern aircraft",
						"Aircraft development occurred independently of social needs and did not involve earlier technological advances",
						"Aircraft technology advanced mainly because engineers followed one fixed solution rather than exploring alternatives",
						"Aircraft development involved cumulative changes as existing technologies were improved and new problems addressed",
					],
					c: 3,
				},
				{
					q: "Why can a technology such as an automobile be understood as more than a physical artifact?",
					a: [
						"Its technological importance comes only from the materials used to manufacture the vehicle",
						"Its use depends on social relationships and organizational structures that support transportation",
						"Its existence eliminates the need for roads, maintenance systems, or other forms of organization",
						"Its operation depends entirely on scientific knowledge and does not involve social relationships",
					],
					c: 1,
				},
				{
					q: "What does the history of the pen demonstrate about technological change?",
					a: [
						"Technological change occurs only when a completely new object replaces every earlier version of a technology",
						"Technological change is unrelated to production methods because only the final artifact matters",
						"Technologies can shift from organic forms toward industrial production as techniques and materials change",
						"Industrial technologies develop without connections to earlier forms, materials, or techniques",
					],
					c: 2,
				},
				{
					q: "Which statement best captures why a technology may appear progressive according to the text?",
					a: [
						"Its progress is guaranteed whenever the technology increases production regardless of social consequences",
						"Its progress is determined only by whether the technology is newer than the technology before it",
						"Its progress can be measured objectively without considering cultural standards or social conditions",
						"Its progress depends on the cultural beliefs and values used to judge what counts as improvement",
					],
					c: 3,
				},
				{
					q: "What does technical feedback refer to in the text?",
					a: [
						"A process in which scientific theories are translated directly into machines without further adjustment",
						"A process in which a technology receives social criticism before being accepted by the public",
						"A method of replacing technological systems whenever users report dissatisfaction with their performance",
						"A process in which information about a system’s performance is used to regulate or adjust that system",
					],
					c: 3,
				},
				{
					q: "How has the feedback principle entered the social realm?",
					a: [
						"Ideas about regulating systems have been incorporated into areas such as stock markets and policy analysis",
						"Feedback entered society primarily by replacing scientific research with political decision-making",
						"Feedback has been limited to mechanical engines and has not influenced social organization",
						"Social feedback refers only to personal opinions and has no connection to technological principles",
					],
					c: 0,
				},
				{
					q: "How does rationality relate to Weber’s idea of disenchantment?",
					a: [
						"Rationality rejects systematic explanation and encourages greater reliance on traditional supernatural explanations",
						"Rational approaches emphasize systematic explanation and contribute to a world increasingly understood through rational processes",
						"Disenchantment refers to the rejection of technology because rationality prevents technological development",
						"Rationality and disenchantment describe unrelated processes that have no connection to modern technological society",
					],
					c: 1,
				},
				{
					q: "What does the ancient history of Greece and Rome demonstrate about science and technology?",
					a: [
						"Greek and Roman technological achievements always depended directly on complete scientific understanding",
						"Rome developed mainly through scientific advances while Greece relied almost entirely on practical engineering",
						"Science and technology could develop with limited connection, with Greece stronger in science and Rome stronger in technology",
						"Science and technology were already fully integrated in the ancient world through common institutions",
					],
					c: 2,
				},
				{
					q: "What did Project Hindsight conclude about pure science and technological development?",
					a: [
						"Pure science had very little to do with the development of the major weapon systems studied",
						"Pure science had no relationship to technological development because technology never uses scientific knowledge",
						"Pure science directly produced nearly all of the major weapon systems examined by the project",
						"Pure science was found to be more important than engineering and practical knowledge in every case",
					],
					c: 0,
				},
				{
					q: "What did TRACES conclude about the relationship between scientific research and technological innovation?",
					a: [
						"Technological innovations were shown to develop only before scientific research could explain them",
						"Scientific research was found to prevent technological development whenever engineers pursued practical solutions",
						"Scientific research was found to have little or no influence on any technological innovation examined",
						"Some innovations, including oral contraceptives and VCRs, were direct results of scientific research",
					],
					c: 3,
				},
				{
					q: "How do science and technology differ in their basic purposes according to the text?",
					a: [
						"Science pursues knowledge for its own sake, while technology is generally a means to an end",
						"Science focuses on social organization, while technology focuses exclusively on discovering explanations for natural phenomena",
						"Science and technology have identical purposes because both are primarily concerned with producing physical artifacts",
						"Science focuses only on practical results, while technology pursues knowledge without concern for applications",
					],
					c: 0,
				},
				{
					q: "What question is typically associated with scientists, compared with technicians?",
					a: [
						"Scientists ask whether something will work, while technicians ask whether an explanation is scientifically true",
						"Scientists ask whether something is true, while technicians ask whether something will work",
						"Scientists ask whether technology is useful, while technicians ask whether society will accept a scientific theory",
						"Scientists ask whether something is profitable, while technicians ask whether something is morally acceptable",
					],
					c: 1,
				},
				{
					q: "Why could iron production continue before scientists understood the principles involved?",
					a: [
						"Iron production was possible only because ancient societies had already developed modern scientific theories of heat",
						"Technology can remain useful even when the scientific explanation for how it works is not yet understood",
						"Scientists had already discovered the relevant principles but chose not to communicate them to technicians",
						"Technological processes always require complete scientific explanations before they can be used successfully",
					],
					c: 1,
				},
				{
					q: "How can technology facilitate scientific discovery?",
					a: [
						"Technological achievements can produce new knowledge and provide instruments that allow scientists to investigate phenomena",
						"Technology facilitates discovery only when scientists directly control the design and production of every instrument",
						"Technology mainly prevents scientific discovery by replacing experiments with practical engineering solutions",
						"Technological development contributes to science only after all relevant scientific theories have already been established",
					],
					c: 0,
				},
				{
					q: "How did the steam injector contribute to scientific thinking about heat?",
					a: [
						"Its primary contribution was to prove that technology and science were completely separate forms of human activity",
						"Its development contributed to scientific knowledge and helped stimulate the development of a theory of heat",
						"It prevented further scientific study of heat by providing a practical solution without generating new knowledge",
						"It demonstrated that scientific theories always have to come before technological inventions can be developed",
					],
					c: 1,
				},
				{
					q: "Why can technology sometimes reach a plateau because of science?",
					a: [
						"Technology reaches a plateau whenever scientists successfully explain a process that engineers have already mastered",
						"Technology always stops developing when scientists disagree about the moral value of a particular invention",
						"Technological plateaus occur because scientific research prevents engineers from considering more than one possible solution",
						"Technological development may become limited when available scientific knowledge cannot explain or overcome a problem",
					],
					c: 3,
				},
				{
					q: "How does technology help legitimize scientific research?",
					a: [
						"Technology provides devices and instruments for scientific inquiry and can demonstrate practical value from research",
						"Technology supports science mainly by eliminating the need for theoretical explanations of natural phenomena",
						"Technology legitimizes science only when scientific discoveries immediately produce commercially successful consumer products",
						"Technology replaces scientific research by allowing engineers to discover all necessary knowledge through practical work",
					],
					c: 0,
				},
				{
					q: "How is scientific knowledge commonly translated into technology?",
					a: [
						"Scientific knowledge becomes technology only when governments formally approve the scientific theory involved",
						"A great deal of scientific knowledge is translated through the education and work of engineers",
						"Scientific knowledge is translated mainly through social organizations rather than through engineers and technical practice",
						"Scientific knowledge is translated directly into technology without requiring engineering education or practical development",
					],
					c: 1,
				},
				{
					q: "Why can science sometimes stifle technological development according to the text?",
					a: [
						"Scientific research eliminates technological experimentation because engineers must always accept the first scientific explanation",
						"Science always rejects practical applications, preventing engineers from using scientific knowledge in technological development",
						"Science stifles technology mainly because scientists refuse to use instruments developed through technological innovation",
						"Science may prefer a single answer, while technological development often proceeds from the idea that several solutions are possible",
					],
					c: 3,
				},
				{
					q: "Which characteristic is shared by both science and technology?",
					a: [
						"Both are independent of social influences and develop through fixed methods that prevent unexpected outcomes",
						"Both gather knowledge, develop cumulatively, use rational thought, and benefit from serendipity",
						"Both require complete scientific understanding before development can proceed and both avoid cumulative change",
						"Both focus exclusively on practical results and reject values, interpretation, and unexpected discoveries",
					],
					c: 1,
				},
				{
					q: "Why is the relationship between science and technology described as non-linear?",
					a: [
						"Scientific and technological development occur separately, meaning neither can influence the other in a meaningful way",
						"Science always produces technological applications directly, although some applications may take longer to become commercial",
						"Technology always develops first and science simply explains the principles after technological problems have been solved",
						"Scientific research can lead to technology, technology can stimulate science, and developments do not always follow one direction",
					],
					c: 3,
				},
				{
					q: "What does the story of Johannes Kepler and the beer or wine kegs illustrate?",
					a: [
						"Scientists and technicians always approach the same problem using identical methods and identical standards of success",
						"Scientific discovery depends entirely on technological invention, while technological development does not require measurement or observation",
						"Scientific questions and technological problems can have different goals, even when both involve careful observation and measurement",
						"Technological work is mainly theoretical, while scientific work is primarily concerned with finding practical applications",
					],
					c: 2,
				},
				{
					q: "Why might the early laser be considered an invention looking for an application?",
					a: [
						"The laser illustrates how technologies always create immediate social benefits once their scientific principles are understood",
						"The laser was created only after scientists identified one urgent practical problem that required a specific technological solution",
						"The laser demonstrates that all inventions are designed to satisfy existing needs before any technical development begins",
						"The technology existed before a clear practical use had been established, illustrating technology in search of a problem",
					],
					c: 3,
				},
				{
					q: "How did aerodynamics research in the 1930s affect aircraft development?",
					a: [
						"Research created an impetus for major changes in aircraft power plants as existing approaches became inadequate",
						"Research demonstrated that aircraft power plants could remain unchanged because aerodynamic improvements solved every technical problem",
						"Research showed that aircraft development depended only on scientific theory rather than practical engineering and technological experimentation",
						"Aerodynamics research mainly reduced the need for technological development by proving that existing aircraft designs were sufficient",
					],
					c: 0,
				},
				{
					q: "Why is techno-science an appropriate term under some conditions?",
					a: [
						"Science and technology become completely independent, making it easier to identify which activities belong exclusively to each field",
						"Techno-science describes situations where technology replaces scientific inquiry and eliminates the need for scientific knowledge",
						"Techno-science refers only to scientific research that produces physical artifacts without involving engineering or technological practices",
						"Science and technology become so closely integrated that the distinction between scientific inquiry and technological development becomes blurred",
					],
					c: 3,
				},
				{
					q: "Why might excessive emphasis on science and mathematics be problematic in engineering education?",
					a: [
						"It ensures that engineers become unable to understand scientific principles and therefore cannot apply any technical knowledge",
						"It may impede technological advance by giving insufficient attention to the multiple practical solutions possible in technology",
						"It guarantees that engineers focus too heavily on social relationships rather than developing practical technological solutions",
						"It prevents engineers from using rational thought because mathematical approaches are considered incompatible with technological development",
					],
					c: 1,
				},
				{
					q: "Who was John Ambrose Fleming in relation to early radio technology?",
					a: [
						"He was involved in advancing early radio technology through his work with technological developments in the field",
						"He was a Roman engineer whose aqueduct designs became the foundation for modern radio communication systems",
						"He was a Greek scientist whose research established the first complete scientific theory of radio technology",
						"He was an engineer who rejected scientific research and argued that radio could develop without technological experimentation",
					],
					c: 0,
				},
				{
					q: "What does the history of science and technology suggest about the idea that technology is simply applied science?",
					a: [
						"Science and technology have historically been identical activities, with differences appearing only in modern industrial societies",
						"Technology has often developed without complete scientific understanding, while technology has also stimulated scientific knowledge",
						"Technology is always a direct application of scientific theories, although practical development may occur at different speeds",
						"Technology depends entirely on prior scientific discovery, while scientific development is never influenced by technological achievements",
					],
					c: 1,
				},
			],
			"Chapter 2 and 10 Review": [
				{
					q: "What does Volti mean when he describes technology as a subversive force?",
					a: [
						"Technology primarily creates political institutions without significantly changing economic relationships",
						"Technology is considered subversive only when governments deliberately restrict its development",
						"Technology usually preserves existing social arrangements while producing only minor economic benefits",
						"Technology can deliver benefits while disrupting existing economic and social arrangements",
					],
					c: 3,
				},
				{
					q: "Which sequence best illustrates older technologies being displaced by newer technologies?",
					a: [
						"Telegraph, Pony Express, telephone",
						"Pony Express, telegraph, telephone",
						"Pony Express, telephone, telegraph",
						"Telephone, Pony Express, telegraph",
					],
					c: 1,
				},
				{
					q: "How did smartphones contribute to the disruption caused by Uber and other ride-sharing services?",
					a: [
						"Smartphones allowed ride-sharing companies to avoid the need for contractors and employment arrangements",
						"Smartphones replaced transportation companies by directly providing vehicles to every passenger",
						"Smartphone technology helped make ride-sharing services rapidly accessible and widely usable",
						"Smartphones eliminated conflicts between ride-sharing companies and established transportation businesses",
					],
					c: 2,
				},
				{
					q: "What social disruption was associated with the rise of Uber?",
					a: [
						"It created conflict with established transportation companies and contributed to precarious contractor employment",
						"It caused transportation companies to become government agencies with standardized employment benefits",
						"It reduced the use of smartphones while increasing employment security for traditional transportation workers",
						"It eliminated competition between transportation companies and created more secure employment for drivers",
					],
					c: 0,
				},
				{
					q: "How did Caliente, Nevada, exemplify “death by dieselization”?",
					a: [
						"Its economy depended on diesel-electric locomotives, which were replaced by steam locomotives and caused rapid growth",
						"Its economy depended on steam locomotives, and the introduction of diesel-electric locomotives caused the town to decline",
						"Its economy depended on automobiles, and the Interstate highway system caused the town to become a major city",
						"Its economy depended on telecommunications, and telephone technology caused its transportation industry to disappear",
					],
					c: 1,
				},
				{
					q: "Who were the Luddites and what motivated their actions?",
					a: [
						"Workers who feared unemployment and smashed machines associated with the loss of skilled employment",
						"Factory owners who destroyed machines because technological change prevented them from increasing production",
						"Engineers who protested against technology because scientific knowledge was replacing traditional manufacturing methods",
						"Government officials who opposed new machinery because they believed technology was inherently irrational",
					],
					c: 0,
				},
				{
					q: "Why did the Luddites specifically target machinery?",
					a: [
						"Machinery had caused food prices to fall so sharply that workers could no longer earn enough money to survive",
						"Machinery prevented employers from producing enough goods and therefore reduced the need for skilled workers",
						"Machinery was considered inherently dangerous by workers who opposed all forms of technological development",
						"Machinery became a target of frustration because wider frames allowed cheaper, less-skilled labour to replace workers",
					],
					c: 3,
				},
				{
					q: "Why did Luddite outbreaks eventually cease by the middle of the nineteenth century?",
					a: [
						"Governments required all workers to accept technological change without organizing or protesting against employers",
						"Factory owners completely abandoned machines and returned to older forms of skilled labour",
						"Workers became convinced that technological change would never affect their employment or working conditions",
						"Worker protests eventually took more peaceful forms, including the formation of unions",
					],
					c: 3,
				},
				{
					q: "Why does technology not succeed or fail solely on its intrinsic merit?",
					a: [
						"Technologies succeed only when scientists have completely explained their underlying scientific principles",
						"Technological success depends primarily on whether individual users understand how the technology works",
						"Social, political, and economic factors influence whether particular technologies succeed or fail",
						"Technologies fail whenever they are expensive because governments and corporations refuse to support costly systems",
					],
					c: 2,
				},
				{
					q: "Why can powerful groups have a major influence over technological development?",
					a: [
						"Powerful groups influence technology only by preventing scientists from conducting research into new technological systems",
						"Expensive technologies are often controlled or sponsored by corporations and governments with particular interests",
						"Corporations and governments have little influence because technological success depends entirely on intrinsic technical merit",
						"Expensive technologies are usually controlled by individual consumers who determine their development independently",
					],
					c: 1,
				},
				{
					q: "What is meant by a technological fix?",
					a: [
						"The replacement of an old technology with a newer one that performs the same technical function",
						"The use of scientific research to identify a single correct solution to every social problem",
						"The application of a technical solution to a problem that is fundamentally non-technical",
						"The development of a technological system that prevents new social problems from emerging",
					],
					c: 2,
				},
				{
					q: "Why are technological fixes limited when applied to social problems?",
					a: [
						"They may address symptoms while leaving the underlying social factors and causes unchanged",
						"They are ineffective because social problems are always caused by a lack of technological development",
						"They solve underlying causes too quickly, creating new technological systems before society can adapt",
						"They usually fail because technological systems cannot operate in closed environments or controlled conditions",
					],
					c: 0,
				},
				{
					q: "Why are social problems different from technological problems?",
					a: [
						"Social problems have multiple and complex causes, while technological problems are usually clearer and less ambiguous",
						"Social problems are usually solved through technical procedures, while technological problems depend mainly on cultural beliefs",
						"Social problems can be solved through closed systems, while technological problems require political negotiations and social conflict",
						"Social problems usually have one clear technical cause, while technological problems involve many conflicting social causes",
					],
					c: 0,
				},
				{
					q: "What is a closed system in the context of technological fixes?",
					a: [
						"A technological system that is controlled entirely by governments and cannot be used by private organizations",
						"A system where all technological developments are prevented because the possible consequences cannot be predicted",
						"A situation where technological solutions can operate within controlled boundaries, unlike complex social problems",
						"A social system in which political conflicts are removed before technology is introduced to solve a problem",
					],
					c: 2,
				},
				{
					q: "Why can technological fixes create “residue” problems?",
					a: [
						"Technological solutions always eliminate the original problem but require expensive machines to maintain the solution",
						"Technological fixes fail because they cannot produce measurable results when applied to non-technical problems",
						"Solving one part of a problem technically may leave other social factors unresolved or create additional problems",
						"Technological systems operate only in closed environments and therefore cannot affect social relationships outside them",
					],
					c: 2,
				},
				{
					q: "What is technocracy?",
					a: [
						"A political system in which workers collectively control technological development through unions and local organizations",
						"A system in which corporations are prevented from influencing technological development or public policy",
						"An approach that attempts to manage social problems through technical expertise and technological solutions",
						"A form of government that rejects technical expertise and relies primarily on traditional political decision-making",
					],
					c: 2,
				},
				{
					q: "Why can technocracy appear appealing in theory?",
					a: [
						"Technical government eliminates all disagreements because social problems can always be reduced to simple technological questions",
						"Technical expertise suggests that complex problems can be managed through rational procedures and specialized knowledge",
						"Technocracy allows political decisions to be avoided because technology automatically determines the best possible outcome",
						"Technocracy guarantees that every social decision will benefit all groups equally without involving power or conflict",
					],
					c: 1,
				},
				{
					q: "Why does technocracy fail to work as completely as its advocates might expect?",
					a: [
						"Social problems are always too simple for technical expertise, so political decision-making becomes unnecessary",
						"Technical procedures are incapable of producing efficient results because technology cannot be used to solve any social problem",
						"Technocracy fails because scientific management gives workers too much autonomy over workplace decisions",
						"Social decisions involve power, conflict, and distribution of rewards that cannot simply be replaced by technical procedures",
					],
					c: 3,
				},
				{
					q: "What was the basic approach of Frederick W. Taylor’s Scientific Management?",
					a: [
						"Managers avoided measuring work processes because workers were considered the best judges of production efficiency",
						"Workers were given complete control over production methods so they could develop their own techniques and procedures",
						"Scientific Management focused primarily on improving social relationships rather than measuring repetitive workplace tasks",
						"Time and motion studies were used to determine how many motions workers should use to complete jobs",
					],
					c: 3,
				},
				{
					q: "Who was expected to benefit from Scientific Management?",
					a: [
						"Workers gained complete autonomy while managers lost responsibility for setting production procedures and standards",
						"Workers could avoid wasted time and earn more through piecework, while managers gained higher yields",
						"Workers and managers benefited equally because Scientific Management eliminated the need for managerial authority",
						"Managers received higher wages while workers were protected from all forms of workplace measurement and supervision",
					],
					c: 1,
				},
				{
					q: "Why did workers oppose Scientific Management?",
					a: [
						"They opposed higher production because it prevented factories from introducing any new technological machinery",
						"They resented losing the limited autonomy they had over how their work was performed",
						"They rejected piecework because it guaranteed higher earnings and gave workers greater control over production decisions",
						"They opposed time and motion studies because managers refused to use any procedures to measure workplace efficiency",
					],
					c: 1,
				},
				{
					q: "Why did managers also have concerns about Scientific Management?",
					a: [
						"They were concerned that workers would no longer receive piecework payments and would instead receive higher fixed wages",
						"They feared that their own decisions would become governed by scientific procedures and strict rules",
						"They believed scientific procedures would give workers complete control over production and eliminate management positions",
						"They opposed Scientific Management because it reduced workplace efficiency and prevented managers from increasing yields",
					],
					c: 1,
				},
				{
					q: "Why was Scientific Management limited to certain workplaces?",
					a: [
						"It was effective only when workers had complete autonomy over production decisions and workplace procedures",
						"It worked mainly in workplaces characterized by repetitive labour processes",
						"It depended on workplaces where managers avoided measuring the number of motions required for individual jobs",
						"It worked primarily in workplaces where employees performed highly creative and unpredictable tasks",
					],
					c: 1,
				},
				{
					q: "What is the basic fallacy of Scientific Management identified in the text?",
					a: [
						"It assumes that social problems can never be influenced by technical procedures or organizational decisions",
						"It assumes technological development is completely independent of political and economic factors affecting workplaces",
						"It assumes workers should make every workplace decision without any involvement from managers or technical experts",
						"It assumes administration and precise procedures can replace politics involving power, conflict, and social rewards",
					],
					c: 3,
				},
				{
					q: "What is meant by the “genetic fix”?",
					a: [
						"Using genetic testing only to identify individuals who are likely to develop inherited physical characteristics",
						"Using gene screening and manipulation to diagnose, cure, or prevent physiological and psychological disorders",
						"Using DNA evidence to identify individuals in criminal investigations while protecting their genetic information",
						"Using genetic technology primarily to increase agricultural production and reduce the cost of food cultivation",
					],
					c: 1,
				},
				{
					q: "What is DNA according to the description of the human genome?",
					a: [
						"A collection of chromosomes that contains only the genetic information associated with inherited diseases",
						"Long chains of genetic material containing instructions for building proteins and forming the basis of life",
						"A scientific instrument used to identify genetic abnormalities during prenatal and postnatal screening",
						"A technological process used to separate and isolate genetic material for medical treatment",
					],
					c: 1,
				},
				{
					q: "How did technological development contribute to the evolution of genetic science?",
					a: [
						"Genetic science advanced primarily through agricultural technologies rather than instruments used to observe and analyze genetic material",
						"Genetic science developed independently of technological tools because researchers could study genes without specialized equipment",
						"Technological advances slowed genetic research by making the study of DNA more dependent on theoretical scientific explanations",
						"Tools such as electron microscopes, automatic sequencers, mapping machines, and computers facilitated genetic research",
					],
					c: 3,
				},
				{
					q: "What was a major goal of the Human Genome Project?",
					a: [
						"To identify and sequence the human genome through an international scientific effort",
						"To establish a worldwide patent system that would give researchers exclusive ownership of human genes",
						"To develop a centralized DNA database containing genetic information from every individual in participating countries",
						"To create genetically modified humans by directly changing the genes associated with inherited disorders",
					],
					c: 0,
				},
				{
					q: "Why are patents on living organisms controversial?",
					a: [
						"Patents prevent any commercial development of genetic technologies and therefore eliminate incentives for research",
						"Patents are controversial because genetic technologies cannot be used for medical or agricultural applications once patented",
						"Patents give governments permanent ownership of all genetic technologies rather than granting rights for a specified period",
						"Patents grant exclusive rights and can create monopolies over genetic ideas, organisms, or processes",
					],
					c: 3,
				},
				{
					q: "What is one argument in favour of patents in genetic technology?",
					a: [
						"Patents ensure that genetic discoveries remain unavailable to commercial organizations and private researchers",
						"Patents can provide incentives for research and innovation through commercialization and licensing fees",
						"Patents guarantee that genetic technologies will be distributed equally regardless of research and development costs",
						"Patents prevent genetic research from producing new commercial enterprises by restricting licensing opportunities",
					],
					c: 1,
				},
				{
					q: "What is a major benefit associated with genetically modified crops?",
					a: [
						"GM crops eliminate the need for pesticides, herbicides, irrigation, and other agricultural inputs in every environment",
						"GM crops always produce greater yields than conventional seeds and completely eliminate agricultural costs",
						"Some GM crops can have improved nutritional value, drought resistance, or lower cultivation costs",
						"GM crops guarantee that low-income countries can produce food without purchasing seeds or using agricultural technologies",
					],
					c: 2,
				},
				{
					q: "Why are genetically modified crops controversial?",
					a: [
						"Concerns include health effects, environmental impacts, cross-pollination, biodiversity loss, and long-term consequences",
						"The main concern is that GM crops cannot be produced quickly enough to affect food production or agricultural practices",
						"GM crops are controversial primarily because conventional selective breeding has always produced identical risks and outcomes",
						"The controversy exists because GM crops are incapable of improving nutritional value or resistance to drought and pests",
					],
					c: 0,
				},
				{
					q: "Why might GM crops not completely solve food security problems in low-income countries?",
					a: [
						"Food insecurity can involve inequality, war, unfair trade practices, and the high cost of GM seeds",
						"Food security problems are unrelated to social and political factors because agricultural technology determines food distribution by itself",
						"Food insecurity is caused only by insufficient crop yields, so GM crops are always an appropriate technical solution",
						"GM crops cannot be cultivated in low-income countries because bio-engineering requires industrialized farming systems everywhere",
					],
					c: 0,
				},
				{
					q: "How do genetically modified crops illustrate limitations of technological fixes?",
					a: [
						"A technological crop solution automatically eliminates inequality, war, and unfair trade practices affecting food security",
						"GM crops demonstrate that social problems can always be solved once a sufficiently advanced biological technology is developed",
						"GM crops solve food security problems only when governments prevent farmers from using conventional seeds and agricultural methods",
						"A technical agricultural solution may not address broader social and political causes of problems such as malnutrition",
					],
					c: 3,
				},
				{
					q: "Why can adult genetic screening be controversial when it has no curative intent?",
					a: [
						"Genetic screening is controversial because adults cannot provide informed consent for medical genetic testing",
						"Adult screening is controversial because genetic information cannot be used for any form of patient care or medical decision-making",
						"Genetic information could potentially be used by organizations such as insurers in ways that raise privacy and fairness concerns",
						"Genetic screening is controversial only because it prevents doctors from identifying inherited disorders before symptoms appear",
					],
					c: 2,
				},
				{
					q: "What individual-rights concerns are associated with DNA testing in criminal investigations?",
					a: [
						"DNA testing raises concerns mainly because criminal investigations cannot use scientific evidence to identify individuals accurately",
						"Centralized DNA databases and mandatory collection can raise privacy and unreasonable search and seizure concerns",
						"DNA testing eliminates civil-liberty concerns because genetic evidence can only be collected with voluntary participation",
						"Centralized DNA databases are considered uncontroversial because genetic information has no relationship to individual privacy",
					],
					c: 1,
				},
				{
					q: "Why can prenatal genetic screening raise ethical concerns?",
					a: [
						"It may identify potential abnormalities and contribute to the devaluation of individuals with genetic defects",
						"It guarantees that all genetic disorders can be cured before birth, eliminating the need for further medical treatment",
						"It prevents parents from learning about potential genetic abnormalities because screening cannot provide useful information before birth",
						"It is controversial mainly because prenatal screening cannot detect any potential genetic abnormalities in developing fetuses",
					],
					c: 0,
				},
				{
					q: "What is a clone, and which first mammal is identified as having been successfully cloned?",
					a: [
						"A genetically modified organism; a human was successfully cloned before Dolly the sheep in the early 1990s",
						"A genetically identical embryo; a cow was successfully cloned in Scotland before researchers cloned Dolly",
						"A genetically screened individual; frogs were the first mammals successfully cloned during the 1950s",
						"A genetic duplicate; Dolly the sheep was successfully cloned in Scotland in 1996",
					],
					c: 3,
				},
				{
					q: "Why is human cloning controversial according to the text?",
					a: [
						"It is controversial because cloning has never been demonstrated successfully in any higher organism",
						"It raises concerns primarily because cloning would eliminate all genetic differences between humans within a single generation",
						"It raises questions about genetic diversity, corporate control, cloning for reproduction, and possible new eugenics",
						"It is controversial only because cloned organisms cannot survive outside laboratory conditions or reproduce naturally",
					],
					c: 2,
				},
				{
					q: "What are stem cells, and what important property do embryonic stem cells have?",
					a: [
						"They are mature cells that can only reproduce their original tissue type and cannot develop into other cell types",
						"They are DNA fragments that can be inserted into embryos to prevent all inherited disorders from developing",
						"They are genetically modified cells used exclusively for treating leukemia and cannot have other medical applications",
						"They are early cells with pluripotency, meaning they can develop into many different cell types in the body",
					],
					c: 3,
				},
				{
					q: "Why has the extraction of embryonic stem cells been controversial?",
					a: [
						"It is controversial because stem cells cannot develop into different cell types or contribute to medical treatment",
						"It is controversial because researchers have never demonstrated any potential medical applications for embryonic stem cells",
						"It raises concerns mainly because stem cells can only be obtained from adults who have already developed genetic disorders",
						"It involves embryos and raises the ethical question of when life begins",
					],
					c: 3,
				},
				{
					q: "What was the primary objective of the eugenics movement?",
					a: [
						"To use genetic screening primarily for agricultural purposes and the development of improved food crops",
						"To attempt to perfect humanity by reinforcing desirable traits and suppressing undesirable ones",
						"To prevent genetic research by arguing that inherited characteristics should never be studied or scientifically manipulated",
						"To improve human health by ensuring that all genetic traits were preserved equally across generations",
					],
					c: 1,
				},
				{
					q: "How can modern genetic intervention relate to eugenics?",
					a: [
						"Genetic technologies could be used to select or reinforce preferred human traits, raising concerns about a renewed eugenics",
						"Genetic technologies eliminate all concerns about eugenics because modern research focuses only on treating existing diseases",
						"Genetic intervention prevents eugenics by ensuring that all genetic traits are treated as equally desirable and undesirable",
						"Genetic intervention is unrelated to eugenics because modern genetic technologies cannot influence inherited characteristics",
					],
					c: 0,
				},
				{
					q: "Why is it incorrect to treat genetic defects as the sole source of many health problems?",
					a: [
						"Genetic defects are the only cause of health problems, although technological interventions cannot yet correct them completely",
						"Genetic defects are never involved in disease because environmental conditions completely determine health outcomes",
						"All diseases are genetically caused, but genetic screening cannot identify the genes responsible for most health conditions",
						"Environmental factors can affect genetic conditions, not all diseases are genetically caused, and some problem genes remain unidentified",
					],
					c: 3,
				},
				{
					q: "What does the phrase “volitional evolution” raise according to the text?",
					a: [
						"It raises the question of whether deliberately directing human evolution is essentially another form of eugenics",
						"It describes the natural process through which environmental factors automatically determine which human genes survive",
						"It means that genetic disorders can always be eliminated through voluntary medical screening and treatment",
						"It refers to the use of agricultural biotechnology to increase the genetic diversity of crops and livestock",
					],
					c: 0,
				},
			],
		},
		textbook: [
			// =========================
			// CHAPTER 1: THE NATURE OF TECHNOLOGY
			// =========================

			{
				q: "What does the textbook identify as the ultimate basis of technology?",
				a: [
					"Knowledge in the social context when applied to technology",
					"Hardware in the social context when applied to technology",
					"Energy in the social context when applied to technology",
					"Money in the social context when applied to technology",
				],
				c: 0,
			},
			{
				q: "Which two elements are identified as the first components of technology?",
				a: [
					"Tools and techniques within technological systems when applied to technology",
					"Science and politics within technological systems when applied to technology",
					"Machines and factories within technological systems when applied to technology",
					"Energy and information within technological systems when applied to technology",
				],
				c: 0,
			},
			{
				q: "Why is organization included in the textbook's definition of technology?",
				a: [
					"Technology requires coordinated human and material inputs",
					"Organization is another word for a machine",
					"Only governments can create technology in the social context",
					"Organizations replace tools and techniques in the social context",
				],
				c: 0,
			},
			{
				q: "What does 'presentism' mean when thinking about technology?",
				a: [
					"Using contemporary technology as the benchmark for judging technologies of the past",
					"Believing all technology is harmful in the social context",
					"Predicting future technological change in technological development",
					"Treating technology as purely scientific in the social context",
				],
				c: 0,
			},
			{
				q: "What distinction does the textbook make between technological advance and progress?",
				a: [
					"Technological advance does not necessarily make things better for everyone",
					"They are exactly the same concept in this broader context",
					"Progress refers only to older technologies in this broader context",
					"Technological advance always produces social improvement in this broader context",
				],
				c: 0,
			},
			{
				q: "What is technological determinism primarily concerned with?",
				a: [
					"The idea that technology can strongly shape social change",
					"The idea that society never affects technology",
					"The rejection of technological change in the social context",
					"The use of technology only in factories",
				],
				c: 0,
			},
			// =========================
			// CHAPTER 2: WINNERS AND LOSERS
			// =========================

			{
				q: "Why can technological change produce both winners and losers?",
				a: [
					"Its effects can benefit some groups while disadvantaging others",
					"All technologies distribute benefits equally in the social context",
					"Technology affects only consumers in technological development",
					"Technological change has no economic effects in this broader context",
				],
				c: 0,
			},
			{
				q: "Who were the Luddites?",
				a: [
					"English workers who opposed aspects of industrial technological change",
					"Scientists who promoted computers in technological development",
					"Engineers who designed steam engines in the social context",
					"Farmers who introduced irrigation in technological development",
				],
				c: 0,
			},
			{
				q: "What was a major concern behind Luddite resistance?",
				a: [
					"New machinery threatened established work and livelihoods",
					"Machines were too expensive for governments in this broader context",
					"Science was replacing religion in technological development",
					"Factories could not produce enough goods in this broader context",
				],
				c: 0,
			},
			{
				q: "What does neo-Luddism generally involve?",
				a: [
					"Contemporary criticism or resistance to technologies seen as socially harmful",
					"A movement to increase factory automation in this broader context",
					"A method for developing software in the social context",
					"A theory that all technology is ancient",
				],
				c: 0,
			},
			{
				q: "What question is raised by the chapter's discussion of 'Whose Technology?'?",
				a: [
					"Who controls technology and who benefits from it",
					"Who invented the first computer in the social context",
					"Who owns all scientific knowledge in the social context",
					"Who operates every machine in technological development",
				],
				c: 0,
			},
			{
				q: "What limitation of technology does the chapter emphasize?",
				a: [
					"Technology cannot by itself determine the social outcomes of its use",
					"Technology can solve every social problem in this broader context",
					"Technology always creates equal benefits in the social context",
					"Technology eliminates political choices in technological development",
				],
				c: 0,
			},
			// =========================
			// CHAPTER 3: SOURCES OF TECHNOLOGICAL CHANGE
			// =========================

			{
				q: "How does the textbook characterize technological change?",
				a: [
					"As a social process involving many actors and conditions",
					"As an entirely individual process in the social context",
					"As a process controlled only by scientists",
					"As an automatic result of economic growth",
				],
				c: 0,
			},
			{
				q: "What does the 'D' in R&D stand for?",
				a: [
					"Development in the social context when applied to technology",
					"Diffusion in the social context when applied to technology",
					"Demand in the social context when applied to technology",
					"Design in the social context when applied to technology",
				],
				c: 0,
			},
			{
				q: "What is a reverse salient in technological development?",
				a: [
					"A bottleneck or lagging component that holds back a larger system",
					"The most advanced part of a system",
					"A failed market survey in technological development",
					"A type of patent in technological development",
				],
				c: 0,
			},
			{
				q: "What is meant by the 'technology push' model?",
				a: [
					"New technological possibilities help drive innovation and adoption",
					"Consumers always create inventions first in the social context",
					"Governments prohibit new products in technological development",
					"Demand is irrelevant to innovation in the social context",
				],
				c: 0,
			},
			{
				q: "What is meant by the 'market pull' model?",
				a: [
					"Demand for products or services helps stimulate technological innovation",
					"Technology develops without users in technological development",
					"Markets prevent technological change in technological development",
					"Only military organizations drive innovation in the social context",
				],
				c: 0,
			},
			{
				q: "Why can market timing matter for a new technology?",
				a: [
					"A technology may arrive before users or markets are ready to adopt it",
					"All technologies are immediately profitable in the social context",
					"Markets never influence adoption in technological development",
					"Timing matters only for military weapons in this broader context",
				],
				c: 0,
			},
			// =========================
			// CHAPTER 4: SCIENTIFIC KNOWLEDGE AND TECHNOLOGICAL ADVANCE
			// =========================

			{
				q: "How does the textbook distinguish science from technology?",
				a: [
					"Science seeks knowledge about the natural world, while technology applies knowledge to practical purposes",
					"Science and technology are identical in the social context",
					"Technology studies only nature while science builds machines",
					"Science is always newer than technology in this broader context",
				],
				c: 0,
			},
			{
				q: "What historical relationship between science and technology does the chapter emphasize?",
				a: [
					"They were often separated institutionally and developed somewhat independently",
					"They have always been one profession in this broader context",
					"Technology did not exist before modern science",
					"Science always directly preceded every technology in this broader context",
				],
				c: 0,
			},
			{
				q: "How can technology facilitate scientific discovery?",
				a: [
					"New instruments and techniques can make previously inaccessible observations possible",
					"Technology prevents scientists from collecting data in this broader context",
					"Technology replaces scientific theories in technological development",
					"Technology makes experimentation unnecessary in technological development",
				],
				c: 0,
			},
			{
				q: "How can successful technology help legitimate science?",
				a: [
					"Practical technological achievements can demonstrate the usefulness of scientific knowledge",
					"Technology proves every scientific claim in the social context",
					"Technology eliminates scientific uncertainty in technological development",
					"Technology makes science independent of evidence in this broader context",
				],
				c: 0,
			},
			{
				q: "What does translating science into technology involve?",
				a: [
					"Turning scientific knowledge into workable techniques, devices, or processes",
					"Replacing experiments with opinions in technological development",
					"Converting all science into mathematics in the social context",
					"Removing social considerations from design in the social context",
				],
				c: 0,
			},
			{
				q: "What do science and technology have in common?",
				a: [
					"Both depend on systematic knowledge, skills, and organized practices",
					"Neither requires specialized knowledge in technological development",
					"Both are entirely independent of society in this broader context",
					"Both have identical goals in every situation",
				],
				c: 0,
			},
			// =========================
			// CHAPTER 5: CULTURAL DIFFUSION AND NON-DIFFUSION
			// =========================

			{
				q: "What does technological diffusion refer to?",
				a: [
					"The spread of a technology from one setting or society to another",
					"The destruction of obsolete technology in the social context",
					"The invention of a new machine in this broader context",
					"The patenting of every technology in the social context",
				],
				c: 0,
			},
			{
				q: "Why are 'clever copyists' important to technological change?",
				a: [
					"People and societies can learn from and adapt technologies developed elsewhere",
					"Copying prevents all innovation in technological development",
					"Only inventors can use technology in the social context",
					"Copying is always illegal in technological development",
				],
				c: 0,
			},
			{
				q: "What is the difference between adaptation and adoption?",
				a: [
					"Adoption involves accepting a technology, while adaptation involves modifying it to fit circumstances",
					"They are identical terms in technological development",
					"Adaptation means rejecting technology in technological development",
					"Adoption always requires invention in technological development",
				],
				c: 0,
			},
			{
				q: "What does the example of learning to make steel in old Japan illustrate?",
				a: [
					"Technology can be learned, adapted, and developed within a different cultural setting",
					"Japan rejected all foreign technologies in the social context",
					"Steelmaking requires no social learning in the social context",
					"Technology cannot cross cultural boundaries in the social context",
				],
				c: 0,
			},
			{
				q: "What is 'appropriate technology' concerned with?",
				a: [
					"Technologies suited to the social, economic, and environmental conditions of their users",
					"Using the most expensive technology available in this broader context",
					"Using only technologies invented locally in the social context",
					"Replacing all traditional practices in technological development",
				],
				c: 0,
			},
			{
				q: "How can patents affect technological diffusion?",
				a: [
					"They can provide incentives for invention while also restricting access to protected technologies",
					"They always make technologies freely available in this broader context",
					"They eliminate ownership claims in technological development",
					"They prevent all technological innovation in the social context",
				],
				c: 0,
			},
			// =========================
			// CHAPTER 6: SOCIAL CONSTRUCTION AND DIFFUSION
			// =========================

			{
				q: "What does the social construction of technology emphasize?",
				a: [
					"Social groups and their interests help shape what technologies become",
					"Technology develops independently of society in the social context",
					"Only engineers determine technological meaning in the social context",
					"Consumers never influence design in technological development",
				],
				c: 0,
			},
			{
				q: "What does it mean for a technology to 'work' in a social-construction perspective?",
				a: [
					"Its technical performance and its acceptance and use within a social setting both matter",
					"It must operate without users in the social context",
					"It must be profitable immediately in the social context",
					"It must be approved by a government",
				],
				c: 0,
			},
			{
				q: "How do consumers and organizations affect technological diffusion?",
				a: [
					"Their choices, resources, practices, and expectations influence adoption",
					"They have no influence once a technology is invented",
					"Only governments decide adoption in technological development",
					"Consumers can adopt technology without changing anything",
				],
				c: 0,
			},
			{
				q: "What is the 'NIH Syndrome' discussed in the chapter?",
				a: [
					"Resistance to ideas because they were not developed within one's own organization",
					"A medical condition caused by technology in this broader context",
					"A method for measuring innovation in the social context",
					"A patenting strategy within technological systems when applied to technology",
				],
				c: 0,
			},
			{
				q: "What does inclusion mean in the context of technological development?",
				a: [
					"Different groups can be included or excluded through design choices and practices",
					"All technologies automatically include everyone in the social context",
					"Inclusion concerns only software licensing in the social context",
					"Inclusion means eliminating all user choices in this broader context",
				],
				c: 0,
			},
			{
				q: "What is path dependency?",
				a: [
					"Prior choices can shape and constrain the options available later",
					"Future choices completely erase past decisions in this broader context",
					"Technology develops without historical influence in the social context",
					"Only government decisions create technological paths in this broader context",
				],
				c: 0,
			},
			// =========================
			// CHAPTER 7: TECHNOLOGY, ENERGY, AND THE ENVIRONMENT
			// =========================

			{
				q: "What major environmental problem is strongly associated with fossil-fuel use?",
				a: [
					"Air pollution and climate change in the social context",
					"Reduced biodiversity from all technologies in the social context",
					"The disappearance of all renewable energy in this broader context",
					"Universal soil fertility within technological systems when applied to technology",
				],
				c: 0,
			},
			{
				q: "Why does the textbook discuss transitioning away from fossil fuels?",
				a: [
					"Fossil-fuel use creates environmental costs that motivate alternatives",
					"Fossil fuels cannot produce energy in the social context",
					"Renewable energy does not exist in the social context",
					"Fossil fuels are used only in transportation",
				],
				c: 0,
			},
			{
				q: "Which is an alternative to fossil fuels discussed in the chapter?",
				a: [
					"Renewable energy sources within technological systems when applied to technology",
					"Coal gasification only within technological systems when applied to technology",
					"Lead batteries as a fuel in the social context",
					"Manual labor in this broader context when applied to technology",
				],
				c: 0,
			},
			{
				q: "What does 'doing more with less' refer to in environmental technology?",
				a: [
					"Improving efficiency so that fewer resources are used for a given output",
					"Producing less while using more resources in this broader context",
					"Eliminating all technological systems in technological development",
					"Increasing fuel consumption within technological systems when applied to technology",
				],
				c: 0,
			},
			{
				q: "Why can government policies affect environmental outcomes?",
				a: [
					"Policies can shape incentives, regulations, and the adoption of technologies",
					"Governments have no effect on markets in this broader context",
					"Environmental technologies are independent of policy in this broader context",
					"Only consumers can affect energy use in this broader context",
				],
				c: 0,
			},
			{
				q: "Why does the chapter ask whether technology is the problem or the solution?",
				a: [
					"Technology can contribute to environmental problems while also possible ways to address them",
					"Technology is always either harmful or beneficial",
					"Technology has no environmental effects in the social context",
					"Environmental problems are unrelated to technology in this broader context",
				],
				c: 0,
			},
			// =========================
			// CHAPTER 8: TOOLS FOR ENVIRONMENTAL ASSESSMENT
			// =========================

			{
				q: "What is the purpose of environmental assessment tools?",
				a: [
					"To evaluate and compare the environmental impacts of technologies and products",
					"To calculate only financial profits in the social context",
					"To determine whether a product is patented",
					"To measure consumer popularity in technological development",
				],
				c: 0,
			},
			{
				q: "Why does the chapter consider matters of scale?",
				a: [
					"Environmental effects can look different depending on the scale of analysis",
					"Scale has no effect on environmental assessment",
					"Only local effects matter in technological development",
					"Only global effects matter in technological development",
				],
				c: 0,
			},
			{
				q: "What does the phone-in-your-pocket case study illustrate?",
				a: [
					"A common device can depend on complex materials, production, use, and disposal systems",
					"Phones have no environmental impacts in the social context",
					"Phones are produced entirely by one company",
					"Digital products require no physical resources in this broader context",
				],
				c: 0,
			},
			{
				q: "What is a commodity chain?",
				a: [
					"The connected sequence through goods and materials are produced, moved, and used",
					"A list of retail prices in the social context",
					"A single factory's production schedule in the social context",
					"A patent database within technological systems when applied to technology",
				],
				c: 0,
			},
			{
				q: "What is an externality?",
				a: [
					"A cost or benefit of an activity that is not fully reflected in the direct transaction",
					"A cost paid entirely by the producer",
					"A government subsidy within technological systems when applied to technology",
					"A product's retail price in technological development",
				],
				c: 0,
			},
			{
				q: "Why can some technological impacts be difficult to measure?",
				a: [
					"Some effects are indirect, dispersed, delayed, or difficult to assign monetary values",
					"All impacts are immediately measurable in the social context",
					"Only financial impacts exist in technological development",
					"Environmental effects occur only during manufacturing in this broader context",
				],
				c: 0,
			},
			// =========================
			// CHAPTER 9: MEDICAL TECHNOLOGIES
			// =========================

			{
				q: "Why can new medical technologies involve trade-offs?",
				a: [
					"They can provide benefits while also creating costs, risks, ethical questions, or unequal access",
					"Medical technologies have only positive effects in this broader context",
					"Medical technologies never involve uncertainty in the social context",
					"Trade-offs occur only with old medicine in this broader context",
				],
				c: 0,
			},
			{
				q: "What is a central concern of medical ethics?",
				a: [
					"How medical technologies should be used in ways consistent with ethical principles",
					"How to maximize machine speed in the social context",
					"How to eliminate all medical choices in this broader context",
					"How to patent every treatment in the social context",
				],
				c: 0,
			},
			{
				q: "Why does the chapter ask 'When Does Life End?'",
				a: [
					"Medical technologies can complicate definitions and decisions concerning death",
					"Technology makes death impossible in technological development",
					"Only hospitals can define life in the social context",
					"The question concerns computer shutdowns in the social context",
				],
				c: 0,
			},
			{
				q: "What are 'halfway technologies'?",
				a: [
					"Technologies that partially address a problem without fully resolving its underlying causes",
					"Technologies that are used for half a year",
					"Technologies that require no medical knowledge in this broader context",
					"Technologies used only in developing countries in this broader context",
				],
				c: 0,
			},
			{
				q: "What kind of issue can arise when deciding whether to adopt an expensive medical technology?",
				a: [
					"The balance between medical benefits, costs, risks, and access",
					"Whether technology should replace doctors entirely in this broader context",
					"Whether all patients should receive identical treatment",
					"Whether medical research should stop in the social context",
				],
				c: 0,
			},
			{
				q: "Why can medical technology create ethical dilemmas even when it works technically?",
				a: [
					"Technical success does not by itself determine whether its use is ethically acceptable",
					"Ethics applies only when technology fails in this broader context",
					"Medical devices cannot affect ethical decisions in this broader context",
					"Technical performance and ethics are identical in this broader context",
				],
				c: 0,
			},
			// =========================
			// CHAPTER 10: GENETIC TECHNOLOGIES
			// =========================

			{
				q: "What is the 'genetic fix' idea?",
				a: [
					"The expectation that genetic interventions can correct or prevent particular problems",
					"The use of computers to repair DNA files",
					"A method of patenting machines in the social context",
					"A farming technique unrelated to genes in this broader context",
				],
				c: 0,
			},
			{
				q: "Why has patenting genes been controversial?",
				a: [
					"It raises questions about ownership and the boundaries of intellectual property over biological information",
					"Biological genes cannot be investigated with scientific methods in any social setting",
					"Patent rules have no influence on the costs or direction of scientific research",
					"Every gene is a manufactured product created through technological development",
				],
				c: 0,
			},
			{
				q: "How can genetic technologies be used in agriculture?",
				a: [
					"They can be used to alter organisms or traits in crops and livestock",
					"They can only diagnose human diseases in this broader context",
					"They eliminate the need for farming in this broader context",
					"They affect only farm machinery in the social context",
				],
				c: 0,
			},
			{
				q: "What is genetic screening used for?",
				a: [
					"Identifying genetic characteristics or risks in individuals or populations",
					"Creating computer networks within technological systems when applied to technology",
					"Measuring crop prices within technological systems when applied to technology",
					"Replacing all medical diagnoses in technological development",
				],
				c: 0,
			},
			{
				q: "What ethical questions surround cloning?",
				a: [
					"Questions about safety, identity, reproduction, and the purposes for cloning might be used",
					"Whether computers can be copied in the social context",
					"Whether plants need sunlight in technological development",
					"Whether patents should expire in technological development",
				],
				c: 0,
			},
			{
				q: "Why are genetic interventions described as having perils?",
				a: [
					"Changing genetic makeup can have unintended consequences and ethical implications",
					"Genes never interact with other biological systems",
					"Genetic interventions are always harmless in the social context",
					"Only economic risks are involved in the social context",
				],
				c: 0,
			},
			// =========================
			// CHAPTER 11: WORK IN NONINDUSTRIAL SOCIETIES
			// =========================

			{
				q: "What does the chapter's discussion of early tools emphasize?",
				a: [
					"Tools greatly expanded human capabilities and changed patterns of work",
					"Early humans had no technologies in the social context",
					"Tools were used only for warfare in this broader context",
					"Technology began with factories in technological development",
				],
				c: 0,
			},
			{
				q: "What does the !Kung example challenge?",
				a: [
					"The assumption that people in nonindustrial societies necessarily spend all their time working",
					"The idea that agriculture requires labor in this broader context",
					"The importance of tools in technological development",
					"The existence of leisure in technological development",
				],
				c: 0,
			},
			{
				q: "How did agriculture transform work?",
				a: [
					"It created more settled production systems and changed patterns of labor and time",
					"It eliminated work within technological systems when applied to technology",
					"It made tools unnecessary in technological development",
					"It made all societies nomadic in the social context",
				],
				c: 0,
			},
			{
				q: "What is one irony of agricultural 'progress' discussed by the chapter?",
				a: [
					"Greater productive capacity could be accompanied by harder or less flexible work",
					"Agriculture always reduced population in technological development",
					"Farming eliminated social organization in technological development",
					"Agriculture made all work recreational in the social context",
				],
				c: 0,
			},
			{
				q: "What role did guilds play in craft production?",
				a: [
					"They organized and regulated artisans and aspects of craft work",
					"They replaced all farmers in technological development",
					"They operated only military forces in the social context",
					"They eliminated specialized skills in technological development",
				],
				c: 0,
			},
			{
				q: "How did clocks affect working patterns?",
				a: [
					"They helped coordinate and regulate work according to standardized measures of time",
					"They made time irrelevant in technological development",
					"They eliminated schedules within technological systems when applied to technology",
					"They were used only for religious ceremonies",
				],
				c: 0,
			},
			// =========================
			// CHAPTER 12: TECHNOLOGY AND JOBS
			// =========================

			{
				q: "Why has technological unemployment been a recurring concern?",
				a: [
					"New technologies can replace or reduce demand for some kinds of labor",
					"Technology never changes jobs in technological development",
					"Automation affects only consumers in technological development",
					"Employment cannot change with technology in the social context",
				],
				c: 0,
			},
			{
				q: "What is one argument for optimism about technology and employment?",
				a: [
					"Technological change can create new jobs and industries as well as eliminate some jobs",
					"Every worker keeps the same job forever",
					"Technology always creates more jobs than it removes",
					"Employment is unrelated to technology in the social context",
				],
				c: 0,
			},
			{
				q: "How can technological change create jobs indirectly?",
				a: [
					"New technologies can generate demand for complementary products, services, and workers",
					"Only the inventor receives employment in the social context",
					"New technologies eliminate all supporting industries in this broader context",
					"Indirect effects occur only in agriculture in this broader context",
				],
				c: 0,
			},
			{
				q: "Why does the chapter argue that robots are not necessarily ready to take over all work?",
				a: [
					"Many tasks remain difficult to automate because they require flexibility, judgment, or complex interaction",
					"Robots cannot perform any physical tasks in this broader context",
					"Robots are banned everywhere in technological development",
					"Automation has already ended in technological development",
				],
				c: 0,
			},
			{
				q: "How can technology affect income inequality?",
				a: [
					"It can change the rewards to different skills and alter the distribution of income",
					"Technology has identical effects on every worker",
					"Technology affects only prices in technological development",
					"Income inequality is unrelated to technology in this broader context",
				],
				c: 0,
			},
			{
				q: "How can globalization interact with technological change and jobs?",
				a: [
					"Technology can make it easier to coordinate production across locations and contribute to changes in employment",
					"Globalization prevents technological change in technological development",
					"Technology stops international production in technological development",
					"Jobs cannot move between countries in the social context",
				],
				c: 0,
			},
			// =========================
			// CHAPTER 13: TECHNOLOGICAL CHANGE AND LIFE ON THE JOB
			// =========================

			{
				q: "What did industrial production change about work?",
				a: [
					"It increasingly organized work around machinery, factories, and specialized processes",
					"It eliminated machines within technological systems when applied to technology",
					"It returned most workers to subsistence farming",
					"It removed all division of labor in this broader context",
				],
				c: 0,
			},
			{
				q: "What is machine-paced labor?",
				a: [
					"Work in the pace is substantially determined by the operation of machinery",
					"Work performed only by machine operators in this broader context",
					"Work with no schedules in technological development",
					"Work controlled entirely by workers in the social context",
				],
				c: 0,
			},
			{
				q: "How can industrial technology affect worker autonomy?",
				a: [
					"Highly structured machinery and production systems can constrain how workers perform tasks",
					"Machines always increase autonomy in technological development",
					"Technology has no effect on work organization",
					"Autonomy depends only on wages in the social context",
				],
				c: 0,
			},
			{
				q: "What is the division of labor?",
				a: [
					"Breaking production into specialized tasks performed by different workers",
					"Giving one worker every task in the social context",
					"Eliminating specialization in this broader context when applied to technology",
					"Replacing workers with managers in technological development",
				],
				c: 0,
			},
			{
				q: "What was scientific management intended to do?",
				a: [
					"Analyze and organize work to improve efficiency and control of production",
					"Eliminate measurement from factories in technological development",
					"Increase worker discretion in every task in this broader context",
					"Replace machines with craft labor in the social context",
				],
				c: 0,
			},
			{
				q: "Which newer forms of work are discussed in the chapter?",
				a: [
					"Telework and the gig economy in the social context",
					"Only agricultural labor within technological systems when applied to technology",
					"Only guild craftsmanship within technological systems when applied to technology",
					"Only military service within technological systems when applied to technology",
				],
				c: 0,
			},
			// =========================
			// CHAPTER 14: PRINTING, LITERACY, AND MEDIA
			// =========================

			{
				q: "Why was the printing revolution significant?",
				a: [
					"It greatly expanded the ability to reproduce and circulate written information",
					"It ended literacy within technological systems when applied to technology",
					"It eliminated books within technological systems when applied to technology",
					"It affected only governments in technological development",
				],
				c: 0,
			},
			{
				q: "How did printing contribute to the expansion of knowledge?",
				a: [
					"It made written materials easier to reproduce and distribute widely",
					"It prevented scientific communication in technological development",
					"It reduced the number of available texts",
					"It restricted books to monasteries in the social context",
				],
				c: 0,
			},
			{
				q: "How were printing and the rise of Protestantism connected?",
				a: [
					"Printed materials helped circulate religious texts and ideas",
					"Printing prevented religious debate in technological development",
					"Protestantism banned printed Bibles in technological development",
					"The two developments were unrelated in the social context",
				],
				c: 0,
			},
			{
				q: "How did literacy and printing reinforce each other?",
				a: [
					"More printed material encouraged literacy, while literate populations created demand for printed material",
					"Literacy reduced demand for books in the social context",
					"Printing made reading unnecessary in technological development",
					"Only governments could become literate in the social context",
				],
				c: 0,
			},
			{
				q: "What change is associated with digitizing the news?",
				a: [
					"News can be distributed electronically and updated rapidly through digital media",
					"News must remain in print in the social context",
					"Newspapers became impossible to access in the social context",
					"Digital news cannot be reproduced in the social context",
				],
				c: 0,
			},
			{
				q: "What issue does 'reading digitally' raise?",
				a: [
					"Digital reading can change how people encounter, navigate, and process written material",
					"Digital text cannot contain information in the social context",
					"Reading behavior is unaffected by media in this broader context",
					"Digital reading eliminates literacy in technological development",
				],
				c: 0,
			},
			// =========================
			// CHAPTER 15: ELECTRONIC MEDIA
			// =========================

			{
				q: "What was the telegraph's major communication significance?",
				a: [
					"It allowed messages to travel rapidly over long distances using electrical signals",
					"It transmitted television images in technological development",
					"It required no coded signals in the social context",
					"It replaced all printed books in the social context",
				],
				c: 0,
			},
			{
				q: "Who is commonly associated with the practical development of radio, though not its sole inventor?",
				a: [
					"Guglielmo Marconi in this broader context when applied to technology",
					"Johannes Gutenberg in this broader context when applied to technology",
					"Tim Berners-Lee in this broader context when applied to technology",
					"James Watt in this broader context when applied to technology",
				],
				c: 0,
			},
			{
				q: "What helped make radio a commercial medium in the United States?",
				a: [
					"Broadcasting developed alongside advertising, private ownership, and commercial financing",
					"Radio was funded only by monasteries in this broader context",
					"Radio could not transmit news in the social context",
					"Commercial broadcasting was impossible in technological development",
				],
				c: 0,
			},
			{
				q: "Why did governments become involved in broadcasting?",
				a: [
					"Radio and television used scarce frequencies and had important public effects",
					"Broadcasting had no public significance in the social context",
					"Governments invented every program in technological development",
					"Television could not reach audiences in the social context",
				],
				c: 0,
			},
			{
				q: "What concern has surrounded violence on television?",
				a: [
					"Researchers and policymakers have debated possible effects of exposure to televised violence",
					"Television violence has never been studied in this broader context",
					"Violence appears only in news broadcasts in this broader context",
					"Television cannot influence viewers in technological development",
				],
				c: 0,
			},
			{
				q: "How has television affected politics?",
				a: [
					"It has changed how political information, candidates, and events are presented to mass audiences",
					"It eliminated political communication in technological development",
					"It made campaigns impossible in technological development",
					"It affects only entertainment in technological development",
				],
				c: 0,
			},
			// =========================
			// CHAPTER 16: THE INTERNET AGE
			// =========================

			{
				q: "What was ARPANET?",
				a: [
					"An early computer network developed with support from the U.S. Department of Defense",
					"A commercial television network in technological development",
					"A social media company in technological development",
					"A satellite television system in technological development",
				],
				c: 0,
			},
			{
				q: "What important networking principle was used by ARPANET?",
				a: [
					"Breaking information into packets that could be transmitted through a network",
					"Sending every message as a physical letter",
					"Using only one permanent communication path in this broader context",
					"Encoding every message as a television signal",
				],
				c: 0,
			},
			{
				q: "Who developed the World Wide Web while working at CERN?",
				a: [
					"Tim Berners-Lee in this broader context when applied to technology",
					"Guglielmo Marconi in this broader context when applied to technology",
					"Johannes Gutenberg in this broader context when applied to technology",
					"Charles Perrow in this broader context when applied to technology",
				],
				c: 0,
			},
			{
				q: "What is a network effect?",
				a: [
					"A service can become more valuable as more people use it",
					"A network becomes less useful when more people join",
					"A network can work only with one user",
					"A network effect concerns only electricity in this broader context",
				],
				c: 0,
			},
			{
				q: "What is the digital divide?",
				a: [
					"Differences in access to and effective use of digital technologies",
					"A division between computer programs in the social context",
					"The separation of the internet from phones",
					"A method of encrypting data in the social context",
				],
				c: 0,
			},
			{
				q: "Why is intellectual property an issue in the Internet age?",
				a: [
					"Digital information can be copied and distributed easily, raising questions about ownership and control",
					"Digital information cannot be copied in the social context",
					"Copyright applies only to physical machines in this broader context",
					"The internet eliminates ownership in technological development",
				],
				c: 0,
			},
			// =========================
			// CHAPTER 17: ISSUES IN ICTs
			// =========================

			{
				q: "What issue has been debated regarding video games and gaming?",
				a: [
					"Their possible effects on behavior, health, social interaction, and learning",
					"Whether games can use electricity in the social context",
					"Whether games existed before computers in the social context",
					"Whether games can be sold in the social context",
				],
				c: 0,
			},
			{
				q: "What is one potential educational or career-related benefit discussed for esports?",
				a: [
					"It can involve engagement with STEM and related skills",
					"It eliminates the need for education in this broader context",
					"It prevents teamwork within technological systems when applied to technology",
					"It requires no technology in technological development",
				],
				c: 0,
			},
			{
				q: "What are cryptocurrencies?",
				a: [
					"Digital forms of value that use cryptographic technologies and decentralized systems in many implementations",
					"Printed government banknotes within technological systems when applied to technology",
					"Analog radio signals within technological systems when applied to technology",
					"Medical technologies in this broader context when applied to technology",
				],
				c: 0,
			},
			{
				q: "What concern is associated with social media harms?",
				a: [
					"Social media can contribute to problems such as harassment, misinformation, or other negative effects",
					"Social media has no social consequences in this broader context",
					"Social media cannot affect communication in the social context",
					"Only governments use social media in the social context",
				],
				c: 0,
			},
			{
				q: "What is disinformation?",
				a: [
					"False or misleading information that is deliberately spread",
					"Any information that is difficult to understand",
					"Accidental spelling errors within technological systems when applied to technology",
					"A form of hardware in technological development",
				],
				c: 0,
			},
			{
				q: "What can algorithms contribute to online information environments?",
				a: [
					"They can shape what users see, including through recommendations, targeting, and personalization",
					"They only repair computer hardware in the social context",
					"They prevent all bias in technological development",
					"They operate without using information in the social context",
				],
				c: 0,
			},
			// =========================
			// CHAPTER 18: WEAPONS AND THEIR CONSEQUENCES
			// =========================

			{
				q: "How did military technology influence ancient warfare?",
				a: [
					"Weapons and military organization shaped tactics, political power, and the outcomes of conflicts",
					"Ancient warfare was independent of technology in this broader context",
					"Weapons were used only for hunting in this broader context",
					"Military technology began with firearms in the social context",
				],
				c: 0,
			},
			{
				q: "What was a major military advantage of the medieval horse?",
				a: [
					"Mounted warfare supported the power of heavily equipped cavalry",
					"Horses eliminated the need for weapons in this broader context",
					"Horses made castles unnecessary immediately in the social context",
					"Mounted warfare was used only for transport",
				],
				c: 0,
			},
			{
				q: "What did the longbow demonstrate about military technology?",
				a: [
					"A relatively accessible weapon could challenge established military arrangements and defenses",
					"Longbows were useful only for hunting in this broader context",
					"Longbows ended all warfare in technological development",
					"Longbows were firearms within technological systems when applied to technology",
				],
				c: 0,
			},
			{
				q: "What was the gunpowder revolution?",
				a: [
					"A major transformation in warfare associated with the adoption of gunpowder weapons",
					"The invention of the printing press in this broader context",
					"The replacement of all ships by aircraft",
					"The elimination of artillery in technological development",
				],
				c: 0,
			},
			{
				q: "How did gunpowder weapons contribute to changes in political organization?",
				a: [
					"They helped alter military power and contributed to the development of centralized states",
					"They made governments unnecessary in technological development",
					"They eliminated taxation within technological systems when applied to technology",
					"They reduced the importance of armies in this broader context",
				],
				c: 0,
			},
			{
				q: "What does the chapter's discussion of battleships illustrate?",
				a: [
					"Naval technology can shape military strategy, organizational culture, and international power",
					"Ships have no political significance in the social context",
					"Battleships were used only for commerce in this broader context",
					"Naval technology never changes warfare in the social context",
				],
				c: 0,
			},
			// =========================
			// CHAPTER 19: THE ERA OF SMART WEAPONS
			// =========================

			{
				q: "What is a cruise missile?",
				a: [
					"A guided missile designed to travel toward a target using navigation and propulsion systems",
					"A conventional artillery shell without guidance in this broader context",
					"A surveillance camera within technological systems when applied to technology",
					"A type of tank in technological development",
				],
				c: 0,
			},
			{
				q: "What are smart bombs or precision-guided munitions designed to do?",
				a: [
					"Improve the ability to direct a weapon toward a selected target",
					"Increase the randomness of bombing in the social context",
					"Eliminate the need for aircraft in the social context",
					"Operate only as defensive shields in the social context",
				],
				c: 0,
			},
			{
				q: "What is high-tech surveillance used for?",
				a: [
					"Detecting, monitoring, and collecting information about people, places, or activities",
					"Producing food in this broader context when applied to technology",
					"Printing newspapers in this broader context when applied to technology",
					"Manufacturing textiles in this broader context when applied to technology",
				],
				c: 0,
			},
			{
				q: "What is one military use of drones?",
				a: [
					"They can conduct surveillance or carry out strikes without placing a pilot in the aircraft",
					"They can only transport civilians in the social context",
					"They are used only for weather forecasting",
					"They cannot be remotely controlled in the social context",
				],
				c: 0,
			},
			{
				q: "What is one cost of increasing technological sophistication in weapons?",
				a: [
					"Greater complexity can bring financial, technical, organizational, and maintenance burdens",
					"Sophistication always makes weapons cheaper in the social context",
					"Complexity eliminates training needs in technological development",
					"Advanced systems require no infrastructure in the social context",
				],
				c: 0,
			},
			{
				q: "What is asymmetrical warfare?",
				a: [
					"Conflict in opposing sides have substantially different capabilities or strategies",
					"War fought only with equal armies in this broader context",
					"A conflict without technology in technological development",
					"A form of naval communication in the social context",
				],
				c: 0,
			},
			// =========================
			// CHAPTER 20: HOW NEW WEAPONS EMERGE
			// =========================

			{
				q: "What does 'action and reaction' mean in military technological development?",
				a: [
					"One side's innovations can stimulate responses and countermeasures by opponents",
					"Military technology develops without opponents in the social context",
					"Weapons never influence strategy in technological development",
					"Only civilian technology creates military change in this broader context",
				],
				c: 0,
			},
			{
				q: "Why can social structure influence military technology?",
				a: [
					"Organizations, institutions, doctrines, and interests affect technologies are developed and adopted",
					"Military technology is chosen only by physics",
					"Organizations cannot affect weapons in technological development",
					"Doctrine has no relation to equipment in this broader context",
				],
				c: 0,
			},
			{
				q: "What does the chapter's discussion of the air weapon illustrate?",
				a: [
					"Organizational interests can shape how new military technologies are understood and used",
					"Aircraft were accepted immediately everywhere in the social context",
					"Air power has no organizational implications in this broader context",
					"Air weapons developed independently of military institutions",
				],
				c: 0,
			},
			{
				q: "How can social revolution enlarge the scale of warfare?",
				a: [
					"Political and social transformations can mobilize more people and resources for war",
					"Revolutions always reduce military capacity in the social context",
					"Social change cannot affect armies in the social context",
					"War becomes impossible after revolutions in the social context",
				],
				c: 0,
			},
			{
				q: "What does industrial technology provide for warfare?",
				a: [
					"Large-scale production and infrastructure for weapons, transport, and military logistics",
					"Only individual hand tools in technological development",
					"No additional production capacity in technological development",
					"Only communication services within technological systems when applied to technology",
				],
				c: 0,
			},
			{
				q: "Why is controlling military technologies difficult?",
				a: [
					"Military technologies can spread, be difficult to regulate, and involve competing security interests",
					"All governments agree on every weapon in this broader context",
					"Weapons cannot cross borders in technological development",
					"Military technologies are always publicly controlled in this broader context",
				],
				c: 0,
			},
			// =========================
			// CHAPTER 21: ACCIDENTS, DISASTERS, AND NEGATIVE CONSEQUENCES
			// =========================

			{
				q: "What is a 'simple' technological failure?",
				a: [
					"A failure that may arise from a relatively straightforward breakdown or error",
					"A failure that requires no consequences in this broader context",
					"A failure caused only by natural disasters",
					"A failure that cannot be investigated in this broader context",
				],
				c: 0,
			},
			{
				q: "What are 'normal accidents' in Charles Perrow's framework?",
				a: [
					"Accidents that can arise from complex interactions and tightly coupled systems",
					"Accidents that occur only because workers are careless",
					"Accidents that are always predictable in the social context",
					"Accidents caused only by weather in the social context",
				],
				c: 0,
			},
			{
				q: "What does tight coupling mean in complex technological systems?",
				a: [
					"Parts or processes are closely connected so changes can propagate rapidly",
					"Components are completely independent in technological development",
					"Systems have no feedback in technological development",
					"All components are manually operated in the social context",
				],
				c: 0,
			},
			{
				q: "Why can responsibility be difficult to assign after a technological disaster?",
				a: [
					"Multiple decisions, organizations, and system conditions may contribute to the outcome",
					"Only one person is always responsible in this broader context",
					"Technology cannot involve organizations in technological development",
					"Victims never need to be considered in this broader context",
				],
				c: 0,
			},
			{
				q: "What is a chronic disaster?",
				a: [
					"A harmful condition that persists over time rather than occurring as one isolated event",
					"A harmful event that begins and ends within exactly one twenty-four-hour period",
					"A natural hazard whose effects cannot be influenced by human decisions or actions",
					"A system failure that causes no harm to people or communities over time",
				],
				c: 0,
			},
			{
				q: "What does the chapter's discussion of infrastructure emphasize?",
				a: [
					"Technological systems depend on interconnected physical and organizational systems whose failures can have cascading effects",
					"Technological development is independent of the physical and organizational infrastructure around it",
					"Failures in infrastructure are always contained and cannot affect connected systems",
					"Infrastructure consists only of buildings, excluding networks and organized services",
				],
				c: 0,
			},
			// =========================
			// CHAPTER 22: ORGANIZATIONS AND TECHNOLOGICAL CHANGE
			// =========================

			{
				q: "How can technology be a cause of organizational structure?",
				a: [
					"The characteristics of a technology can influence how organizations divide work and coordinate activities",
					"Technology has no effect on organizations in this broader context",
					"Organizations always predate every technology in the social context",
					"Only laws determine structure in technological development",
				],
				c: 0,
			},
			{
				q: "How can organizational structure be a consequence of technology?",
				a: [
					"Organizations may change their structures in response to new technologies",
					"Organizations never adapt within technological systems when applied to technology",
					"Technology cannot change communication in technological development",
					"Structure is unrelated to equipment in the social context",
				],
				c: 0,
			},
			{
				q: "Why can organizational size affect technological innovation?",
				a: [
					"Size can influence resources, specialization, communication, and the ability to support innovation",
					"Size has no relationship to innovation in this broader context",
					"Only small organizations innovate in technological development",
					"Only governments can innovate in technological development",
				],
				c: 0,
			},
			{
				q: "How have new information technologies affected organizations?",
				a: [
					"They can change communication, coordination, information processing, and work practices",
					"They eliminate all organizational hierarchies in the social context",
					"They affect only hardware manufacturers in the social context",
					"They make information less important in the social context",
				],
				c: 0,
			},
			{
				q: "What are interorganizational relations?",
				a: [
					"Relationships among organizations that can influence technological development and adoption",
					"Relationships only within one department in the social context",
					"Personal relationships unrelated to technology in the social context",
					"Government ownership of all firms in the social context",
				],
				c: 0,
			},
			{
				q: "What role can entrepreneurs play in organizations and technological change?",
				a: [
					"They can identify opportunities, mobilize resources, and help introduce new technologies",
					"They only operate existing machines in the social context",
					"They cannot affect organizational change in the social context",
					"They work exclusively for governments in the social context",
				],
				c: 0,
			},
			// =========================
			// CHAPTER 23: PROFESSIONS, EXPERTISE, AND ETHICS
			// =========================

			{
				q: "Why are experts important in shaping technology?",
				a: [
					"They possess specialized knowledge that can influence technical choices and policy decisions",
					"Experts have no role in technology in this broader context",
					"Experts only operate machines in technological development",
					"Expertise is unrelated to decision-making in the social context",
				],
				c: 0,
			},
			{
				q: "What role do engineers play in the control of technology?",
				a: [
					"Engineering decisions can shape how technologies are designed, implemented, and constrained",
					"Engineers only perform administrative work in the social context",
					"Engineers cannot influence safety in technological development",
					"Engineering has no ethical dimension in the social context",
				],
				c: 0,
			},
			{
				q: "Why does the chapter discuss institutional norms in science?",
				a: [
					"Scientific institutions establish expectations about conduct, evidence, and professional behavior",
					"Science operates without norms in technological development",
					"Norms replace evidence within technological systems when applied to technology",
					"Scientific ethics applies only to engineers in this broader context",
				],
				c: 0,
			},
			{
				q: "What is an ethical problem with focusing only on technological means?",
				a: [
					"A technically effective means can still serve ethically troubling ends",
					"Technical means are always morally neutral in every context",
					"Ends never matter within technological systems when applied to technology",
					"Ethics applies only to unsuccessful technologies in this broader context",
				],
				c: 0,
			},
			{
				q: "Why can expert disagreement matter in public policy?",
				a: [
					"Different experts may interpret evidence, uncertainty, and appropriate action differently",
					"Experts always agree on every issue in this broader context",
					"Disagreement means evidence is irrelevant in the social context",
					"Experts cannot affect policy in technological development",
				],
				c: 0,
			},
			{
				q: "What tension can arise between expertise and democratic decision-making?",
				a: [
					"Technical expertise can inform decisions while democratic institutions must also address public values and choices",
					"Experts should always replace democratic institutions in this broader context",
					"Democracy makes expertise unnecessary in technological development",
					"Technical issues never involve public values in this broader context",
				],
				c: 0,
			},
			// =========================
			// CHAPTER 24: GOVERNING TECHNOLOGY
			// =========================

			{
				q: "How can governments shape technological change?",
				a: [
					"Through laws, regulation, funding, procurement, standards, and other policies",
					"Governments can influence technology only through patents",
					"Governments have no technological role in the social context",
					"Governments only respond after technologies disappear in this broader context",
				],
				c: 0,
			},
			{
				q: "What constitutional power in the United States concerns intellectual property?",
				a: [
					"Congress can promote science and useful arts by securing limited exclusive rights to authors and inventors",
					"Congress can prevent inventions from being developed or used throughout society",
					"The Constitution prohibits patents and other protections for technological inventions",
					"The judiciary, rather than Congress, has exclusive control over every invention",
				],
				c: 0,
			},
			{
				q: "What was the Bayh-Dole Act of 1980 important for?",
				a: [
					"It changed how federally funded research inventions could be managed and commercialized",
					"It abolished all patents in technological development",
					"It ended university research in technological development",
					"It prohibited technology transfer in technological development",
				],
				c: 0,
			},
			{
				q: "Why does the government fund science and technology research?",
				a: [
					"Public funding can support research whose benefits may not be captured by private markets alone",
					"Government research has no public purpose in this broader context",
					"Only private firms can perform research in this broader context",
					"Government funding always produces immediate profits in this broader context",
				],
				c: 0,
			},
			{
				q: "What is one reason governments establish institutions to guide technology?",
				a: [
					"Technologies can have broad social consequences requiring regulation, oversight, or public coordination",
					"Technology never affects the public in the social context",
					"Institutions prevent all innovation in technological development",
					"Only scientists need institutions in technological development",
				],
				c: 0,
			},
			{
				q: "What is meant by democratic control of technology?",
				a: [
					"Public institutions and citizens have a role in shaping decisions about technological development and use",
					"Only engineers should make all technological decisions",
					"Technology is outside politics in technological development",
					"Democratic control means banning technology in the social context",
				],
				c: 0,
			},
			// =========================
			// TEXTBOOK OVERVIEW
			// =========================

			{
				q: "What central relationship does the textbook examine throughout its chapters?",
				a: [
					"Technology shapes society while social, economic, cultural, and political forces shape technology",
					"Technology develops independently of society in the social context",
					"Society is unaffected by technology in the social context",
					"Only economics determines technology in technological development",
				],
				c: 0,
			},
			{
				q: "Which broad issue connects technological change to globalization?",
				a: [
					"Technologies can facilitate worldwide connections while societies and cultures respond differently",
					"Globalization prevents technology from spreading in the social context",
					"Technology has no role in globalization in this broader context",
					"Globalization affects only agriculture in technological development",
				],
				c: 0,
			},
			{
				q: "Why does the textbook discuss inequality in relation to technology?",
				a: [
					"Technological change can alter employment, skills, wealth, and access to opportunities",
					"Technology always reduces inequality in technological development",
					"Inequality is unrelated to technological change in this broader context",
					"Technology affects only environmental conditions in the social context",
				],
				c: 0,
			},
			{
				q: "Which pair of topics reflects the book's concern with the health of Earth and its inhabitants?",
				a: [
					"Environmental technologies and medical/genetic technologies in this broader context",
					"Printing and guilds only in technological development",
					"Military weapons and clocks only in the social context",
					"Television and newspapers only in technological development",
				],
				c: 0,
			},
			{
				q: "Why does the textbook include both technological benefits and technological disruptions?",
				a: [
					"Technological change can create opportunities while also producing risks, costs, and unintended consequences",
					"Technology has only negative consequences in the social context",
					"Technology has only positive consequences in the social context",
					"Benefits and disruptions cannot occur together in this broader context",
				],
				c: 0,
			},
			{
				q: "What broad question does the final part of the textbook address?",
				a: [
					"How organizations, experts, professions, and governments shape and control technology",
					"How to eliminate all technology in the social context",
					"How to return every society to preindustrial life",
					"How to make technology independent of politics",
				],
				c: 0,
			},
		],
		finalExam: {
			chapter3: [
				// Chapter 3 - The Sources of Technological Change

				{
					q: "Contrast technological determinism with social constructivism as ways of interpreting the interaction of technological and social change.",
					a: [
						"Technological determinism views technology as shaping society, while social constructivism emphasizes how social forces shape technological development.",
						"Technological determinism views society as controlling technology, while social constructivism views technology as developing independently of society.",
						"Technological determinism focuses on economic forces, while social constructivism focuses exclusively on individual inventors.",
						"Technological determinism explains technological failure, while social constructivism explains only successful inventions.",
					],
					c: 0,
				},
				{
					q: "Briefly articulate the Great Breakthrough Thesis.",
					a: [
						"Technological progress primarily results from government funding and large-scale industrial research.",
						"Major technological advances are primarily the result of individual geniuses and their revolutionary inventions.",
						"Technological progress occurs mainly through the transfer of existing technologies between industries.",
						"Technological advances are driven almost entirely by consumer demand and market competition.",
					],
					c: 1,
				},
				{
					q: "What does R&D stand for?",
					a: [
						"Research and Design",
						"Resources and Development",
						"Research and Development",
						"Review and Distribution",
					],
					c: 2,
				},
				{
					q: "How is scaling up related to R&D?",
					a: [
						"It involves turning research results into products or processes suitable for large-scale production.",
						"It involves increasing the number of researchers working on an existing laboratory project.",
						"It involves expanding the market for a product before its development has been completed.",
						"It involves replacing older technologies with entirely new inventions.",
					],
					c: 0,
				},
				{
					q: "Why is scaling up an important part of technological advancement?",
					a: [
						"It allows inventors to avoid the need for further research and experimentation.",
						"It ensures that new technologies can be patented before competitors develop similar products.",
						"It makes technologies practical and affordable to produce or use on a much larger scale.",
						"It guarantees that a new invention will immediately attract enough customers to become profitable.",
					],
					c: 2,
				},
				{
					q: "In what ways did Charles Babbage’s computer provide a preview of today’s computers? What ideas and/or parts of his computer exist in modern computers?",
					a: [
						"It introduced wireless networking, graphical interfaces, and electronic touchscreens.",
						"It included input devices, a processor, a control unit, memory storage, and an output mechanism.",
						"It used transistors, integrated circuits, and magnetic disks to perform electronic calculations.",
						"It introduced internet connectivity, operating systems, and computer programming languages.",
					],
					c: 1,
				},
				{
					q: "What were some of the late 20th century technologies that were essential to the survival of the internal combustion engine?",
					a: [
						"Laser sensors and satellite navigation systems used to monitor vehicle locations.",
						"Microprocessors and computers used to regulate spark timing and air-fuel ratios.",
						"Digital cameras and wireless communication systems used to improve vehicle safety.",
						"Hydrogen fuel cells and electric motors used to replace conventional engine components.",
					],
					c: 1,
				},
				{
					q: "Why was tetraethyl lead an important contributor to the improvement of internal combustion engines?",
					a: [
						"It allowed engines to use lower-quality fuel while eliminating the need for spark plugs.",
						"It allowed higher compression ratios, improving engine power and fuel economy.",
						"It reduced engine temperatures by replacing the need for conventional cooling systems.",
						"It allowed engines to operate without requiring changes to their combustion chambers.",
					],
					c: 1,
				},
				{
					q: "What were some of the products and production methods developed in the bicycle industry that were subsequently used by the emerging automobile industry?",
					a: [
						"Ball bearings, spoke wheels, drive chains, electrical resistance welding, and stamped components.",
						"Hydraulic brakes, diesel engines, pneumatic suspension, and computer-controlled assembly lines.",
						"Steam turbines, magnetic storage, electrical generators, and interchangeable electronic circuits.",
						"Fuel injection, catalytic converters, electronic ignition, and computerized engine controls.",
					],
					c: 0,
				},
				{
					q: "What do economists mean by effective demand?",
					a: [
						"The general public's awareness that a new technology has become available.",
						"The desire for a product combined with the ability and willingness to pay for it.",
						"The number of companies capable of producing a particular technological invention.",
						"The amount of research funding available to develop a new product or process.",
					],
					c: 1,
				},
				{
					q: "What do economists mean by belated demand?",
					a: [
						"Demand that appears before a technology has been developed or introduced.",
						"Demand that disappears when a competing technology becomes available.",
						"Demand that emerges only after a technology has existed for some time and its potential uses become recognized.",
						"Demand that remains consistently high despite increases in the price of a technology.",
					],
					c: 2,
				},
				{
					q: "Why are some technologies considered to be ahead of their time?",
					a: [
						"They are technically impossible to manufacture using the materials available at the time.",
						"They are introduced before people recognize their usefulness or develop an effective demand for them.",
						"They are designed specifically for markets that have already become saturated.",
						"They require less development than existing technologies and therefore become obsolete quickly.",
					],
					c: 1,
				},
				{
					q: "Why did photographic portrait studios prosper during the second half of the 19th century?",
					a: [
						"Photography became a requirement for government identification and employment.",
						"The growing commercial and industrial middle class wanted affordable portraits that reflected upper-class status.",
						"Portrait studios replaced newspapers as the primary source of public information.",
						"The aristocracy began rejecting painted portraits in favour of inexpensive photographs.",
					],
					c: 1,
				},
				{
					q: "Does demand-pull affect revolutionary technology? Does it affect current technology gaining refinement? Why?",
					a: [
						"It strongly affects revolutionary technology but has little influence on refinements because existing products have established markets.",
						"It has little influence on revolutionary breakthroughs because their uses are uncertain, but strongly affects refinements with predictable markets.",
						"It affects both equally because consumers always know which new technologies they will eventually need.",
						"It affects neither because technological development is determined entirely by scientific discoveries.",
					],
					c: 1,
				},
				{
					q: "In what sectors of the economy are market forces of limited relevance for technological advance?",
					a: [
						"Retail and entertainment, where consumer preferences determine most production decisions.",
						"Agriculture and transportation, where production costs always determine technological choices.",
						"Military and medical sectors, where national security and human well-being can outweigh cost considerations.",
						"Manufacturing and construction, where competition prevents expensive technological development.",
					],
					c: 2,
				},
				{
					q: "Why do centrally planned economies have a poor record of fostering technological advance?",
					a: [
						"They rely too heavily on competition between private businesses and independent inventors.",
						"They prioritize unpredictable research over the production of established goods.",
						"Their bureaucratic routines, production quotas, and reward systems discourage risky innovation.",
						"They provide excessive financial rewards to managers who develop new products.",
					],
					c: 2,
				},
				{
					q: "Why is a market economy particularly effective in stimulating technological advance?",
					a: [
						"It eliminates financial risks and guarantees that all inventions will become commercially successful.",
						"It provides financial incentives, encourages competition, and responds to demand for supporting products and services.",
						"It allows businesses to avoid competition by relying on government-controlled production quotas.",
						"It prioritizes research without requiring inventors to consider consumer needs or production costs.",
					],
					c: 1,
				},
				{
					q: "What is one of the main arguments of the social constructivist approach to technological change?",
					a: [
						"Technologies succeed because they are always technically superior to competing alternatives.",
						"Technological outcomes are shaped by social structures, interest groups, and the distribution of power.",
						"Technological development follows a predictable path regardless of social circumstances.",
						"Technological progress depends primarily on the availability of natural resources.",
					],
					c: 1,
				},
				{
					q: "What is technological closure?",
					a: [
						"The point at which a technology is accepted as the established way of doing things while alternatives become marginalized.",
						"The point at which research into a technology ends because its original inventor retires.",
						"The process of removing outdated technologies from manufacturing facilities.",
						"The stage at which a technology becomes too expensive for businesses to continue producing.",
					],
					c: 0,
				},
				{
					q: "Why are incremental improvements important to technological advancement?",
					a: [
						"They eliminate the need for major technological breakthroughs in every industry.",
						"Their cumulative effects can produce substantial improvements in productivity and performance.",
						"They allow companies to avoid investing in research and development.",
						"They prevent established technologies from being replaced by competing inventions.",
					],
					c: 1,
				},
				{
					q: "What does the term reverse salient describe in technological development?",
					a: [
						"A successful technology that becomes less profitable as consumer demand increases.",
						"A bottleneck or obstacle that restricts the continued development of a technological system.",
						"A process where an industry abandons its existing manufacturing techniques.",
						"A situation where a new invention is developed without any supporting technologies.",
					],
					c: 1,
				},
				{
					q: "Why is the transfer of technology between different industries not always automatic?",
					a: [
						"Industries are generally unwilling to use technologies that were originally developed elsewhere.",
						"Technology transfer requires people and organizations with suitable knowledge, incentives, and connections between industries.",
						"Technologies developed for one industry cannot be modified to solve problems in another.",
						"Industries must independently recreate all technologies before they can adopt them.",
					],
					c: 1,
				},
				{
					q: "What does the concept of technology as a coupling process emphasize?",
					a: [
						"Technological innovation results from a continuous interaction between science, technology, and the market.",
						"Technological innovation occurs when scientific research is completely separated from commercial activity.",
						"Technological development depends on one individual connecting unrelated inventions.",
						"Technological advances occur when businesses eliminate the need for experimental development.",
					],
					c: 0,
				},
				{
					q: "Which of the following is an example of a noneconomic source of technological advance discussed in Chapter 3?",
					a: [
						"Businesses reducing production costs to increase their profit margins.",
						"Manufacturers developing products to respond to increasing consumer demand.",
						"Individuals pursuing scientific questions out of curiosity or enjoyment without an immediate practical purpose.",
						"Companies investing in new equipment to compete with other producers.",
					],
					c: 2,
				},
				{
					q: "Why can technological development in the military and medical sectors differ from development in cost-sensitive industries?",
					a: [
						"These sectors are not affected by technological limitations or the need for further research.",
						"Their decisions can prioritize national security, saving lives, and alleviating pain over minimizing costs.",
						"Their products are generally developed without government involvement or public funding.",
						"Their technologies are primarily selected according to their ability to reduce manufacturing expenses.",
					],
					c: 1,
				},
			],
			chapter23: [
				// Chapter 23 - Professions, Expertise, and Ethics

				{
					q: '1. What implications does Francis Bacon\'s aphorism "Knowledge is Power" have regarding the concentration of knowledge amongst the scientific and technological elite in modern societies?',
					a: [
						"Those who possess specialized knowledge can gain influence over decisions and resources, concentrating power among scientific and technological experts.",
						"Scientific knowledge is distributed equally throughout society, preventing any particular group from gaining political influence.",
						"Technological knowledge reduces the importance of expertise by allowing everyone to make equally informed decisions.",
						"The concentration of knowledge ensures that governments must rely exclusively on scientific experts when creating policies.",
					],
					c: 0,
				},
				{
					q: "2. How might this concentration of knowledge—and therefore power—affect democratic participation?",
					a: [
						"It increases participation by ensuring that citizens have equal access to specialized technical information.",
						"It can limit participation because ordinary citizens may lack the knowledge needed to challenge or influence decisions made by experts.",
						"It eliminates political disagreements by allowing technical experts to make decisions without public involvement.",
						"It encourages direct democracy by transferring decision-making authority from elected officials to individual citizens.",
					],
					c: 1,
				},
				{
					q: "3. Do scientific experts ever encounter difficulties converting their knowledge into power? Think about climate change.",
					a: [
						"No, scientific expertise automatically translates into political authority when evidence is widely available.",
						"Yes, because scientific experts generally lack the technical knowledge needed to explain complex environmental issues.",
						"Yes, because political ideology, special interests, and public disagreement can prevent scientific evidence from influencing policy.",
						"No, because governments are legally required to follow the recommendations of scientific organizations.",
					],
					c: 2,
				},
				{
					q: "4. Identify the reasons why engineers in particular have had a hard time converting their knowledge into power.",
					a: [
						"Engineers generally lack specialized knowledge and are unable to participate in organizational decision-making.",
						"Engineers often work as employees, have limited influence over organizational goals, and remain subject to managerial authority.",
						"Engineers are prohibited from entering management positions or communicating with government officials.",
						"Engineering organizations generally discourage technical specialization and prioritize political involvement.",
					],
					c: 1,
				},
				{
					q: "5. Why are technical issues often not solved on the basis of purely technical considerations?",
					a: [
						"Technical information is usually too unreliable to support decisions about modern technologies.",
						"Engineers generally disagree about the scientific principles behind technological developments.",
						"Technical decisions are also influenced by political interests, economic concerns, organizational power, and competing social priorities.",
						"Modern technologies are too complicated for experts to evaluate without relying on public opinion.",
					],
					c: 2,
				},
				{
					q: "6. Who was Thorstein Veblen?",
					a: [
						"A sociologist and economist who advocated giving engineers and technical experts greater control over industrial society.",
						"An industrial entrepreneur who argued that private business owners should control all technological development.",
						"A political scientist who believed that technological decisions should be made exclusively by elected representatives.",
						"An engineer who developed the first theories of corporate management and organizational hierarchy.",
					],
					c: 0,
				},
				{
					q: "7. What was Thorstein Veblen's prescription for the governance of a technologically advanced society?",
					a: [
						"Allowing financial institutions to determine which technologies should be developed and produced.",
						'Transferring control of business enterprises to a "Soviet of Technicians" consisting of engineers and technical experts.',
						"Giving elected politicians complete authority over industrial production and technological research.",
						"Replacing large industrial organizations with independent inventors and small private businesses.",
					],
					c: 1,
				},
				{
					q: '8. As formulated by John Kenneth Galbraith, what is the "technostructure"?',
					a: [
						"A government department responsible for regulating technological research and development.",
						"A group of independent scientists who determine the direction of national scientific research.",
						"A system of automated machinery that replaces human involvement in industrial decision-making.",
						"The managers and engineers with specialized knowledge and talent who plan and make decisions within modern corporations.",
					],
					c: 3,
				},
				{
					q: "9. Why does the movement of engineers into managerial positions have the paradoxical result of reducing the influence and authority of engineers?",
					a: [
						"Managers are required to abandon all technical knowledge and become entirely dependent on other employees.",
						"Engineering and management require different priorities, and engineers entering management may adopt managerial values instead of maintaining their professional identity.",
						"Engineers in management are legally prevented from making decisions involving technological development.",
						"Managerial positions generally eliminate the need for specialized knowledge within large organizations.",
					],
					c: 1,
				},
				{
					q: '10. What is a "whistle-blower"?',
					a: [
						"An employee who reports wrongdoing within an organization to the public or an outside authority.",
						"A manager who reports poor employee performance through an organization's internal procedures.",
						"An engineer who develops new technologies without receiving permission from management.",
						"A government official who investigates organizations without disclosing their findings.",
					],
					c: 0,
				},
				{
					q: "11. How does the aftermath of the Challenger disaster illustrate the perils of being a whistle-blower?",
					a: [
						"Engineers who raised concerns were immediately promoted because their warnings prevented the disaster.",
						"Roger Boisjoly was praised by his employer and received financial compensation for reporting the technical problems.",
						"Roger Boisjoly faced isolation and professional consequences after exposing concerns about the shuttle's safety.",
						"The engineers involved were prohibited from providing information to the government investigation.",
					],
					c: 2,
				},
				{
					q: "12. What is the central characteristic of a professional's work?",
					a: [
						"The ability to manage large organizations and supervise employees across different departments.",
						"The possession and application of specialized knowledge that is generally limited to members of the profession.",
						"The ability to make decisions without being accountable to clients or employers.",
						"The responsibility to follow instructions from government agencies rather than professional organizations.",
					],
					c: 1,
				},
				{
					q: "13. What does professional autonomy mean?",
					a: [
						"Professionals have the ability to regulate their own work and exercise independent judgment within their area of expertise.",
						"Professionals are required to work independently without interacting with other members of their occupation.",
						"Professionals have complete authority over the organizations that employ them.",
						"Professionals are exempt from ethical standards and external regulation.",
					],
					c: 0,
				},
				{
					q: "14. What is one important purpose of professional codes of ethics?",
					a: [
						"To ensure that professionals prioritize their employers' financial interests above all other concerns.",
						"To eliminate disagreements between professionals and the organizations that employ them.",
						"To protect clients and the public while establishing standards for professional conduct and competence.",
						"To prevent individuals outside a profession from participating in technological development.",
					],
					c: 2,
				},
				{
					q: "15. According to the National Society of Professional Engineers, what responsibility should engineers place above other professional obligations?",
					a: [
						"Protecting the financial interests and reputation of their employers.",
						"Maintaining their professional independence from other engineering organizations.",
						"Ensuring that technological projects are completed within their original budgets.",
						"Holding paramount the safety, health, and welfare of the public.",
					],
					c: 3,
				},
				{
					q: "16. What ethical conflict can arise when an engineer's responsibility to the public conflicts with their responsibilities to an employer?",
					a: [
						"The conflict between utilitarian ethics, which considers the greatest good, and duty-driven ethics, which emphasizes obligations to a particular role.",
						"The conflict between scientific research and technological development, which prevents engineers from completing projects.",
						"The conflict between professional autonomy and public education, which prevents engineers from sharing technical information.",
						"The conflict between economic competition and scientific discovery, which eliminates the need for professional standards.",
					],
					c: 0,
				},
				{
					q: "17. What is one major limitation engineers face while working as employees of organizations?",
					a: [
						"They generally have no freedom to determine how technical tasks should be completed.",
						"They can often decide how to complete assigned work but have little influence over what goals or projects are selected.",
						"They are required to make all organizational decisions independently of management.",
						"They are generally excluded from technical discussions involving their own projects.",
					],
					c: 1,
				},
				{
					q: "18. Why can organizational hierarchies make whistleblowing particularly difficult?",
					a: [
						"They require employees to publish all internal concerns before reporting them to management.",
						"They prevent managers from controlling how information moves between departments.",
						"They allow employees at lower levels to overrule decisions made by senior management.",
						"They give senior officials authority over lower-level employees and can suppress information that challenges management.",
					],
					c: 3,
				},
				{
					q: "19. Why might employees who report wrongdoing directly to outside organizations or the media face negative consequences?",
					a: [
						"Organizations may view going outside established communication channels as disloyalty or a challenge to authority.",
						"Outside organizations are generally prohibited from receiving information about workplace safety.",
						"Employees automatically lose their professional qualifications when they criticize management publicly.",
						"Whistleblowing prevents organizations from conducting internal investigations into technical problems.",
					],
					c: 0,
				},
				{
					q: "20. What happened to Roger Boisjoly after he provided evidence about the safety concerns surrounding the Challenger launch?",
					a: [
						"He was appointed to lead the engineering team responsible for future shuttle launches.",
						"He was ostracized at Morton-Thiokol, experienced serious personal difficulties, and eventually left his job.",
						"He was found responsible for the O-ring failure and permanently prohibited from engineering work.",
						"He received immediate support from his employer and continued working on NASA projects.",
					],
					c: 1,
				},
				{
					q: "21. Why might professional engineering associations provide limited support to whistle-blowers?",
					a: [
						"They generally lack access to information about the technical decisions made by their members.",
						"They are legally required to protect employers from criticism by their employees.",
						"They may be dominated by business interests and prioritize the concerns of industries over individual engineers.",
						"They focus exclusively on investigating technological failures after they have caused public harm.",
					],
					c: 2,
				},
				{
					q: "22. What does the Ford Pinto case illustrate about engineers and organizational decision-making?",
					a: [
						"Engineers can always prevent unsafe products from being released if they provide sufficient technical evidence.",
						"Companies generally prioritize public safety over financial considerations when making product decisions.",
						"Moving engineers into management automatically gives them greater independence from business interests.",
						"Financial considerations and managerial priorities can override safety concerns, while engineers may be reluctant to challenge organizational decisions.",
					],
					c: 3,
				},
				{
					q: "23. Why can scientific experts have difficulty influencing public policy even when there is strong scientific agreement?",
					a: [
						"Political leaders and influential groups may reject or challenge scientific findings because of ideological positions or special interests.",
						"Scientific organizations are generally unwilling to communicate their findings to elected representatives.",
						"Public policy decisions are legally required to exclude evidence produced by independent researchers.",
						"Scientific agreement usually means that the underlying evidence is too uncertain to influence government decisions.",
					],
					c: 0,
				},
				{
					q: "24. What is one important difference between engineers and traditional independent professionals such as doctors and lawyers?",
					a: [
						"Engineers generally have no specialized knowledge that distinguishes them from other occupations.",
						"Engineers have historically worked mainly as employees of organizations, giving employers greater influence over their professional activities.",
						"Engineers are not expected to follow professional ethical standards or maintain technical competence.",
						"Engineers are generally prohibited from establishing independent consulting practices.",
					],
					c: 1,
				},
				{
					q: "25. What broader lesson does Chapter 23 emphasize about the relationship between expertise and power?",
					a: [
						"Possessing specialized knowledge automatically guarantees authority over technological and political decisions.",
						"Professional expertise is generally more influential than economic and political interests in modern societies.",
						"Technical knowledge can provide opportunities for influence, but organizational hierarchies, political interests, and economic priorities can restrict its power.",
						"Technological decisions are most effective when experts are completely separated from organizations and governments.",
					],
					c: 2,
				},
			],
			safeFood: [
				{
					q: "How is food insecurity in Indigenous communities explained by historical colonialism?",
					a: [
						"It resulted from the destruction of traditional food systems, loss of land, and government control over food access.",
						"It developed mainly because Indigenous communities gradually abandoned agriculture for imported foods.",
						"It was caused primarily by the inability of Indigenous communities to adapt to modern food production.",
						"It emerged because traditional food systems could not provide enough food for growing populations.",
					],
					c: 0,
				},
				{
					q: "According to the authors, why is food insecurity not simply a matter of individual failure?",
					a: [
						"It is primarily caused by individual choices about nutrition and household spending.",
						"It is connected to broader systems of colonialism, land dispossession, and government policies.",
						"It occurs because individuals do not have enough knowledge about traditional food preparation.",
						"It is mainly the result of differences in food preferences between Indigenous generations.",
					],
					c: 1,
				},
				{
					q: "How do the authors explain the disagreement between Indigenous peoples and Canadian government policies regarding the selling of caught wildlife?",
					a: [
						"Indigenous peoples generally prefer commercial sales, while governments encourage traditional sharing.",
						"Indigenous peoples reject all government involvement in wildlife conservation and food distribution.",
						"Government restrictions can prevent traditional food sharing and selling, while Indigenous practices emphasize relationships, community, and access to harvested foods.",
						"Government policies prohibit all forms of hunting, while Indigenous communities depend entirely on commercial fishing.",
					],
					c: 2,
				},
				{
					q: "How do government regulations intended to improve Indigenous food security sometimes create additional barriers?",
					a: [
						"They require traditional foods to meet costly inspection and processing standards that many communities cannot access.",
						"They provide too much funding for local food programs, making community participation difficult.",
						"They prevent Indigenous communities from purchasing food from conventional grocery stores.",
						"They require all traditional foods to be harvested exclusively by government employees.",
					],
					c: 0,
				},
				{
					q: "Which example demonstrates how government limitations on Indigenous hunting, fishing, and trapping have undermined traditional food practices?",
					a: [
						"Providing Indigenous communities with unrestricted access to commercial fishing equipment.",
						"Replacing provincial hunting laws with community-developed harvesting agreements.",
						"Offering financial assistance to all Indigenous hunters and fishers.",
						"Imposing catch limits, seasonal restrictions, firearms licensing, and controls over harvesting routes.",
					],
					c: 3,
				},
				{
					q: "How is the term 'risk' defined by the Canadian Food Inspection Agency in relation to traditional wild foods?",
					a: [
						"Wild foods are considered safe when they are harvested using traditional methods.",
						"Wild foods are considered high risk because they have not been produced, inspected, or processed in a federally inspected facility.",
						"Risk refers exclusively to the possibility that wildlife populations will become endangered.",
						"Risk is determined by whether traditional foods contain fewer nutrients than market-based foods.",
					],
					c: 1,
				},
				{
					q: "Why might the Canadian Food Inspection Agency's definition of food risk conflict with the interests and rights of Indigenous peoples?",
					a: [
						"It encourages Indigenous communities to replace all traditional foods with imported foods.",
						"It prevents Indigenous peoples from participating in any form of food production.",
						"It can restrict access to traditional foods and their sharing by applying industrial food standards to Indigenous harvesting practices.",
						"It requires Indigenous communities to use traditional foods instead of commercially produced foods.",
					],
					c: 2,
				},
				{
					q: "Why should Indigenous peoples continue emphasizing the importance of land and culture in efforts to improve food security?",
					a: [
						"Traditional foods are connected to identity, cultural practices, spirituality, and relationships with the land.",
						"Land ownership is the only factor that determines whether a community can afford nutritious food.",
						"Cultural practices are separate from food security and should be addressed independently.",
						"Traditional foods are important primarily because they can be sold for higher prices than market-based foods.",
					],
					c: 0,
				},
				{
					q: "How did residential schools impact Indigenous food security?",
					a: [
						"They encouraged children to maintain traditional harvesting and food preparation practices.",
						"They provided children with greater access to traditional foods and community ceremonies.",
						"They improved the transfer of traditional food knowledge between generations.",
						"They used starvation and food-based punishment, discouraged traditional foods, and disrupted the transfer of cultural knowledge and harvesting skills.",
					],
					c: 3,
				},
				{
					q: "What is one important consequence of residential schools for the intergenerational transfer of Indigenous food knowledge?",
					a: [
						"Children became more familiar with traditional harvesting practices through formal instruction.",
						"Children became disconnected from their communities, languages, and traditional food practices, disrupting the transfer of knowledge.",
						"Traditional food knowledge became more widely available through government educational programs.",
						"Traditional harvesting became less important because children were encouraged to return to their communities.",
					],
					c: 1,
				},
				{
					q: "What do the authors mean when they describe food insecurity as part of the 'architecture' of settler colonialism?",
					a: [
						"Food insecurity is an accidental consequence of modern food transportation systems.",
						"Food insecurity is caused entirely by environmental conditions unrelated to government policy.",
						"Control over food systems is built into colonial structures and helps maintain control over Indigenous peoples and their lands.",
						"Food insecurity is a temporary problem that will disappear through economic development.",
					],
					c: 2,
				},
				{
					q: "What is meant by the term 'Indigenous food sovereignty' in the context of the article?",
					a: [
						"The ability of Indigenous peoples to control their own food systems and maintain their traditional food practices.",
						"The ability of governments to determine which foods Indigenous communities are permitted to consume.",
						"The replacement of traditional harvesting with commercially produced agricultural products.",
						"The creation of a national food inspection system specifically for Indigenous communities.",
					],
					c: 0,
				},
				{
					q: "According to the authors, what does settler colonialism involve?",
					a: [
						"A temporary system of trade that encourages cultural exchange between populations.",
						"A system of domination, exploitation, and land theft intended to establish permanent occupation.",
						"A process through which Indigenous communities voluntarily transfer control of their food systems.",
						"A government strategy focused exclusively on improving agricultural productivity.",
					],
					c: 1,
				},
				{
					q: "Which factors have contributed to the loss of Indigenous access to traditional foods over time?",
					a: [
						"Increased community participation in traditional harvesting and food sharing.",
						"The expansion of Indigenous-controlled food processing facilities.",
						"The introduction of more accessible traditional food markets.",
						"Forced migration, land dispossession, climate change, and environmental contamination.",
					],
					c: 3,
				},
				{
					q: "How did the destruction of the bison contribute to the colonial control of Indigenous food systems?",
					a: [
						"It increased the availability of traditional foods across the Prairie regions.",
						"It encouraged Indigenous communities to establish independent commercial food industries.",
						"It removed an important traditional food source and helped disrupt Indigenous connections to the land.",
						"It allowed Indigenous communities to maintain their traditional food practices without government interference.",
					],
					c: 2,
				},
				{
					q: "What was the purpose of the Pass System introduced in 1885?",
					a: [
						"To control Indigenous peoples' movement within and outside their communities through government travel approval.",
						"To provide Indigenous hunters with permission to sell traditional foods commercially.",
						"To establish independent transportation systems between Indigenous communities.",
						"To allow Indigenous communities to manage their own provincial hunting regulations.",
					],
					c: 0,
				},
				{
					q: "How did provincial hunting and game regulations contribute to the government's colonial objectives?",
					a: [
						"They guaranteed Indigenous communities unrestricted access to traditional hunting territories.",
						"They encouraged Indigenous communities to develop their own wildlife conservation policies.",
						"They transferred control over wildlife management from provincial governments to Indigenous nations.",
						"They restricted traditional harvesting practices and helped weaken Indigenous connections to ancestral lands and food sources.",
					],
					c: 3,
				},
				{
					q: "What happened when the federal government introduced restrictions on Indigenous agricultural production in the Prairie West?",
					a: [
						"Indigenous farmers received additional land to expand their agricultural operations.",
						"Government policies undermined successful Indigenous agricultural production to prevent competition with non-Indigenous farmers.",
						"Indigenous communities were encouraged to become the primary suppliers of agricultural products.",
						"Agricultural regulations were removed from reserve lands.",
					],
					c: 1,
				},
				{
					q: "How did fishing licenses demonstrate unequal treatment between Indigenous and non-Indigenous fishers?",
					a: [
						"Indigenous fishers received more commercial licenses than non-Indigenous fishers.",
						"Both groups were required to use identical licensing systems and catch limits.",
						"First Nations could receive one license to feed an entire community, while non-Indigenous fishers received individual commercial licenses.",
						"Non-Indigenous fishers were prohibited from selling fish, while Indigenous fishers could sell unlimited quantities.",
					],
					c: 2,
				},
				{
					q: "How did the introduction of market-based foods affect Indigenous diets?",
					a: [
						"It introduced foods such as pork and white flour, which were associated with poorer health outcomes.",
						"It eliminated the need for Indigenous communities to rely on traditional food sources.",
						"It made fresh and nutritious foods more affordable in northern communities.",
						"It restored traditional food preparation and harvesting practices.",
					],
					c: 0,
				},
				{
					q: "Why are traditional foods considered important beyond their nutritional value?",
					a: [
						"They allow communities to become independent of all natural resources.",
						"They are primarily used to generate income through commercial food markets.",
						"They replace the need for cultural ceremonies and community gatherings.",
						"They connect Indigenous peoples to their culture, spirituality, land, and community relationships.",
					],
					c: 3,
				},
				{
					q: "Which of the following is included in the article's understanding of traditional foods?",
					a: [
						"Only foods that were consumed before European settlement.",
						"Foods harvested from the land and water, including wild game, fish, berries, fruits, vegetables, and medicines.",
						"Only animal products that have been processed in government-approved facilities.",
						"Foods that are exclusively grown through large-scale commercial agriculture.",
					],
					c: 1,
				},
				{
					q: "Why do the authors use an expansive definition of traditional food?",
					a: [
						"To ensure that traditional food refers only to foods that have remained unchanged for thousands of years.",
						"To distinguish Indigenous food from all forms of modern food production.",
						"To recognize that traditional food includes its cultural meanings, acquisition methods, processing techniques, use, and nutritional consequences.",
						"To classify all commercially available foods as part of Indigenous food systems.",
					],
					c: 2,
				},
				{
					q: "How do Indigenous relationships with animals differ from a purely commercial understanding of wildlife?",
					a: [
						"Animals are understood as living beings within an interconnected system, with responsibilities associated with respectful harvesting.",
						"Animals are viewed exclusively as economic resources that should be harvested for maximum profit.",
						"Animals are considered separate from Indigenous spiritual and cultural responsibilities.",
						"Animals are understood primarily through government regulations and commercial production standards.",
					],
					c: 0,
				},
				{
					q: "What role do ceremonies and rituals play in traditional Indigenous food practices?",
					a: [
						"They are primarily used to establish government control over food distribution.",
						"They replace the need for harvesting and gathering traditional foods.",
						"They are performed only when traditional foods are unavailable.",
						"They express gratitude and maintain cultural and spiritual relationships with the land, plants, and animals.",
					],
					c: 3,
				},
				{
					q: "How have government restrictions affected the practice of sharing traditional foods?",
					a: [
						"They have made sharing mandatory for all Indigenous communities.",
						"They can prevent food from being shared beyond immediate family, undermining generosity, reciprocity, and community support.",
						"They have encouraged traditional food sharing by removing inspection requirements.",
						"They have made traditional foods more accessible through unrestricted public distribution.",
					],
					c: 1,
				},
				{
					q: "Under the Safe Food for Canadians Act, what is generally permitted for a hunter with a hunting license?",
					a: [
						"Selling harvested wild game to restaurants without inspection.",
						"Serving uninspected wild game at any public gathering.",
						"Hunting and sharing food with family, but not generally distributing it to the wider community.",
						"Selling harvested wild game to any Indigenous community in Canada.",
					],
					c: 2,
				},
				{
					q: "What exception to restrictions on selling and trading wild game is discussed in the article?",
					a: [
						"Inuit in Nunavut have rights under the Nunavut Land Claims Settlement Act to sell, barter, exchange, and trade lawfully harvested game.",
						"All First Nations communities can sell wild game through federally funded grocery stores.",
						"Indigenous hunters in Ontario can sell wild game if they obtain a provincial hunting license.",
						"All northern communities are exempt from federal and provincial food safety regulations.",
					],
					c: 0,
				},
				{
					q: "Why do some Inuit have concerns about selling country food instead of sharing it?",
					a: [
						"Selling country food automatically makes traditional harvesting illegal.",
						"Commercial sales prevent all forms of traditional food preparation.",
						"Selling food requires communities to abandon hunting and fishing.",
						"They may see selling rather than sharing as affecting cultural values and identity.",
					],
					c: 3,
				},
				{
					q: "Why do the authors argue that applying industrial food safety standards to wild game can be problematic?",
					a: [
						"Industrial food standards require all traditional foods to be grown rather than harvested.",
						"These standards are based on domesticated animal production and may not account for Indigenous wild harvesting practices.",
						"Traditional foods are always harvested in commercial facilities.",
						"Wild game cannot be transported or stored using any modern equipment.",
					],
					c: 1,
				},
				{
					q: "What requirements can apply when wild foods are served at public gatherings in Ontario?",
					a: [
						"The food must be donated by a commercial grocery store and served without documentation.",
						"The event must be held on reserve land and approved by a federal wildlife officer.",
						"Food handling areas may need inspection, and organizers may have to notify public health authorities and inform attendees that the meat is uninspected.",
						"The food must be processed in a traditional kitchen that is exempt from all health regulations.",
					],
					c: 2,
				},
				{
					q: "Why have some organizations chosen not to serve traditional foods at public events?",
					a: [
						"The complex requirements and involvement of multiple government ministries can make compliance difficult.",
						"Traditional foods are not considered culturally important by community organizations.",
						"Government policies require all public events to serve only imported foods.",
						"Traditional foods cannot be prepared safely outside commercial restaurants.",
					],
					c: 0,
				},
				{
					q: "What is the Meno Ya Win Health Centre in Sioux Lookout known for in the article?",
					a: [
						"It operates a federal wildlife inspection facility for all northern Ontario communities.",
						"It sells traditional foods commercially to surrounding communities.",
						"It replaced its traditional food services with imported market-based meals.",
						"It has a Miichim program that allows traditional foods to be served to patients under specific arrangements.",
					],
					c: 3,
				},
				{
					q: "What is one limitation of the Miichim traditional food program at Meno Ya Win Health Centre?",
					a: [
						"The hospital is prohibited from serving traditional foods to patients more than once a year.",
						"Traditional foods must be donated, kept separate from inspected meat, and accompanied by written notice that they are uninspected.",
						"The program can only serve traditional foods that have been purchased from commercial suppliers.",
						"Patients must harvest their own food before they can participate in the program.",
					],
					c: 1,
				},
				{
					q: "What is Nutrition North Canada intended to do?",
					a: [
						"Provide subsidies for commercial hunting operations in northern communities.",
						"Replace traditional food programs with government-operated grocery stores.",
						"Help improve access to food in northern communities through subsidies for shipping eligible foods.",
						"Provide unrestricted funding for Indigenous-controlled food inspection facilities.",
					],
					c: 2,
				},
				{
					q: "Why can Nutrition North Canada's subsidy requirements create barriers for traditional foods?",
					a: [
						"Eligible wild foods must first be processed by an approved federally licensed abattoir, and few such facilities exist in northern Canada.",
						"The program prohibits all transportation of traditional foods between communities.",
						"The program only provides subsidies for foods harvested by non-Indigenous hunters.",
						"Eligible foods must be purchased from international suppliers before being shipped north.",
					],
					c: 0,
				},
				{
					q: "What difficulty do Indigenous communities face when trying to establish country food programs?",
					a: [
						"They are prohibited from employing community members as hunters and food processors.",
						"They must replace traditional food knowledge with commercial food production methods.",
						"They are unable to distribute traditional foods to Elders or community members.",
						"They often lack the infrastructure, funding, equipment, and staff needed to meet regulatory requirements.",
					],
					c: 3,
				},
				{
					q: "What is one example of a successful community country food program discussed in the article?",
					a: [
						"A federal program that imports processed meat into every First Nations community.",
						"The Nelson House Country Foods Program, which stocks community freezers and distributes traditional foods to people facing hardships.",
						"A provincial program that replaces traditional hunting with commercial farming.",
						"A private business that sells inspected wild game to hospitals throughout Canada.",
					],
					c: 1,
				},
				{
					q: "How does the Nelson House Country Foods Program support its community?",
					a: [
						"By limiting traditional food distribution to individuals who can afford to purchase it.",
						"By replacing traditional food harvesting with imported market-based products.",
						"By employing hunters, trappers, and fishers and distributing food to Elders, single parents, and people facing hardships.",
						"By requiring community members to obtain commercial food licenses before receiving food.",
					],
					c: 2,
				},
				{
					q: "What contradiction do the authors identify regarding traditional food safety and environmental contamination?",
					a: [
						"Governments focus on the risk of foodborne illness while often overlooking contamination and pollution in the land where traditional foods are harvested.",
						"Government agencies focus entirely on protecting traditional food sources from industrial pollution.",
						"Traditional foods are inspected more frequently than all industrially produced foods.",
						"Environmental contamination has no relationship to Indigenous access to traditional foods.",
					],
					c: 0,
				},
				{
					q: "How can environmental contamination affect Indigenous food security?",
					a: [
						"It increases the availability of traditional foods by reducing competition for wildlife.",
						"It makes government food inspection requirements unnecessary.",
						"It encourages communities to increase traditional harvesting without any health concerns.",
						"It can lead communities to stop consuming traditional foods because of concerns about contaminants and health effects.",
					],
					c: 3,
				},
				{
					q: "What do the authors suggest about the relationship between food and Indigenous identity?",
					a: [
						"Food is primarily an economic resource with little connection to cultural identity.",
						"Food practices such as harvesting, cooking, and feasting are important expressions of culture and identity.",
						"Indigenous identity is maintained independently of traditional food practices.",
						"Traditional food practices are relevant only to communities living in remote areas.",
					],
					c: 1,
				},
				{
					q: "According to Thomas King's description discussed in the article, what does land provide for Indigenous peoples?",
					a: [
						"Primarily commercial resources that can be exchanged for manufactured goods.",
						"A location for government administration and resource extraction.",
						"Languages, stories, histories, water, air, shelter, food, ceremonies, and a sense of home.",
						"A source of agricultural production that is separate from cultural identity.",
					],
					c: 2,
				},
				{
					q: "Why do the authors argue that separating food from the land is harmful?",
					a: [
						"It overlooks the cultural, spiritual, and ecological relationships that connect Indigenous peoples with their food sources.",
						"It makes traditional foods more nutritious and easier to distribute.",
						"It encourages Indigenous communities to maintain complete control over food safety policies.",
						"It allows traditional harvesting practices to become independent of the environment.",
					],
					c: 0,
				},
				{
					q: "How do the authors describe the relationship between sharing traditional food and Indigenous cultural values?",
					a: [
						"Sharing is mainly a commercial activity intended to generate income.",
						"Sharing is a practice that weakens community relationships by creating dependence.",
						"Sharing is encouraged only when government food programs provide financial support.",
						"Sharing expresses kindness, generosity, respect, and responsibility toward community members.",
					],
					c: 3,
				},
				{
					q: "What do the authors argue about Indigenous peoples' ability to determine their own food safety practices?",
					a: [
						"Indigenous communities lack the knowledge needed to develop food safety practices.",
						"Indigenous peoples are capable of defining their own protocols, but colonial government authority can prevent them from doing so.",
						"Food safety practices should always be determined exclusively by federal agencies.",
						"Indigenous food safety protocols are incompatible with traditional harvesting.",
					],
					c: 1,
				},
				{
					q: "What does the article identify as an important step toward improving Indigenous food sovereignty?",
					a: [
						"Expanding government control over traditional food harvesting and distribution.",
						"Replacing traditional food practices with standardized industrial food systems.",
						"Supporting Indigenous self-determination, land-based food practices, and efforts to return control over food systems to Indigenous peoples.",
						"Limiting traditional food sharing to reduce the need for community food programs.",
					],
					c: 2,
				},
				{
					q: "What do the authors argue non-Indigenous people must be willing to do when working toward safer lands and waters?",
					a: [
						"Cede authority and listen to Indigenous voices in decisions affecting land, food, and communities.",
						"Take responsibility for defining all Indigenous food safety protocols.",
						"Encourage Indigenous communities to adopt only industrial food production systems.",
						"Avoid participating in discussions about environmental protection and food sovereignty.",
					],
					c: 0,
				},
				{
					q: "What is the overall argument of 'Safe Food, Dangerous Lands?'",
					a: [
						"Indigenous food insecurity can be resolved primarily by expanding commercial food production.",
						"Government food safety regulations have successfully restored Indigenous control over traditional food systems.",
						"Traditional foods should be separated from cultural practices to improve public health.",
						"Colonial policies and food safety regulations can undermine Indigenous food sovereignty by restricting access to traditional foods and weakening connections to land and culture.",
					],
					c: 3,
				},
			],
			chapter22: [
				{
					q: "According to Robert Blauner, how did different workplace technologies affect workers and the work that they did?",
					a: [
						"Different technologies created different levels of worker autonomy, skill, and alienation depending on how the work was organized.",
						"Workplace technologies generally increased worker independence regardless of the industry.",
						"Technological changes affected production speed but had little influence on workers' experiences.",
						"Workers experienced similar conditions because organizational structures mattered more than technology.",
					],
					c: 0,
				},
				{
					q: "What did Joan Woodward's research reveal about the influence of different production technologies on organizational structures?",
					a: [
						"All production technologies were most effective when managed through centralized bureaucratic structures.",
						"Organizational structures were determined primarily by the number of employees rather than production methods.",
						"Different production technologies were associated with different organizational structures, with mass production favoring centralized bureaucracy and other forms favoring decentralization.",
						"Production technologies had little influence on organizational structures once workers received proper training.",
					],
					c: 2,
				},
				{
					q: "According to Charles Perrow, what are the two aspects of work done within an organization that most strongly affect organizational structures and procedures?",
					a: [
						"The number of employees and the amount of money spent on equipment.",
						"The variability of tasks and the analyzability of problems encountered during work.",
						"The amount of employee training and the level of managerial supervision.",
						"The speed of production and the overall size of the organization.",
					],
					c: 1,
				},
				{
					q: "Why is there no such thing as an optimal, universally valid organizational form?",
					a: [
						"Organizations must always prioritize employee satisfaction over production requirements.",
						"Technological complexity makes all organizational structures equally ineffective.",
						"Bureaucratic structures are the only reliable form, but they cannot be used in every industry.",
						"Different technologies, tasks, and cultural environments require organizational structures and procedures suited to their circumstances.",
					],
					c: 3,
				},
				{
					q: "Why, according to David Noble, was record playback not used for the programming of machine tools?",
					a: [
						"It was too expensive because it required specialized magnetic tape that was unavailable to manufacturers.",
						"It could not reproduce the precise movements needed to manufacture complex machine components.",
						"It left control of the machine with skilled machinists, while numerical control transferred decision-making power to managers, engineers, and programmers.",
						"It required machines to be operated manually and therefore offered no improvements in productivity.",
					],
					c: 2,
				},
				{
					q: "How might modern information technology affect the work roles of workers and managers?",
					a: [
						"It can either empower workers through greater access to information or strengthen managerial control through centralized monitoring and decision-making.",
						"It consistently reduces managerial authority by making all organizational information public.",
						"It eliminates the need for workers to make decisions while leaving managerial responsibilities unchanged.",
						"It primarily improves communication without affecting the distribution of authority within organizations.",
					],
					c: 0,
				},
				{
					q: "For what purposes are face-to-face communications superior to electronically mediated communications?",
					a: [
						"Transmitting routine instructions and distributing standardized reports.",
						"Sharing large quantities of technical information with employees in different locations.",
						"Maintaining records and communicating information that requires little discussion.",
						"Negotiating, maintaining relationships, and building trust through social cues such as body language.",
					],
					c: 3,
				},
				{
					q: "In the automobile industry, how did impersonal, market-based relationships between OEMs and suppliers contribute to the decline of the industry in the 1970s and 1980s?",
					a: [
						"Suppliers were given too much authority over automobile manufacturers' production decisions.",
						"Suppliers were excluded from early design discussions and lacked information about manufacturers' plans, limiting opportunities for cooperation and innovation.",
						"Automobile manufacturers relied too heavily on suppliers to establish international sales agreements.",
						"Suppliers were required to develop components exclusively for Japanese automobile manufacturers.",
					],
					c: 1,
				},
				{
					q: "Why are large organizations essential for the promotion of technological advance?",
					a: [
						"They eliminate the need for independent inventors and small businesses.",
						"They guarantee that every invention developed within their facilities will become commercially successful.",
						"They possess the financial resources, personnel, equipment, and organizational capacity needed to develop, scale up, and commercialize technologies.",
						"They are generally more willing than small firms to pursue radical inventions that disrupt existing markets.",
					],
					c: 2,
				},
				{
					q: "Under what circumstances does bureaucratic organization work well, and under what circumstances does it work poorly?",
					a: [
						"It works well for routine tasks in stable environments but struggles with uncertainty, experimentation, and creating new technologies.",
						"It works well when employees have complete independence but poorly when tasks require coordination.",
						"It works well in rapidly changing environments but poorly when organizations need predictable procedures.",
						"It works well when organizations avoid formal procedures but poorly when employees follow established routines.",
					],
					c: 0,
				},
				{
					q: "Why may it be difficult to initiate and sustain entrepreneurial activities in many organizations?",
					a: [
						"Entrepreneurs generally lack the technical knowledge needed to develop new technologies.",
						"Organizations rarely have access to employees who are interested in innovation.",
						"Entrepreneurial activities require employees to avoid working with other departments.",
						"Bureaucratic rules, established routines, risk avoidance, and resistance to unfamiliar ideas can discourage innovation.",
					],
					c: 3,
				},
				{
					q: "Which workplace did Robert Blauner associate with relatively high levels of worker skill and autonomy?",
					a: [
						"Textile mills, where workers mainly operated machinery.",
						"Printing, where skilled workers had considerable control over their work.",
						"Automobile assembly lines, where tasks were tightly scheduled.",
						"Mass production factories, where work was divided into repetitive operations.",
					],
					c: 1,
				},
				{
					q: "Which production environment did Blauner associate with particularly high levels of worker alienation?",
					a: [
						"Small-scale printing operations involving skilled craftsmanship.",
						"Continuous processing industries that required worker initiative.",
						"Automobile assembly lines, where workers performed repetitive tasks within a rigid production system.",
						"Small-batch production, where workers participated in multiple stages of production.",
					],
					c: 2,
				},
				{
					q: "What are the three types of production technology identified by Joan Woodward?",
					a: [
						"Unit and small-batch production, large-batch and mass production, and continuous-process production.",
						"Manual production, automated production, and computer-assisted production.",
						"Individual production, cooperative production, and commercial production.",
						"Craft production, industrial production, and information production.",
					],
					c: 0,
				},
				{
					q: "According to Woodward, which type of production technology is most commonly associated with centralized bureaucratic management?",
					a: [
						"Small-batch production.",
						"Unit production.",
						"Continuous-process production.",
						"Large-batch and mass production.",
					],
					c: 3,
				},
				{
					q: "According to Charles Perrow, what does task variability refer to?",
					a: [
						"The amount of authority employees have when making organizational decisions.",
						"The extent to which workers encounter unexpected or unfamiliar situations while performing their tasks.",
						"The number of employees assigned to a particular production process.",
						"The amount of time required to complete a standardized task.",
					],
					c: 1,
				},
				{
					q: "What does Perrow mean by the analyzability of work problems?",
					a: [
						"How easily an organization can calculate the financial cost of completing a task.",
						"How frequently workers are required to consult their supervisors.",
						"The extent to which problems can be understood and solved using established procedures and methods.",
						"The degree to which workers can perform tasks without using technological equipment.",
					],
					c: 2,
				},
				{
					q: "What did research comparing organizations in different countries reveal about the relationship between technology and organizational structure?",
					a: [
						"National cultures can influence worker expertise, autonomy, and organizational structures even when similar technologies are used.",
						"Organizations using identical technologies always develop identical management structures.",
						"Technological complexity completely determines organizational structures regardless of national culture.",
						"National culture affects employee attitudes but has no influence on organizational processes.",
					],
					c: 0,
				},
				{
					q: "How can organizations influence technological change through their control over demand?",
					a: [
						"By preventing other organizations from developing competing products.",
						"By ensuring that all technological developments follow government regulations.",
						"By requiring employees to use only technologies developed internally.",
						"By acting as major purchasers whose requirements influence the design and development of products.",
					],
					c: 3,
				},
				{
					q: "According to Robert Thomas, why might middle-level managers influence technological choices within organizations?",
					a: [
						"They usually have complete control over the organization's financial resources.",
						"They can use technological changes to increase their organizational influence, visibility, and career opportunities.",
						"They are always more familiar with production processes than frontline workers.",
						"They are responsible for ensuring that all technologies remain unchanged.",
					],
					c: 1,
				},
				{
					q: "What was one major consequence of the introduction of numerically controlled machine tools?",
					a: [
						"It increased the amount of manual decision-making required from skilled machinists.",
						"It made managers more dependent on individual workers to program machines.",
						"It reduced the need for certain forms of skilled labor and transferred some control over production from machinists to management.",
						"It eliminated the need for engineers and programmers in manufacturing.",
					],
					c: 2,
				},
				{
					q: "Why can large organizations sometimes be less effective at producing radical technological inventions?",
					a: [
						"They may prefer incremental improvements that protect existing markets rather than inventions that disrupt their established position.",
						"They generally lack the financial resources needed to conduct research and development.",
						"They are unable to employ specialists who can develop new technologies.",
						"They must rely exclusively on inventions developed by independent entrepreneurs.",
					],
					c: 0,
				},
				{
					q: "Why can small firms and independent organizational units be important sources of technological innovation?",
					a: [
						"They are generally exempt from the risks associated with developing new technologies.",
						"They have greater access to financial resources than established corporations.",
						"They can avoid the need to demonstrate whether their inventions are technically feasible.",
						"They may have greater flexibility and willingness to develop inventions that challenge existing technologies and markets.",
					],
					c: 3,
				},
				{
					q: "How can modern digital information systems change traditional organizational hierarchies?",
					a: [
						"They require all decisions to be approved by senior executives.",
						"They can make information more widely available, allowing authority to be delegated to individuals and teams.",
						"They eliminate the need for communication between different organizational levels.",
						"They ensure that managers retain exclusive control over organizational knowledge.",
					],
					c: 1,
				},
				{
					q: "What is the main difficulty that entrepreneurs often face when introducing new ideas into established organizations?",
					a: [
						"They must always develop inventions without financial assistance.",
						"They are generally unable to convince customers that new technologies are useful.",
						"Their need for flexibility, experimentation, and tolerance for uncertainty can conflict with established organizational routines and procedures.",
						"Their innovations are usually rejected because organizations cannot employ people with specialized skills.",
					],
					c: 2,
				},
			],
			chapter24: [
				{
					q: "What was the first example of the U.S. federal government's efforts to encourage technological advance?",
					a: [
						"Providing financial assistance to private manufacturing companies.",
						"Granting patents and copyrights to encourage the creation of new inventions and works.",
						"Establishing federal agencies responsible for funding scientific research.",
						"Building public infrastructure to support new transportation technologies.",
					],
					c: 1,
				},
				{
					q: "How do patents encourage technological advance, and how can they discourage it?",
					a: [
						"They encourage innovation by protecting inventors' exclusive rights, but can discourage it by restricting access to existing inventions and knowledge.",
						"They encourage innovation by making all inventions publicly available, but discourage it by eliminating competition between businesses.",
						"They encourage innovation by preventing companies from copying products, but discourage it by requiring inventors to share all profits.",
						"They encourage innovation by providing government funding, but discourage it by preventing universities from conducting research.",
					],
					c: 0,
				},
				{
					q: "What is a 'negative externality'? Give an example.",
					a: [
						"A benefit received by someone who purchases a product, such as improved transportation.",
						"A financial advantage that businesses receive from government subsidies for new technologies.",
						"A cost imposed on others that is not included in the market transaction, such as pollution produced by automobiles.",
						"A financial loss experienced by a company when consumers choose a competing product.",
					],
					c: 2,
				},
				{
					q: "Which of the following identifies various ways that the government affects technological change?",
					a: [
						"By controlling all private businesses and requiring them to adopt identical technologies.",
						"By limiting technological development to government-owned research facilities.",
						"By allowing market forces to determine technological development without government involvement.",
						"By providing research funding, establishing regulations, offering tax incentives, supporting infrastructure, and purchasing technologies.",
					],
					c: 3,
				},
				{
					q: "What was the approximate distribution of federal government R&D funds among different energy sectors from 2003 to 2012?",
					a: [
						"Fossil fuels: 16.4%, nuclear: 17.1%, efficiency: 25.4%, renewables: 25.9%.",
						"Fossil fuels: 25.4%, nuclear: 25.9%, efficiency: 16.4%, renewables: 17.1%.",
						"Fossil fuels: 25.9%, nuclear: 16.4%, efficiency: 17.1%, renewables: 25.4%.",
						"Fossil fuels: 17.1%, nuclear: 25.4%, efficiency: 25.9%, renewables: 16.4%.",
					],
					c: 1,
				},
				{
					q: "What does the distribution of federal energy R&D funding suggest about the government's energy priorities?",
					a: [
						"The government historically placed considerable emphasis on fossil fuels and nuclear energy, although later funding increasingly supported renewable and clean energy.",
						"The government consistently prioritized renewable energy over all other energy sources.",
						"The government avoided supporting fossil fuel and nuclear technologies in favor of energy efficiency.",
						"The government distributed funding equally among all energy sectors without favoring particular technologies.",
					],
					c: 0,
				},
				{
					q: "Which of the following identifies important federal institutions involved in shaping science and technology policy?",
					a: [
						"The Department of Commerce, local school boards, and private technology companies exclusively.",
						"The Supreme Court, state legislatures, and municipal planning departments exclusively.",
						"The Office of Science and Technology Policy, National Science Foundation, NASA, Department of Energy, and Department of Defense.",
						"The Federal Reserve, Department of Agriculture, and private research universities exclusively.",
					],
					c: 2,
				},
				{
					q: "What are some technological systems that work in close conjunction with federal and state governments?",
					a: [
						"Personal computers, household appliances, and privately owned entertainment systems.",
						"Independent manufacturing operations that do not depend on public infrastructure.",
						"Privately operated businesses that provide products without government involvement.",
						"Automobiles and air transportation, which depend on public infrastructure, safety standards, regulations, and government services.",
					],
					c: 3,
				},
				{
					q: "What was the Office of Technology Assessment (OTA), and what happened to it?",
					a: [
						"It was a federal agency responsible for funding private technology companies, and it became part of NASA.",
						"It was an organization that provided Congress with scientific and technological information, but it was dismantled in 1995 after losing congressional support.",
						"It was a private organization that regulated the technology industry, and it was replaced by the Federal Communications Commission.",
						"It was a presidential advisory committee responsible for military research, and it was transferred to the Department of Defense.",
					],
					c: 1,
				},
				{
					q: "Why was the Office of Technology Assessment eventually dismantled?",
					a: [
						"Its reports were considered too technical for Congress to understand.",
						"It failed to investigate issues involving military and scientific technologies.",
						"Its involvement in controversial issues and perceived lack of neutrality weakened its congressional support, particularly after Republicans gained control of Congress in 1994.",
						"Its responsibilities were transferred to state governments because Congress no longer funded scientific research.",
					],
					c: 2,
				},
				{
					q: "How may 'focusing events' shape future technology policies?",
					a: [
						"They bring sudden attention to technological problems and can push governments to consider new policies or funding priorities.",
						"They prevent governments from changing existing technological policies.",
						"They ensure that all technological decisions are made through long-term planning rather than public pressure.",
						"They encourage governments to avoid addressing technologies that have already been developed.",
					],
					c: 0,
				},
				{
					q: "What is the 'iron triangle,' and how has it affected technology policy?",
					a: [
						"A relationship between scientists, universities, and consumers that ensures technology is developed according to public demand.",
						"A relationship between state governments, federal courts, and private investors that determines patent ownership.",
						"A partnership between government agencies, research universities, and technology companies that distributes research funding equally.",
						"A coalition of congressional committees, government agencies, and affected interest groups that can promote technologies serving their own interests.",
					],
					c: 3,
				},
				{
					q: "According to Ernest Fitzgerald, what are the two phases of innovative military programs?",
					a: [
						"The first phase is 'Too expensive to begin,' and the second is 'Too profitable to stop.'",
						"The first phase is 'It's too early to tell,' and the second is 'It's too late to stop.'",
						"The first phase is 'Too technically difficult,' and the second is 'Too politically important.'",
						"The first phase is 'Too risky to approve,' and the second is 'Too successful to change.'",
					],
					c: 1,
				},
				{
					q: "Why are efforts to democratize technological decisions often reactive in nature?",
					a: [
						"Citizens are usually involved in determining which technologies receive research funding before development begins.",
						"Government agencies require public approval before conducting any technological research.",
						"Citizens often have the opportunity to respond only after technologies have been developed or implemented, rather than influencing which technologies are initially pursued.",
						"Technological decisions are generally made through direct voting by the entire population.",
					],
					c: 2,
				},
				{
					q: "How has the growth of electronic media affected political processes in recent years?",
					a: [
						"It has increased awareness of political issues, but has also contributed to political divisions, echo chambers, and misleading or exaggerated discourse.",
						"It has eliminated political disagreements by giving citizens access to identical information.",
						"It has reduced public awareness of political issues by replacing traditional forms of communication.",
						"It has made political decisions more democratic by allowing every citizen to vote directly on government policies.",
					],
					c: 0,
				},
				{
					q: "What did Article I, Section 8 of the U.S. Constitution establish regarding technological and creative advances?",
					a: [
						"Congress could directly control the development of all privately owned technologies.",
						"The federal government could establish research universities without state involvement.",
						"Inventors and authors were required to make all discoveries immediately available to the public.",
						"Congress could promote scientific and technological progress by granting authors and inventors exclusive rights for limited periods.",
					],
					c: 3,
				},
				{
					q: "How did the Bayh-Dole Act of 1980 encourage technological innovation?",
					a: [
						"It prohibited universities from receiving federal research funding for commercial projects.",
						"It allowed universities receiving federal research funding to obtain patents on inventions and processes developed through that research.",
						"It transferred ownership of all university inventions directly to the federal government.",
						"It required universities to make all federally funded inventions freely available without licensing.",
					],
					c: 1,
				},
				{
					q: "Why can patenting university research create concerns about the traditional goals of higher education?",
					a: [
						"It prevents universities from conducting research that has no immediate commercial value.",
						"It eliminates the possibility of universities receiving funding from private organizations.",
						"The pursuit of licensing revenue may conflict with the free sharing of knowledge and the pursuit of research for its own sake.",
						"It requires universities to focus exclusively on educating students rather than conducting research.",
					],
					c: 2,
				},
				{
					q: "What is the 'free-rider problem' in relation to technological development?",
					a: [
						"People can benefit from a technology or service without contributing to the costs of creating or maintaining it.",
						"Businesses are prevented from using technologies unless they purchase government licenses.",
						"Companies are required to share their inventions with competitors without receiving compensation.",
						"Consumers are forced to pay higher prices because businesses invest in expensive research.",
					],
					c: 0,
				},
				{
					q: "Why might the government need to fund basic scientific research?",
					a: [
						"Basic research always produces immediate profits for the organizations conducting it.",
						"Private companies are legally prohibited from conducting scientific research.",
						"Basic research primarily benefits the organization that initially discovers something.",
						"Its benefits can extend throughout society, even though the financial returns may be too small or uncertain to attract private investment.",
					],
					c: 3,
				},
				{
					q: "How did government procurement contribute to the development of computers and semiconductors in the United States?",
					a: [
						"It prevented private companies from developing commercial computer products.",
						"Government purchases created an initial market for products that private consumers were not yet buying in sufficient numbers.",
						"It required manufacturers to sell their products exclusively to universities.",
						"Government procurement replaced the need for research and development funding.",
					],
					c: 1,
				},
				{
					q: "What does the concept of 'agency capture' describe?",
					a: [
						"When a government agency becomes responsible for developing all technologies within a particular industry.",
						"When government agencies lose their ability to enforce regulations because of budget reductions.",
						"When a regulatory agency becomes heavily influenced by the industry it is supposed to oversee.",
						"When private businesses are required to transfer their employees to government agencies.",
					],
					c: 2,
				},
				{
					q: "How did the Atomic Energy Commission help encourage the development of civilian nuclear power in the United States?",
					a: [
						"It promoted nuclear power through demonstration projects, technical assistance, and subsidized nuclear fuel.",
						"It required electrical utilities to independently develop nuclear reactors without government assistance.",
						"It prohibited private companies from participating in the nuclear power industry.",
						"It transferred responsibility for nuclear power development entirely to state governments.",
					],
					c: 0,
				},
				{
					q: "What is the 'sunk cost' problem in government technology programs?",
					a: [
						"Government programs are cancelled whenever their initial research costs become too high.",
						"Technologies are abandoned because private businesses refuse to purchase them.",
						"Governments spend too little money on technologies that have already proven successful.",
						"Once substantial resources and commitments have been invested, it becomes difficult to terminate a program even when serious problems emerge.",
					],
					c: 3,
				},
				{
					q: "Why can local public participation be particularly effective in influencing technological decisions?",
					a: [
						"Local communities always have more technical expertise than federal agencies.",
						"People are often more motivated to participate when technological decisions have visible and direct effects on their communities.",
						"Local governments have complete authority over all national technological policies.",
						"Local participation eliminates disagreements between citizens and technology developers.",
					],
					c: 1,
				},
			],
		},
	},
};

if (window.questionBank) {
	Object.assign(window.questionBank, window.archiveBank);
}
