(function (root, factory) {
	const api = factory();
	if (typeof module === "object" && module.exports) module.exports = api;
	if (root) root.QuizHubWordMatch = api;
})(typeof window === "undefined" ? null : window, function () {
	"use strict";

	const maxAttempts = 3;

	const domainTerms = {
		CompArch: [
			"instruction set architecture",
			"translation lookaside buffer",
			"memory-mapped I/O",
			"arithmetic logic unit",
			"process control block",
			"short-term scheduling",
			"long-term scheduling",
			"instruction sequence",
			"data sequence",
			"load/store architecture",
			"load/store instructions",
			"effective address",
			"two's complement",
			"cache coherence",
			"temporal locality",
			"spatial locality",
			"memory hierarchy",
			"instruction pipeline",
			"branch prediction",
			"data hazard",
			"control hazard",
			"structural hazard",
			"set-associative",
			"direct-mapped",
			"write-through",
			"write-back",
			"page tables",
			"page table",
			"page fault",
			"virtual memory",
			"virtual address",
			"physical address",
			"address translation",
			"program counter",
			"instruction register",
			"register file",
			"control unit",
			"sign extension",
			"floating-point",
			"IEEE 754",
			"Harvard architecture",
			"von Neumann",
			"little-endian",
			"big-endian",
			"context switching",
			"CPU utilization",
			"I/O-bound",
			"CPU-bound",
			"ready state",
			"waiting state",
			"blocked state",
			"multiprogramming",
			"system call",
			"system calls",
			"interrupt",
			"processing unit",
			"parallel processing",
			"parallelism",
			"data parallelism",
			"task parallelism",
			"shared memory",
			"distributed memory",
			"message passing",
			"Flynn's taxonomy",
			"Flynn taxonomy",
			"out-of-order execution",
			"in-order retirement",
			"register renaming",
			"reorder buffer",
			"physical register",
			"architectural register",
			"instruction-level parallelism",
			"instruction issue",
			"instruction retirement",
			"pipeline stage",
			"addressing mode",
			"machine code",
			"microprocessor",
			"file system",
			"process state",
			"short-term scheduler",
			"long-term scheduler",
			"CPU core",
			"CPU cores",
			"process scheduling",
			"thread scheduling",
			"memory-mapped",
			"clock cycle",
			"cache line",
			"cache hit",
			"cache miss",
			"pipeline",
			"paging",
			"register",
			"processor",
			"instruction set",
			"operating system",
			"multiprocessing",
			"multicore",
			"synchronization",
			"semaphore",
			"multitasking",
			"swapping",
			"threads",
			"processes",
			"instructions",
			"batch system",
			"SIMD",
			"SISD",
			"MISD",
			"MIMD",
			"superscalar",
			"load/store",
			"operand",
			"sequence",
			"Flynn",
			"forwarding",
			"stall",
			"DMA",
			"TLB",
			"ALU",
			"RISC",
			"CISC",
			"CPI",
			"MIPS",
			"bus",
		],
		CloudComp: [
			"identity and access management",
			"role-based access control",
			"recovery time objective",
			"recovery point objective",
			"reserved instances",
			"savings plans",
			"data residency",
			"point-in-time restore",
			"distributed tracing",
			"vector database",
			"vector databases",
			"continuous delivery",
			"continuous deployment",
			"infrastructure as code",
			"policy-as-code",
			"data pipeline",
			"data pipelines",
			"data warehouse",
			"cloud governance",
			"cloud provider",
			"cloud providers",
			"persistent data",
			"software delivery",
			"software development lifecycle",
			"build agent",
			"test environment",
			"source control",
			"version control",
			"dependency versions",
			"release management",
			"continuous integration",
			"application instances",
			"shared responsibility",
			"content delivery network",
			"availability zones",
			"availability zone",
			"disaster recovery",
			"object storage",
			"block storage",
			"file storage",
			"managed database",
			"relational database",
			"virtual private cloud",
			"auto-scaling",
			"load balancing",
			"fault tolerance",
			"high availability",
			"service level agreement",
			"data sovereignty",
			"data ingestion",
			"data transformation",
			"cost management",
			"financial accountability",
			"security testing",
			"integration testing",
			"automated testing",
			"cloud security",
			"multi-cloud",
			"hybrid cloud",
			"public cloud",
			"private cloud",
			"on-premises",
			"AI applications",
			"AI capabilities",
			"GPU",
			"GPUs",
			"TPU",
			"TPUs",
			"DevOps",
			"FinOps",
			"CI/CD",
			"data platform",
			"multi-tenancy",
			"edge computing",
			"cost optimization",
			"least privilege",
			"security group",
			"CAP theorem",
			"zero trust",
			"cloud computing",
			"virtual machine",
			"container orchestration",
			"microservices",
			"serverless",
			"scalability",
			"elasticity",
			"availability",
			"consistency",
			"replication",
			"encryption",
			"PostgreSQL",
			"Kubernetes",
			"Bigtable",
			"Firestore",
			"AlloyDB",
			"BigQuery",
			"Cloud SQL",
			"Cloud Run",
			"Cloud Functions",
			"database",
			"subnet",
			"region",
			"monitoring",
			"logging",
			"observability",
			"backup",
			"backups",
			"permissions",
			"administrator accounts",
			"build agents",
			"artifacts",
			"dependencies",
			"portability",
			"deployment",
			"container",
			"workloads",
			"workflow",
			"workflows",
			"tracing",
			"firewall",
			"virtualization",
			"hypervisor",
			"NoSQL",
			"RTO",
			"RPO",
			"RBAC",
			"IAM",
			"VPC",
			"CDN",
			"TLS",
			"SQL",
			"SLA",
			"AWS",
			"Azure",
			"GCP",
		],
	};
	const domainTermPatterns = Object.fromEntries(
		Object.entries(domainTerms).map(([category, terms]) => [
			category,
			terms.map(
				(term) =>
					new RegExp(
						`(^|[^\\p{L}\\p{N}])(${escapeRegExp(term.trim()).replace(/\s+/g, "\\s+")})(?=$|[^\\p{L}\\p{N}])`,
						"giu",
					),
			),
		]),
	);

	function escapeRegExp(value) {
		return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
	}

	function getTermMatches(answer, category) {
		if (typeof answer !== "string" || !domainTermPatterns[category]) return [];
		const matches = [];
		for (const expression of domainTermPatterns[category]) {
			for (const match of answer.matchAll(expression)) {
				const start = match.index + match[1].length;
				matches.push({ start, end: start + match[2].length });
			}
		}
		matches.sort((left, right) => left.start - right.start || right.end - left.end);
		return matches.filter(
			(match, index) =>
				!matches
					.slice(0, index)
					.some(
						(previous) =>
							match.start < previous.end && match.end > previous.start,
					),
		);
	}

	function hasDomainTerms(answer, category) {
		return getTermMatches(answer, category).length > 0;
	}

	function getAlternatingQuestionPositions(questions, category) {
		let nextIsWordMatch = false;
		const positions = [];
		questions.forEach((question, position) => {
			const answers = question?.a?.filter((answer) => answer !== "BLANK") || [];
			const correctAnswer = question?.a?.[question?.c];
			const normalizedAnswers = answers.map((answer) =>
				typeof answer === "string" ? answer.trim().toLowerCase() : "",
			);
			const isTrueFalse =
				normalizedAnswers.length === 2 &&
				normalizedAnswers.includes("true") &&
				normalizedAnswers.includes("false");
			if (
				isTrueFalse ||
				answers.length < 3 ||
				!Number.isInteger(question?.c) ||
				typeof correctAnswer !== "string" ||
				correctAnswer === "BLANK"
			) {
				return;
			}
			if (
				nextIsWordMatch &&
				hasDomainTerms(correctAnswer, category)
			) {
				positions.push(position);
			}
			nextIsWordMatch = !nextIsWordMatch;
		});
		return positions;
	}

	function normalizeAnswer(answer) {
		return String(answer)
			.normalize("NFD")
			.replace(/\p{Diacritic}/gu, "")
			.toLowerCase()
			.replace(/[^\p{L}\p{N}]+/gu, " ")
			.trim()
			.replace(/\s+/g, " ");
	}

	function getInflectionForms(answer) {
		const normalized = normalizeAnswer(answer);
		const forms = new Set([normalized]);
		if (!normalized || /\s/u.test(normalized)) return [...forms];
		if (
			normalized.length > 3 &&
			normalized.endsWith("s") &&
			!/(?:ss|us|is)$/u.test(normalized)
		) {
			forms.add(normalized.slice(0, -1));
		}
		if (normalized.length > 4 && normalized.endsWith("es")) {
			forms.add(normalized.slice(0, -2));
		}
		if (normalized.length > 4 && normalized.endsWith("ies")) {
			forms.add(`${normalized.slice(0, -3)}y`);
		}
		return [...forms];
	}

	function isOneEditAway(left, right) {
		if (left === right) return true;
		if (Math.abs(left.length - right.length) > 1) return false;
		if (left.length === right.length) {
			const mismatches = [];
			for (let index = 0; index < left.length; index++) {
				if (left[index] !== right[index]) mismatches.push(index);
				if (mismatches.length > 2) return false;
			}
			return (
				mismatches.length === 1 ||
				(mismatches.length === 2 &&
					mismatches[1] === mismatches[0] + 1 &&
					left[mismatches[0]] === right[mismatches[1]] &&
					left[mismatches[1]] === right[mismatches[0]])
			);
		}

		const shorter = left.length < right.length ? left : right;
		const longer = left.length < right.length ? right : left;
		let shortIndex = 0;
		let longIndex = 0;
		let skipped = false;
		while (shortIndex < shorter.length && longIndex < longer.length) {
			if (shorter[shortIndex] === longer[longIndex]) {
				shortIndex++;
				longIndex++;
			} else if (skipped) {
				return false;
			} else {
				skipped = true;
				longIndex++;
			}
		}
		return true;
	}

	function matchesAnswer(expected, submitted) {
		const expectedForms = getInflectionForms(expected);
		const submittedForms = getInflectionForms(submitted);
		for (const expectedForm of expectedForms) {
			for (const submittedForm of submittedForms) {
				if (expectedForm === submittedForm) return true;
				if (
					Math.max(expectedForm.length, submittedForm.length) >= 6 &&
					isOneEditAway(expectedForm, submittedForm)
				) {
					return true;
				}
			}
		}
		return false;
	}

	function createSeededRandom(seed) {
		let state = Array.from(String(seed)).reduce(
			(value, character) =>
				Math.imul(value ^ character.charCodeAt(0), 16777619) >>> 0,
			2166136261,
		);
		return () => {
			state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
			return state / 0x100000000;
		};
	}

	function countWrongWords(expectedWords, submittedWords) {
		if (!Array.isArray(expectedWords) || !Array.isArray(submittedWords)) {
			throw new TypeError("Word-match answers must be arrays of words.");
		}
		const wordCount = Math.max(expectedWords.length, submittedWords.length);
		let wrongCount = 0;
		for (let index = 0; index < wordCount; index++) {
			if (!matchesAnswer(expectedWords[index] || "", submittedWords[index] || "")) {
				wrongCount++;
			}
		}
		return wrongCount;
	}

	function evaluateAttempt(expectedWords, submittedWords, attemptsUsed) {
		if (!Number.isInteger(attemptsUsed) || attemptsUsed < 0) {
			throw new TypeError("Word-match attempts used must be a non-negative integer.");
		}
		const attemptNumber = attemptsUsed + 1;
		const wrongCount = countWrongWords(expectedWords, submittedWords);
		const correctIndexes = expectedWords.reduce((indexes, expected, index) => {
			if (matchesAnswer(expected, submittedWords[index] || "")) {
				indexes.push(index);
			}
			return indexes;
		}, []);
		const firstIncorrectIndex = expectedWords.findIndex(
			(expected, index) =>
				!matchesAnswer(expected, submittedWords[index] || ""),
		);
		const correct = wrongCount === 0;
		return {
			attemptsUsed: attemptNumber,
			attemptsRemaining: Math.max(0, maxAttempts - attemptNumber),
			correct,
			correctIndexes,
			finished: correct || attemptNumber >= maxAttempts,
			firstIncorrectIndex,
		};
	}

	function create(answer, category, random = Math.random) {
		const matches = getTermMatches(answer, category);
		if (!matches.length) return null;

		const shuffled = [...matches];
		for (let index = shuffled.length - 1; index > 0; index--) {
			const swapIndex = Math.min(
				index,
				Math.max(0, Math.floor(random() * (index + 1))),
			);
			[shuffled[index], shuffled[swapIndex]] = [
				shuffled[swapIndex],
				shuffled[index],
			];
		}
		const maximumBlankCount = Math.min(3, matches.length);
		const blankCount =
			1 +
			Math.min(
				maximumBlankCount - 1,
				Math.max(0, Math.floor(random() * maximumBlankCount)),
			);
		const blanks = shuffled
			.slice(0, blankCount)
			.sort((left, right) => left.start - right.start);
		const parts = [];
		const missingWords = [];
		let cursor = 0;
		for (const blank of blanks) {
			parts.push({ text: answer.slice(cursor, blank.start), missing: false });
			const blankText = answer.slice(blank.start, blank.end);
			for (const segment of blankText.split(/(\s+|-)/u)) {
				if (!segment) continue;
				if (/^\s+$/u.test(segment) || segment === "-") {
					parts.push({ text: segment, missing: false });
				} else {
					parts.push({ text: segment, missing: true });
					missingWords.push(segment);
				}
			}
			cursor = blank.end;
		}
		parts.push({ text: answer.slice(cursor), missing: false });
		return {
			parts,
			missingWords,
		};
	}

	return {
		create,
		createSeededRandom,
		countWrongWords,
		evaluateAttempt,
		getAlternatingQuestionPositions,
		hasDomainTerms,
		matchesAnswer,
		maxAttempts,
		normalizeAnswer,
	};
});
