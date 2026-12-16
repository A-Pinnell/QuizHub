(function (root, factory) {
	const api = factory();
	if (typeof module === "object" && module.exports) module.exports = api;
	if (root) root.QuizHubFinalNumbers = api;
})(typeof window === "undefined" ? null : window, function () {
	"use strict";

	const operations = ["+", "-", "*", "/"];
	const operationSymbols = { "+": "+", "-": "−", "*": "×", "/": "÷" };

	function randomInt(random, min, max) {
		return Math.floor(random() * (max - min + 1)) + min;
	}

	function bitsFor(value, width = 8) {
		return value.toString(2).padStart(width, "0").slice(-width);
	}

	function toHex(value, minDigits = 1) {
		return Number(value).toString(16).toUpperCase().padStart(minDigits, "0");
	}

	function normalizeBinaryValue(value) {
		const match = value
			.trim()
			.replace(/₂$/, "")
			.replace(/\u2212/g, "-")
			.match(/^([+-]?)([01]*)(?:\.([01]*))?$/);
		if (!match || (!match[2] && !match[3])) return null;
		const integer = (match[2] || "0").replace(/^0+(?=\d)/, "");
		const fraction = (match[3] || "").replace(/0+$/, "");
		const sign = match[1] === "-" && (integer !== "0" || fraction) ? "-" : "";
		return `${sign}${integer}${fraction ? `.${fraction}` : ""}`;
	}

	function makeBinaryOperation(random) {
		const operation = operations[randomInt(random, 0, operations.length - 1)];
		let first;
		let second;
		let answer;
		if (operation === "+") {
			first = randomInt(random, 0, 127);
			second = randomInt(random, 0, 255 - first);
			answer = first + second;
		} else if (operation === "-") {
			first = randomInt(random, 0, 255);
			second = randomInt(random, 0, first);
			answer = first - second;
		} else if (operation === "*") {
			first = randomInt(random, 0, 15);
			second = randomInt(random, 0, 15);
			answer = first * second;
		} else {
			second = randomInt(random, 1, 15);
			answer = randomInt(random, 0, 15);
			first = second * answer;
		}
		return {
			badge: `BINARY ${operation === "*" ? "MULTIPLICATION" : operation === "/" ? "DIVISION" : operation === "+" ? "ADDITION" : "SUBTRACTION"}`,
			prompt: "Solve this binary arithmetic problem",
			challenge: `${bitsFor(first)} ${operationSymbols[operation]} ${bitsFor(second)} = ?`,
			correctAnswer: bitsFor(answer),
		};
	}

	function makeHexOperation(random) {
		const operation = operations[randomInt(random, 0, operations.length - 1)];
		let first;
		let second;
		let answer;
		if (operation === "+") {
			first = randomInt(random, 0, 255);
			second = randomInt(random, 0, 255);
			answer = first + second;
		} else if (operation === "-") {
			first = randomInt(random, 0, 255);
			second = randomInt(random, 0, first);
			answer = first - second;
		} else if (operation === "*") {
			first = randomInt(random, 0, 255);
			second = randomInt(random, 0, 255);
			answer = first * second;
		} else {
			second = randomInt(random, 1, 255);
			const quotient = randomInt(random, 0, Math.floor(255 / second));
			first = second * quotient;
			answer = quotient;
		}
		return {
			badge: `HEXADECIMAL ${operation === "*" ? "MULTIPLICATION" : operation === "/" ? "DIVISION" : operation === "+" ? "ADDITION" : "SUBTRACTION"}`,
			prompt: "Solve this hexadecimal arithmetic problem",
			challenge: `0x${toHex(first, 2)} ${operationSymbols[operation]} 0x${toHex(second, 2)} = ?`,
			correctAnswer: toHex(answer, 2),
		};
	}

	function makeFloatProblem(random, encode) {
		const exponent = randomInt(random, -7, 7);
		const signBit = randomInt(random, 0, 1);
		const maxSignificantDigits = Math.min(10, 10 + Math.min(exponent, 0));
		const significantDigits = randomInt(random, 1, maxSignificantDigits);
		const fraction = randomInt(random, 0, 2 ** (significantDigits - 1) - 1)
			.toString(2)
			.padStart(significantDigits - 1, "0")
			.padEnd(23, "0");
		let integerPart;
		let fractionPart;
		if (exponent >= 0) {
			integerPart = `1${fraction}`.slice(0, exponent + 1);
			fractionPart = `1${fraction}`.slice(exponent + 1);
		} else {
			integerPart = "0";
			fractionPart = `${"0".repeat(-exponent - 1)}1${fraction}`;
		}
		fractionPart = fractionPart.replace(/0+$/, "") || "0";
		const exponentBits = (exponent + 127).toString(2).padStart(8, "0");
		const encodedBits = `${signBit}${exponentBits}${fraction}`;
		const binaryValue = normalizeBinaryValue(
			`${signBit ? "-" : ""}${integerPart}.${fractionPart}`,
		);
		return encode
			? {
					badge: "BINARY PRACTICE II · BINARY → FLOAT",
					prompt: "Encode this binary value as an IEEE 754 single-precision float",
					challenge: `${signBit ? "-" : ""}${integerPart}.${fractionPart}₂ = ? (sign | exponent | fraction)`,
					correctAnswer: encodedBits,
				}
			: {
					badge: "BINARY PRACTICE II · FLOAT → BINARY",
					prompt: "Convert this IEEE 754 single-precision float to binary",
					challenge: `${encodedBits.slice(0, 1)} | ${encodedBits.slice(1, 9)} | ${encodedBits.slice(9)} = ?`,
					correctAnswer: binaryValue,
				};
	}

	function createQuestion(random = Math.random) {
		const activity = randomInt(random, 0, 10);
		let question;
		switch (activity) {
			case 0: {
				const value = randomInt(random, 0, 255);
				question = {
					badge: "BINARY → DECIMAL",
					prompt: "Convert this binary number to decimal",
					challenge: `${bitsFor(value)} = ?`,
					correctAnswer: String(value),
				};
				break;
			}
			case 1: {
				const value = randomInt(random, 0, 255);
				question = {
					badge: "DECIMAL → BINARY",
					prompt: "Convert this decimal number to binary",
					challenge: `${value} = ?`,
					correctAnswer: bitsFor(value),
				};
				break;
			}
			case 2:
				question = makeBinaryOperation(random);
				break;
			case 3: {
				const value = randomInt(random, 0, 255);
				question = {
					badge: "TWO'S COMPLEMENT",
					prompt: "Find the two's complement of this binary number",
					challenge: `${bitsFor(value)} = ?`,
					correctAnswer: bitsFor((~value + 1) & 0xff),
				};
				break;
			}
			case 4:
				question = makeFloatProblem(random, true);
				break;
			case 5:
				question = makeFloatProblem(random, false);
				break;
			case 6: {
				const value = randomInt(random, 0, 255);
				question = {
					badge: "BINARY → HEX",
					prompt: "Convert this binary number to hexadecimal",
					challenge: `${bitsFor(value)} = ?`,
					correctAnswer: toHex(value),
				};
				break;
			}
			case 7: {
				const value = randomInt(random, 0, 255);
				question = {
					badge: "HEX → DECIMAL",
					prompt: "Convert this hexadecimal value to decimal",
					challenge: `0x${toHex(value)} = ?`,
					correctAnswer: String(value),
				};
				break;
			}
			case 8: {
				const value = randomInt(random, 0, 255);
				question = {
					badge: "DECIMAL → HEX",
					prompt: "Convert this decimal value to hexadecimal",
					challenge: `${value} = ?`,
					correctAnswer: toHex(value),
				};
				break;
			}
			case 9: {
				const value = randomInt(random, 0, 255);
				question = {
					badge: "HEX → BINARY",
					prompt: "Convert this hexadecimal value to binary",
					challenge: `0x${toHex(value)} = ?`,
					correctAnswer: bitsFor(value),
				};
				break;
			}
			default:
				question = makeHexOperation(random);
				break;
		}
		return { ...question, answerKind: "freeText" };
	}

	return { createQuestion };
});
