window.questionBank = {
	CompArch: {
		quiz1: [
			// =========================
			// BINARY NUMBERS
			// =========================

			{
				q: "What digits are used in the binary number system?",
				a: ["1 and 2", "0 and 1", "0 through 9", "A through F"],
				c: 1,
			},
			{
				q: "In binary, what value represents TRUE?",
				a: ["0", "1", "2", "10"],
				c: 1,
			},
			{
				q: "In binary, what value represents FALSE?",
				a: ["0", "1", "2", "-1"],
				c: 0,
			},
			{
				q: "What does MSB stand for?",
				a: [
					"Maximum Storage Bit",
					"Most Significant Bit",
					"Memory System Byte",
					"Main Significant Byte",
				],
				c: 1,
			},
			{
				q: "What does LSB stand for?",
				a: [
					"Least Significant Bit",
					"Last Storage Byte",
					"Logical System Bit",
					"Lowest Storage Block",
				],
				c: 0,
			},
			{
				q: "What does each binary digit represent?",
				a: ["A power of 2", "A power of 10", "A power of 16", "A power of 8"],
				c: 0,
			},
			{
				q: "A binary number is the sum of what?",
				a: ["Powers of 10", "Powers of 8", "Powers of 2", "Powers of 16"],
				c: 2,
			},
			{ q: "What is 2^0 equal to?", a: ["0", "1", "2", "10"], c: 1 },
			{ q: "What is 2^1 equal to?", a: ["1", "2", "4", "8"], c: 1 },
			{ q: "What is 2^2 equal to?", a: ["2", "4", "8", "16"], c: 1 },
			{ q: "What is 2^3 equal to?", a: ["4", "8", "16", "32"], c: 1 },
			{ q: "What is 2^4 equal to?", a: ["8", "16", "32", "64"], c: 1 },
			{ q: "What is 2^5 equal to?", a: ["16", "32", "64", "128"], c: 1 },
			{ q: "What is 2^6 equal to?", a: ["32", "64", "128", "256"], c: 1 },
			{ q: "What is 2^7 equal to?", a: ["64", "128", "256", "512"], c: 1 },
			{ q: "What is 2^8 equal to?", a: ["128", "256", "512", "1024"], c: 1 },
			{ q: "What is 2^9 equal to?", a: ["256", "512", "1024", "2048"], c: 1 },
			{ q: "What is 2^10 equal to?", a: ["512", "1024", "2048", "4096"], c: 1 },
			{
				q: "What is 2^11 equal to?",
				a: ["1024", "2048", "4096", "8192"],
				c: 1,
			},
			{
				q: "What is 2^12 equal to?",
				a: ["2048", "4096", "8192", "16384"],
				c: 1,
			},
			{
				q: "What is 2^13 equal to?",
				a: ["4096", "8192", "16384", "32768"],
				c: 1,
			},
			{
				q: "What is 2^14 equal to?",
				a: ["8192", "16384", "32768", "65536"],
				c: 1,
			},
			{
				q: "What is 2^15 equal to?",
				a: ["16384", "32768", "65536", "131072"],
				c: 1,
			},
			{
				q: "What is the decimal value of binary 00001001?",
				a: ["7", "8", "9", "10"],
				c: 2,
			},
			{
				q: "Which binary digit is located at the 2^0 position?",
				a: ["MSB", "LSB", "Middle bit", "Sign bit"],
				c: 1,
			},
			{
				q: "In weighted position notation, what is multiplied by a power of 2?",
				a: [
					"The binary digit",
					"The decimal point",
					"The hexadecimal digit",
					"The carry",
				],
				c: 0,
			},
			{
				q: "What is the first step when converting an unsigned decimal integer to binary?",
				a: ["Multiply by 2", "Divide by 2", "Divide by 16", "Add 1"],
				c: 1,
			},
			{
				q: "When repeatedly dividing a decimal number by 2, what becomes a binary digit?",
				a: ["The quotient", "The remainder", "The divisor", "The product"],
				c: 1,
			},
			{
				q: "How do you read the remainders when converting decimal to binary?",
				a: [
					"Left to right from first remainder",
					"Right to left",
					"Only the final remainder",
					"In alphabetical order",
				],
				c: 1,
			},
			{
				q: "What is decimal 37 in binary?",
				a: ["100101", "101001", "110001", "100111"],
				c: 0,
			},
			{
				q: "What is the binary representation of decimal 1?",
				a: ["0", "1", "10", "11"],
				c: 1,
			},
			{
				q: "What is the binary representation of decimal 2?",
				a: ["1", "10", "11", "100"],
				c: 1,
			},
			{
				q: "What is the binary representation of decimal 4?",
				a: ["10", "100", "101", "110"],
				c: 1,
			},
			{
				q: "What is the binary representation of decimal 8?",
				a: ["100", "1000", "1010", "1111"],
				c: 1,
			},
			{
				q: "When performing binary addition, which bit is processed first?",
				a: ["MSB", "Middle bit", "LSB", "Sign bit"],
				c: 2,
			},
			{
				q: "What must be included when adding binary digits?",
				a: [
					"Only the digits",
					"The carry if present",
					"Only the MSB",
					"The decimal equivalent",
				],
				c: 1,
			},

			// =========================
			// INTEGER STORAGE
			// =========================

			{
				q: "What is the range of an unsigned byte?",
				a: ["0 to 127", "-128 to 127", "0 to 255", "0 to 65,535"],
				c: 2,
			},
			{
				q: "How many bits are in an unsigned byte?",
				a: ["4", "8", "16", "32"],
				c: 1,
			},
			{
				q: "What is the maximum value of an unsigned byte?",
				a: ["127", "128", "255", "256"],
				c: 2,
			},
			{
				q: "What is the range of an unsigned word?",
				a: ["0 to 255", "0 to 65,535", "-32768 to 32767", "0 to 4,294,967,295"],
				c: 1,
			},
			{
				q: "How many bits are in an unsigned word?",
				a: ["8", "16", "32", "64"],
				c: 1,
			},
			{
				q: "What is the maximum value of an unsigned word?",
				a: ["255", "32,767", "65,535", "65,536"],
				c: 2,
			},
			{
				q: "What is the range of an unsigned doubleword?",
				a: [
					"0 to 65,535",
					"0 to 4,294,967,295",
					"-2^31 to 2^31-1",
					"0 to 18,466,744,073,709,551,615",
				],
				c: 1,
			},
			{
				q: "How many bits are in an unsigned doubleword?",
				a: ["8", "16", "32", "64"],
				c: 2,
			},
			{
				q: "How many bits are in an unsigned quadword?",
				a: ["16", "32", "64", "128"],
				c: 2,
			},
			{
				q: "What is the maximum value of an unsigned quadword?",
				a: ["2^32 - 1", "2^48 - 1", "2^64 - 1", "2^128 - 1"],
				c: 2,
			},

			// =========================
			// HEXADECIMAL
			// =========================

			{
				q: "What number system uses digits 0-9 and letters A-F?",
				a: ["Binary", "Decimal", "Hexadecimal", "Octal"],
				c: 2,
			},
			{
				q: "What is hexadecimal A equal to in decimal?",
				a: ["8", "9", "10", "11"],
				c: 2,
			},
			{
				q: "What is hexadecimal B equal to in decimal?",
				a: ["9", "10", "11", "12"],
				c: 2,
			},
			{
				q: "What is hexadecimal C equal to in decimal?",
				a: ["10", "11", "12", "13"],
				c: 2,
			},
			{
				q: "What is hexadecimal D equal to in decimal?",
				a: ["11", "12", "13", "14"],
				c: 2,
			},
			{
				q: "What is hexadecimal E equal to in decimal?",
				a: ["12", "13", "14", "15"],
				c: 2,
			},
			{
				q: "What is hexadecimal F equal to in decimal?",
				a: ["13", "14", "15", "16"],
				c: 2,
			},
			{
				q: "How many binary bits correspond to one hexadecimal digit?",
				a: ["2", "4", "8", "16"],
				c: 1,
			},
			{
				q: "What is binary 0000 in hexadecimal?",
				a: ["0", "1", "8", "F"],
				c: 0,
			},
			{
				q: "What is binary 0001 in hexadecimal?",
				a: ["0", "1", "2", "A"],
				c: 1,
			},
			{
				q: "What is binary 0010 in hexadecimal?",
				a: ["1", "2", "3", "B"],
				c: 1,
			},
			{
				q: "What is binary 0011 in hexadecimal?",
				a: ["2", "3", "4", "C"],
				c: 1,
			},
			{
				q: "What is binary 0100 in hexadecimal?",
				a: ["3", "4", "5", "D"],
				c: 1,
			},
			{
				q: "What is binary 0101 in hexadecimal?",
				a: ["4", "5", "6", "E"],
				c: 1,
			},
			{
				q: "What is binary 0110 in hexadecimal?",
				a: ["5", "6", "7", "F"],
				c: 1,
			},
			{
				q: "What is binary 0111 in hexadecimal?",
				a: ["6", "7", "8", "9"],
				c: 1,
			},
			{
				q: "What is binary 1000 in hexadecimal?",
				a: ["7", "8", "9", "A"],
				c: 1,
			},
			{
				q: "What is binary 1001 in hexadecimal?",
				a: ["8", "9", "A", "B"],
				c: 1,
			},
			{
				q: "What is binary 1010 in hexadecimal?",
				a: ["9", "A", "B", "C"],
				c: 1,
			},
			{
				q: "What is binary 1011 in hexadecimal?",
				a: ["A", "B", "C", "D"],
				c: 1,
			},
			{
				q: "What is binary 1100 in hexadecimal?",
				a: ["B", "C", "D", "E"],
				c: 1,
			},
			{
				q: "What is binary 1101 in hexadecimal?",
				a: ["C", "D", "E", "F"],
				c: 1,
			},
			{
				q: "What is binary 1110 in hexadecimal?",
				a: ["D", "E", "F", "10"],
				c: 1,
			},
			{
				q: "What is binary 1111 in hexadecimal?",
				a: ["E", "F", "10", "11"],
				c: 1,
			},
			{
				q: "How do you convert binary to hexadecimal?",
				a: [
					"Group bits into groups of 2",
					"Group bits into groups of 4",
					"Group bits into groups of 8",
					"Divide by 10",
				],
				c: 1,
			},
			{
				q: "What is binary 0001 0110 1010 0111 1001 0100 in hexadecimal?",
				a: ["16A794", "1A6794", "1A679F", "16A974"],
				c: 0,
			},
			{
				q: "When converting hexadecimal to decimal, what base is used for positional powers?",
				a: ["2", "8", "10", "16"],
				c: 3,
			},
			{ q: "What is 16^0 equal to?", a: ["0", "1", "16", "256"], c: 1 },
			{ q: "What is 16^1 equal to?", a: ["1", "8", "16", "32"], c: 2 },
			{ q: "What is 16^2 equal to?", a: ["16", "128", "256", "512"], c: 2 },
			{
				q: "What is 16^3 equal to?",
				a: ["256", "4096", "65,536", "1,048,576"],
				c: 1,
			},
			{
				q: "What is hexadecimal 1234 in decimal?",
				a: ["1,234", "4,660", "4,096", "5,120"],
				c: 1,
			},
			{
				q: "What is hexadecimal 3BA4 in decimal?",
				a: ["15,268", "13,824", "16,384", "12,348"],
				c: 0,
			},
			{
				q: "What is decimal 422 in hexadecimal?",
				a: ["1A6", "1B6", "2A6", "1A4"],
				c: 0,
			},
			{
				q: "When converting decimal to hexadecimal, what number is repeatedly divided by?",
				a: ["2", "8", "10", "16"],
				c: 3,
			},
			{
				q: "In hexadecimal addition, what becomes the carry value?",
				a: [
					"The remainder",
					"The quotient",
					"The divisor",
					"The original digit",
				],
				c: 1,
			},
			{
				q: "In hexadecimal addition, what becomes the sum digit?",
				a: ["The quotient", "The divisor", "The remainder", "The carry"],
				c: 2,
			},
			{
				q: "When a borrow is required during hexadecimal subtraction, what is added to the current digit?",
				a: ["2", "8", "10", "16"],
				c: 3,
			},

			// =========================
			// SIGNED INTEGERS
			// =========================

			{
				q: "What does the highest bit indicate for a signed integer?",
				a: ["The magnitude only", "The sign", "The carry", "The base"],
				c: 1,
			},
			{
				q: "What does a highest bit of 1 indicate in a signed integer?",
				a: ["Positive", "Negative", "Zero", "Overflow"],
				c: 1,
			},
			{
				q: "What does a highest bit of 0 indicate in a signed integer?",
				a: ["Negative", "Positive", "Hexadecimal", "Overflow"],
				c: 1,
			},
			{
				q: "For a signed hexadecimal integer, what indicates a negative value?",
				a: [
					"Highest digit is less than 8",
					"Highest digit is greater than 7",
					"Lowest digit is 0",
					"Lowest digit is F",
				],
				c: 1,
			},
			{
				q: "Which hexadecimal value is negative according to the notes?",
				a: ["2A", "4F", "7C", "8A"],
				c: 3,
			},
			{
				q: "Which hexadecimal value is negative according to the notes?",
				a: ["1A", "5C", "C5", "6D"],
				c: 2,
			},
			{
				q: "Which hexadecimal value is positive according to the sign rule?",
				a: ["8A", "C5", "A2", "7D"],
				c: 3,
			},
			{
				q: "How are negative numbers stored according to the notes?",
				a: [
					"Sign-magnitude only",
					"Two's complement notation",
					"Hexadecimal only",
					"Unsigned notation",
				],
				c: 1,
			},
			{
				q: "What does two's complement represent?",
				a: [
					"A multiplication",
					"An additive inverse",
					"A hexadecimal conversion",
					"A logical AND",
				],
				c: 1,
			},
			{
				q: "What is the first step in forming a two's complement value?",
				a: ["Add 1", "Reverse the bits", "Multiply by 2", "Remove the MSB"],
				c: 1,
			},
			{
				q: "What is the second step in forming a two's complement value?",
				a: ["Divide by 2", "Reverse the bits again", "Add 1", "Subtract 1"],
				c: 2,
			},
			{
				q: "What is the two's complement of 00000001?",
				a: ["11111110", "11111111", "00000010", "10000001"],
				c: 1,
			},
			{
				q: "What is the result of 00000001 + 11111111 in an 8-bit calculation?",
				a: ["00000000", "00000001", "11111110", "11111111"],
				c: 0,
			},
			{
				q: "How is binary subtraction A - B performed using two's complement?",
				a: [
					"Multiply A and B to calculate their product instead of their difference",
					"Convert B to two's complement and add it to A",
					"Convert A to hexadecimal and leave B in its original binary form",
					"Subtract only the most significant bits and ignore the remaining bits",
				],
				c: 1,
			},
			{
				q: "What is the two's complement of 00000011?",
				a: ["11111100", "11111101", "00000010", "10000011"],
				c: 1,
			},
			{
				q: "What is 00001100 - 00000011?",
				a: ["00000111", "00001001", "00001111", "11111001"],
				c: 1,
			},
			{
				q: "What happens to the extra carry in an 8-bit two's complement subtraction?",
				a: [
					"It becomes the MSB",
					"It is discarded",
					"It is added again",
					"It becomes zero only if negative",
				],
				c: 1,
			},
			{
				q: "What is the signed byte range?",
				a: ["0 to 255", "-127 to 127", "-128 to +127", "-256 to +255"],
				c: 2,
			},
			{
				q: "What is the signed word range?",
				a: [
					"-255 to 255",
					"-32768 to +32767",
					"0 to 65535",
					"-65536 to +65536",
				],
				c: 1,
			},
			{
				q: "What is the signed doubleword range?",
				a: [
					"-2^16 to 2^16-1",
					"-2^31 to +2^31-1",
					"0 to 2^32-1",
					"-2^64 to 2^64-1",
				],
				c: 1,
			},
			{
				q: "How many bits are available for the magnitude of an 8-bit signed integer?",
				a: ["8", "7", "6", "4"],
				c: 1,
			},
			{
				q: "Why is the signed integer range smaller than the unsigned range?",
				a: [
					"One bit is reserved for the sign",
					"The MSB is removed",
					"Hexadecimal is used",
					"The LSB is ignored",
				],
				c: 0,
			},

			// =========================
			// BOOLEAN ALGEBRA
			// =========================

			{
				q: "What mathematical discipline is used to analyze digital circuitry?",
				a: ["Calculus", "Boolean algebra", "Linear algebra", "Statistics"],
				c: 1,
			},
			{
				q: "Who is Boolean algebra associated with?",
				a: [
					"George Boole",
					"Alan Turing",
					"Charles Babbage",
					"John von Neumann",
				],
				c: 0,
			},
			{
				q: "What values can a Boolean variable take?",
				a: ["0 and 1", "1 and 2", "0 through 9", "A through F"],
				c: 0,
			},
			{
				q: "In Boolean algebra, what does 1 represent?",
				a: ["FALSE", "TRUE", "UNKNOWN", "ERROR"],
				c: 1,
			},
			{
				q: "In Boolean algebra, what does 0 represent?",
				a: ["TRUE", "FALSE", "HIGH ONLY", "ERROR"],
				c: 1,
			},
			{
				q: "Which is a basic Boolean operation?",
				a: ["NOT", "ADD", "MULTIPLY", "DIVIDE"],
				c: 0,
			},
			{
				q: "Which set contains the three basic Boolean operations?",
				a: [
					"ADD, SUBTRACT, MULTIPLY",
					"NOT, AND, OR",
					"XOR, ADD, DIVIDE",
					"NAND, NOR, ADD",
				],
				c: 1,
			},
			{
				q: "What does the NOT operation do?",
				a: [
					"Adds two values",
					"Inverts a Boolean value",
					"Multiplies two values",
					"Stores a value",
				],
				c: 1,
			},
			{ q: "What is NOT 0?", a: ["0", "1", "2", "10"], c: 1 },
			{ q: "What is NOT 1?", a: ["0", "1", "2", "-1"], c: 0 },
			{ q: "What is the result of 0 AND 0?", a: ["0", "1", "2", "TRUE"], c: 0 },
			{
				q: "What is the result of 0 AND 1?",
				a: ["0", "1", "TRUE", "UNDEFINED"],
				c: 0,
			},
			{
				q: "What is the result of 1 AND 0?",
				a: ["0", "1", "TRUE", "UNDEFINED"],
				c: 0,
			},
			{
				q: "What is the result of 1 AND 1?",
				a: ["0", "1", "2", "FALSE"],
				c: 1,
			},
			{ q: "What is the result of 0 OR 0?", a: ["0", "1", "TRUE", "2"], c: 0 },
			{ q: "What is the result of 0 OR 1?", a: ["0", "1", "FALSE", "2"], c: 1 },
			{ q: "What is the result of 1 OR 0?", a: ["0", "1", "FALSE", "2"], c: 1 },
			{ q: "What is the result of 1 OR 1?", a: ["0", "1", "2", "FALSE"], c: 1 },
			{
				q: "What does the expression ¬X represent?",
				a: ["X AND X", "NOT X", "X OR X", "X (X OR X)"],
				c: 1,
			},
			{
				q: "What does X ^ Y represent?",
				a: ["X OR Y", "X AND Y", "NOT X", "X (X OR Y)"],
				c: 1,
			},
			{
				q: "What does X v Y represent?",
				a: ["X OR Y", "X AND Y", "NOT Y", "X (X OR Y)"],
				c: 0,
			},
			{
				q: "In the expression ¬X v Y, which operation occurs first?",
				a: ["OR", "NOT", "AND", "XOR"],
				c: 1,
			},
			{
				q: "In the expression X v (Y ^ Z), which operation is performed first?",
				a: ["OR", "AND", "NOT", "None"],
				c: 1,
			},
			{
				q: "In the expression ¬(X v Y), which operation is performed first?",
				a: ["NOT", "OR", "AND", "XOR"],
				c: 1,
			},
			{
				q: "What is a truth table used to show?",
				a: [
					"Only the output values, without showing which inputs produce them",
					"All inputs and outputs of a Boolean function",
					"Only the possible input values, without listing any outputs",
					"The amount of memory required to store a Boolean function",
				],
				c: 1,
			},
			{
				q: "A Boolean function has one or more Boolean inputs and returns what?",
				a: [
					"A single Boolean output",
					"A decimal output",
					"A hexadecimal output",
					"A memory address",
				],
				c: 0,
			},

			// =========================
			// LOGIC GATES
			// =========================

			{
				q: "What is the fundamental building block of digital logic circuits?",
				a: ["Register", "Gate", "Counter", "Memory chip"],
				c: 1,
			},
			{
				q: "What do logic gates implement?",
				a: [
					"Boolean functions",
					"Decimal division",
					"Memory addresses",
					"File storage",
				],
				c: 0,
			},
			{
				q: "Which is NOT listed as a basic digital logic gate?",
				a: ["AND", "OR", "NOT", "ADD"],
				c: 3,
			},
			{
				q: "Which gate inverts its input?",
				a: ["AND", "OR", "NOT", "XOR"],
				c: 2,
			},
			{
				q: "Which gate outputs 1 only when both inputs are 1?",
				a: ["OR", "AND", "NOT", "NOR"],
				c: 1,
			},
			{
				q: "Which gate outputs 1 when at least one input is 1?",
				a: ["AND", "OR", "NOT", "NAND"],
				c: 1,
			},
			{
				q: "Which gate is listed among the basic gates along with AND, OR, and NOT?",
				a: ["NAND", "ADD", "DIV", "SHIFT"],
				c: 0,
			},
			{
				q: "Which other gate is listed among the basic digital logic gates?",
				a: ["NOR", "SUM", "COMPARE", "STORE"],
				c: 0,
			},
			{
				q: "What is the output of a NOT gate when its input is TRUE?",
				a: ["TRUE", "FALSE", "Both", "Undefined"],
				c: 1,
			},
			{
				q: "What is the output of an AND gate when either input is FALSE?",
				a: ["TRUE", "FALSE", "Depends on the MSB", "Undefined"],
				c: 1,
			},
			{
				q: "What is the output of an OR gate when either input is TRUE?",
				a: ["TRUE", "FALSE", "Always 0", "Undefined"],
				c: 0,
			},

			// =========================
			// COMBINATIONAL CIRCUITS
			// =========================

			{
				q: "What is a combinational circuit?",
				a: [
					"A circuit whose output depends only on its current input",
					"A circuit whose output depends only on past inputs",
					"A memory device",
					"A counter",
				],
				c: 0,
			},
			{
				q: "What does a combinational circuit generally have?",
				a: [
					"n binary inputs and m binary outputs",
					"Exactly one binary input, regardless of the circuit's purpose",
					"Exactly one binary output, regardless of how many inputs it has",
					"No input signals, with outputs determined by stored state",
				],
				c: 0,
			},
			{
				q: "What happens after an input appears in a combinational circuit?",
				a: [
					"The output appears after only gate delays",
					"The output waits for stored state",
					"The circuit always resets",
					"The output appears after a full clock cycle",
				],
				c: 0,
			},
			{
				q: "How many possible combinations are there for n binary inputs?",
				a: ["n", "2n", "2^n", "n^2"],
				c: 2,
			},
			{
				q: "How can a combinational circuit be defined?",
				a: [
					"Truth table, graphical symbols, or Boolean equations",
					"Only as source code written in a programming language",
					"Only as hexadecimal values without a circuit representation",
					"Only as a register that stores the circuit's previous output",
				],
				c: 0,
			},
			{
				q: "What does a truth table list for a combinational circuit?",
				a: [
					"Each possible input combination and outputs",
					"Only the input combination with the greatest numeric value",
					"Only the smallest output value produced by the circuit",
					"Only the clock pulses that control the circuit's behavior",
				],
				c: 0,
			},
			{
				q: "What does a graphical representation of a combinational circuit show?",
				a: [
					"The interconnected layout of gates",
					"Only the truth table",
					"Only memory contents",
					"The CPU temperature",
				],
				c: 0,
			},
			{
				q: "How are outputs represented in Boolean-equation form?",
				a: [
					"As Boolean functions of input signals",
					"As decimal memory addresses assigned to each output signal",
					"As hexadecimal strings that encode the circuit's physical layout",
					"As clock speeds that determine when each output changes",
				],
				c: 0,
			},
			{
				q: "What is a sum-of-products implementation based on?",
				a: [
					"Input combinations that cause the function to be 1",
					"Only the input combinations that cause the function to produce 0",
					"The number of registers used to store the circuit's state",
					"The number of clock cycles required to evaluate the function",
				],
				c: 0,
			},
			{
				q: "In a sum-of-products implementation, what happens if any listed input combination occurs?",
				a: [
					"The result is 1",
					"The result is always 0",
					"The circuit resets",
					"The output becomes hexadecimal",
				],
				c: 0,
			},

			// =========================
			// MULTIPLEXERS
			// =========================

			{
				q: "What does a multiplexer connect?",
				a: [
					"Multiple inputs to a single output",
					"One input to multiple CPUs",
					"Multiple outputs to one input only",
					"Registers to clocks",
				],
				c: 0,
			},
			{
				q: "What does a multiplexer select?",
				a: [
					"One input to pass to the output",
					"Every input simultaneously",
					"Only the highest bit",
					"Only the lowest bit",
				],
				c: 0,
			},
			{
				q: "How many input lines does a 4-to-1 multiplexer have?",
				a: ["1", "2", "4", "8"],
				c: 2,
			},
			{
				q: "How many output lines does a 4-to-1 multiplexer have?",
				a: ["1", "2", "4", "8"],
				c: 0,
			},
			{
				q: "What are the four inputs of the 4-to-1 multiplexer called?",
				a: ["A, B, C, D", "D0, D1, D2, D3", "S0, S1, S2, S3", "Q0, Q1, Q2, Q3"],
				c: 1,
			},
			{
				q: "How many select lines are required to select one of four inputs?",
				a: ["1", "2", "3", "4"],
				c: 1,
			},
			{
				q: "What determines which multiplexer input reaches the output?",
				a: [
					"The select lines",
					"The MSB only",
					"The clock frequency",
					"The carry bit",
				],
				c: 0,
			},
			{
				q: "In the notes, what can be connected to the output line of a multiplexer?",
				a: [
					"The program counter",
					"Only the ALU",
					"Only RAM",
					"The clock generator",
				],
				c: 0,
			},
			{
				q: "Why are multiple multiplexers used for a multi-bit value?",
				a: [
					"One is needed per bit",
					"One is needed per input only",
					"One is needed per CPU",
					"One is needed per instruction",
				],
				c: 0,
			},
			{
				q: "The multiplexer example discusses how many bits of addresses?",
				a: ["4", "8", "16", "32"],
				c: 2,
			},

			// =========================
			// DECODERS
			// =========================

			{
				q: "What is a decoder?",
				a: [
					"A combinational circuit with multiple outputs where one is asserted based on the inputs",
					"A storage device that retains data even when its inputs change",
					"A flip-flop that stores one bit until the next clock pulse",
					"A counter that increments its stored value after each clock pulse",
				],
				c: 0,
			},
			{
				q: "How many outputs does a decoder with n inputs have?",
				a: ["n", "n^2", "2^n", "2n"],
				c: 2,
			},
			{
				q: "How many outputs does a decoder with 3 inputs have?",
				a: ["3", "6", "8", "9"],
				c: 2,
			},
			{
				q: "How many inputs does an 8-output decoder have?",
				a: ["2", "3", "4", "8"],
				c: 1,
			},
			{
				q: "How many outputs are normally asserted by a decoder at one time?",
				a: ["All of them", "Half of them", "Only one", "None"],
				c: 2,
			},
			{
				q: "What is one use of decoders in digital computers?",
				a: [
					"Address decoding",
					"Floating-point multiplication",
					"File compression",
					"Graphics rendering",
				],
				c: 0,
			},
			{
				q: "In the memory example, how large is the unified memory space?",
				a: ["1K-byte", "4K-byte", "8K-byte", "16K-byte"],
				c: 0,
			},
			{
				q: "How many bits wide are the RAM chips in the example?",
				a: ["2 bits", "4 bits", "8 bits", "16 bits"],
				c: 1,
			},
			{
				q: "How many address lines does each RAM chip require in the example?",
				a: ["4", "8", "10", "16"],
				c: 1,
			},
			{
				q: "How many bits are in the address used in the example?",
				a: ["4", "8", "10", "16"],
				c: 2,
			},
			{
				q: "Which bits supply the address lines to each RAM chip?",
				a: [
					"The lower-order 8 bits",
					"The higher-order 8 bits",
					"The lower-order 2 bits",
					"All bits equally",
				],
				c: 0,
			},
			{
				q: "What are the higher-order 2 address bits used for?",
				a: [
					"Selecting one of four RAM chips",
					"Selecting one of eight RAM chips",
					"Storing data",
					"Performing arithmetic",
				],
				c: 0,
			},
			{
				q: "What type of decoder selects one of four RAM chips?",
				a: ["1-to-4", "2-to-4", "4-to-2", "3-to-8"],
				c: 1,
			},
			{
				q: "What is the inverse function of a multiplexer?",
				a: ["Decoder", "Demultiplexer", "Register", "Counter"],
				c: 1,
			},
			{
				q: "What does a demultiplexer do?",
				a: [
					"Connects a single input to one of several outputs",
					"Combines several independent inputs into one selected output",
					"Stores a single bit of data until it receives a clock pulse",
					"Counts incoming clock pulses and records the current total",
				],
				c: 0,
			},
			{
				q: "How can a decoder be used as a demultiplexer?",
				a: [
					"By adding an input data line",
					"By removing all outputs",
					"By adding a second clock",
					"By reversing every bit",
				],
				c: 0,
			},
			{
				q: "In a demultiplexer, what acts as an address to select an output?",
				a: ["The n input lines", "The data line", "The clock", "The output"],
				c: 0,
			},
			{
				q: "What value is routed to the selected output in a demultiplexer?",
				a: [
					"The data input value",
					"The clock frequency",
					"The address itself",
					"The carry value",
				],
				c: 0,
			},

			// =========================
			// SEQUENTIAL CIRCUITS
			// =========================

			{
				q: "What is a major difference between combinational and sequential circuits?",
				a: [
					"Sequential circuits can depend on past inputs or current state",
					"Combinational circuits always store previous inputs in memory",
					"Sequential circuits produce outputs without receiving any inputs",
					"Combinational circuits need a clock pulse before updating outputs",
				],
				c: 0,
			},
			{
				q: "What does the current output of a sequential circuit depend on?",
				a: [
					"Current input and current state",
					"Only current input",
					"Only past output",
					"Only the clock",
				],
				c: 0,
			},
			{
				q: "What do sequential circuits provide that most combinational circuits do not?",
				a: [
					"Memory or state information",
					"Binary numbers",
					"Boolean variables",
					"Hexadecimal conversion",
				],
				c: 0,
			},
			{
				q: "What is the simplest form of sequential circuit?",
				a: ["Flip-flop", "Multiplexer", "Decoder", "Adder"],
				c: 0,
			},
			{
				q: "What does bistable mean?",
				a: [
					"The device exists in one of two states",
					"The device has two inputs only",
					"The device has two clocks",
					"The device stores two bytes",
				],
				c: 0,
			},
			{
				q: "How much information can a flip-flop function as memory for?",
				a: ["1 bit", "1 byte", "4 bits", "16 bits"],
				c: 0,
			},
			{
				q: "How many outputs does a flip-flop have according to the notes?",
				a: ["1", "2", "4", "8"],
				c: 1,
			},
			{
				q: "What is the relationship between a flip-flop's two outputs?",
				a: [
					"They are always complements",
					"They are always identical",
					"They are unrelated",
					"They are always zero",
				],
				c: 0,
			},
			{
				q: "What are the two flip-flop outputs generally labeled?",
				a: ["A and B", "D and Q", "Q and ¬Q", "S and R"],
				c: 2,
			},

			// =========================
			// S-R FLIP-FLOP
			// =========================

			{
				q: "What does S-R stand for in an S-R flip-flop?",
				a: ["Set-Reset", "Shift-Read", "Store-Register", "Signal-Return"],
				c: 0,
			},
			{
				q: "How does an S-R latch operate when its input changes?",
				a: [
					"Its output changes after a brief delay",
					"It waits for a clock pulse",
					"It never changes",
					"It resets automatically",
				],
				c: 0,
			},
			{
				q: "What is asynchronous operation?",
				a: [
					"Output changes in response to input without requiring a clock pulse",
					"All circuit elements change state at exactly the same instant",
					"The output changes only when a clock signal triggers the circuit",
					"The circuit operates without receiving any input signals",
				],
				c: 0,
			},
			{
				q: "What synchronizes events in a digital computer?",
				a: [
					"Clock pulses",
					"Hexadecimal values",
					"Memory addresses",
					"Boolean equations",
				],
				c: 0,
			},
			{
				q: "What is an S-R flip-flop synchronized to?",
				a: [
					"A clock pulse",
					"A decimal number",
					"An address line",
					"A multiplexer",
				],
				c: 0,
			},
			{
				q: "When are the R and S inputs passed to the NOR gates in the clocked S-R flip-flop?",
				a: [
					"Only during the clock pulse",
					"Only after the clock pulse",
					"At all times regardless of the clock",
					"Only when the CPU stops",
				],
				c: 0,
			},

			// =========================
			// D FLIP-FLOP
			// =========================

			{
				q: "What problem with the S-R flip-flop does the D flip-flop address?",
				a: [
					"The S=1, R=1 condition must be avoided",
					"The S-R flip-flop is unable to retain a single bit of information",
					"The S-R flip-flop provides too many output signals to use reliably",
					"The S-R flip-flop cannot be connected to a clock signal",
				],
				c: 0,
			},
			{
				q: "How many inputs does the D flip-flop use for data?",
				a: ["One", "Two", "Three", "Four"],
				c: 0,
			},
			{
				q: "What does the D flip-flop use to guarantee its two nonclock inputs are opposite?",
				a: ["An inverter", "A decoder", "A multiplexer", "A counter"],
				c: 0,
			},
			{
				q: "What is another name for the D flip-flop?",
				a: [
					"Data flip-flop",
					"Decimal flip-flop",
					"Decoder flip-flop",
					"Digital counter",
				],
				c: 0,
			},
			{
				q: "What does a D flip-flop effectively store?",
				a: [
					"One bit of data",
					"One byte",
					"One address",
					"One hexadecimal digit",
				],
				c: 0,
			},
			{
				q: "The output of a D flip-flop is equal to what?",
				a: [
					"The most recent value applied to its input",
					"The oldest value applied to its input",
					"The inverted clock",
					"The MSB",
				],
				c: 0,
			},
			{
				q: "Why is a D flip-flop also called a delay flip-flop?",
				a: [
					"It delays an input value for a single clock pulse",
					"It slows down the processor whenever a clock pulse arrives",
					"It postpones every request to read data from main memory",
					"It waits to convert binary data into hexadecimal values",
				],
				c: 0,
			},
			{
				q: "If D=0, what is Q(n+1) according to the table?",
				a: ["0", "1", "2", "Undefined"],
				c: 0,
			},
			{
				q: "If D=1, what is Q(n+1) according to the table?",
				a: ["0", "1", "2", "Undefined"],
				c: 1,
			},

			// =========================
			// REGISTERS
			// =========================

			{
				q: "What is a register?",
				a: [
					"A digital circuit within the CPU used to store one or more bits of data",
					"A logic gate that performs a Boolean operation on its input signals",
					"A memory address that identifies a location but cannot hold data",
					"A decoder that selects an output line based on its input pattern",
				],
				c: 0,
			},
			{
				q: "Where is a register located according to the notes?",
				a: [
					"Within the CPU",
					"Only in external storage",
					"Only in RAM",
					"Inside a decoder",
				],
				c: 0,
			},
			{
				q: "What are two basic types of registers?",
				a: [
					"Parallel and shift registers",
					"Signed and unsigned registers",
					"Binary and hexadecimal registers",
					"Static and dynamic registers",
				],
				c: 0,
			},
			{
				q: "Which type of register stores 8 bits of data simultaneously?",
				a: [
					"Parallel register",
					"Shift register",
					"Ripple register",
					"Decoder register",
				],
				c: 0,
			},
			{
				q: "What type of flip-flops are used in the 8-bit parallel register example?",
				a: [
					"D flip-flops",
					"S-R flip-flops only",
					"T flip-flops",
					"NOR gates only",
				],
				c: 0,
			},
			{
				q: "What control signal controls writing into the parallel register?",
				a: ["Load", "Reset", "ClockOnly", "Carry"],
				c: 0,
			},
			{
				q: "What do the D11 through D18 lines provide in the register example?",
				a: [
					"Data to be loaded into the register",
					"Clock pulses that determine when the register captures its inputs",
					"Output addresses that identify a location in main memory",
					"Select codes that choose which source is connected to the register",
				],
				c: 0,
			},
			{
				q: "What could the signal lines connected to the register be outputs of?",
				a: ["Multiplexers", "Counters", "Decoders only", "ALUs only"],
				c: 0,
			},
			{
				q: "Why might multiplexers be used before a register?",
				a: [
					"To allow data from a variety of sources to be loaded",
					"To convert the register's binary contents into decimal values",
					"To increase the clock frequency applied to the register",
					"To generate hexadecimal digits from the register's output",
				],
				c: 0,
			},

			// =========================
			// SHIFT REGISTERS
			// =========================

			{
				q: "How does a shift register accept or transfer information?",
				a: [
					"Serially",
					"Only in hexadecimal",
					"Only through the MSB",
					"Only through a decoder",
				],
				c: 0,
			},
			{
				q: "What type of flip-flops are used in the 5-bit shift register example?",
				a: [
					"Clocked D flip-flops",
					"S-R latches only",
					"NOR gates",
					"Multiplexers",
				],
				c: 0,
			},
			{
				q: "Where is data input into the example shift register?",
				a: [
					"The leftmost flip-flop",
					"The rightmost flip-flop",
					"All flip-flops simultaneously",
					"The middle flip-flop",
				],
				c: 0,
			},
			{
				q: "What happens to the data with each clock pulse in the shift register?",
				a: [
					"It shifts one position to the right",
					"It shifts one position to the left",
					"It is erased",
					"It becomes hexadecimal",
				],
				c: 0,
			},
			{
				q: "What happens to the rightmost bit after shifting?",
				a: [
					"It is transferred out",
					"It becomes the MSB",
					"It is duplicated",
					"It becomes the clock",
				],
				c: 0,
			},
			{
				q: "What can shift registers interface with?",
				a: ["Serial I/O devices", "Only RAM", "Only GPUs", "Only decoders"],
				c: 0,
			},
			{
				q: "What functions can shift registers perform within the ALU?",
				a: [
					"Logical shift and rotate functions",
					"Arithmetic addition without moving any bits between positions",
					"Memory address decoding to select a particular storage chip",
					"Generating clock signals to synchronize processor components",
				],
				c: 0,
			},
			{
				q: "What additional circuitry may be needed when shift registers are used for ALU shift and rotate functions?",
				a: [
					"Parallel read/write circuitry",
					"Only a decoder",
					"Only a multiplexer",
					"A hexadecimal converter",
				],
				c: 0,
			},

			// =========================
			// COUNTERS
			// =========================

			{
				q: "What is a counter?",
				a: [
					"A register whose value is easily incremented by 1 modulo its capacity",
					"A decoder that stores input values and selects one output line",
					"A Boolean variable that can represent only a single true-or-false value",
					"A multiplexer that routes one selected input to an output line",
				],
				c: 0,
			},
			{
				q: "What happens after a counter reaches its maximum value?",
				a: [
					"The next increment sets it to 0",
					"It remains at the maximum",
					"It becomes negative",
					"It shuts down",
				],
				c: 0,
			},
			{
				q: "How many values can a counter made from n flip-flops represent?",
				a: ["n", "2n", "2^n", "n^2"],
				c: 2,
			},
			{
				q: "What is the maximum count value for a register made from n flip-flops?",
				a: ["n-1", "2n-1", "2^n-1", "2^n"],
				c: 2,
			},
			{
				q: "What CPU component is given as an example of a counter?",
				a: ["Program counter", "ALU", "Control unit", "Register file"],
				c: 0,
			},
			{
				q: "What are the two types of counters discussed?",
				a: [
					"Asynchronous and synchronous",
					"Binary and decimal",
					"Signed and unsigned",
					"Parallel and serial",
				],
				c: 0,
			},
			{
				q: "What is another name for an asynchronous counter?",
				a: [
					"Ripple counter",
					"Data counter",
					"Shift counter",
					"Boolean counter",
				],
				c: 0,
			},
			{
				q: "Why is an asynchronous counter relatively slow?",
				a: [
					"The output of one flip-flop triggers the next flip-flop",
					"All of its flip-flops wait for the same clock edge and update together",
					"It represents its count using hexadecimal digits instead of binary",
					"It operates without a clock signal to trigger any state changes",
				],
				c: 0,
			},
			{
				q: "How does a synchronous counter operate?",
				a: [
					"All flip-flops change state at the same time",
					"Each flip-flop waits for the previous one",
					"It has no flip-flops",
					"It uses only one bit",
				],
				c: 0,
			},
			{
				q: "Which type of counter is used in CPUs?",
				a: [
					"Asynchronous counter",
					"Synchronous counter",
					"Ripple counter",
					"Unclocked counter",
				],
				c: 1,
			},
			{
				q: "Why are synchronous counters faster than ripple counters?",
				a: [
					"All flip-flops change state at the same time",
					"They use fewer storage bits to represent the same counting range",
					"They update their state without relying on any clock signal",
					"They represent every count as a decimal value rather than binary",
				],
				c: 0,
			},
			{
				q: "What causes the change to ripple through an asynchronous counter?",
				a: [
					"The output of one flip-flop triggers the next",
					"The decoder triggers every flip-flop",
					"The MSB triggers the clock",
					"The ALU triggers the register",
				],
				c: 0,
			},
			{
				q: "What disadvantage does a ripple counter have?",
				a: [
					"Delay in changing value",
					"It cannot store binary values",
					"It cannot use flip-flops",
					"It has no outputs",
				],
				c: 0,
			},
			{
				q: "What is the ripple-counter delay proportional to?",
				a: [
					"The length of the counter",
					"The decimal value",
					"The number of inputs to a multiplexer",
					"The number of hexadecimal digits",
				],
				c: 0,
			},
			{
				q: "How do synchronous counters overcome ripple-counter delay?",
				a: [
					"All flip-flops change at the same time",
					"They eliminate all flip-flops",
					"They use only one input",
					"They convert everything to hexadecimal",
				],
				c: 0,
			},

			// =========================
			// MIXED REVIEW
			// =========================

			{
				q: "Which component is specifically described as a 1-bit memory device?",
				a: ["Flip-flop", "Multiplexer", "Decoder", "Counter"],
				c: 0,
			},
			{
				q: "Which component connects multiple inputs to a single output?",
				a: ["Decoder", "Multiplexer", "Register", "Flip-flop"],
				c: 1,
			},
			{
				q: "Which component connects one input to one of several outputs?",
				a: ["Multiplexer", "Demultiplexer", "Register", "Counter"],
				c: 1,
			},
			{
				q: "Which circuit's output depends only on the current input?",
				a: [
					"Combinational circuit",
					"Sequential circuit",
					"Flip-flop",
					"Counter",
				],
				c: 0,
			},
			{
				q: "Which circuit's output can depend on previous inputs?",
				a: [
					"Combinational circuit",
					"Sequential circuit",
					"Multiplexer",
					"Decoder",
				],
				c: 1,
			},
			{
				q: "Which circuit is commonly used to store multiple bits within a CPU?",
				a: ["Register", "OR gate", "Decoder", "Multiplexer"],
				c: 0,
			},
			{
				q: "Which register transfers data one position with each clock pulse?",
				a: ["Parallel register", "Shift register", "Counter", "Decoder"],
				c: 1,
			},
			{
				q: "Which circuit is commonly used to count clock-related events in a CPU?",
				a: ["Counter", "Multiplexer", "OR gate", "Decoder"],
				c: 0,
			},
			{
				q: "Which number system represents values using powers of 2?",
				a: ["Binary", "Decimal", "Hexadecimal", "None"],
				c: 0,
			},
			{
				q: "Which number system represents each digit using four binary bits?",
				a: ["Binary", "Decimal", "Hexadecimal", "Signed decimal"],
				c: 2,
			},
			{
				q: "Which technique is used to represent negative numbers in the notes?",
				a: [
					"Two's complement",
					"Unsigned notation",
					"Hexadecimal only",
					"Repeated division",
				],
				c: 0,
			},
			{
				q: "Which Boolean operation reverses a Boolean value?",
				a: ["AND", "OR", "NOT", "XOR"],
				c: 2,
			},
			{
				q: "Which operation requires both inputs to be TRUE to produce TRUE?",
				a: ["OR", "AND", "NOT", "NOR"],
				c: 1,
			},
			{
				q: "Which operation produces TRUE when at least one input is TRUE?",
				a: ["AND", "OR", "NOT", "NAND"],
				c: 1,
			},
			{
				q: "What is the relationship between Q and ¬Q on a flip-flop?",
				a: [
					"They are complements",
					"They are identical",
					"They are unrelated",
					"They are always 0",
				],
				c: 0,
			},
			{
				q: "What does the program counter illustrate?",
				a: [
					"A counter in the CPU",
					"A Boolean gate",
					"A hexadecimal digit",
					"A decoder",
				],
				c: 0,
			},
			{
				q: "What is the key difference between a multiplexer and demultiplexer?",
				a: [
					"A multiplexer selects one of many inputs; a demultiplexer routes one input to one of many outputs",
					"Both devices perform the same routing operation and have identical input-output behavior",
					"A multiplexer stores values in memory while a demultiplexer counts clock pulses",
					"A demultiplexer routes hexadecimal values but cannot handle binary data",
				],
				c: 0,
			},
			{
				q: "What is the key advantage of a synchronous counter?",
				a: [
					"All flip-flops change at the same time",
					"It requires no clock",
					"It stores more bits automatically",
					"It uses no gates",
				],
				c: 0,
			},
			{
				q: "What is the purpose of the select lines in a multiplexer?",
				a: [
					"To determine which input is passed to the output",
					"To retain input values until the multiplexer receives a clock pulse",
					"To invert the selected input using a Boolean NOT operation",
					"To increment a counter whenever the selected input changes",
				],
				c: 0,
			},
			{
				q: "What determines which decoder output is asserted?",
				a: [
					"The pattern of its input lines",
					"The output of the ALU",
					"The number of registers",
					"The clock frequency",
				],
				c: 0,
			},
		],
		test1: [
			{
				q: "What are the only two values a binary digit (bit) can represent?",
				a: ["0 and 1", "1 and 2", "0 and 9", "True and undefined"],
				c: 0,
			},
			{
				q: "What does MSB stand for in computer data representation?",
				a: [
					"Minimum Storage Byte",
					"Most Significant Bit",
					"Maximum Signed Binary",
					"Multiple System Bit",
				],
				c: 1,
			},
			{
				q: "What does LSB stand for in computer data representation?",
				a: [
					"Least Significant Bit",
					"Lowest Storage Byte",
					"Logical System Binary",
					"Last Signed Bit",
				],
				c: 0,
			},
			{
				q: "What is the primary purpose of signed integer representation?",
				a: [
					"To store only positive numbers in memory",
					"To eliminate the need for binary digits",
					"To represent both positive and negative integers",
					"To represent text characters without an encoding system",
				],
				c: 2,
			},
			{
				q: "In the signed integer representation discussed in the lecture, what is the purpose of the highest bit?",
				a: [
					"It stores the number of bytes in memory",
					"It identifies the processor clock speed",
					"It indicates the sign of the integer",
					"It stores the address of the next instruction",
				],
				c: 2,
			},
			{
				q: "Why does using one bit for the sign limit the range of representable signed integers?",
				a: [
					"The sign bit cannot be stored in computer memory",
					"One bit is reserved for the sign, leaving fewer bits for the value",
					"Signed integers can only contain zeros",
					"The sign bit requires a separate byte for every digit",
				],
				c: 1,
			},
			{
				q: "What is Boolean algebra primarily used to analyze?",
				a: [
					"The physical dimensions of computer hardware",
					"The performance of network connections",
					"The behavior of digital logic circuitry",
					"The storage capacity of external drives",
				],
				c: 2,
			},
			{
				q: "Who is associated with the development of Boolean algebra mentioned in the lecture?",
				a: [
					"Charles Babbage",
					"George Boole",
					"Alan Turing",
					"John von Neumann",
				],
				c: 1,
			},
			{
				q: "What values can a Boolean variable take?",
				a: [
					"Any positive integer",
					"Any decimal value between 0 and 10",
					"Only negative and positive numbers",
					"0 (FALSE) or 1 (TRUE)",
				],
				c: 3,
			},
			{
				q: "Which three operations form the basic Boolean expressions introduced in the lecture?",
				a: [
					"AND, OR, NOT",
					"ADD, SUBTRACT, MULTIPLY",
					"NAND, NOR, XOR only",
					"TRUE, FALSE, UNKNOWN",
				],
				c: 0,
			},
			{
				q: "What is the primary function of a NOT operation?",
				a: [
					"To combine two inputs into one output",
					"To reverse the logical value of an input",
					"To store a logical value until the next clock pulse",
					"To select one input from several possible inputs",
				],
				c: 1,
			},
			{
				q: "When does an AND gate produce an output of 1?",
				a: [
					"Whenever at least one input is 1",
					"Whenever both inputs have different values",
					"Only when all inputs are 1",
					"Only when all inputs are 0",
				],
				c: 2,
			},
			{
				q: "When does an OR gate produce an output of 0?",
				a: [
					"When all inputs are 0",
					"When all inputs are 1",
					"Whenever the inputs have different values",
					"Whenever exactly one input is 0",
				],
				c: 0,
			},
			{
				q: "How does a NAND gate relate to an AND gate?",
				a: [
					"It produces the same output as an OR gate",
					"It reverses the output of an AND gate",
					"It reverses the output of a NOT gate",
					"It produces 1 only when all inputs are 1",
				],
				c: 1,
			},
			{
				q: "How does a NOR gate relate to an OR gate?",
				a: [
					"It produces the same output as an AND gate",
					"It reverses the output of an XOR gate",
					"It reverses the output of an OR gate",
					"It produces 1 whenever at least one input is 1",
				],
				c: 2,
			},
			{
				q: "What is the defining behavior of an XOR gate with two inputs?",
				a: [
					"It produces 1 only when both inputs are 1",
					"It always produces the inverse of the first input",
					"It produces 0 whenever the inputs differ",
					"It produces 1 when the inputs have different values",
				],
				c: 3,
			},
			{
				q: "What is a logic gate in digital computer architecture?",
				a: [
					"An electronic circuit that performs a Boolean operation on its inputs",
					"A storage device that permanently saves files",
					"A component that converts computer programs into source code",
					"A mechanical switch used to control network traffic",
				],
				c: 0,
			},
			{
				q: "What is the purpose of operator precedence in Boolean expressions?",
				a: [
					"To determine the physical arrangement of logic gates",
					"To establish the order in which logical operations are evaluated",
					"To determine how many bits a register can store",
					"To select which memory address a processor accesses",
				],
				c: 1,
			},
			{
				q: "What information does a truth table provide?",
				a: [
					"The physical location of every logic gate",
					"The clock speed of a sequential circuit",
					"All possible input combinations and their corresponding outputs",
					"The number of instructions stored in a processor",
				],
				c: 2,
			},
			{
				q: "What is a Boolean function?",
				a: [
					"A function that converts every input into a hexadecimal value",
					"A function that stores input history indefinitely",
					"A function that requires at least eight input signals",
					"A function that takes one or more Boolean inputs and returns a Boolean output",
				],
				c: 3,
			},
			{
				q: "What defines a combinational circuit?",
				a: [
					"Its output depends only on its current input values",
					"Its output always depends on the previous clock pulse",
					"It must store every input in a register",
					"Its output changes only when a user presses a button",
				],
				c: 0,
			},
			{
				q: "Why do combinational circuits usually respond shortly after their inputs change?",
				a: [
					"They wait for every register in the CPU to reset",
					"Their outputs follow the inputs after the delays of the gates",
					"They must retrieve the previous input from permanent storage",
					"They require a complete computer restart before responding",
				],
				c: 1,
			},
			{
				q: "Which three methods can be used to represent a combinational circuit?",
				a: [
					"Source code, file storage, and memory allocation",
					"Registers, counters, and program instructions",
					"Truth tables, graphical gate symbols, and Boolean equations",
					"Decimal numbers, hexadecimal numbers, and signed integers",
				],
				c: 2,
			},
			{
				q: "What does a sum-of-products implementation of a Boolean function do?",
				a: [
					"It lists the combinations of inputs that cause the output to be 1 and combines the corresponding product terms",
					"It stores all possible inputs in a sequential register",
					"It converts every Boolean input into a decimal number",
					"It connects every input directly to every output without logic gates",
				],
				c: 0,
			},
			{
				q: "What is the primary function of a multiplexer?",
				a: [
					"To store several bits until a clock pulse occurs",
					"To select one of several inputs and pass it to a single output",
					"To ensure that every output line is activated simultaneously",
					"To increment a stored value whenever an input changes",
				],
				c: 1,
			},
			{
				q: "In a 4-to-1 multiplexer, how many input lines are available for selection?",
				a: ["2", "3", "4", "8"],
				c: 2,
			},
			{
				q: "How many select bits are required to choose one of four inputs in a 4-to-1 multiplexer?",
				a: ["1", "3", "4", "2"],
				c: 3,
			},
			{
				q: "In the multiplexer implementation described in the lecture, what determines which value is loaded into the program counter?",
				a: [
					"The values on the select lines",
					"The number of gates in the processor",
					"The previous value of every register",
					"The amount of free space in main memory",
				],
				c: 0,
			},
			{
				q: "What is the defining behavior of a decoder?",
				a: [
					"It combines multiple data inputs into one output",
					"It activates one of several output lines according to its input pattern",
					"It stores input values until the computer is switched off",
					"It shifts stored data one position after every clock pulse",
				],
				c: 1,
			},
			{
				q: "How many output lines does a decoder with three input lines have?",
				a: ["3", "6", "8", "16"],
				c: 2,
			},
			{
				q: "How are decoders used in memory address decoding?",
				a: [
					"They convert all stored data into character codes",
					"They cause every RAM chip to respond to every address",
					"They store the contents of memory until the next clock pulse",
					"They select a particular memory chip based on the address bits",
				],
				c: 3,
			},
			{
				q: "How does a demultiplexer differ from a multiplexer?",
				a: [
					"It routes one input to one of several outputs instead of selecting one of several inputs for a single output",
					"It stores several input values inside one flip-flop until a clock signal arrives",
					"It converts a Boolean expression into a table listing the function's possible input combinations",
					"It sends the same fixed output regardless of the values on its selection lines",
				],
				c: 0,
			},
			{
				q: "How does a sequential circuit differ from a combinational circuit?",
				a: [
					"A sequential circuit cannot have inputs",
					"A sequential circuit depends on current inputs and its current state",
					"A sequential circuit can only produce outputs of zero",
					"A sequential circuit never stores information",
				],
				c: 1,
			},
			{
				q: "What does it mean that a flip-flop is a bistable device?",
				a: [
					"It can process only two input signals at once",
					"It must change its output continuously",
					"It has two stable states and can retain its state without an input change",
					"It stores two separate bytes in every operating condition",
				],
				c: 2,
			},
			{
				q: "What is a key characteristic of the two outputs of a basic flip-flop described in the lecture?",
				a: [
					"They always have the same logical value",
					"They alternate independently of each other",
					"They are both permanently set to zero",
					"They are complements of each other",
				],
				c: 3,
			},
			{
				q: "What distinguishes asynchronous operation in an S–R latch from clocked operation?",
				a: [
					"The latch responds to input changes after a short delay without waiting for a clock pulse",
					"The latch can change state only when a clock pulse occurs",
					"The latch ignores changes to its input signals",
					"The latch must receive a clock pulse before storing any state",
				],
				c: 0,
			},
			{
				q: "Why does a D flip-flop avoid the problematic S=1, R=1 condition of an S–R flip-flop?",
				a: [
					"It removes the clock signal from the circuit",
					"It uses a single data input and an inverter to provide opposite internal signals",
					"It replaces both inputs with a permanent zero",
					"It activates both S and R inputs whenever data is stored",
				],
				c: 1,
			},
			{
				q: "Why is a D flip-flop sometimes called a delay flip-flop?",
				a: [
					"It permanently delays every processor instruction",
					"It requires two clock pulses to produce any output",
					"It produces the applied input value after a single clock pulse",
					"It delays all computer operations until memory is full",
				],
				c: 2,
			},
			{
				q: "What is the primary purpose of a parallel register in a CPU?",
				a: [
					"To select one output from multiple memory addresses",
					"To shift one input bit through several positions",
					"To increment a stored value automatically",
					"To store multiple bits of data, with the bits loaded in parallel",
				],
				c: 3,
			},
			{
				q: "How does a shift register transfer data?",
				a: [
					"It shifts data between positions with each clock pulse and can transfer information serially",
					"It activates every stored bit as a separate memory address",
					"It permanently stores information without using flip-flops",
					"It sends all input bits to every output simultaneously",
				],
				c: 0,
			},
			{
				q: "Which is a use of shift registers described in the lecture?",
				a: [
					"Replacing all Boolean operations in a processor",
					"Interfacing with serial I/O devices and performing logical shifts or rotations",
					"Selecting one RAM chip using address decoding",
					"Converting every sequential circuit into a combinational circuit",
				],
				c: 1,
			},
			{
				q: "What happens when a counter reaches its maximum value and is incremented again?",
				a: [
					"It permanently stops counting",
					"It deletes all the values stored in the CPU",
					"It returns to zero after wrapping around its capacity",
					"It changes into a multiplexer",
				],
				c: 2,
			},
			{
				q: "What is the main difference between asynchronous and synchronous counters?",
				a: [
					"Asynchronous counters change all flip-flops simultaneously, while synchronous counters change one at a time",
					"Synchronous counters do not use flip-flops",
					"Asynchronous counters are always faster than synchronous counters",
					"Asynchronous counters ripple changes between flip-flops, while synchronous counters change all flip-flops at the same time",
				],
				c: 3,
			},
			{
				q: "Why are synchronous counters used in CPUs instead of ripple counters?",
				a: [
					"They reduce the delays associated with flip-flops changing one after another",
					"They do not require a clock signal or any stored state",
					"They can represent only one value at a time",
					"They eliminate the need for all registers in the CPU",
				],
				c: 0,
			},
			{
				q: "Which components are identified as programmable logic devices in the lecture?",
				a: [
					"Multiplexers and program counters",
					"Programmable logic arrays and field-programmable gate arrays",
					"S–R latches and D flip-flops only",
					"RAM chips and character encoding systems",
				],
				c: 1,
			},

			{
				q: "What is computer architecture primarily concerned with?",
				a: [
					"The attributes of a computer that are visible to the programmer",
					"The physical appearance of a computer's external case",
					"The manufacturing process used to produce computer chips",
					"The internal wiring of every peripheral device",
				],
				c: 0,
			},
			{
				q: "Which of the following is an example of a computer architecture attribute?",
				a: [
					"The type of cooling fan installed in the computer",
					"The instruction set supported by the processor",
					"The physical layout of the motherboard",
					"The specific technology used to implement a control signal",
				],
				c: 1,
			},
			{
				q: "What does computer organization describe?",
				a: [
					"The instructions that programmers write in source code",
					"The number of bits used to represent a particular data value",
					"How the computer's features are implemented internally",
					"The external appearance of the computer system",
				],
				c: 2,
			},
			{
				q: "Which of the following is an example of computer organization?",
				a: [
					"Whether the instruction set includes multiplication",
					"The addressing techniques visible to programmers",
					"The number of bits used for data representation",
					"Whether multiplication uses dedicated hardware or repeated addition",
				],
				c: 3,
			},
			{
				q: "What is the main difference between computer architecture and computer organization?",
				a: [
					"Architecture describes programmer-visible features, while organization describes their implementation",
					"Architecture describes only software, while organization describes only external devices",
					"Architecture describes memory capacity, while organization describes programming languages",
					"Architecture describes peripherals, while organization describes user instructions",
				],
				c: 0,
			},
			{
				q: "What does the term structure mean in computer systems?",
				a: [
					"The sequence in which a program executes its instructions",
					"The way the components of a computer relate to one another",
					"The operations performed by a single computer component",
					"The method used to represent data as binary digits",
				],
				c: 1,
			},
			{
				q: "What does function describe in the context of computer structure?",
				a: [
					"How computer components are physically manufactured",
					"How many peripherals can connect to a computer",
					"The operation of individual components as part of the structure",
					"The physical dimensions of the processor and memory",
				],
				c: 2,
			},
			{
				q: "Which four functions encompass the basic operations of a computer?",
				a: [
					"Compilation, debugging, installation, and execution",
					"Input, output, networking, and programming",
					"Reading, writing, printing, and displaying",
					"Data processing, data storage, data movement, and control",
				],
				c: 3,
			},
			{
				q: "What is data processing in a computer system?",
				a: [
					"Performing operations on data to transform or manipulate it",
					"Moving data between two external devices without changing it",
					"Permanently storing information on an external storage device",
					"Controlling which peripheral is physically connected to the computer",
				],
				c: 0,
			},
			{
				q: "What is the primary purpose of data storage in a computer?",
				a: [
					"To control the execution order of instructions",
					"To retain data so that it can be accessed or used later",
					"To transfer information between communication lines only",
					"To perform arithmetic operations on every input value",
				],
				c: 1,
			},
			{
				q: "What does data movement involve in a computer system?",
				a: [
					"Changing the computer's instruction set during execution",
					"Performing calculations on values stored in registers",
					"Transferring data between devices, communication lines, or storage",
					"Converting all information into a programming language",
				],
				c: 2,
			},
			{
				q: "Why is control considered an essential computer function?",
				a: [
					"It provides permanent storage for all user files",
					"It replaces the need for data processing and storage",
					"It allows peripherals to operate without communication",
					"It coordinates the computer's other functions according to instructions",
				],
				c: 3,
			},
			{
				q: "What is a peripheral in the context of the lecture?",
				a: [
					"A device directly connected to the computer for input or output",
					"A register located inside the central processing unit",
					"A software instruction that controls the processor",
					"A logic gate used to implement Boolean expressions",
				],
				c: 0,
			},
			{
				q: "What does input-output (I/O) refer to?",
				a: [
					"The execution of arithmetic instructions inside the ALU",
					"The transfer of data between the computer and its external environment",
					"The storage of control instructions inside CPU registers",
					"The relationship between computer architecture and organization",
				],
				c: 1,
			},
			{
				q: "What is the role of the control unit within a computer?",
				a: [
					"It permanently stores all programs and user documents",
					"It performs every arithmetic calculation independently",
					"It manages computer resources and coordinates functional components",
					"It connects external peripherals directly to main memory without control",
				],
				c: 2,
			},
			{
				q: "How can a computer function as a data movement device?",
				a: [
					"By converting all incoming data into executable instructions",
					"By storing every transferred value permanently in main memory",
					"By performing calculations on data before every transfer",
					"By transferring data from one peripheral or communication line to another",
				],
				c: 3,
			},
			{
				q: "In the lecture's description of storage operations, what does reading data mean?",
				a: [
					"Transferring data from the external environment into computer storage",
					"Transferring data from computer storage to the external environment",
					"Processing data inside the arithmetic and logic unit",
					"Moving data between two registers within the CPU",
				],
				c: 0,
			},
			{
				q: "In the lecture's description of storage operations, what does writing data mean?",
				a: [
					"Moving information from a peripheral directly to another peripheral",
					"Transferring data from computer storage to the external environment",
					"Executing instructions that control the processor's operations",
					"Moving control signals between the ALU and the control unit",
				],
				c: 1,
			},
			{
				q: "What does processing data from storage involve?",
				a: [
					"Transferring data between peripherals without processing it",
					"Moving instructions directly from the control unit to a printer",
					"Performing operations on data that is held in computer storage",
					"Connecting multiple processors through a system bus",
				],
				c: 2,
			},
			{
				q: "What does processing data from storage to I/O involve?",
				a: [
					"Storing all external data without modifying or processing it",
					"Moving data between CPU registers without external interaction",
					"Sending control signals to memory without handling data",
					"Processing data as it travels between storage and the external environment",
				],
				c: 3,
			},
			{
				q: "Which component is primarily responsible for controlling computer operations and performing data processing functions?",
				a: [
					"The central processing unit",
					"The system bus",
					"The peripheral device",
					"The external communication line",
				],
				c: 0,
			},
			{
				q: "What is the primary purpose of main memory in the top-level computer structure?",
				a: [
					"To coordinate the timing of every instruction",
					"To store data",
					"To perform all input-output operations independently",
					"To connect the ALU directly to external peripherals",
				],
				c: 1,
			},
			{
				q: "What is the main role of the I/O component in the top-level computer structure?",
				a: [
					"To store all processor instructions permanently",
					"To execute arithmetic and logical operations",
					"To move data between the computer and its external environment",
					"To coordinate communication between internal CPU registers only",
				],
				c: 2,
			},
			{
				q: "What is the purpose of system interconnection in a computer?",
				a: [
					"To perform calculations on values stored in main memory",
					"To permanently store the operating system and applications",
					"To control the execution of every instruction independently",
					"To provide communication between the CPU, main memory, and I/O",
				],
				c: 3,
			},
			{
				q: "What is a system bus?",
				a: [
					"A set of conducting wires that connects computer components for communication",
					"A collection of CPU registers used to store temporary values",
					"A program that controls how peripherals receive instructions",
					"A memory device that stores the computer's address space",
				],
				c: 0,
			},
			{
				q: "Which set contains the major components of the computer's top-level structure?",
				a: [
					"Compiler, operating system, application, and source code",
					"CPU, main memory, I/O, and system interconnection",
					"Registers, counters, decoders, and multiplexers only",
					"Keyboard, monitor, printer, and external storage only",
				],
				c: 1,
			},
			{
				q: "What are the major structural components of the CPU identified in the lecture?",
				a: [
					"Main memory, system bus, and external communication lines",
					"Input devices, output devices, and peripheral controllers",
					"Control unit, arithmetic and logic unit, registers, and CPU interconnection",
					"Operating system, compiler, program files, and application software",
				],
				c: 2,
			},
			{
				q: "What is the primary responsibility of the arithmetic and logic unit (ALU)?",
				a: [
					"To coordinate the physical connections between external peripherals",
					"To store all user data permanently",
					"To control every input-output device independently",
					"To perform the computer's data processing functions",
				],
				c: 3,
			},
			{
				q: "What is the primary purpose of registers within the CPU?",
				a: [
					"To provide storage internal to the processor",
					"To connect the computer to external communication lines",
					"To replace main memory as the permanent storage location",
					"To control the physical operation of all peripheral devices",
				],
				c: 0,
			},
			{
				q: "What is the purpose of CPU interconnection?",
				a: [
					"To store program instructions independently of the processor",
					"To enable communication among the control unit, ALU, and registers",
					"To transfer data only between external peripherals",
					"To execute every instruction without involving other components",
				],
				c: 1,
			},
			{
				q: "Which component of the CPU is responsible for controlling the operation of the CPU and the computer?",
				a: [
					"The arithmetic and logic unit",
					"The system bus",
					"The control unit",
					"The main memory",
				],
				c: 2,
			},
			{
				q: "Which CPU component is responsible for performing arithmetic and logical data processing?",
				a: [
					"The control unit",
					"The internal CPU interconnection",
					"The register collection",
					"The arithmetic and logic unit",
				],
				c: 3,
			},
			{
				q: "What is the role of the CPU's internal interconnection?",
				a: [
					"To provide a communication mechanism among internal CPU components",
					"To connect only the computer's external keyboard and monitor",
					"To store data when the main memory is full",
					"To execute instructions without using registers or the ALU",
				],
				c: 0,
			},
			{
				q: "Which statement best describes the relationship between the control unit and the ALU?",
				a: [
					"The ALU controls all computer resources, while the control unit permanently stores data",
					"The control unit coordinates operations, while the ALU performs data processing",
					"The control unit and ALU both function only as external storage devices",
					"The ALU connects external communication lines, while the control unit stores user files",
				],
				c: 1,
			},
			{
				q: "What is the purpose of control signals within computer organization?",
				a: [
					"To increase the number of instructions visible to programmers",
					"To provide permanent storage for all data processed by the CPU",
					"To coordinate and direct the operation of computer components",
					"To replace communication between the CPU and main memory",
				],
				c: 2,
			},
			{
				q: "How does the lecture distinguish structure from function?",
				a: [
					"Structure describes programming languages, while function describes computer manufacturers",
					"Structure describes data representation, while function describes storage capacity",
					"Structure describes the control unit only, while function describes external peripherals only",
					"Structure describes relationships among components, while function describes their operations",
				],
				c: 3,
			},
			{
				q: "Which example best illustrates computer architecture rather than computer organization?",
				a: [
					"Whether the processor supports a multiply instruction",
					"Whether multiplication is implemented with dedicated hardware",
					"The internal design of the processor's control signals",
					"The particular memory technology used to implement a feature",
				],
				c: 0,
			},
			{
				q: "Which example best illustrates computer organization rather than computer architecture?",
				a: [
					"The instruction set supported by the processor",
					"The internal implementation of multiplication using hardware or repeated addition",
					"The number of bits used for data representation",
					"The addressing techniques visible to a programmer",
				],
				c: 1,
			},
			{
				q: "Which statement best summarizes how the major computer components work together?",
				a: [
					"Main memory controls all components while the CPU serves only as storage",
					"The system bus processes data while the ALU manages external peripherals",
					"The CPU processes and controls operations, memory stores data, I/O moves data, and interconnections enable communication",
					"The I/O component executes instructions while registers permanently store every program",
				],
				c: 2,
			},

			{
				q: "What was the primary purpose of the abacus, developed around 3000 B.C. in Babylonia?",
				a: [
					"To provide an early aid for performing calculations",
					"To store computer programs on punched cards",
					"To control electronic vacuum-tube circuits",
					"To transmit data between distant computers",
				],
				c: 0,
			},
			{
				q: "What was the significance of the Antikythera mechanism in computing history?",
				a: [
					"It was the first commercial microprocessor",
					"It was an ancient analog astronomical calculator",
					"It was the first general-purpose electronic computer",
					"It introduced the first graphical user interface",
				],
				c: 1,
			},
			{
				q: "What was the main contribution of the Jacquard loom in 1801?",
				a: [
					"It introduced the first integrated circuit",
					"It replaced vacuum tubes with transistors",
					"It used punched cards to control operations, anticipating programmable input",
					"It introduced the first stored-program electronic computer",
				],
				c: 2,
			},
			{
				q: "What was the significance of Charles Babbage's Analytical Engine concept from 1837?",
				a: [
					"It was the first commercially successful DRAM chip",
					"It was the first personal computer with a graphical interface",
					"It was the first electronic computer designed for codebreaking",
					"It introduced the concept of a fully programmable computer",
				],
				c: 3,
			},
			{
				q: "Why is Ada Lovelace recognized in the history of computing?",
				a: [
					"She wrote an early algorithm and is recognized as the world's first programmer",
					"She invented the first commercial microprocessor",
					"She developed the first integrated circuit",
					"She founded Intel and developed its first processor",
				],
				c: 0,
			},
			{
				q: "What was the purpose of Hollerith's tabulating machine in 1890?",
				a: [
					"To accelerate three-dimensional graphics rendering",
					"To process punched-card data for the U.S. Census",
					"To execute artificial intelligence models using GPUs",
					"To provide a standardized architecture for personal computers",
				],
				c: 1,
			},
			{
				q: "Which statement correctly describes ENIAC according to the lecture?",
				a: [
					"It was the first practical stored-program computer",
					"It was the first commercial 4-bit microprocessor",
					"It was a general-purpose electronic computer introduced in 1945",
					"It was the first smartphone operating system",
				],
				c: 2,
			},
			{
				q: "What major technological change followed the introduction of transistors?",
				a: [
					"Computers became dependent on mechanical relays",
					"Computers could no longer use integrated circuits",
					"Computers transitioned immediately to quantum processing",
					"Transistors replaced vacuum tubes, making computers smaller, faster, and more reliable",
				],
				c: 3,
			},
			{
				q: "What did Moore's Law describe when it was introduced in 1965?",
				a: [
					"The historical trend of exponential growth in transistor counts",
					"The relationship between CPU clock speed and execution time only",
					"The maximum number of instructions stored in main memory",
					"The rate at which computer networks increase their bandwidth",
				],
				c: 0,
			},
			{
				q: "What was the significance of the Intel 4004, introduced in 1971?",
				a: [
					"It was the first 32-bit x86 processor",
					"It was the first commercial microprocessor",
					"It was the first GPU designed for AI workloads",
					"It was the first general-purpose electronic computer",
				],
				c: 1,
			},
			{
				q: "What was the importance of the Intel 8086 introduced in 1978?",
				a: [
					"It established the first graphical user interface",
					"It replaced all CPU registers with main memory",
					"It became the foundation of the x86 architecture",
					"It introduced the first commercially successful DRAM chip",
				],
				c: 2,
			},
			{
				q: "What was the main contribution of the IBM PC introduced in 1981?",
				a: [
					"It introduced the first electronic vacuum-tube computer",
					"It made cloud computing available to consumers",
					"It established the first programmable mechanical calculator",
					"It helped standardize personal computer architecture",
				],
				c: 3,
			},
			{
				q: "What was the main significance of the von Neumann or IAS computer design?",
				a: [
					"It introduced the stored-program concept, with memory holding both programs and data",
					"It separated all program instructions from data into unrelated systems",
					"It replaced the ALU with a dedicated graphics processing unit",
					"It relied exclusively on punched cards for program execution",
				],
				c: 0,
			},
			{
				q: "According to the lecture, which components formed the core of the IAS computer design?",
				a: [
					"A GPU, an NPU, an SSD, and a network controller",
					"Main memory, an ALU, a control unit, and input-output equipment",
					"A touchscreen, a graphical interface, and wireless communication",
					"A collection of mechanical calculators connected by punched cards",
				],
				c: 1,
			},
			{
				q: "In the IAS computer, what information did an instruction contain?",
				a: [
					"A 12-bit opcode specifying the operation and a 8-bit memory address",
					"A 40-bit opcode specifying the operation and no address information",
					"An 8-bit opcode specifying the operation and a 12-bit memory address",
					"A 20-bit address specifying the operation and 20-bit clock signal",
				],
				c: 2,
			},
			{
				q: "What was the primary purpose of the Memory Address Register (MAR) in the IAS computer?",
				a: [
					"To hold the result of the latest ALU operation",
					"To temporarily store the right-hand instruction in a memory word",
					"To keep track of the next instruction pair to execute",
					"To specify the memory address associated with a word being read or written",
				],
				c: 3,
			},
			{
				q: "What was the purpose of the Memory Buffer Register (MBR) in the IAS computer?",
				a: [
					"To hold a word being transferred to or from memory or the I/O unit",
					"To permanently store the processor's instruction set",
					"To predict which branch a program would execute next",
					"To control the clock frequency of the entire computer",
				],
				c: 0,
			},
			{
				q: "What information did the Program Counter (PC) hold in the IAS computer?",
				a: [
					"The result of the most recent multiplication",
					"The address of the next instruction pair to be fetched from memory",
					"The memory address of the last peripheral accessed",
					"The opcode currently being decoded by the ALU",
				],
				c: 1,
			},
			{
				q: "Which category of IAS instructions allowed a program to change its normal sequential execution and repeat operations?",
				a: [
					"Data transfer instructions",
					"Address modification instructions",
					"Unconditional branch instructions",
					"Memory buffer instructions",
				],
				c: 2,
			},
			{
				q: "What is instruction-level pipelining designed to accomplish?",
				a: [
					"It forces one instruction to finish completely before another begins",
					"It eliminates the need for instruction decoding",
					"It increases memory capacity by combining multiple storage devices",
					"It allows different stages of multiple instructions to be processed simultaneously",
				],
				c: 3,
			},
			{
				q: "How does out-of-order execution improve CPU performance?",
				a: [
					"It executes available instructions when their required data is ready rather than always following the original program order",
					"It makes every instruction wait until the slowest instruction in the program has finished",
					"It permanently rewrites the program so its stored instructions appear in a different order",
					"It slows instruction processing by turning off execution units that could otherwise be used",
				],
				c: 0,
			},
			{
				q: "What is the purpose of branch prediction in a modern CPU?",
				a: [
					"To determine how much storage space a program requires",
					"To predict the likely path of a decision so the CPU can prepare instructions in advance",
					"To ensure every instruction is executed in the same order",
					"To determine which physical CPU core is the largest",
				],
				c: 1,
			},
			{
				q: "What is speculative execution?",
				a: [
					"Executing only instructions that have already been permanently confirmed",
					"Storing predicted instructions directly in long-term storage",
					"Temporarily executing instructions based on predicted outcomes before knowing whether they are needed",
					"Increasing CPU clock speed by removing the processor's cache",
				],
				c: 2,
			},
			{
				q: "What does a CPU core represent?",
				a: [
					"A memory chip that stores instructions permanently",
					"A specialized peripheral that transfers files to the CPU",
					"A system bus connecting the processor to external devices",
					"An individual processing unit within a CPU that can execute instructions",
				],
				c: 3,
			},
			{
				q: "Why do multiple CPU cores potentially improve a computer's ability to handle several tasks?",
				a: [
					"They allow workloads or threads to be processed in parallel across different processing units",
					"They guarantee every individual program will execute faster regardless of its design",
					"They eliminate the need for main memory and cache",
					"They increase performance solely by raising the clock frequency of one core",
				],
				c: 0,
			},
			{
				q: "What is the CPU-memory performance gap, also called the memory wall?",
				a: [
					"The difference between the number of CPU cores and the number of installed GPUs",
					"The situation in which CPU performance improves faster than main-memory latency",
					"The difference between the capacity of an SSD and an external hard drive",
					"The situation in which memory bandwidth always increases faster than processor performance",
				],
				c: 1,
			},
			{
				q: "What is the primary purpose of CPU cache memory?",
				a: [
					"To permanently store all user files and applications",
					"To replace the CPU's registers during instruction execution",
					"To keep frequently needed data close to the CPU and reduce slower main-memory accesses",
					"To increase the physical size of the processor without changing its performance",
				],
				c: 2,
			},
			{
				q: "Which statement correctly describes the typical CPU cache hierarchy?",
				a: [
					"L3 is always the smallest and fastest level, while L1 is the largest",
					"Main memory is smaller and faster than every cache level",
					"L1, L2, and L3 all have identical capacity and access speed",
					"L1 is the smallest and fastest, while L2 and L3 are generally larger and slower",
				],
				c: 3,
			},
			{
				q: "What is temporal locality in memory access?",
				a: [
					"The tendency for recently accessed data or instructions to be accessed again soon",
					"The tendency for the CPU to access only memory addresses located far apart",
					"The ability to transfer data between several memory devices simultaneously",
					"The process of storing data permanently after every clock cycle",
				],
				c: 0,
			},
			{
				q: "What is spatial locality in memory access?",
				a: [
					"The tendency for previously accessed data to be deleted immediately",
					"The tendency for memory accesses to occur near recently accessed locations",
					"The process of executing instructions from different CPU cores at once",
					"The ability to store the same data in several different file formats",
				],
				c: 1,
			},
			{
				q: "What is the main difference between a CPU and a GPU?",
				a: [
					"A CPU is designed exclusively for graphics, while a GPU manages operating systems",
					"A CPU has no processing cores, while a GPU contains only one core",
					"A CPU handles varied general-purpose tasks, while a GPU excels at highly parallel workloads",
					"A CPU is used only for mobile devices, while a GPU is used only for servers",
				],
				c: 2,
			},
			{
				q: "What is the purpose of prefetching in modern memory systems?",
				a: [
					"To delete old data from cache before it can be reused",
					"To reduce the number of CPU cores needed for parallel processing",
					"To move every stored file permanently into a processor register",
					"To predict which data will be needed next and load it before it is requested",
				],
				c: 3,
			},
			{
				q: "Why has simply increasing CPU clock speed become less effective as a performance strategy?",
				a: [
					"Power consumption, heat dissipation, leakage power, interconnect delays, and memory latency impose limitations",
					"Higher clock speeds automatically reduce the number of available instructions",
					"Clock speed prevents CPUs from using caches or multiple processing cores",
					"Increasing clock speed eliminates the need for synchronization between processor components",
				],
				c: 0,
			},
			{
				q: "What does CPI measure in CPU performance analysis?",
				a: [
					"The number of instructions completed per second",
					"The average number of clock cycles required to execute one instruction",
					"The number of processor cores available to an application",
					"The amount of memory transferred during one clock cycle",
				],
				c: 1,
			},
			{
				q: "What does IPC measure?",
				a: [
					"The number of cache levels available to a processor",
					"The average number of clock cycles required for each instruction",
					"The number of instructions completed per clock cycle",
					"The number of bytes stored in the CPU's registers",
				],
				c: 2,
			},
			{
				q: "Which formula does the lecture provide for calculating CPU execution time?",
				a: [
					"CPU Time = Clock Rate × Instruction Count × CPI",
					"CPU Time = CPI ÷ (Instruction Count × Clock Rate)",
					"CPU Time = Instruction Count ÷ CPI",
					"CPU Time = (Instruction Count × CPI) ÷ Clock Rate",
				],
				c: 3,
			},
			{
				q: "What is the primary purpose of computer benchmarks?",
				a: [
					"To test and compare computer performance using representative workloads",
					"To determine whether a computer can run without an operating system",
					"To replace the need for measuring execution time and throughput",
					"To guarantee that every computer performs equally across all applications",
				],
				c: 0,
			},
			{
				q: "What does SPECspeed measure in the benchmark approach described in the lecture?",
				a: [
					"The total number of tasks completed by many processors over an extended period",
					"How quickly a system completes a single task",
					"The amount of power consumed by an idle processor",
					"The total number of instructions stored in the computer's main memory",
				],
				c: 1,
			},
			{
				q: "What does SPECrate measure in the benchmark approach described in the lecture?",
				a: [
					"How quickly a single task responds without considering other workloads",
					"The number of transistors integrated into a processor",
					"How much work a system can complete over time, reflecting throughput",
					"The time required for a computer to start its operating system",
				],
				c: 2,
			},
			{
				q: "What is the central idea of Amdahl's Law?",
				a: [
					"Adding processors always increases performance in direct proportion to their number",
					"Parallel processing eliminates every serial portion of a program",
					"Programs cannot benefit from running on multiple processors",
					"The speedup from parallel processing is limited by the portion of a program that cannot be parallelized",
				],
				c: 3,
			},
			{
				q: "Why can adding more processors produce diminishing returns when improving a program's performance?",
				a: [
					"Some portions of the program must still execute sequentially and limit overall speedup",
					"Each additional processor automatically increases the program's instruction count",
					"Parallel execution forces every task to use slower storage devices",
					"Additional processors prevent programs from accessing shared memory",
				],
				c: 0,
			},

			{
				q: "What are the four basic functions performed by a computer?",
				a: [
					"Processing, storage, input, and output",
					"Decoding, compiling, networking, and printing",
					"Loading, branching, scheduling, and caching",
					"Addressing, timing, buffering, and transmitting",
				],
				c: 0,
			},
			{
				q: "Why can general-purpose hardware perform different tasks without being physically rewired?",
				a: [
					"It automatically replaces its physical components",
					"It uses new control signals to direct its operations",
					"It stores every possible result in main memory",
					"It converts all programs into electrical circuits",
				],
				c: 1,
			},
			{
				q: "What is a computer program, according to the lecture?",
				a: [
					"A collection of physical components connected together",
					"A storage area reserved exclusively for instructions",
					"A sequence of steps involving arithmetic or logical operations",
					"A hardware device responsible for controlling peripherals",
				],
				c: 2,
			},
			{
				q: "What is the primary function of the control unit?",
				a: [
					"Perform arithmetic calculations on operands",
					"Store program instructions permanently",
					"Transfer every result directly to external devices",
					"Issue control signals based on an operation's code",
				],
				c: 3,
			},
			{
				q: "Which two components together constitute the Central Processing Unit (CPU)?",
				a: [
					"Control Unit and Arithmetic Logic Unit",
					"Main Memory and Input/Output Module",
					"Program Counter and Instruction Register",
					"Address Bus and Data Bus",
				],
				c: 0,
			},
			{
				q: "What is the main purpose of main memory during program execution?",
				a: [
					"To coordinate every interrupt from external devices",
					"To temporarily store instructions, data, and results",
					"To perform all arithmetic operations independently",
					"To transmit control signals between peripheral devices",
				],
				c: 1,
			},
			{
				q: "What does the Program Counter (PC) normally contain?",
				a: [
					"The result of the most recently executed operation",
					"The operation code of the current instruction",
					"The address of the next instruction to fetch",
					"The address of the most recently written data",
				],
				c: 2,
			},
			{
				q: "What happens to an instruction during the fetch cycle?",
				a: [
					"It is immediately sent to an output peripheral",
					"It is permanently saved to secondary storage",
					"It is converted into a high-level programming statement",
					"It is retrieved from memory and loaded into the IR",
				],
				c: 3,
			},
			{
				q: "What is the usual purpose of incrementing the Program Counter after fetching an instruction?",
				a: [
					"To identify the next instruction in sequence",
					"To preserve the result of the current calculation",
					"To determine which peripheral receives output",
					"To store the current instruction in main memory",
				],
				c: 0,
			},
			{
				q: "What is the purpose of the Instruction Register (IR)?",
				a: [
					"To hold the address of the next instruction",
					"To hold the instruction currently being processed",
					"To store all results produced by the ALU",
					"To identify the peripheral requesting an interrupt",
				],
				c: 1,
			},
			{
				q: "What does instruction decoding determine?",
				a: [
					"Whether main memory requires additional capacity",
					"Which bus should permanently control the processor",
					"Which operation and operands the instruction requires",
					"Whether the computer should shut down after execution",
				],
				c: 2,
			},
			{
				q: "Which activity is an example of the processor-memory category of the execute cycle?",
				a: [
					"A keyboard sends a notification to the operating system",
					"A timer interrupts a program at regular intervals",
					"A network adapter transmits a packet externally",
					"The CPU transfers data to or from main memory",
				],
				c: 3,
			},
			{
				q: "What does the data operation state of the instruction cycle involve?",
				a: [
					"Performing the arithmetic or logical operation specified",
					"Determining the physical location of an output device",
					"Sending an interrupt request to every connected module",
					"Synchronizing all peripheral devices with a shared clock",
				],
				c: 0,
			},
			{
				q: "What is the purpose of instruction address calculation?",
				a: [
					"To determine the amount of data a bus can transfer",
					"To determine the address of the next instruction",
					"To identify which device has the highest interrupt priority",
					"To calculate the final result of an arithmetic operation",
				],
				c: 1,
			},
			{
				q: "What is an interrupt in computer architecture?",
				a: [
					"A permanent change to the processor's physical hardware",
					"A method for increasing the width of the address bus",
					"A mechanism that interrupts normal processing to handle an event",
					"A technique for storing all instructions outside main memory",
				],
				c: 2,
			},
			{
				q: "Which of the following is an example of an interrupt generated by a timer?",
				a: [
					"A memory location is selected for a read operation",
					"A processor adds two values held in registers",
					"A program stores a calculation result in memory",
					"A timer event prompts the operating system to schedule work",
				],
				c: 3,
			},
			{
				q: "Why are interrupts useful when handling I/O devices?",
				a: [
					"Devices can notify the CPU when they need attention",
					"The CPU no longer needs to execute program instructions",
					"All data transfers automatically bypass main memory",
					"Every peripheral can execute the CPU's instruction cycle",
				],
				c: 0,
			},
			{
				q: "What is the typical sequence of interrupt handling?",
				a: [
					"Decode instruction, clear memory, restart the processor, and halt",
					"Save CPU context, run the handler, restore context, and resume",
					"Disable all devices, erase registers, and restart the operating system",
					"Complete every program, reset the PC, and reload all instructions",
				],
				c: 1,
			},
			{
				q: "What does the processor typically do when an interrupt is pending?",
				a: [
					"Permanently discards the program that was running",
					"Allows every interrupt handler to execute simultaneously",
					"Suspends the current program and transfers control to a handler",
					"Continues indefinitely without checking for interrupt requests",
				],
				c: 2,
			},
			{
				q: "What is meant by saving CPU context during interrupt handling?",
				a: [
					"Copying every file from secondary storage into RAM",
					"Recording the physical dimensions of the processor",
					"Saving all peripheral firmware to the instruction register",
					"Preserving processor state so the interrupted program can resume",
				],
				c: 3,
			},
			{
				q: "How can interrupts improve performance during a short I/O wait?",
				a: [
					"The CPU can execute other instructions while the device works",
					"The CPU must continuously check whether the device is ready",
					"The I/O device executes all instructions from the user program",
					"The operating system prevents the processor from doing other work",
				],
				c: 0,
			},
			{
				q: "What happens when interrupts are disabled while one interrupt is being processed?",
				a: [
					"Every new interrupt immediately replaces the current handler",
					"Further interrupts are ignored temporarily and checked afterward",
					"All pending interrupts are permanently erased from the system",
					"The processor automatically executes every pending handler at once",
				],
				c: 1,
			},
			{
				q: "What distinguishes nested interrupts from sequential interrupts?",
				a: [
					"Sequential interrupts always have higher priority than nested ones",
					"Nested interrupts require all devices to share the same clock",
					"A higher-priority interrupt can interrupt a lower-priority handler",
					"Sequential interrupts allow multiple handlers to execute simultaneously",
				],
				c: 2,
			},
			{
				q: "In the lecture's interrupt example, what happens when a higher-priority communications interrupt occurs during a printer handler?",
				a: [
					"The printer interrupt is permanently deleted from the system",
					"The CPU ignores the communications interrupt until shutdown",
					"Both interrupt handlers execute without saving their processor states",
					"The communications handler runs, and the printer handler can later resume",
				],
				c: 3,
			},
			{
				q: "Which three types of information must computer components exchange?",
				a: [
					"Data, addresses, and control information",
					"Instructions, passwords, and application settings",
					"Clock speeds, source code, and file permissions",
					"Memory capacity, screen resolution, and power consumption",
				],
				c: 0,
			},
			{
				q: "What information does a memory connection receive from the processor?",
				a: [
					"Only completed output intended for external peripherals",
					"Data, memory addresses, and control signals such as read or write",
					"Only interrupt requests generated by the internal processor timer",
					"Only clock signals and information about connected network devices",
				],
				c: 1,
			},
			{
				q: "How does an input connection differ from an output connection?",
				a: [
					"Input sends data to peripherals, while output receives peripheral data",
					"Input and output both send data exclusively into main memory",
					"Input receives peripheral data for the computer, while output sends computer data outward",
					"Input controls the processor clock, while output calculates instruction addresses",
				],
				c: 2,
			},
			{
				q: "What is a bus in computer architecture?",
				a: [
					"A dedicated storage device for frequently used instructions",
					"A processor component that performs logical comparisons",
					"A program that schedules communication between applications",
					"A communication pathway connecting two or more devices",
				],
				c: 3,
			},
			{
				q: "What is the primary role of the data bus?",
				a: [
					"To carry data and instructions between computer components",
					"To identify the memory address involved in a transfer",
					"To carry only clock and interrupt signals",
					"To decide which interrupt handler has the highest priority",
				],
				c: 0,
			},
			{
				q: "What determines the maximum memory address space in the lecture's bus example?",
				a: [
					"The number of instructions stored in the Instruction Register",
					"The width of the address bus",
					"The number of devices connected to the data bus",
					"The frequency of interrupts received by the processor",
				],
				c: 1,
			},
			{
				q: "Which signals are typically carried by the control bus?",
				a: [
					"Only the data values read from main memory",
					"Only the addresses used to access peripherals",
					"Read, write, interrupt, and timing signals",
					"Only the results produced by arithmetic instructions",
				],
				c: 2,
			},
			{
				q: "What is bus contention?",
				a: [
					"A situation where memory permanently loses its stored contents",
					"A delay caused exclusively by decoding machine instructions",
					"A condition in which the processor cannot increment its PC",
					"A situation where multiple devices compete to use the same bus",
				],
				c: 3,
			},
			{
				q: "What is one disadvantage of using multiplexed address and data lines?",
				a: [
					"Control becomes more complex and performance may be affected",
					"The system must use separate physical lines for every signal",
					"The bus can no longer transmit data between memory and the CPU",
					"Every connected peripheral requires its own independent processor",
				],
				c: 0,
			},
			{
				q: "Why is bus arbitration needed in a system with shared resources?",
				a: [
					"To determine the next instruction that the CPU should decode",
					"To ensure only one module controls the bus at a given time",
					"To increase the number of bits stored in the Instruction Register",
					"To convert asynchronous communication into program instructions",
				],
				c: 1,
			},
			{
				q: "How does centralized bus arbitration work?",
				a: [
					"Every connected module independently decides when to transmit",
					"The CPU permanently owns the bus regardless of other requests",
					"A single hardware controller manages access to the bus",
					"Each peripheral receives a separate bus that cannot be shared",
				],
				c: 2,
			},
			{
				q: "What is the main difference between synchronous and asynchronous communication?",
				a: [
					"Synchronous communication uses no timing, while asynchronous requires a clock",
					"Synchronous communication is only for memory, while asynchronous is only for I/O",
					"Both methods require every transfer to occur on the same clock edge",
					"Synchronous communication follows a clock, while asynchronous uses coordination or handshaking",
				],
				c: 3,
			},
			{
				q: "What is PCI Express (PCIe) primarily used for?",
				a: [
					"Providing high-speed connections to devices such as GPUs and NVMe SSDs",
					"Replacing the CPU's instruction decoder with a peripheral controller",
					"Storing all active programs without using main memory",
					"Handling every interrupt without requiring processor involvement",
				],
				c: 0,
			},
			{
				q: "What is Direct Memory Access (DMA)?",
				a: [
					"A technique requiring the CPU to copy every data word individually",
					"A method allowing devices to transfer data directly to or from memory",
					"A protocol that allows only the CPU to access the system bus",
					"A process that converts machine instructions into device addresses",
				],
				c: 1,
			},
			{
				q: "Which statement correctly describes DMA transfer modes?",
				a: [
					"Burst mode transfers only while the CPU is idle",
					"Cycle stealing mode prevents the CPU from executing between transfers",
					"Transparent mode transfers only when the CPU is idle",
					"All DMA modes require the CPU to manage each individual data word",
				],
				c: 2,
			},
			{
				q: "Which statement correctly distinguishes latency, bandwidth, and throughput?",
				a: [
					"Latency is maximum transfer rate, bandwidth is actual transfer rate, and throughput is time delay",
					"Latency is actual data transferred, bandwidth is delay, and throughput is bus width",
					"Latency is clock frequency, bandwidth is instruction count, and throughput is memory size",
					"Latency is time delay, bandwidth is maximum transfer rate, and throughput is actual transfer rate",
				],
				c: 3,
			},

			{
				q: "What are the major topics involved in modern processor architecture?",
				a: [
					"CPU organization, instruction execution, memory hierarchy, and parallel processing",
					"File management, network routing, database design, and user interfaces",
					"Web development, application testing, software deployment, and data recovery",
					"Input devices, display resolution, file compression, and system installation",
				],
				c: 0,
			},
			{
				q: "What is the typical sequence of stages in an instruction execution cycle?",
				a: [
					"Decode, execute, fetch operands, fetch, and store output",
					"Fetch, decode, fetch operands, execute, and store output",
					"Execute, store output, decode, fetch, and fetch operands",
					"Fetch operands, execute, store output, decode, and fetch",
				],
				c: 1,
			},
			{
				q: "What happens when the CPU needs data that is not available in its registers or cache?",
				a: [
					"The CPU immediately terminates the current program",
					"The CPU transfers the entire SSD into main memory",
					"The request continues through the memory hierarchy toward main memory",
					"The CPU disables the memory controller until the next instruction",
				],
				c: 2,
			},
			{
				q: "What is a cache hit?",
				a: [
					"When a program successfully compiles into executable machine code",
					"When the CPU predicts a branch instruction correctly",
					"When the operating system moves a process into kernel mode",
					"When the requested data is found in the cache hierarchy",
				],
				c: 3,
			},
			{
				q: "Which statement correctly describes the relationship between memory capacity and access speed in the presented hierarchy?",
				a: [
					"Capacity generally increases while access becomes slower farther from the CPU",
					"Capacity and access speed both increase toward secondary storage",
					"Capacity decreases while access becomes faster toward secondary storage",
					"Every level has approximately the same capacity and access speed",
				],
				c: 0,
			},
			{
				q: "What is the role of a compiler in program execution?",
				a: [
					"It directly controls the physical movement of data between cache levels",
					"It translates high-level source code into machine-level instructions",
					"It manages the CPU's branch prediction and instruction retirement stages",
					"It converts physical memory addresses into virtual addresses",
				],
				c: 1,
			},
			{
				q: "What does the Instruction Pointer (RIP) identify during instruction fetching?",
				a: [
					"The memory location containing the most recent calculation result",
					"The current privilege level used by the operating system",
					"The address of the instruction to be fetched next",
					"The location of the highest-priority interrupt handler",
				],
				c: 2,
			},
			{
				q: "What is the primary purpose of CPU user mode?",
				a: [
					"To permit applications to control all hardware directly",
					"To allow applications to change system memory-management settings",
					"To give ordinary programs unrestricted access to every process",
					"To restrict application access to sensitive hardware and system resources",
				],
				c: 3,
			},
			{
				q: "Which statement describes kernel or supervisor mode?",
				a: [
					"It provides the operating system with privileged access to hardware and system resources",
					"It restricts the operating system to the same permissions as ordinary applications",
					"It is used exclusively for executing floating-point calculations",
					"It prevents the operating system from managing virtual memory",
				],
				c: 0,
			},
			{
				q: "What are privileged instructions?",
				a: [
					"Instructions that can only be executed by graphics processing units",
					"Instructions restricted to kernel or supervisor mode",
					"Instructions used exclusively to access the L1 cache",
					"Instructions that applications execute without operating system involvement",
				],
				c: 1,
			},
			{
				q: "What is the purpose of memory protection?",
				a: [
					"To ensure that every application uses the same physical memory addresses",
					"To increase the number of instructions completed during every clock cycle",
					"To prevent programs from improperly accessing memory belonging to other programs or the OS",
					"To eliminate the need for virtual addresses in modern processors",
				],
				c: 2,
			},
			{
				q: "What does virtual memory provide to each process?",
				a: [
					"A separate physical processor that cannot be shared with other processes",
					"Permanent storage for every instruction generated by the compiler",
					"Direct access to all physical RAM without address translation",
					"Its own virtual address space that is mapped to physical memory",
				],
				c: 3,
			},
			{
				q: "What is the function of the Memory Management Unit (MMU)?",
				a: [
					"It translates virtual addresses into physical addresses using page tables",
					"It predicts the results of conditional branch instructions",
					"It manages the CPU's floating-point arithmetic operations",
					"It schedules threads between performance and efficiency cores",
				],
				c: 0,
			},
			{
				q: "What information do page tables maintain?",
				a: [
					"The order in which the CPU retires completed instructions",
					"Mappings between virtual memory pages and physical memory frames, including permissions",
					"The current contents of every CPU execution unit",
					"The sequence of instructions predicted by the branch predictor",
				],
				c: 1,
			},
			{
				q: "What is the purpose of the Translation Lookaside Buffer (TLB)?",
				a: [
					"To store program output before it is written to an SSD",
					"To perform vector arithmetic on several data values simultaneously",
					"To cache recent address translations and speed up memory access",
					"To maintain the priority order of pending hardware interrupts",
				],
				c: 2,
			},
			{
				q: "Why do modern x86-64 processors generally implement fewer than 64 address bits?",
				a: [
					"The processor cannot store addresses in 64-bit registers",
					"Virtual memory eliminates the need for physical memory addresses",
					"The operating system requires all addresses to be 32 bits wide",
					"The full theoretical 64-bit address space is enormous and unnecessary for current systems",
				],
				c: 3,
			},
			{
				q: "What is a general-purpose register?",
				a: [
					"A small, fast storage location inside the CPU used for data and intermediate values",
					"A device that connects the processor to external network equipment",
					"A section of an SSD reserved for permanently storing machine instructions",
					"A software component that translates high-level code into assembly",
				],
				c: 0,
			},
			{
				q: "Which register is commonly associated with counting loop iterations?",
				a: ["EAX", "ECX", "ESP", "EBP"],
				c: 1,
			},
			{
				q: "What is the primary purpose of the stack pointer register?",
				a: [
					"To identify the next instruction to be fetched from memory",
					"To record whether the last arithmetic result was zero",
					"To track the current position of the stack in memory",
					"To store the physical address of the graphics processing unit",
				],
				c: 2,
			},
			{
				q: "Which statement correctly describes the EFLAGS register?",
				a: [
					"It contains only the addresses of memory locations used by the CPU",
					"It stores the machine instructions currently waiting to execute",
					"It manages the physical connections between CPU cores",
					"It contains status and control flags, with each flag represented by a bit",
				],
				c: 3,
			},
			{
				q: "What does the carry flag indicate in the lecture's description of status flags?",
				a: [
					"An unsigned arithmetic operation produced a result outside its representable range",
					"A signed arithmetic operation produced a negative result",
					"The most recent comparison determined that two values were equal",
					"The processor incorrectly predicted the destination of a branch",
				],
				c: 0,
			},
			{
				q: "What does the overflow flag indicate?",
				a: [
					"The result of the last operation was exactly zero",
					"A signed arithmetic operation produced a result outside its representable range",
					"The processor received an interrupt from an external device",
					"The CPU failed to find requested data in the L1 cache",
				],
				c: 1,
			},
			{
				q: "What is the purpose of XMM registers in the presented processor architecture?",
				a: [
					"To store the current instruction address for the CPU",
					"To track the current stack frame used by a program",
					"To support 128-bit SIMD operations on multiple data elements",
					"To manage the mapping of virtual pages to physical memory",
				],
				c: 2,
			},
			{
				q: "What does SIMD stand for, and what is its main benefit?",
				a: [
					"Sequential Instruction, Multiple Devices; it improves device connectivity",
					"Single Instruction, Memory Division; it increases available RAM capacity",
					"Specialized Instruction, Managed Data; it improves program security",
					"Single Instruction, Multiple Data; it processes multiple data values simultaneously",
				],
				c: 3,
			},
			{
				q: "Which type of processor is best suited to highly parallel workloads, according to the lecture?",
				a: ["GPU", "CPU", "MMU", "TLB"],
				c: 0,
			},
			{
				q: "What is the primary role of an NPU?",
				a: [
					"Managing stack operations and general-purpose CPU registers",
					"Accelerating artificial intelligence and machine learning workloads",
					"Translating all virtual memory addresses into physical addresses",
					"Executing operating system instructions in supervisor mode",
				],
				c: 1,
			},
			{
				q: "What is simultaneous multithreading (SMT)?",
				a: [
					"A technique that increases the capacity of the CPU's L1 cache",
					"A method that assigns every program to a separate physical processor",
					"A technology that allows one physical CPU core to execute instructions from multiple threads",
					"A process that requires each instruction to finish before another begins",
				],
				c: 2,
			},
			{
				q: "What is the purpose of pipelining in a CPU?",
				a: [
					"To ensure that only one instruction can occupy the processor at a time",
					"To eliminate the need for decoding machine instructions",
					"To prevent memory access from overlapping with other processor activity",
					"To overlap instruction stages so multiple instructions can be in progress",
				],
				c: 3,
			},
			{
				q: "What is instruction-level parallelism (ILP)?",
				a: [
					"The ability to execute multiple independent instructions simultaneously",
					"The ability to store multiple programs permanently in main memory",
					"The ability to translate several virtual addresses into physical addresses",
					"The ability to run applications without compiling their source code",
				],
				c: 0,
			},
			{
				q: "How does superscalar execution improve processor performance?",
				a: [
					"It increases the physical size of the SSD without changing CPU operation",
					"It allows the processor to issue and execute multiple instructions in a clock cycle",
					"It prevents the CPU from executing instructions out of their original order",
					"It replaces all general-purpose registers with specialized graphics memory",
				],
				c: 1,
			},
			{
				q: "What is the purpose of out-of-order execution?",
				a: [
					"To execute every instruction strictly in the order it appears in the program",
					"To permanently remove instructions that depend on other instructions",
					"To let ready instructions proceed while other instructions are waiting",
					"To ensure that every branch instruction always produces the same prediction",
				],
				c: 2,
			},
			{
				q: "What is speculative execution?",
				a: [
					"Executing instructions only after all memory transfers have finished",
					"Running every possible instruction in the program to completion",
					"Disabling branch prediction to guarantee the shortest execution path",
					"Predicting a branch outcome and executing instructions ahead of confirmation",
				],
				c: 3,
			},
			{
				q: "What happens when a CPU makes an incorrect branch prediction?",
				a: [
					"It flushes incorrect instructions from the pipeline and resumes on the correct path",
					"It permanently changes the program's branch condition",
					"It deletes the current process and clears all physical memory",
					"It skips instruction decoding and immediately stores the predicted result",
				],
				c: 0,
			},
			{
				q: "What is the difference between P-cores and E-cores in a hybrid processor?",
				a: [
					"P-cores handle only background tasks, while E-cores handle demanding applications",
					"P-cores prioritize high performance, while E-cores prioritize energy efficiency",
					"P-cores perform only AI calculations, while E-cores perform only graphics operations",
					"P-cores manage virtual memory, while E-cores handle instruction decoding",
				],
				c: 1,
			},
			{
				q: "How does thread scheduling help modern hybrid processors balance performance and power consumption?",
				a: [
					"It sends all threads to E-cores regardless of their requirements",
					"It assigns every background task to a separate physical processor",
					"It directs demanding tasks toward P-cores and less intensive tasks toward E-cores",
					"It prevents multiple CPU cores from executing tasks at the same time",
				],
				c: 2,
			},
			{
				q: "What is register renaming designed to accomplish in modern CPUs?",
				a: [
					"Increase the number of physical memory addresses available to programs",
					"Allow privileged instructions to execute in user mode",
					"Replace the instruction pointer with a shared system-wide register",
					"Eliminate false data dependencies and improve instruction-level parallelism",
				],
				c: 3,
			},
			{
				q: "What is the main purpose of a GPU compared with a general-purpose CPU?",
				a: [
					"A GPU is designed for highly parallel computation, while a CPU handles general-purpose processing",
					"A GPU translates virtual addresses, while a CPU only stores program instructions",
					"A GPU manages operating system privileges, while a CPU handles memory protection",
					"A GPU replaces main memory, while a CPU provides permanent data storage",
				],
				c: 0,
			},
			{
				q: "Which sequence correctly represents abstraction levels in a modern computer, from higher to lower levels?",
				a: [
					"Transistors, digital logic, microarchitecture, ISA, compiler, application",
					"Application, high-level language, compiler, assembly, ISA, microarchitecture, digital logic, transistors",
					"Application, transistors, assembly, operating system, cache, machine instructions",
					"Digital logic, application, ISA, high-level language, microarchitecture, compiler",
				],
				c: 1,
			},
			{
				q: "How does a program typically interact with hardware when using an operating system?",
				a: [
					"The application directly rewires the CPU before each instruction executes",
					"The compiler communicates with hardware without generating machine instructions",
					"The application uses machine instructions and operating-system services, such as system calls and drivers, to access hardware",
					"The operating system converts all hardware operations into virtual memory pages before execution",
				],
				c: 2,
			},
		],

		quiz2: [
			{
				q: "Why are CPU registers generally accessed before cache or RAM?",
				a: [
					"Registers are stored in a dedicated memory region outside the processor",
					"Registers are small storage locations inside the CPU with very low access latency",
					"Registers temporarily store instructions before transferring them to secondary storage",
					"Registers provide larger storage capacity but slower access than processor cache",
				],
				c: 1,
			},
			{
				q: "A program repeatedly reads the same data in a short period. Which feature is most likely to reduce average access time?",
				a: [
					"Cache locality and repeated cache hits reduce average memory access time",
					"Instruction pipelining and branch prediction reduce repeated memory requests",
					"Increasing the clock speed reduces the latency of every memory device",
					"Increasing storage capacity allows frequently accessed data to remain on disk",
				],
				c: 0,
			},
			{
				q: "A CPU requests data and finds it in L1 cache. What is this event called?",
				a: ["Page-table hit", "Cache hit", "Cache miss", "Memory access fault"],
				c: 1,
			},
			{
				q: "If data is absent from the CPU caches, where is it commonly fetched from next?",
				a: [
					"The instruction decoder retrieves the missing data from its internal registers",
					"The operating system retrieves the data directly from secondary storage",
					"The processor requests the data from the instruction cache",
					"The memory controller retrieves the data from main memory (DRAM)",
				],
				c: 3,
			},
			{
				q: "Which statement best describes the trade-off across registers, cache, DRAM, and SSD?",
				a: [
					"Capacity generally decreases while access latency increases",
					"Capacity generally increases while access latency also increases",
					"Capacity generally increases while access latency decreases",
					"Capacity remains similar while access latency increases",
				],
				c: 1,
			},
			{
				q: "What is the main role of a memory controller?",
				a: [
					"Manage communication between the processor and secondary storage devices",
					"Manage communication between the processor and system memory",
					"Coordinate communication between the cache and instruction decoder",
					"Manage communication between the operating system and processor cores",
				],
				c: 1,
			},
			{
				q: "Which sequence best represents the usual instruction cycle?",
				a: [
					"Fetch, decode, fetch operands, execute, store result",
					"Fetch, execute, decode, store operands, retrieve result",
					"Decode, fetch operands, execute, fetch instruction, store result",
					"Fetch, decode, execute, store instruction, retrieve operands",
				],
				c: 0,
			},
			{
				q: "What does the instruction pointer (such as RIP in x86-64) primarily identify?",
				a: [
					"The address of the last instruction completed by the processor",
					"The address of the current operand stored in a general-purpose register",
					"The address of the next instruction the processor will fetch",
					"The address of the next memory location used to store results",
				],
				c: 2,
			},
			{
				q: "Why does the CPU decode an instruction after fetching it?",
				a: [
					"To determine the memory location where the instruction was originally stored",
					"To convert the instruction into a sequence of floating-point operations",
					"To determine the operation, operands, and resources required",
					"To determine the number of clock cycles required by the entire program",
				],
				c: 2,
			},
			{
				q: "Which component is most directly associated with arithmetic and logical operations such as addition and comparison?",
				a: [
					"The memory management unit performs arithmetic and logical operations",
					"The instruction decoder performs arithmetic and logical operations",
					"The floating-point unit performs all integer and logical operations",
					"The ALU performs arithmetic and logical operations",
				],
				c: 3,
			},
			{
				q: "A compiler's role in the program execution path is to:",
				a: [
					"Execute high-level source code directly through the operating system",
					"Translate high-level source code into machine-level instructions",
					"Translate machine instructions into permanent storage instructions",
					"Convert processor instructions into operating-system system calls",
				],
				c: 1,
			},
			{
				q: "Why does a CPU normally check cache before accessing DRAM?",
				a: [
					"Cache access generally has lower latency than accessing main memory",
					"Cache access generally has greater capacity than accessing main memory",
					"Cache access allows the processor to bypass address translation",
					"Cache access prevents the processor from requesting data from DRAM",
				],
				c: 0,
			},
			{
				q: "What is the main purpose of general-purpose registers?",
				a: [
					"Holding data permanently after the computer loses power",
					"Replacing the processor cache when additional storage is required",
					"Holding complete program files while they are loaded from storage",
					"Holding frequently used operands, addresses, and intermediate values",
				],
				c: 3,
			},
			{
				q: "Which is a likely benefit of using a base or index register when accessing an array?",
				a: [
					"It allows virtual addresses to be converted directly into instruction opcodes",
					"It allows array elements to be accessed without calculating memory addresses",
					"It allows memory locations to be accessed using only absolute addresses",
					"It allows addresses to be calculated using a base address and an offset",
				],
				c: 3,
			},
			{
				q: "What information do status flags commonly communicate?",
				a: [
					"Results or conditions such as zero, carry, sign, and arithmetic overflow",
					"Results or conditions such as memory location, page size, and cache status",
					"Results or conditions such as instruction length, address width, and alignment",
					"Results or conditions such as register capacity, clock speed, and memory size",
				],
				c: 0,
			},
			{
				q: "Why do modern CPUs provide user mode and kernel/supervisor mode?",
				a: [
					"To separate restricted application operations from privileged system operations",
					"To separate virtual memory addresses from physical memory addresses",
					"To separate processor instructions from memory controller operations",
					"To separate application memory from permanent storage devices",
				],
				c: 0,
			},
			{
				q: "An application attempts to execute a privileged instruction while in user mode. What should the protection mechanism do?",
				a: [
					"Allow the instruction if the application has sufficient available memory",
					"Prevent the unauthorized operation and raise an appropriate fault or exception",
					"Delay the instruction until the processor enters kernel mode automatically",
					"Convert the privileged instruction into an equivalent user-mode operation",
				],
				c: 1,
			},
			{
				q: "What is the key purpose of virtual memory?",
				a: [
					"Give each process a shared physical address space with unrestricted access",
					"Allow each process to access memory without requiring address translation",
					"Give each process a protected virtual address space mapped to physical memory",
					"Give each process a dedicated section of physical RAM that cannot be shared",
				],
				c: 2,
			},
			{
				q: "What does a page table record?",
				a: [
					"Virtual addresses and permissions for individual CPU instructions",
					"Mappings and access permissions for virtual memory pages",
					"Physical memory locations and permissions for individual CPU registers",
					"Cache addresses and replacement information for frequently used pages",
				],
				c: 1,
			},
			{
				q: "Why is a translation lookaside buffer (TLB) useful?",
				a: [
					"It stores frequently accessed physical memory data to reduce cache misses",
					"It stores recently used address translations to reduce repeated page-table walks",
					"It stores frequently executed instructions to reduce instruction decoding time",
					"It stores recently used memory pages to eliminate the need for DRAM",
				],
				c: 1,
			},
			{
				q: "What is the difference between a virtual address and a physical address?",
				a: [
					"Virtual addresses identify RAM locations; physical addresses identify program variables",
					"Virtual addresses identify storage locations; physical addresses identify CPU registers",
					"Virtual addresses identify instructions; physical addresses identify cache entries",
					"Virtual addresses are used by programs and translated; physical addresses identify RAM locations",
				],
				c: 3,
			},
			{
				q: "Why might a modern x86-64 CPU not implement all 64 bits of a theoretical virtual address?",
				a: [
					"The processor supports only the address bits required for physical memory",
					"The processor uses fewer bits because virtual addresses cannot be translated",
					"The processor limits addresses because page tables store decimal values",
					"The full theoretical address space is enormous, and fewer implemented bits are sufficient",
				],
				c: 3,
			},
			{
				q: "What is an interrupt typically used to signal?",
				a: [
					"An internal calculation that produces an unexpected arithmetic result",
					"A memory operation that produces an invalid virtual address",
					"An instruction that produces an unexpected floating-point result",
					"An external event that requires the processor's attention",
				],
				c: 3,
			},
			{
				q: "How does an exception differ from a typical external interrupt?",
				a: [
					"An exception is usually triggered by a condition during instruction execution",
					"An exception is usually triggered by an external hardware device",
					"An exception is usually generated when the operating system changes processes",
					"An exception is usually generated when the processor receives an external signal",
				],
				c: 0,
			},
			{
				q: "What does instruction-level parallelism (ILP) describe?",
				a: [
					"The ability to execute independent instructions with overlapping or parallel activity",
					"The ability to execute multiple programs using separate physical processors",
					"The ability to execute instructions using multiple memory addresses simultaneously",
					"The ability to execute independent processes using separate operating systems",
				],
				c: 0,
			},
			{
				q: "Why can a CPU execute independent instructions out of program order?",
				a: [
					"To keep execution units busy while preserving correct architectural results",
					"To allow instructions to execute without checking their data dependencies",
					"To ensure instructions always produce results in the order they are decoded",
					"To allow instructions to execute without requiring the retirement stage",
				],
				c: 0,
			},
			{
				q: "What is a data dependency between two instructions?",
				a: [
					"One instruction requires a value produced or modified by another instruction",
					"Two instructions require the same execution unit during the same clock cycle",
					"Two instructions access different memory locations within the same cache line",
					"One instruction requires the same number of clock cycles as another instruction",
				],
				c: 0,
			},
			{
				q: "What is register renaming designed to reduce?",
				a: [
					"Eliminating genuine dependencies between instructions using different registers",
					"Reducing false dependencies caused by reuse of architectural register names",
					"Reducing memory dependencies caused by instructions accessing different addresses",
					"Eliminating the need for architectural registers during instruction execution",
				],
				c: 1,
			},
			{
				q: "Why does a processor use branch prediction?",
				a: [
					"To determine the final result of an instruction before its execution begins",
					"To predict a branch's likely direction and keep the pipeline busy",
					"To determine which instructions can be removed from the execution pipeline",
					"To predict the exact number of cycles required to complete a program",
				],
				c: 1,
			},
			{
				q: "What happens when a branch prediction is wrong?",
				a: [
					"The CPU may permanently stop executing the program",
					"The CPU may discard work from the incorrect path and restart from the correct path",
					"The CPU may retain incorrect-path results and continue executing normally",
					"The CPU may disable branch prediction until the program terminates",
				],
				c: 1,
			},
			{
				q: "What is a CPU pipeline intended to achieve?",
				a: [
					"Overlap stages of multiple instructions to improve overall instruction throughput",
					"Execute every instruction completely before beginning the following instruction",
					"Divide individual instructions into smaller programs that execute independently",
					"Increase the number of clock cycles required to complete each instruction",
				],
				c: 0,
			},
			{
				q: "How does a superscalar processor improve throughput?",
				a: [
					"It can issue multiple instructions but must execute them sequentially",
					"It can decode multiple instructions but cannot execute them simultaneously",
					"It can issue or execute multiple instructions in a cycle when resources permit",
					"It can execute multiple programs but cannot issue instructions simultaneously",
				],
				c: 2,
			},
			{
				q: "What is a primary advantage of multiple CPU cores?",
				a: [
					"They can execute parallel workloads simultaneously to improve overall throughput",
					"They can eliminate communication delays between memory and the processor",
					"They can guarantee twice the performance for every single-threaded application",
					"They can execute independent operating systems without requiring memory management",
				],
				c: 0,
			},
			{
				q: "What does simultaneous multithreading (SMT) allow a core to do?",
				a: [
					"Allowing a core to maintain multiple hardware threads and share execution resources",
					"Allowing a core to execute multiple instructions without maintaining thread contexts",
					"Allowing multiple cores to share separate instruction sets and physical memory",
					"Allowing a core to dedicate all execution resources to a single hardware thread",
				],
				c: 0,
			},
			{
				q: "Why might a processor combine performance cores and efficiency cores?",
				a: [
					"To ensure every core operates at an identical clock frequency",
					"To separate application processing from operating-system memory management",
					"To balance high-performance workloads with lower-power background tasks",
					"To ensure demanding workloads always execute on efficiency cores",
				],
				c: 2,
			},
			{
				q: "Which workload is a natural fit for SIMD/vector instructions?",
				a: [
					"Performing different operations on individual instructions in a program",
					"Performing sequential operations on individual memory locations",
					"Performing multiple unrelated operations using separate processor cores",
					"Applying the same operation to many pixels or array elements",
				],
				c: 3,
			},
			{
				q: "How does a GPU differ from a CPU in its typical strength?",
				a: [
					"A GPU is optimized for parallel throughput while a CPU handles general-purpose processing",
					"A GPU specializes in sequential execution while a CPU handles parallel workloads",
					"A GPU processes memory operations while a CPU performs arithmetic operations",
					"A GPU provides general-purpose processing while a CPU specializes in graphics",
				],
				c: 0,
			},
			{
				q: "What kind of task is an NPU typically designed to accelerate?",
				a: [
					"Accelerating general-purpose instruction decoding and branch prediction",
					"Accelerating memory allocation and virtual address translation",
					"Accelerating artificial intelligence and machine-learning operations",
					"Accelerating general-purpose file processing and storage operations",
				],
				c: 2,
			},
			{
				q: "Which statement best distinguishes ISA from microarchitecture?",
				a: [
					"ISA defines the software-visible instruction interface; microarchitecture implements it",
					"ISA defines the processor's internal pipeline; microarchitecture defines its instructions",
					"ISA defines the processor's physical layout; microarchitecture defines its memory addresses",
					"ISA defines the operating system interface; microarchitecture defines its programming language",
				],
				c: 0,
			},
			{
				q: "Why can two processors implement the same ISA but have different performance?",
				a: [
					"They may use different instruction sets, register names, and compiler formats",
					"They may use different programming languages, operating systems, and file formats",
					"They may use different pipelines, caches, execution units, and prediction strategies",
					"They may use different memory capacities, storage devices, and display resolutions",
				],
				c: 2,
			},
			{
				q: "What three conceptual components describe a floating-point value?",
				a: [
					"Integer, pointer, and branch information",
					"Opcode, cache line, and page table information",
					"Byte order, file name, and clock information",
					"Sign, significand, and exponent information",
				],
				c: 3,
			},
			{
				q: "In binary scientific notation, what does the exponent control?",
				a: [
					"The number of significant digits stored in the binary fraction",
					"The position of the binary point through scaling by a power of two",
					"The sign of the value through scaling by a power of two",
					"The number of bits allocated to the significand and sign",
				],
				c: 1,
			},
			{
				q: "In IEEE 754 single precision, how many bits are in the representation?",
				a: ["64 bits", "16 bits", "32 bits", "128 bits"],
				c: 2,
			},
			{
				q: "How are the 32 bits of a standard single-precision value divided?",
				a: [
					"1 sign bit, 8 exponent bits, and 23 fraction bits",
					"1 sign bit, 11 exponent bits, and 20 fraction bits",
					"2 sign bits, 8 exponent bits, and 22 fraction bits",
					"1 sign bit, 10 exponent bits, and 21 fraction bits",
				],
				c: 0,
			},
			{
				q: "For a normalized single-precision number, what is the exponent bias?",
				a: ["64", "127", "1023", "255"],
				c: 1,
			},
			{
				q: "A single-precision value has stored exponent 130. What is its unbiased exponent?",
				a: ["130", "257", "127", "3"],
				c: 3,
			},
			{
				q: "If the IEEE 754 sign bit is 1, what does it indicate for an ordinary finite value?",
				a: [
					"The value is represented as a special NaN value",
					"The value is represented as positive zero",
					"The exponent field represents a negative power of two",
					"The ordinary finite value is represented as negative",
				],
				c: 3,
			},
			{
				q: "Why does normalized IEEE 754 binary representation usually omit the leading 1 of the significand?",
				a: [
					"It is implied for normalized binary values, providing an additional bit of precision",
					"It is stored separately in the exponent field to increase numerical range",
					"It is removed because normalized values cannot contain leading binary digits",
					"It is replaced by the sign bit to provide an additional exponent bit",
				],
				c: 0,
			},
			{
				q: "What is the normalized binary form of decimal 6.0?",
				a: ["1.1 × 2³", "1.01 × 2", "1.1 × 2¹", "1.1 × 2²"],
				c: 3,
			},
			{
				q: "What is the decimal value of binary 1.101?",
				a: ["2.5", "1.75", "1.125", "1.625"],
				c: 3,
			},
			{
				q: "What is the decimal value of binary 0.101?",
				a: ["0.625", "1.25", "0.5", "0.75"],
				c: 0,
			},
			{
				q: "A normalized single-precision value has sign 0, stored exponent 127, and a fraction field of all zeros. What value does it represent?",
				a: ["−1.0", "+2.0", "+0.0", "+1.0"],
				c: 3,
			},
			{
				q: "A normalized single-precision value has sign 1, stored exponent 128, and fraction bits all zero. What value does it represent?",
				a: ["−2.0", "−0.5", "+2.0", "−1.0"],
				c: 0,
			},
			{
				q: "When converting a normalized single-precision value to decimal, why is the bias subtracted from the stored exponent?",
				a: [
					"To remove the stored fraction and recover the original binary point",
					"To convert the sign bit into the correct decimal representation",
					"Because the stored exponent is biased; subtraction recovers the actual exponent",
					"Because the fraction field determines the actual exponent after normalization",
				],
				c: 2,
			},
			{
				q: "What is the value of (−1)^0 × 1.5 × 2²?",
				a: ["6", "−6", "1.5", "3"],
				c: 0,
			},
			{
				q: "What is the value of (−1)^1 × 1.25 × 2¹?",
				a: ["2.5", "−1.25", "−2.5", "−3.0"],
				c: 2,
			},
			{
				q: "Why can a decimal fraction such as 0.1 fail to have an exact finite binary floating-point representation?",
				a: [
					"Its binary expansion contains too many leading zeros for normalization",
					"Its binary expansion repeats, requiring approximation with finite fraction bits",
					"Its binary expansion cannot be represented using a sign and exponent",
					"Its binary expansion requires a negative exponent bias to be represented",
				],
				c: 1,
			},
			{
				q: "What is the main consequence of storing a value that cannot be represented exactly in the available fraction bits?",
				a: [
					"The value is converted into an integer before being stored",
					"The exponent is increased to provide additional fraction bits",
					"The stored result is rounded to a representable floating-point value",
					"The processor automatically changes to a higher-precision format",
				],
				c: 2,
			},
			{
				q: "Which IEEE 754 format normally has greater precision and range than single precision?",
				a: [
					"A 4-bit signed integer",
					"A 16-bit unsigned integer",
					"Double precision",
					"A processor status flag",
				],
				c: 2,
			},
			{
				q: "What is a subnormal (denormal) floating-point number useful for?",
				a: [
					"Representing nonzero values closer to zero than the smallest normalized value",
					"Representing values larger than the maximum normalized floating-point value",
					"Representing special values using the maximum possible exponent",
					"Representing exact decimal fractions without requiring binary rounding",
				],
				c: 0,
			},
			{
				q: "What does positive or negative infinity commonly represent in IEEE 754?",
				a: [
					"A special value used to represent results such as overflow or division by zero",
					"An ordinary finite value represented using the maximum normal exponent",
					"A special value used to represent invalid virtual memory addresses",
					"A temporary value used to represent an empty floating-point register",
				],
				c: 0,
			},
			{
				q: "What does NaN stand for?",
				a: [
					"Normalized Arithmetic Number",
					"Negative Address Notation",
					"New Allocation Number",
					"Not a Number",
				],
				c: 3,
			},
			{
				q: "Which operation is a typical example of an invalid floating-point operation?",
				a: [
					"An operation such as 0.0 / 0.0",
					"An operation such as 2.0 + 3.0",
					"An operation such as 4.0 × 2.0",
					"An operation such as 8.0 / 2.0",
				],
				c: 0,
			},
			{
				q: "Which floating-point exception is associated with dividing a nonzero finite value by zero?",
				a: [
					"Numeric underflow caused by a result approaching zero",
					"Inexact precision caused by rounding a finite result",
					"Invalid operation caused by an undefined mathematical result",
					"Divide by zero caused by dividing a nonzero finite value by zero",
				],
				c: 3,
			},
			{
				q: "What does floating-point overflow generally mean?",
				a: [
					"The result requires more significant digits than the destination can store",
					"The result's magnitude exceeds the destination format's representable range",
					"The result's magnitude is too small for normal floating-point representation",
					"The result contains more exponent bits than the processor can decode",
				],
				c: 1,
			},
			{
				q: "What does floating-point underflow generally indicate?",
				a: [
					"The result exceeds the maximum representable floating-point magnitude",
					"The result requires additional significand bits to remain exact",
					"The nonzero result is too small for normal representation in the target format",
					"The result contains an exponent that cannot be stored as a signed integer",
				],
				c: 2,
			},
			{
				q: "What is an inexact-precision exception/flag used to indicate?",
				a: [
					"The processor could not translate the result into a physical memory address",
					"The processor could not preserve the sign of the calculated result",
					"The computed result could not be represented exactly and rounding occurred",
					"The processor could not determine whether the result was positive or negative",
				],
				c: 2,
			},
			{
				q: "What is the role of a floating-point exception mask?",
				a: [
					"It controls whether an exception is suppressed or causes a software handler to run",
					"It controls whether a calculation uses single or double precision",
					"It determines whether an instruction executes in user or kernel mode",
					"It determines whether a floating-point result is stored in memory or a register",
				],
				c: 0,
			},
			{
				q: "Why does the x87 FPU use a register stack?",
				a: [
					"Its instructions commonly operate on stack positions such as ST(0) and ST(1)",
					"Its instructions commonly operate on general-purpose registers such as EAX and EBX",
					"Its instructions commonly operate on memory addresses such as RIP and RSP",
					"Its instructions commonly operate on vector registers such as XMM0 and XMM1",
				],
				c: 0,
			},
			{
				q: "If the FPU TOP field identifies R3 as the top of the stack, which stack name refers to that top value?",
				a: ["EAX", "RIP", "ST(0)", "ST(3)"],
				c: 2,
			},
			{
				q: "How many 80-bit data registers are described for the x87 FPU register stack?",
				a: ["4", "16", "32", "8"],
				c: 3,
			},
			{
				q: "Why are floating-point expressions sometimes evaluated in postfix form by the x87 FPU?",
				a: [
					"Postfix notation requires operands to be stored in general-purpose registers",
					"The stack-oriented instruction model naturally places operands before operators",
					"The stack-oriented instruction model requires operators before their operands",
					"Postfix notation allows floating-point operations to avoid using operands",
				],
				c: 1,
			},
			{
				q: "Which postfix expression corresponds to (5 × 6) + 4?",
				a: ["5 6 * 4 +", "5 6 4 + *", "5 * 6 + 4", "* 5 6 + 4"],
				c: 0,
			},
			{
				q: "What does the FPU control register help configure?",
				a: [
					"Precision, rounding method, and exception masks",
					"Stack position, condition codes, and exception status",
					"Significand length, exponent bias, and register contents",
					"Virtual address width, memory permissions, and page size",
				],
				c: 0,
			},
			{
				q: "What kind of information is stored in the FPU status register?",
				a: [
					"Stack-top pointer, condition codes, and exception status",
					"Precision settings, rounding modes, and exception masks",
					"Register classifications, empty entries, and stack allocation",
					"Instruction addresses, memory permissions, and processor modes",
				],
				c: 0,
			},
			{
				q: "What is the purpose of the FPU tag register?",
				a: [
					"Describe each register-stack entry's state or type, including whether it is empty",
					"Describe each register-stack entry's precision and rounding configuration",
					"Describe each register-stack entry's virtual address and memory permissions",
					"Describe each register-stack entry's sign and exponent representation",
				],
				c: 0,
			},
			{
				q: "Why is rounding necessary in floating-point arithmetic?",
				a: [
					"The exact result may require more bits than the destination format can store",
					"The exact result always contains more exponent bits than the processor supports",
					"The exact result must be converted into an integer before storage",
					"The exact result cannot be represented using binary arithmetic",
				],
				c: 0,
			},
			{
				q: "Under round-to-nearest, ties-to-even, how is an exact halfway result generally resolved?",
				a: [
					"Always choose the representable value with the larger magnitude",
					"Always choose the representable value toward positive infinity",
					"Choose the representable value whose last retained bit is even",
					"Always choose the representable value toward zero",
				],
				c: 2,
			},
			{
				q: "Why can rounding affect later calculations?",
				a: [
					"A rounded intermediate value may differ slightly from the exact value and affect later calculations",
					"A rounded intermediate value always changes the exponent bias of later calculations",
					"A rounded intermediate value prevents subsequent arithmetic instructions from executing",
					"A rounded intermediate value automatically increases the precision of later calculations",
				],
				c: 0,
			},
			{
				q: "Which is a sensible strategy when comparing floating-point results from calculations?",
				a: [
					"Assume calculated floating-point values always have exact binary representations",
					"Use an appropriate tolerance when exact equality is not mathematically guaranteed",
					"Compare only the exponent fields when checking calculated floating-point values",
					"Convert calculated floating-point values into integers before comparing them",
				],
				c: 1,
			},
			{
				q: "Which is a basic category of floating-point instructions?",
				a: [
					"Only file compression and memory allocation operations",
					"Only arithmetic and instruction decoding operations",
					"Data transfer, arithmetic, comparison, and control operations",
					"Arithmetic, memory paging, and process scheduling operations",
				],
				c: 2,
			},
			{
				q: "Why are memory-to-memory floating-point operations not generally permitted by the x87 instruction model described in the lecture?",
				a: [
					"The FPU requires all operands to be stored in main memory before execution",
					"The FPU cannot access memory locations during floating-point operations",
					"The FPU requires all operands to be converted into general-purpose registers",
					"At least one operand typically needs to be in an FPU register",
				],
				c: 3,
			},
			{
				q: "When an integer value is loaded from memory into the FPU using an appropriate instruction, what typically happens?",
				a: [
					"It is converted into an instruction opcode before being processed",
					"It is converted into a virtual memory address before being processed",
					"It is converted into floating-point format for the requested operation",
					"It is converted into an integer register value without changing its format",
				],
				c: 2,
			},
			{
				q: "Why might software need to preserve FPU state during a task switch?",
				a: [
					"The FPU state contains memory mappings that must be shared between processes",
					"The FPU state contains processor settings that must remain identical across tasks",
					"The next task must not inherit the previous task's floating-point register and control state",
					"The next task must receive the previous task's floating-point calculation results",
				],
				c: 2,
			},
			{
				q: "In the x86 register naming scheme, what does AL refer to?",
				a: [
					"The low 8 bits of EAX/RAX",
					"The high 8 bits of EAX/RAX",
					"The low 16 bits of EAX/RAX",
					"All 64 bits of RAX",
				],
				c: 0,
			},
			{
				q: "Which status flag indicates that an unsigned arithmetic operation produced a carry out of the most significant bit?",
				a: ["Sign flag", "Carry flag", "Zero flag", "Overflow flag"],
				c: 1,
			},
			{
				q: "How does the overflow flag differ from the carry flag in the lecture's description?",
				a: [
					"Overflow tracks signed arithmetic range; carry tracks unsigned arithmetic range",
					"Overflow tracks unsigned arithmetic range; carry tracks signed arithmetic range",
					"Overflow tracks arithmetic precision; carry tracks arithmetic rounding",
					"Overflow tracks memory addressing; carry tracks instruction execution",
				],
				c: 0,
			},
			{
				q: "Which register group is described as providing 128-bit registers for SIMD operations in the processor-architecture presentation?",
				a: [
					"Segment registers",
					"XMM registers",
					"EFLAGS registers",
					"Instruction-pointer registers",
				],
				c: 1,
			},
			{
				q: "What does compatibility mode on a 64-bit processor allow, according to the slides?",
				a: [
					"Running supported legacy 16-bit and 32-bit applications",
					"Running unsupported legacy applications using 8-bit memory addresses",
					"Running legacy applications without requiring virtual memory translation",
					"Running legacy applications using only floating-point instructions",
				],
				c: 0,
			},
			{
				q: "What is a key reason to combine P-cores and E-cores in one processor?",
				a: [
					"To balance high-performance work with energy-efficient background tasks",
					"To balance memory-intensive work with additional instruction cache capacity",
					"To balance single-threaded work with identical performance across all cores",
					"To balance operating-system tasks with dedicated floating-point processing",
				],
				c: 0,
			},
			{
				q: "What does the retirement stage of a modern CPU pipeline help ensure?",
				a: [
					"Completed instructions commit their results in the correct architectural order",
					"Completed instructions execute their results in the same order they are decoded",
					"Completed instructions store their results directly in physical memory",
					"Completed instructions commit their results before execution is finished",
				],
				c: 0,
			},
			{
				q: "If a CPU's L1 cache misses, what is the usual next place checked in the hierarchy?",
				a: [
					"L2 cache",
					"Main memory (DRAM)",
					"SSD storage",
					"The instruction decoder",
				],
				c: 0,
			},
			{
				q: "In IEEE single precision, what is the role of the 23-bit fraction field for a normalized number?",
				a: [
					"It stores the fractional portion of the significand after the implicit leading 1",
					"It stores the actual exponent after subtracting the exponent bias",
					"It stores the sign and exponent information after normalization",
					"It stores the integer portion of the significand before normalization",
				],
				c: 0,
			},
			{
				q: "Why can a finite floating-point format not represent every real number exactly?",
				a: [
					"It has a finite number of bits, limiting significand precision and exponent range",
					"It has a finite exponent range but an unlimited number of significand bits",
					"It has a limited sign representation that prevents exact fractional values",
					"It has a fixed exponent bias that prevents representing negative numbers",
				],
				c: 0,
			},
			{
				q: "What is the stored single-precision exponent when the actual exponent is +5?",
				a: ["122", "127", "132", "254"],
				c: 2,
			},
			{
				q: "To normalize a nonzero binary number, where is the binary point shifted until the leading significant bit is located?",
				a: [
					"Immediately after a single leading 1",
					"Immediately before the final significant bit",
					"Immediately after the final significant bit",
					"Immediately before the first nonzero binary digit",
				],
				c: 0,
			},
			{
				q: "Why are denormalized (subnormal) values useful?",
				a: [
					"They represent very small nonzero magnitudes near zero when normalized representation is unavailable",
					"They represent very large magnitudes beyond the maximum normalized exponent",
					"They represent special values that require the maximum exponent and fraction",
					"They represent exact fractional values without requiring significand rounding",
				],
				c: 0,
			},
			{
				q: "What distinguishes a signaling NaN from a quiet NaN?",
				a: [
					"A signaling NaN can trigger an invalid-operation exception; a quiet NaN can propagate without one",
					"A signaling NaN represents infinity; a quiet NaN represents an ordinary finite value",
					"A signaling NaN propagates without exceptions; a quiet NaN always triggers an exception",
					"A signaling NaN represents zero; a quiet NaN represents an undefined exponent",
				],
				c: 0,
			},
			{
				q: "When an FPU exception's mask bit is clear, what action should the processor take?",
				a: [
					"The processor invokes a software exception handler",
					"The processor ignores the exception and continues without reporting it",
					"The processor automatically converts the result into an integer",
					"The processor disables the remaining floating-point registers",
				],
				c: 0,
			},
			{
				q: "According to the operand rule with floating-points, which statement is correct for a two-operand floating-point instruction?",
				a: [
					"At least one operand must be a floating-point register",
					"Both operands must be general-purpose CPU registers",
					"Both operands must be memory locations",
					"Neither operand can be a register",
				],
				c: 0,
			},

			// Slide 2
			{
				q: "Which topic describes how a processor's major components work together?",
				a: [
					"Network routing",
					"Instruction encoding",
					"Disk formatting",
					"CPU organization",
				],
				c: 3,
			},
			// Slide 3
			{
				q: "Which CPU component directs instruction processing and coordinates other units?",
				a: [
					"Clock generator",
					"Memory module",
					"Cache controller",
					"Control unit",
				],
				c: 3,
			},
			// Slide 4
			{
				q: "What does the CPU clock provide to processor operations?",
				a: [
					"A timing signal that coordinates activity",
					"A storage area for completed instructions",
					"A connection for external display devices",
					"A translation table for virtual addresses",
				],
				c: 0,
			},
			// Slide 5
			{
				q: "Which component is typically installed in the CPU socket on a motherboard?",
				a: [
					"System memory module",
					"Processor",
					"Storage drive",
					"Graphics expansion card",
				],
				c: 1,
			},
			// Slide 6
			{
				q: "What is a key purpose of the shared L3 cache shown in the processor die map?",
				a: [
					"To connect external USB devices",
					"To replace the system's main memory",
					"To generate display output independently",
					"To store frequently needed data for processor cores",
				],
				c: 3,
			},
			// Slide 7
			{
				q: "Which sequence correctly describes the typical instruction execution cycle?",
				a: [
					"Fetch, decode, fetch operands, execute, store output",
					"Decode, fetch, execute, store, fetch operands",
					"Execute, fetch, store output, decode, fetch operands",
					"Fetch operands, execute, decode, fetch, store output",
				],
				c: 0,
			},
			// Slide 8
			{
				q: "What happens when the CPU does not find requested data in any cache level?",
				a: [
					"It restarts the current instruction",
					"It sends the request directly to the SSD",
					"It requests the data from main memory",
					"It clears the processor registers",
				],
				c: 2,
			},
			// Slide 9
			{
				q: "As the memory hierarchy moves from registers toward SSD storage, what generally happens?",
				a: [
					"Capacity and access latency remain unchanged",
					"Capacity decreases while speed increases",
					"Capacity increases while access becomes slower",
					"Capacity and speed both increase",
				],
				c: 2,
			},
			// Slide 10
			{
				q: "What is the compiler's role in program execution?",
				a: [
					"It converts machine instructions back into source code",
					"It schedules hardware interrupts during execution",
					"It translates source code into machine-level instructions",
					"It stores program variables permanently on disk",
				],
				c: 2,
			},
			// Slide 11
			{
				q: "Which item is part of the basic execution environment?",
				a: [
					"Optical storage sectors",
					"Display refresh buffers",
					"Wireless network channels",
					"General-purpose registers",
				],
				c: 3,
			},
			// Slide 12
			{
				q: "Which component in the execution environment stores the address of the next instruction?",
				a: [
					"SIMD/vector registers",
					"Status and control flags",
					"Instruction pointer (RIP)",
					"Cache memory",
				],
				c: 2,
			},
			// Slide 13
			{
				q: "What is the main distinction between user mode and kernel mode?",
				a: [
					"Both modes allow every program to change memory settings",
					"Kernel mode is restricted to ordinary applications",
					"Kernel mode has privileged access to system resources",
					"User mode has broader hardware access than kernel mode",
				],
				c: 2,
			},
			// Slide 14
			{
				q: "What does the memory-management unit use to translate virtual addresses?",
				a: [
					"Instruction queues",
					"Page tables",
					"Cache replacement lists",
					"Status flags",
				],
				c: 1,
			},
			// Slide 15
			{
				q: "What is the primary purpose of general-purpose registers?",
				a: [
					"To store complete program installations",
					"To provide fast storage locations inside the CPU",
					"To connect the CPU to peripheral devices",
					"To hold files after the computer is powered off",
				],
				c: 1,
			},
			// Slide 16
			{
				q: "Which register is specifically associated with the address of the next instruction?",
				a: ["RIP", "RSP", "RAX", "RBP"],
				c: 0,
			},
			// Slide 17
			{
				q: "How can a programmer access portions of a 32-bit register such as EAX?",
				a: [
					"Only through its upper 16-bit portion",
					"Through its 8-bit, 16-bit, or 32-bit names",
					"By converting it into a segment register",
					"Only as a complete 32-bit value",
				],
				c: 1,
			},
			// Slide 18
			{
				q: "Which statement describes index and base registers?",
				a: [
					"All are dedicated exclusively to floating-point values",
					"Some have only a 16-bit name for their lower half",
					"Each is permanently connected to a separate cache level",
					"They are used only to store CPU status flags",
				],
				c: 1,
			},
			// Slide 19
			{
				q: "Which general-purpose register is commonly used as a loop counter?",
				a: ["ESP", "EAX", "ECX", "EBP"],
				c: 2,
			},
			// Slide 20
			{
				q: "What does the EFLAGS register contain?",
				a: [
					"The floating-point values currently on the stack",
					"Status and control flags represented by individual bits",
					"The addresses of all installed memory modules",
					"The complete contents of the instruction cache",
				],
				c: 1,
			},
			// Slide 21
			{
				q: "Which status flag indicates that an unsigned arithmetic result is out of range?",
				a: ["Carry flag", "Parity flag", "Sign flag", "Zero flag"],
				c: 0,
			},
			// Slide 22
			{
				q: "What is the arrangement of the eight 80-bit floating-point data registers?",
				a: [
					"A set of independent memory pages",
					"A flat group of segment registers",
					"A circular instruction queue",
					"A register stack",
				],
				c: 3,
			},
			// Slide 23
			{
				q: "Which register group is shown as part of the modern x86-64 register set?",
				a: [
					"General-purpose registers",
					"Memory page tables",
					"Control registers",
					"Floating-point exception masks",
				],
				c: 0,
			},
			// Slide 23
			{
				q: "Which register group is designed for single-instruction, multiple-data operations?",
				a: [
					"Control registers",
					"XMM registers",
					"Segment registers",
					"MMX registers",
				],
				c: 1,
			},
			// Slide 24
			{
				q: "What is the main purpose of SIMD/vector units?",
				a: [
					"To translate virtual addresses into physical addresses",
					"To process multiple data elements at the same time",
					"To execute only one instruction after another",
					"To manage the operating system's process permissions",
				],
				c: 1,
			},
			// Slide 25
			{
				q: "Which operating mode allows a 64-bit processor to run compatible older applications?",
				a: [
					"Compatibility mode",
					"Kernel mode",
					"Virtual address mode",
					"Supervisor-only mode",
				],
				c: 0,
			},
			// Slide 26
			{
				q: "Which name represents the 64-bit version of the EAX register?",
				a: ["AXR", "RAX", "R8D", "EAXD"],
				c: 1,
			},
			// Slide 27
			{
				q: "What does simultaneous multithreading allow a physical CPU core to do?",
				a: [
					"Operate as multiple independent physical processors",
					"Replace its instruction cache with system RAM",
					"Run only one thread with a higher clock frequency",
					"Execute instructions from multiple threads at the same time",
				],
				c: 3,
			},
			// Slide 28
			{
				q: "What problem does register renaming help reduce?",
				a: [
					"Conflicts between external I/O devices",
					"False data dependencies between instructions",
					"Physical memory capacity limitations",
					"Incorrect cache address translations",
				],
				c: 1,
			},
			// Slide 29
			{
				q: "What is the main idea behind instruction pipelining?",
				a: [
					"Instructions are stored permanently in the pipeline",
					"Every instruction must finish before the next one begins",
					"Different instruction stages can overlap in execution",
					"The processor skips decoding when memory is available",
				],
				c: 2,
			},
			// Slide 30
			{
				q: "How does out-of-order execution improve processor throughput?",
				a: [
					"It replaces multiple execution units with a single unit",
					"It forces all instructions to execute in their original order",
					"It allows ready instructions to proceed while others are waiting",
					"It delays independent instructions until the pipeline is empty",
				],
				c: 2,
			},
			// Slide 31
			{
				q: "What does a CPU typically do after detecting an incorrect branch prediction?",
				a: [
					"Keep executing the predicted path until the program ends",
					"Disable the instruction decoder for the rest of the process",
					"Flush incorrect pipeline instructions and resume on the correct path",
					"Move the incorrect instructions into permanent storage",
				],
				c: 2,
			},
			// Slide 32
			{
				q: "What is a typical role of an E-core in a hybrid processor?",
				a: [
					"Managing all external storage and network connections",
					"Replacing the GPU during graphics-intensive workloads",
					"Providing the highest single-thread performance for demanding tasks",
					"Handling energy-efficient background and parallel workloads",
				],
				c: 3,
			},
			// Slide 33
			{
				q: "Which cache level is generally closest to an individual CPU core?",
				a: ["L3 cache", "L1 cache", "SSD", "DRAM"],
				c: 1,
			},
			// Slide 34
			{
				q: "Which processor type is best suited to highly parallel workloads?",
				a: ["CPU", "SIMD register", "NPU", "GPU"],
				c: 3,
			},
			// Slide 35
			{
				q: "What does the interconnect do in the processor die image?",
				a: [
					"Provides communication between processor components",
					"Controls the physical size of external memory modules",
					"Converts source code into machine instructions",
					"Stores the operating system's user accounts",
				],
				c: 0,
			},
			// Slide 36
			{
				q: "Which sequence correctly shows the path from a program toward hardware?",
				a: [
					"Program, hardware, compiler, operating system, machine instructions, driver",
					"Program, compiler, machine instructions, operating system, system call/driver, hardware",
					"Compiler, program, operating system, hardware, machine instructions, driver",
					"Program, machine instructions, hardware, compiler, driver, operating system",
				],
				c: 1,
			},
			// Slide 37
			{
				q: "Which layer sits directly above microarchitecture in the abstraction sequence?",
				a: [
					"Digital logic",
					"High-level language",
					"Transistors",
					"Instruction Set Architecture (ISA)",
				],
				c: 3,
			},
			// Slide 38
			{
				q: "Which combination of techniques contributes to modern CPU performance?",
				a: [
					"Virtual storage, display rendering, and network buffering",
					"Pipelining, branch prediction, and out-of-order execution",
					"Manual instruction entry, serial processing, and slow memory",
					"Disk defragmentation, file compression, and screen scaling",
				],
				c: 1,
			},

			// Slide 3
			{
				q: "Which topic is included in the floating-point processing overview?",
				a: [
					"Disk scheduling",
					"Network addressing",
					"File compression",
					"FPU register stack",
				],
				c: 3,
			},
			// Slide 4
			{
				q: "Which three components make up a floating-point decimal number?",
				a: [
					"Sign, significand, and exponent",
					"Mantissa, cache, and register",
					"Sign, quotient, and remainder",
					"Base, address, and instruction",
				],
				c: 0,
			},
			// Slide 5
			{
				q: "Which organization produced the binary floating-point standard discussed in the presentation?",
				a: ["IEEE", "W3C", "ANSI", "ISO"],
				c: 0,
			},
			// Slide 6
			{
				q: "In the single-precision layout, what does the fraction field represent?",
				a: [
					"The sign of the represented number",
					"The memory address of the number",
					"The exponent bias value",
					"The fractional part of the significand",
				],
				c: 3,
			},
			// Slide 7
			{
				q: "What does a sign bit of 1 indicate in the format described?",
				a: [
					"The significand is zero",
					"The number is positive",
					"The number is negative",
					"The exponent is negative",
				],
				c: 2,
			},
			// Slide 8
			{
				q: "In binary weighted positional notation, what is the value of the fractional bits 1011?",
				a: [
					"11/16, or 0.6875",
					"5/16, or 0.3125",
					"11/10, or 1.1",
					"11/8, or 1.375",
				],
				c: 0,
			},
			// Slide 9
			{
				q: "Which part of a single-precision number is stored separately from its sign and exponent?",
				a: [
					"The fraction field",
					"The register stack pointer",
					"The memory page number",
					"The instruction opcode",
				],
				c: 0,
			},
			// Slide 10
			{
				q: "Why can a finite floating-point format not represent every real number exactly?",
				a: [
					"It has a limited number of significand bits",
					"It uses a separate register for each real number",
					"It stores every value using decimal digits",
					"It cannot represent negative exponents",
				],
				c: 0,
			},
			// Slide 11
			{
				q: "What bias is added to the actual exponent in single-precision representation?",
				a: ["64", "127", "128", "255"],
				c: 1,
			},
			// Slide 12
			{
				q: "What is the defining feature of a normalized binary floating-point number?",
				a: [
					"It has a single 1 immediately to the left of the binary point",
					"It always has an exponent equal to zero",
					"It stores the entire significand as an integer",
					"It contains only zeros after the binary point",
				],
				c: 0,
			},
			// Slide 13
			{
				q: "In the IEEE short-real layout, which field comes immediately after the sign bit?",
				a: ["Register tag", "Exponent", "Fraction", "Opcode"],
				c: 1,
			},
			// Slide 14
			{
				q: "For the binary value 1101.101 normalized as 1.101101 × 2³, what is the exponent?",
				a: ["4", "3", "−3", "2"],
				c: 1,
			},
			// Slide 15
			{
				q: "Which of the following is one of the special encodings listed by IEEE?",
				a: [
					"Positive and negative infinity",
					"A processor instruction address",
					"A cache replacement counter",
					"A decimal-only character value",
				],
				c: 0,
			},
			// Slide 16
			{
				q: "Why can some nonzero finite values be stored in denormalized form?",
				a: [
					"Their fraction contains more than one leading 1",
					"Their magnitude is too close to zero for the available exponent range",
					"Their magnitude is too large for the significand field",
					"Their sign bit cannot be represented in binary",
				],
				c: 1,
			},
			// Slide 17
			{
				q: "What can happen to the significand when an underflowed value is gradually denormalized?",
				a: [
					"Its sign bit is always changed",
					"Some precision can be lost during shifting",
					"Its exponent becomes larger than the maximum",
					"Its value is converted into an instruction address",
				],
				c: 1,
			},
			// Slide 18
			{
				q: "What does positive infinity represent in floating-point arithmetic?",
				a: [
					"A value greater than every finite number",
					"A number with the largest possible significand only",
					"A value exactly equal to zero",
					"The smallest positive finite value",
				],
				c: 0,
			},
			// Slide 19
			{
				q: "What distinguishes a signaling NaN from a quiet NaN?",
				a: [
					"A signaling NaN is automatically converted to zero",
					"A signaling NaN can only be used in integer arithmetic",
					"A signaling NaN always represents positive infinity",
					"A signaling NaN can generate an invalid-operation exception",
				],
				c: 3,
			},
			// Slide 20
			{
				q: "What does NaN indicate in the IEEE 754 format?",
				a: [
					"A valid finite number close to zero",
					"A positive value with the largest exponent",
					"A number whose sign bit is not available",
					"An undefined or invalid numerical result",
				],
				c: 3,
			},
			// Slide 21
			{
				q: "What do the x positions in the specific encodings table indicate?",
				a: [
					"Those bit positions store the decimal exponent",
					"Those bit positions may contain either 0 or 1",
					"Those bit positions must always contain 1",
					"Those bit positions are excluded from the encoding",
				],
				c: 1,
			},
			// Slide 22
			{
				q: "Why can decimal fractions such as 0.1 require approximation in binary?",
				a: [
					"The IEEE format stores fractional values only as integers",
					"Their denominators must always be powers of ten",
					"Binary fractions cannot contain digits after the point",
					"Their binary expansions may not terminate after a finite number of bits",
				],
				c: 3,
			},
			// Slide 23
			{
				q: "In the binary long-division example, what is decimal 0.5 represented as?",
				a: [
					"1.0 in binary",
					"1.1 in binary",
					"0.10 in decimal",
					"0.1 in binary",
				],
				c: 3,
			},
			// Slide 24
			{
				q: "What is the first step when converting a single-precision bit pattern to decimal?",
				a: [
					"Convert the fraction field into a decimal integer",
					"Determine the sign from the most significant bit",
					"Add the exponent bias to the significand",
					"Shift the binary point according to the fraction length",
				],
				c: 1,
			},
			// Slide 26
			{
				q: "In the worked example, what is the stored exponent 10000010₂ in decimal?",
				a: ["132", "128", "130", "127"],
				c: 2,
			},
			// Slide 27
			{
				q: "What is the result of subtracting the single-precision bias from 130?",
				a: ["3", "2", "4", "7"],
				c: 0,
			},
			// Slide 28
			{
				q: "What decimal value does the mantissa 1.01011₂ represent?",
				a: ["1.3125", "1.375", "1.625", "1.34375"],
				c: 3,
			},
			// Slide 29
			{
				q: "What does the factor (−1)^S determine in the IEEE floating-point equation?",
				a: [
					"The position of the binary point",
					"The sign of the represented value",
					"The number of fraction bits",
					"The exponent bias used by the format",
				],
				c: 1,
			},
			// Slide 30
			{
				q: "Why does normalized single precision not explicitly store the leading 1 of the significand?",
				a: [
					"The leading 1 is removed because it has no numerical value",
					"The leading 1 is included in the exponent field",
					"The leading 1 is stored in the sign field",
					"The leading 1 is implicit in normalized form",
				],
				c: 3,
			},
			// Slide 31
			{
				q: "Why did Intel introduce a separate 8087 floating-point coprocessor?",
				a: [
					"To replace the instruction decoder in the 8086",
					"To provide hardware support for network communication",
					"To provide faster floating-point calculations than software emulation",
					"To increase the amount of general-purpose RAM",
				],
				c: 2,
			},
			// Slide 32
			{
				q: "What does the TOP field in the FPU status word identify?",
				a: [
					"The last memory address accessed by the CPU",
					"The number of operands in the current instruction",
					"The current top register in the FPU stack",
					"The rounding mode used by the compiler",
				],
				c: 2,
			},
			// Slide 33
			{
				q: "How does the FPU register stack differ from general-purpose CPU registers?",
				a: [
					"It stores only operating system privilege information",
					"It provides dedicated registers for floating-point calculations",
					"It is used exclusively for integer arithmetic",
					"It replaces the CPU's instruction pointer and stack pointer",
				],
				c: 1,
			},
			// Slide 34
			{
				q: "What is the postfix equivalent of the infix expression (5 × 6) + 4?",
				a: ["+ 5 6 * 4", "5 6 * 4 +", "5 * 6 + 4", "5 6 4 * +"],
				c: 1,
			},
			// Slide 35
			{
				q: "Which FPU special-purpose register controls precision and rounding methods?",
				a: [
					"Opcode register",
					"Last data pointer register",
					"Control register",
					"Tag register",
				],
				c: 2,
			},
			// Slide 36
			{
				q: "What is one reason floating-point rounding is necessary?",
				a: [
					"The exponent field always stores a decimal value",
					"The processor cannot perform calculations with binary fractions",
					"The destination format may not represent the exact calculated result",
					"The FPU must convert every result into an integer",
				],
				c: 2,
			},
			// Slide 37
			{
				q: "Which rounding method is the default according to the presentation?",
				a: [
					"Always round toward positive infinity",
					"Always round toward zero",
					"Round to nearest even",
					"Always round away from zero",
				],
				c: 2,
			},
			// Slide 39
			{
				q: "What happens when a floating-point exception's corresponding mask bit is clear?",
				a: [
					"The processor automatically ignores the exception",
					"The processor converts the result into positive zero",
					"The processor repeats the instruction without recording a flag",
					"The processor invokes a software exception handler",
				],
				c: 3,
			},
			// Slide 40
			{
				q: "Which category is included in the floating-point instruction set?",
				a: [
					"Disk partition operations",
					"Transcendental operations",
					"Network packet operations",
					"Display mode operations",
				],
				c: 1,
			},
			// Slide 41
			{
				q: "Which restriction applies to two-operand floating-point instructions?",
				a: [
					"Both operands must be general-purpose CPU registers",
					"Neither operand may refer to a register",
					"At least one operand must be a floating-point register",
					"Both operands must be immediate constants",
				],
				c: 2,
			},
			// Slide 42
			{
				q: "Which major subject was included in the presentation's summary?",
				a: [
					"Motherboard expansion slots",
					"Operating system file permissions",
					"Network routing protocols",
					"Floating-point exceptions",
				],
				c: 3,
			},
			// Slide 38
			{
				q: "Which FPU register stores a pointer to the data operand used by the last instruction?",
				a: [
					"Control register",
					"Tag register",
					"Opcode register",
					"Last data (operand) pointer register",
				],
				c: 3,
			},
		],
		quiz3: [
			// Slide 1
			{
				q: "What is the main subject introduced by this slideshow?",
				a: [
					"Processor arithmetic within digital logic design",
					"Network routing within distributed system design",
					"Operating system support within computer architecture",
					"Database indexing within information system design",
				],
				c: 2,
			},
			// Slide 2
			{
				q: "Which set of topics best matches the learning objectives for this lecture?",
				a: [
					"OS services, process scheduling, memory management, and modern system support",
					"Network protocols, packet routing, file compression, and database transactions",
					"Display rendering, graphics pipelines, storage formats, and application development",
					"CPU instruction design, arithmetic units, cache design, and compiler construction",
				],
				c: 0,
			},
			// Slide 3
			{
				q: "Which two broad objectives describe the functions of an operating system?",
				a: [
					"Portability for users and flexibility in designing computer resources",
					"Compatibility for programs and capacity in storing computer resources",
					"Availability for devices and complexity in managing computer resources",
					"Convenience for users and efficiency in using computer resources",
				],
				c: 3,
			},
			// Slide 4
			{
				q: "In the layered view of a computer system, which layer sits directly above the computer hardware?",
				a: [
					"The utilities layer, which provides services above application programs",
					"The operating system, which provides services above the hardware",
					"The application layer, which provides services above the utilities",
					"The end-user layer, which provides services above the operating system",
				],
				c: 1,
			},
			// Slide 5
			{
				q: "Which activity is listed as an operating-system service?",
				a: [
					"Compiling user programs and selecting the algorithms they implement",
					"Providing controlled access to files and managing program execution",
					"Creating hardware circuits and defining processor instruction formats",
					"Designing application interfaces and determining source-code syntax",
				],
				c: 1,
			},
			// Slide 6
			{
				q: "How do applications request operating-system services while maintaining protected execution?",
				a: [
					"They make memory calls, while processor modes expose privileged operations",
					"They make hardware calls, while application modes restrict ordinary operations",
					"They make device calls, while user modes authorize every kernel operation",
					"They make system calls, while processor modes restrict privileged operations",
				],
				c: 3,
			},
			// Slide 7
			{
				q: "How does the operating system act as a resource manager?",
				a: [
					"It coordinates memory, I/O devices, files, and processor time among programs",
					"It assigns memory, I/O devices, files, and processor time permanently to programs",
					"It stores programs, I/O devices, files, and processor instructions outside main memory",
					"It replaces memory, I/O devices, files, and processor hardware with software services",
				],
				c: 0,
			},
			// Slide 8
			{
				q: "Which group contains operating-system types identified in the lecture?",
				a: [
					"Distributed, batch, multi-user, and multiprocessing systems",
					"Interactive, real-time, single-program, and distributed systems",
					"Interactive, batch, single-program, and multiprogramming systems",
					"Interactive, sequential, single-user, and multiprocessing systems",
				],
				c: 2,
			},
			// Slide 9
			{
				q: "What were two major problems with early computer systems that had no operating system?",
				a: [
					"Scheduling user access and spending substantial time protecting each process",
					"Scheduling memory space and spending substantial time transferring each file",
					"Scheduling I/O devices and spending substantial time compiling each instruction",
					"Scheduling processor time and spending substantial time setting up each job",
				],
				c: 3,
			},
			// Slide 10
			{
				q: "What role did the resident monitor perform in a simple batch system?",
				a: [
					"It controlled the memory layout and compiled the next job while the current one ran",
					"It controlled the job sequence and loaded the next job when the current one finished",
					"It controlled user input and stored the next job after the current one was printed",
					"It controlled processor design and linked the next job before the current one started",
				],
				c: 1,
			},
			// Slide 11
			{
				q: "Why were privileged instructions and interrupts desirable hardware features for a resident monitor?",
				a: [
					"Privileged instructions protected user data, while interrupts allowed jobs to bypass the monitor",
					"Privileged instructions scheduled I/O requests, while interrupts permanently transferred control to a job",
					"Privileged instructions restricted sensitive operations, while interrupts helped the monitor regain control",
					"Privileged instructions accelerated ordinary programs, while interrupts prevented the monitor from regaining control",
				],
				c: 2,
			},
			// Slide 12
			{
				q: "Why can a single-program system leave the processor idle for much of its time?",
				a: [
					"The processor waits while the only running program's slow I/O operation completes",
					"The processor waits while the only running program's arithmetic operation completes",
					"The processor waits while the only running program's memory allocation completes",
					"The processor waits while the only running program's instruction decoding completes",
				],
				c: 0,
			},
			// Slide 13
			{
				q: "What is the main benefit of having two programs resident in a multiprogramming system?",
				a: [
					"When one program waits for I/O, the processor can increase the other's memory allocation",
					"When one program waits for I/O, the processor can execute the other program",
					"When one program waits for I/O, the processor can finish the other's pending device transfer",
					"When one program waits for I/O, the processor can combine both programs into one job",
				],
				c: 1,
			},
			// Slide 14
			{
				q: "What central operating-system idea is illustrated by multiprogramming with three programs?",
				a: [
					"Batching requires the system to complete several programs before switching jobs",
					"Partitioning allows the system to combine several programs into one memory region",
					"Multiprocessing requires the system to execute each program on a separate processor",
					"Multitasking allows the system to make progress on several programs",
				],
				c: 3,
			},
			// Slide 15
			{
				q: "What does the utilization comparison between uniprogramming and multiprogramming illustrate?",
				a: [
					"Uniprogramming can keep resources busier by preventing jobs from requesting I/O",
					"Multiprogramming can keep resources busier by making every I/O transfer finish sooner",
					"Multiprogramming can keep resources busier by running another job during I/O waits",
					"Uniprogramming can keep resources busier by assigning each job a larger memory region",
				],
				c: 2,
			},
			// Slide 16
			{
				q: "What makes a time-sharing system interactive for multiple users?",
				a: [
					"The OS interleaves users' programs in short processor time slices or quanta",
					"The OS executes users' programs in long processor intervals without interleaving",
					"The OS assigns each user a dedicated processor for the duration of a session",
					"The OS completes each user's entire program before accepting another request",
				],
				c: 0,
			},
			// Slide 17
			{
				q: "Why is scheduling described as key to multiprogramming?",
				a: [
					"It determines which instructions enter the program and which compiler executes them",
					"It determines which users enter the system and which application owns each device",
					"It determines which files enter memory and which I/O device stores each process",
					"It determines which jobs enter the system and which ready process uses the CPU",
				],
				c: 3,
			},
			// Slide 18
			{
				q: "What is the responsibility of the long-term scheduler?",
				a: [
					"Selecting completed programs for removal and controlling the amount of processor context saved",
					"Selecting ready processes for execution and controlling the duration of each time slice",
					"Selecting submitted programs for processing and controlling the degree of multiprogramming",
					"Selecting blocked processes for swapping and controlling the order of device requests",
				],
				c: 2,
			},
			// Slide 19
			{
				q: "What is the medium-term scheduler primarily associated with?",
				a: [
					"The dispatching function and decisions about assigning processes to CPU time slots",
					"The swapping function and decisions about bringing processes back into memory",
					"The admission function and decisions about accepting new jobs into the system",
					"The accounting function and decisions about recording processor time for each process",
				],
				c: 1,
			},
			// Slide 20
			{
				q: "How does the short-term scheduler differ from the long-term scheduler?",
				a: [
					"It runs frequently and chooses the next ready process to use the processor",
					"It runs periodically and chooses the next blocked process to leave main memory",
					"It runs continuously and chooses the next I/O device to serve a request",
					"It runs infrequently and chooses the next submitted job to enter the system",
				],
				c: 0,
			},
			// Slide 21
			{
				q: "A process is ready to execute but is waiting for access to the processor. Which state is it in?",
				a: [
					"New, because it has been admitted but has not yet been initialized by the OS",
					"Running, because it can execute and is currently assigned the processor",
					"Ready, because it can execute but has not been assigned the processor",
					"Waiting, because it cannot execute until a requested resource becomes available",
				],
				c: 2,
			},
			// Slide 22
			{
				q: "Which information is stored in a process control block (PCB)?",
				a: [
					"Process source code, compiler output, application settings, and user documentation",
					"Process screen layout, file contents, network messages, and device specifications",
					"Process algorithms, database records, executable libraries, and hardware diagrams",
					"Process state, program counter, context data, memory pointers, and I/O status",
				],
				c: 3,
			},
			// Slide 23
			{
				q: "During a context switch from process A to process B, what does the processor do?",
				a: [
					"Saves B's context and program counter, then restores A's saved context to resume it",
					"Saves A's context and program counter, then restores B's saved context to resume it",
					"Moves A's memory pages to disk, then assigns B a new process identifier and priority",
					"Copies A's instructions and program data, then recompiles B before beginning it",
				],
				c: 1,
			},
			// Slide 24
			{
				q: "What is the purpose of the short-term queue in a multiprogramming operating system?",
				a: [
					"It holds ready processes that are candidates for the processor",
					"It holds completed processes that are candidates for removal from the system",
					"It holds submitted jobs that are candidates for admission into memory",
					"It holds blocked processes that are candidates for a particular I/O device",
				],
				c: 0,
			},
			// Slide 25
			{
				q: "After a process request becomes a process and enters the ready state, what happens next?",
				a: [
					"It joins the long-term queue, where the scheduler selects a job to be admitted",
					"It joins an I/O queue, where a device controller selects a request to complete",
					"It joins the intermediate queue, where the scheduler selects a process to terminate",
					"It joins the short-term queue, where the scheduler selects a process to run",
				],
				c: 3,
			},
			// Slide 26
			{
				q: "What is an operating system responsible for on a multicore processor?",
				a: [
					"Combining runnable threads into one core and eliminating contention for shared resources",
					"Scheduling runnable threads across cores and managing synchronization and shared-resource contention",
					"Duplicating the operating system on every core and separating all shared-resource access",
					"Assigning one permanent process to each core and preventing synchronization between threads",
				],
				c: 1,
			},
			// Slide 27
			{
				q: "How does memory allocation differ between the uniprogram and multiprogram arrangements shown?",
				a: [
					"Uniprogramming divides memory between the OS and one program; multiprogramming shares the user area among processes",
					"Uniprogramming shares memory among processes; multiprogramming divides memory between the OS and one program",
					"Uniprogramming divides memory among several programs; multiprogramming reserves the entire user area for the OS",
					"Uniprogramming reserves memory for I/O devices; multiprogramming divides the OS area among device controllers",
				],
				c: 0,
			},
			// Slide 28
			{
				q: "Why is swapping introduced as a solution in a multiprogramming system?",
				a: [
					"It can replace a ready process in memory with a blocked process when CPU use is limited by instruction decoding",
					"It can replace a completed process in memory with an I/O request when CPU use is limited by memory capacity",
					"It can replace a blocked process in memory with a ready process when CPU use is limited by I/O waits",
					"It can replace an executing process in memory with a larger program when CPU use is limited by scheduling overhead",
				],
				c: 2,
			},
			// Slide 29
			{
				q: "When all processes in main memory are blocked, how can swapping help the system continue?",
				a: [
					"Swap out an executing process and bring in another process that is also blocked",
					"Swap out a blocked process and bring in a ready or newly admitted process",
					"Swap out the operating system and bring in a user program from the I/O queue",
					"Swap out a ready process and bring in a blocked or completed process",
				],
				c: 1,
			},
			// Slide 30
			{
				q: "In fixed-sized partitioning, how is a process assigned to a memory partition?",
				a: [
					"It is placed in a partition whose size exactly matches the process whenever possible",
					"It is placed in the largest available partition that can hold the process",
					"It is placed in the first available partition regardless of the process size",
					"It is placed in the smallest available partition that can hold the process",
				],
				c: 3,
			},
			// Slide 31
			{
				q: "What is the main difference illustrated between equal-sized and unequal-sized fixed partitions?",
				a: [
					"The partitions may all have the same capacity or may be defined with different capacities",
					"The partitions may all contain the same process or may be assigned different process priorities",
					"The partitions may all be contiguous or may be distributed across separate physical memories",
					"The partitions may all be temporary or may be converted into variable-sized pages during execution",
				],
				c: 0,
			},
			// Slide 32
			{
				q: "What problem can occur when variable-sized partitions allocate exactly the memory a process requires?",
				a: [
					"Fixed-size pages can remain unused inside every process as memory is compacted",
					"Contiguous frames can become unavailable before any process has been allocated",
					"Small unusable gaps can remain between allocated regions as processes are swapped",
					"Large duplicate regions can remain inside allocated processes as instructions are relocated",
				],
				c: 2,
			},
			// Slide 33
			{
				q: "What is fragmentation in the context of variable-sized memory partitioning?",
				a: [
					"The accumulation of blocked processes that may be too large to fit into the ready queue",
					"The accumulation of adjacent allocated spaces that may be too large to address directly",
					"The accumulation of duplicated page tables that may be too large to keep in main memory",
					"The accumulation of separated free spaces that may be too small to use effectively",
				],
				c: 3,
			},
			// Slide 34
			{
				q: "What does compaction do to the free spaces created by dynamic partitioning?",
				a: [
					"Moves free regions so allocated space is divided into several smaller blocks",
					"Moves allocated regions so scattered free space is combined into one larger block",
					"Moves page-table entries so virtual addresses are combined into one larger address",
					"Moves blocked processes so waiting time is divided into several shorter intervals",
				],
				c: 1,
			},
			// Slide 35
			{
				q: "Why is address relocation necessary when a process may load into different memory locations?",
				a: [
					"Logical addresses must be adjusted to identify the process's actual physical locations",
					"Instruction addresses must be adjusted to identify the process's original file locations",
					"Memory pointers must be adjusted to identify the process's assigned I/O locations",
					"Physical addresses must be adjusted to identify the process's original logical locations",
				],
				c: 0,
			},
			// Slide 36
			{
				q: "Which statement correctly distinguishes a logical address from a physical address?",
				a: [
					"The operating system generates a physical address, and the program translates it into a virtual address",
					"The MMU generates a logical address, and the CPU translates it into an actual RAM address",
					"The CPU generates a logical address, and the MMU translates it into an actual RAM address",
					"The memory hardware generates a logical address, and the OS translates it into a program address",
				],
				c: 2,
			},
			// Slide 37
			{
				q: "How does paging divide memory and a process?",
				a: [
					"Physical memory is divided into pages and processes are divided into equal-sized frames",
					"Physical memory is divided into frames and processes are divided into equal-sized pages",
					"Physical memory is divided into segments and processes are divided into variable-sized partitions",
					"Physical memory is divided into partitions and processes are divided into variable-sized segments",
				],
				c: 1,
			},
			// Slide 38
			{
				q: "In the free-frame allocation diagram, what does the operating system use to track where a process's pages are placed?",
				a: [
					"A segment list that maps each program section to an allocated logical address range",
					"A swap queue that maps each blocked process to an allocated disk transfer",
					"A process queue that maps each process state to an allocated processor time slot",
					"A page table that maps each process page to an allocated physical frame",
				],
				c: 3,
			},
			// Slide 39
			{
				q: "When translating a paged logical address, how does the processor use the page table?",
				a: [
					"It maps the page number to a frame number while preserving the offset",
					"It maps the page number to a segment number while replacing the frame number",
					"It maps the frame number to a page number while replacing the offset",
					"It maps the offset to a page number while preserving the frame number",
				],
				c: 0,
			},
			// Slide 40
			{
				q: "What happens when a process references a page that is not currently in main memory?",
				a: [
					"A TLB hit occurs, and the processor must copy the required page into cache",
					"A context switch occurs, and the scheduler must move the required page into a register",
					"A page fault occurs, and the OS must bring the required page into memory",
					"A segmentation fault occurs, and the OS must permanently remove the required page",
				],
				c: 2,
			},
			// Slide 41
			{
				q: "What characterizes thrashing in a virtual-memory system?",
				a: [
					"The processor spends most of its time executing instructions instead of transferring pages",
					"The processor spends most of its time allocating frames instead of handling I/O requests",
					"The processor spends most of its time translating addresses instead of scheduling processes",
					"The processor spends most of its time swapping pages instead of executing instructions",
				],
				c: 3,
			},
			// Slide 42
			{
				q: "Why can virtual memory allow a process larger than available physical memory to run?",
				a: [
					"The process is divided into segments that are all loaded before execution begins",
					"Only the pages currently required need to be resident in main memory",
					"All pages required by the process are permanently stored in main memory",
					"Every process page is compressed until the complete process fits in a frame",
				],
				c: 1,
			},
			// Slide 43
			{
				q: "What problem does the Translation Lookaside Buffer (TLB) help reduce?",
				a: [
					"The extra processor cycle needed to fetch an instruction from the program counter",
					"The extra disk access needed to fetch a process from the long-term scheduling queue",
					"The extra memory access needed to fetch a page-table entry for address translation",
					"The extra cache lookup needed to fetch a device status entry for an I/O request",
				],
				c: 2,
			},
			// Slide 44
			{
				q: "What happens when the TLB contains the page-table entry for a requested virtual page?",
				a: [
					"The processor can obtain the frame number from the TLB and form the physical address",
					"The processor must obtain the offset from the cache and form a new page-table entry",
					"The processor can obtain the process state from the PCB and form the physical address",
					"The processor must obtain the page number from disk and form a new logical address",
				],
				c: 0,
			},
			// Slide 45
			{
				q: "After a physical address has been generated through the TLB or page table, what happens next?",
				a: [
					"The segment table is checked for the block; if it misses, the data is retrieved from the PCB",
					"The page table is checked for the block; if it misses, the data is retrieved from the TLB",
					"The process queue is checked for the block; if it misses, the data is retrieved from disk",
					"The cache is checked for the block; if it misses, the data is retrieved from main memory",
				],
				c: 3,
			},
			// Slide 46
			{
				q: "How does segmentation differ from paging in terms of programmer visibility?",
				a: [
					"Paging is visible to the programmer, while segmentation is usually not",
					"Segmentation is visible to the programmer, while paging is usually not",
					"Both segmentation and paging are always visible to the programmer",
					"Neither segmentation nor paging is ever visible to the programmer",
				],
				c: 1,
			},
			// Slide 47
			{
				q: "Which is an advantage of segmentation identified in the lecture?",
				a: [
					"It supports processor scheduling and swapping, and can simplify handling context switches",
					"It supports address caching and demand paging, and can simplify handling I/O queues",
					"It supports sharing and protection, and can simplify handling growing data structures",
					"It supports fixed-size allocation and compaction, and can simplify handling page faults",
				],
				c: 2,
			},
			// Slide 48
			{
				q: "What distinction between virtual machines and containers is introduced in this slide?",
				a: [
					"A hypervisor lets multiple virtual machines share hardware, while containers share the host OS kernel",
					"A hypervisor lets multiple host kernels share containers, while virtual machines share one process table",
					"A hypervisor lets multiple containers share hardware, while virtual machines share the host OS kernel",
					"A hypervisor lets multiple virtual machines share one application, while containers share separate hardware",
				],
				c: 0,
			},
			// Slide 49
			{
				q: "Which statement best summarizes how paging and virtual memory work together?",
				a: [
					"Page tables map physical frames to virtual pages, while the TLB caches recent process states",
					"Page tables map virtual pages to physical frames, while the TLB caches recent translations",
					"Page tables map logical segments to disk blocks, while the TLB caches recent I/O requests",
					"Page tables map process states to memory partitions, while the TLB caches recent file locations",
				],
				c: 1,
			},
			// Slide 50
			{
				q: "Which book is acknowledged as a source for figures, tables, and other information in the slideshow?",
				a: [
					"Operating System Concepts: Principles and Practice, by Abraham Silberschatz",
					"Structured Computer Organization: Systems and Design, by Andrew S. Tanenbaum",
					"Computer Architecture: A Quantitative Approach, by John L. Hennessy",
					"Computer Organization and Architecture: Designing for Performance, by William Stallings",
				],
				c: 3,
			},
			{
				q: "Which operating-system objective is most directly concerned with making a computer easier for people to use?",
				a: [
					"Convenience, by providing services that simplify interaction with the computer",
					"Efficiency, by maximizing the amount of processor time used by applications",
					"Protection, by limiting access to hardware resources and system functions",
					"Accounting, by recording the amount of time consumed by each program",
				],
				c: 0,
			},
			{
				q: "Which operating-system objective focuses on making better use of available computer resources?",
				a: [
					"Efficiency, by coordinating how resources are allocated and used",
					"Convenience, by simplifying how users request application services",
					"Compatibility, by preserving the format of existing program files",
					"Interactivity, by allowing users to submit commands while programs run",
				],
				c: 0,
			},
			{
				q: "Which component contains the most frequently used operating-system functions?",
				a: [
					"The kernel, which is a portion of the operating system kept in main memory",
					"The compiler, which is a portion of the application system kept in main memory",
					"The dispatcher, which is a portion of the user program kept in secondary storage",
					"The monitor, which is a portion of the device system kept in processor registers",
				],
				c: 0,
			},
			{
				q: "According to the resource-manager view, what normally occupies the remainder of main memory after the resident OS portion?",
				a: [
					"User programs and their associated data",
					"Only device drivers and their associated interrupts",
					"Only page tables and their associated address translations",
					"Only completed jobs and their associated accounting records",
				],
				c: 0,
			},
			{
				q: "Which statement best describes the operating system's relationship with memory-management hardware?",
				a: [
					"The OS and processor memory-management hardware jointly control main-memory allocation",
					"The OS and storage controller jointly control the allocation of processor registers",
					"The application and compiler jointly control the allocation of physical I/O devices",
					"The monitor and user program jointly control the allocation of instruction formats",
				],
				c: 0,
			},
			{
				q: "Why must an operating system coordinate access to I/O devices?",
				a: [
					"It determines when a program may use a device and coordinates access to that shared resource",
					"It determines how a program compiles device instructions and stores them in the page table",
					"It determines which program owns a device permanently and prevents all other requests",
					"It determines how a device converts logical addresses into the program's source code",
				],
				c: 0,
			},
			{
				q: "What does the operating system control when several programs need processor time?",
				a: [
					"How much processor time is devoted to each program and when each program executes",
					"How many instructions are written in each program and which compiler translates them",
					"How much disk space is devoted to each program and where each source file is stored",
					"How many registers are included in each program and which arithmetic operations it performs",
				],
				c: 0,
			},
			{
				q: "What is the defining feature of a batch operating system in the historical model?",
				a: [
					"Jobs are collected into groups and processed in sequence with limited direct interaction",
					"Users continuously interact with each job while the processor executes every instruction",
					"Each job receives a dedicated processor and executes independently of other jobs",
					"Programs are divided into pages and loaded only when a user requests a memory location",
				],
				c: 0,
			},
			{
				q: "In the early systems described in the lecture, how was processor time commonly scheduled?",
				a: [
					"Users reserved blocks of processor time, often using a sign-up sheet",
					"The operating system assigned short time quanta using a resident monitor",
					"The processor selected users according to the size of their compiled programs",
					"A page-replacement algorithm assigned processor time according to memory demand",
				],
				c: 0,
			},
			{
				q: "Why could an error during early program setup cause substantial wasted time?",
				a: [
					"The user often had to return to the beginning of the multi-step setup sequence",
					"The processor automatically restarted every other job in the installation",
					"The compiler permanently removed the source program after producing object code",
					"The operating system moved every other user's program into a separate processor",
				],
				c: 0,
			},
			{
				q: "What was the purpose of grouping submitted jobs into batches?",
				a: [
					"To let an operator organize jobs so a monitor could process them one after another",
					"To let each user execute a separate job simultaneously on a dedicated processor",
					"To let the compiler combine source programs into one executable instruction",
					"To let the memory manager combine all user data into a single physical partition",
				],
				c: 0,
			},
			{
				q: "In a simple batch system, what normally happens when a job finishes?",
				a: [
					"Control returns to the resident monitor, which reads the next job",
					"Control returns to the user program, which reads the next process state",
					"Control transfers to the compiler, which reloads the same job from source",
					"Control transfers to the I/O queue, which converts the job into a page frame",
				],
				c: 0,
			},
			{
				q: "What is the purpose of memory protection in a resident-monitor system?",
				a: [
					"To prevent a user job from overwriting the memory occupied by the monitor",
					"To prevent the monitor from accessing the memory occupied by a user job",
					"To prevent the processor from translating a logical address into a physical address",
					"To prevent an I/O device from transferring data into an allocated page frame",
				],
				c: 0,
			},
			{
				q: "How does a timer help protect a resident-monitor system?",
				a: [
					"It prevents a job from monopolizing the system by allowing control to return to the monitor",
					"It prevents the monitor from interrupting a job by extending its processor allocation",
					"It prevents I/O devices from completing transfers before a job has finished executing",
					"It prevents memory partitions from changing size while a job is being loaded",
				],
				c: 0,
			},
			{
				q: "Which operation is an example of an instruction that may need privileged execution?",
				a: [
					"An I/O operation that directly controls access to a hardware device",
					"An arithmetic operation that adds two values stored in general-purpose registers",
					"A comparison operation that checks whether two application values are equal",
					"A branch operation that selects the next instruction within a user program",
				],
				c: 0,
			},
			{
				q: "What role do interrupts play in transferring control between a running job and the operating system?",
				a: [
					"They allow the OS to regain control when an event requires its attention",
					"They allow a user job to permanently disable the operating system monitor",
					"They allow a program to bypass the processor's execution-mode restrictions",
					"They allow a memory partition to change size without notifying the processor",
				],
				c: 0,
			},
			{
				q: "What inefficiency is caused when a single-program system waits for a slow I/O operation?",
				a: [
					"The processor may remain idle even though other work could potentially be performed",
					"The I/O device must remain idle even though the processor is executing another program",
					"The operating system must duplicate the waiting program in every memory partition",
					"The processor must increase its clock rate until the I/O operation has completed",
				],
				c: 0,
			},
			{
				q: "What condition makes it possible for multiprogramming to overlap CPU work with I/O activity?",
				a: [
					"More than one user program is resident so another can run while one is waiting",
					"Every user program is assigned a separate physical processor and I/O controller",
					"Every I/O operation is converted into a processor instruction that executes immediately",
					"All user programs are combined into one job that does not issue I/O requests",
				],
				c: 0,
			},
			{
				q: "In the two-program multiprogramming example, what can happen when program A requests I/O?",
				a: [
					"The processor can switch to program B if B is ready to execute",
					"The processor must remain with program A until its I/O transfer completes",
					"The processor must terminate program A and restart program B from its first instruction",
					"The processor can switch to program B only after its memory has been compacted",
				],
				c: 0,
			},
			{
				q: "What is the relationship between multiprogramming and multitasking in the lecture?",
				a: [
					"Multiprogramming provides the basis for multitasking by allowing several programs to make progress",
					"Multitasking replaces multiprogramming by requiring only one program to reside in memory",
					"Multiprogramming prevents multitasking by requiring every process to run to completion",
					"Multitasking replaces scheduling by assigning a fixed processor to each user program",
				],
				c: 0,
			},
			{
				q: "What does processor utilization describe?",
				a: [
					"The proportion of time the processor is busy performing useful execution",
					"The proportion of memory occupied by the operating system and its page tables",
					"The proportion of I/O requests that are completed without entering a device queue",
					"The proportion of processes that are admitted by the long-term scheduler",
				],
				c: 0,
			},
			{
				q: "Why can multiprogramming improve processor utilization without making an individual I/O device faster?",
				a: [
					"The CPU can execute another ready process while the first process waits for I/O",
					"The CPU can increase the transfer rate of the I/O device while the first process waits",
					"The CPU can remove the I/O instruction from the first process while another process waits",
					"The CPU can convert the first process's I/O request into a memory-management operation",
				],
				c: 0,
			},
			{
				q: "In time sharing, what does a processor quantum represent?",
				a: [
					"A short interval during which a process or user's program receives processor time",
					"A fixed amount of memory reserved for a process while it waits for an I/O device",
					"A fixed number of pages transferred between secondary storage and main memory",
					"A short interval during which the operating system disables all user interaction",
				],
				c: 0,
			},
			{
				q: "If n users actively share a time-sharing system, what average effective share does each user see in the simplified model?",
				a: [
					"Approximately one nth of the effective computer speed, excluding OS overhead",
					"Approximately n times the effective computer speed, excluding OS overhead",
					"Approximately one half of the effective computer speed, regardless of user count",
					"Approximately the full effective computer speed, provided each user has a terminal",
				],
				c: 0,
			},
			{
				q: "Which scheduler controls the degree of multiprogramming?",
				a: [
					"The long-term scheduler, by deciding which submitted jobs are admitted",
					"The medium-term scheduler, by deciding which instruction is executed next",
					"The short-term scheduler, by deciding which submitted jobs enter the system",
					"The I/O scheduler, by deciding which user program is compiled first",
				],
				c: 0,
			},
			{
				q: "Which scheduler makes the most frequent decision about which process receives the CPU next?",
				a: [
					"The short-term scheduler, which selects from the ready processes",
					"The long-term scheduler, which selects from the submitted job requests",
					"The medium-term scheduler, which selects from the swapped-out processes",
					"The device scheduler, which selects from the completed process records",
				],
				c: 0,
			},
			{
				q: "Which scheduler is most closely associated with deciding whether a new job should be admitted?",
				a: [
					"The long-term scheduler, which controls entry into the set of active processes",
					"The medium-term scheduler, which controls the order of CPU instruction execution",
					"The short-term scheduler, which controls the set of jobs waiting on disk",
					"The device scheduler, which controls the set of users requesting system access",
				],
				c: 0,
			},
			{
				q: "What does the medium-term scheduler help control through swapping?",
				a: [
					"The number of processes kept active in main memory",
					"The number of instructions stored in each process control block",
					"The number of I/O devices connected to each processor core",
					"The number of user accounts permitted to submit batch jobs",
				],
				c: 0,
			},
			{
				q: "Why is the short-term scheduler also associated with the dispatcher?",
				a: [
					"It selects the ready process that will actually use the processor next",
					"It selects the submitted job that will actually enter the system next",
					"It selects the blocked process that will actually be swapped to disk next",
					"It selects the I/O device that will actually be installed in the system next",
				],
				c: 0,
			},
			{
				q: "A newly admitted process is being initialized before it can execute. Which state best describes it in the five-state model?",
				a: [
					"New, because it has been admitted but is not yet ready to run",
					"Ready, because it is waiting for a processor after initialization",
					"Running, because the processor is currently executing its instructions",
					"Waiting, because it is suspended while an I/O request is completed",
				],
				c: 0,
			},
			{
				q: "A process has been selected by the scheduler and its instructions are currently executing. Which state is it in?",
				a: [
					"Running, because it currently has the processor",
					"Ready, because it is waiting for the processor",
					"Waiting, because it is waiting for a system resource",
					"Halted, because its execution has terminated",
				],
				c: 0,
			},
			{
				q: "A process cannot continue until a requested I/O operation completes. Which state describes it?",
				a: [
					"Waiting, because it is suspended pending a resource or event",
					"Ready, because it is eligible to execute immediately on the processor",
					"New, because it has not yet been admitted into the system",
					"Halted, because it has completed execution and will be destroyed",
				],
				c: 0,
			},
			{
				q: "What does the halted state indicate in the five-state process model?",
				a: [
					"The process has terminated and the operating system will destroy it",
					"The process has been admitted and the operating system will initialize it",
					"The process is waiting for the processor and the scheduler will dispatch it",
					"The process is waiting for I/O and the device controller will resume it",
				],
				c: 0,
			},
			{
				q: "Which PCB field identifies the next instruction a process should execute when it resumes?",
				a: [
					"The program counter, which records the address of the next instruction",
					"The process identifier, which records the unique identity of the process",
					"The priority field, which records the process's relative scheduling level",
					"The I/O status field, which records outstanding device requests",
				],
				c: 0,
			},
			{
				q: "Which PCB information helps the OS identify where a process is located in memory?",
				a: [
					"Memory pointers, which record the process's starting and ending locations",
					"Accounting information, which records the process's processor and clock time",
					"Context data, which records the process's current register contents",
					"I/O status information, which records the process's outstanding device requests",
				],
				c: 0,
			},
			{
				q: "Why are context data saved when a process leaves the running state?",
				a: [
					"They allow the processor to restore the process's execution context when it resumes",
					"They allow the operating system to reconstruct the process's source code when it resumes",
					"They allow the memory manager to duplicate the process's allocated physical frames",
					"They allow the device controller to repeat every I/O operation when it resumes",
				],
				c: 0,
			},
			{
				q: "Which PCB field can include the files and I/O devices assigned to a process?",
				a: [
					"I/O status information, which records outstanding requests and assigned resources",
					"Accounting information, which records time limits and processor usage",
					"Priority information, which records the relative importance of the process",
					"Program-counter information, which records the next instruction address",
				],
				c: 0,
			},
			{
				q: "Which PCB information could record processor time used and account numbers?",
				a: [
					"Accounting information, which tracks resource usage and related limits",
					"Context data, which tracks the values held in processor registers",
					"Memory pointers, which track the process's allocated address range",
					"I/O status information, which tracks the devices assigned to the process",
				],
				c: 0,
			},
			{
				q: "Why does the OS save a process's context before choosing another process?",
				a: [
					"So the original process can continue from its saved execution point later",
					"So the original process can be permanently converted into a new process",
					"So the original process can be recompiled with a different instruction set",
					"So the original process can be moved directly into the halted state",
				],
				c: 0,
			},
			{
				q: "What is the purpose of a long-term queue?",
				a: [
					"It contains process requests or jobs waiting to be admitted for processing",
					"It contains ready processes waiting to receive the next processor time slice",
					"It contains processes waiting for a particular I/O device to become available",
					"It contains terminated processes waiting for their PCB data to be restored",
				],
				c: 0,
			},
			{
				q: "What is the purpose of an I/O queue associated with a particular device?",
				a: [
					"It holds processes waiting to use that device",
					"It holds processes waiting to be admitted by the long-term scheduler",
					"It holds processes waiting to receive the next processor time quantum",
					"It holds processes waiting to have their virtual addresses translated",
				],
				c: 0,
			},
			{
				q: "How does round-robin scheduling generally select processes from the ready queue?",
				a: [
					"It gives each process a turn with a limited amount of processor time",
					"It gives each process a permanent processor assignment based on its memory size",
					"It gives each process a turn only after every I/O device has completed its queue",
					"It gives each process a processor allocation based on the number of files it owns",
				],
				c: 0,
			},
			{
				q: "What is one reason an OS may use priority levels in addition to a round-robin approach?",
				a: [
					"To influence which ready process is selected based on its relative priority",
					"To influence which physical memory frame is selected based on its page offset",
					"To influence which I/O device is installed based on its transfer speed",
					"To influence which logical address is generated based on its process identifier",
				],
				c: 0,
			},
			{
				q: "While the operating system is executing its own instructions, what can it decide?",
				a: [
					"Which process in the short-term queue should execute next",
					"Which source-code statement should be added to every user program",
					"Which physical processor should be permanently removed from the system",
					"Which file format should be used by every application installed on the computer",
				],
				c: 0,
			},
			{
				q: "What is a key OS responsibility when several runnable threads are available on multiple CPU cores?",
				a: [
					"Scheduling threads across cores while coordinating access to shared resources",
					"Assigning every thread to all cores while preventing parallel execution",
					"Combining all threads into one process while eliminating synchronization",
					"Giving every core a separate copy of main memory while disabling shared access",
				],
				c: 0,
			},
			{
				q: "Why can parallel execution on multicore systems create shared-resource contention?",
				a: [
					"Multiple cores or threads may compete to use the same shared resource",
					"Multiple cores must execute the same instruction at exactly the same time",
					"Multiple processes must use identical logical addresses for every memory reference",
					"Multiple threads must share one program counter while running independently",
				],
				c: 0,
			},
			{
				q: "In a uniprogram memory layout, how is memory described in the lecture?",
				a: [
					"One part is reserved for the operating system and another for the current program",
					"One part is reserved for each I/O device and another for the process control block",
					"One part is reserved for the page table and another for the processor cache",
					"One part is reserved for each user account and another for the long-term queue",
				],
				c: 0,
			},
			{
				q: "What changes in the user portion of memory when moving from uniprogramming to multiprogramming?",
				a: [
					"The user portion is subdivided and shared among active processes",
					"The user portion is removed and replaced entirely by the operating system",
					"The user portion is reserved for one process while all others remain on the CPU",
					"The user portion is converted into a single fixed partition for I/O operations",
				],
				c: 0,
			},
			{
				q: "Why might simply increasing main memory be an unattractive solution to CPU idle time?",
				a: [
					"Additional memory is expensive and may encourage programs to become larger",
					"Additional memory prevents the operating system from using a resident monitor",
					"Additional memory makes all I/O devices transfer data at the processor's clock rate",
					"Additional memory removes the need for a short-term scheduler and process queues",
				],
				c: 0,
			},
			{
				q: "Where are processes in the long-term queue stored in the swapping model described?",
				a: [
					"On disk, until space becomes available for them to be brought into main memory",
					"In processor registers, until a time quantum becomes available for them to execute",
					"In the TLB, until a page-table entry becomes available for them to be translated",
					"In the I/O controller, until a device interrupt becomes available for them to complete",
				],
				c: 0,
			},
			{
				q: "What normally happens to a process when it completes while resident in main memory?",
				a: [
					"It is moved out of main memory as part of its removal from the active system",
					"It is moved into the ready queue so it can execute its final instruction again",
					"It is moved into the TLB so its physical address can be reused by another process",
					"It is moved into the long-term queue so it can be admitted as a new process",
				],
				c: 0,
			},
			{
				q: "In the swapping example, why might a blocked process be moved to an intermediate queue?",
				a: [
					"To free main-memory space for a process that is ready to execute",
					"To reserve processor time for a process that has already terminated",
					"To preserve a cache line for a process that has no outstanding memory references",
					"To increase the number of I/O devices assigned to a process that is already running",
				],
				c: 0,
			},
			{
				q: "What does partitioning mean in memory management?",
				a: [
					"Dividing memory into sections that can be allocated to the OS and processes",
					"Dividing processor time into sections that can be allocated to I/O devices",
					"Dividing program instructions into sections that can be allocated to process queues",
					"Dividing virtual addresses into sections that can be allocated to user accounts",
				],
				c: 0,
			},
			{
				q: "In fixed partitioning, must every partition have the same size?",
				a: [
					"No; fixed partitions can have different sizes even though their sizes do not change dynamically",
					"Yes; fixed partitions must have identical sizes to allow processes to be relocated",
					"No; fixed partitions change size whenever a process enters or leaves main memory",
					"Yes; fixed partitions must have identical sizes to allow the TLB to cache translations",
				],
				c: 0,
			},
			{
				q: "A process requires 3 MB and is placed in a 4 MB fixed partition. What is the immediate consequence?",
				a: [
					"One megabyte of the partition is unused by that process",
					"One megabyte of the process must be moved into the page table",
					"One megabyte of physical memory is added to the process automatically",
					"One megabyte of the partition becomes available to a second process simultaneously",
				],
				c: 0,
			},
			{
				q: "Why can fixed-sized partitions waste memory even when the selected partition is large enough?",
				a: [
					"The unused portion of an allocated partition may not be available to another process",
					"The unused portion of an allocated partition is automatically converted into a page frame",
					"The unused portion of an allocated partition is always moved to the processor cache",
					"The unused portion of an allocated partition is added to the process's logical address range",
				],
				c: 0,
			},
			{
				q: "What is the main allocation idea behind variable-sized partitions?",
				a: [
					"Allocate a region that matches the memory requirement of the process",
					"Allocate a region that matches the maximum size of every possible process",
					"Allocate a region that matches the number of instructions in the process",
					"Allocate a region that matches the number of I/O devices assigned to the process",
				],
				c: 0,
			},
			{
				q: "Why can variable-sized partitioning create a small free space at the end of memory?",
				a: [
					"The remaining memory may be smaller than the amount needed by a new process",
					"The remaining memory may be larger than the amount needed by every new process",
					"The remaining memory is reserved automatically for the process's program counter",
					"The remaining memory is converted automatically into a fixed-size page table",
				],
				c: 0,
			},
			{
				q: "What can happen when a process swapped out of a variable-sized region is replaced by a smaller process?",
				a: [
					"An additional free space can be left where the larger process previously occupied memory",
					"The smaller process must expand to occupy the full size of the previous process",
					"The operating system must combine the smaller process with the next process in memory",
					"The page table must convert the previous process's free region into a logical address",
				],
				c: 0,
			},
			{
				q: "What is one way to reduce fragmentation when two free spaces are adjacent?",
				a: [
					"Join the adjacent free spaces into one larger free region",
					"Split the adjacent free spaces into smaller fixed-sized partitions",
					"Move the adjacent free spaces into separate process control blocks",
					"Convert the adjacent free spaces into separate I/O device queues",
				],
				c: 0,
			},
			{
				q: "How does compaction differ from simply joining adjacent free spaces?",
				a: [
					"Compaction moves allocated regions so that separated free areas can be consolidated",
					"Compaction changes process priorities so that separated ready queues can be consolidated",
					"Compaction changes page sizes so that separated logical addresses can be consolidated",
					"Compaction moves device requests so that separated I/O queues can be consolidated",
				],
				c: 0,
			},
			{
				q: "Why does a process need relocation support?",
				a: [
					"It may be loaded at a different physical starting address on different executions",
					"It may be assigned a different source-code language on different executions",
					"It may be assigned a different processor instruction format on different executions",
					"It may be assigned a different number of logical variables on different executions",
				],
				c: 0,
			},
			{
				q: "In simple relocation, what value is added to a logical address to form a physical address?",
				a: [
					"The process's current base address",
					"The process's current page offset",
					"The process's current priority value",
					"The process's current time quantum",
				],
				c: 0,
			},
			{
				q: "What does a logical address represent in the relocation model?",
				a: [
					"A location relative to the beginning of the process",
					"A location relative to the beginning of physical RAM",
					"A location relative to the beginning of the operating-system kernel",
					"A location relative to the beginning of the I/O device's storage",
				],
				c: 0,
			},
			{
				q: "What does a physical address identify?",
				a: [
					"The actual location in main memory where data is stored",
					"The relative location of data within a program's logical address space",
					"The location of a process in the long-term scheduler's job queue",
					"The location of a page-table entry inside the process control block",
				],
				c: 0,
			},
			{
				q: "Which hardware component translates logical addresses into physical addresses in the lecture's description?",
				a: [
					"The Memory Management Unit, or MMU",
					"The Translation Lookaside Buffer, or TLB, acting as the complete memory manager",
					"The Central Processing Unit's program counter, acting as the address translator",
					"The I/O controller, acting as the process relocation manager",
				],
				c: 0,
			},
			{
				q: "What are the two parts of a logical address in the paging model described?",
				a: [
					"A page number and a relative address or offset within that page",
					"A frame number and a relative address or offset within that frame",
					"A segment number and a process identifier within that segment",
					"A process identifier and a priority value within that process",
				],
				c: 0,
			},
			{
				q: "What is the relationship between a page and a page frame?",
				a: [
					"A process is divided into pages, while physical memory is divided into frames",
					"A process is divided into frames, while physical memory is divided into pages",
					"A process is divided into segments, while physical memory is divided into partitions",
					"A process is divided into partitions, while physical memory is divided into segments",
				],
				c: 0,
			},
			{
				q: "Why does paging allow a process to use non-contiguous physical memory?",
				a: [
					"Its pages can be placed in separate available frames and tracked by a page table",
					"Its pages must be placed together in one continuous frame and tracked by a process queue",
					"Its pages are stored only in disk blocks and tracked by the long-term scheduler",
					"Its pages are converted into segments that must occupy one continuous physical region",
				],
				c: 0,
			},
			{
				q: "What does the operating system maintain to track available page frames?",
				a: [
					"A list of free frames that can be allocated to processes",
					"A list of free processes that can be allocated to page tables",
					"A list of free time quanta that can be allocated to memory partitions",
					"A list of free device queues that can be allocated to process identifiers",
				],
				c: 0,
			},
			{
				q: "If a process has several pages, must those pages occupy consecutive physical frames?",
				a: [
					"No; paging allows the pages to occupy non-contiguous frames",
					"Yes; paging requires every page to occupy the next consecutive frame",
					"No; paging stores every other page in the TLB and the remaining pages in RAM",
					"Yes; paging requires all pages to be placed in one fixed-sized partition",
				],
				c: 0,
			},
			{
				q: "What does a page table contain for a process?",
				a: [
					"Mappings that identify the physical frame location for each virtual page",
					"Mappings that identify the processor time slot for each process state",
					"Mappings that identify the I/O device location for each outstanding request",
					"Mappings that identify the source-code location for each compiled instruction",
				],
				c: 0,
			},
			{
				q: "When translating a paged address, what happens to the offset within the page?",
				a: [
					"It is preserved while the page number is translated into a frame number",
					"It is replaced by the frame number while the page number is preserved",
					"It is added to the process identifier while the page number is discarded",
					"It is converted into a segment number while the frame number is discarded",
				],
				c: 0,
			},
			{
				q: "Which part of a paged logical address is used to look up the corresponding physical frame?",
				a: [
					"The page number, which indexes the process's page table",
					"The offset, which indexes the process's scheduling priority",
					"The process identifier, which indexes the processor's instruction cache",
					"The segment limit, which indexes the process's I/O status information",
				],
				c: 0,
			},
			{
				q: "What does demand paging mean?",
				a: [
					"Pages are brought into main memory when they are required rather than all being loaded in advance",
					"Pages are brought into main memory when a process is admitted rather than when they are referenced",
					"Pages are brought into the TLB when a process terminates rather than when it executes",
					"Pages are brought into physical memory only after every page of the process has been requested",
				],
				c: 0,
			},
			{
				q: "What must the operating system do after a page fault if the required page is not resident?",
				a: [
					"Arrange for the required page to be brought into main memory",
					"Arrange for the required page to be removed from the process permanently",
					"Arrange for the process to be moved into the halted state immediately",
					"Arrange for the logical address to be replaced with a new process identifier",
				],
				c: 0,
			},
			{
				q: "Why might handling a page fault require the OS to remove another page from memory?",
				a: [
					"There may not be a free frame available for the required page",
					"There may not be a free process identifier available for the required page",
					"There may not be a free processor core available for the required page",
					"There may not be a free I/O queue available for the required page",
				],
				c: 0,
			},
			{
				q: "What factor does the lecture identify as relevant when selecting a page to replace?",
				a: [
					"Recent history of page use",
					"The process's original source-code length",
					"The process's position in the long-term queue",
					"The number of I/O devices assigned to the process",
				],
				c: 0,
			},
			{
				q: "What can happen if the OS repeatedly removes a page just before the process needs it?",
				a: [
					"The same page may need to be fetched again almost immediately, increasing paging activity",
					"The same page may be permanently removed from the page table, reducing paging activity",
					"The same page may be copied into every process, eliminating future page faults",
					"The same page may be moved into the processor register file, eliminating memory references",
				],
				c: 0,
			},
			{
				q: "Which change is listed as a possible way to reduce thrashing?",
				a: [
					"Reduce the number of processes running so memory pressure is lower",
					"Increase the number of processes running so more pages can be requested concurrently",
					"Increase the number of page faults allowed so the processor can avoid context switches",
					"Reduce the number of page frames available so the OS can compact memory more often",
				],
				c: 0,
			},
			{
				q: "Why can adding more memory help reduce thrashing?",
				a: [
					"More frames can keep a larger useful set of pages resident",
					"More frames force the OS to replace pages more frequently",
					"More frames eliminate the need for page tables and address translation",
					"More frames cause every process to execute all of its instructions in parallel",
				],
				c: 0,
			},
			{
				q: "What is the central idea behind virtual memory's ability to support large processes?",
				a: [
					"A process can execute with only the currently needed pages resident in main memory",
					"A process can execute only after every page has been copied into main memory",
					"A process can execute by storing all instructions permanently in processor cache",
					"A process can execute by converting every virtual page into a separate processor core",
				],
				c: 0,
			},
			{
				q: "In the lecture's terminology, why is main memory called real memory?",
				a: [
					"A process's instructions must be in main memory when they are being executed",
					"A process's instructions are permanently stored in main memory after they are compiled",
					"A process's instructions are translated into real addresses before they are stored on disk",
					"A process's instructions are shared by all users through the operating-system kernel",
				],
				c: 0,
			},
			{
				q: "What does virtual memory provide from the programmer's or user's perspective?",
				a: [
					"The perception of a larger memory space than the available physical main memory",
					"The perception of a faster processor than the installed processor can provide",
					"The perception of a larger page frame than the physical memory hardware supports",
					"The perception of a separate I/O device for every process in the system",
				],
				c: 0,
			},
			{
				q: "What is the main performance reason for using a TLB?",
				a: [
					"It caches recently used page-table entries to speed up address translation",
					"It caches recently used process-control blocks to speed up context switching",
					"It caches recently used I/O requests to speed up device scheduling",
					"It caches recently used disk files to speed up long-term job admission",
				],
				c: 0,
			},
			{
				q: "Without a TLB, why can a virtual-memory reference require two physical memory accesses?",
				a: [
					"One access retrieves the page-table entry and another retrieves the requested data",
					"One access retrieves the process control block and another retrieves the program counter",
					"One access retrieves the I/O status and another retrieves the device queue entry",
					"One access retrieves the segment descriptor and another retrieves the process priority",
				],
				c: 0,
			},
			{
				q: "What is a TLB hit?",
				a: [
					"The requested page-table translation is found in the TLB",
					"The requested data block is found in the main-memory cache",
					"The requested process is found in the short-term scheduling queue",
					"The requested page is found in the secondary-storage swap area",
				],
				c: 0,
			},
			{
				q: "What is required when the TLB does not contain the requested translation?",
				a: [
					"The system accesses the page table to obtain the frame information",
					"The system accesses the process queue to obtain the process priority",
					"The system accesses the I/O queue to obtain the device transfer status",
					"The system accesses the instruction cache to obtain the process identifier",
				],
				c: 0,
			},
			{
				q: "In the TLB and cache sequence, what is combined with the frame number to form the physical address?",
				a: [
					"The original page offset",
					"The original process identifier",
					"The original segment limit",
					"The original scheduling priority",
				],
				c: 0,
			},
			{
				q: "What is the role of the main-memory cache after address translation?",
				a: [
					"It checks whether the block containing the requested word is already cached",
					"It checks whether the page-table entry containing the requested frame is already swapped out",
					"It checks whether the process containing the requested word is already in the ready queue",
					"It checks whether the I/O device containing the requested block is already assigned to the process",
				],
				c: 0,
			},
			{
				q: "If the main-memory cache does not contain the requested block, where is the requested word retrieved from in the described sequence?",
				a: [
					"Main memory",
					"The long-term scheduling queue",
					"The process control block",
					"The translation lookaside buffer",
				],
				c: 0,
			},
			{
				q: "In the slide's address terminology, what does the offset identify?",
				a: [
					"A position within a page or within a cache block, depending on the translation stage",
					"A process's position within the long-term queue or within the ready queue",
					"A device's position within the I/O system or within the interrupt table",
					"A program's position within the compiler output or within the source file",
				],
				c: 0,
			},
			{
				q: "How does segmentation organize a program's memory?",
				a: [
					"Into logical segments, often separating program and data areas",
					"Into equal-sized frames, each identified by a physical page number",
					"Into fixed-sized partitions, each assigned by the short-term scheduler",
					"Into processor quanta, each assigned to a separate program section",
				],
				c: 0,
			},
			{
				q: "Which statement about programmer visibility is associated with segmentation?",
				a: [
					"Segments are visible to the programmer as logical program divisions",
					"Segments are hidden from the programmer in the same way paging usually is",
					"Segments are visible only to the processor cache and not to the operating system",
					"Segments are visible only when a process is moved into the halted state",
				],
				c: 0,
			},
			{
				q: "Why might a program use separate code and data segments?",
				a: [
					"Program instructions and data can be organized into distinct logical regions",
					"Program instructions and data must be stored in distinct processor cores",
					"Program instructions and data must be translated using separate TLB devices",
					"Program instructions and data must be scheduled by separate long-term queues",
				],
				c: 0,
			},
			{
				q: "How can segmentation simplify the handling of growing data structures?",
				a: [
					"A data segment can be managed as a distinct logical region as its size changes",
					"A data segment can be converted into a processor time quantum as its size changes",
					"A data segment can be copied into every process control block as its size changes",
					"A data segment can be fixed permanently to one physical frame as its size changes",
				],
				c: 0,
			},
			{
				q: "What benefit can segmentation provide when a program is altered and recompiled?",
				a: [
					"Segments may be altered and recompiled independently without relinking and reloading the entire program",
					"Segments may be altered and recompiled only after every process has been swapped out of memory",
					"Segments may be altered and recompiled independently by changing the processor's physical address",
					"Segments may be altered and recompiled only after every page has been copied into the TLB",
				],
				c: 0,
			},
			{
				q: "Why does segmentation lend itself to sharing among processes?",
				a: [
					"A logical segment can be arranged so that it is shared by more than one process",
					"A logical segment can be converted into a separate processor that is shared by more than one process",
					"A logical segment can be duplicated into every I/O queue that is shared by more than one process",
					"A logical segment can be assigned a common process identifier that is shared by more than one process",
				],
				c: 0,
			},
			{
				q: "What protection-related advantage is associated with segmentation?",
				a: [
					"Distinct segments can support different access protections for different program regions",
					"Distinct segments can prevent the processor from generating logical addresses for program regions",
					"Distinct segments can ensure every process has identical access to all memory regions",
					"Distinct segments can eliminate the need for the operating system to manage process states",
				],
				c: 0,
			},
			{
				q: "What does the lecture say some systems combine with segmentation?",
				a: [
					"Paging, using both logical segments and page-based memory management",
					"Swapping, using both process queues and processor time quanta",
					"Batching, using both resident monitors and fixed processor assignments",
					"Compaction, using both I/O queues and process-control information",
				],
				c: 0,
			},
		],
		quiz4: [
			{
				q: "Which of the following is one of the main learning objectives of this lecture?",
				a: [
					"Understanding how graphics cards render images",
					"Learning how network protocols communicate",
					"Explaining compiler register allocation",
					"Designing database storage structures",
				],
				c: 2,
			},
			{
				q: "What was an important contribution of the IBM System/360?",
				a: [
					"Introducing the computer family concept",
					"Creating the first microprocessor",
					"Introducing modern cache memory",
					"Developing the first RISC architecture",
				],
				c: 0,
			},
			{
				q: "What did pipelining introduce into the instruction execution process?",
				a: [
					"Larger instruction storage",
					"Faster secondary storage",
					"Automatic memory compression",
					"Parallelism between execution stages",
				],
				c: 3,
			},
			{
				q: "Which characteristic is commonly associated with RISC processors?",
				a: [
					"Instructions that frequently access memory directly",
					"Simple instructions and register-to-register operations",
					"A large number of specialized instruction formats",
					"Complex operations handled entirely by microcode",
				],
				c: 1,
			},
			{
				q: "Which instruction-set architecture is an example of a modern RISC design?",
				a: ["x86", "CISC-64", "RISC-V", "MS-DOS"],
				c: 2,
			},
			{
				q: "Why do RISC principles remain important in modern processors?",
				a: [
					"They eliminate the need for compiler optimization",
					"They guarantee that every instruction takes one cycle",
					"They remove the need for processor caches",
					"They can simplify instruction decoding and pipeline design",
				],
				c: 3,
			},
			{
				q: "In a RISC load/store architecture, which instructions access data memory?",
				a: [
					"Load and store instructions",
					"Arithmetic and logical instructions",
					"Branch and comparison instructions",
					"All instructions access memory directly",
				],
				c: 0,
			},
			{
				q: "What was one of the main reasons for the development of CISC architectures?",
				a: [
					"To eliminate the use of high-level programming languages",
					"To reduce the number of available addressing modes",
					"To better support increasingly complex high-level languages",
					"To remove the need for hardware-based instruction execution",
				],
				c: 2,
			},
			{
				q: "What do execution characteristics help determine in processor design?",
				a: [
					"The physical size of the computer case",
					"Processor operations, operand storage, and execution sequencing",
					"The programming language used to write the operating system",
					"The amount of data stored on secondary storage",
				],
				c: 1,
			},
			{
				q: "Which type of high-level language operation is primarily associated with moving data?",
				a: [
					"Conditional statements",
					"Procedure returns",
					"Loop control",
					"Assignment statements",
				],
				c: 3,
			},
			{
				q: "What factors can affect the time required for procedure calls?",
				a: [
					"The number of parameters and the level of nesting",
					"The number of files stored on the computer",
					"The size of the processor's instruction cache alone",
					"The programming language's variable naming conventions",
				],
				c: 0,
			},
			{
				q: "What is a local variable?",
				a: [
					"A variable that is shared by every program",
					"A variable permanently stored in processor hardware",
					"A variable declared and used within a function or code block",
					"A variable that can only contain numerical values",
				],
				c: 2,
			},
			{
				q: "What makes a scalar local variable different from an array?",
				a: [
					"A scalar variable can only store text",
					"A scalar variable holds one individual value",
					"An array can only be declared outside functions",
					"An array always stores values of different types",
				],
				c: 1,
			},
			{
				q: "What does temporal locality describe?",
				a: [
					"Accessing nearby memory addresses in sequence",
					"Accessing memory only when a program starts",
					"Storing variables in consecutive memory locations",
					"Reusing recently accessed memory locations",
				],
				c: 3,
			},
			{
				q: "Which situation is an example of spatial locality?",
				a: [
					"Accessing consecutive elements of an array",
					"Repeatedly accessing the same variable in a loop",
					"Calling the same function several times",
					"Reading an instruction from a register",
				],
				c: 0,
			},
			{
				q: "How does cache memory benefit from temporal locality?",
				a: [
					"By storing every variable permanently",
					"By increasing the size of the main memory",
					"By keeping recently accessed data available for reuse",
					"By eliminating the need for processor registers",
				],
				c: 2,
			},
			{
				q: "In nested procedure calls where A calls B and B calls C, which procedure returns first?",
				a: [
					"Procedure A",
					"Procedure C",
					"Procedure B",
					"All three return simultaneously",
				],
				c: 1,
			},
			{
				q: "What is an important consideration when optimizing processor performance?",
				a: [
					"Optimizing every instruction equally",
					"Reducing the number of available registers",
					"Avoiding the use of instruction pipelines",
					"Focusing on frequently used and time-consuming features",
				],
				c: 3,
			},
			{
				q: "What is one of the main reasons RISC architectures use a large number of registers?",
				a: [
					"To reduce the number of memory references",
					"To increase the size of executable files",
					"To eliminate the need for instruction decoding",
					"To store every program instruction permanently",
				],
				c: 0,
			},
			{
				q: "What is a benefit of storing local scalar variables in registers?",
				a: [
					"It allows variables to be shared across all programs",
					"It removes the need for procedure calls",
					"It reduces the number of memory accesses",
					"It increases the available secondary storage",
				],
				c: 2,
			},
			{
				q: "What happens to register usage when a procedure call changes the current execution context?",
				a: [
					"All registers are permanently cleared",
					"Parameters and results must be handled, and previous variables may need restoration",
					"The processor switches to a different instruction set",
					"All local variables are automatically transferred to cache",
				],
				c: 1,
			},
			{
				q: "What is the main purpose of register windows?",
				a: [
					"To increase the size of main memory",
					"To store instructions before they are decoded",
					"To eliminate the use of local variables",
					"To provide different register sets for procedure calls",
				],
				c: 3,
			},
			{
				q: "Which three areas make up a register window?",
				a: [
					"Parameter, local, and temporary registers",
					"Cache, memory, and instruction registers",
					"Input, output, and control registers",
					"Global, branch, and address registers",
				],
				c: 0,
			},
			{
				q: "What is the purpose of overlapping register windows?",
				a: [
					"To allow multiple processors to share one instruction",
					"To increase the amount of available cache memory",
					"To pass parameters between procedures without moving data",
					"To permanently store local variables in main memory",
				],
				c: 2,
			},
			{
				q: "In overlapping register windows, which registers are physically shared between adjacent procedure levels?",
				a: [
					"Local registers at both levels",
					"Temporary registers at one level and parameter registers at the next",
					"Global registers and local registers",
					"Parameter registers at both levels",
				],
				c: 1,
			},
			{
				q: "What does the Current Window Pointer (CWP) identify?",
				a: [
					"The oldest procedure stored in memory",
					"The number of available processor registers",
					"The next instruction to be executed",
					"The register window of the currently active procedure",
				],
				c: 3,
			},
			{
				q: "What happens when all register windows in a circular buffer are in use?",
				a: [
					"An interrupt occurs and an older window is saved to memory",
					"The processor permanently stops executing instructions",
					"All active procedure calls are immediately cancelled",
					"The register windows are automatically expanded",
				],
				c: 0,
			},
			{
				q: "What is the purpose of a Saved Window Pointer (SWP)?",
				a: [
					"To identify the currently executing instruction",
					"To track the number of active processor cores",
					"To identify the window most recently saved in memory",
					"To determine the size of the processor cache",
				],
				c: 2,
			},
			{
				q: "What is a key difference between a large register file and cache memory?",
				a: [
					"Registers store memory blocks, while cache stores individual variables",
					"Registers use compiler assignment, while cache uses a replacement algorithm",
					"Registers are slower than cache in every processor",
					"Cache only stores local variables, while registers store instructions",
				],
				c: 1,
			},
			{
				q: "In compiler-based register optimization, what are symbolic registers used for?",
				a: [
					"Replacing the processor's physical memory",
					"Storing completed program instructions",
					"Determining the processor's clock speed",
					"Representing variables before mapping them to real registers",
				],
				c: 3,
			},
			{
				q: "What happens when a program requires more real registers than are available?",
				a: [
					"Some variables must be stored in memory",
					"The processor creates unlimited physical registers",
					"The compiler removes all unused instructions",
					"The program automatically switches to CISC",
				],
				c: 0,
			},
			{
				q: "Why is the claim that CISC makes compiler writing easier disputed?",
				a: [
					"CISC processors cannot execute high-level language programs",
					"CISC instructions always require multiple processors",
					"Complex instructions can be harder to exploit and optimize",
					"CISC architectures do not support memory addressing",
				],
				c: 2,
			},
			{
				q: "Why might CISC instructions not necessarily produce faster programs?",
				a: [
					"They cannot perform arithmetic operations",
					"Complex control and microprogrammed execution can add overhead",
					"They require every instruction to access secondary storage",
					"They eliminate the use of processor registers",
				],
				c: 1,
			},
			{
				q: "Which of the following is a typical characteristic of RISC architectures?",
				a: [
					"Many complex addressing modes",
					"Variable instruction formats",
					"Heavy reliance on microprogrammed control",
					"Fixed instruction formats and simple addressing modes",
				],
				c: 3,
			},
			{
				q: "How do modern x86 processors handle their complex instruction set?",
				a: [
					"They can decode instructions into simpler internal operations",
					"They convert all instructions into RISC-V programs",
					"They execute every instruction directly from main memory",
					"They remove complex instructions before program execution",
				],
				c: 0,
			},
			{
				q: "Which two phases are commonly used to describe the execution of a register-to-register RISC instruction?",
				a: [
					"Decode and memory access",
					"Memory and write-back",
					"Instruction fetch and execute",
					"Execute and secondary storage",
				],
				c: 2,
			},
			{
				q: "Which stage of a five-stage pipeline is responsible for interpreting an instruction?",
				a: [
					"IF (Instruction Fetch)",
					"ID (Instruction Decode)",
					"EX (Execute)",
					"WB (Write-Back)",
				],
				c: 1,
			},
			{
				q: "What is the main benefit of instruction pipelining?",
				a: [
					"It eliminates all instruction dependencies",
					"It reduces the number of instructions in a program",
					"It guarantees that every instruction finishes in one cycle",
					"It allows multiple instructions to progress through different stages simultaneously",
				],
				c: 3,
			},
			{
				q: "What is a delayed branch?",
				a: [
					"A branch that takes effect after the following instruction executes",
					"A branch that is removed before instruction decoding",
					"A branch that always executes twice",
					"A branch that waits for main memory to become empty",
				],
				c: 0,
			},
			{
				q: "What is the purpose of a delayed load?",
				a: [
					"To prevent the processor from accessing registers",
					"To execute memory operations without an instruction",
					"To allow instructions to be rearranged while a loaded value becomes available",
					"To ensure that every load instruction takes multiple clock cycles",
				],
				c: 2,
			},
			{
				q: "What is loop unrolling?",
				a: [
					"Removing every loop from a program",
					"Repeating the loop body multiple times to reduce loop overhead",
					"Moving all loop variables into main memory",
					"Executing each loop iteration on a separate processor",
				],
				c: 1,
			},
			{
				q: "What is one benefit of unrolling a loop twice?",
				a: [
					"It removes the need for conditional statements",
					"It guarantees that memory accesses are eliminated",
					"It reduces the number of available registers",
					"It reduces loop overhead and increases instruction parallelism",
				],
				c: 3,
			},
			{
				q: "What is the purpose of a NOOP instruction in delayed branch execution?",
				a: [
					"To occupy an instruction slot without performing useful work",
					"To immediately cancel the current procedure",
					"To force the processor to access main memory",
					"To repeat the previous arithmetic operation",
				],
				c: 0,
			},
			{
				q: "What is one way an optimized delayed branch can improve execution?",
				a: [
					"By removing the need for instruction fetching",
					"By increasing the number of branch instructions",
					"By placing a useful instruction in the branch delay slot",
					"By preventing the processor from executing subsequent instructions",
				],
				c: 2,
			},
			{
				q: "Which statement best summarizes the relationship between RISC and CISC in modern processors?",
				a: [
					"RISC has completely replaced CISC in modern computers",
					"Modern processors combine techniques from both design traditions",
					"CISC processors cannot use pipelining",
					"Both architectures guarantee identical performance",
				],
				c: 1,
			},
			{
				q: "What does RISC stand for?",
				a: [
					"Reduced Instruction Set Computer",
					"Rapid Integrated System Controller",
					"Register Instruction Storage Component",
					"Reduced Internal Software Configuration",
				],
				c: 0,
			},
			{
				q: "Which topic is specifically included in the learning objectives for this lecture?",
				a: [
					"Network packet routing",
					"Database indexing",
					"Graph coloring for register allocation",
					"Virtual machine installation",
				],
				c: 2,
			},
			{
				q: "What was the main purpose of separating architecture from implementation in the computer family concept?",
				a: [
					"To eliminate the need for software",
					"To allow related computers to share an architecture while differing in implementation",
					"To make every computer use identical hardware",
					"To remove the need for processor instructions",
				],
				c: 1,
			},
			{
				q: "Which processor development was introduced by Intel in 1971?",
				a: [
					"The first cache memory",
					"The first pipelined processor",
					"The IBM System/360",
					"The Intel 4004 microprocessor",
				],
				c: 3,
			},
			{
				q: "Why are regular instruction formats useful in RISC architectures?",
				a: [
					"They make instruction decoding more predictable",
					"They allow instructions to bypass the CPU",
					"They eliminate the need for registers",
					"They allow every operation to access memory directly",
				],
				c: 0,
			},
			{
				q: "Where are ARM-based processors commonly found?",
				a: [
					"Only in desktop computers",
					"Only in scientific research equipment",
					"Smartphones, tablets, laptops, and servers",
					"Exclusively in older embedded systems",
				],
				c: 2,
			},
			{
				q: "What does the open-standard nature of RISC-V mean?",
				a: [
					"Its processors must be manufactured by one company",
					"Its specifications are publicly available for implementation",
					"It can only be used in academic environments",
					"Its instruction set cannot be modified or extended",
				],
				c: 1,
			},
			{
				q: "In the example LW R1, 0(R2), what does the instruction accomplish?",
				a: [
					"Adds the values stored in R1 and R2",
					"Stores R1 into the memory location after R2",
					"Copies the contents of R2 into R1",
					"Loads a value from memory at the address calculated using R2 into R1",
				],
				c: 3,
			},
			{
				q: "What does the term semantic gap refer to in the discussion of CISC development?",
				a: [
					"The difference between high-level language operations and the instructions supported by hardware",
					"The difference between cache memory and RAM capacity",
					"The difference between processor clock speeds",
					"The difference between local and global variables",
				],
				c: 0,
			},
			{
				q: "What does execution sequencing primarily influence?",
				a: [
					"The amount of physical memory installed",
					"The number of available programming languages",
					"The processor's control and pipeline organization",
					"The storage capacity of the hard drive",
				],
				c: 2,
			},
			{
				q: "What is the primary role of a conditional statement such as IF?",
				a: [
					"Moving data between registers",
					"Controlling the sequence of program execution",
					"Allocating memory to local variables",
					"Transferring instructions to secondary storage",
				],
				c: 1,
			},
			{
				q: "Why are procedure calls considered potentially expensive operations?",
				a: [
					"They always require a new processor",
					"They permanently increase the program size",
					"They disable the processor cache",
					"They involve handling parameters, execution state, and return information",
				],
				c: 3,
			},
			{
				q: "What normally happens to a local variable when its function finishes executing?",
				a: [
					"Its lifetime ends",
					"It becomes a global variable",
					"It is permanently stored in a register",
					"It is automatically copied into every other function",
				],
				c: 0,
			},
			{
				q: "Which of these is an example of a scalar variable?",
				a: [
					"int numbers[10]",
					"float temperatures[5]",
					"char grade = 'A'",
					"int scores[20]",
				],
				c: 2,
			},
			{
				q: "A program repeatedly accesses the same memory location within a short period. Which locality principle does this demonstrate?",
				a: [
					"Spatial locality",
					"Temporal locality",
					"Sequential execution",
					"Instruction parallelism",
				],
				c: 1,
			},
			{
				q: "Why does accessing one array element make nearby elements likely to be accessed?",
				a: [
					"Array elements are always stored in processor registers",
					"The processor automatically executes every array operation twice",
					"Arrays prevent the use of random memory addresses",
					"Array elements are normally stored in consecutive memory locations",
				],
				c: 3,
			},
			{
				q: "If a processor accesses address 2000 and then accesses address 2001, which principle is being demonstrated?",
				a: [
					"Spatial locality",
					"Temporal locality",
					"Register allocation",
					"Procedure nesting",
				],
				c: 0,
			},
			{
				q: "What is the purpose of the call stack during nested procedure execution?",
				a: [
					"To permanently store all program variables",
					"To organize processor cache blocks",
					"To keep track of active procedure calls and their return order",
					"To determine which instructions access main memory",
				],
				c: 2,
			},
			{
				q: "Why might a straightforward instruction pipeline become inefficient?",
				a: [
					"It uses too many general-purpose registers",
					"Conditional branches and procedure calls can cause prefetched instructions to go unused",
					"It prevents instructions from being decoded",
					"It requires every instruction to access secondary storage",
				],
				c: 1,
			},
			{
				q: "What is the software-based approach to improving register usage?",
				a: [
					"Allowing every variable to use a separate processor",
					"Increasing the physical size of the register file",
					"Moving all variables into cache",
					"Using the compiler to allocate registers to frequently used variables",
				],
				c: 3,
			},
			{
				q: "Why is a processor register file suitable for frequently accessed operands?",
				a: [
					"It provides very fast storage close to the ALU and control unit",
					"It has greater capacity than main memory",
					"It stores all data permanently",
					"It does not require any addressing",
				],
				c: 0,
			},
			{
				q: "What must be considered when a procedure returns to its calling program?",
				a: [
					"The processor must reset its instruction set",
					"All cache blocks must be deleted",
					"The calling program's variables and results may need to be restored or passed back",
					"The entire program must be loaded again",
				],
				c: 2,
			},
			{
				q: "How does a procedure call use register windows?",
				a: [
					"It copies every register into secondary storage",
					"It switches the processor to another register set",
					"It replaces all general-purpose registers with cache",
					"It permanently increases the register count",
				],
				c: 1,
			},
			{
				q: "What is the role of temporary registers within a register window?",
				a: [
					"To store global variables permanently",
					"To hold the processor's current instruction",
					"To store all data from main memory",
					"To exchange parameters and results with the next lower procedure level",
				],
				c: 3,
			},
			{
				q: "What problem do register windows help reduce during procedure calls?",
				a: [
					"The need to save and restore registers through memory on every call",
					"The need to decode instructions",
					"The need to access the instruction cache",
					"The need to execute arithmetic operations",
				],
				c: 0,
			},
			{
				q: "In a register window system, how are parameters passed between adjacent procedures?",
				a: [
					"Through the processor's instruction cache",
					"By copying them into global memory",
					"Through overlapping temporary and parameter registers",
					"By writing them to secondary storage",
				],
				c: 2,
			},
			{
				q: "How does the Current Window Pointer help access registers?",
				a: [
					"It identifies the oldest procedure in the program",
					"It offsets register references to identify the actual physical registers",
					"It determines the number of instructions in memory",
					"It tracks the processor's clock cycle",
				],
				c: 1,
			},
			{
				q: "Why can a register window overflow interrupt occur?",
				a: [
					"The processor has executed too many arithmetic instructions",
					"The program has accessed too many cache blocks",
					"The instruction set has run out of available operations",
					"A new procedure call would overwrite a register window that must be preserved",
				],
				c: 3,
			},
			{
				q: "What happens when a saved register window needs to be used again after a procedure returns?",
				a: [
					"The saved window is restored from memory",
					"A new processor is assigned to the procedure",
					"The program skips the remaining instructions",
					"The window is permanently discarded",
				],
				c: 0,
			},
			{
				q: "How are global variables commonly handled in the compiler-based approach described in the lecture?",
				a: [
					"They are always stored in temporary registers",
					"They are placed inside the instruction cache",
					"They are allocated to memory by the compiler",
					"They are stored only in procedure call stacks",
				],
				c: 2,
			},
			{
				q: "What does a cache generally store compared with a large register file?",
				a: [
					"Only processor instructions",
					"Blocks of recently accessed memory",
					"Only variables declared inside functions",
					"Only parameters passed between procedures",
				],
				c: 1,
			},
			{
				q: "What happens when symbolic registers cannot all be mapped to available physical registers?",
				a: [
					"The processor automatically creates more physical registers",
					"The program switches to a different architecture",
					"All symbolic registers are removed",
					"Some variables must be assigned to memory",
				],
				c: 3,
			},
			{
				q: "Why is the claim that CISC produces smaller programs not always convincing?",
				a: [
					"A shorter symbolic instruction does not necessarily require fewer encoded bits",
					"CISC programs cannot contain arithmetic instructions",
					"CISC instructions always require more memory than entire programs",
					"CISC processors do not support instruction encoding",
				],
				c: 0,
			},
			{
				q: "What is one possible disadvantage of using a large microprogram control store?",
				a: [
					"It prevents the processor from using registers",
					"It removes the need for instruction decoding",
					"It can increase the complexity and execution overhead of instruction control",
					"It prevents the processor from executing simple instructions",
				],
				c: 2,
			},
			{
				q: "Which statement about RISC instruction formats is correct?",
				a: [
					"They require many different variable-length formats",
					"They commonly use fixed and relatively simple instruction formats",
					"They only support instructions involving memory",
					"They require every operation to use microcode",
				],
				c: 1,
			},
			{
				q: "What is the relationship between ARM and x86 in the modern architecture comparison?",
				a: [
					"Both use identical instruction sets",
					"ARM is a CISC architecture and x86 is a RISC architecture",
					"Both are exclusively used in mobile devices",
					"ARM is associated with RISC, while x86 is associated with CISC",
				],
				c: 3,
			},
			{
				q: "During the execution of a RISC load instruction, what occurs in the memory stage?",
				a: [
					"Data is transferred between memory and a register",
					"The instruction is translated into machine code",
					"The processor calculates the next branch destination",
					"The instruction is permanently stored in cache",
				],
				c: 0,
			},
			{
				q: "Which stage of a five-stage pipeline performs the actual arithmetic or logical operation?",
				a: ["IF", "ID", "EX", "MEM"],
				c: 2,
			},
			{
				q: "What is a possible disadvantage of pipelining?",
				a: [
					"Instructions can no longer execute in parallel",
					"Dependencies and branches can introduce execution hazards",
					"The processor must execute instructions one at a time",
					"It prevents the use of general-purpose registers",
				],
				c: 1,
			},
			{
				q: "What is the purpose of rearranging instructions during delayed load optimization?",
				a: [
					"To increase the number of memory operations",
					"To eliminate the instruction fetch stage",
					"To force the processor to wait after every instruction",
					"To perform useful work while the loaded value is becoming available",
				],
				c: 3,
			},
			{
				q: "How can loop unrolling improve register and data cache locality?",
				a: [
					"By allowing values to be reused across multiple loop operations",
					"By preventing the processor from accessing array elements",
					"By removing all variables from the loop",
					"By moving every array element into secondary storage",
				],
				c: 0,
			},
			{
				q: "In the delayed branch example, what is the purpose of placing a NOOP after a branch?",
				a: [
					"To calculate the branch destination",
					"To load the next instruction into a register",
					"To fill the delay slot when no useful instruction can be placed there",
					"To execute the branch instruction a second time",
				],
				c: 2,
			},
			{
				q: "What is the main idea demonstrated by the final summary slide?",
				a: [
					"RISC processors always outperform CISC processors",
					"Processor performance depends on architecture, implementation, compiler optimization, and workload",
					"Modern processors no longer require instruction pipelines",
					"Compiler optimization has little effect on processor performance",
				],
				c: 1,
			},
		],
		finalExam: {
			OperatingSystemSupport: [
				// Slide 1 - Operating System Support
				{
					q: "Which assessment of this statement is correct?",
					a: ["The operating system is responsible for managing resources and supporting program execution.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 2 - Learning Objectives
				{
					q: "Which of the following is a memory management concept covered in this lecture?",
					a: [
						"Database indexing",
						"Network routing",
						"Paging and page tables",
						"Compiler optimization",
					],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The lecture includes understanding process states, the process control block, and context switching.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 3 - Objectives and Functions
				{
					q: "What are the two primary objectives of an operating system listed on this slide?",
					a: [
						"Security and portability",
						"Convenience and efficiency",
						"Speed and compatibility",
						"Reliability and scalability",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Convenience refers to making the computer easier to use.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 4 - Layers and Views of a Computer System
				{
					q: "Which layer sits directly above computer hardware in the illustrated system?",
					a: [
						"Application programs",
						"Utilities",
						"Operating system",
						"End-user interface",
					],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Application programs are shown as a layer between utilities and the end user.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 5 - Operating System Services
				{
					q: "Which of the following is identified as an operating system service?",
					a: [
						"Designing application interfaces",
						"Creating programming languages",
						"Controlled access to files",
						"Manufacturing hardware components",
					],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Error detection and response are among the services provided by an operating system.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 6 - System Calls and User/Kernel Mode
				{
					q: "How do applications request operating-system services?",
					a: [
						"Through system calls",
						"Through direct memory replacement",
						"Through compiler instructions",
						"Through hardware installation",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["User and kernel execution modes help protect the operating system from unauthorized operations.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 7 - O/S as a Resource Manager
				{
					q: "What is the kernel, as described on this slide?",
					a: [
						"A storage device for user files",
						"The portion containing frequently used OS functions",
						"A program that replaces the processor",
						"A section reserved exclusively for applications",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The operating system determines how much processor time is devoted to particular user programs.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 8 - Types of Operating System
				{
					q: "Which operating system type is associated with multitasking?",
					a: [
						"Single-program system",
						"Batch-only system",
						"Multiprogramming system",
						"Hardware-only system",
					],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Interactive and batch systems are both included in the operating system types listed on this slide.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 9 - Early Systems (History)
				{
					q: "What was a major scheduling problem in early computer systems?",
					a: [
						"Users reserved processor time using sign-up sheets",
						"The OS assigned every job a separate processor",
						"Programs were automatically scheduled by a monitor",
						"Users could execute unlimited jobs simultaneously",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Early computer systems in the late 1940s to mid-1950s generally operated without an operating system.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 10 - Simple Batch Systems (History)
				{
					q: "What was the role of the resident monitor in a simple batch system?",
					a: [
						"Compile every program while it was running",
						"Control the sequence of jobs in a batch",
						"Allow users to directly control hardware",
						"Allocate separate processors to every job",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["After a job finishes, control returns to the monitor so it can read the next job.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 11 - Memory Layout for Resident Monitor
				{
					q: "Why was a timer a desirable hardware feature for a resident monitor?",
					a: [
						"To increase available memory",
						"To prevent a job from monopolizing the system",
						"To automatically compile user programs",
						"To eliminate the need for interrupts",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Privileged instructions, such as I/O operations, were intended to be executed only by the monitor.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 12 - Multi-programmed Batch Systems
				{
					q: "Why was processor utilization poor in a single-program system?",
					a: [
						"The processor waited while slow I/O operations completed",
						"The operating system used every available memory location",
						"Multiple programs competed for the same processor",
						"The processor could not execute arithmetic instructions",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The example on this slide indicates that the computer spends over 96% of its time waiting for I/O devices.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 13 - Multi-Programming with Two Programs
				{
					q: "What happens when one program in a multiprogramming system must wait for I/O?",
					a: [
						"The operating system shuts down the processor",
						"The processor switches to another program",
						"The waiting program is permanently removed",
						"The processor remains idle until the I/O finishes",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Multiprogramming with two programs requires enough memory to hold the operating system and both user programs.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 14 - Multi-Programming with Three Programs
				{
					q: "What central modern operating-system concept is highlighted by multiprogramming with three programs?",
					a: [
						"Virtualization",
						"Multitasking",
						"Disk partitioning",
						"Memory compaction",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Multiprogramming allows the processor to switch between programs rather than waiting for one program to finish all its operations.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 15 - Utilization
				{
					q: "What is a major benefit of multiprogramming illustrated by the utilization diagrams?",
					a: [
						"Reducing the need for main memory",
						"Eliminating all I/O operations",
						"Improving resource utilization by overlapping activity",
						"Allowing only one process to occupy memory",
					],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Multiprogramming can improve processor utilization by allowing another job to execute while one job waits for I/O.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 16 - Time Sharing Systems
				{
					q: "What distinguishes a time-sharing system?",
					a: [
						"Each user receives a dedicated physical processor",
						"The processor's time is shared among multiple users",
						"Only batch jobs are allowed to execute",
						"Users must wait for all other programs to finish",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["In a time-sharing system, the operating system interleaves user programs in short bursts or quanta of computation.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 17 - Scheduling
				{
					q: "Which scheduling type decides which available process will execute on the processor next?",
					a: [
						"Long-term scheduling",
						"Medium-term scheduling",
						"Short-term scheduling",
						"I/O scheduling",
					],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["I/O scheduling determines which pending I/O request will be handled by an available I/O device.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 18 - Long Term Scheduling
				{
					q: "What does the long-term scheduler primarily control?",
					a: [
						"The degree of multiprogramming",
						"The order of individual CPU instructions",
						"The allocation of cache blocks",
						"The order of memory addresses",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Once a job is submitted, it becomes a process for the short-term scheduler or a swapped-out job for the medium-term scheduler.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 19 - Medium Term Scheduling
				{
					q: "What operating-system function is closely associated with medium-term scheduling?",
					a: [
						"Instruction decoding",
						"Swapping processes in and out",
						"Selecting the next CPU instruction",
						"Managing application file formats",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Medium-term scheduling can involve memory management when virtual memory is not available.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 20 - Short Term Scheduler
				{
					q: "Why does the short-term scheduler execute more frequently than the long-term scheduler?",
					a: [
						"It makes fine-grained decisions about which process runs next",
						"It determines which programs users are allowed to install",
						"It controls when new jobs enter the system",
						"It manages the entire swapping function",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The short-term scheduler is also called the dispatcher on this slide.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 21 - Five State Process Model
				{
					q: "In the five-state process model, which state describes a process waiting for a resource such as I/O?",
					a: ["New", "Ready", "Running", "Waiting"],
					c: 3,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["A process in the ready state is waiting for access to the processor rather than waiting for an I/O resource.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 22 - Process Control Block
				{
					q: "Which process control block field stores the address of the next instruction to execute?",
					a: [
						"Priority",
						"Program counter",
						"Memory pointers",
						"Accounting information",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The process control block can contain I/O status information and accounting information.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 23 - Scheduling Example
				{
					q: "Which assessment of this statement is correct?",
					a: ["When process B is selected, its saved context data are restored so execution can continue where it left off.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 24 - Key Elements of O/S for multiprogramming
				{
					q: "What does the short-term queue contain?",
					a: [
						"All jobs stored on disk",
						"Processes waiting for I/O devices",
						"Processes in the ready state",
						"Completed processes awaiting deletion",
					],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The slide identifies round-robin scheduling and priority levels as possible ways to select processes from the short-term queue.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 25 - Process Scheduling
				{
					q: "Where is a process request placed before it becomes a ready process?",
					a: [
						"The I/O queue",
						"The long-term queue",
						"The short-term queue",
						"The halted queue",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The processor alternates between executing operating-system instructions and executing user processes.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 26 - Operating Systems on Multicore Processors
				{
					q: "What is one responsibility of an operating system on a multicore processor?",
					a: [
						"Scheduling runnable threads across multiple CPU cores",
						"Assigning every process its own physical memory chip",
						"Preventing all threads from executing simultaneously",
						"Removing synchronization between shared resources",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The operating system must manage the trade-off between parallel execution and shared-resource contention.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 27 - Memory Management
				{
					q: "How is memory divided in a uniprogramming system?",
					a: [
						"Into a section for the OS and a section for one executing program",
						"Into equal sections for multiple active processes",
						"Entirely between the operating system and disk cache",
						"Into separate sections for every available CPU core",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["In a multiprogramming system, the user portion of memory is subdivided and shared among active processes.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 28 - Swapping
				{
					q: "What problem does swapping help address?",
					a: [
						"The processor's inability to execute multiple instructions",
						"CPU idle time caused by slow I/O operations",
						"The lack of privileged instructions",
						"The inability to store files on disk",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Increasing main memory is presented as a possible solution, although it is expensive and can lead to larger programs.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 29 - What is Swapping?
				{
					q: "Where are processes in the long-term queue stored in the swapping model?",
					a: [
						"In CPU registers",
						"In the processor cache",
						"On disk",
						"In the I/O controller",
					],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["If all processes in main memory are blocked, the system may swap out a blocked process and bring in a ready one.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 30 - Partitioning
				{
					q: "In fixed-sized partitioning, how is a process assigned to a partition according to the slide?",
					a: [
						"It is placed in the largest available partition",
						"It is fitted into the smallest partition that can hold it",
						"It is divided equally across every partition",
						"It is always assigned the first available partition",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["A process requiring 3 MB placed in a 4 MB partition leaves 1 MB of wasted memory.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 31 - Fixed Partitioning
				{
					q: "What is a characteristic of fixed partitioning illustrated on this slide?",
					a: [
						"Memory is divided into predefined sections",
						"Each process receives exactly its requested memory size",
						"Partitions are continuously resized during execution",
						"Processes are stored only in disk-based queues",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 32 - Variable Sized Partitions (1)
				{
					q: "How much memory is initially allocated to a process under variable-sized partitioning?",
					a: [
						"A fixed amount determined at system startup",
						"Exactly the amount required by the process",
						"The entire remaining user memory area",
						"An amount equal to the largest available partition",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Variable-sized partitioning can leave a small unused space at the end of memory.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 33 - Variable Sized Partitions (2)
				{
					q: "What is compaction intended to accomplish?",
					a: [
						"Move processes to disk permanently",
						"Combine scattered free spaces into one larger free block",
						"Divide large processes into smaller instructions",
						"Increase the number of fixed-size partitions",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Joining adjacent free spaces is one solution to the fragmentation caused by variable-sized partitions.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 34 - Effect of Dynamic Partitioning
				{
					q: "What memory-management problem can develop as variable-sized partitions are repeatedly allocated and released?",
					a: [
						"Fragmentation",
						"Instruction pipelining",
						"Register overflow",
						"Cache coherence",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Dynamic partitioning can result in scattered free spaces between allocated memory regions.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 35 - Relocation
				{
					q: "How does the processor convert a logical address into a physical address in the relocation method described?",
					a: [
						"By multiplying the logical address by the process size",
						"By adding the process's base address to the logical address",
						"By subtracting the memory size from the logical address",
						"By replacing the logical address with a page number",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 36 - Logical and Physical Addresses…
				{
					q: "Which component translates logical addresses into physical addresses?",
					a: [
						"The I/O controller",
						"The process scheduler",
						"The Memory Management Unit",
						"The instruction decoder",
					],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["A physical address identifies the actual location of data in the computer's main memory.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 37 - Paging
				{
					q: "What are the equal-sized chunks of physical memory called in paging?",
					a: ["Pages", "Page frames", "Segments", "Partitions"],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 38 - Allocation of Free Frames
				{
					q: "What does the operating system maintain to support the allocation of page frames?",
					a: [
						"A list of free frames",
						"A list of unused CPU registers",
						"A queue of completed instructions",
						"A table of available I/O commands",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Paging allows a process's pages to be placed in non-contiguous physical page frames.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 39 - Logical and Physical Addresses - Paging
				{
					q: "Which assessment of this statement is correct?",
					a: ["The page table identifies the physical frame location associated with each page of a process.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 40 - Virtual Memory
				{
					q: "What is demand paging?",
					a: [
						"Loading every page of a process before execution",
						"Bringing pages into memory as they are required",
						"Dividing physical memory into variable-sized partitions",
						"Keeping all processes permanently on disk",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["A page fault occurs when a required page is not currently in memory.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 41 - Thrashing
				{
					q: "What happens during thrashing?",
					a: [
						"The processor spends most of its time swapping pages instead of executing instructions",
						"The operating system permanently disables virtual memory",
						"The processor executes every process without interruption",
						"The memory manager stops replacing pages",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Reducing the number of running processes is listed as one possible solution to thrashing.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 42 - Bonus
				{
					q: "Why can virtual memory allow a process larger than available physical memory to run?",
					a: [
						"The entire process is copied into processor registers",
						"Only the pages currently required need to be in main memory",
						"The operating system automatically increases physical RAM",
						"All process instructions are executed directly from the disk",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Virtual memory provides the user with the perception of a larger memory space than the available physical main memory.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 43 - Translation Lookaside Buffer
				{
					q: "What problem does the Translation Lookaside Buffer help reduce?",
					a: [
						"Repeated page-table memory accesses during address translation",
						"The amount of disk space required for program files",
						"The number of processes waiting for I/O",
						"The need to store instructions in main memory",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The TLB is a special cache that stores recently used page-table entries.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 44 - TLB Operation
				{
					q: "What does the processor check first when using the TLB for address translation?",
					a: [
						"Whether the required page-table entry is in the TLB",
						"Whether the process has completed execution",
						"Whether the corresponding disk block is empty",
						"Whether the CPU cache contains the entire process",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["A TLB is used to make address translation more efficient by caching recent page-table entries.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 45 - TLB and Cache Operation
				{
					q: "After a physical address has been generated, what does the memory system consult to check whether the required block is present?",
					a: [
						"The long-term queue",
						"The process control block",
						"The main memory cache",
						"The I/O scheduling queue",
					],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["If the required page-table entry is not present in the TLB, it must be accessed from the page table.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 46 - Segmentation
				{
					q: "How does segmentation differ from paging in terms of programmer visibility?",
					a: [
						"Segmentation is visible to the programmer, while paging usually is not",
						"Paging is visible to the programmer, while segmentation usually is not",
						"Both are always visible to the programmer",
						"Neither is ever visible to the programmer",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Segmentation commonly allocates different segments to a program and its data.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 47 - Advantages of Segmentation
				{
					q: "Which is an advantage of segmentation identified on this slide?",
					a: [
						"It prevents programs from sharing memory",
						"It simplifies the handling of growing data structures",
						"It requires every program to occupy contiguous physical memory",
						"It eliminates the need for memory protection",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Segmentation can support sharing and protection, and some systems combine it with paging.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 48 - Operating Systems, Virtual Machines and Containers
				{
					q: "What role does a hypervisor play in a virtualized environment?",
					a: [
						"It allows multiple virtual machines to share hardware",
						"It replaces the operating system kernel in every container",
						"It assigns every application a separate physical computer",
						"It prevents multiple operating systems from using one machine",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Containers isolate applications while sharing the host operating system kernel.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 49 - Summary
				{
					q: "What mechanism caches recently used virtual-to-physical address translations?",
					a: [
						"The process control block",
						"The TLB",
						"The long-term scheduler",
						"The I/O controller",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Thrashing occurs when paging activity overwhelms useful processing work.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},
			],
			instructionPipelining: [
				// Slide 2 - Learning Objectives
				{
					q: "Which assessment of this statement is correct?",
					a: ["Instruction pipelining improves potential CPU throughput by overlapping instruction execution.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 3 - CPU Functions
				{
					q: "Which of the following is NOT a basic CPU function?",
					a: [
						"Fetching instructions from memory",
						"Interpreting instructions and their operations into readable code",
						"Translating high-level source code into machine code",
						"Processing data and writing the results",
					],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The CPU is responsible for fetching instructions, interpreting them, processing data, and writing results.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 4 - Instruction Cycle State Diagram
				{
					q: "Which operation generally follows instruction operation decoding?",
					a: [
						"Checking whether an interrupt request is pending",
						"Calculating the effective address of an operand",
						"Writing the instruction result to its destination",
						"Fetching the next instruction from the program counter",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Instruction decoding generally occurs before the processor calculates operand addresses.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 5 - Pipelining
				{
					q: "What is the central concept behind instruction pipelining?",
					a: [
						"Completing each instruction before fetching another",
						"Executing multiple instructions using the same stage",
						"Overlapping different stages of multiple instructions",
						"Dividing instructions into smaller machine operations",
					],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Instruction pipelining allows different instruction operations to overlap.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 6 - Classic Five-Stage Instruction Pipeline
				{
					q: "Which assessment of this statement is correct?",
					a: ["The ID stage performs instruction decoding and register reading.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 7 - Two Stage Instruction Pipeline
				{
					q: "What is instruction prefetch?",
					a: [
						"Executing an instruction before its operands are available",
						"Fetching and buffering another instruction during execution",
						"Decoding several instructions before selecting one",
						"Writing instruction results while accessing memory",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 8 - Timing Diagram for Instruction Pipeline Operation
				{
					q: "What is the primary responsibility of the CO stage?",
					a: [
						"Determining the instruction opcode and operand specifiers",
						"Calculating the effective addresses of source operands",
						"Retrieving operand values from memory locations",
						"Performing the operation and storing its result",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The FO stage retrieves operands from memory, but operands already stored in registers do not need to be fetched.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 9 - Effect of a Conditional Branch
				{
					q: "Which assessment of this statement is correct?",
					a: ["When a branch is taken, instructions that are no longer useful may need to be flushed from the pipeline.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 10 - Six Stage Instruction Pipeline
				{
					q: "Which stage determines whether an unconditional branch should update the program counter?",
					a: [
						"Calculate Operands",
						"Fetch Instruction",
						"Branch decision",
						"Write Operands",
					],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["A six-stage pipeline includes stages for calculating operands, fetching operands, and writing operands.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 11 - Alternative Pipeline Depiction
				{
					q: "In the branch example, which instructions are flushed when I3 branches to I15?",
					a: [
						"I1 through I3, which have already entered execution",
						"I4 through I7, which are no longer on the correct path",
						"I8 through I11, which have not yet entered execution",
						"I12 through I15, which follow the branch destination",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["In the alternative pipeline diagram, time progresses vertically down the figure.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 12 - Speedup Factors with Instruction Pipelining
				{
					q: "What is the theoretical maximum speedup of an ideal pipeline with k stages?",
					a: [
						"A speedup approaching the number of pipeline stages",
						"A speedup approaching half the number of stages",
						"A speedup approaching the number of instructions executed",
						"A speedup approaching twice the number of stages",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 13 - Calculating Pipeline Performance
				{
					q: "Which formula represents CPU execution time?",
					a: [
						"Instruction count × clock cycle time ÷ CPI",
						"Instruction count ÷ CPI × clock cycle time",
						"Instruction count × CPI × clock cycle time",
						"Instruction count × CPI ÷ clock cycle time",
					],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["CPU execution time can be calculated using instruction count, CPI, and clock cycle time.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 14 - Calculating Pipeline Performance
				{
					q: "What is the primary performance benefit of instruction pipelining?",
					a: [
						"Reducing the number of stages each instruction must pass through",
						"Increasing the number of instructions completed over time",
						"Reducing the clock cycles required by every individual instruction",
						"Eliminating dependencies between instructions during execution",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 15 - Sequential Versus Pipelined Execution
				{
					q: "How many clock cycles are required to execute five instructions sequentially using five stages per instruction?",
					a: [
						"9 cycles, including the pipeline filling and draining periods",
						"15 cycles, accounting for three stages per instruction",
						"20 cycles, excluding the final write-back operations",
						"25 cycles, completing all five stages for each instruction",
					],
					c: 3,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["In sequential execution, each instruction completes all five stages before the next instruction begins.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 16 - Pipelined Execution
				{
					q: "What is the formula for the ideal execution time of a pipeline with k stages and n instructions?",
					a: [
						"k × n clock cycles",
						"k + n - 1 clock cycles",
						"k + n clock cycles",
						"k × n - 1 clock cycles",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["An ideal pipeline executing five instructions across five stages requires nine clock cycles.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 17 - Compare the Results
				{
					q: "What is the approximate speedup when sequential execution takes 25 cycles and pipelined execution takes 9 cycles?",
					a: [
						"Approximately 2.27 times faster",
						"Approximately 2.50 times faster",
						"Approximately 2.78 times faster",
						"Approximately 3.00 times faster",
					],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["In the five-instruction example, pipelining takes approximately 36% of the sequential execution time.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 18 - What Happens When Stalls Occur?
				{
					q: "If a pipeline originally requires 9 cycles and experiences 2 additional stall cycles, how long does execution take?",
					a: [
						"7 cycles, because two cycles are overlapped",
						"9 cycles, because stalls do not affect completion time",
						"11 cycles, because the two stalls extend execution",
						"18 cycles, because each instruction requires additional cycles",
					],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["In the five-instruction example, two additional stall cycles reduce the speedup from approximately 2.78 to 2.27.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 19 - Key Takeaway
				{
					q: "What is the difference between latency and throughput?",
					a: [
						"Latency measures completion rate, while throughput measures individual completion time",
						"Latency measures individual completion time, while throughput measures completion rate",
						"Latency measures pipeline depth, while throughput measures clock frequency",
						"Latency measures instruction count, while throughput measures execution stages",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Pipelining primarily improves throughput rather than necessarily reducing individual instruction latency.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 20 - Pipeline Hazards
				{
					q: "Which of the following is NOT one of the three main types of pipeline hazards?",
					a: [
						"Structural hazard",
						"Data hazard",
						"Control hazard",
						"Arithmetic hazard",
					],
					c: 3,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["A pipeline bubble refers to a temporary stall or delay in the pipeline.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 21 - Resource (Structural) Hazards
				{
					q: "What causes a resource hazard?",
					a: [
						"Two instructions require the same hardware resource simultaneously",
						"Two instructions require the same register at different times",
						"A branch instruction changes the expected execution sequence",
						"An instruction requires data that has not yet been calculated",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Resource hazards arise from hardware limitations rather than dependencies between instruction results.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 22 - Resource Hazards
				{
					q: "Which solution can help prevent an instruction fetch and data load from competing for one memory port?",
					a: [
						"Using separate instruction and data caches",
						"Using additional registers for instruction buffering",
						"Using branch prediction to anticipate memory accesses",
						"Using forwarding to transfer results between instructions",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Providing multiple execution units or additional memory ports can help reduce resource hazards.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 23 - Data Hazards
				{
					q: "In the ADD EAX, EBX followed by SUB ECX, EAX example, what causes the data hazard?",
					a: [
						"Both instructions attempt to modify the same destination register",
						"SUB requires the updated EAX value before ADD writes it back",
						"ADD requires a memory value that SUB has not retrieved",
						"Both instructions compete for the same execution unit",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["A data hazard can occur when a succeeding instruction needs an operand value that a preceding instruction has not yet updated.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 24 - Data Hazard Diagram
				{
					q: "In the ADD EAX, EBX followed by SUB ECX, EAX example, how many clock cycles must the pipeline stall according to the lecture?",
					a: [
						"Zero cycles, because both instructions use different operations",
						"One cycle, because the result is available during execution",
						"Two cycles, because SUB requires the updated register value",
						"Three cycles, because ADD must complete every pipeline stage",
					],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["In the diagram, the dependent SUB instruction must wait because the ADD result is not immediately available.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 25 - How Processors Handle Data Hazards
				{
					q: "What is forwarding, also called bypassing?",
					a: [
						"Sending a result directly to a dependent instruction before register write-back",
						"Delaying an instruction until its required register value becomes available",
						"Rearranging independent instructions to prevent operand dependencies",
						"Discarding instructions that use values from an incorrect branch",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Compiler scheduling can reduce stalls by placing independent instructions between dependent instructions.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 26 - Example A: Forwarding Avoids a Stall
				{
					q: "In the ADD R1, R2, R3 followed by SUB R4, R1, R5 example, which data hazard occurs?",
					a: [
						"Write After Read (WAR), because R1 is read before it is modified",
						"Write After Write (WAW), because both instructions produce results",
						"Read After Write (RAW), because SUB requires the new value of R1",
						"Structural hazard, because both instructions require the same unit",
					],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Forwarding allows the SUB instruction to receive the ADD result directly without waiting for normal register write-back.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 27 - Example B: Load-Use Dependency
				{
					q: "Why can the ADD instruction following LW R1, 0(R2) require a stall?",
					a: [
						"The load instruction cannot calculate its address until write-back",
						"The loaded value becomes available after the dependent EX stage needs it",
						"The ADD instruction must finish before the load can access memory",
						"The register file cannot provide values to consecutive instructions",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["In the load-use example, ID* represents an additional cycle where the ADD instruction is held in decode.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 28 - Why Is a Stall Necessary?
				{
					q: "At which stage does the LW instruction retrieve the required data from memory?",
					a: [
						"Instruction Fetch (IF)",
						"Instruction Decode (ID)",
						"Execute (EX)",
						"Memory Access (MEM)",
					],
					c: 3,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["With the usual five-stage pipeline assumptions, an immediate load-use dependency generally requires one stall even when forwarding is available.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 29 - Comparison
				{
					q: "Which technique delays execution until the required input becomes available?",
					a: [
						"Forwarding, by transferring results between pipeline stages",
						"Stalling, by temporarily preventing an instruction from advancing",
						"Compiler scheduling, by changing the order of independent instructions",
						"Branch prediction, by anticipating the outcome of conditional branches",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 30 - Types of Data Hazard
				{
					q: "Which data hazard occurs when a succeeding instruction writes to a location before a preceding instruction has read it?",
					a: [
						"Read After Write (RAW), also called a true dependency",
						"Write After Read (WAR), also called an antidependency",
						"Write After Write (WAW), also called an output dependency",
						"Structural hazard, caused by competing hardware resources",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["A WAW hazard occurs when two instructions write to the same location in the reverse order intended by the original sequence.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 31 - Resource Hazard Diagram
				{
					q: "In the resource hazard diagram, what happens when I1 accesses a source operand in memory and causes a resource conflict?",
					a: [
						"I2 is flushed because its instruction address becomes invalid",
						"I3 experiences an idle cycle before beginning its next stage",
						"I4 skips its decode stage to compensate for the conflict",
						"I1 repeats its fetch stage before continuing execution",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["A resource conflict can cause an instruction to wait before entering its next pipeline stage.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 32 - Control Hazard
				{
					q: "What is another name for a control hazard?",
					a: [
						"Structural hazard",
						"Branch hazard",
						"Data dependency",
						"Execution hazard",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["A control hazard can cause instructions to enter the pipeline that must later be discarded.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 33 - Branch Prediction
				{
					q: "What is the main goal of branch prediction?",
					a: [
						"Preventing conditional branches from changing instruction order",
						"Keeping the pipeline active by predicting branch outcomes",
						"Allowing branch instructions to bypass the decode stage",
						"Eliminating the need to calculate branch destination addresses",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Dynamic branch prediction uses past branch outcomes to help predict future outcomes.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 34 - Modern Dynamic Branch Prediction
				{
					q: "How many states does a two-bit saturating-counter branch predictor use?",
					a: [
						"Two states, representing taken and not taken",
						"Three states, representing weak and strong predictions",
						"Four states, representing strong and weak predictions for both outcomes",
						"Eight states, representing every possible branch history",
					],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 35 - From Pipelining to Superscalar Execution
				{
					q: "What is the main difference between pipelining and superscalar execution?",
					a: [
						"Pipelining overlaps instruction stages, while superscalar issues multiple instructions per cycle",
						"Pipelining issues multiple instructions per cycle, while superscalar overlaps stages",
						"Pipelining uses multiple execution units, while superscalar uses a single execution unit",
						"Pipelining executes instructions sequentially, while superscalar eliminates dependencies",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Superscalar processors can issue multiple instructions during a single clock cycle.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 36 - Summary
				{
					q: "Which combination of techniques can modern processors use to exploit instruction-level parallelism?",
					a: [
						"Instruction buffering, sequential execution, and register allocation",
						"Dynamic branch prediction, speculative execution, and superscalar execution",
						"Forwarding, pipeline flushing, and instruction serialization",
						"Memory interleaving, operand fetching, and sequential scheduling",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Actual pipeline performance can be limited by dependencies, resource conflicts, and incorrect branch predictions.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},
			],
			RISC: [
				// Slide 2 - Learning Objectives
				{
					q: "Which of the following is one of the main learning objectives of this lecture?",
					a: [
						"Understanding how graphics cards render images",
						"Learning how network protocols communicate",
						"Explaining compiler register allocation",
						"Designing database storage structures",
					],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["One of the learning objectives is to explain how compiler optimization can improve register usage.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 3 - Major Advances in Computers (1)
				{
					q: "What was an important contribution of the IBM System/360?",
					a: [
						"Introducing the computer family concept",
						"Creating the first microprocessor",
						"Introducing modern cache memory",
						"Developing the first RISC architecture",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The IBM System/360 helped establish the idea of separating architecture from implementation.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 4 - Major Advances in Computers (2)
				{
					q: "Which processor development was introduced by Intel in 1971?",
					a: [
						"The first cache memory",
						"The first pipelined processor",
						"The IBM System/360",
						"The Intel 4004 microprocessor",
					],
					c: 3,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Pipelining introduced parallelism into the instruction fetch and execute process.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 5 - The Next Step: RISC
				{
					q: "Which characteristic is commonly associated with RISC processors?",
					a: [
						"Instructions that frequently access memory directly",
						"Simple instructions and register-to-register operations",
						"A large number of specialized instruction formats",
						"Complex operations handled entirely by microcode",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["RISC emphasizes simplicity and regularity, but does not guarantee that every instruction takes exactly one clock cycle.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 6 - RISC in Modern Processors
				{
					q: "Which instruction-set architecture is an example of a modern RISC design?",
					a: ["x86", "CISC-64", "RISC-V", "MS-DOS"],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 7 - Why RISC Remains Important
				{
					q: "Why do RISC principles remain important in modern processors?",
					a: [
						"They eliminate the need for compiler optimization",
						"They guarantee that every instruction takes one cycle",
						"They remove the need for processor caches",
						"They can simplify instruction decoding and pipeline design",
					],
					c: 3,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["RISC-V is an open-standard instruction-set architecture whose specifications are publicly available for implementation.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 8 - Load/Store Architecture: A Simple Example
				{
					q: "In a RISC load/store architecture, which instructions access data memory?",
					a: [
						"Load and store instructions",
						"Arithmetic and logical instructions",
						"Branch and comparison instructions",
						"All instructions access memory directly",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["In a load/store architecture, arithmetic and logical operations generally operate on values held in registers.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 9 - Driving Force for CISC
				{
					q: "What was one of the main reasons for the development of CISC architectures?",
					a: [
						"To eliminate the use of high-level programming languages",
						"To reduce the number of available addressing modes",
						"To better support increasingly complex high-level languages",
						"To remove the need for hardware-based instruction execution",
					],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The semantic gap describes differences between high-level language operations and the instructions supported by hardware.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 10 - Execution Characteristics
				{
					q: "What do execution characteristics help determine in processor design?",
					a: [
						"The physical size of the computer case",
						"Processor operations, operand storage, and execution sequencing",
						"The programming language used to write the operating system",
						"The amount of data stored on secondary storage",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Execution sequencing influences the organization of processor control and instruction pipelines.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 11 - Operations
				{
					q: "Which type of high-level language operation is primarily associated with moving data?",
					a: [
						"Conditional statements",
						"Procedure returns",
						"Loop control",
						"Assignment statements",
					],
					c: 3,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Conditional statements such as IF and LOOP are primarily associated with controlling program execution sequence.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 12 - Procedure Calls
				{
					q: "What factors can affect the time required for procedure calls?",
					a: [
						"The number of parameters and the level of nesting",
						"The number of files stored on the computer",
						"The size of the processor's instruction cache alone",
						"The programming language's variable naming conventions",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The cost of procedure calls can be affected by how many parameters are passed and how deeply calls are nested.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 13 - What Are Local Variables?
				{
					q: "What is a local variable?",
					a: [
						"A variable that is shared by every program",
						"A variable permanently stored in processor hardware",
						"A variable declared and used within a function or code block",
						"A variable that can only contain numerical values",
					],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Local variables normally cease to exist when the function or block in which they are declared finishes executing.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 14 - What Are Scalar Local Variables?
				{
					q: "What makes a scalar local variable different from an array?",
					a: [
						"A scalar variable can only store text",
						"A scalar variable holds one individual value",
						"An array can only be declared outside functions",
						"An array always stores values of different types",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 15 - What Is Locality of Reference?
				{
					q: "What does temporal locality describe?",
					a: [
						"Accessing nearby memory addresses in sequence",
						"Accessing memory only when a program starts",
						"Storing variables in consecutive memory locations",
						"Reusing recently accessed memory locations",
					],
					c: 3,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Repeatedly accessing the same variable inside a loop is an example of temporal locality.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 16 - Spatial Locality
				{
					q: "Which situation is an example of spatial locality?",
					a: [
						"Accessing consecutive elements of an array",
						"Repeatedly accessing the same variable in a loop",
						"Calling the same function several times",
						"Reading an instruction from a register",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Spatial locality describes the tendency to access nearby memory locations within a short period of time.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 17 - Locality and Cache Memory
				{
					q: "How does cache memory benefit from temporal locality?",
					a: [
						"By storing every variable permanently",
						"By increasing the size of the main memory",
						"By keeping recently accessed data available for reuse",
						"By eliminating the need for processor registers",
					],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Cache memory can take advantage of spatial locality by loading nearby memory locations together in a cache block.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 18 - Nested Procedure Calls
				{
					q: "In nested procedure calls where A calls B and B calls C, which procedure returns first?",
					a: [
						"Procedure A",
						"Procedure C",
						"Procedure B",
						"All three return simultaneously",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["In nested procedure calls, the most recently called procedure normally returns before the procedures that called it.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 19 - Implications
				{
					q: "What is an important consideration when optimizing processor performance?",
					a: [
						"Optimizing every instruction equally",
						"Reducing the number of available registers",
						"Avoiding the use of instruction pipelines",
						"Focusing on frequently used and time-consuming features",
					],
					c: 3,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["RISC design implications include using more registers, carefully designing pipelines, and simplifying the instruction set.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 20 - Summary
				{
					q: "What are the three major elements that characterize RISC architectures?",
					a: [
						"Large register usage, careful pipeline design, and simplified instructions",
						"Complex instruction formats, fewer registers, and microprogrammed control",
						"Large memory capacity, variable instruction formats, and complex addressing",
						"Frequent memory access, sequential execution, and fewer general-purpose registers",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Reducing memory references through greater register usage is one of the principles associated with RISC.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 21 - Large Register File
				{
					q: "What is one of the main reasons RISC architectures use a large number of registers?",
					a: [
						"To reduce the number of memory references",
						"To increase the size of executable files",
						"To eliminate the need for instruction decoding",
						"To store every program instruction permanently",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["A software-based approach to register optimization involves having the compiler allocate registers to frequently used variables.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 22 - Registers for Local Variables
				{
					q: "What is a benefit of storing local scalar variables in registers?",
					a: [
						"It allows variables to be shared across all programs",
						"It removes the need for procedure calls",
						"It reduces the number of memory accesses",
						"It increases the available secondary storage",
					],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["When a procedure call occurs, variables belonging to the calling procedure may need to be restored when execution returns.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 23 - Register Windows
				{
					q: "What is the main purpose of register windows?",
					a: [
						"To increase the size of main memory",
						"To store instructions before they are decoded",
						"To eliminate the use of local variables",
						"To provide different register sets for procedure calls",
					],
					c: 3,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Register windows allow procedure calls to switch to a different set of registers rather than always saving and restoring every register through memory.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 24 - Register Windows Continued
				{
					q: "Which three areas make up a register window?",
					a: [
						"Parameter, local, and temporary registers",
						"Cache, memory, and instruction registers",
						"Input, output, and control registers",
						"Global, branch, and address registers",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Temporary registers from one register window overlap with parameter registers in the next window.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 25 - Overlapping Register Windows
				{
					q: "What is the purpose of overlapping register windows?",
					a: [
						"To allow multiple processors to share one instruction",
						"To increase the amount of available cache memory",
						"To pass parameters between procedures without moving data",
						"To permanently store local variables in main memory",
					],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Overlapping register windows allow adjacent procedures to exchange parameters without physically copying the values between registers.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 26 - Overlapping Register Windows
				{
					q: "In overlapping register windows, which registers are physically shared between adjacent procedure levels?",
					a: [
						"Local registers at both levels",
						"Temporary registers at one level and parameter registers at the next",
						"Global registers and local registers",
						"Parameter registers at both levels",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 27 - Circular Buffer Diagram
				{
					q: "What does the Current Window Pointer (CWP) identify?",
					a: [
						"The oldest procedure stored in memory",
						"The number of available processor registers",
						"The next instruction to be executed",
						"The register window of the currently active procedure",
					],
					c: 3,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["When a circular register window buffer becomes full, an interrupt can occur so that an older window is saved to memory.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 28 - Operation of Circular Buffer (Summary)
				{
					q: "What happens when all register windows in a circular buffer are in use?",
					a: [
						"An interrupt occurs and an older window is saved to memory",
						"The processor permanently stops executing instructions",
						"All active procedure calls are immediately cancelled",
						"The register windows are automatically expanded",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The Saved Window Pointer (SWP) identifies the window most recently saved in memory.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 29 - Global Variables
				{
					q: "How are global variables commonly handled in the compiler-based approach described in the lecture?",
					a: [
						"They are always stored in temporary registers",
						"They are placed inside the instruction cache",
						"They are allocated to memory by the compiler",
						"They are stored only in procedure call stacks",
					],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The lecture identifies using a dedicated set of registers for global variables as another possible approach.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 30 - Registers vs Cache
				{
					q: "What is a key difference between a large register file and cache memory?",
					a: [
						"Registers store memory blocks, while cache stores individual variables",
						"Registers use compiler assignment, while cache uses a replacement algorithm",
						"Registers are slower than cache in every processor",
						"Cache only stores local variables, while registers store instructions",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Cache memory generally stores blocks of memory, while registers hold individual values.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 31 - Compiler-Based Register Optimization
				{
					q: "In compiler-based register optimization, what are symbolic registers used for?",
					a: [
						"Replacing the processor's physical memory",
						"Storing completed program instructions",
						"Determining the processor's clock speed",
						"Representing variables before mapping them to real registers",
					],
					c: 3,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Symbolic registers that have overlapping lifetimes cannot safely share the same physical register.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 32 - Why CISC? (1)
				{
					q: "Why is the claim that CISC makes compiler writing easier disputed?",
					a: [
						"CISC processors cannot execute high-level language programs",
						"CISC instructions always require multiple processors",
						"Complex instructions can be harder to exploit and optimize",
						"CISC architectures do not support memory addressing",
					],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 33 - Why CISC? (2)
				{
					q: "Why might CISC instructions not necessarily produce faster programs?",
					a: [
						"They cannot perform arithmetic operations",
						"Complex control and microprogrammed execution can add overhead",
						"They require every instruction to access secondary storage",
						"They eliminate the use of processor registers",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["A more complex control unit and larger microprogram control store can introduce execution overhead.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 34 - RISC Characteristics
				{
					q: "Which of the following is a typical characteristic of RISC architectures?",
					a: [
						"Many complex addressing modes",
						"Variable instruction formats",
						"Heavy reliance on microprogrammed control",
						"Fixed instruction formats and simple addressing modes",
					],
					c: 3,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["RISC architectures commonly use relatively simple instruction formats and hardwired control rather than microprogrammed control.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 35 - RISC vs CISC: Modern Reality
				{
					q: "Which statement best summarizes the relationship between RISC and CISC in modern processors?",
					a: [
						"RISC has completely replaced CISC in modern computers",
						"Modern processors combine techniques from both design traditions",
						"CISC processors cannot use pipelining",
						"Both architectures guarantee identical performance",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 36 - RISC Pipelining
				{
					q: "Which two phases are commonly used to describe the execution of a register-to-register RISC instruction?",
					a: [
						"Decode and memory access",
						"Memory and write-back",
						"Instruction fetch and execute",
						"Execute and secondary storage",
					],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Load and store instructions require an additional memory phase to transfer data between registers and memory.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 37 - A Modern Five-Stage Instruction Pipeline
				{
					q: "Which stage of a five-stage pipeline is responsible for interpreting an instruction?",
					a: [
						"IF (Instruction Fetch)",
						"ID (Instruction Decode)",
						"EX (Execute)",
						"WB (Write-Back)",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The five-stage pipeline commonly consists of instruction fetch, instruction decode, execute, memory access, and write-back.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 38 - Effects of Pipelining
				{
					q: "What is the main benefit of instruction pipelining?",
					a: [
						"It eliminates all instruction dependencies",
						"It reduces the number of instructions in a program",
						"It guarantees that every instruction finishes in one cycle",
						"It allows multiple instructions to progress through different stages simultaneously",
					],
					c: 3,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Pipelining improves potential instruction throughput by allowing multiple instructions to occupy different stages simultaneously.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 39 - Optimization of Pipelining
				{
					q: "What is loop unrolling?",
					a: [
						"Removing every loop from a program",
						"Repeating the loop body multiple times to reduce loop overhead",
						"Moving all loop variables into main memory",
						"Executing each loop iteration on a separate processor",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Delayed loads can allow instructions to be rearranged so useful work occurs while a loaded value becomes available.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 40 - Loop Unrolling Twice Example
				{
					q: "What is one benefit of unrolling a loop twice?",
					a: [
						"It removes the need for conditional statements",
						"It guarantees that memory accesses are eliminated",
						"It reduces the number of available registers",
						"It reduces loop overhead and increases instruction parallelism",
					],
					c: 3,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Unrolling a loop twice can reduce the number of loop tests and branches by performing two iterations before branching.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 41 - Normal and Delayed Branch
				{
					q: "What is a delayed branch?",
					a: [
						"A branch that takes effect after the following instruction executes",
						"A branch that is removed before instruction decoding",
						"A branch that always executes twice",
						"A branch that waits for main memory to become empty",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["In delayed branch execution, the instruction immediately following the branch is called the delay slot.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 42 - Use of Delayed Branch
				{
					q: "What is one way an optimized delayed branch can improve execution?",
					a: [
						"By removing the need for instruction fetching",
						"By increasing the number of branch instructions",
						"By placing a useful instruction in the branch delay slot",
						"By preventing the processor from executing subsequent instructions",
					],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["An optimized delayed branch can use an otherwise idle delay slot to execute a useful instruction.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 43 - Summary
				{
					q: "Which assessment of this statement is correct?",
					a: ["Modern processor performance depends on more than simply whether an architecture is classified as RISC or CISC.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},
			],
			ParallelProcessing: [
				// Slide 3 - Flynn's Taxonomy
				{
					q: "Which four architectures are included in Flynn's taxonomy?",
					a: [
						"SISD, SIMD, MISD, and MIMD",
						"SMP, NUMA, RISC, and CISC",
						"CPU, GPU, ALU, and CU",
						"L1, L2, L3, and RAM",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Flynn's taxonomy classifies processor organizations using instruction and data streams.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 4 - Single Instruction Stream
				{
					q: "What describes a single instruction stream?",
					a: [
						"Multiple independent instruction sequences execute simultaneously",
						"One sequence of instructions is executed by the processor",
						"Several processors execute different programs simultaneously",
						"Multiple data streams are controlled by separate instructions",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["A traditional single-core processor is an example of a single instruction stream.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 5 - Multiple Instruction Stream
				{
					q: "What allows a multiple instruction stream architecture to perform parallel processing?",
					a: [
						"Each processing unit executes its own instruction sequence",
						"All processing units execute the same instruction sequence",
						"Each processor waits for one shared instruction to finish",
						"All processors operate on one shared data sequence",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["In a multiple instruction stream architecture, different cores can execute different tasks.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 6 - Single vs. Multiple Instruction Streams
				{
					q: "Which system is an example of multiple instruction streams?",
					a: [
						"A traditional single-core processor",
						"A processor executing one instruction sequence",
						"A multicore or multiprocessor system",
						"A processor using one processing unit",
					],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 7 - Single vs. Multiple Data Streams
				{
					q: "What is the main difference between a single and multiple data stream?",
					a: [
						"The number of instruction sequences being executed",
						"The number of data sequences being processed",
						"The number of memory addresses available",
						"The number of operating systems being used",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["A multiple data stream architecture can process several data sequences simultaneously.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 8 - Single vs. Multiple Data Stream Differences
				{
					q: "Which characteristic is associated with multiple data streams?",
					a: [
						"Processing one data sequence at a time",
						"Using only one processing unit",
						"Processing several independent data sequences",
						"Executing instructions in a fixed sequential order",
					],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 9 - SISD
				{
					q: "Which description best matches SISD?",
					a: [
						"Multiple processors execute different instructions on different data",
						"One processor executes one instruction stream on a single data stream",
						"One instruction controls several processors working on different data",
						"Multiple processors execute different instructions on one data stream",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["SISD is associated with a uniprocessor organization.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 10 - SIMD
				{
					q: "How does SIMD coordinate its processing elements?",
					a: [
						"Each element executes an unrelated instruction sequence",
						"One machine instruction controls simultaneous execution",
						"Each processor waits for a separate instruction stream",
						"One processor handles all data sequentially",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["SIMD processing elements execute instructions on different sets of data on a lockstep basis.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 11 - MISD
				{
					q: "What happens in a MISD architecture?",
					a: [
						"One instruction is applied to several data streams",
						"Different instruction sequences operate on a sequence of data",
						"Several processors execute identical instructions on identical data",
						"One processor executes multiple instruction streams sequentially",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["MISD involves a sequence of data being transmitted to multiple processors.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 12 - MIMD
				{
					q: "Which characteristic defines MIMD?",
					a: [
						"A single instruction operates on multiple data streams",
						"Multiple processors execute different instructions on different data",
						"One processor executes a single instruction on one data stream",
						"Multiple processors execute one shared instruction sequence",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["SMP systems, clusters, and NUMA systems are examples associated with MIMD.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 13 - Taxonomy of Parallel Processor Architectures
				{
					q: "In the processor organization diagram, which architectures branch into shared-memory and distributed-memory systems?",
					a: ["SISD", "SIMD", "MISD", "MIMD"],
					c: 3,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The taxonomy diagram shows vector and array processors as types of SIMD organization.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 14 - Parallel Organizations: SISD
				{
					q: "In the SISD organization diagram, what does CU represent?",
					a: [
						"Cache unit",
						"Control unit",
						"Communication unit",
						"Computing utility",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["In the SISD diagram, the processing unit receives an instruction stream from the control unit.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 15 - Parallel Organizations: SIMD
				{
					q: "In the SIMD organization diagram, what is connected to the individual processing elements?",
					a: [
						"A separate control unit for every element",
						"Associated local memory for each element",
						"One shared instruction stream for every memory unit",
						"A separate operating system for every element",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The SIMD diagram shows one control unit distributing an instruction stream to multiple processing elements.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 16 - Vector Processor
				{
					q: "What is the main purpose of a vector processor?",
					a: [
						"Execute different instructions on unrelated data",
						"Perform the same operation on multiple data elements",
						"Manage communication between separate computers",
						"Execute one operation on a single number at a time",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["A vector processor can add corresponding elements of two vectors using one vector instruction.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 17 - Scalar Processor
				{
					q: "How would a scalar processor add four pairs of numbers?",
					a: [
						"Using one vector addition instruction",
						"Using four separate scalar addition instructions",
						"Using one instruction across four processing elements",
						"Using multiple processors with separate instruction streams",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The instruction VADD A, B represents a vector addition operation.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 18 - Vector Processor vs. Scalar Processor
				{
					q: "Which statement correctly compares scalar and vector processors?",
					a: [
						"Scalar instructions process groups while vector instructions process individual values",
						"Scalar processors use multiple data streams while vector processors use one value",
						"Scalar instructions process one element while vector instructions process multiple elements",
						"Scalar processors are designed for simulations while vector processors are general-purpose only",
					],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Vector processors can be more efficient than scalar processors for suitable repetitive data-parallel tasks.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 19 - SIMD, Vector Processing, and GPU Parallelism Today
				{
					q: "Why are GPUs effective for graphics rendering and AI workloads?",
					a: [
						"They prioritize low-latency execution using limited processing units",
						"They combine many SIMD-like units with massive hardware threading",
						"They execute all instructions sequentially through one processing unit",
						"They eliminate the need for memory and instruction streams",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Modern CPUs can also contain SIMD or vector extensions such as AVX and SSE.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 20 - MIMD Shared Memory
				{
					q: "What is a defining feature of MIMD shared-memory organization?",
					a: [
						"Each processor has access to a common shared memory",
						"Each processor can only access its own local memory",
						"All processors execute the same instruction stream",
						"Each processor communicates only through a separate network",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["In MIMD shared-memory organization, processors can use different instruction streams while accessing shared memory.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 21 - MIMD Distributed Memory
				{
					q: "How do processors communicate in a MIMD distributed-memory organization?",
					a: [
						"Through one centralized shared memory",
						"Through their local memories and an interconnection network",
						"Through a single shared instruction control unit",
						"Through a common cache used by every processor",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["In distributed-memory MIMD, each processing unit is associated with its own local memory.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 22 - MIMD Overview
				{
					q: "How are MIMD systems further classified?",
					a: [
						"By the number of instructions stored in memory",
						"By the method of communication between processors",
						"By the size of their individual instruction sets",
						"By the number of data types supported",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["MIMD processors are general-purpose processors capable of processing the instructions necessary for their tasks.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 23 - Modern Multicore Processors and Chiplets
				{
					q: "What is a typical characteristic of a multicore processor?",
					a: [
						"It contains one core that executes every instruction stream",
						"It contains two or more independent processing cores",
						"It contains multiple processors that must share one instruction stream",
						"It contains separate computers connected through a network",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Modern CPUs may combine private L1 caches with a larger L3 cache shared among multiple cores.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 24 - Modern Multicore Processor Organization Diagram
				{
					q: "In the multicore diagram, what connects the individual cores to the cache hierarchy?",
					a: [
						"A coherence interconnect",
						"A separate distributed network",
						"An independent control unit for each core",
						"A shared external operating system",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The diagram shows each core with separate instruction and data caches.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 25 - High-Speed Interconnects and Chiplets
				{
					q: "What is a chiplet?",
					a: [
						"A small silicon die designed to work with other dies in one package",
						"A separate computer connected to a cluster network",
						"A cache line shared between multiple processor cores",
						"A software component used to schedule processor threads",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["High-speed die-to-die links allow chiplets within the same package to communicate.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 26 - Tightly Coupled: SMP
				{
					q: "What is a key characteristic of a symmetric multiprocessor (SMP)?",
					a: [
						"Processors use separate memories and communicate over a network",
						"Processors share a memory pool and access it through a shared bus",
						"Processors execute one instruction stream using separate data memories",
						"Processors operate independently without shared resources",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["In an SMP system, memory access time to a given memory area is approximately the same for each processor.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 27 - Tightly Coupled: NUMA
				{
					q: "What makes memory access nonuniform in a NUMA system?",
					a: [
						"Processors cannot access memory belonging to other processors",
						"Memory access time differs depending on the region being accessed",
						"Every processor uses a completely separate address space",
						"All processors access every memory region at identical speeds",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["CC-NUMA maintains cache coherence among the caches of the various processors.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 28 - CC-NUMA Organization
				{
					q: "What connects the different processor and memory groups in the CC-NUMA diagram?",
					a: [
						"A single shared instruction stream",
						"An interconnection network",
						"A centralized processing unit",
						"A distributed operating system kernel",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The CC-NUMA diagram shows processor groups with local caches and main memory connected through an interconnection network.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 29 - Loosely Coupled: Clusters
				{
					q: "What is a cluster?",
					a: [
						"A collection of independent uniprocessors or SMPs connected together",
						"A group of processor cores sharing one local cache",
						"A single processor containing multiple instruction pipelines",
						"A collection of processing elements controlled by one instruction stream",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Clusters communicate through fixed paths or network connections.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 30 - Symmetric Multiprocessors
				{
					q: "Which characteristic makes an SMP system symmetric?",
					a: [
						"Each processor has a different set of supported functions",
						"All processors can perform the same functions",
						"Only one processor can access shared I/O",
						"Each processor has a different memory access time",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["An SMP system is controlled by an integrated operating system that coordinates processor interaction.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 31 - SMP Advantages
				{
					q: "Which SMP advantage allows performance to be improved by adding processors?",
					a: [
						"Availability",
						"Incremental growth",
						"Instruction independence",
						"Memory isolation",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["SMP availability can improve because the failure of one processor does not necessarily halt the entire system.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 32 - Block Diagram of Tightly Coupled Multiprocessor
				{
					q: "How can processors in a tightly coupled multiprocessor communicate?",
					a: [
						"Only through separate external networks",
						"Through shared memory or direct signal exchanges",
						"Only by sending instructions to a centralized processor",
						"Through independent local memories without shared resources",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["A tightly coupled multiprocessor may allow simultaneous access to separate blocks of memory.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 33 - Symmetric Multiprocessor Organization
				{
					q: "What are the three types of lines found in the time-shared bus described in the slide?",
					a: [
						"Instruction, cache, and memory lines",
						"Control, address, and data lines",
						"Input, output, and processing lines",
						"Clock, interrupt, and register lines",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The time-shared bus is described as a simple mechanism for constructing a multiprocessor system.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 34 - Operating System Issues
				{
					q: "What is the purpose of synchronization in a multiprocessor operating system?",
					a: [
						"To increase the clock frequency of every processor",
						"To enforce mutual exclusion and event ordering",
						"To assign each processor a separate operating system",
						"To eliminate the need for memory management",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The operating system must coordinate memory management when multiple processors share pages or segments.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 35 - Cache Coherence and MESI Protocol
				{
					q: "What problem can occur when multiple caches contain copies of the same data?",
					a: [
						"Processors may see inconsistent versions of the data",
						"Processors are forced to execute identical instructions",
						"Main memory becomes inaccessible to every processor",
						"Cache capacity automatically increases beyond its limit",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 36 - Software Solutions
				{
					q: "Where is overhead transferred when software handles cache-coherence problems?",
					a: [
						"To compile time",
						"To processor clock time",
						"To main memory capacity",
						"To the hardware interconnect",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Software solutions can make conservative decisions that result in inefficient cache utilization.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 37 - Hardware Solution
				{
					q: "When do hardware cache-coherence protocols dynamically recognize potential problems?",
					a: [
						"During program compilation",
						"At runtime",
						"During operating system installation",
						"Before the processor begins execution",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Hardware cache-coherence protocols can provide more efficient cache use and remain transparent to the programmer.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 38 - Directory Protocols
				{
					q: "What information does a directory protocol maintain?",
					a: [
						"The instruction sequences currently executing on each processor",
						"The locations of cache-line copies across local caches",
						"The number of threads assigned to each processing unit",
						"The memory addresses used by the operating system scheduler",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Directory protocols can suffer from a central bottleneck and communication overhead.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 39 - Snoopy Protocols
				{
					q: "How do cache controllers maintain coherence in a snoopy protocol?",
					a: [
						"They monitor broadcast notifications and react to shared-line updates",
						"They send all cache requests to a centralized directory only",
						"They prevent processors from accessing shared memory simultaneously",
						"They periodically erase every local cache and reload main memory",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Snoopy protocols are well suited to bus-based multiprocessor systems because a shared bus supports broadcasting.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 40 - Write Invalidate
				{
					q: "What happens when a processor needs to write to a cache line using write invalidate?",
					a: [
						"All other copies of that cache line are invalidated",
						"The updated word is immediately sent to every processor",
						"All processors receive exclusive access to the cache line",
						"The cache line is removed from main memory",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Write invalidate supports multiple readers but allows only one writer at a time for a cache line.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 41 - Write Update
				{
					q: "What happens when a processor writes to a cache line using write update?",
					a: [
						"All other copies of the cache line are invalidated",
						"The updated word is distributed to other processors",
						"The writing processor permanently locks the shared memory",
						"The cache line is removed from all processor caches",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Some systems use an adaptive mixture of write invalidate and write update.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 42 - MESI State Transition Diagram
				{
					q: "What does the Exclusive state mean in the MESI protocol?",
					a: [
						"The cache line is invalid and contains no usable data",
						"The line matches main memory and is absent from other caches",
						"The line is modified and main memory contains the latest value",
						"The line is shared and may exist in several processor caches",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["In the Shared state, a cache line may also be present in another cache.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 43 - False Sharing and Cache-Line Contention
				{
					q: "What causes false sharing?",
					a: [
						"Different threads modify different variables within the same cache line",
						"Different processors execute the same instruction on separate data",
						"Multiple threads modify the exact same variable in shared memory",
						"A processor stores different instruction sequences in one cache",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["False sharing can cause unnecessary cache-line invalidations and transfers between processor cores.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 44 - Practical Example Involving Two Threads
				{
					q: "Why can two independent counters cause false sharing?",
					a: [
						"They are stored in separate memory regions with different cache policies",
						"They occupy the same cache line and are modified by different cores",
						"They are accessed by one processor using the same instruction stream",
						"They are stored in separate caches without any shared memory",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["In the example, Core 2 may need to obtain ownership of the cache line when it modifies counter B.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 45 - False Sharing: Performance and Reduction
				{
					q: "Which approach can help reduce false sharing?",
					a: [
						"Place frequently modified variables on separate cache lines",
						"Store all frequently modified variables in one shared cache line",
						"Increase the number of threads modifying the same variables",
						"Force all threads to use the same local counter",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 46 - Increasing Performance
				{
					q: "How is the MIPS rate calculated in the slide?",
					a: [
						"Clock frequency multiplied by average instructions per cycle",
						"Clock frequency divided by average instructions per cycle",
						"Instruction count multiplied by total execution time",
						"Instruction count divided by memory access frequency",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Increasing clock frequency and the number of instructions completed per cycle can improve processor performance.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 47 - Amdahl's Law
				{
					q: "What limits the maximum theoretical speedup described by Amdahl's Law?",
					a: [
						"The portion of a program that must execute sequentially",
						"The total number of instructions stored in main memory",
						"The number of cache lines available to each processor",
						"The maximum clock frequency of the individual processors",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["If 25% of a program is serial, its maximum theoretical speedup is 4, regardless of the number of cores.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 48 - Parallel Speedup and Amdahl's Law
				{
					q: "What does parallel speedup measure?",
					a: [
						"The increase in memory capacity after adding processors",
						"How much faster a program executes compared with its original execution",
						"The number of instructions removed from a sequential program",
						"The percentage of processors that remain idle during execution",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Amdahl's Law illustrates that the serial portion of a program limits its potential parallel speedup.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 49 - Amdahl's Law Example
				{
					q: "A program takes 100 seconds on one core, with 10 seconds serial and 90 seconds parallel. What is its execution time on four cores, assuming no overhead?",
					a: ["22.5 seconds", "25 seconds", "32.5 seconds", "40 seconds"],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["In the four-core example, the parallel portion takes 22.5 seconds to execute.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 50 - How the Serial Fraction Limits Speedup
				{
					q: "What happens to the serial portion of a program as more cores are added?",
					a: [
						"It becomes shorter at the same rate as the parallel portion",
						"It remains fixed while the parallel portion becomes shorter",
						"It is automatically divided evenly between all processors",
						"It disappears once enough processors are available",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Eventually, the unchanged serial portion can dominate the total execution time.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 51 - Amdahl's Law: Calculated Speedup
				{
					q: "For a program with a 10% serial fraction, what is the theoretical speedup using 8 cores?",
					a: ["3.08×", "4.71×", "6.40×", "7.80×"],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 52 - Multithreading and Chip Multiprocessors
				{
					q: "What happens to an instruction stream in multithreading?",
					a: [
						"It is divided into smaller streams called threads",
						"It is converted into a single shared data stream",
						"It is stored permanently in the processor cache",
						"It is combined with other programs into one process",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Multithreading involves dividing instruction streams into smaller threads that can execute in parallel.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 53 - Definitions of Threads and Processes
				{
					q: "What is a thread?",
					a: [
						"An independent program with its own complete resource ownership",
						"A dispatchable unit of work within a process",
						"A memory region shared by all running programs",
						"A separate operating system responsible for scheduling processes",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["A thread switch within the same process is typically less costly than a process switch.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 54 - Implicit and Explicit Multithreading
				{
					q: "What distinguishes implicit multithreading from explicit multithreading?",
					a: [
						"Implicit threads are extracted from a single sequential program",
						"Implicit threads must always be created by the operating system",
						"Explicit threads are extracted automatically from sequential code",
						"Explicit multithreading can only execute one thread at a time",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Implicit threads can be defined statically by a compiler or dynamically by hardware.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 55 - Approaches to Explicit Multithreading
				{
					q: "Which multithreading approach switches between thread contexts at each clock cycle?",
					a: [
						"Blocked multithreading",
						"Interleaved multithreading",
						"Simultaneous multithreading",
						"Chip multiprocessing",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Blocked multithreading can switch threads when an event such as a cache miss causes a delay.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 56 - Parallel, Simultaneous Execution of Multiple Threads
				{
					q: "What is a key feature of simultaneous multithreading (SMT)?",
					a: [
						"Multiple instructions from different threads can be issued in one cycle",
						"Each processor is restricted to one instruction per cycle",
						"Each thread must execute on a separate physical computer",
						"Only one thread can use the processor's execution units at a time",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["In chip multiprocessing, multiple processors are placed on a single chip and can handle separate threads.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 57 - Clusters
				{
					q: "What is a node in a cluster?",
					a: [
						"An individual computer that is part of the cluster",
						"A processor core inside a single CPU package",
						"A shared cache used by several processors",
						"A software thread assigned to a processor",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["A cluster is a group of interconnected computers that work together as a unified resource.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 58 - Cluster Configuration
				{
					q: "What is the main purpose of connecting multiple computers in a cluster configuration?",
					a: [
						"To make independent computers work together as a unified resource",
						"To make every computer share one physical processor and cache",
						"To replace each computer's local memory with one processor register",
						"To ensure that every computer executes the same instruction stream",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["A cluster configuration consists of multiple interconnected computers rather than just multiple cores on one processor.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 59 - Cluster Benefits
				{
					q: "Which of the following is identified as a benefit of clusters?",
					a: [
						"Uniform memory access across all processors",
						"Superior price/performance",
						"Elimination of all communication overhead",
						"Guaranteed proportional speedup for every application",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["High availability and incremental scalability are listed as cluster benefits.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 60 - Operating Systems Design Issues
				{
					q: "What is failover in a cluster?",
					a: [
						"Restoring applications to their original system after repairs",
						"Switching applications and data from a failed system to an alternative",
						"Dividing a program into threads across multiple processor cores",
						"Removing a computer from the cluster to reduce communication overhead",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Failback involves restoring applications and data to the original system after the problem is fixed.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 61 - Parallelizing
				{
					q: "What is parametric computing used for?",
					a: [
						"Executing an algorithm repeatedly on different sets of data",
						"Executing one instruction stream across multiple cache levels",
						"Assigning every process to the same processor in a cluster",
						"Converting sequential instructions into hardware control signals",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["An application written from scratch for parallel execution may use message passing to move data between nodes.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 62 - Cluster Computer Architecture
				{
					q: "What is a defining feature of cluster computer architecture?",
					a: [
						"Independent computers communicate through an interconnection network",
						"All processors access one uniform shared memory through a bus",
						"One control unit distributes instructions to every processing element",
						"Multiple cores share one cache and one local memory controller",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Cluster computer architecture uses multiple connected computers to provide computing resources.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 63 - Cluster vs. SMP
				{
					q: "Which advantage is associated with clustering compared with SMP?",
					a: [
						"Simpler management and control",
						"Lower physical space requirements",
						"Superior incremental and absolute scalability",
						"Lower power consumption in every configuration",
					],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["SMP systems are generally easier to manage and control than clusters.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 64 - Nonuniform Memory Access (NUMA)
				{
					q: "What is the main difference between UMA and NUMA?",
					a: [
						"UMA uses separate memories while NUMA uses one shared memory",
						"UMA has uniform access times while NUMA has different access times",
						"UMA uses network communication while NUMA uses message passing",
						"UMA supports multiple instruction streams while NUMA supports only one",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["In NUMA, all processors can access all parts of memory, but access times depend on the memory region.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 65 - Modern Uses of Clusters and NUMA Architectures
				{
					q: "Which statement correctly distinguishes NUMA from a cluster?",
					a: [
						"NUMA uses independent computers while clusters share one global address space",
						"NUMA uses shared memory with different access times while clusters connect separate computers",
						"NUMA requires message passing while clusters use only shared-memory access",
						"NUMA has no cache coherence while clusters always use hardware coherence",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Cloud data centres can use clusters to distribute workloads across interconnected servers.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 66 - Comparison of NUMA and Cluster Architecture
				{
					q: "How do independent computers in a cluster typically communicate?",
					a: [
						"Through a shared global address space with uniform access times",
						"Through a network using message passing or distributed services",
						"Through one common processor cache and memory controller",
						"Through a shared bus that connects all processor registers",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["NUMA processors share a global address space, but local and remote memory accesses have different costs.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 67 - Motivation for NUMA
				{
					q: "What practical limitation of SMP is identified in the slide?",
					a: [
						"The lack of support for multiple instruction streams",
						"Bus traffic limits the number of processors to approximately 16 to 64",
						"The inability to use shared memory across processor cores",
						"The requirement that every processor have a separate operating system",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["NUMA aims to retain a shared-memory system while allowing larger-scale multiprocessing.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 68 - Summary
				{
					q: "Which factor can limit the performance gains from adding more processors?",
					a: [
						"Serial work, synchronization, memory access, and communication overhead",
						"The number of different instruction formats supported by the CPU",
						"The size of the operating system installation and file system",
						"The number of applications installed on the computer",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Effective parallel processing depends on more than simply having multiple processor cores.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},
			],
			SuperscalarProcessors: [
				// Slide 3 - What is Superscalar?
				{
					q: "What is the defining characteristic of superscalar processing?",
					a: [
						"Executing multiple independent instructions during the same clock cycle",
						"Dividing every instruction into additional pipeline stages",
						"Increasing clock frequency for every instruction",
						"Executing instructions through a single shared functional unit",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Superscalar processing can be applied to both RISC and CISC architectures.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 4 - Why Superscalar?
				{
					q: "What is the main performance goal of superscalar processing?",
					a: [
						"Reducing the number of instructions in a program",
						"Completing more useful instruction work per clock cycle",
						"Increasing the clock frequency without changing hardware",
						"Reducing the number of registers used by instructions",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Data dependencies, branches, and resource conflicts can limit superscalar performance.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 5 - Superscalar Example
				{
					q: "In the example, why can I1, I2, and I3 potentially be issued together?",
					a: [
						"They all write to the same architectural register",
						"They use independent registers and do not depend on each other's results",
						"They must execute in a specific order to preserve their results",
						"They all require the same execution unit at the same time",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 6 - General Superscalar Organization
				{
					q: "Which assessment of this statement is correct?",
					a: ["A general superscalar organization uses multiple execution paths to process independent instructions.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 7 - Modern Superscalar CPU Architecture
				{
					q: "What is the purpose of the reorder buffer in a modern superscalar CPU?",
					a: [
						"To store instructions before they are decoded",
						"To ensure completed instructions retire in program order",
						"To assign architectural registers to memory addresses",
						"To predict the destination of conditional branches",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Register renaming, instruction scheduling, and multiple execution units are components of modern superscalar processors.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 8 - Architectural Registers
				{
					q: "What are architectural registers?",
					a: [
						"Internal storage locations hidden from the programmer",
						"Registers defined by the instruction set architecture and visible to programmers",
						"Temporary memory locations used only during instruction decoding",
						"Additional registers created by the processor during execution",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Registers such as RAX and RBX are examples of architectural registers in x86-64.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 9 - Physical Registers
				{
					q: "What is the purpose of the Register Alias Table (RAT)?",
					a: [
						"It tracks which physical register currently holds each architectural register's latest value",
						"It records the order in which instructions are fetched from memory",
						"It determines which execution unit handles each instruction type",
						"It stores completed instructions until they are written to memory",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 10 - Eliminating WAW Hazards
				{
					q: "What can happen when an older instruction finishes after a newer instruction that writes to the same register?",
					a: [
						"The newer instruction automatically repeats its execution",
						"The older instruction may overwrite the newer instruction's result",
						"Both instructions are prevented from accessing physical registers",
						"The processor permanently removes the destination register",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["A WAW hazard occurs when two instructions write to the same architectural register.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 11 - Register Renaming and WAW Hazards
				{
					q: "Which assessment of this statement is correct?",
					a: ["In the example, R1 is ultimately associated with P11 because it contains the newer instruction's result.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 12 - Eliminating WAR Hazards
				{
					q: "What is the problem caused by a WAR hazard?",
					a: [
						"An older instruction may overwrite a value produced by a newer instruction",
						"A newer instruction may overwrite a register before an older instruction reads its original value",
						"Two instructions may attempt to read the same physical register",
						"An older instruction may execute before its required operands are available",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["A WAR hazard can occur when a later write happens before an earlier instruction has read a register.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 13 - Register Renaming and WAR Hazards
				{
					q: "How does register renaming prevent the WAR problem in the example?",
					a: [
						"It forces I2 to wait until every earlier instruction has completed",
						"It preserves the original value in one physical register and writes the new value into another",
						"It copies the original register value directly into main memory",
						"It prevents the processor from updating the architectural register mapping",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Register renaming allows I1 to keep reading the original value of R2 even after I2 executes.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 14 - Working of Modern Superscalar CPU Architecture
				{
					q: "Which sequence best describes the general instruction processing stages in a modern superscalar CPU?",
					a: [
						"Fetch, decode, rename, schedule, execute, and retire",
						"Decode, retire, fetch, execute, rename, and schedule",
						"Rename, execute, fetch, retire, decode, and schedule",
						"Schedule, fetch, execute, decode, retire, and rename",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["A modern superscalar CPU can execute instructions out of order while maintaining program-order retirement.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 15 - Example of Independent Instructions
				{
					q: "In the example, why must I3 wait for I1?",
					a: [
						"Both instructions use the same execution unit",
						"I3 requires the value of R1 produced by I1",
						"I3 writes to the same destination register as I2",
						"I1 depends on the result produced by I3",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["I1 and I2 can execute in parallel because neither depends on the other's result.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 16 - Explanation of Modern Superscalar Processor
				{
					q: "Why does a modern superscalar processor need a reorder buffer?",
					a: [
						"Because instructions may finish in a different order than they appear in the program",
						"Because instructions must always execute in the same order they are fetched",
						"Because physical registers cannot store results from multiple instructions",
						"Because branch prediction prevents instructions from being retired",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Register renaming removes false dependencies, while scheduling identifies instructions that are ready to execute.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 17 - Superpipelined
				{
					q: "What is a characteristic of superpipelining?",
					a: [
						"Executing multiple independent instructions using separate execution units",
						"Dividing pipeline stages into smaller portions that can operate within a clock cycle",
						"Removing pipeline stages to reduce instruction processing time",
						"Using multiple processors to execute separate programs simultaneously",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["A superpipelined processor may perform two pipeline stages during one external clock cycle.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 18 - Superscalar vs. Superpipeline
				{
					q: "What is the main difference between superscalar and superpipelined processors?",
					a: [
						"Superscalar executes multiple instruction paths in parallel, while superpipelining subdivides pipeline stages",
						"Superscalar increases memory capacity, while superpipelining increases register capacity",
						"Superscalar executes one instruction per cycle, while superpipelining executes multiple programs",
						"Superscalar uses a shorter pipeline, while superpipelining eliminates instruction decoding",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Superpipelining improves instruction processing by dividing pipeline stages into smaller parts.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 19 - Limitations of Instruction-Level Parallelism
				{
					q: "Which of the following is identified as a fundamental limitation to instruction-level parallelism?",
					a: [
						"Memory capacity",
						"True data dependency",
						"Instruction set size",
						"Register file organization",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Procedural dependencies and resource conflicts can prevent instructions from executing in parallel.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 20 - True Data Dependency
				{
					q: "Why must MOVE r3,r1 wait for ADD r1,r2 to finish?",
					a: [
						"The MOVE instruction needs the value produced in r1 by the ADD instruction",
						"The ADD and MOVE instructions require the same destination register",
						"The MOVE instruction must execute before the ADD instruction",
						"Both instructions require separate memory access operations",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["A true data dependency occurs when an instruction needs a value produced by an earlier instruction.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 21 - Procedural Dependency
				{
					q: "What creates a procedural or control dependency?",
					a: [
						"Two instructions writing to the same destination register",
						"An instruction depending on the outcome of a control-flow instruction",
						"Two instructions requiring the same arithmetic execution unit",
						"An instruction reading a value that another instruction has not produced",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Branch prediction and speculative execution can reduce the performance impact of control dependencies.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 22 - Procedural Dependency Example
				{
					q: "In the conditional example, why can the processor execute instructions speculatively?",
					a: [
						"It can predict which branch path is likely to be taken before the condition is resolved",
						"It can determine that both branches must always execute to completion",
						"It can remove the conditional statement from the instruction stream",
						"It can guarantee that the branch condition will never change",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The calculation of R7 is independent of the branch condition in the example.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 23 - Resource Conflict
				{
					q: "What is a resource conflict?",
					a: [
						"An instruction requiring a result that has not yet been calculated",
						"Two or more instructions needing the same hardware resource simultaneously",
						"Two instructions accessing different physical registers at the same time",
						"An instruction requiring a branch prediction before execution",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Adding another arithmetic unit can help reduce conflicts between arithmetic instructions.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 24 - Effect of Dependencies
				{
					q: "What happens when an instruction has a true data dependency on an earlier instruction?",
					a: [
						"It must wait until the required input value becomes available",
						"It automatically executes using the previous value in the register",
						"It is removed from the instruction stream permanently",
						"It can execute only after every instruction in the program finishes",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Variable-length instructions can create a fetching dependency because the next instruction's location may not be known until decoding begins.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 25 - Design Issues
				{
					q: "What determines the degree of instruction-level parallelism in a program?",
					a: [
						"The number of physical registers and execution units alone",
						"The frequency of true data and procedural dependencies",
						"The processor's cache capacity and memory address size",
						"The number of instructions supported by the operating system",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Machine parallelism is determined partly by the number of instructions the hardware can fetch and execute simultaneously.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 26 - Relationship Between ILP and MLP
				{
					q: "What is required to execute four independent instructions simultaneously?",
					a: [
						"Four independent instructions and sufficient hardware execution resources",
						"Four execution units regardless of instruction dependencies",
						"Four instruction streams and a single shared execution unit",
						"Four physical registers and no instruction scheduling",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 27 - Comparison Between ILP and MLP
				{
					q: "What is the main focus of instruction-level parallelism (ILP)?",
					a: [
						"Providing enough hardware resources for simultaneous execution",
						"Identifying independent instructions that can execute concurrently",
						"Increasing the number of physical registers available to the processor",
						"Reducing the number of instructions fetched from memory",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Machine-level parallelism focuses on the hardware capability to execute instructions concurrently.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 28 - Restaurant Kitchen Analogy
				{
					q: "In the restaurant analogy, what does the number of chefs and cooking stations represent?",
					a: [
						"Instruction-level parallelism",
						"Machine-level parallelism",
						"True data dependency",
						"Instruction issue width",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Having several independent orders does not guarantee simultaneous preparation if there are insufficient chefs or cooking stations.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 29 - Instruction Issue Policy
				{
					q: "Which three instruction orderings are important when considering instruction issue policy?",
					a: [
						"Fetching, execution, and register or memory updates",
						"Decoding, branch prediction, and memory allocation",
						"Renaming, scheduling, and cache replacement",
						"Loading, storing, and instruction retirement",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 30 - In-Order Issue, In-Order Completion
				{
					q: "What happens when an instruction cannot proceed under in-order issue and in-order completion?",
					a: [
						"Later instructions may execute ahead of it if their operands are ready",
						"The instruction stream may stall until the blocking condition is resolved",
						"The processor automatically removes the instruction from the program",
						"The processor permanently changes the order of the instructions",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["In-order issue and in-order completion require instructions to be issued and completed in program order.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 31 - In-Order Issue, In-Order Completion Diagram
				{
					q: "In the illustrated six-instruction example, how many instructions can be fetched and decoded at a time?",
					a: [
						"One instruction",
						"Two instructions",
						"Three instructions",
						"Four instructions",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The example takes eight cycles from decoding the first instruction to writing the final results.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 32 - In-Order Issue, Out-of-Order Completion
				{
					q: "What problem can occur when instructions complete out of order and write to the same register?",
					a: [
						"A later instruction may overwrite a result that an earlier instruction still needs",
						"An earlier instruction may always overwrite the instruction cache",
						"The processor may lose the ability to fetch multiple instructions",
						"A functional unit may become permanently unavailable",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Out-of-order completion can introduce output dependencies when multiple instructions write to the same register.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 33 - In-Order Issue, Out-of-Order Completion Diagram
				{
					q: "What is the main advantage of allowing out-of-order completion in this example?",
					a: [
						"It allows some instructions to finish earlier and can save execution cycles",
						"It eliminates the need for instruction decoding and scheduling",
						"It ensures all instructions use the same functional unit",
						"It prevents instructions from accessing shared registers",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Out-of-order completion allows instructions to finish at different times while instruction issuing remains in program order.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 34 - Out-of-Order Issue, Out-of-Order Completion
				{
					q: "What is the purpose of the instruction window?",
					a: [
						"To hold decoded instructions until their required execution resources become available",
						"To store completed instructions until they are permanently removed",
						"To maintain the architectural register values used by the program",
						"To predict the outcome of conditional branches before fetching",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The processor can continue fetching and decoding instructions while the instruction window has available space.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 35 - Out-of-Order Issue, Out-of-Order Completion Diagram
				{
					q: "Why can instruction I6 be issued before I5 in the illustrated example?",
					a: [
						"I6 is independent and does not need the result that I5 is waiting for",
						"I6 was fetched before I5 and must always execute first",
						"I5 requires a different instruction set than I6",
						"I6 uses the same functional unit but has a longer execution time",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The instruction window allows the processor to find ready instructions even when earlier instructions are stalled.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 36 - Worked Example of Out-of-Order Execution
				{
					q: "In the worked example, which instructions can execute while I1 waits for memory?",
					a: ["Only I4", "I2 and I3", "I1 and I4", "I3 and I4"],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["I4 must wait for I1 because it requires the value loaded into R1.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 37 - Step-by-Step Out-of-Order Execution
				{
					q: "Even if I2 and I3 finish before I1, in what order can the processor retire the instructions?",
					a: [
						"I2, I3, I1, and I4",
						"I3, I2, I4, and I1",
						"I1, I2, I3, and I4",
						"I4, I1, I2, and I3",
					],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 38 - Comparing In-Order and Out-of-Order Execution
				{
					q: "What is a major disadvantage of simple in-order execution when an instruction waits for memory?",
					a: [
						"Independent later instructions may be stalled unnecessarily",
						"The processor must use more physical registers than normal",
						"The processor cannot execute instructions that access memory",
						"The processor must retire instructions in reverse program order",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Out-of-order execution generally requires more complex hardware than simple in-order execution.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 39 - Explanation of Out-of-Order Execution
				{
					q: "What does the scheduling logic do when an instruction is delayed by a cache miss?",
					a: [
						"Searches for other instructions whose operands are ready",
						"Stops every execution unit until the memory operation finishes",
						"Removes all later instructions from the reorder buffer",
						"Changes the architectural register values to avoid the delay",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The reorder buffer helps preserve precise architectural state by retiring instructions in program order.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 40 - Anti-Dependency (WAR)
				{
					q: "In the example, why must I2 read R3 before I3 overwrites it?",
					a: [
						"I2 needs the value of R3 produced by I1",
						"I3 needs the value of R5 produced by I2",
						"I1 needs the new value of R3 produced by I3",
						"I2 and I3 must write to separate memory locations",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Register renaming can remove the false WAR dependency between I2 and I3 without removing the true dependency between I1 and I2.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 41 - Distinction Between Dependencies
				{
					q: "Which dependency cannot be eliminated through register renaming?",
					a: [
						"RAW — Read After Write",
						"WAR — Write After Read",
						"WAW — Write After Write",
						"Both WAR and WAW",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["WAR and WAW dependencies are false dependencies that can often be removed through register renaming.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 42 - Reorder Buffer
				{
					q: "What is the main purpose of a reorder buffer?",
					a: [
						"Temporarily storing instruction results until they can be committed in program order",
						"Storing branch predictions until the next program execution",
						"Holding instructions before they are fetched from the instruction cache",
						"Assigning architectural registers to their original memory locations",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The reorder buffer allows results to be committed to the register file in program order.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 43 - Modern Branch Prediction and Misprediction Penalties
				{
					q: "What is the main reason modern processors use branch prediction?",
					a: [
						"To avoid waiting for every branch outcome before continuing instruction execution",
						"To eliminate the need for conditional instructions in programs",
						"To ensure every instruction is completed in a single clock cycle",
						"To prevent instructions from being fetched before decoding",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Branch mispredictions can reduce the performance of superscalar processors.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 44 - Modern Branch Prediction and Misprediction Penalties
				{
					q: "What happens after a branch misprediction?",
					a: [
						"The processor discards affected speculative work and redirects fetching to the correct path",
						"The processor permanently removes the branch instruction from the program",
						"The processor commits the incorrect results before executing the correct path",
						"The processor restarts the entire computer to restore its instruction stream",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 45 - Why Branch Prediction Is Needed
				{
					q: "Why can a conditional branch interrupt the smooth flow of a processor pipeline?",
					a: [
						"The processor may not immediately know which instruction should execute next",
						"The processor must always clear its physical registers before a branch",
						"The branch instruction prevents the processor from accessing main memory",
						"The processor must change its clock frequency to evaluate the condition",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Branch prediction allows a processor to continue working instead of waiting for every branch condition to be resolved.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 46 - How Modern Branch Prediction Works
				{
					q: "What information can a modern branch predictor use to predict future branch outcomes?",
					a: [
						"Recent branch behaviour and program execution history",
						"The total amount of physical memory installed",
						"The number of architectural registers in the instruction set",
						"The order in which files were loaded by the operating system",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["A branch predictor can learn that a loop's branch is usually taken during repeated iterations.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 47 - What Happens When a Prediction Is Wrong?
				{
					q: "What is the branch misprediction penalty?",
					a: [
						"The wasted time caused by discarding incorrect speculative work and restarting on the correct path",
						"The additional time required to rename architectural registers before execution",
						"The number of cycles required to fetch every instruction from main memory",
						"The time needed to execute both possible paths of a conditional branch",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The branch misprediction penalty depends on the processor's design and how far speculative execution has progressed.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 48 - A Simple Numerical Example
				{
					q: "What is the purpose of a numerical branch prediction example?",
					a: [
						"To illustrate how branch prediction penalties can affect processor performance",
						"To demonstrate how physical registers are allocated during instruction decoding",
						"To calculate the number of execution units required by a program",
						"To compare the memory capacity of different processor architectures",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["A numerical branch prediction example can be used to demonstrate the cost of incorrect predictions.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 49 - Speculative Execution and In-Order Retirement
				{
					q: "What happens to speculative results when a branch prediction is incorrect?",
					a: [
						"They are discarded if they depend on the incorrect predicted path",
						"They are committed before the processor evaluates the actual branch",
						"They are permanently stored in the architectural register file",
						"They are reused as the results of the correct branch path",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Speculative execution allows instructions to execute before a branch outcome is confirmed, while in-order retirement preserves program correctness.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 50 - Speculative Execution Example
				{
					q: "In the conditional example, why might the processor execute one branch before knowing whether x > 0?",
					a: [
						"It predicts which path is likely and begins executing that path",
						"It executes both branches and permanently commits both results",
						"It removes the condition and assumes the first branch is always correct",
						"It waits until every instruction in the program has completed",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Speculative execution can allow useful work to begin while a branch condition is still being evaluated.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 51 - If the Prediction Is Correct
				{
					q: "What happens when a branch prediction is correct?",
					a: [
						"The processor can continue and eventually commit the speculative results",
						"The processor must discard all instructions from the predicted path",
						"The processor must restart instruction fetching from the beginning",
						"The processor must wait for every execution unit to become idle",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["When the prediction is correct, the processor has already made progress along the correct execution path.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 52 - If the Prediction Is Incorrect
				{
					q: "What must the processor do after executing instructions along an incorrect predicted path?",
					a: [
						"Discard affected speculative work and resume from the correct path",
						"Commit the speculative results and continue with the predicted path",
						"Rename every architectural register and restart the operating system",
						"Continue executing the incorrect path until the program finishes",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Results from an incorrect speculative path must not become part of the official architectural state.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 53 - Why Can Instructions Execute Out of Order?
				{
					q: "Why can I2 and I3 execute while I1 waits for a cache miss?",
					a: [
						"They are independent of I1 and already have their required operands",
						"They both require the value that I1 is loading into R1",
						"They were fetched from a different program than I1",
						"They must complete before I1 is allowed to access memory",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Out-of-order execution allows independent instructions to make progress while another instruction waits for data.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 54 - In-Order Retirement
				{
					q: "What happens when I2 and I3 finish before I1 in a processor using a reorder buffer?",
					a: [
						"Their results wait until they can be retired in program order",
						"Their results are immediately committed ahead of I1",
						"Their results are discarded because they finished too early",
						"Their results are moved into the instruction cache",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["In-order retirement helps preserve precise exceptions and a consistent architectural state.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 55 - Speculative Execution and In-Order Retirement Diagram
				{
					q: "What is the main principle illustrated by the speculative execution and retirement diagram?",
					a: [
						"Instructions may execute speculatively, but only correct results become official program state",
						"Instructions must always execute and retire in exactly the same cycle",
						"Speculative instructions are always committed before branch instructions",
						"The processor must complete every instruction before beginning another",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["A processor can execute instructions from a predicted path while delaying their official commitment.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 56 - Machine Parallelism in Modern CPUs
				{
					q: "What does a wider issue width allow a processor to do?",
					a: [
						"Issue more instructions per clock cycle when suitable instructions and resources are available",
						"Execute every instruction in the program regardless of dependencies",
						"Eliminate the need for instruction scheduling and register renaming",
						"Guarantee that every execution unit remains active during each cycle",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["A larger instruction window can reveal more independent work, but it also increases hardware complexity and resource requirements.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 57 - Machine Parallelism Flow
				{
					q: "What is the purpose of the machine parallelism flow?",
					a: [
						"To illustrate how hardware resources and scheduling support parallel instruction execution",
						"To show how programs are divided into separate operating system processes",
						"To explain how memory addresses are converted into physical addresses",
						"To demonstrate how instructions are stored in the register file",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Machine parallelism depends on both available hardware resources and the ability to identify ready instructions.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 58 - Explanation of Machine Parallelism
				{
					q: "Why does a larger instruction window not guarantee better processor performance?",
					a: [
						"The program may still have dependencies or other limitations that prevent parallel execution",
						"The processor must reduce its clock frequency whenever the window grows",
						"A larger window prevents the processor from using multiple execution units",
						"The instruction window automatically increases the number of branch mispredictions",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["A four-issue processor may issue fewer than four instructions per cycle because of dependencies or unavailable resources.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 59 - Speedups of Machine Organizations Without Procedural Dependencies
				{
					q: "What is the main purpose of comparing speedups across different machine organizations?",
					a: [
						"To examine how additional parallel execution capability can improve instruction throughput",
						"To determine how much physical memory is required by each instruction set",
						"To compare the number of architectural registers in different processors",
						"To calculate the number of branch instructions in a typical program",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The speedup possible from additional machine parallelism depends on the instructions available to execute independently.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 60 - Why More Issue Width Does Not Always Mean More Performance
				{
					q: "What does issue width represent?",
					a: [
						"The maximum number of instructions a processor can issue during one clock cycle",
						"The number of instructions that must finish before the next clock cycle",
						"The number of physical registers available for instruction renaming",
						"The number of pipeline stages used to execute a single instruction",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 61 - Independent Instructions Example
				{
					q: "Why can a 4-wide processor potentially issue all four instructions in Example A during one cycle?",
					a: [
						"The instructions are independent and suitable execution resources are available",
						"The instructions all depend on the same result from the first instruction",
						"The processor executes each instruction in a separate clock cycle",
						"The instructions use the same destination register and must be combined",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["A 2-wide processor requires at least two issue cycles to issue four independent instructions.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 62 - Dependent Instructions Example
				{
					q: "Why can a 4-wide processor not execute all four additions simultaneously in Example B?",
					a: [
						"Each instruction depends on the result produced by the preceding instruction",
						"The processor has fewer architectural registers than the instruction sequence requires",
						"All four instructions require access to the same memory address",
						"The processor cannot execute addition instructions in parallel",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Increasing issue width cannot eliminate true data dependencies between instructions.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 63 - Branch Mispredictions
				{
					q: "How can branch mispredictions affect a processor with a wide issue width?",
					a: [
						"They can leave more potential issue slots unused while the processor recovers",
						"They automatically increase the number of instructions retired per cycle",
						"They allow instructions from both branch paths to be committed",
						"They remove the need for instruction scheduling after a branch",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Incorrect branch predictions can force the processor to discard speculative work and restart instruction fetching.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 64 - Execution-Unit Limitations
				{
					q: "Why might a 4-wide processor be unable to execute four instructions in the same cycle?",
					a: [
						"It may not have enough suitable execution units for the required operations",
						"It must always execute instructions in groups of two",
						"It cannot use multiple execution units with a shared instruction cache",
						"It must complete all memory operations before executing arithmetic",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 65 - Memory Delays
				{
					q: "How can a cache miss affect instruction execution?",
					a: [
						"It can delay instructions that require the unavailable memory data",
						"It automatically increases the processor's available issue width",
						"It removes dependencies between instructions using the same register",
						"It allows memory instructions to bypass all execution units",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 66 - Simple Comparison of Issue Widths
				{
					q: "What is the main advantage of a wider issue processor compared with a narrower issue processor?",
					a: [
						"It offers greater potential throughput when enough independent instructions and resources are available",
						"It eliminates the delays caused by dependent instructions and memory accesses",
						"It guarantees that branch mispredictions require fewer recovery cycles",
						"It removes the need for suitable execution units for each instruction",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["A wider issue processor provides more opportunities for parallel execution, not guaranteed proportional speedup.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 67 - Superscalar Execution
				{
					q: "What is the central idea demonstrated by superscalar execution?",
					a: [
						"Multiple independent instructions can be processed in parallel during the same clock cycle",
						"Every instruction must pass through the same execution unit sequentially",
						"Instructions are divided into smaller programs that run on separate computers",
						"The processor executes only one instruction until its results are committed",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Superscalar execution attempts to increase the amount of useful work completed per clock cycle.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 68 - Superscalar Implementation
				{
					q: "Which mechanism is required to maintain correct program state when multiple instructions execute in parallel?",
					a: [
						"A mechanism for committing results in the correct order",
						"A mechanism for preventing instructions from using physical registers",
						"A mechanism for forcing every execution unit to finish simultaneously",
						"A mechanism for removing all conditional branches from the program",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["A superscalar implementation requires mechanisms for detecting dependencies and initiating multiple instructions in parallel.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 69 - Summary
				{
					q: "Which statement best summarizes the performance limitations of modern superscalar processors?",
					a: [
						"Dependencies, branch mispredictions, resource conflicts, memory delays, and limited parallelism",
						"Instruction decoding, register naming, and clock frequency are the only significant limitations",
						"Physical register count and instruction cache size completely determine performance",
						"Increasing issue width removes most limitations once enough execution units are installed",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Modern superscalar processors use techniques such as register renaming, speculative execution, and in-order retirement to improve performance while preserving correct results.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},
			],
			MultiPart: [
				{
					q: "Instruction pipelining improves processor performance by allowing different stages of multiple instructions to overlap.",
					a: ["Continue to the first part"],
					c: 0,
					interaction: {
						type: "multi-part",
						parts: [
							{
								type: "multiple-choice",
								prompt:
									"Part 1 — What is the main purpose of instruction pipelining?",
								options: [
									"Reduce the execution time of every individual instruction",
									"Increase instruction throughput through overlapping execution",
									"Reduce the number of operations required per instruction",
									"Allow instructions to bypass the processor's control unit",
								],
								correctIndex: 1,
								explanation:
									"Pipelining increases instruction throughput by allowing multiple instructions to occupy different execution stages simultaneously.",
							},
							{
								type: "written",
								prompt:
									"Part 2 — Explain the difference between instruction throughput and instruction latency.",
								answer:
									"Throughput is the number of instructions completed within a given amount of time, while latency is the time required for one instruction to complete.",
								keywords: [
									"throughput",
									"instructions completed",
									"latency",
									"time for one instruction",
								],
							},
							{
								type: "written",
								prompt:
									"Part 3 — Why does pipelining not necessarily reduce the time required for one individual instruction to complete?",
								answer:
									"An individual instruction still has to pass through all of the pipeline stages. Pipelining overlaps the execution of different instructions rather than eliminating the stages an individual instruction must complete.",
								keywords: [
									"all stages",
									"overlapping",
									"multiple instructions",
									"does not eliminate stages",
								],
							},
							{
								type: "multiple-choice",
								prompt:
									"Part 4 — What is the theoretical maximum speedup of an ideal pipeline with k stages?",
								options: [
									"A speedup approaching the number of pipeline stages",
									"A speedup approaching half the number of stages",
									"A speedup approaching the number of instructions executed",
									"A speedup approaching twice the number of stages",
								],
								correctIndex: 0,
								explanation:
									"An ideal pipeline can theoretically approach a speedup equal to its number of stages, although real-world limitations reduce this.",
							},
						],
					},
				},
				{
					q: "A classic five-stage instruction pipeline divides instruction execution into separate stages that can process different instructions simultaneously.",
					a: ["Continue to the first part"],
					c: 0,
					interaction: {
						type: "multi-part",
						parts: [
							{
								type: "multiple-choice",
								prompt:
									"Part 1 — Which sequence correctly identifies the five stages of a classic instruction pipeline?",
								options: [
									"Fetch, Decode, Execute, Memory, Write Back",
									"Fetch, Calculate, Store, Decode, Complete",
									"Decode, Fetch, Memory, Execute, Write Back",
									"Fetch, Execute, Decode, Write Back, Memory",
								],
								correctIndex: 0,
								explanation:
									"The five stages are Instruction Fetch (IF), Instruction Decode (ID), Execute (EX), Memory Access (MEM), and Write Back (WB).",
							},
							{
								type: "written",
								prompt:
									"Part 2 — Briefly explain the purpose of each of the five pipeline stages.",
								answer:
									"IF retrieves the instruction from memory. ID decodes the instruction and reads the required registers. EX performs the operation or calculates an address. MEM accesses data memory for load and store instructions. WB writes the result into the destination register.",
								keywords: [
									"IF",
									"fetch",
									"ID",
									"decode",
									"registers",
									"EX",
									"execute",
									"MEM",
									"memory",
									"WB",
									"write back",
								],
							},
							{
								type: "multiple-choice",
								prompt:
									"Part 3 — Which pipeline stage accesses data memory for load and store instructions?",
								options: [
									"Instruction Fetch (IF)",
									"Instruction Decode (ID)",
									"Execute (EX)",
									"Memory Access (MEM)",
								],
								correctIndex: 3,
								explanation:
									"The MEM stage performs the data memory access required by load and store instructions.",
							},
							{
								type: "written",
								prompt:
									"Part 4 — Explain how multiple instructions can be processed simultaneously in a five-stage pipeline.",
								answer:
									"Different instructions occupy different pipeline stages during the same clock cycle. For example, one instruction may be executing while another is being decoded and another is being fetched.",
								keywords: [
									"different instructions",
									"different stages",
									"same clock cycle",
									"overlap",
									"simultaneously",
								],
							},
						],
					},
				},
				{
					q: "Conditional branches can interrupt the normal flow of a pipeline when the processor follows an incorrect execution path.",
					a: ["Continue to the first part"],
					c: 0,
					interaction: {
						type: "multi-part",
						parts: [
							{
								type: "multiple-choice",
								prompt:
									"Part 1 — What happens when a conditional branch is taken after incorrect instructions have entered the pipeline?",
								options: [
									"The processor completes the incorrect instructions before branching",
									"The processor clears instructions that are no longer useful",
									"The processor restarts the branch instruction from its first stage",
									"The processor delays the branch until all instructions finish",
								],
								correctIndex: 1,
								explanation:
									"Instructions from the incorrect execution path must be flushed so that the processor can continue from the correct branch destination.",
							},
							{
								type: "written",
								prompt:
									"Part 2 — Explain why instructions must be flushed after a branch misprediction.",
								answer:
									"The processor may have fetched and started executing instructions from the wrong branch path. These instructions must be discarded because they should not affect the program's final results.",
								keywords: [
									"wrong path",
									"incorrect instructions",
									"discarded",
									"branch destination",
									"correct execution",
								],
							},
							{
								type: "written",
								prompt:
									"Part 3 — How can flushing instructions affect processor performance?",
								answer:
									"Flushing wastes work that the processor has already performed. The pipeline must recover and fetch instructions from the correct path, causing delays and reducing instruction throughput.",
								keywords: [
									"wasted work",
									"pipeline recovery",
									"delay",
									"throughput",
									"stall",
								],
							},
							{
								type: "multiple-choice",
								prompt:
									"Part 4 — What is the main reason modern processors use branch prediction?",
								options: [
									"To avoid waiting for every branch outcome before continuing execution",
									"To eliminate the need for conditional instructions in programs",
									"To ensure every instruction completes in a single clock cycle",
									"To prevent instructions from being fetched before decoding",
								],
								correctIndex: 0,
								explanation:
									"Branch prediction allows the processor to predict the likely branch outcome and continue fetching and executing instructions without waiting for the branch to be resolved.",
							},
							{
								type: "written",
								prompt:
									"Part 5 — Explain how branch prediction and speculative execution work together.",
								answer:
									"Branch prediction estimates which path a conditional branch will take. Speculative execution allows the processor to begin executing instructions along that predicted path before the branch outcome is confirmed. If the prediction is incorrect, the speculative work is discarded.",
								keywords: [
									"predict",
									"branch outcome",
									"speculative execution",
									"predicted path",
									"discarded if incorrect",
								],
							},
						],
					},
				},
				{
					q: "Register renaming allows modern processors to eliminate false register dependencies and support out-of-order execution.",
					a: ["Continue to the first part"],
					c: 0,
					interaction: {
						type: "multi-part",
						parts: [
							{
								type: "multiple-choice",
								prompt: "Part 1 — What is a WAW (Write After Write) hazard?",
								options: [
									"An instruction reads a register before an earlier instruction writes to it",
									"Two instructions attempt to write to the same architectural register",
									"An instruction writes to a register before another instruction reads it",
									"Two instructions attempt to access the same memory location",
								],
								correctIndex: 1,
								explanation:
									"A WAW hazard occurs when two instructions write to the same architectural register, potentially causing an incorrect result if they complete out of order.",
							},
							{
								type: "written",
								prompt:
									"Part 2 — Explain why two instructions writing to the same architectural register can cause a problem when instructions complete out of order.",
								answer:
									"If a newer instruction finishes before an older instruction, the older instruction may finish later and overwrite the newer result. This can leave the register containing an incorrect value.",
								keywords: [
									"out of order",
									"older instruction",
									"newer instruction",
									"overwrite",
									"incorrect value",
								],
							},
							{
								type: "written",
								prompt:
									"Part 3 — Explain how register renaming eliminates a false WAW dependency.",
								answer:
									"Register renaming assigns different physical registers to instructions that write to the same architectural register. This prevents their results from overwriting each other during execution.",
								keywords: [
									"different physical registers",
									"architectural register",
									"separate results",
									"false dependency",
								],
							},
							{
								type: "multiple-choice",
								prompt:
									"Part 4 — What is the purpose of the Register Alias Table (RAT)?",
								options: [
									"It tracks which physical register currently holds each architectural register's latest value",
									"It records the order in which instructions are fetched from memory",
									"It determines which execution unit handles each instruction type",
									"It stores completed instructions until they are written to memory",
								],
								correctIndex: 0,
								explanation:
									"The RAT maps architectural registers to the physical registers currently holding their latest values.",
							},
							{
								type: "multiple-choice",
								prompt:
									"Part 5 — Which dependency cannot be eliminated through register renaming?",
								options: [
									"RAW — Read After Write",
									"WAR — Write After Read",
									"WAW — Write After Write",
									"Both WAR and WAW",
								],
								correctIndex: 0,
								explanation:
									"RAW is a true data dependency because an instruction genuinely needs a value produced by an earlier instruction. Register renaming cannot remove that requirement.",
							},
						],
					},
				},
				{
					q: "Superscalar processors improve instruction-level parallelism by allowing multiple independent instructions to be issued and processed during the same clock cycle.",
					a: ["Continue to the first part"],
					c: 0,
					interaction: {
						type: "multi-part",
						parts: [
							{
								type: "multiple-choice",
								prompt:
									"Part 1 — What is the central idea behind superscalar execution?",
								options: [
									"Multiple independent instructions can be processed in parallel during the same clock cycle",
									"Every instruction must pass through the same execution unit sequentially",
									"Instructions are divided into smaller programs that run on separate computers",
									"The processor executes only one instruction until its results are committed",
								],
								correctIndex: 0,
								explanation:
									"Superscalar processors can issue multiple instructions in one clock cycle and use multiple execution units to process independent operations.",
							},
							{
								type: "written",
								prompt:
									"Part 2 — Why must instructions be independent for a processor to execute them simultaneously?",
								answer:
									"Instructions with dependencies may require results from earlier instructions before they can execute. Independent instructions do not rely on each other's results and can therefore execute in parallel.",
								keywords: [
									"dependencies",
									"earlier results",
									"independent",
									"parallel execution",
								],
							},
							{
								type: "multiple-choice",
								prompt:
									"Part 3 — Which instruction pair contains a true data dependency?",
								options: [
									"ADD R1, R2, R3 followed by MOVE R4, R5",
									"ADD R1, R2, R3 followed by MOVE R3, R1",
									"ADD R1, R2, R3 followed by ADD R6, R7, R8",
									"MOVE R4, R5 followed by MOVE R6, R7",
								],
								correctIndex: 1,
								explanation:
									"The MOVE instruction needs the value produced in R1 by the preceding ADD instruction.",
							},
							{
								type: "written",
								prompt:
									"Part 4 — Why might a 4-wide processor be unable to execute four instructions during the same cycle?",
								answer:
									"The processor may not have enough suitable execution units, or the instructions may have dependencies that prevent simultaneous execution. Resource conflicts and unavailable operands can also limit the number issued.",
								keywords: [
									"execution units",
									"dependencies",
									"resource conflicts",
									"operands",
									"issue width",
								],
							},
							{
								type: "multiple-choice",
								prompt:
									"Part 5 — What is the purpose of the reorder buffer in a modern superscalar CPU?",
								options: [
									"To store instructions before they are decoded",
									"To ensure completed instructions retire in program order",
									"To assign architectural registers to memory addresses",
									"To predict the destination of conditional branches",
								],
								correctIndex: 1,
								explanation:
									"The reorder buffer allows instructions to execute out of order while ensuring their results are committed in the original program order.",
							},
						],
					},
				},
				{
					q: "Virtual memory uses paging and address translation to allow processes to use memory independently of the physical locations where their data is stored.",
					a: ["Continue to the first part"],
					c: 0,
					interaction: {
						type: "multi-part",
						parts: [
							{
								type: "multiple-choice",
								prompt:
									"Part 1 — What information makes up a logical address when using paging?",
								options: [
									"A frame number and a process identifier",
									"A page number and a relative address within the page",
									"A base address and a segment size",
									"A cache tag and a memory controller number",
								],
								correctIndex: 1,
								explanation:
									"A logical address contains a page number and an offset identifying a location within that page.",
							},
							{
								type: "written",
								prompt:
									"Part 2 — Explain how a page table translates a logical address into a physical address.",
								answer:
									"The page table uses the logical address's page number to find the corresponding physical frame number. The original offset is then combined with that frame number to form the physical address.",
								keywords: [
									"page number",
									"page table",
									"frame number",
									"offset",
									"physical address",
								],
							},
							{
								type: "multiple-choice",
								prompt:
									"Part 3 — What happens when a required page is not currently in main memory?",
								options: [
									"The processor permanently terminates the process",
									"The operating system generates a page fault",
									"The page is automatically converted into a physical frame",
									"The processor skips the instruction requiring the page",
								],
								correctIndex: 1,
								explanation:
									"A page fault occurs when a process references a page that is not currently in main memory.",
							},
							{
								type: "written",
								prompt: "Part 4 — What happens after a page fault occurs?",
								answer:
									"The operating system handles the page fault by locating the required page on secondary storage and bringing it into a physical memory frame. The process can then continue once the page is available.",
								keywords: [
									"operating system",
									"page fault",
									"secondary storage",
									"physical frame",
									"load page",
									"resume",
								],
							},
							{
								type: "multiple-choice",
								prompt:
									"Part 5 — What problem does the Translation Lookaside Buffer (TLB) help reduce?",
								options: [
									"Repeated page-table memory accesses during address translation",
									"The amount of disk space required for program files",
									"The number of processes waiting for I/O",
									"The need to store instructions in main memory",
								],
								correctIndex: 0,
								explanation:
									"The TLB caches recently used page-table entries to make virtual-to-physical address translation faster.",
							},
							{
								type: "written",
								prompt:
									"Part 6 — Explain the difference between a TLB hit and a TLB miss.",
								answer:
									"A TLB hit occurs when the required page-table entry is found in the TLB, allowing translation to proceed quickly. A TLB miss occurs when the entry is not found, so the processor must access the page table to obtain the translation.",
								keywords: [
									"TLB hit",
									"entry found",
									"TLB miss",
									"entry not found",
									"page table",
									"translation",
								],
							},
						],
					},
				},

				{
					q: "A computer's CPU contains several components and registers that work together to execute instructions.",
					a: ["Continue to the first part"],
					c: 0,
					interaction: {
						type: "multi-part",
						parts: [
							{
								type: "multiple-choice",
								prompt: "Part 1 — What does CPU stand for?",
								options: [
									"Central Processing Unit",
									"Computer Processing Utility",
									"Central Program Unit",
									"Computer Performance Unit",
								],
								correctIndex: 0,
								explanation:
									"CPU stands for Central Processing Unit. It executes instructions and performs the main processing tasks of a computer.",
							},
							{
								type: "multiple-choice",
								prompt: "Part 2 — What does ALU stand for?",
								options: [
									"Arithmetic Logic Unit",
									"Automated Loading Unit",
									"Advanced Logical Utility",
									"Arithmetic Linking Utility",
								],
								correctIndex: 0,
								explanation:
									"The Arithmetic Logic Unit performs arithmetic calculations and logical operations.",
							},
							{
								type: "multiple-choice",
								prompt:
									"Part 3 — What is the primary responsibility of the Control Unit (CU)?",
								options: [
									"Coordinate and control CPU operations",
									"Permanently store program instructions",
									"Perform all arithmetic calculations",
									"Provide long-term data storage",
								],
								correctIndex: 0,
								explanation:
									"The Control Unit directs and coordinates the activities required to execute instructions.",
							},
							{
								type: "multiple-choice",
								prompt: "Part 4 — What does the Program Counter (PC) contain?",
								options: [
									"The address of the next instruction",
									"The result of the latest calculation",
									"The instruction currently being decoded",
									"The address of the current data value",
								],
								correctIndex: 0,
								explanation:
									"The Program Counter holds the address of the next instruction to be fetched.",
							},
							{
								type: "multiple-choice",
								prompt:
									"Part 5 — What is the purpose of the Instruction Register (IR)?",
								options: [
									"Hold the instruction currently being executed",
									"Store the address of the next instruction",
									"Hold data being transferred to memory",
									"Store the results of arithmetic operations",
								],
								correctIndex: 0,
								explanation:
									"The Instruction Register holds the instruction that the CPU is currently processing.",
							},
							{
								type: "multiple-choice",
								prompt:
									"Part 6 — Which pair correctly describes the MAR and MBR?",
								options: [
									"MAR holds a memory address; MBR holds transferred data",
									"MAR holds an instruction; MBR holds the next address",
									"MAR performs calculations; MBR controls instruction execution",
									"MAR stores program counters; MBR stores operation codes",
								],
								correctIndex: 0,
								explanation:
									"The Memory Address Register (MAR) holds the address being accessed, while the Memory Buffer Register (MBR) holds data being transferred to or from memory.",
							},
						],
					},
				},
				{
					q: "A five-stage instruction pipeline divides instruction execution into smaller stages that can overlap.",
					a: ["Continue to the first part"],
					c: 0,
					interaction: {
						type: "multi-part",
						parts: [
							{
								type: "multiple-choice",
								prompt:
									"Part 1 — What does IF stand for in a five-stage pipeline?",
								options: [
									"Instruction Fetch",
									"Instruction Format",
									"Internal Function",
									"Instruction Forward",
								],
								correctIndex: 0,
								explanation:
									"IF stands for Instruction Fetch, where the CPU retrieves an instruction from memory.",
							},
							{
								type: "multiple-choice",
								prompt: "Part 2 — What does ID stand for?",
								options: [
									"Instruction Decode",
									"Instruction Dispatch",
									"Internal Data",
									"Input Division",
								],
								correctIndex: 0,
								explanation:
									"ID stands for Instruction Decode, where the instruction is interpreted and its required operands are identified.",
							},
							{
								type: "multiple-choice",
								prompt: "Part 3 — What does EX stand for?",
								options: ["Execute", "Extract", "Exchange", "Examine"],
								correctIndex: 0,
								explanation:
									"EX is the Execute stage, where operations such as arithmetic calculations or address calculations are performed.",
							},
							{
								type: "multiple-choice",
								prompt: "Part 4 — What does MEM stand for?",
								options: [
									"Memory Access",
									"Memory Execution",
									"Main Execution",
									"Memory Exchange",
								],
								correctIndex: 0,
								explanation:
									"MEM is the Memory Access stage, which handles memory operations such as loads and stores.",
							},
							{
								type: "multiple-choice",
								prompt: "Part 5 — What does WB stand for?",
								options: [
									"Write Back",
									"Work Buffer",
									"Word Branch",
									"Write Buffer",
								],
								correctIndex: 0,
								explanation:
									"WB is the Write Back stage, where the result is written into a destination register.",
							},
							{
								type: "multiple-choice",
								prompt:
									"Part 6 — Which stage normally accesses data memory for a load or store instruction?",
								options: [
									"Instruction Fetch",
									"Instruction Decode",
									"Execute",
									"Memory Access",
								],
								correctIndex: 3,
								explanation:
									"The MEM stage accesses data memory when an instruction performs a load or store.",
							},
						],
					},
				},
				{
					q: "Flynn's Taxonomy classifies computer architectures according to the number of instruction streams and data streams they process.",
					a: ["Continue to the first part"],
					c: 0,
					interaction: {
						type: "multi-part",
						parts: [
							{
								type: "multiple-choice",
								prompt: "Part 1 — What does SISD stand for?",
								options: [
									"Single Instruction, Single Data",
									"Single Instruction, Shared Data",
									"Sequential Instruction, Single Data",
									"Shared Instruction, Shared Data",
								],
								correctIndex: 0,
								explanation:
									"SISD stands for Single Instruction, Single Data. It describes a traditional sequential computer processing one instruction stream and one data stream.",
							},
							{
								type: "multiple-choice",
								prompt: "Part 2 — What does SIMD stand for?",
								options: [
									"Single Instruction, Multiple Data",
									"Single Instruction, Managed Data",
									"Sequential Instruction, Multiple Data",
									"Shared Instruction, Multiple Data",
								],
								correctIndex: 0,
								explanation:
									"SIMD stands for Single Instruction, Multiple Data. The same instruction is applied to multiple data elements.",
							},
							{
								type: "multiple-choice",
								prompt: "Part 3 — What does MISD stand for?",
								options: [
									"Multiple Instruction, Single Data",
									"Multiple Instruction, Shared Data",
									"Managed Instruction, Single Data",
									"Multiple Input, Single Data",
								],
								correctIndex: 0,
								explanation:
									"MISD stands for Multiple Instruction, Single Data. Multiple instruction streams operate on the same data stream.",
							},
							{
								type: "multiple-choice",
								prompt: "Part 4 — What does MIMD stand for?",
								options: [
									"Multiple Instruction, Multiple Data",
									"Multiple Instruction, Managed Data",
									"Multiple Input, Multiple Data",
									"Managed Instruction, Multiple Data",
								],
								correctIndex: 0,
								explanation:
									"MIMD stands for Multiple Instruction, Multiple Data. Different processors can execute different instructions on different data.",
							},
							{
								type: "multiple-choice",
								prompt:
									"Part 5 — Which architecture applies the same instruction to many data elements simultaneously?",
								options: ["SISD", "SIMD", "MISD", "MIMD"],
								correctIndex: 1,
								explanation:
									"SIMD applies one instruction across multiple data elements, making it useful for vector and data-parallel operations.",
							},
							{
								type: "multiple-choice",
								prompt:
									"Part 6 — Which architecture allows multiple processors to execute different instruction streams on different data?",
								options: ["SISD", "SIMD", "MISD", "MIMD"],
								correctIndex: 3,
								explanation:
									"MIMD supports independent instruction streams and data streams across multiple processors.",
							},
						],
					},
				},
				{
					q: "RISC and CISC are two approaches to designing a processor's instruction set architecture.",
					a: ["Continue to the first part"],
					c: 0,
					interaction: {
						type: "multi-part",
						parts: [
							{
								type: "multiple-choice",
								prompt: "Part 1 — What does RISC stand for?",
								options: [
									"Reduced Instruction Set Computer",
									"Rapid Instruction System Controller",
									"Reduced Internal Storage Computer",
									"Register Instruction Set Control",
								],
								correctIndex: 0,
								explanation:
									"RISC stands for Reduced Instruction Set Computer. It emphasizes a relatively simple instruction set.",
							},
							{
								type: "multiple-choice",
								prompt: "Part 2 — What does CISC stand for?",
								options: [
									"Complex Instruction Set Computer",
									"Central Instruction System Controller",
									"Complex Internal Storage Computer",
									"Combined Instruction Set Control",
								],
								correctIndex: 0,
								explanation:
									"CISC stands for Complex Instruction Set Computer. It supports a larger and more complex set of instructions.",
							},
							{
								type: "multiple-choice",
								prompt:
									"Part 3 — Which characteristic is commonly associated with RISC?",
								options: [
									"A simpler instruction set",
									"A larger set of complex instructions",
									"Instructions with many addressing modes",
									"Instructions that always access memory",
								],
								correctIndex: 0,
								explanation:
									"RISC architectures generally use simpler instructions that are designed for efficient execution.",
							},
							{
								type: "multiple-choice",
								prompt:
									"Part 4 — Which characteristic is commonly associated with CISC?",
								options: [
									"A larger set of complex instructions",
									"Only simple register operations",
									"A requirement for fixed-length instructions",
									"A restriction to one addressing mode",
								],
								correctIndex: 0,
								explanation:
									"CISC architectures provide more complex instructions, sometimes allowing a single instruction to perform several operations.",
							},
							{
								type: "multiple-choice",
								prompt:
									"Part 5 — Which approach is commonly associated with a load/store architecture?",
								options: ["RISC", "CISC", "MISD", "SISD"],
								correctIndex: 0,
								explanation:
									"RISC commonly uses a load/store approach, where memory is accessed through explicit load and store instructions while arithmetic operations work mainly on registers.",
							},
							{
								type: "multiple-choice",
								prompt:
									"Part 6 — Which statement best describes the difference between RISC and CISC?",
								options: [
									"RISC emphasizes simpler instructions; CISC supports more complex instructions",
									"RISC uses multiple processors; CISC uses only one processor",
									"RISC processes multiple data streams; CISC processes one data stream",
									"RISC requires virtual memory; CISC requires physical memory",
								],
								correctIndex: 0,
								explanation:
									"The main distinction is their instruction-set design: RISC favors simpler instructions, while CISC includes more complex instructions.",
							},
						],
					},
				},
				{
					q: "Virtual memory uses memory-management mechanisms to provide processes with an organized address space and manage access to physical memory.",
					a: ["Continue to the first part"],
					c: 0,
					interaction: {
						type: "multi-part",
						parts: [
							{
								type: "multiple-choice",
								prompt: "Part 1 — What does MMU stand for?",
								options: [
									"Memory Management Unit",
									"Main Memory Utility",
									"Memory Mapping User",
									"Multiple Memory Unit",
								],
								correctIndex: 0,
								explanation:
									"The Memory Management Unit handles memory-related operations such as translating virtual addresses into physical addresses.",
							},
							{
								type: "multiple-choice",
								prompt: "Part 2 — What does TLB stand for?",
								options: [
									"Translation Lookaside Buffer",
									"Temporary Location Buffer",
									"Translated Logical Block",
									"Transfer Lookup Base",
								],
								correctIndex: 0,
								explanation:
									"The Translation Lookaside Buffer is a cache that stores recently used virtual-to-physical address translations.",
							},
							{
								type: "multiple-choice",
								prompt: "Part 3 — What is a page in virtual memory?",
								options: [
									"A fixed-size block of virtual memory",
									"A variable-size section of a CPU register",
									"A physical processor execution unit",
									"A temporary copy of an instruction",
								],
								correctIndex: 0,
								explanation:
									"Virtual memory is divided into fixed-size blocks called pages.",
							},
							{
								type: "multiple-choice",
								prompt: "Part 4 — What is a page frame?",
								options: [
									"A fixed-size block of physical memory",
									"A section of a virtual address",
									"A record containing CPU instructions",
									"A temporary storage location in a register",
								],
								correctIndex: 0,
								explanation:
									"Physical memory is divided into fixed-size blocks called page frames. A virtual page can be placed into a page frame.",
							},
							{
								type: "multiple-choice",
								prompt: "Part 5 — What is a page table used for?",
								options: [
									"Map virtual pages to physical page frames",
									"Store the instructions waiting to execute",
									"Record the order of CPU pipeline stages",
									"Determine which processes receive CPU time",
								],
								correctIndex: 0,
								explanation:
									"The page table stores the mappings used to translate virtual page numbers into physical page-frame locations.",
							},
							{
								type: "multiple-choice",
								prompt: "Part 6 — What is a page fault?",
								options: [
									"An access to a page that is not currently in physical memory",
									"An error caused by a full CPU instruction register",
									"A failure to locate the next instruction in a pipeline",
									"An attempt to access a register that does not exist",
								],
								correctIndex: 0,
								explanation:
									"A page fault occurs when a process accesses a virtual page that is not currently resident in physical memory.",
							},
							{
								type: "multiple-choice",
								prompt: "Part 7 — What is demand paging?",
								options: [
									"Loading pages into memory when they are needed",
									"Loading every page before a process begins",
									"Keeping all virtual pages permanently in cache",
									"Moving instructions directly into CPU registers",
								],
								correctIndex: 0,
								explanation:
									"Demand paging loads a page into physical memory when it is first needed rather than loading every page in advance.",
							},
							{
								type: "multiple-choice",
								prompt: "Part 8 — What does thrashing describe?",
								options: [
									"Excessive paging that reduces useful processing",
									"Repeated execution of the same CPU instruction",
									"A processor switching between pipeline stages",
									"A cache storing too many recently used values",
								],
								correctIndex: 0,
								explanation:
									"Thrashing occurs when the system spends excessive time moving pages between memory and storage instead of performing useful work.",
							},
						],
					},
				},
				{
					q: "Parallel computer architectures use different processor and memory organizations to perform operations on data.",
					a: ["Continue to the first part"],
					c: 0,
					interaction: {
						type: "multi-part",
						parts: [
							{
								type: "multiple-choice",
								prompt: "Part 1 — Which statement describes SIMD processing?",
								options: [
									"One instruction operates on multiple data elements",
									"Multiple instructions operate on one data element",
									"Each processor executes one instruction sequentially",
									"Processors execute unrelated programs without coordination",
								],
								correctIndex: 0,
								explanation:
									"SIMD performs the same operation on multiple data elements using a single instruction stream.",
							},
							{
								type: "multiple-choice",
								prompt: "Part 2 — Which statement describes MIMD processing?",
								options: [
									"Multiple processors execute different instructions on different data",
									"One processor executes one instruction on multiple data",
									"Multiple processors execute the same instruction on one data item",
									"One processor executes multiple instructions in a fixed sequence",
								],
								correctIndex: 0,
								explanation:
									"MIMD allows multiple processors to execute different instruction streams on different data.",
							},
							{
								type: "multiple-choice",
								prompt:
									"Part 3 — Which type of workload is particularly suitable for SIMD?",
								options: [
									"Applying the same operation to many data elements",
									"Executing unrelated tasks with different instructions",
									"Running separate operating systems on different machines",
									"Processing instructions that depend on unpredictable results",
								],
								correctIndex: 0,
								explanation:
									"SIMD is useful when the same operation must be repeated across many data elements, such as vector or image-processing operations.",
							},
							{
								type: "multiple-choice",
								prompt:
									"Part 4 — Which architecture is commonly associated with multicore processors executing independent tasks?",
								options: ["SISD", "SIMD", "MISD", "MIMD"],
								correctIndex: 3,
								explanation:
									"MIMD supports multiple processors or cores executing different instructions on different data.",
							},
							{
								type: "multiple-choice",
								prompt:
									"Part 5 — What is the key difference between SIMD and MIMD?",
								options: [
									"SIMD uses one instruction stream; MIMD uses multiple instruction streams",
									"SIMD uses multiple processors; MIMD uses only one processor",
									"SIMD uses physical memory; MIMD uses virtual memory",
									"SIMD executes sequentially; MIMD cannot execute in parallel",
								],
								correctIndex: 0,
								explanation:
									"SIMD applies one instruction stream to multiple data elements, whereas MIMD allows different instruction streams to execute independently.",
							},
						],
					},
				},
				{
					q: "Cache memory improves performance by keeping frequently or recently accessed data closer to the CPU.",
					a: ["Continue to the first part"],
					c: 0,
					interaction: {
						type: "multi-part",
						parts: [
							{
								type: "multiple-choice",
								prompt: "Part 1 — What is temporal locality?",
								options: [
									"Recently accessed data is likely to be accessed again soon",
									"Nearby memory locations are likely to be accessed together",
									"Data is permanently stored in the fastest memory",
									"Instructions are always executed in their original order",
								],
								correctIndex: 0,
								explanation:
									"Temporal locality means that recently accessed data or instructions are likely to be accessed again in the near future.",
							},
							{
								type: "multiple-choice",
								prompt: "Part 2 — What is spatial locality?",
								options: [
									"Nearby memory locations are likely to be accessed soon",
									"Recently accessed data is likely to be accessed again",
									"Data is copied to registers after every instruction",
									"Memory locations are accessed in random order",
								],
								correctIndex: 0,
								explanation:
									"Spatial locality means that accessing one memory location makes it likely that nearby locations will be accessed soon.",
							},
							{
								type: "multiple-choice",
								prompt:
									"Part 3 — A program repeatedly accesses the same variable inside a loop. Which principle does this demonstrate?",
								options: [
									"Temporal locality",
									"Spatial locality",
									"Virtual addressing",
									"Instruction pipelining",
								],
								correctIndex: 0,
								explanation:
									"Repeatedly accessing the same variable demonstrates temporal locality because the same data is used again shortly after its previous access.",
							},
							{
								type: "multiple-choice",
								prompt:
									"Part 4 — A program reads consecutive elements of an array. Which principle does this demonstrate?",
								options: [
									"Temporal locality",
									"Spatial locality",
									"Branch prediction",
									"Out-of-order execution",
								],
								correctIndex: 1,
								explanation:
									"Reading consecutive array elements demonstrates spatial locality because nearby memory locations are accessed.",
							},
							{
								type: "multiple-choice",
								prompt:
									"Part 5 — Which ordering correctly describes a typical cache hierarchy from fastest to slowest?",
								options: [
									"L1, L2, L3, Main Memory",
									"Main Memory, L3, L2, L1",
									"L3, Main Memory, L1, L2",
									"L2, L1, Main Memory, L3",
								],
								correctIndex: 0,
								explanation:
									"L1 is generally the smallest and fastest cache, followed by L2 and L3. Main memory is larger but slower.",
							},
							{
								type: "multiple-choice",
								prompt: "Part 6 — What happens during a cache hit?",
								options: [
									"The requested data is found in the cache",
									"The requested data must be retrieved from storage",
									"The cache is cleared before the next instruction",
									"The processor pauses until memory is rewritten",
								],
								correctIndex: 0,
								explanation:
									"A cache hit occurs when the requested data is already stored in the cache, allowing it to be accessed without retrieving it from a slower memory level.",
							},
						],
					},
				},
				{
					q: "Multiprocessor systems can use different memory organizations and processor arrangements, including UMA, NUMA, SMP, and clusters.",
					a: ["Continue to the first part"],
					c: 0,
					interaction: {
						type: "multi-part",
						parts: [
							{
								type: "multiple-choice",
								prompt: "Part 1 — What does UMA stand for?",
								options: [
									"Uniform Memory Access",
									"Unified Machine Architecture",
									"Universal Memory Allocation",
									"Uniform Machine Access",
								],
								correctIndex: 0,
								explanation:
									"UMA stands for Uniform Memory Access. Memory access time is generally the same for each processor.",
							},
							{
								type: "multiple-choice",
								prompt: "Part 2 — What does NUMA stand for?",
								options: [
									"Non-Uniform Memory Access",
									"Networked Unified Memory Architecture",
									"Non-Universal Machine Access",
									"Numerical Memory Allocation",
								],
								correctIndex: 0,
								explanation:
									"NUMA stands for Non-Uniform Memory Access. Memory access time depends on where the memory is located relative to the processor.",
							},
							{
								type: "multiple-choice",
								prompt: "Part 3 — What is the main characteristic of UMA?",
								options: [
									"All processors have approximately equal memory access time",
									"Each processor can only access its own private memory",
									"Memory access time depends on the processor's location",
									"Processors must communicate through separate networks",
								],
								correctIndex: 0,
								explanation:
									"In UMA systems, processors share a common memory space with approximately uniform access times.",
							},
							{
								type: "multiple-choice",
								prompt: "Part 4 — What is the main characteristic of NUMA?",
								options: [
									"Memory access time varies depending on memory location",
									"Every processor has identical access time to all memory",
									"Processors cannot share data with one another",
									"All memory must be accessed through external storage",
								],
								correctIndex: 0,
								explanation:
									"In NUMA systems, a processor can access its local memory faster than memory attached to another processor.",
							},
							{
								type: "multiple-choice",
								prompt: "Part 5 — What does SMP stand for?",
								options: [
									"Symmetric Multiprocessing",
									"Shared Memory Processing",
									"Sequential Machine Programming",
									"Systematic Multiprocessor Performance",
								],
								correctIndex: 0,
								explanation:
									"SMP stands for Symmetric Multiprocessing. It describes a system with multiple comparable processors sharing resources under one operating system.",
							},
							{
								type: "multiple-choice",
								prompt: "Part 6 — What is a computer cluster?",
								options: [
									"A group of interconnected computers working together",
									"A single processor containing several execution stages",
									"A memory unit shared by registers inside one CPU",
									"A collection of instructions stored in a cache",
								],
								correctIndex: 0,
								explanation:
									"A cluster connects multiple computers so they can work together as a coordinated system.",
							},
							{
								type: "multiple-choice",
								prompt:
									"Part 7 — Which statement best distinguishes a cluster from a typical shared-memory multiprocessor?",
								options: [
									"A cluster consists of interconnected computers rather than processors sharing one main memory",
									"A cluster must use one processor while a multiprocessor uses several",
									"A cluster cannot execute tasks in parallel while a multiprocessor can",
									"A cluster stores instructions in cache while a multiprocessor uses registers",
								],
								correctIndex: 0,
								explanation:
									"A cluster combines separate computers connected through a network, while a shared-memory multiprocessor has multiple processors accessing shared system memory.",
							},
						],
					},
				},
			],
		},
	},

	CloudComp: {
		quiz1: [
			{
				q: "What is cloud computing?",
				a: [
					"On-demand delivery of computing resources over the internet with usage-based billing",
					"The process of constructing and owning physical data centers for local workloads",
					"A programming language used specifically to write applications for internet hosting",
					"A physical computer component installed inside a single user's workstation",
				],
				c: 0,
			},

			{
				q: "Which of the following is a key component of cloud computing?",
				a: [
					"Compute",
					"Keyboard manufacturing",
					"Desktop publishing",
					"Physical cabling only",
				],
				c: 0,
			},

			{
				q: "Which type of storage is listed as a cloud computing component?",
				a: [
					"Object storage",
					"Tape-only storage",
					"BIOS storage",
					"CPU storage",
				],
				c: 0,
			},

			{
				q: "Which of the following is an example of cloud networking?",
				a: ["VPCs", "CPU registers", "RAM slots", "USB ports"],
				c: 0,
			},

			{
				q: "What does cloud computing abstract?",
				a: [
					"Physical infrastructure",
					"All software code",
					"User passwords",
					"Programming languages",
				],
				c: 0,
			},

			{
				q: "What allows organizations to scale globally without owning hardware?",
				a: [
					"Cloud abstraction of physical infrastructure",
					"Local-only storage",
					"Manual hardware installation",
					"Single-user operating systems",
				],
				c: 0,
			},

			{
				q: "What type of billing is associated with cloud computing?",
				a: [
					"Usage-based billing",
					"One-time hardware-only billing",
					"Paper-based billing",
					"No billing",
				],
				c: 0,
			},

			{
				q: "Which database types are used for cloud computing components?",
				a: [
					"SQL and NoSQL",
					"Only spreadsheets",
					"Only CSV files",
					"Only graphing databases",
				],
				c: 0,
			},

			{
				q: "What does on-demand self-service mean?",
				a: [
					"Users can provision resources automatically without human intervention",
					"Users must call a technician for every resource",
					"Resources can only be provisioned once per year",
					"Users cannot provision resources themselves",
				],
				c: 0,
			},

			{
				q: "What does broad network access mean in cloud computing?",
				a: [
					"Services are accessible through standard networks and devices",
					"Services can only be accessed from one computer",
					"Services require physical access to a data center",
					"Services are disconnected from networks",
				],
				c: 0,
			},

			{
				q: "Which cloud characteristic involves providers pooling resources for multiple customers?",
				a: [
					"Resource pooling",
					"Measured service",
					"Broad network access",
					"Rapid deployment",
				],
				c: 0,
			},

			{
				q: "What is multi-tenancy associated with?",
				a: [
					"Resource pooling",
					"Binary storage",
					"Physical isolation of every customer",
					"Manual software installation",
				],
				c: 0,
			},

			{
				q: "What does rapid elasticity allow cloud resources to do?",
				a: [
					"Scale up or down automatically based on demand",
					"Remain permanently fixed",
					"Only increase once",
					"Be manually removed from data centers",
				],
				c: 0,
			},

			{
				q: "What does measured service involve?",
				a: [
					"Monitoring, controlling, and billing usage based on consumption",
					"Providing and allocating resources without tracking usage",
					"Limiting and reserving resources regardless of usage",
					"Managing and deploying resources without measuring usage",
				],
				c: 0,
			},

			{
				q: "What computing approach was introduced by mainframes and time-sharing in the 1960s?",
				a: [
					"Shared computing",
					"Serverless computing",
					"Edge computing",
					"Container orchestration",
				],
				c: 0,
			},

			{
				q: "What technology enabled hardware abstraction in the 1990s?",
				a: [
					"Virtualization",
					"Serverless functions",
					"API gateways",
					"Object storage",
				],
				c: 0,
			},

			{
				q: "Which company is mentioned in connection with virtualization in the 1990s?",
				a: ["VMware", "Salesforce", "Oracle", "Microsoft"],
				c: 0,
			},

			{
				q: "What matured during the 2000s in Cloud Computing?",
				a: [
					"Web services and distributed systems",
					"Quantum computing and AI chips",
					"Edge computing only",
					"Mobile app stores",
				],
				c: 0,
			},

			{
				q: "What happened in 2006 that marked commercial cloud adoption?",
				a: [
					"AWS launched EC2 and S3",
					"Docker was released",
					"Kubernetes became available",
					"Azure launched",
				],
				c: 0,
			},

			{
				q: "Which technologies transformed application deployment during the 2010s?",
				a: [
					"Containers and orchestration",
					"Mainframes and time-sharing",
					"Physical servers and tape drives",
					"Only SQL databases",
				],
				c: 0,
			},

			{
				q: "Which technology is used to create and run containers?",
				a: ["Docker", "VMware", "EC2", "Salesforce"],
				c: 0,
			},

			{
				q: "Which technology is used to manage and orchestrate containers?",
				a: ["Kubernetes", "S3", "Azure App Services", "Google Workspace"],
				c: 0,
			},

			{
				q: "Which cloud technologies are described as dominating the 2020s?",
				a: [
					"Serverless, edge computing, AI-driven cloud services, and multi-cloud architectures",
					"Legacy mainframes supported by removable floppy disks and magnetic tape drives",
					"Dedicated physical server fleets with no managed or serverless services",
					"Standalone desktop applications installed and operated on local computers",
				],
				c: 0,
			},

			{
				q: "Cloud computing is the result of decades of innovation in what area?",
				a: [
					"Distributed systems",
					"Word processing",
					"Desktop publishing",
					"Computer graphics",
				],
				c: 0,
			},

			{
				q: "Which of the following is a modern IT use of cloud computing?",
				a: [
					"Enterprise applications and SaaS platforms",
					"Only local file storage",
					"Only physical networking",
					"Only BIOS configuration",
				],
				c: 0,
			},

			{
				q: "How can cloud computing support web applications?",
				a: [
					"By supporting global web and mobile applications",
					"By preventing network access",
					"By requiring every application to run locally",
					"By eliminating databases",
				],
				c: 0,
			},

			{
				q: "What type of processing can cloud platforms support?",
				a: [
					"Big data analytics and real-time processing",
					"Only offline processing and analytics",
					"Only manual calculations and manual statistics",
					"Only word processing and data implimentation",
				],
				c: 0,
			},

			{
				q: "Which workloads can cloud computing support?",
				a: [
					"Machine learning and AI workloads",
					"Only operating system installation",
					"Only spreadsheet printing",
					"Only hardware testing",
				],
				c: 0,
			},

			{
				q: "What development practices can cloud computing support?",
				a: [
					"DevOps pipelines and CI/CD automation",
					"Only manual software deployment",
					"Only hardware assembly",
					"Only paper documentation",
				],
				c: 0,
			},

			{
				q: "Which cybersecurity operations are listed as cloud use cases?",
				a: [
					"SIEM, SOAR, IAM, and threat detection",
					"Only antivirus installation",
					"Only password printing",
					"Only physical locks",
				],
				c: 0,
			},

			{
				q: "What does IaaS stand for?",
				a: [
					"Infrastructure as a Service",
					"Internet as a System",
					"Infrastructure and Application Software",
					"Integrated Application as a Service",
				],
				c: 0,
			},

			{
				q: "What does PaaS stand for?",
				a: [
					"Platform as a Service",
					"Programming as a System",
					"Platform and Storage Service",
					"Private Application as a Service",
				],
				c: 0,
			},

			{
				q: "What does SaaS stand for?",
				a: [
					"Software as a Service",
					"Storage as a System",
					"Server as a Service",
					"Security as a Service",
				],
				c: 0,
			},

			{
				q: "What does IaaS primarily provide?",
				a: [
					"Virtualized hardware resources",
					"Fully managed applications",
					"Only developer frameworks",
					"Only email services",
				],
				c: 0,
			},

			{
				q: "What does PaaS primarily provide?",
				a: [
					"Managed environments for application development",
					"Physical data centers",
					"Fully managed email accounts only",
					"Hardware without networking",
				],
				c: 0,
			},

			{
				q: "What does SaaS primarily provide?",
				a: [
					"Fully managed applications delivered over the internet",
					"Virtual machines only in a confided software space",
					"Raw networking hardware to be used with various other pieces of software",
					"Operating system kernels only",
				],
				c: 0,
			},

			{
				q: "What differs between IaaS, PaaS, and SaaS?",
				a: [
					"Levels of control, flexibility, and responsibility",
					"The color of their interfaces",
					"The physical size of computers",
					"The number of users allowed",
				],
				c: 0,
			},

			{
				q: "What does IaaS provide as foundational resources?",
				a: [
					"Compute, storage, and networking",
					"Only email and calendars",
					"Only application source code",
					"Only database queries",
				],
				c: 0,
			},

			{
				q: "What level of operating system control does IaaS provide?",
				a: [
					"Full control over operating systems and applications",
					"No control at all",
					"Control only over browser settings and web based applications",
					"Control only over email services and other network applications",
				],
				c: 0,
			},

			{
				q: "What can users configure with IaaS?",
				a: [
					"Firewalls, networks, and security policies",
					"Only document formatting",
					"Only application icons",
					"Only email signatures",
				],
				c: 0,
			},

			{
				q: "Which is an example of an IaaS service?",
				a: ["AWS EC2", "Microsoft 365", "Google Workspace", "Salesforce"],
				c: 0,
			},

			{
				q: "Which Azure service is an IaaS example?",
				a: [
					"Azure Virtual Machines",
					"Azure App Services",
					"Microsoft 365",
					"Azure Workspace",
				],
				c: 0,
			},

			{
				q: "Which Google Cloud service is an IaaS example?",
				a: [
					"Google Compute Engine",
					"Google App Engine",
					"Google Workspace",
					"Google Drive",
				],
				c: 0,
			},

			{
				q: "Which is a use case for IaaS?",
				a: [
					"Disaster recovery",
					"Email collaboration only",
					"Browser-based CRM only",
					"Online document editing only",
				],
				c: 0,
			},

			{
				q: "Which type of system migration is an IaaS use case?",
				a: [
					"Legacy system migration",
					"Social media migration",
					"Printer migration",
					"Keyboard migration",
				],
				c: 0,
			},

			{
				q: "What does PaaS provide for developers?",
				a: [
					"A managed environment for building, deploying, and scaling applications",
					"A service for storing files and managing user accounts",
					"A system for monitoring network traffic and hardware",
					"A tool for purchasing and configuring physical servers",
				],
				c: 0,
			},

			{
				q: "Which task can PaaS perform automatically?",
				a: [
					"OS patching and updates",
					"Physical data center construction",
					"Keyboard replacement",
					"Manual server assembly",
				],
				c: 0,
			},

			{
				q: "What built-in capability is associated with PaaS?",
				a: [
					"Monitoring and scaling",
					"Physical hardware repair",
					"Manual BIOS updates",
					"Paper-based logging",
				],
				c: 0,
			},

			{
				q: "What does PaaS integrate for developers?",
				a: [
					"Developer tools and frameworks",
					"Only physical storage devices",
					"Only networking cables",
					"Only user passwords",
				],
				c: 0,
			},

			{
				q: "Which is an example of PaaS?",
				a: ["AWS Elastic Beanstalk", "AWS EC2", "Microsoft 365", "Salesforce"],
				c: 0,
			},

			{
				q: "Which Azure service is an example of PaaS?",
				a: [
					"Azure App Services",
					"Azure Virtual Machines",
					"Microsoft 365",
					"Azure Storage Drives",
				],
				c: 0,
			},

			{
				q: "Which Google Cloud service is an example of PaaS?",
				a: [
					"Google App Engine",
					"Google Compute Engine",
					"Google Workspace",
					"Google Cloud Storage only",
				],
				c: 0,
			},

			{
				q: "Which development scenario is a PaaS use case?",
				a: [
					"Rapid development without managing infrastructure",
					"Managing physical data centers",
					"Replacing computer hardware",
					"Manually installing operating systems",
				],
				c: 0,
			},

			{
				q: "How are SaaS applications typically accessed?",
				a: [
					"Through a browser or API",
					"Only through physical terminals",
					"Only through BIOS",
					"Only through USB devices",
				],
				c: 0,
			},

			{
				q: "What does SaaS eliminate for users?",
				a: [
					"Installation and maintenance",
					"Internet access",
					"All user accounts",
					"All application functionality",
				],
				c: 0,
			},

			{
				q: "What type of pricing is commonly associated with SaaS?",
				a: [
					"Subscription-based pricing",
					"Hardware-only pricing",
					"No pricing",
					"Per-keyboard pricing",
				],
				c: 0,
			},

			{
				q: "What happens automatically with SaaS applications?",
				a: [
					"Updates and security patches",
					"Physical server construction",
					"Network cable installation",
					"CPU replacement",
				],
				c: 0,
			},

			{
				q: "Which is an example of SaaS?",
				a: [
					"Microsoft 365",
					"AWS EC2",
					"Google Compute Engine",
					"Azure Virtual Machines",
				],
				c: 0,
			},

			{
				q: "Which Google product is a good SaaS example?",
				a: [
					"Google Workspace",
					"Google Compute Engine",
					"Google App Engine",
					"Kubernetes",
				],
				c: 0,
			},

			{
				q: "Which of these is a good SaaS example?",
				a: [
					"Salesforce",
					"AWS EC2",
					"Azure Virtual Machines",
					"Google Compute Engine",
				],
				c: 0,
			},

			{
				q: "Which is a listed SaaS use case?",
				a: [
					"Email and collaboration tools",
					"Legacy hardware migration",
					"Firewall configuration",
					"Virtual machine management",
				],
				c: 0,
			},

			{
				q: "What is a public cloud?",
				a: [
					"Shared infrastructure that is scalable and cost-effective",
					"Dedicated infrastructure for one organization only",
					"A combination of private and public infrastructure",
					"Infrastructure shared only by organizations in one industry",
				],
				c: 0,
			},

			{
				q: "What is a private cloud?",
				a: [
					"Dedicated infrastructure offering enhanced control",
					"Shared infrastructure for everyone",
					"A cloud used only for email",
					"A cloud with no security controls",
				],
				c: 0,
			},

			{
				q: "What is a hybrid cloud?",
				a: [
					"A combination of public and private cloud",
					"A combination of two private clouds only",
					"A cloud without infrastructure",
					"A cloud used only by schools",
				],
				c: 0,
			},

			{
				q: "What is a community cloud?",
				a: [
					"A cloud shared by organizations with similar requirements",
					"A cloud available only to one individual and to be viewed by multiple organizations",
					"A cloud with no shared infrastructure and no means of sharing it to other organizations",
					"A cloud used only for gaming",
				],
				c: 0,
			},

			{
				q: "Which sectors are given as examples for community clouds?",
				a: [
					"Healthcare and education",
					"Retail and entertainment only",
					"Manufacturing and transportation only",
					"Gaming and sports only",
				],
				c: 0,
			},

			{
				q: "Which deployment model supports legacy systems according?",
				a: ["Hybrid cloud", "Public cloud", "Community cloud", "SaaS"],
				c: 0,
			},

			{
				q: "Which deployment model is described as compliance-friendly?",
				a: ["Private cloud", "Public cloud", "SaaS", "Community cloud"],
				c: 0,
			},

			{
				q: "What do deployment models help determine?",
				a: [
					"Governance, security, and cost strategies",
					"CPU instruction sets",
					"Keyboard layouts",
					"Programming language syntax",
				],
				c: 0,
			},

			{
				q: "Which cloud provider is described as having the largest ecosystem?",
				a: ["AWS", "Azure", "Google Cloud", "IBM Cloud"],
				c: 0,
			},

			{
				q: "Which provider is described as having broad service offerings?",
				a: ["AWS", "Oracle Cloud", "Alibaba Cloud", "Azure only"],
				c: 0,
			},

			{
				q: "Which provider is associated with strong enterprise integration?",
				a: ["Azure", "AWS", "Google Cloud", "Alibaba Cloud"],
				c: 0,
			},

			{
				q: "Which provider is described as being strong in Microsoft-centric environments?",
				a: ["Azure", "AWS", "Google Cloud", "IBM Cloud"],
				c: 0,
			},

			{
				q: "Which provider is described as leading in data analytics and AI?",
				a: ["Google Cloud", "Azure", "AWS", "Oracle Cloud"],
				c: 0,
			},

			{
				q: "Which of the following is listed as another cloud provider?",
				a: [
					"IBM Cloud",
					"Docker Cloud only",
					"Kubernetes Cloud",
					"Microsoft Workspace Cloud",
				],
				c: 0,
			},

			{
				q: "Which is a cloud computing use case?",
				a: [
					"Hosting websites and applications",
					"Manufacturing CPUs",
					"Digital storing media files like textbooks",
					"Handling servicing for keyboards",
				],
				c: 0,
			},

			{
				q: "How can cloud computing be used with data?",
				a: [
					"Data warehousing and analytics",
					"Only physical data filing",
					"Only paper-based storage",
					"Only local spreadsheets",
				],
				c: 0,
			},

			{
				q: "What type of pipelines can cloud computing support?",
				a: [
					"Machine learning pipelines",
					"Only printing pipelines",
					"Only hardware pipelines",
					"Only keyboard pipelines",
				],
				c: 0,
			},

			{
				q: "What type of devices can cloud platforms manage?",
				a: [
					"IoT devices",
					"Only desktop monitors",
					"Only keyboards",
					"Only printers",
				],
				c: 0,
			},

			{
				q: "What work environment can cloud computing support?",
				a: [
					"Virtual desktops and remote work",
					"Only local desktop work",
					"Only data center work",
					"Only offline computing",
				],
				c: 0,
			},

			{
				q: "What does IAM stand for?",
				a: [
					"Identity and Access Management",
					"Internet Application Management",
					"Infrastructure Access Machine",
					"Integrated Application Monitoring",
				],
				c: 0,
			},

			{
				q: "What are two forms of encryption mentioned in cloud security?",
				a: [
					"Encryption at rest and in transit",
					"Encryption at startup and shutdown",
					"Encryption at login and logout",
					"Encryption at CPU and RAM",
				],
				c: 0,
			},

			{
				q: "What is network segmentation used as in cloud cybersecurity?",
				a: [
					"A security consideration",
					"A billing model",
					"A storage type",
					"A deployment model",
				],
				c: 0,
			},

			{
				q: "What is an additional form of segmentation?",
				a: [
					"Micro-segmentation",
					"Macro-storage",
					"Virtual partitioning",
					"Cloud division",
				],
				c: 0,
			},

			{
				q: "What security activities should cloud environments include?",
				a: [
					"Logging, monitoring, and threat detection",
					"Only application development",
					"Only billing",
					"Only hardware upgrades",
				],
				c: 0,
			},

			{
				q: "Where must security be integrated?",
				a: [
					"Into every cloud architecture",
					"Only into private clouds",
					"Only into SaaS",
					"Only into physical data centers",
				],
				c: 0,
			},

			{
				q: "What is the shared responsibility model?",
				a: [
					"A model dividing security responsibilities between the provider and customer",
					"A model dividing cloud resources between multiple customers",
					"A model dividing application costs between different departments",
					"A model dividing network traffic between multiple servers",
				],
				c: 0,
			},
			{
				q: "Who is responsible for physical data center security?",
				a: [
					"The cloud provider",
					"The customer only",
					"The application developer only",
					"The end user only",
				],
				c: 0,
			},

			{
				q: "Who is responsible for hardware and the hypervisor?",
				a: [
					"The cloud provider",
					"The customer only",
					"The SaaS user",
					"The database administrator only",
				],
				c: 0,
			},

			{
				q: "Who is responsible for identity management?",
				a: [
					"The customer",
					"The cloud provider only",
					"The hardware manufacturer",
					"The internet service provider",
				],
				c: 0,
			},

			{
				q: "Who is responsible for data protection?",
				a: [
					"The customer",
					"The cloud provider only",
					"The network cable manufacturer",
					"The operating system vendor only",
				],
				c: 0,
			},

			{
				q: "Who is responsible for application security?",
				a: [
					"The customer",
					"The physical data center",
					"The cloud provider in every situation",
					"The internet service provider",
				],
				c: 0,
			},

			{
				q: "Does responsibility remain identical across IaaS, PaaS, and SaaS?",
				a: [
					"No, responsibility varies across the service models",
					"Yes, it is always identical",
					"Only in public cloud",
					"Only in private cloud",
				],
				c: 0,
			},

			{
				q: "What is a cloud region?",
				a: [
					"A geographic location of cloud resources",
					"A physical computer",
					"A software application",
					"A security policy",
				],
				c: 0,
			},

			{
				q: "What is an Availability Zone?",
				a: [
					"An independent data center within a region",
					"A cloud billing account",
					"A virtual machine",
					"A type of container",
				],
				c: 0,
			},

			{
				q: "What is a virtual machine?",
				a: [
					"A software-based computer",
					"A physical data center",
					"A network cable",
					"A database table",
				],
				c: 0,
			},

			{
				q: "What is a container?",
				a: [
					"A lightweight, portable application environment",
					"A physical, heavy server rack",
					"A database type",
					"A large-scale, geographic region",
				],
				c: 0,
			},

			{
				q: "What is serverless computing?",
				a: [
					"Event-driven compute without managing servers",
					"Computing without software",
					"Computing without networks",
					"A physical server architecture",
				],
				c: 0,
			},

			{
				q: "What is an API Gateway?",
				a: [
					"An entry point for APIs",
					"A physical firewall",
					"A database",
					"A storage disk",
				],
				c: 0,
			},

			{
				q: "What is object storage designed for?",
				a: [
					"Scalable storage for unstructured data",
					"CPU instructions",
					"Operating system kernels",
					"Network routing tables",
				],
				c: 0,
			},

			{
				q: "What does a load balancer do?",
				a: [
					"Distributes traffic across resources",
					"Encrypts every file automatically",
					"Creates virtual machines",
					"Stores unstructured data",
				],
				c: 0,
			},

			{
				q: "Which is a benefit of cloud computing?",
				a: [
					"Reduced capital expenditure",
					"Increased hardware ownership requirements",
					"Reduced scalability",
					"Slower deployment",
				],
				c: 0,
			},

			{
				q: "What type of scalability is listed as a cloud benefit?",
				a: [
					"Elastic scalability",
					"Fixed scalability",
					"Manual scalability",
					"Hardware-only scalability",
				],
				c: 0,
			},

			{
				q: "What geographic benefit does cloud computing provide?",
				a: [
					"Global distribution",
					"Local-only distribution",
					"Single-device distribution",
					"Offline distribution",
				],
				c: 0,
			},

			{
				q: "What can cloud computing improve about deployment?",
				a: [
					"Deployment cycles can be faster",
					"Deployment becomes entirely manual",
					"Deployment is limited to physical servers",
					"Deployment is eliminated",
				],
				c: 0,
			},

			{
				q: "What security-related benefit is mentioned?",
				a: [
					"Built-in security and compliance tools",
					"No security controls",
					"Automatic removal of all risks",
					"Elimination of cybersecurity",
				],
				c: 0,
			},

			{
				q: "What is one challenge associated with cloud computing?",
				a: [
					"Vendor lock-in",
					"Guaranteed portability",
					"Unlimited resources",
					"Zero configuration requirements",
				],
				c: 0,
			},

			{
				q: "What type of concerns can arise from cloud data location?",
				a: [
					"Data residency and privacy concerns",
					"Keyboard residency concerns",
					"CPU ownership concerns",
					"Monitor placement concerns",
				],
				c: 0,
			},

			{
				q: "What can cloud misconfigurations potentially lead to?",
				a: [
					"Breaches",
					"Automatic security",
					"Lower network latency in every case",
					"Free resources",
				],
				c: 0,
			},

			{
				q: "What can poor resource management cause?",
				a: [
					"Cost overruns",
					"Automatic cost elimination",
					"Guaranteed savings",
					"No billing",
				],
				c: 0,
			},

			{
				q: "Why is understanding cloud risks important?",
				a: [
					"It is essential for secure cloud adoption",
					"It eliminates the need for security",
					"It prevents all cloud usage",
					"It removes the need for governance",
				],
				c: 0,
			},

			{
				q: "What is a multi-cloud strategy?",
				a: [
					"Using multiple cloud environments or providers",
					"Using only one physical server",
					"Using no cloud providers",
					"Using only private cloud",
				],
				c: 0,
			},

			{
				q: "What technologies are associated with cloud-native development?",
				a: [
					"Microservices and containers",
					"Mainframes and tape drives",
					"BIOS and USB",
					"Only physical servers",
				],
				c: 0,
			},

			{
				q: "What type of cloud services are identified as a modern trend?",
				a: [
					"AI-driven cloud services",
					"Paper-based cloud services",
					"Offline-only cloud services",
					"Hardware-only cloud services",
				],
				c: 0,
			},

			{
				q: "What is edge computing intended to support?",
				a: [
					"Low-latency workloads",
					"Only offline workloads",
					"Only physical storage",
					"Only email applications",
				],
				c: 0,
			},

			{
				q: "What security architecture is listed as a cloud adoption trend?",
				a: [
					"Zero-trust security architectures",
					"No-trust hardware architecture",
					"Single-password architecture",
					"Physical-only security architecture",
				],
				c: 0,
			},

			{
				q: "How is cloud computing continuing to change modern IT?",
				a: [
					"It continues to evolve rapidly and shape modern IT",
					"It is being replaced entirely by mainframes",
					"It is becoming limited to local networks",
					"It is no longer changing",
				],
				c: 0,
			},

			{
				q: "Which of the following is one of the main learning objectives of learning Cloud Computing?",
				a: [
					"Understanding elasticity, scalability, and resource pooling",
					"Learning only assembly language",
					"Building physical CPUs",
					"Designing desktop monitors",
				],
				c: 0,
			},

			{
				q: "Which three service models should learners be able to differentiate?",
				a: [
					"IaaS, PaaS, and SaaS",
					"AWS, Azure, and Google Cloud",
					"Public, private, and hybrid only",
					"VM, container, and serverless",
				],
				c: 0,
			},

			{
				q: "Which deployment models should learners be able to identify?",
				a: [
					"Public, private, hybrid, and community",
					"IaaS, PaaS, and SaaS",
					"VM, container, and serverless",
					"AWS, Azure, and Google",
				],
				c: 0,
			},

			{
				q: "Which major cloud providers are specifically discussed?",
				a: [
					"AWS, Azure, and Google Cloud",
					"Docker, Kubernetes, and VMware",
					"Salesforce, Microsoft 365, and Google Workspace",
					"IBM, Oracle, and Alibaba only",
				],
				c: 0,
			},
		],
		quiz2: [
			{
				q: "What is Zero Trust based on?",
				a: [
					"Never trust, always verify",
					"Trust all internal network traffic",
					"Trust users after one successful login",
					"Allow access based only on IP address",
				],
				c: 0,
			},
			{
					q: "Which assessment of this statement is correct?",
				a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
				c: 0,
			},
			{
				q: "What problem does Zero Trust address when attackers move between systems after compromising one system?",
				a: [
					"Lateral movement",
					"Data compression",
					"DNS resolution",
					"Load balancing",
				],
				c: 0,
			},
			{
				q: "Fill in the blank: Zero Trust requires organizations to ______ every request.",
				a: ["verify", "ignore", "encrypt", "cache"],
				c: 0,
			},
			{
				q: "Which statement best describes the traditional castle-and-moat security model?",
				a: [
					"Security is concentrated around a network perimeter",
					"Every request is continuously verified",
					"Every workload receives its own identity",
					"All internal traffic is denied",
				],
				c: 0,
			},
			{
					q: "Which assessment of this statement is correct?",
				a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
				c: 0,
			},
			{
				q: "Which factor helped drive the adoption of Zero Trust?",
				a: [
					"Remote workforce expansion",
					"Reduced internet usage",
					"Elimination of cloud computing",
					"Fewer connected devices",
				],
				c: 0,
			},
			{
				q: "What is meant by the phrase 'identity as the new perimeter'?",
				a: [
					"Who or what you are becomes more important than where you are",
					"Physical firewalls are no longer needed anywhere",
					"Only users inside a building can access resources",
					"IP addresses become the primary identity",
				],
				c: 0,
			},
			{
				q: "Which Zero Trust principle means granting only the minimum rights required?",
				a: [
					"Least privilege access",
					"Assume breach",
					"Continuous monitoring",
					"Network openness",
				],
				c: 0,
			},
			{
					q: "Which assessment of this statement is correct?",
				a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
				c: 0,
			},

			{
				q: "Which of the following is a core Zero Trust principle?",
				a: [
					"Continuous monitoring",
					"Permanent trust",
					"Open internal access",
					"Location-based authorization",
				],
				c: 0,
			},
			{
				q: "Fill in the blank: Zero Trust operates on the principle 'Never Trust, Always ______.'",
				a: ["Verify", "Connect", "Permit", "Encrypt"],
				c: 0,
			},
			{
				q: "What does 'Assume Breach' mean in Zero Trust?",
				a: [
					"Design security as if attackers are already inside",
					"Assume every user is trustworthy",
					"Assume the firewall cannot fail",
					"Assume all traffic is encrypted",
				],
				c: 0,
			},
			{
				q: "Which Zero Trust pillar focuses on users, services, and machines?",
				a: ["Identity", "Data", "Networks", "Infrastructure"],
				c: 0,
			},
			{
				q: "Which Zero Trust pillar focuses on managed and unmanaged endpoints?",
				a: ["Devices", "Applications", "Data", "Identity"],
				c: 0,
			},
			{
					q: "Which assessment of this statement is correct?",
				a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
				c: 0,
			},
			{
				q: "Which Zero Trust pillar includes classification and protection?",
				a: ["Data", "Networks", "Devices", "Identity"],
				c: 0,
			},
			{
				q: "Which pillar includes hosts, containers, and cloud resources?",
				a: ["Infrastructure", "Applications", "Data", "Devices"],
				c: 0,
			},
			{
				q: "Which pillar focuses on segmentation and traffic control?",
				a: ["Networks", "Identity", "Applications", "Data"],
				c: 0,
			},
			{
				q: "Fill in the blank: Zero Trust treats identity as a primary ______ _______ rather than relying only on traditional network boundaries.",
				a: [
					"security control",
					"database protector",
					"firewall rule",
					"subnet divisor",
				],
				c: 0,
			},

			{
				q: "What is authentication?",
				a: [
					"Proving who or what is making a request",
					"Determining what resources a user may access",
					"Encrypting network traffic",
					"Creating a network segment",
				],
				c: 0,
			},
			{
				q: "What is authorization?",
				a: [
					"Determining what an authenticated identity is allowed to do",
					"Proving the identity of a requester",
					"Checking whether a device has an IP address",
					"Encrypting a password",
				],
				c: 0,
			},
			{
					q: "Which assessment of this statement is correct?",
				a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
				c: 0,
			},
			{
				q: "Which of the following can be used as an authentication method?",
				a: ["Password", "Role", "Network segment", "Application permission"],
				c: 0,
			},
			{
				q: "Which of the following is an example of authorization?",
				a: [
					"Allowing Alice to access the HR application but not the Finance database",
					"Confirming that Alice's password matches the credential stored for her account",
					"Comparing Alice's fingerprint with the biometric template registered to her account",
					"Validating the security token Alice presents during the sign-in process",
				],
				c: 0,
			},
			{
				q: "Fill in the blank: Authorization answers the question 'What can you ______?'",
				a: ["access", "authenticate", "encrypt", "verify"],
				c: 0,
			},
			{
				q: "Which of the following represents the correct order?",
				a: [
					"Identity → Authentication → Authorization",
					"Authorization → Identity → Authentication",
					"Authentication → Authorization → Identity",
					"Identity → Authorization → Authentication",
				],
				c: 0,
			},
			{
					q: "Which assessment of this statement is correct?",
				a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
				c: 0,
			},
			{
				q: "Which is an example of a workload identity?",
				a: [
					"A container or Kubernetes pod",
					"An employee's home address",
					"A physical building",
					"A network cable",
				],
				c: 0,
			},

			{
				q: "Which identity represents an employee such as john@company.com?",
				a: [
					"User identity",
					"Machine identity",
					"API identity",
					"Workload identity",
				],
				c: 0,
			},
			{
				q: "Which identity represents a web application accessing a database?",
				a: [
					"Service identity",
					"User identity",
					"Location identity",
					"Network identity",
				],
				c: 0,
			},
			{
				q: "Which identity can represent a laptop, server, or virtual machine?",
				a: [
					"Machine identity",
					"User identity",
					"API identity",
					"Data identity",
				],
				c: 0,
			},
			{
				q: "Which identity represents an API or microservice making a request?",
				a: [
					"API identity",
					"User identity",
					"Device posture",
					"Network identity",
				],
				c: 0,
			},
			{
					q: "Which assessment of this statement is correct?",
				a: ["A service account is a non-human identity commonly used for automation.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
				c: 0,
			},
			{
				q: "What does SSO stand for?",
				a: [
					"Single Sign-On",
					"Secure Service Operation",
					"System Security Organization",
					"Single Security Object",
				],
				c: 0,
			},
			{
				q: "What does federation allow?",
				a: [
					"Single sign-on across systems and clouds",
					"All users to bypass authentication",
					"Devices to operate without identities",
					"Networks to eliminate segmentation",
				],
				c: 0,
			},
			{
				q: "Which is an example of an Identity Provider?",
				a: ["Microsoft Entra ID", "Docker Desktop", "Kubernetes", "Apache"],
				c: 0,
			},
			{
				q: "Which other service is listed as an Identity Provider?",
				a: ["Okta", "MongoDB", "Node.js", "Istio"],
				c: 0,
			},
			{
				q: "Fill in the blank: Employees, partners, and customers commonly use ______ identities.",
				a: ["user", "machine", "workload", "API"],
				c: 0,
			},

			{
				q: "What does MFA stand for?",
				a: [
					"Multi-Factor Authentication",
					"Managed Firewall Access",
					"Multiple File Authorization",
					"Machine Federation Access",
				],
				c: 0,
			},
			{
				q: "How many types of evidence does MFA require?",
				a: ["More than one", "Exactly one", "None", "Only three"],
				c: 0,
			},
			{
				q: "Which is an example of 'something you know'?",
				a: ["Password or PIN", "Fingerprint", "Phone", "Security key"],
				c: 0,
			},
			{
				q: "Which is an example of 'something you have'?",
				a: ["Security key", "Password", "Fingerprint", "Facial recognition"],
				c: 0,
			},
			{
				q: "Which is an example of 'something you are'?",
				a: ["Fingerprint", "Password", "PIN", "Authentication code"],
				c: 0,
			},
			{
					q: "Which assessment of this statement is correct?",
				a: ["MFA can provide additional protection even if an attacker obtains a user's password.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
				c: 0,
			},
			{
				q: "Fill in the blank: MFA can require a username, password, and an authentication ______.",
				a: ["code", "firewall", "policy", "segment"],
				c: 0,
			},
			{
				q: "What does adaptive access evaluate before granting access?",
				a: [
					"Context and risk information",
					"Only the username",
					"Only the IP address",
					"Only the password",
				],
				c: 0,
			},
			{
				q: "Which of the following is a factor considered by adaptive access?",
				a: ["Device posture", "Keyboard brand", "Screen size", "File format"],
				c: 0,
			},
			{
					q: "Which assessment of this statement is correct?",
				a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
				c: 0,
			},

			{
				q: "What does device posture describe?",
				a: [
					"The security condition of the device being used",
					"The physical position of a laptop",
					"The user's job title",
					"The network's geographic location",
				],
				c: 0,
			},
			{
				q: "Which condition may be checked as part of device posture?",
				a: [
					"The operating system is up to date",
					"The user's personal settings",
					"The monitor's resolution",
					"The computer's database information",
				],
				c: 0,
			},
			{
					q: "Which assessment of this statement is correct?",
				a: ["A device being company-managed can be considered when evaluating access.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
				c: 0,
			},
			{
				q: "If Alice normally uses a managed laptop but suddenly uses an unmanaged computer, what could Zero Trust do?",
				a: [
					"Require additional verification or restrict access",
					"Automatically trust the device",
					"Disable all authentication",
					"Ignore the device status",
				],
				c: 0,
			},
			{
				q: "Why can location be useful in adaptive access?",
				a: [
					"It can provide another signal about whether a request is unusual",
					"It conclusively proves that a request is malicious without any other evidence",
					"It allows a user to access a resource without presenting any credentials",
					"It determines which password the user must create for the account",
				],
				c: 0,
			},
			{
					q: "Which assessment of this statement is correct?",
				a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
				c: 0,
			},
			{
				q: "What is a risk score?",
				a: [
					"An assessment of how unusual or potentially risky a request appears",
					"A rating based only on the number and complexity of characters in a user's password",
					"A measurement of the amount of data that can travel across a network connection",
					"A benchmark showing how quickly a database can read and write records",
				],
				c: 0,
			},
			{
				q: "Which situation would generally produce a higher risk assessment?",
				a: [
					"Login from an unusual device",
					"Normal login from a managed laptop",
					"Normal use of expected applications",
					"Expected user behavior",
				],
				c: 0,
			},
			{
				q: "Fill in the blank: Anomalous actions can trigger ______ authentication.",
				a: ["step-up", "single-factor", "network-level", "anonymous"],
				c: 0,
			},
			{
				q: "What is step-up authentication?",
				a: [
					"Stronger authentication requested when additional risk is detected",
					"A scheduled authentication check that users complete once at the start of each year",
					"Removing authentication requirements whenever a request is considered unusually risky",
					"An authentication method available to administrators but not to other users",
				],
				c: 0,
			},

			{
				q: "What is the Policy Decision Point responsible for?",
				a: [
					"Evaluating access requests and making the security decision",
					"Maintaining a physical inventory of every device used across the organization",
					"Encrypting the contents of every database without evaluating access requests",
					"Creating and distributing passwords for all users and service accounts",
				],
				c: 0,
			},
			{
					q: "Which assessment of this statement is correct?",
				a: ["The PDP is sometimes described as the 'central policy brain.'", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
				c: 0,
			},
			{
				q: "What does PDP stand for?",
				a: [
					"Policy Decision Point",
					"Policy Data Processor",
					"Protected Device Protocol",
					"Private Data Point",
				],
				c: 0,
			},
			{
				q: "What does PEP stand for?",
				a: [
					"Policy Enforcement Point",
					"Policy Evaluation Process",
					"Protected Endpoint Protocol",
					"Private Enforcement Policy",
				],
				c: 0,
			},
			{
				q: "Which component sits in the data path?",
				a: [
					"Policy Enforcement Point",
					"Policy Decision Point",
					"Identity Provider only",
					"Risk score",
				],
				c: 0,
			},
			{
				q: "Fill in the blank: PDP decides → PEP ______.",
				a: ["enforces", "authenticates", "encrypts", "segments"],
				c: 0,
			},
			{
					q: "Which assessment of this statement is correct?",
				a: ["A PEP can be implemented as a gateway, proxy, or agent.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
				c: 0,
			},
			{
				q: "What does the PDP return after evaluating an access request?",
				a: [
					"An allow or deny decision",
					"A new IP address",
					"A database record",
					"A password",
				],
				c: 0,
			},
			{
				q: "If the PDP returns DENY, what should the PEP do?",
				a: [
					"Block the request",
					"Allow the request",
					"Create a new identity",
					"Disable MFA",
				],
				c: 0,
			},
			{
				q: "Which information can the PDP evaluate?",
				a: [
					"Identity, resource, requested action, permissions, and security policies",
					"The user's physical location as the sole factor in every access decision",
					"The user's password without considering the requested resource or action",
					"The destination IP address without checking identity or applicable policies",
				],
				c: 0,
			},

			{
				q: "What is microsegmentation?",
				a: [
					"Dividing a network into small, isolated security segments",
					"Combining separate networks into one large segment with shared access rules",
					"Removing network security controls so systems can communicate without restrictions",
					"Allowing every internal device to communicate freely with every other device",
				],
				c: 0,
			},
			{
					q: "Which assessment of this statement is correct?",
				a: ["Microsegmentation can limit unnecessary communication between systems.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
				c: 0,
			},
			{
				q: "What does identity-based segmentation control access based on?",
				a: [
					"Who or what is requesting access",
					"The network address assigned to a connection, without checking its identity",
					"The physical location where a user or device happens to be connecting",
					"The subnet mask configured for a network, regardless of the requesting workload",
				],
				c: 0,
			},
			{
				q: "What is a least-privilege path?",
				a: [
					"A communication path where only required communication is allowed",
					"A communication route that permits every workload to exchange data freely",
					"A network route that allows access without verifying users or workloads",
					"A restricted route that can be used only by organization administrators",
				],
				c: 0,
			},
			{
				q: "How does workload-level isolation help security?",
				a: [
					"It gives individual applications and services their own security boundaries",
					"It removes the identities assigned to applications and running services",
					"It allows every service to communicate without enforcing access policies",
					"It blocks all network traffic between applications, including required connections",
				],
				c: 0,
			},
			{
				q: "Fill in the blank: Microsegmentation helps stop lateral ______.",
				a: ["movement", "authentication", "encryption", "federation"],
				c: 0,
			},
			{
				q: "What does limiting the blast radius mean?",
				a: [
					"Keeping a compromise contained to a limited segment",
					"Expanding an incident so that it affects as many systems as possible",
					"Removing security boundaries so traffic can cross every network segment",
					"Allowing an attacker to move freely between connected workloads",
				],
				c: 0,
			},
			{
					q: "Which assessment of this statement is correct?",
				a: ["Microsegmentation primarily focuses on East-West traffic.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
				c: 0,
			},
			{
				q: "Which technique enforces rules on each endpoint or VM?",
				a: [
					"Host-based firewalls",
					"Identity Providers",
					"Service accounts",
					"Network ACLs only",
				],
				c: 0,
			},
			{
				q: "Which technique uses gateways that check identity before forwarding traffic?",
				a: [
					"Identity-aware proxies",
					"Host-based firewalls",
					"Network ACLs",
					"DNS servers",
				],
				c: 0,
			},

			{
				q: "What does Software-Defined Networking provide in microsegmentation?",
				a: [
					"Central control of forwarding and isolation",
					"Only physical firewall management",
					"Password-based authentication",
					"Manual hardware replacement",
				],
				c: 0,
			},
			{
				q: "What is policy-driven segmentation?",
				a: [
					"Intent-based rules applied automatically",
					"A network with no policies",
					"A firewall that only uses physical addresses",
					"A system that ignores workload changes",
				],
				c: 0,
			},
			{
				q: "What is North-South traffic?",
				a: [
					"Traffic between external and internal systems",
					"Traffic between two internal workloads",
					"Traffic between two containers only",
					"Traffic within a single process",
				],
				c: 0,
			},
			{
				q: "What is East-West traffic?",
				a: [
					"Traffic between internal services or workloads",
					"Traffic from the internet to a data center",
					"Traffic between a user and the internet only",
					"Traffic between two external networks",
				],
				c: 0,
			},
			{
					q: "Which assessment of this statement is correct?",
				a: ["Traditional firewalls commonly focus on North-South traffic.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
				c: 0,
			},
			{
				q: "Fill in the blank: Microsegmentation focuses primarily on ______-West traffic.",
				a: ["East", "North", "South", "External"],
				c: 0,
			},
			{
				q: "Which is an example of East-West traffic?",
				a: [
					"Service to service communication",
					"Internet to data center traffic",
					"Client to application traffic from outside",
					"User to internet traffic",
				],
				c: 0,
			},
			{
				q: "Which is an example of North-South traffic?",
				a: [
					"Client to application traffic",
					"Service to service traffic",
					"Workload to workload traffic",
					"Internal microservice communication",
				],
				c: 0,
			},
			{
				q: "What is the primary goal of a Software-Defined Perimeter?",
				a: [
					"Hide resources until identity is proven",
					"Expose all network resources publicly",
					"Remove authentication requirements",
					"Allow unsolicited traffic to every application",
				],
				c: 0,
			},
			{
					q: "Which assessment of this statement is correct?",
				a: ["Software-Defined Perimeters can reduce the attack surface by avoiding open ports waiting for unsolicited traffic.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
				c: 0,
			},

			{
				q: "What is workload identity used for?",
				a: [
					"Identifying applications, services, and workloads",
					"Identifying users, employees, and customers",
					"Identifying devices, networks, and locations",
					"Identifying IP addresses, ports, and protocols",
				],
				c: 0,
			},
			{
				q: "What can machine identities use to identify devices and VMs?",
				a: [
					"Certificates and keys",
					"Only passwords",
					"Only usernames",
					"Network cables",
				],
				c: 0,
			},
			{
				q: "What are API identities?",
				a: [
					"Credentials used by APIs and microservices",
					"Physical identities of employees",
					"Firewall rules",
					"Network addresses only",
				],
				c: 0,
			},
			{
				q: "What do workload certificates provide?",
				a: [
					"Cryptographic proof of workload identity",
					"Physical proof of device ownership",
					"A network subnet",
					"A user password",
				],
				c: 0,
			},
			{
				q: "Fill in the blank: Identity boundaries define who can access ______.",
				a: ["what", "where", "when only", "nothing"],
				c: 0,
			},
			{
				q: "What do identity boundaries map?",
				a: [
					"Identities to allowed workloads and actions",
					"IP addresses to passwords",
					"Users to physical buildings",
					"Ports to operating systems",
				],
				c: 0,
			},
			{
					q: "Which assessment of this statement is correct?",
				a: ["Identity boundaries are defined by identity rather than IP ranges.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
				c: 0,
			},
			{
				q: "What is separation of duties intended to prevent?",
				a: [
					"Over-privileged identities from spanning zones",
					"Users from authenticating",
					"All network communication over a local area",
					"Cloud workloads from having seperate identities",
				],
				c: 0,
			},
			{
				q: "What is an over-privileged identity?",
				a: [
					"An identity with more permissions than necessary",
					"An identity without a username",
					"An identity that has no permissions",
					"An identity used only for logging",
				],
				c: 0,
			},
			{
				q: "What do cross-environment policies provide?",
				a: [
					"Consistent rules across cloud, hybrid, and on-prem environments",
					"Different authentication requirements for every device",
					"Only local network access",
					"Automatic removal of identity boundaries",
				],
				c: 0,
			},

			{
				q: "How do identity-aware firewalls differ from traditional IP-based controls?",
				a: [
					"They can make decisions using authenticated identities",
					"They eliminate all authorization",
					"They only use physical addresses",
					"They do not enforce policies",
				],
				c: 0,
			},
			{
				q: "What can user identity rules control?",
				a: [
					"Allowing or denying access based on the authenticated user",
					"Changing the user's password automatically",
					"Changing physical device hardware",
					"Creating new cloud regions",
				],
				c: 0,
			},
			{
				q: "What do application identity rules control?",
				a: [
					"Traffic based on application identity",
					"Only human usernames",
					"Only geographic location",
					"Only network speed",
				],
				c: 0,
			},
			{
					q: "Which assessment of this statement is correct?",
				a: ["Identity-aware firewalls can enforce policies between microservices.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
				c: 0,
			},
			{
				q: "Which service is the Web Service allowed to communicate with?",
				a: [
					"Payment Service",
					"Database Service directly",
					"Every service",
					"No service",
				],
				c: 0,
			},
			{
				q: "Fill in the blank: Web Service → allowed to communicate with → ______ Service.",
				a: ["Payment", "Database", "Identity", "Network"],
				c: 0,
			},
			{
				q: "What is Zero Trust Network Access designed to replace?",
				a: [
					"Traditional VPNs",
					"Databases",
					"Operating systems",
					"Container registries",
				],
				c: 0,
			},
			{
					q: "Which assessment of this statement is correct?",
				a: ["ZTNA grants access to specific applications rather than entire networks.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
				c: 0,
			},
			{
				q: "What does ZTNA require before connecting?",
				a: [
					"Strong authentication",
					"A public IP address",
					"An open port",
					"An administrator account",
				],
				c: 0,
			},
			{
				q: "What does continuous verification mean in ZTNA?",
				a: [
					"Trust is re-evaluated throughout the session",
					"The user is verified only once",
					"The network is permanently trusted",
					"The device is never checked",
				],
				c: 0,
			},

			{
				q: "What is an allowlist policy?",
				a: [
					"Default deny; explicitly permit what is needed",
					"Default allow; deny only known threats",
					"Allow all internal traffic",
					"Allow access based only on location",
				],
				c: 0,
			},
			{
				q: "Fill in the blank: Least privilege gives each identity the ______ rights required.",
				a: ["minimal", "maximum", "same", "unlimited"],
				c: 0,
			},
			{
				q: "What does conditional access use to make decisions?",
				a: [
					"Context and risk signals",
					"Only usernames",
					"Only IP addresses",
					"Only network speed",
				],
				c: 0,
			},
			{
				q: "What is dynamic segmentation?",
				a: [
					"Policies that adapt as workloads and identities change",
					"A fixed network design that never changes",
					"A system without identity checks",
					"A method of removing all security boundaries",
				],
				c: 0,
			},
			{
					q: "Which assessment of this statement is correct?",
				a: ["Security groups can act as instance-level stateful firewalls.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
				c: 0,
			},
			{
				q: "What do Network ACLs provide?",
				a: [
					"Subnet-level stateless filtering",
					"Instance-level stateful filtering",
					"Application-level authentication",
					"User identity management",
				],
				c: 0,
			},
			{
				q: "Which is an example of a service mesh technology?",
				a: ["Istio", "Microsoft Entra ID", "Okta", "Ping Identity"],
				c: 0,
			},
			{
				q: "What does a service mesh provide in relation to Zero Trust?",
				a: [
					"Application-layer isolation and service-level security controls",
					"Physical cabling that connects data-center racks without controlling service traffic",
					"A repository that stores user passwords but does not protect service-to-service calls",
					"A name-resolution service that maps hostnames without enforcing access policies",
				],
				c: 0,
			},
			{
				q: "What does mTLS provide between services?",
				a: [
					"Encryption and authentication for every service call",
					"Routing decisions based only on IP addresses, without encrypting service traffic",
					"Authentication for human users without verifying the identities of services",
					"Copies of database contents without securing connections between services",
				],
				c: 0,
			},
			{
				q: "Fill in the blank: mTLS stands for Mutual ______.",
				a: [
					"TLS",
					"Trust Layer",
					"Traffic Login Service",
					"Token Login System",
				],
				c: 0,
			},

			{
				q: "What does identity-based routing use instead of IP addresses?",
				a: [
					"Service identity",
					"Physical location",
					"User passwords",
					"Subnet size",
				],
				c: 0,
			},
			{
				q: "What can policy enforcement at the service mesh layer provide?",
				a: [
					"Authorization and rate limits",
					"File storage and file records",
					"DNS records and Service speed",
					"Only physical security",
				],
				c: 0,
			},
			{
				q: "Why is telemetry and monitoring important in a service mesh?",
				a: [
					"It can observe East-West traffic for anomalies",
					"It removes all traffic controls",
					"It replaces authentication",
					"It disables microsegmentation",
				],
				c: 0,
			},
			{
					q: "Which assessment of this statement is correct?",
				a: ["Service meshes can use mTLS to authenticate service-to-service communication.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
				c: 0,
			},
			{
				q: "What does pod-level identity provide in Kubernetes?",
				a: [
					"Each pod gets a unique, verifiable identity",
					"All pods share one identity",
					"Pods have no identity",
					"Only users receive identities",
				],
				c: 0,
			},
			{
				q: "What does namespace segmentation do?",
				a: [
					"Isolates workloads by Kubernetes namespace",
					"Removes workload boundaries",
					"Allows every pod to communicate freely",
					"Replaces authentication with IP addresses",
				],
				c: 0,
			},
			{
				q: "What are identity-aware sidecars?",
				a: [
					"Proxies that enforce policy on every call",
					"Physical firewalls",
					"Database servers",
					"Identity providers for employees",
				],
				c: 0,
			},
			{
					q: "Which assessment of this statement is correct?",
				a: ["Each Kubernetes pod can receive a unique, verifiable identity.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
				c: 0,
			},
			{
				q: "Which is the first step in the Zero Trust implementation roadmap?",
				a: [
					"Establish the identity foundation",
					"Segment workloads",
					"Apply identity boundaries",
					"Enable continuous monitoring",
				],
				c: 0,
			},

			{
				q: "What is included in establishing the identity foundation?",
				a: [
					"Centralizing the IdP, SSO, and directory services",
					"Removing all authentication",
					"Opening all network ports",
					"Disabling workload identities",
				],
				c: 0,
			},
			{
				q: "What is the second step of the Zero Trust implementation roadmap?",
				a: [
					"Enforce MFA and Conditional Access",
					"Establish identity foundation",
					"Apply identity boundaries",
					"Segment workloads",
				],
				c: 0,
			},
			{
				q: "What is the third step of the Zero Trust implementation roadmap?",
				a: [
					"Segment workloads",
					"Enforce MFA",
					"Establish the identity foundation",
					"Continuous monitoring",
				],
				c: 0,
			},
			{
				q: "What is the fourth step of the Zero Trust implementation roadmap?",
				a: [
					"Apply identity boundaries",
					"Enable SSO",
					"Remove network segmentation",
					"Disable conditional access",
				],
				c: 0,
			},
			{
				q: "What is the fifth step of the Zero Trust implementation roadmap?",
				a: [
					"Continuous monitoring",
					"Establishing an IdP",
					"Creating a VPN",
					"Removing identity controls",
				],
				c: 0,
			},
			{
					q: "Which assessment of this statement is correct?",
				a: ["Continuous monitoring is used to detect, analyze, and respond to anomalies.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
				c: 0,
			},
			{
				q: "Fill in the blank: The Zero Trust roadmap begins by establishing an identity ______.",
				a: ["foundation", "firewall", "database", "perimeter"],
				c: 0,
			},
			{
				q: "Which roadmap step applies microsegmentation and network isolation?",
				a: [
					"Segment Workloads",
					"Enforce MFA & Conditional Access",
					"Apply Identity Boundaries",
					"Continuous Monitoring",
				],
				c: 0,
			},
			{
				q: "Which roadmap step maps identities to allowed resources and actions?",
				a: [
					"Apply Identity Boundaries",
					"Segment Workloads",
					"Establish Identity Foundation",
					"Continuous Monitoring",
				],
				c: 0,
			},
			{
				q: "Which statement best summarizes Zero Trust?",
				a: [
					"Never trust, always verify",
					"Trust everything inside the network",
					"Use only perimeter firewalls",
					"Allow access based only on IP address",
				],
				c: 0,
			},
		],

		test1: [
			{
				q: "What is cloud computing?",
				a: [
					"On-demand delivery of computing resources over the internet with usage-based billing",
					"A system that requires organizations to own and maintain all computing hardware",
					"A method of storing information exclusively on local computers",
					"A network protocol designed primarily for transferring files between computers",
				],
				c: 0,
			},
			{
				q: "Which of the following is an example of a computing resource provided through cloud computing?",
				a: [
					"Physical keyboards and monitors only",
					"Compute resources, storage, networking, and databases",
					"Printed documents and offline filing systems",
					"Local devices without internet connectivity",
				],
				c: 1,
			},
			{
				q: "Which statement best describes the purpose of cloud computing?",
				a: [
					"To eliminate the need for software applications by moving all work into infrastructure",
					"To require every organization to operate the same standardized physical hardware",
					"To abstract physical infrastructure and enable organizations to scale globally without owning hardware",
					"To restrict organizations from accessing computing resources outside their local facilities",
				],
				c: 2,
			},
			{
				q: "Which NIST characteristic allows users to provision cloud resources automatically without human intervention?",
				a: [
					"Measured service",
					"Broad network access",
					"Resource pooling",
					"On-demand self-service",
				],
				c: 3,
			},
			{
				q: "What does broad network access mean in cloud computing?",
				a: [
					"Cloud services are accessible through standard networks and devices, including laptops, mobile devices, and APIs",
					"Cloud resources can be accessed only by staff physically present in the provider's data center",
					"Each cloud user must have a separate dedicated computer reserved for their exclusive use",
					"Cloud applications are designed to work without internet access or any network connection",
				],
				c: 0,
			},
			{
				q: "Which NIST characteristic involves providers sharing pooled resources among multiple customers?",
				a: [
					"Rapid elasticity",
					"Resource pooling",
					"Measured service",
					"On-demand self-service",
				],
				c: 1,
			},
			{
				q: "Which cloud characteristic allows computing resources to scale up or down automatically according to demand?",
				a: [
					"Broad network access",
					"Measured service",
					"Rapid elasticity",
					"Resource pooling",
				],
				c: 2,
			},
			{
					q: "Which assessment of this statement is correct?",
				a: ["Measured service means that cloud resource usage is monitored, controlled, and billed according to consumption.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
				c: 0,
			},
			{
				q: "Which development contributed to shared computing during the 1960s?",
				a: [
					"The widespread adoption of Kubernetes orchestration",
					"The commercial launch of AWS EC2 and S3",
					"The introduction of serverless computing and edge computing",
					"Time-sharing systems and mainframe computers",
				],
				c: 3,
			},
			{
				q: "What important role did virtualization play in the evolution of cloud computing during the 1990s?",
				a: [
					"It enabled hardware abstraction and helped make virtualized computing environments possible",
					"It replaced all distributed systems with single-user desktop computers",
					"It introduced subscription-based office productivity software",
					"It eliminated the need for operating systems and applications",
				],
				c: 0,
			},
			{
				q: "Which cloud computing milestone occurred in 2006?",
				a: [
					"Docker and Kubernetes transformed application deployment",
					"AWS launched EC2 and S3, marking commercial cloud adoption",
					"Microsoft 365 introduced cloud-based productivity applications",
					"Serverless computing and edge computing became dominant trends",
				],
				c: 1,
			},
			{
				q: "Which technologies transformed application deployment during the 2010s?",
				a: [
					"Mainframes and time-sharing systems",
					"Traditional physical servers and local storage",
					"Containers such as Docker and orchestration tools such as Kubernetes",
					"Only desktop virtualization and standalone applications",
				],
				c: 2,
			},
			{
					q: "Which assessment of this statement is correct?",
				a: ["Serverless computing, edge computing, AI-driven cloud services, and multi-cloud architectures are described as major trends of the 2020s.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
				c: 0,
			},
			{
				q: "Which of the following is an example of cloud computing supporting modern IT operations?",
				a: [
					"Restricting all applications to a single physical computer",
					"Replacing all cybersecurity tools with manual inspections",
					"Eliminating automation from software development workflows",
					"Supporting CI/CD pipelines, machine learning, analytics, and cybersecurity operations",
				],
				c: 3,
			},
			{
				q: "What does Infrastructure as a Service (IaaS) primarily provide?",
				a: [
					"Fully managed business applications accessed through a browser",
					"Virtualized compute, storage, and networking resources",
					"A managed application development environment with automatic operating system updates",
					"A shared cloud environment exclusively for organizations in one industry",
				],
				c: 1,
			},
			{
				q: "Which of the following is an example of an IaaS offering?",
				a: ["Google Workspace", "Salesforce", "AWS EC2", "Google App Engine"],
				c: 2,
			},
			{
				q: "A developer wants to build and deploy an application without managing the underlying infrastructure or manually patching the operating system. Which service model is most appropriate?",
				a: [
					"Platform as a Service (PaaS)",
					"Infrastructure as a Service (IaaS)",
					"Private Cloud exclusively",
					"Software installed and maintained on a local computer",
				],
				c: 0,
			},
			{
				q: "Which service is an example of Platform as a Service (PaaS)?",
				a: [
					"Azure Virtual Machines",
					"Google Workspace",
					"AWS EC2",
					"Azure App Services",
				],
				c: 3,
			},
			{
				q: "Which characteristic is most closely associated with Software as a Service (SaaS)?",
				a: [
					"Full customer control over virtual machine operating systems and firewalls",
					"Fully managed applications with automatic updates and typically subscription-based pricing",
					"A requirement to configure all underlying hardware and networking",
					"A development platform requiring customers to maintain the provider's physical servers",
				],
				c: 1,
			},
			{
					q: "Which assessment of this statement is correct?",
				a: ["Microsoft 365, Google Workspace, and Salesforce are examples of SaaS offerings.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
				c: 0,
			},
			{
				q: "Which deployment model uses shared infrastructure that is generally scalable and cost-effective?",
				a: ["Private cloud", "Community cloud", "Public cloud", "Hybrid cloud"],
				c: 2,
			},
			{
				q: "An organization needs dedicated infrastructure and enhanced control to support its compliance requirements. Which deployment model best matches these needs?",
				a: ["Public cloud", "Community cloud", "Hybrid cloud", "Private cloud"],
				c: 3,
			},
			{
				q: "What distinguishes a hybrid cloud deployment model?",
				a: [
					"It combines public and private cloud environments to provide flexibility and support legacy systems",
					"It is shared exclusively by organizations with identical industry requirements",
					"It uses only public infrastructure shared by unrelated customers",
					"It requires all computing resources to remain on individual desktop computers",
				],
				c: 0,
			},
			{
				q: "Which deployment model is designed for organizations with similar requirements, such as healthcare or education institutions?",
				a: ["Public cloud", "Community cloud", "Private cloud", "Hybrid cloud"],
				c: 1,
			},
			{
				q: "Which statement correctly describes the major cloud providers discussed?",
				a: [
					"AWS specializes exclusively in healthcare, Azure in gaming, and Google Cloud in desktop hardware",
					"Google Cloud is described as having the broadest overall ecosystem, while AWS focuses exclusively on AI",
					"AWS has a broad service ecosystem, Azure integrates strongly with Microsoft environments, and Google Cloud is strong in analytics and AI",
					"All providers offer identical services, pricing models, and service architectures",
				],
				c: 2,
			},
			{
					q: "Which assessment of this statement is correct?",
				a: ["Cloud computing use cases include website hosting, data warehousing, machine learning pipelines, IoT device management, backup, disaster recovery, and virtual desktops.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
				c: 0,
			},
			{
				q: "Which of the following is a cloud cybersecurity measure identified?",
				a: [
					"Disabling all logging to reduce storage consumption",
					"Giving every user unrestricted access to cloud resources",
					"Avoiding encryption whenever data crosses a network",
					"Using IAM, encryption, network segmentation, monitoring, and threat detection",
				],
				c: 3,
			},
			{
				q: "Under the shared responsibility model, which responsibility generally belongs to the cloud provider?",
				a: [
					"Managing every customer's application code and user permissions",
					"Securing physical data centers, hardware, hypervisors, and network infrastructure",
					"Determining every customer's data protection policies",
					"Managing all customer identities and application-level security",
				],
				c: 1,
			},
			{
				q: "What is an availability zone in cloud computing?",
				a: [
					"A geographic location containing every cloud resource worldwide",
					"A lightweight, portable environment for running applications",
					"An independent data center or set of independent data centers within a region",
					"A service that distributes incoming traffic across multiple resources",
				],
				c: 2,
			},
			{
				q: "Which statement correctly identifies a cloud computing challenge and a modern adoption trend?",
				a: [
					"Vendor lock-in is a challenge, while multi-cloud strategies and zero-trust architectures are adoption trends",
					"Rapid elasticity is a challenge, while physical mainframes are the primary modern adoption trend",
					"Global distribution is a challenge, while eliminating cybersecurity controls is a recommended trend",
					"Measured service is a challenge, while avoiding cloud-native development is a leading adoption trend",
				],
				c: 0,
			},

			{
				q: "What is the primary purpose of cloud architecture?",
				a: [
					"To define how cloud services are built and delivered, determining scalability, reliability, and security",
					"To ensure all applications run on one physical server with identical configurations",
					"To eliminate networking and identity management from cloud environments",
					"To replace all software development processes with automated hardware upgrades",
				],
				c: 0,
			},
			{
				q: "What does virtualization allow a physical server to do?",
				a: [
					"Run only one operating system without sharing hardware resources",
					"Run multiple virtual machines on a single physical server",
					"Execute serverless functions without a network connection",
					"Replace all storage devices with container images",
				],
				c: 1,
			},
			{
				q: "Which statement correctly describes a Type 1 hypervisor?",
				a: [
					"It runs as an application inside a desktop operating system",
					"It is designed exclusively for running containers in Kubernetes",
					"It runs directly on physical hardware without requiring a host operating system",
					"It manages application requests through an API gateway",
				],
				c: 2,
			},
			{
				q: "Which of the following is an example of a Type 2 hosted hypervisor?",
				a: ["VMware ESXi", "Microsoft Hyper-V", "KVM", "Oracle VirtualBox"],
				c: 3,
			},
			{
					q: "Which assessment of this statement is correct?",
				a: ["Type 1 hypervisors generally provide higher performance and stronger isolation than Type 2 hypervisors.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
				c: 0,
			},
			{
				q: "What is a major difference between virtual machines and containers?",
				a: [
					"Virtual machines share the host operating system kernel, while containers each require a complete guest OS",
					"Containers require more resources and take longer to start than virtual machines in typical use",
					"Virtual machines use a full guest OS, while containers share the host OS kernel",
					"Containers require dedicated physical hardware, while virtual machines cannot share servers",
				],
				c: 2,
			},
			{
				q: "Which technology provides a platform for building, shipping, and running containers?",
				a: ["Kubernetes", "Docker", "AWS Cognito", "Amazon Route 53"],
				c: 1,
			},
			{
				q: "Which Docker component is responsible for building, versioning, and distributing container images?",
				a: [
					"Container runtime",
					"Network bridge",
					"Kubelet",
					"Image management",
				],
				c: 3,
			},
			{
				q: "What is the primary purpose of Kubernetes?",
				a: [
					"To automate deployment, scaling, load balancing, and self-healing of containerized applications",
					"To provide a desktop interface for manually installing operating systems",
					"To replace cloud networking with direct physical connections",
					"To store all application files in a single relational database",
				],
				c: 0,
			},
			{
				q: "What is a pod in Kubernetes?",
				a: [
					"A physical server dedicated to running the control plane",
					"A database containing the complete state of a Kubernetes cluster",
					"The smallest deployable unit, containing one or more containers",
					"A firewall that controls all traffic entering a cloud network",
				],
				c: 2,
			},
			{
				q: "Which Kubernetes control plane component receives commands from developers and tools?",
				a: ["Kube-proxy", "API server", "Kubelet", "Container runtime"],
				c: 1,
			},
			{
				q: "Which Kubernetes component stores cluster state in a distributed key-value database?",
				a: ["Scheduler", "Controller manager", "Kubelet", "etcd"],
				c: 3,
			},
			{
					q: "Which assessment of this statement is correct?",
				a: ["The Kubernetes scheduler selects worker nodes for new pods based on resource requirements and constraints.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
				c: 0,
			},
			{
				q: "What is the role of the kubelet on a Kubernetes worker node?",
				a: [
					"It stores all cluster configuration in a distributed database",
					"It distributes external traffic across multiple cloud regions",
					"It ensures containers in pods are running as expected",
					"It authenticates all users through a cloud identity provider",
				],
				c: 2,
			},
			{
				q: "Which statement best describes serverless computing?",
				a: [
					"Developers must configure and maintain every physical server themselves",
					"Event-driven code runs without developers managing the underlying servers",
					"Applications can only run on virtual machines with complete guest operating systems",
					"Every function must maintain persistent local state between invocations",
				],
				c: 1,
			},
			{
				q: "How is serverless computing typically billed?",
				a: [
					"Only for actual compute execution time used",
					"A fixed fee for every physical server owned by the customer",
					"Exclusively through annual hardware licensing",
					"According to the number of operating systems installed on a virtual machine",
				],
				c: 0,
			},
			{
				q: "Which workload is particularly suitable for serverless computing?",
				a: [
					"A continuously running process requiring full operating system control",
					"An application requiring persistent connections and no interruptions",
					"A workload that cannot tolerate any cold-start latency",
					"An event-driven application with intermittent or unpredictable demand",
				],
				c: 3,
			},
			{
				q: "Which AWS service manages user sign-up, sign-in, and identity management in the serverless architecture described?",
				a: ["Amazon S3", "Amazon Cognito", "Amazon DynamoDB", "AWS Lambda"],
				c: 1,
			},
			{
				q: "What is the role of an API Gateway in a serverless application?",
				a: [
					"To store and manage the complete configuration and state of a Kubernetes cluster",
					"To replace the application's database by storing its data in a container registry",
					"To provide an entry point for API requests and handle routing, throttling, and security",
					"To assign virtual CPUs to physical servers and manage their hardware resources",
				],
				c: 2,
			},
			{
					q: "Which assessment of this statement is correct?",
				a: ["In the described AWS serverless architecture, Lambda can execute application logic and interact with DynamoDB for data or S3 for files.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
				c: 0,
			},
			{
				q: "What is a Virtual Private Cloud (VPC)?",
				a: [
					"A public website that hosts downloadable virtual machine images",
					"A load balancer that distributes requests between application servers",
					"A database used to store cloud networking configurations",
					"An isolated virtual network within a cloud environment",
				],
				c: 3,
			},
			{
				q: "What is the main difference between public and private subnets?",
				a: [
					"Public subnets are intended for internet accessibility, while private subnets have no direct internet access",
					"Private subnets always allow unrestricted inbound internet connections, while public subnets prohibit them",
					"Public subnets are exclusively for databases, while private subnets only host load balancers",
					"Private subnets cannot communicate with other cloud resources under any circumstances",
				],
				c: 0,
			},
			{
				q: "What is the purpose of a NAT gateway in cloud networking?",
				a: [
					"To store authentication tokens for cloud users",
					"To provide outbound internet access for resources in private subnets",
					"To distribute incoming HTTP requests across multiple application servers",
					"To automatically assign pods to Kubernetes worker nodes",
				],
				c: 1,
			},
			{
				q: "Which statement correctly compares application and network load balancers?",
				a: [
					"Application load balancers operate at Layer 4, while network load balancers operate exclusively at Layer 7",
					"Both types only distribute traffic between database tables",
					"Application load balancers operate at Layer 7 for HTTP/HTTPS, while network load balancers operate at Layer 4 for TCP/UDP",
					"Network load balancers are used exclusively to encrypt files stored in object storage",
				],
				c: 2,
			},
			{
				q: "What is the principle of least privilege in Identity and Access Management (IAM)?",
				a: [
					"Give every user administrator access to prevent permission errors",
					"Allow users to share permanent credentials for convenience",
					"Require all applications to run using the same identity",
					"Grant users and services only the minimum access required for their tasks",
				],
				c: 3,
			},
			{
					q: "Which assessment of this statement is correct?",
				a: ["IAM policies can define permissions, while multi-factor authentication (MFA) strengthens account security.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
				c: 0,
			},
			{
				q: "What is the difference between logging and monitoring in cloud observability?",
				a: [
					"Logging measures CPU usage only, while monitoring stores application source code",
					"Logging captures detailed events and application output, while monitoring tracks system health and performance",
					"Logging distributes network traffic, while monitoring creates container images",
					"Logging assigns pods to nodes, while monitoring controls user authentication",
				],
				c: 1,
			},
			{
				q: "What does distributed tracing help developers understand?",
				a: [
					"How much physical disk space a hypervisor owns",
					"Which users have permission to modify IAM policies",
					"How requests travel across multiple distributed services from beginning to end",
					"How to allocate virtual CPUs beyond the available physical cores",
				],
				c: 2,
			},
			{
				q: "Which statement correctly describes container networking modes?",
				a: [
					"Bridge networking shares the host network stack directly, while host networking creates a private bridged network",
					"Overlay networking is restricted to containers running on the same host",
					"A service mesh replaces all application services with physical network routers",
					"Overlay networking enables communication across multiple nodes, while host networking shares the host network stack",
				],
				c: 3,
			},
			{
				q: "Which security technology inspects HTTP/HTTPS traffic at Layer 7 to help block threats such as SQL injection and cross-site scripting (XSS)?",
				a: [
					"Web Application Firewall (WAF)",
					"Network Access Control List (Network ACL)",
					"NAT gateway",
					"Container registry",
				],
				c: 0,
			},

			{
				q: "What is cloud architecture?",
				a: [
					"The blueprint for designing, deploying, and operating cloud systems",
					"A process for manufacturing physical servers for data centers",
					"A method of converting all applications into standalone desktop software",
					"A system used exclusively to manage cloud storage billing",
				],
				c: 0,
			},
			{
				q: "Which compute model provides full operating system isolation and dedicated virtual hardware?",
				a: [
					"Containers",
					"Virtual machines",
					"Serverless functions",
					"Object storage",
				],
				c: 1,
			},
			{
				q: "What is the primary limitation of vertical scaling?",
				a: [
					"It requires every application to use containers",
					"It automatically distributes workloads across multiple cloud providers",
					"It is limited by the hardware capacity of a single instance",
					"It prevents administrators from increasing CPU or RAM",
				],
				c: 2,
			},
			{
				q: "How does horizontal scaling increase computing capacity?",
				a: [
					"By adding more CPU cores to one physical processor only",
					"By increasing the storage capacity of a single disk",
					"By replacing multiple instances with one larger instance",
					"By adding more instances, commonly behind a load balancer",
				],
				c: 3,
			},
			{
					q: "Which assessment of this statement is correct?",
				a: ["Auto scaling can automatically adjust cloud capacity based on CPU usage, request volume, or custom metrics.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
				c: 0,
			},
			{
				q: "What is a container image layer?",
				a: [
					"A dedicated physical disk attached to a virtual machine",
					"A component of a layered filesystem that supports efficient image storage and reuse",
					"A network gateway that connects private subnets to the internet",
					"A Kubernetes control plane component responsible for scheduling pods",
				],
				c: 1,
			},
			{
				q: "What does OverlayFS do in container technology?",
				a: [
					"It assigns IP addresses to virtual private clouds",
					"It distributes incoming traffic across application servers",
					"It combines multiple filesystem layers into one unified filesystem view",
					"It automatically scales serverless functions based on request volume",
				],
				c: 2,
			},
			{
				q: "What happens when a container modifies a file from a lower, read-only OverlayFS layer?",
				a: [
					"The entire container image is immediately deleted",
					"The physical host operating system must be reinstalled",
					"The file is permanently modified in every shared image",
					"The file is copied into the writable layer before modification",
				],
				c: 3,
			},
			{
				q: "Which is a benefit of using containers for microservices?",
				a: [
					"Services can be deployed independently, and failures can be isolated between services",
					"Every service must use the same programming language and runtime",
					"Any service failure automatically requires redeploying the entire application",
					"All services must share a single process and filesystem",
				],
				c: 0,
			},
			{
				q: "Which compute model is best suited to an application requiring full operating system control and compatibility with a legacy OS?",
				a: [
					"Serverless",
					"Virtual machines",
					"Containers exclusively",
					"Object storage",
				],
				c: 1,
			},
			{
					q: "Which assessment of this statement is correct?",
				a: ["Serverless functions are typically stateless between invocations, so persistent state should be stored externally.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
				c: 0,
			},
			{
				q: "Which storage type is best suited to storing large amounts of unstructured data, such as backups, media, and data lakes?",
				a: [
					"Block storage",
					"File storage",
					"Object storage",
					"Virtual memory",
				],
				c: 2,
			},
			{
				q: "Which storage type provides raw volumes attached to compute instances, similar to physical disks?",
				a: [
					"Object storage",
					"File storage",
					"Container storage layers",
					"Block storage",
				],
				c: 3,
			},
			{
				q: "What is a key advantage of cloud file storage?",
				a: [
					"It provides shared hierarchical filesystem access for multiple clients simultaneously",
					"It only supports unstructured objects without directory hierarchies",
					"It can only be mounted by a single virtual machine",
					"It eliminates the need for file-sharing protocols",
				],
				c: 0,
			},
			{
				q: "Which statement correctly describes object storage versioning?",
				a: [
					"It automatically increases the CPU allocation of a virtual machine",
					"It retains multiple versions of objects, helping recover previous states and audit changes",
					"It distributes network traffic between multiple application servers",
					"It converts every stored file into a block storage volume",
				],
				c: 1,
			},
			{
				q: "What is the purpose of object storage lifecycle policies?",
				a: [
					"To assign private IP address ranges to subnets in a cloud network",
					"To encrypt data only while it is being transferred across public networks",
					"To automatically transition objects between storage tiers or delete them after a specified time",
					"To select the Kubernetes worker node responsible for running each application pod",
				],
				c: 2,
			},
			{
				q: "Which storage performance metric measures input/output operations completed per second?",
				a: ["Throughput", "Latency", "Durability", "IOPS"],
				c: 3,
			},
			{
					q: "Which assessment of this statement is correct?",
				a: ["Throughput measures data transfer rate, while latency measures the time required to complete an individual I/O operation.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
				c: 0,
			},
			{
				q: "What does a CIDR block represent in a virtual private cloud?",
				a: [
					"A list of permitted application usernames",
					"An IP address range allocated to the VPC",
					"A list of object storage lifecycle policies",
					"A group of container images stored in a registry",
				],
				c: 1,
			},
			{
				q: "What is the function of a route table in cloud networking?",
				a: [
					"To store database snapshots for disaster recovery",
					"To authenticate users before they access applications",
					"To determine where network traffic should be directed",
					"To allocate virtual processors to guest operating systems",
				],
				c: 2,
			},
			{
				q: "Which statement correctly distinguishes an internet gateway from a NAT gateway?",
				a: [
					"An internet gateway is exclusively for outbound traffic, while a NAT gateway permits unrestricted inbound connections",
					"Both gateways serve only to connect two private subnets",
					"A NAT gateway provides public inbound access, while an internet gateway only supports private DNS",
					"An internet gateway enables internet-routable traffic, while a NAT gateway lets private resources initiate outbound internet connections",
				],
				c: 3,
			},
			{
				q: "Which load balancer operates at Layer 7 and supports HTTP/HTTPS routing using host headers and path-based rules?",
				a: [
					"Application Load Balancer",
					"Network Load Balancer",
					"Gateway Load Balancer",
					"Classic Load Balancer exclusively",
				],
				c: 0,
			},
			{
				q: "What is the primary purpose of a Gateway Load Balancer?",
				a: [
					"To provide shared filesystem access to Linux and Windows machines",
					"To transparently direct traffic through third-party network appliances",
					"To store virtual machine snapshots across availability zones",
					"To manage user sign-up and authentication for serverless applications",
				],
				c: 1,
			},
			{
					q: "Which assessment of this statement is correct?",
				a: ["A multi-availability-zone deployment helps prevent a single availability zone failure from causing an application outage.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
				c: 0,
			},
			{
				q: "How do stateless application designs improve high availability?",
				a: [
					"They require every request to return to the same physical server",
					"They store all persistent data exclusively in local instance memory",
					"They keep state in durable external stores so any suitable instance can handle a request",
					"They prevent load balancers from redistributing requests between instances",
				],
				c: 2,
			},
			{
				q: "Which practice helps ensure cloud environments can be consistently reproduced and reviewed?",
				a: [
					"Manually configuring each environment without recording changes",
					"Giving all developers unrestricted administrator permissions",
					"Disabling monitoring to reduce operational overhead",
					"Using Infrastructure as Code to version, review, and reproduce environments",
				],
				c: 3,
			},
			{
				q: "Which statement best describes the purpose of network segmentation in cloud architecture?",
				a: [
					"Separating public, private, and data tiers to help control communication and improve security",
					"Combining all cloud resources into one unrestricted network segment",
					"Allowing every database to receive direct connections from the public internet",
					"Replacing IAM policies with shared credentials for all services",
				],
				c: 0,
			},
			{
					q: "Which assessment of this statement is correct?",
				a: ["Its recommended to encrypt data both in transit and at rest by default.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
				c: 0,
			},
			{
				q: "Which combination best supports a resilient cloud architecture?",
				a: [
					"A single availability zone, manual scaling, and permanently fixed instances",
					"Multi-AZ deployment, auto scaling, load balancing, and stateless design",
					"One oversized virtual machine without health checks or monitoring",
					"Public access to every subnet and unrestricted application permissions",
				],
				c: 1,
			},
			{
				q: "An organization wants to reduce storage costs for archival data that rarely needs fast access. Which approach best follows the slideshow's storage recommendations?",
				a: [
					"Use the highest-IOPS block storage tier for every archived file",
					"Store all archived data in virtual machine memory",
					"Match the storage tier to the workload instead of over-provisioning high-performance volumes",
					"Move all archival data to compute instances with maximum CPU capacity",
				],
				c: 2,
			},

			{
				q: "What is the primary purpose of Identity and Access Management (IAM) in cloud environments?",
				a: [
					"To automatically scale resources based on traffic",
					"To ensure only authorized identities access specific resources",
					"To replicate application data across geographic regions",
					"To monitor application performance and network latency",
				],
				c: 1,
			},
			{
				q: "What distinguishes an IAM role from a user identity?",
				a: [
					"A role is a machine or service identity that uses temporary access",
					"A role is a permanent human identity with long-term credentials",
					"A role stores application data across multiple availability zones",
					"A role automatically increases CPU and memory when demand rises",
				],
				c: 0,
			},
			{
				q: "What do IAM policies define?",
				a: [
					"The number of instances required for an application",
					"The network routes between public and private subnets",
					"The allowed actions that identities can perform on resources",
					"The recovery time required after a regional outage",
				],
				c: 2,
			},
			{
				q: "What is the purpose of multi-factor authentication (MFA)?",
				a: [
					"To eliminate the need for identity audit logs",
					"To allow every user to access all cloud resources",
					"To automatically distribute requests across instances",
					"To add an additional authentication factor for stronger security",
				],
				c: 3,
			},
			{
				q: "Which IAM principle grants identities only the permissions needed for their tasks?",
				a: [
					"Least privilege",
					"Horizontal scaling",
					"Active-active recovery",
					"Event-driven processing",
				],
				c: 0,
			},
			{
				q: "According to the lecture, what is a recommended alternative to long-term access keys?",
				a: [
					"Permanent administrator credentials",
					"Temporary credentials and short-lived tokens",
					"Shared credentials for all application services",
					"Credentials stored directly in application source code",
				],
				c: 1,
			},
			{
				q: "What does identity federation allow an organization to do?",
				a: [
					"Replace all security policies with network routing rules",
					"Create a separate permanent password for every service",
					"Integrate with corporate identity and single sign-on providers",
					"Automatically replicate data between cloud regions",
				],
				c: 2,
			},
			{
				q: "What does scalability describe?",
				a: [
					"The ability of a system to grow by adding more resources",
					"The automatic deletion of all unused application data",
					"The process of verifying every identity continuously",
					"The ability to recover only from a complete regional outage",
				],
				c: 0,
			},
			{
				q: "How does elasticity differ from scalability?",
				a: [
					"Elasticity only applies to applications running on one server",
					"Elasticity prevents systems from increasing their capacity",
					"Elasticity requires all resources to be provisioned manually",
					"Elasticity automatically adjusts resources according to real-time demand",
				],
				c: 3,
			},
			{
				q: "Which metric could trigger an auto-scaling action?",
				a: [
					"The color scheme of the application interface",
					"CPU utilization crossing a configured threshold",
					"The number of developers assigned to a project",
					"The length of the application's source code",
				],
				c: 1,
			},
			{
				q: "A message-processing system has a growing backlog in its queue. Which auto-scaling signal is most directly relevant?",
				a: [
					"The number of database tables",
					"The number of identity policies",
					"Queue depth",
					"The number of availability zones",
				],
				c: 2,
			},
			{
				q: "What is horizontal scaling?",
				a: [
					"Increasing CPU and RAM on an existing instance",
					"Reducing the number of application services",
					"Adding more instances to handle increased demand",
					"Moving every application component to a single server",
				],
				c: 2,
			},
			{
				q: "Which statement best describes vertical scaling?",
				a: [
					"Increasing CPU or RAM on an existing machine",
					"Adding more instances behind a load balancer",
					"Replicating an application across multiple regions",
					"Automatically replacing failed services with new ones",
				],
				c: 0,
			},
			{
				q: "Why is horizontal scaling often preferred for cloud-native distributed applications?",
				a: [
					"It removes the need for monitoring and security",
					"It avoids all network communication between services",
					"It guarantees that no application component can fail",
					"It supports large-scale growth and built-in redundancy",
				],
				c: 3,
			},
			{
				q: "What is redundancy in a resilient cloud architecture?",
				a: [
					"Removing duplicate components to reduce all resource usage",
					"Duplicating critical components so one failure does not stop the system",
					"Using one central server for every application request",
					"Storing all backups on the same component as production",
				],
				c: 1,
			},
			{
				q: "What is the purpose of replication in cloud resilience?",
				a: [
					"To increase the number of human IAM users",
					"To prevent applications from using load balancers",
					"To maintain multiple synchronized copies of data across locations",
					"To ensure every application uses the same programming language",
				],
				c: 2,
			},
			{
				q: "What does failover do when a failure is detected?",
				a: [
					"Automatically switches traffic to healthy resources",
					"Increases the memory of every existing instance",
					"Deletes replicated copies of the application data",
					"Disables health checks until the failed resource recovers",
				],
				c: 0,
			},
			{
				q: "Why deploy an application across multiple availability zones (Multi-AZ)?",
				a: [
					"To make all application services depend on one server",
					"To eliminate the need for data replication",
					"To ensure every resource stays within one physical location",
					"To help the application survive an availability zone outage",
				],
				c: 3,
			},
			{
				q: "What is the purpose of self-healing systems?",
				a: [
					"To prevent applications from using distributed storage",
					"To replace failed units using mechanisms such as Kubernetes or auto scaling",
					"To keep every failed instance running indefinitely",
					"To remove all automated recovery procedures",
				],
				c: 1,
			},
			{
				q: "What is the main trade-off among disaster recovery models?",
				a: [
					"Programming language choice versus database schema size",
					"Authentication speed versus the number of user accounts",
					"Cost versus recovery time objective (RTO) and recovery point objective (RPO)",
					"Network bandwidth versus the number of developers",
				],
				c: 2,
			},
			{
				q: "Which disaster recovery model is generally the lowest-cost option but has the slowest recovery?",
				a: [
					"Backup and Restore",
					"Active-Active",
					"Warm Standby",
					"Pilot Light",
				],
				c: 0,
			},
			{
				q: "Which disaster recovery model maintains a smaller version of production that can be scaled up during a disaster?",
				a: [
					"Backup and Restore",
					"Active-Active",
					"Pilot Light",
					"Warm Standby",
				],
				c: 3,
			},
			{
				q: "Which statement describes the Active-Active disaster recovery model?",
				a: [
					"It restores all systems only after backups are recovered",
					"It operates fully redundant multi-region systems that serve traffic simultaneously",
					"It keeps only minimal core services running until disaster strikes",
					"It relies entirely on periodic offsite backups",
				],
				c: 1,
			},
			{
				q: "What is one benefit of the microservices pattern?",
				a: [
					"It eliminates all distributed system complexity",
					"It guarantees that database consistency is never a concern",
					"It allows services to be deployed independently",
					"It removes the need for operational monitoring",
				],
				c: 2,
			},
			{
				q: "In event-driven architecture, what triggers a workflow?",
				a: [
					"An event, such as a file upload or queue message",
					"A requirement to restart every service on a schedule",
					"A manual update to every application's source code",
					"A permanent connection between every producer and consumer",
				],
				c: 0,
			},
			{
				q: "What does CQRS stand for in the context of cloud design patterns?",
				a: [
					"Cloud Queue Routing System",
					"Continuous Query Recovery Service",
					"Centralized Quality and Reliability Strategy",
					"Command Query Responsibility Segregation",
				],
				c: 3,
			},
			{
				q: "How does saga choreography coordinate a distributed transaction?",
				a: [
					"A central controller directly instructs every service at each step",
					"Services publish events and react to events from other services",
					"A single database locks all participating services during the transaction",
					"A load balancer assigns every transaction to the same instance",
				],
				c: 1,
			},
			{
				q: "What is the primary purpose of an API Gateway?",
				a: [
					"To provide a single entry point that manages and secures API traffic",
					"To replace all storage systems with a single database",
					"To increase CPU capacity on individual application instances",
					"To replicate every virtual machine across multiple regions",
				],
				c: 0,
			},
			{
				q: "What happens when a circuit breaker enters the open state?",
				a: [
					"All requests continue normally while failures are ignored",
					"The service immediately increases its CPU and memory allocation",
					"Requests fail fast without calling the unhealthy service",
					"Every request is redirected permanently to the same instance",
				],
				c: 2,
			},
			{
				q: "What is the purpose of the bulkhead pattern?",
				a: [
					"To make every service share one common resource pool",
					"To retry every failed request without any delay",
					"To migrate an entire legacy system in one large rewrite",
					"To isolate components so one failure does not take down the whole system",
				],
				c: 3,
			},

			{
				q: "What were the key drivers behind the evolution of virtualization?",
				a: [
					"Efficiency, isolation, and scalability",
					"Encryption, authentication, and database normalization",
					"Programming speed, user interfaces, and source control",
					"Storage compression, file sharing, and application branding",
				],
				c: 0,
			},
			{
				q: "What is the primary purpose of a hypervisor?",
				a: [
					"To manage application source code and dependencies",
					"To replace the guest operating system with a container runtime",
					"To provide virtualized hardware and manage virtual machine resources",
					"To route all application requests through an API gateway",
				],
				c: 2,
			},
			{
				q: "Which hypervisor component allocates CPU time, memory, and I/O resources across virtual machines?",
				a: [
					"Device emulation",
					"Scheduler",
					"VM monitor",
					"I/O virtualization",
				],
				c: 1,
			},
			{
				q: "What is the purpose of device emulation in a hypervisor?",
				a: [
					"To provide virtual hardware devices to guest operating systems",
					"To assign MAC addresses to physical network adapters",
					"To compress virtual disk images before deployment",
					"To isolate application processes using Linux namespaces",
				],
				c: 0,
			},
			{
				q: "What does memory ballooning allow a hypervisor to do?",
				a: [
					"Increase the number of guest operating systems without using memory",
					"Convert all virtual disks into read-only image layers",
					"Prevent virtual machines from sharing physical CPU resources",
					"Reclaim unused memory from virtual machines when the host is under pressure",
				],
				c: 3,
			},
			{
				q: "Which technologies provide hardware-assisted virtualization support for Intel and AMD processors?",
				a: [
					"VMDK and VHDX",
					"NPT and VLAN",
					"Intel VT-x and AMD-V",
					"Docker and Kubernetes",
				],
				c: 2,
			},
			{
				q: "What is a benefit of Nested Page Tables (NPT) and Extended Page Tables (EPT)?",
				a: [
					"They eliminate the need for guest operating systems",
					"They reduce memory address translation overhead",
					"They automatically encrypt every virtual disk",
					"They replace the hypervisor's resource scheduler",
				],
				c: 1,
			},
			{
				q: "What distinguishes a Type 1 hypervisor from a Type 2 hypervisor?",
				a: [
					"Type 1 runs directly on hardware, while Type 2 runs on a host operating system",
					"Type 1 is only used for development, while Type 2 is only used in data centers",
					"Type 1 requires a host operating system, while Type 2 does not",
					"Type 1 only runs containers, while Type 2 only runs physical machines",
				],
				c: 0,
			},
			{
				q: "Which of the following is an example of a Type 2 hypervisor listed in the lecture?",
				a: ["Xen", "ESXi", "KVM", "VirtualBox"],
				c: 3,
			},
			{
				q: "Which sequence best represents the VM lifecycle stages presented in the lecture?",
				a: [
					"Booting, compiling, testing, publishing, and archiving",
					"Provisioning, booting, running, pausing, snapshotting, migrating, and decommissioning",
					"Creating images, assigning namespaces, applying cgroups, and deleting containers",
					"Authentication, authorization, encryption, replication, and recovery",
				],
				c: 1,
			},
			{
				q: "Why is live migration important in cloud environments?",
				a: [
					"It allows containers to share the host kernel",
					"It replaces the need for virtual CPU scheduling",
					"It supports cloud elasticity by moving running virtual machines",
					"It automatically converts block storage into object storage",
				],
				c: 2,
			},
			{
				q: "Which sequence correctly represents the layered VM architecture from bottom to top?",
				a: [
					"Applications, guest OS, hypervisor, virtual hardware, physical hardware",
					"Physical hardware, hypervisor, virtual hardware, guest OS, applications",
					"Hypervisor, physical hardware, applications, guest OS, virtual hardware",
					"Physical hardware, guest OS, applications, virtual hardware, hypervisor",
				],
				c: 1,
			},
			{
				q: "How do hypervisors map virtual CPUs (vCPUs) to physical CPUs?",
				a: [
					"By assigning every vCPU its own dedicated physical processor in all cases",
					"By replacing CPU scheduling with filesystem permissions",
					"By allowing guest operating systems to control all host CPUs directly",
					"By scheduling virtual CPUs onto physical processors using techniques such as time slicing",
				],
				c: 3,
			},
			{
				q: "What is time slicing in virtual CPU scheduling?",
				a: [
					"Dividing CPU time among vCPUs so physical cores can be shared",
					"Assigning all CPU time to the virtual machine with the most memory",
					"Moving virtual disk files between storage pools",
					"Separating network traffic into isolated tenant segments",
				],
				c: 0,
			},
			{
				q: "What is the purpose of NUMA-aware placement?",
				a: [
					"To force all virtual machines to use the same CPU priority",
					"To remove the need for virtual memory translation",
					"To place vCPUs near local memory to reduce latency",
					"To automatically create snapshots before every VM migration",
				],
				c: 2,
			},
			{
				q: "Which virtual memory technique uses software-managed mappings of guest memory pages?",
				a: [
					"Extended Page Tables",
					"Shadow Page Tables",
					"Thin Provisioning",
					"I/O Throttling",
				],
				c: 1,
			},
			{
				q: "What happens when virtual memory is swapped to disk?",
				a: [
					"Guest memory pages may be moved to disk when memory is overcommitted",
					"All guest memory is permanently stored on a virtual network switch",
					"Virtual CPUs are converted into physical CPU cores",
					"Read-only container image layers are merged into one file",
				],
				c: 0,
			},
			{
				q: "What is one function of virtual switches in a virtual networking architecture?",
				a: [
					"Creating guest operating systems from physical hardware",
					"Allocating memory dynamically between virtual machines",
					"Replacing storage pools with virtual disks",
					"Enabling VM-to-VM communication and network traffic filtering",
				],
				c: 3,
			},
			{
				q: "What is thin provisioning in VM storage virtualization?",
				a: [
					"Reserving all possible disk capacity before a VM starts",
					"Encrypting virtual disk contents during network transmission",
					"Allocating storage space as it is needed rather than upfront",
					"Creating an independent physical disk for every virtual machine",
				],
				c: 2,
			},
			{
				q: "Which VM security feature verifies the integrity of firmware and the bootloader?",
				a: [
					"Secure Boot",
					"Traffic shaping",
					"Snapshot chaining",
					"NUMA-aware placement",
				],
				c: 0,
			},
			{
				q: "Why did containers emerge as an alternative to virtual machines for some workloads?",
				a: [
					"Containers require a complete guest OS for every instance",
					"Containers share the host kernel, reducing overhead and startup time",
					"Containers provide stronger hardware-level isolation than virtual machines",
					"Containers eliminate the need for application dependencies",
				],
				c: 1,
			},
			{
				q: "What is the role of a container runtime?",
				a: [
					"To manage physical storage pools for virtual machines",
					"To translate guest physical addresses into host physical addresses",
					"To distribute virtual CPU time among guest operating systems",
					"To start and manage container processes",
				],
				c: 3,
			},
			{
				q: "What do Linux namespaces provide to containers?",
				a: [
					"A way to isolate views of resources such as processes, networking, and filesystems",
					"A method for allocating virtual disk space only when required",
					"A mechanism for copying data between disaster recovery regions",
					"A way to increase physical CPU frequency during traffic spikes",
				],
				c: 0,
			},
			{
				q: "What is the primary purpose of control groups (cgroups)?",
				a: [
					"To assign MAC addresses to containers on physical networks",
					"To sign container images and verify their provenance",
					"To limit and account for resource usage such as CPU and memory",
					"To provide full guest operating systems to isolated workloads",
				],
				c: 2,
			},
			{
				q: "How do layered container images improve deployment efficiency?",
				a: [
					"They require each container to store a completely separate operating system",
					"They reduce duplication by reusing layers and speed up deployment",
					"They automatically provide hardware-level isolation between containers",
					"They remove the need for application code and dependencies",
				],
				c: 1,
			},
			{
				q: "Which container networking mode enables networking across multiple hosts in a cluster?",
				a: ["Bridge", "Host", "Macvlan", "Overlay"],
				c: 3,
			},
			{
				q: "What is the purpose of Seccomp in container security?",
				a: [
					"To filter system calls and reduce the attack surface",
					"To allocate disk space dynamically for container images",
					"To route application traffic to the nearest geographic region",
					"To manage virtual CPU scheduling for guest operating systems",
				],
				c: 0,
			},
			{
				q: "Which statement accurately compares VM and container isolation?",
				a: [
					"Containers each run a full guest OS, while VMs share the host kernel",
					"Containers have stronger hardware isolation and higher overhead than VMs",
					"VMs use hardware-level isolation and a full guest OS, while containers share the host kernel",
					"VMs and containers provide identical isolation boundaries and startup times",
				],
				c: 2,
			},
			{
				q: "Which situation is most appropriate for using a virtual machine rather than a container?",
				a: [
					"A microservice needs rapid scaling and high instance density",
					"A CI/CD pipeline needs consistent development and production environments",
					"An application needs lightweight instances that share the host kernel",
					"A workload requires full OS control or support for different kernels",
				],
				c: 3,
			},

			{
				q: "What is one of the main reasons Kubernetes was developed?",
				a: [
					"To replace all cloud storage with local disks",
					"To automate deployments, scaling, and recovery of distributed workloads",
					"To eliminate the need for container runtimes",
					"To provide physical hardware for every application",
				],
				c: 1,
			},
			{
				q: "What are the two main parts of Kubernetes architecture?",
				a: [
					"API Servers and databases",
					"Pods and container images",
					"Services and Ingress controllers",
					"Control plane and worker nodes",
				],
				c: 3,
			},
			{
				q: "What is the primary role of the Kubernetes API Server?",
				a: [
					"To serve as the central gateway for cluster operations",
					"To run all application containers on worker nodes",
					"To assign CPU time directly to every container",
					"To provide physical network cables between nodes",
				],
				c: 0,
			},
			{
				q: "Which Kubernetes component stores cluster configuration and state in a distributed key-value store?",
				a: ["Kubelet", "Scheduler", "etcd", "Kube-proxy"],
				c: 2,
			},
			{
				q: "Which consensus mechanism is mentioned in the lecture in relation to etcd?",
				a: ["Round Robin", "Raft consensus", "Least Connections", "IP Hash"],
				c: 1,
			},
			{
				q: "What is the Kubernetes scheduler responsible for?",
				a: [
					"Maintaining virtual IP addresses for Services",
					"Storing every container image in the cluster",
					"Performing authentication for all external websites",
					"Deciding which worker node should run each Pod",
				],
				c: 3,
			},
			{
				q: "How can node affinity influence Pod scheduling?",
				a: [
					"It allows Pods to prefer or require nodes with specific labels",
					"It automatically converts every Pod into a Service",
					"It stores the desired cluster state outside etcd",
					"It prevents the API Server from receiving scheduling requests",
				],
				c: 0,
			},
			{
				q: "What is the primary responsibility of the Kubernetes Controller Manager?",
				a: [
					"To expose every Pod directly to the public internet",
					"To assign IP addresses to physical network adapters",
					"To ensure the actual cluster state matches the desired state",
					"To compile container images before they are deployed",
				],
				c: 2,
			},
			{
				q: "Which controller maintains the desired number of Pods in a ReplicaSet?",
				a: [
					"Job Controller",
					"ReplicaSet Controller",
					"Node Controller",
					"Ingress Controller",
				],
				c: 1,
			},
			{
				q: "What is the purpose of the kubelet on a worker node?",
				a: [
					"To store all cluster configuration in a distributed database",
					"To route external HTTP requests based on domain names",
					"To assign public IP addresses to cloud load balancers",
					"To ensure Pods are running and manage their containers",
				],
				c: 3,
			},
			{
				q: "What is the role of kube-proxy?",
				a: [
					"To maintain network rules that route Service traffic to backend Pods",
					"To select which node should run each new Pod",
					"To maintain the revision history of Deployments",
					"To validate container image signatures before building images",
				],
				c: 0,
			},
			{
				q: "Which of the following is a container runtime mentioned in the lecture?",
				a: ["etcd", "Traefik", "containerd", "Calico"],
				c: 2,
			},
			{
				q: "What is a Pod in Kubernetes?",
				a: [
					"A physical server dedicated to one application",
					"The smallest deployable unit in Kubernetes",
					"A database containing all cluster configuration",
					"A load balancer that distributes requests across nodes",
				],
				c: 1,
			},
			{
				q: "What networking characteristic do containers within the same Pod share?",
				a: [
					"Each container must use a different Pod IP address",
					"Each container has a separate network namespace and IP by default",
					"Each container must run on a different worker node",
					"Containers share the same IP address and network namespace",
				],
				c: 3,
			},
			{
				q: "What does the Pending Pod state indicate?",
				a: [
					"The Pod has been accepted but is not yet running",
					"All containers in the Pod exited successfully",
					"At least one container in the Pod has failed",
					"The Kubernetes system cannot determine the Pod's state",
				],
				c: 0,
			},
			{
				q: "When is a Pod considered to be in the Succeeded state?",
				a: [
					"When it has been assigned to a node but has not started",
					"When its containers are still actively processing requests",
					"When all its containers have exited successfully",
					"When the scheduler cannot identify a suitable node",
				],
				c: 2,
			},
			{
				q: "What is a sidecar container designed to do?",
				a: [
					"Replace the Kubernetes API Server",
					"Augment the main application with functions such as logging or metrics",
					"Assign a stable public IP to a Service",
					"Maintain the desired number of identical Pods",
				],
				c: 1,
			},
			{
				q: "What is the purpose of an ambassador container pattern?",
				a: [
					"To maintain deployment revision history",
					"To transform application output into a standard format",
					"To replace failed worker nodes automatically",
					"To mediate network access between an application and external services",
				],
				c: 3,
			},
			{
				q: "What happens when a Pod managed by a ReplicaSet is deleted or fails?",
				a: [
					"The ReplicaSet can create a replacement Pod to maintain the desired count",
					"The entire Kubernetes control plane must be restarted",
					"All other Pods in the cluster are automatically deleted",
					"The Service permanently loses its virtual IP address",
				],
				c: 0,
			},
			{
				q: "Which feature allows a Kubernetes Deployment to gradually replace Pods with a new application version?",
				a: ["Node affinity", "Image signing", "Rolling updates", "NAT rules"],
				c: 2,
			},
			{
				q: "What is the purpose of a Deployment rollback?",
				a: [
					"To assign a different IP address to every container",
					"To revert to a previous application revision after a problem",
					"To remove all ReplicaSets from the cluster permanently",
					"To prevent the scheduler from placing Pods on worker nodes",
				],
				c: 1,
			},
			{
				q: "Why are Kubernetes Services useful for connecting to Pods?",
				a: [
					"They ensure every Pod keeps the same IP address after restarting",
					"They require clients to track each Pod's changing IP address",
					"They expose every backend Pod directly to the public internet",
					"They provide stable networking even when individual Pods are replaced",
				],
				c: 3,
			},
			{
				q: "What is the default Kubernetes Service type for internal-only access?",
				a: ["ClusterIP", "NodePort", "LoadBalancer", "Ingress"],
				c: 0,
			},
			{
				q: "How does a NodePort Service expose an application?",
				a: [
					"By creating an HTTP path rule at an Ingress controller",
					"By assigning a unique public IP to every Pod",
					"By opening the same port on each node's IP address",
					"By providing access only through an internal virtual IP",
				],
				c: 2,
			},
			{
				q: "Which Kubernetes Service type can automatically provision a cloud load balancer?",
				a: ["ClusterIP", "LoadBalancer", "NodePort", "ReplicaSet"],
				c: 1,
			},
			{
				q: "What is a primary purpose of Kubernetes Ingress?",
				a: [
					"To maintain the desired number of replicas for a workload",
					"To store Pod status and cluster configuration",
					"To manage CPU and memory limits for containers",
					"To route external HTTP/HTTPS traffic into the cluster",
				],
				c: 3,
			},
			{
				q: "What does path-based Ingress routing allow an application to do?",
				a: [
					"Send requests to different Services based on URL paths such as /api and /app",
					"Select a worker node based only on its CPU utilization",
					"Assign a different container runtime to every incoming request",
					"Replace all Service virtual IP addresses with physical hardware addresses",
				],
				c: 0,
			},
			{
				q: "What does an Ingress controller do?",
				a: [
					"Stores all Kubernetes objects in a strongly consistent database",
					"Maintains the desired number of replicas for each Deployment",
					"Watches Ingress objects and configures the underlying routing system",
					"Starts and stops every container directly without a node agent",
				],
				c: 2,
			},
			{
				q: "Which statement describes the Kubernetes networking model presented in the lecture?",
				a: [
					"Pods on different nodes must always communicate through NAT",
					"Each Pod gets an IP, and Pods can communicate across nodes without NAT",
					"Only worker nodes receive IP addresses; Pods communicate through files",
					"Services require every Pod to retain its original IP address permanently",
				],
				c: 1,
			},
			{
				q: "What is the purpose of Container Network Interface (CNI) plugins in Kubernetes?",
				a: [
					"To manage Deployment revision history and application rollbacks",
					"To store desired and observed cluster state",
					"To determine which Pods have successfully completed batch jobs",
					"To implement Kubernetes networking, using plugins such as Calico, Cilium, and Flannel",
				],
				c: 3,
			},

			{
				q: "What is the main reason Zero Trust security models were developed?",
				a: [
					"Traditional perimeter security struggles with cloud workloads, remote users, and lateral movement",
					"Cloud providers no longer support traditional firewalls or network access controls",
					"Organizations need to eliminate authentication requirements for internal applications",
					"Static network addresses have become mandatory for all cloud resources",
				],
				c: 0,
			},
			{
				q: "Which statement best describes the Zero Trust principle 'Never Trust, Always Verify'?",
				a: [
					"Trust every request originating from an organization's private network",
					"Verify identities and requests instead of automatically trusting network location",
					"Allow authenticated users to access all resources within their department",
					"Require authentication only when a user first joins the organization",
				],
				c: 1,
			},
			{
				q: "What does the Zero Trust principle 'Assume Breach' encourage organizations to do?",
				a: [
					"Disable all external connections to prevent attackers from reaching systems",
					"Assume that every security control has already been permanently compromised",
					"Design security controls with the expectation that attackers may already be inside",
					"Trust internal workloads unless they generate a confirmed security incident",
				],
				c: 2,
			},
			{
				q: "Which option correctly describes the three stages of identity-based access?",
				a: [
					"Authorization identifies the user, identity grants permissions, and authentication monitors activity",
					"Authentication grants access, authorization creates identities, and identity encrypts traffic",
					"Identity verifies passwords, authentication defines roles, and authorization detects anomalies",
					"Identity identifies the requester, authentication verifies them, and authorization determines permissions",
				],
				c: 3,
			},
			{
				q: "What is the primary difference between authentication and authorization?",
				a: [
					"Authentication verifies identity, while authorization determines permitted resources and actions",
					"Authentication assigns network addresses, while authorization encrypts application traffic",
					"Authentication evaluates device health, while authorization replaces identity providers",
					"Authentication grants administrative roles, while authorization verifies passwords",
				],
				c: 0,
			},
			{
				q: "Which example represents a workload identity?",
				a: [
					"An employee signing into a company email account",
					"A container or Kubernetes pod identified for access-control decisions",
					"A physical office building assigned an internal network address",
					"A department receiving permission to purchase computer equipment",
				],
				c: 1,
			},
			{
				q: "What is the purpose of an Identity Provider (IdP)?",
				a: [
					"To route packets between cloud subnets without checking user identities",
					"To replace all application authorization policies with network address rules",
					"To manage identities and support authentication services such as SSO",
					"To isolate every container by assigning it a separate physical server",
				],
				c: 2,
			},
			{
				q: "Which combination correctly identifies three common types of multi-factor authentication evidence?",
				a: [
					"Username, email address, and network location",
					"Application name, device address, and user department",
					"Encryption key, server address, and database name",
					"Something you know, something you have, and something you are",
				],
				c: 3,
			},
			{
				q: "What is adaptive access designed to evaluate before granting access?",
				a: [
					"Only whether the user supplied a valid username and password",
					"Context such as device posture, location, user behavior, and risk",
					"Only whether the request originates from an organization's office",
					"The number of applications installed on the organization's servers",
				],
				c: 1,
			},
			{
				q: "What does device posture describe in a Zero Trust architecture?",
				a: [
					"The physical orientation and location of a computer in the office",
					"The number of user accounts associated with a particular device",
					"The security condition of a device, including patching and compliance",
					"The amount of network bandwidth allocated to a device",
				],
				c: 2,
			},
			{
				q: "Why should an unusual login location not automatically prove that an account is compromised?",
				a: [
					"Legitimate users may travel, work remotely, or connect through VPNs",
					"Location information cannot be collected by identity providers",
					"Zero Trust policies must always ignore geographic information",
					"Authentication systems cannot compare current and previous login locations",
				],
				c: 0,
			},
			{
				q: "What may happen when a user's activity is identified as unusually risky?",
				a: [
					"The user automatically receives permanent administrator privileges",
					"The system disables every security policy for the current session",
					"The system grants access because the account has already authenticated",
					"The system can require additional verification through step-up authentication",
				],
				c: 3,
			},
			{
				q: "What is the primary responsibility of a Policy Decision Point (PDP)?",
				a: [
					"Forwarding all network traffic without evaluating security requirements",
					"Evaluating identities, context, and policies to make access decisions",
					"Assigning IP addresses to every workload in a cloud environment",
					"Encrypting all traffic between services using mutual TLS",
				],
				c: 1,
			},
			{
				q: "What is the primary responsibility of a Policy Enforcement Point (PEP)?",
				a: [
					"Creating user identities and registering them with an identity provider",
					"Defining every organization's security policies without evaluating requests",
					"Enforcing access decisions by permitting or blocking communication",
					"Calculating risk scores from user behavior and device posture",
				],
				c: 2,
			},
			{
				q: "Which statement correctly describes the relationship between a PDP and a PEP?",
				a: [
					"The PDP makes the decision, and the PEP enforces that decision",
					"The PEP creates identities, and the PDP assigns their network addresses",
					"The PDP encrypts traffic, and the PEP replaces authentication factors",
					"The PEP evaluates policies, and the PDP only records network activity",
				],
				c: 0,
			},
			{
				q: "What is microsegmentation intended to accomplish?",
				a: [
					"Combine all workloads into one trusted network to simplify administration",
					"Replace workload authentication with unrestricted internal network access",
					"Allow communication between systems whenever they share a subnet",
					"Divide networks into small security zones that restrict unnecessary communication",
				],
				c: 3,
			},
			{
				q: "How does microsegmentation help limit the impact of a security breach?",
				a: [
					"By guaranteeing that compromised workloads cannot execute any code",
					"By preventing attackers from freely moving between isolated systems",
					"By removing the need to authenticate users inside cloud environments",
					"By allowing every internal service to communicate with every database",
				],
				c: 1,
			},
			{
				q: "Which technique enforces security rules directly on individual endpoints or virtual machines?",
				a: [
					"Software-defined perimeters",
					"Identity federation and single sign-on",
					"Host-based firewalls",
					"Service discovery without access policies",
				],
				c: 2,
			},
			{
				q: "What is a defining feature of policy-driven segmentation?",
				a: [
					"Security rules are applied automatically according to organizational intent",
					"Every workload must use the same static IP address permanently",
					"Network isolation is determined exclusively by physical server location",
					"Access rules are disabled whenever a workload changes environments",
				],
				c: 0,
			},
			{
				q: "What is the difference between East-West and North-South network traffic?",
				a: [
					"East-West connects users to the internet, while North-South connects services internally",
					"East-West is encrypted traffic, while North-South is unencrypted traffic",
					"East-West occurs only in physical networks, while North-South occurs in cloud networks",
					"East-West connects internal workloads, while North-South connects external and internal systems",
				],
				c: 3,
			},
			{
				q: "Why does microsegmentation primarily target East-West traffic?",
				a: [
					"East-West traffic is always public and does not require authentication",
					"East-West communication can provide attackers with paths for lateral movement",
					"East-West traffic cannot be monitored using traditional networking tools",
					"East-West traffic only occurs when users access applications through VPNs",
				],
				c: 1,
			},
			{
				q: "What is the main purpose of a Software-Defined Perimeter (SDP)?",
				a: [
					"Expose every application publicly while restricting only database queries",
					"Allow access based on network location instead of authenticated identity",
					"Hide resources until identity is verified and access is approved",
					"Replace all encryption with dynamically assigned network addresses",
				],
				c: 2,
			},
			{
				q: "What are identity boundaries intended to define?",
				a: [
					"Which identities can access specific workloads and perform particular actions",
					"Which physical computers must remain connected to the same switch",
					"Which applications must share the same database and network address",
					"Which users can bypass authentication when accessing internal resources",
				],
				c: 0,
			},
			{
				q: "What is the purpose of identity-aware firewalls?",
				a: [
					"To permit traffic only when all systems share an identical IP address",
					"To replace service identities with broad network-level trust relationships",
					"To allow all internal applications to communicate without authorization checks",
					"To apply access rules based on authenticated users, applications, or services",
				],
				c: 3,
			},
			{
				q: "How does Zero Trust Network Access (ZTNA) differ from traditional broad network access through a VPN?",
				a: [
					"ZTNA grants permanent access to every resource after the first login",
					"ZTNA grants identity-based access to specific applications rather than entire networks",
					"ZTNA removes authentication requirements for applications hosted in the cloud",
					"ZTNA depends exclusively on whether a user has an internal IP address",
				],
				c: 1,
			},
			{
				q: "What does a default-deny allowlist policy mean?",
				a: [
					"All traffic is allowed unless a user reports suspicious activity",
					"Only external traffic is denied, while internal traffic is automatically trusted",
					"Access is denied by default, and required communication must be explicitly permitted",
					"Access is granted to every authenticated identity regardless of its permissions",
				],
				c: 2,
			},
			{
				q: "Which statement correctly compares security groups and network ACLs in cloud environments?",
				a: [
					"Security groups are instance-level stateful firewalls, while network ACLs provide subnet-level stateless filtering",
					"Security groups are subnet-level stateless filters, while network ACLs manage user authentication",
					"Security groups encrypt service calls, while network ACLs issue workload certificates",
					"Security groups control only application identities, while network ACLs manage single sign-on",
				],
				c: 0,
			},
			{
				q: "What role does mutual TLS (mTLS) play in a service mesh?",
				a: [
					"It assigns a public IP address to each microservice before communication",
					"It replaces authorization policies with location-based network filtering",
					"It allows services to communicate without presenting cryptographic credentials",
					"It encrypts and authenticates service-to-service communication",
				],
				c: 3,
			},
			{
				q: "Which approach supports Zero Trust security for Kubernetes containers?",
				a: [
					"Allowing every pod in the cluster to communicate with every other pod",
					"Using pod-level identities, namespace segmentation, and policy-driven communication",
					"Trusting containers whenever they are deployed on the same worker node",
					"Disabling workload authentication after a pod successfully starts",
				],
				c: 1,
			},
			{
				q: "Which sequence best matches the Zero Trust implementation roadmap presented in the lecture?",
				a: [
					"Deploy public applications, disable MFA, combine workloads, and trust internal traffic",
					"Configure network addresses, remove identity providers, and permit unrestricted service access",
					"Establish identity services, enforce MFA, segment workloads, apply identity boundaries, and monitor continuously",
					"Enable network encryption, remove authorization rules, and stop monitoring authenticated users",
				],
				c: 2,
			},

			{
				q: "What is a Virtual Private Cloud (VPC) in a public cloud environment?",
				a: [
					"A shared network where all cloud customers use identical security settings",
					"A logically isolated network with customizable IP address ranges",
					"A physical server dedicated exclusively to hosting database applications",
					"A routing service that automatically connects every cloud network to the internet",
				],
				c: 1,
			},
			{
				q: "Why should overlapping CIDR ranges be avoided when designing VPC networks?",
				a: [
					"They prevent workloads from using private IP addresses for internal communication",
					"They force all subnets to use the same routing table and firewall policies",
					"They prevent security groups from allowing inbound connections to virtual machines",
					"They can cause conflicts that break VPC peering and hybrid connectivity",
				],
				c: 3,
			},
			{
				q: "Which of the following is a valid private IPv4 address range specified by RFC 1918?",
				a: ["10.0.0.0/8", "11.0.0.0/8", "172.0.0.0/12", "193.168.0.0/16"],
				c: 0,
			},
			{
				q: "What is the primary purpose of dividing a VPC into subnets?",
				a: [
					"To eliminate the need for route tables and gateway configurations",
					"To assign every cloud resource a publicly accessible IP address",
					"To create smaller networks for workload placement and logical isolation",
					"To automatically encrypt all network traffic between cloud applications",
				],
				c: 2,
			},
			{
				q: "Which configuration best describes a public subnet?",
				a: [
					"A subnet that has no route to the internet and hosts internal databases",
					"A subnet with a route to an Internet Gateway that can support public-facing resources",
					"A subnet that permits outbound traffic only through a NAT Gateway",
					"A subnet that blocks all communication with resources outside its own address range",
				],
				c: 1,
			},
			{
				q: "Which workload would most commonly be placed in a private subnet?",
				a: [
					"A publicly accessible web server that accepts internet connections directly",
					"A public load balancer receiving requests from external customers",
					"A bastion host designed to provide controlled administrative entry",
					"A database server that should not accept direct inbound internet connections",
				],
				c: 3,
			},
			{
				q: "What distinguishes an isolated subnet from a typical private subnet in the lecture?",
				a: [
					"An isolated subnet has no internet path at all, while a private subnet can use NAT for outbound access",
					"An isolated subnet requires a public IP address, while a private subnet cannot use private addresses",
					"An isolated subnet permits unrestricted inbound internet traffic, while a private subnet blocks all outbound traffic",
					"An isolated subnet must connect through a VPN Gateway, while a private subnet must use an Internet Gateway",
				],
				c: 0,
			},
			{
				q: "According to the lecture, how many IP addresses are represented by a /24 subnet?",
				a: [
					"16 IP addresses",
					"64 IP addresses",
					"256 IP addresses",
					"4,096 IP addresses",
				],
				c: 2,
			},
			{
				q: "What should designers remember about subnet IP allocation in common cloud environments?",
				a: [
					"Every address in a subnet is available for workload assignment",
					"Cloud providers typically reserve five IP addresses per subnet",
					"A /28 subnet always provides 256 usable addresses",
					"Subnet sizes cannot be changed or planned for future scaling",
				],
				c: 1,
			},
			{
				q: "What is the main responsibility of a route table in a VPC?",
				a: [
					"To store user passwords and authenticate cloud administrators",
					"To assign workload identities to applications and databases",
					"To encrypt every packet before it leaves a subnet",
					"To define traffic destinations and the next hops used to forward traffic",
				],
				c: 3,
			},
			{
				q: "What does the route 0.0.0.0/0 generally represent in an IPv4 route table?",
				a: [
					"A default route that matches traffic not covered by more specific routes",
					"A route that permits communication only between identical IP addresses",
					"A route that directs all traffic exclusively to the local VPC network",
					"A route that blocks every connection originating outside the subnet",
				],
				c: 0,
			},
			{
				q: "What is the purpose of the local route associated with a VPC CIDR block?",
				a: [
					"To forward all outbound traffic to a NAT Gateway",
					"To connect the VPC directly to every on-premises network",
					"To allow routing between resources within the VPC address range",
					"To expose every private subnet to the public internet",
				],
				c: 2,
			},
			{
				q: "What is the primary function of an Internet Gateway (IGW)?",
				a: [
					"To allow private subnets outbound internet access without accepting inbound connections",
					"To support internet communication for appropriately configured public-facing resources",
					"To filter subnet traffic using ordered stateless allow and deny rules",
					"To create encrypted private connections between unrelated cloud organizations",
				],
				c: 1,
			},
			{
				q: "Which statement correctly describes a NAT Gateway?",
				a: [
					"It provides unrestricted inbound and outbound internet connectivity to private workloads",
					"It replaces the need for route tables in public and private subnets",
					"It is primarily used to assign public IP addresses to every private database",
					"It allows private-subnet resources to initiate outbound internet connections without allowing internet-initiated inbound connections",
				],
				c: 3,
			},
			{
				q: "A private-subnet application needs to download software updates from the internet. Which configuration best supports this requirement?",
				a: [
					"Configure its default route to use a NAT Gateway",
					"Assign every database a public IP and route directly through the IGW",
					"Remove the default route and rely on the local VPC route",
					"Configure a subnet-level deny rule for all outbound internet traffic",
				],
				c: 0,
			},
			{
				q: "Which statement correctly compares an Internet Gateway with a NAT Gateway?",
				a: [
					"Both gateways only permit outbound traffic initiated by private workloads",
					"A NAT Gateway provides inbound public access, while an IGW blocks inbound connections",
					"An IGW supports inbound and outbound internet communication, while a NAT Gateway supports private-subnet outbound access",
					"An IGW is used only for on-premises routing, while a NAT Gateway connects VPCs through peering",
				],
				c: 2,
			},
			{
				q: "What is a key limitation of VPC peering?",
				a: [
					"It requires all connected VPCs to use exactly the same CIDR range",
					"It does not provide transitive routing between peered VPCs",
					"It sends all inter-VPC traffic through the public internet",
					"It can connect only a single virtual machine in each VPC",
				],
				c: 1,
			},
			{
				q: "What is the primary advantage of a Transit Gateway compared with many individual VPC peering connections?",
				a: [
					"It removes the need for network routes between all connected VPCs",
					"It automatically makes every attached workload publicly accessible",
					"It guarantees that all connected networks have overlapping IP ranges",
					"It provides a central hub for scalable connectivity between many VPCs and on-premises networks",
				],
				c: 3,
			},
			{
				q: "How does Zero Trust apply to cloud networking?",
				a: [
					"It verifies requests, uses identity-based access, isolates workloads, and continuously monitors activity",
					"It trusts all traffic within a VPC and checks only connections from the public internet",
					"It replaces identity checks with a policy that permits all private IP addresses",
					"It requires every cloud resource to use a public IP address for authentication",
				],
				c: 0,
			},
			{
				q: "What is a defining characteristic of a Security Group (SG)?",
				a: [
					"It is a stateless subnet firewall that requires explicit rules in both directions",
					"It evaluates numbered rules in order and supports explicit deny rules",
					"It is a stateful instance-level firewall that automatically allows return traffic",
					"It applies only to traffic between separate VPCs connected through peering",
				],
				c: 2,
			},
			{
				q: "How do Network Access Control Lists (NACLs) differ from Security Groups?",
				a: [
					"NACLs are stateful and applied to individual network interfaces",
					"NACLs are stateless subnet-level filters that support allow and deny rules",
					"NACLs automatically permit return traffic without outbound rules",
					"NACLs cannot explicitly deny traffic from particular sources",
				],
				c: 1,
			},
			{
				q: "How are NACL rules evaluated according to the lecture?",
				a: [
					"All rules are evaluated simultaneously, and the most permissive rule wins",
					"Rules are evaluated only when a Security Group has no configured rules",
					"Rules are applied randomly based on current network traffic volume",
					"Rules are processed by rule number, and the first matching rule wins",
				],
				c: 3,
			},
			{
				q: "Which firewall rule design follows the principle of least privilege?",
				a: [
					"Allow only the required ports and sources, documenting exceptions clearly",
					"Allow every inbound port and monitor the traffic for suspicious activity",
					"Permit all outbound and inbound traffic whenever authentication succeeds",
					"Use the same unrestricted firewall rules for every workload in the VPC",
				],
				c: 0,
			},
			{
				q: "Why should inbound and outbound firewall policies be considered separately?",
				a: [
					"Cloud firewalls always block outbound traffic unless inbound traffic is allowed",
					"Inbound and outbound rules must use identical source and destination addresses",
					"Each traffic direction needs its own policy to control the communication that is permitted",
					"Separate policies eliminate the need to configure subnet routing",
				],
				c: 2,
			},
			{
				q: "What is the purpose of a bastion host in a cloud architecture?",
				a: [
					"To provide a public database endpoint for all application workloads",
					"To provide a controlled administrative entry point into private subnets",
					"To automatically translate private IP addresses into public DNS names",
					"To replace every firewall with a single network-wide access rule",
				],
				c: 1,
			},
			{
				q: "Which option is identified in the lecture as an alternative that can reduce the need for bastion hosts?",
				a: [
					"VPC peering without route tables",
					"An Internet Gateway assigned to each database",
					"A public IP address on every private workload",
					"Managed services such as SSM or Cloud Shell",
				],
				c: 3,
			},
			{
				q: "What is a key benefit of PrivateLink or endpoint services?",
				a: [
					"They provide private access to supported cloud services without requiring public IP exposure",
					"They route all application requests through publicly accessible internet gateways",
					"They require workloads to expose their services through public IP addresses",
					"They automatically permit all connected VPCs to communicate without policy restrictions",
				],
				c: 0,
			},
			{
				q: "Which tool or mechanism can capture IP traffic metadata to help analyze network communication?",
				a: [
					"A NAT Gateway that automatically records all application source code",
					"A Transit Gateway that replaces security monitoring and incident response",
					"VPC Flow Logs",
					"A CIDR block that identifies suspicious user behavior",
				],
				c: 2,
			},
			{
				q: "Which architecture separates web, application, and data workloads into distinct subnet tiers?",
				a: [
					"A single-subnet architecture with unrestricted internal communication",
					"A three-tier architecture",
					"A flat network architecture with no segmentation",
					"A transitive peering architecture without routing controls",
				],
				c: 1,
			},
			{
				q: "Which option best describes a Zero Trust segmented VPC design?",
				a: [
					"All workloads share one trusted network and use IP addresses as their only security control",
					"Every private workload receives direct inbound access from the public internet",
					"All application tiers use overlapping CIDR ranges to simplify connectivity",
					"Workloads are isolated using fine-grained controls based on identity and permitted communication",
				],
				c: 3,
			},

			{
				q: "Which of the following is a common threat in modern cloud environments?",
				a: [
					"Automatic subnet creation without manual IP address assignment",
					"Credential theft involving stolen API keys, tokens, and passwords",
					"Routine operating system updates performed by cloud providers",
					"Load balancing requests across multiple application instances",
				],
				c: 1,
			},
			{
				q: "Why are cloud security threats increasing as organizations adopt more cloud services?",
				a: [
					"Cloud environments eliminate the need for identity management",
					"Cloud providers require every application to use public IP addresses",
					"Cloud systems prevent organizations from automating security controls",
					"Rapid adoption and complex architectures can outpace security reviews",
				],
				c: 3,
			},
			{
				q: "What is the correct sequence of stages in the cloud attack kill chain presented in the lecture?",
				a: [
					"Reconnaissance, initial access, privilege escalation, lateral movement, data exfiltration",
					"Initial access, reconnaissance, data exfiltration, privilege escalation, lateral movement",
					"Reconnaissance, lateral movement, initial access, data exfiltration, privilege escalation",
					"Privilege escalation, initial access, reconnaissance, lateral movement, data exfiltration",
				],
				c: 0,
			},
			{
				q: "What is the purpose of reconnaissance during a cloud attack?",
				a: [
					"To encrypt stolen data before sending it outside the organization",
					"To permanently disable all identity providers in the cloud environment",
					"To discover potential targets, resources, and configuration weaknesses",
					"To restore compromised workloads to their original configurations",
				],
				c: 2,
			},
			{
				q: "Which scenario is an example of credential theft in a cloud environment?",
				a: [
					"A cloud provider replaces failed hardware in a data center",
					"An application downloads an approved software update",
					"A security administrator enables logging for database connections",
					"An attacker obtains an API key accidentally embedded in application code",
				],
				c: 3,
			},
			{
				q: "What is MFA fatigue as an identity-based attack?",
				a: [
					"Repeatedly changing passwords until an account becomes locked",
					"Flooding a user with authentication prompts until one is accepted",
					"Reusing a cloud provider's encryption keys across multiple services",
					"Disabling multi-factor authentication after a successful login",
				],
				c: 1,
			},
			{
				q: "What occurs during a token replay attack?",
				a: [
					"An attacker reuses a stolen session or access token to impersonate an authorized requester",
					"A developer rotates an expired API key before deploying an application",
					"A cloud provider automatically issues a new token after an operating system update",
					"A user authenticates with multiple independent authentication factors",
				],
				c: 0,
			},
			{
				q: "How does OAuth consent phishing typically compromise access?",
				a: [
					"By forcing a database to accept connections from every IP address",
					"By exploiting a physical security weakness at a cloud data center",
					"By tricking users into granting a malicious application access permissions",
					"By preventing applications from communicating with third-party services",
				],
				c: 2,
			},
			{
				q: "Which situation is an example of a cloud supply chain risk?",
				a: [
					"A private subnet uses a route table to reach a NAT Gateway",
					"A database uses encryption to protect sensitive customer records",
					"A user is required to complete MFA before accessing an application",
					"An attacker injects malicious build steps into a CI/CD pipeline",
				],
				c: 3,
			},
			{
				q: "What is the central idea of the cloud shared responsibility model?",
				a: [
					"The provider is responsible for every aspect of security in all service models",
					"Cloud security responsibilities are divided between the provider and the customer",
					"The customer manages physical data centers while the provider manages user accounts",
					"The provider and customer must both configure every security control identically",
				],
				c: 1,
			},
			{
				q: "Under the IaaS responsibility breakdown presented in the lecture, which task belongs to the customer?",
				a: [
					"Maintaining the physical security of the cloud data center",
					"Managing the provider's hypervisor infrastructure",
					"Securing and patching the guest operating system",
					"Maintaining the provider's physical host hardware",
				],
				c: 2,
			},
			{
				q: "Which responsibility is assigned to the provider in the lecture's PaaS model?",
				a: [
					"Writing and securing the customer's application logic",
					"Managing customer identity and access permissions",
					"Defining the customer's data governance requirements",
					"Maintaining the operating system and runtime infrastructure",
				],
				c: 3,
			},
			{
				q: "Which responsibility remains with the customer when using SaaS?",
				a: [
					"Managing user identities, access policies, and data classification",
					"Maintaining the provider's physical servers and network hardware",
					"Patching the provider's underlying operating system",
					"Managing the provider's application stack and platform availability",
				],
				c: 0,
			},
			{
				q: "Which example represents a dangerous cloud storage misconfiguration?",
				a: [
					"Restricting a storage bucket to authorized application identities",
					"Encrypting files before storing them in cloud object storage",
					"Leaving a storage bucket containing sensitive files publicly accessible",
					"Requiring authentication before users download protected objects",
				],
				c: 2,
			},
			{
				q: "What is a potential consequence of exposing a storage bucket to the public internet?",
				a: [
					"Automatic removal of all customer records from the cloud environment",
					"Sensitive data leakage, credential exposure, and compliance violations",
					"Guaranteed prevention of unauthorized access to stored objects",
					"Automatic conversion of private storage objects into encrypted backups",
				],
				c: 1,
			},
			{
				q: "Why are wildcard permissions such as s3:* or ec2:* potentially dangerous?",
				a: [
					"They automatically expire every credential associated with a workload",
					"They restrict a role to a single explicitly approved resource",
					"They prevent applications from accessing cloud storage or compute resources",
					"They can grant far more permissions than an application actually requires",
				],
				c: 3,
			},
			{
				q: "What is a security risk of running an application with an administrative cloud role?",
				a: [
					"A compromised application may gain excessive privileges over cloud resources",
					"The application will be unable to authenticate using service identities",
					"The cloud provider will automatically block every outbound connection",
					"The application will be restricted to reading public documentation",
				],
				c: 0,
			},
			{
				q: "What does the lecture identify as a risk of long-lived cloud credentials?",
				a: [
					"They cannot be used by applications or automation services",
					"They automatically enforce least-privilege permissions on every request",
					"Static keys may remain valid indefinitely if they are not rotated or expired",
					"They require every cloud workload to use multi-factor authentication",
				],
				c: 2,
			},
			{
				q: "Why is an inbound security group rule allowing 0.0.0.0/0 on a sensitive port dangerous?",
				a: [
					"It prevents any external system from discovering the exposed service",
					"It can make the port reachable from anywhere on the IPv4 internet",
					"It forces all connections to pass through a private VPN first",
					"It automatically limits access to devices managed by the organization",
				],
				c: 1,
			},
			{
				q: "Which configuration is an example of an insecure API gateway?",
				a: [
					"Requiring authentication and enforcing request throttling",
					"Applying authorization checks to sensitive application resources",
					"Limiting access to internal APIs to approved workloads",
					"Exposing an API without authentication or rate limiting",
				],
				c: 3,
			},
			{
				q: "Which is a Kubernetes security misconfiguration identified in the lecture?",
				a: [
					"Restricting pod communication through network policies",
					"Using hardened container images from trusted sources",
					"Exposing a Kubernetes dashboard without authentication",
					"Requiring authentication for requests to the Kubernetes API server",
				],
				c: 2,
			},
			{
				q: "What is a major consequence of insufficient cloud logging and monitoring?",
				a: [
					"Attackers may remain undetected, and investigators may lack audit trails",
					"All cloud workloads automatically lose their assigned private IP addresses",
					"Encryption at rest is automatically disabled for every storage service",
					"Network segmentation becomes impossible in every cloud environment",
				],
				c: 0,
			},
			{
				q: "How can one overprivileged service account increase the impact of a cloud breach?",
				a: [
					"It forces every workload to use a separate identity provider",
					"It can allow a single compromised identity to access many resources",
					"It automatically blocks attackers from escalating their privileges",
					"It limits the compromised application to its original network segment",
				],
				c: 1,
			},
			{
				q: "How does microsegmentation help mitigate cloud threats?",
				a: [
					"It removes the need to authenticate service-to-service requests",
					"It grants all workloads access to shared administrative credentials",
					"It ensures every cloud application runs on a separate physical server",
					"It restricts lateral movement by limiting communication between workloads",
				],
				c: 3,
			},
			{
				q: "Which combination matches the defense-in-depth layers presented in the lecture?",
				a: [
					"Identity controls, network segmentation, workload protection, data encryption, and monitoring",
					"Public IP addressing, unrestricted access, shared credentials, and reduced logging",
					"Application scaling, load balancing, automatic backups, and resource tagging only",
					"Physical security, public storage, broad permissions, and manual incident reporting",
				],
				c: 0,
			},
			{
				q: "Which practice is recommended for protecting human access to cloud environments?",
				a: [
					"Allowing administrators to share permanent access keys between applications",
					"Granting full administrative roles to every authenticated employee",
					"Enforcing multi-factor authentication for all human access",
					"Disabling conditional access whenever a user works remotely",
				],
				c: 2,
			},
			{
				q: "What is the purpose of Cloud Security Posture Management (CSPM)?",
				a: [
					"To issue OAuth tokens to third-party applications automatically",
					"To identify cloud misconfigurations and security posture weaknesses",
					"To replace all cloud identity and access management systems",
					"To manage application source code without reviewing deployment templates",
				],
				c: 1,
			},
			{
				q: "What is the primary purpose of Cloud Infrastructure Entitlement Management (CIEM)?",
				a: [
					"To encrypt every network connection between application containers",
					"To scan application dependencies for known software vulnerabilities",
					"To automatically publish internal services to the public internet",
					"To identify and right-size permissions granted to cloud identities",
				],
				c: 3,
			},
			{
				q: "How does Infrastructure as Code (IaC) scanning improve cloud security?",
				a: [
					"It detects insecure infrastructure templates before they are deployed",
					"It replaces all runtime monitoring with manual configuration reviews",
					"It grants administrative permissions to infrastructure deployment accounts",
					"It prevents organizations from automating cloud resource provisioning",
				],
				c: 0,
			},
		],

		quiz3: [
			{
				q: "What is the primary purpose of a Security Operations Center (SOC)?",
				a: [
					"Continuously monitor, detect, analyze, and respond to cybersecurity threats across an organization's technology environment",
					"Manage software development, application deployment, and infrastructure maintenance across an organization's technology environment",
					"Control employee access, manage authentication credentials, and enforce organizational technology policies",
					"Monitor network performance, optimize server resources, and maintain application availability across cloud environments",
				],
				c: 0,
			},
			{
				q: "Which three components form the foundation of a Security Operations Center?",
				a: [
					"People, process, and technology",
					"Hardware, software, and networking",
					"Monitoring, encryption, and authentication",
					"Prevention, detection, and compliance",
				],
				c: 0,
			},
			{
				q: "What is the primary responsibility of an L1 SOC analyst?",
				a: [
					"Monitor alerts, perform initial validation, create tickets, and conduct basic enrichment",
					"Perform complex investigations, develop detection rules, and conduct advanced threat hunting",
					"Coordinate incident eradication, restore affected systems, and perform forensic analysis",
					"Manage SOC operations, define organizational security policies, and oversee analyst performance",
				],
				c: 0,
			},
			{
				q: "Which responsibility is most closely associated with an L2 incident analyst?",
				a: [
					"Conduct deeper investigations, correlate events, and recommend containment actions",
					"Perform initial alert monitoring, basic validation, and ticket creation",
					"Manage complex threat hunting operations and develop advanced detection engineering strategies",
					"Coordinate organizational security budgets and establish incident response policies",
				],
				c: 0,
			},
			{
				q: "What distinguishes an L3 SOC analyst from lower-tier analysts?",
				a: [
					"Handling complex investigations, conducting threat hunting, and developing detection engineering solutions",
					"Monitoring incoming alerts, performing initial validation, and assigning incident tickets",
					"Managing routine investigations, recommending basic containment, and updating incident records",
					"Coordinating shift handovers, maintaining service agreements, and managing analyst schedules",
				],
				c: 0,
			},
			{
				q: "Which activities are primarily handled by an incident response (IR) team?",
				a: [
					"Containment, eradication, recovery, and forensic analysis",
					"Alert monitoring, initial validation, ticket creation, and basic enrichment",
					"Log normalization, correlation rule development, and dashboard configuration",
					"Threat intelligence collection, security policy development, and compliance auditing",
				],
				c: 0,
			},
			{
				q: "What is a major advantage of operating an in-house SOC?",
				a: [
					"Full organizational control, visibility, and deep institutional knowledge",
					"Lower fixed staffing costs and access to a shared analyst pool",
					"Guaranteed 24/7 coverage without requiring internal staffing",
					"Automatic access to external analysts and provider-managed security infrastructure",
				],
				c: 0,
			},
			{
				q: "What is a primary advantage of using a Managed Security Service Provider (MSSP)?",
				a: [
					"Access to 24/7 security coverage through an external provider",
					"Complete ownership of all security operations and analyst resources",
					"Elimination of the need for service-level agreements and operational oversight",
					"Guaranteed retention of all institutional security knowledge within the organization",
				],
				c: 0,
			},
			{
				q: "What characterizes a hybrid SOC operating model?",
				a: [
					"An internal core team works alongside MSSP support to provide flexible security operations",
					"All monitoring and incident response activities are transferred to an external provider",
					"All security operations are performed internally without assistance from external analysts",
					"Multiple independent SOC teams operate without sharing information or responsibilities",
				],
				c: 0,
			},
			{
				q: "What characterizes the Initial stage of SOC maturity?",
				a: [
					"Reactive monitoring, ad-hoc processes, and limited security tooling",
					"Standardized playbooks, performance metrics, and continuous improvement",
					"Data-driven decision-making, SLA tracking, and continuous detection tuning",
					"Proactive threat hunting, extensive automation, and advanced detection engineering",
				],
				c: 0,
			},
			{
				q: "What is a defining characteristic of a Managed SOC maturity level?",
				a: [
					"Defined processes, basic SIEM capabilities, and ticket-based workflows",
					"Reactive monitoring, limited tooling, and inconsistent investigation procedures",
					"Advanced threat hunting, automated response, and proactive detection engineering",
					"Data-driven optimization, continuous SLA measurement, and advanced detection tuning",
				],
				c: 0,
			},
			{
				q: "What distinguishes a Defined SOC maturity level?",
				a: [
					"Standardized playbooks, established metrics, and continuous improvement processes",
					"Basic SIEM deployment, limited procedures, and primarily reactive monitoring",
					"Advanced automated containment, proactive hunting, and autonomous incident response",
					"Data-driven SLA optimization and quantitative measurement of every security activity",
				],
				c: 0,
			},
			{
				q: "What is the main focus of a Quantitatively Managed SOC?",
				a: [
					"Using data-driven decisions, SLA tracking, and tuning to improve security operations",
					"Establishing initial monitoring procedures and introducing basic ticket workflows",
					"Developing standardized investigation procedures and introducing basic performance metrics",
					"Replacing analyst investigations with fully autonomous threat detection and response",
				],
				c: 0,
			},
			{
				q: "Which characteristic represents the Optimizing SOC maturity level?",
				a: [
					"Threat hunting, automation, and proactive detection engineering",
					"Reactive monitoring, ad-hoc procedures, and limited security tooling",
					"Basic SIEM deployment, ticket workflows, and defined investigation processes",
					"Standardized playbooks, initial metrics, and documented incident procedures",
				],
				c: 0,
			},
			{
				q: "Why do ephemeral workloads create challenges for cloud-native SOC operations?",
				a: [
					"Containers and serverless functions can appear and disappear within seconds",
					"Cloud workloads require permanent physical servers that cannot be monitored remotely",
					"Temporary workloads prevent cloud platforms from generating security telemetry",
					"Short-lived workloads automatically encrypt all logs before security tools can collect them",
				],
				c: 0,
			},
			{
				q: "What security challenge results from identity explosion in cloud environments?",
				a: [
					"The large number of human and machine identities creates an expanded attack surface",
					"The reduction of authentication methods prevents analysts from identifying legitimate users",
					"The elimination of machine identities makes automated cloud services difficult to deploy",
					"The centralization of user accounts prevents security platforms from collecting audit logs",
				],
				c: 0,
			},
			{
				q: "Why can log volume and cost become significant cloud SOC challenges?",
				a: [
					"Cloud services generate enormous amounts of telemetry, making storage and ingestion expensive",
					"Cloud services restrict the number of logs that can be generated, requiring additional hardware",
					"Cloud logs must always be stored on physical appliances maintained by internal security teams",
					"Cloud environments automatically delete all historical logs, increasing investigation expenses",
				],
				c: 0,
			},
			{
				q: "What makes multi-cloud visibility difficult for security operations?",
				a: [
					"Different cloud providers use inconsistent log formats and APIs across their platforms",
					"Cloud providers prevent organizations from monitoring network activity and authentication events",
					"Multiple cloud environments generate identical telemetry that cannot be separated during analysis",
					"Security platforms require every cloud provider to use the same physical infrastructure",
				],
				c: 0,
			},
			{
				q: "What can happen when organizations misunderstand the shared responsibility model?",
				a: [
					"Gaps between provider and customer security controls can create monitoring blind spots",
					"Cloud providers automatically assume responsibility for every customer security configuration",
					"Customers become responsible for maintaining the physical infrastructure of cloud data centers",
					"Security responsibilities are eliminated when workloads operate across multiple cloud providers",
				],
				c: 0,
			},
			{
				q: "What is SIEM an abbreviation for?",
				a: [
					"Security Information and Event Management",
					"Security Integration and Endpoint Monitoring",
					"System Information and Encryption Management",
					"Security Intelligence and Enterprise Maintenance",
				],
				c: 0,
			},
			{
				q: "What is the primary function of a SIEM platform?",
				a: [
					"Aggregate, normalize, correlate, and analyze security event data to detect threats",
					"Encrypt organizational data, manage authentication credentials, and control network access",
					"Automate software deployment, maintain cloud infrastructure, and manage application updates",
					"Replace security analysts by independently performing all incident response activities",
				],
				c: 0,
			},
			{
				q: "What is the purpose of log collection in a SIEM architecture?",
				a: [
					"Ingest security information from cloud services, endpoints, networks, and applications",
					"Convert incoming security events into a common format for correlation and analysis",
					"Connect related security events to identify meaningful incidents",
					"Generate prioritized alerts and dashboards for security analysts",
				],
				c: 0,
			},
			{
				q: "What happens during the normalization stage of SIEM processing?",
				a: [
					"Heterogeneous logs are mapped into a common schema for consistent analysis",
					"Related security events are connected to identify meaningful incident patterns",
					"Security alerts are displayed through dashboards and prioritized for investigation",
					"Incoming security events are collected from endpoints and cloud applications",
				],
				c: 0,
			},
			{
				q: "What is the purpose of correlation in SIEM?",
				a: [
					"Link related security events together to identify meaningful incidents",
					"Convert logs from different sources into a standardized data format",
					"Collect telemetry from endpoints, applications, and cloud infrastructure",
					"Display security activity through real-time dashboards and reports",
				],
				c: 0,
			},
			{
				q: "Which components belong to the data sources layer of SIEM architecture?",
				a: [
					"Cloud APIs, endpoints, network devices, identity providers, and SaaS applications",
					"Correlation rules, behavioral models, threat detection, and risk scoring",
					"Agents, API connectors, normalization engines, and enrichment services",
					"Dashboards, alerts, reports, compliance tools, and hunting workbenches",
				],
				c: 0,
			},
			{
				q: "What is the purpose of enrichment in SIEM data processing?",
				a: [
					"Add useful contextual information, such as geographic details and threat intelligence",
					"Convert security events into a standardized schema before they enter analytics",
					"Remove historical security events after they have been reviewed by analysts",
					"Automatically isolate compromised endpoints before an incident is investigated",
				],
				c: 0,
			},
			{
				q: "What does User and Entity Behavior Analytics (UEBA) help SIEM platforms identify?",
				a: [
					"Anomalous behavior involving users and other entities",
					"Incorrect log formatting across different cloud service providers",
					"Unencrypted network traffic moving between organizational endpoints",
					"Excessive storage consumption caused by historical security telemetry",
				],
				c: 0,
			},
			{
				q: "How does threat intelligence improve SIEM capabilities?",
				a: [
					"By enriching security events with indicators of compromise, TTPs, and external intelligence",
					"By automatically replacing all correlation rules with machine learning models",
					"By preventing cloud services from generating suspicious authentication events",
					"By removing the need to collect and normalize security logs from different sources",
				],
				c: 0,
			},
			{
				q: "What is a primary purpose of forensic search capabilities in SIEM?",
				a: [
					"Perform high-speed queries across historical log data during investigations",
					"Automatically contain compromised systems before evidence is collected",
					"Convert current security alerts into standardized compliance reports",
					"Generate new authentication credentials for users involved in security incidents",
				],
				c: 0,
			},
			{
				q: "Which characteristic distinguishes a cloud-native SIEM from a traditional SIEM?",
				a: [
					"It typically uses a SaaS or serverless backend rather than on-premises appliances or VMs",
					"It requires organizations to purchase physical appliances before collecting cloud logs",
					"It relies on manual scaling instead of automatically adjusting to telemetry demand",
					"It requires external connectors for every cloud API and service integration",
				],
				c: 0,
			},
			{
				q: "How does consumption-based pricing benefit cloud-native SIEM deployments?",
				a: [
					"Organizations pay based on their usage rather than relying primarily on high upfront infrastructure costs",
					"Organizations receive unlimited telemetry ingestion without additional operational expenses",
					"Organizations eliminate all costs associated with security log storage and analysis",
					"Organizations pay a fixed hardware installation fee regardless of their monitoring requirements",
				],
				c: 0,
			},
			{
				q: "What is the primary purpose of detecting impossible travel in cloud environments?",
				a: [
					"Identify logins from geographically distant locations within unusually short time periods",
					"Detect repeated authentication failures originating from multiple user accounts",
					"Identify unexpected role changes and unusual administrative API activity",
					"Monitor large outbound transfers involving sensitive cloud storage resources",
				],
				c: 0,
			},
			{
				q: "How can SIEM identify privilege escalation attempts?",
				a: [
					"Correlate role changes, policy updates, and unusual API calls",
					"Monitor repeated failed authentication attempts across unrelated accounts",
					"Identify large outbound transfers and unusual DNS tunneling activity",
					"Compare cloud storage configurations against established compliance baselines",
				],
				c: 0,
			},
			{
				q: "Which activity could indicate data exfiltration in a cloud environment?",
				a: [
					"Large outbound transfers, unusual S3 downloads, or DNS tunneling",
					"Repeated failed authentication attempts across multiple unrelated accounts",
					"Unexpected changes to employee roles and administrative permissions",
					"Frequent updates to cloud security policies and configuration baselines",
				],
				c: 0,
			},
			{
				q: "What does a brute force or password spraying detection rule look for?",
				a: [
					"Repeated failed authentication attempts across multiple accounts",
					"Successful logins from geographically distant locations within short time periods",
					"Large outbound data transfers involving sensitive cloud storage resources",
					"Unusual access to sensitive resources by privileged organizational users",
				],
				c: 0,
			},
			{
				q: "Which capability is particularly associated with Microsoft Sentinel?",
				a: [
					"Azure-native integration with Microsoft 365 and Entra ID, alongside KQL queries",
					"Petabyte-scale search using UDM with tight Google Cloud integration",
					"Open-source deployment with strong endpoint capabilities and flexible infrastructure",
					"OCSF-based data lake storage combined with flexible OpenSearch analytics",
				],
				c: 0,
			},
			{
				q: "Which query language is associated with Splunk Cloud and Splunk Enterprise?",
				a: ["SPL", "KQL", "UDM", "OCSF"],
				c: 0,
			},
			{
				q: "Which cloud SIEM platform is associated with petabyte-scale search and tight Google Cloud integration?",
				a: [
					"Google Chronicle",
					"Microsoft Sentinel",
					"Elastic Security",
					"AWS Security Lake + OpenSearch",
				],
				c: 0,
			},
			{
				q: "What is SOAR an abbreviation for?",
				a: [
					"Security Orchestration, Automation and Response",
					"Security Operations, Analysis and Recovery",
					"System Orchestration, Access and Reporting",
					"Security Optimization, Assessment and Remediation",
				],
				c: 0,
			},
			{
				q: "What is the primary purpose of a SOAR platform?",
				a: [
					"Connect security tools, automate repetitive tasks, and coordinate incident response actions",
					"Collect, normalize, and store security events from organizational technology environments",
					"Replace cloud infrastructure monitoring with centralized endpoint management",
					"Provide network encryption, authentication management, and identity verification",
				],
				c: 0,
			},
			{
				q: "What does orchestration accomplish within a SOAR platform?",
				a: [
					"Connect disparate security tools into unified workflows",
					"Generate security alerts by correlating historical event data",
					"Convert heterogeneous logs into a standardized schema",
					"Identify unusual user behavior through machine learning models",
				],
				c: 0,
			},
			{
				q: "What is the purpose of automation in SOAR?",
				a: [
					"Execute repetitive enrichment, containment, and notification tasks without human intervention",
					"Standardize security logs before they are processed by analytics engines",
					"Create manual investigation procedures for incidents that cannot be detected automatically",
					"Provide centralized storage for historical telemetry and compliance evidence",
				],
				c: 0,
			},
			{
				q: "What is the purpose of a SOAR playbook engine?",
				a: [
					"Execute visual or code-based workflows that encode incident response procedures",
					"Collect and normalize security events from multiple cloud providers",
					"Generate dashboards showing historical alert volume and detection accuracy",
					"Store forensic evidence and historical logs for manual investigation",
				],
				c: 0,
			},
			{
				q: "What is the purpose of integrations in a SOAR platform?",
				a: [
					"Connect SOAR workflows to SIEM, EDR, cloud services, ticketing systems, and chat tools",
					"Standardize incoming log formats before correlation rules are executed",
					"Replace all external security tools with a single centralized analytics engine",
					"Automatically generate compliance policies for every connected cloud service",
				],
				c: 0,
			},
			{
				q: "Which activity is an example of an automated SOAR action?",
				a: [
					"Isolating a host, disabling an account, or blocking a suspicious IP address",
					"Creating a standardized schema for incoming cloud audit logs",
					"Correlating historical authentication events to identify unusual login patterns",
					"Developing threat hypotheses based on emerging attacker techniques",
				],
				c: 0,
			},
			{
				q: "What is the purpose of human-in-the-loop functionality in SOAR?",
				a: [
					"Require approval before executing high-impact automated security actions",
					"Prevent analysts from manually investigating alerts generated by SIEM",
					"Ensure that every enrichment and notification action requires individual approval",
					"Replace automated playbooks with documented manual investigation procedures",
				],
				c: 0,
			},
			{
				q: "What is the primary difference between SIEM and SOAR?",
				a: [
					"SIEM focuses on detecting and alerting, while SOAR focuses on responding and automating",
					"SIEM focuses on automating containment, while SOAR focuses on collecting security logs",
					"SIEM focuses on managing user identities, while SOAR focuses on encrypting cloud traffic",
					"SIEM focuses on compliance reporting, while SOAR focuses exclusively on forensic storage",
				],
				c: 0,
			},
			{
				q: "What distinguishes a playbook from a runbook?",
				a: [
					"A playbook is an executable automation workflow, while a runbook documents procedures for humans",
					"A playbook documents manual procedures, while a runbook automatically executes response actions",
					"A playbook stores historical telemetry, while a runbook correlates events into security incidents",
					"A playbook manages cloud identities, while a runbook manages endpoint detection configurations",
				],
				c: 0,
			},
			{
				q: "What is the primary purpose of the enrichment stage in an integrated security operations model?",
				a: [
					"Automatically add threat intelligence and contextual information to detected security events",
					"Collect and correlate security events to generate initial threat alerts",
					"Execute containment actions to isolate compromised cloud resources",
					"Review completed incidents and update detection rules based on lessons learned",
				],
				c: 0,
			},
			{
				q: "What is the purpose of the Decide stage in an integrated SOC, SIEM, and SOAR workflow?",
				a: [
					"An analyst triages and prioritizes the enriched incident with guidance",
					"A SIEM platform collects, correlates, and generates security alerts",
					"A SOAR platform automatically executes containment and recovery actions",
					"A SOC team updates detection rules and improves response playbooks",
				],
				c: 0,
			},
			{
				q: "What is detection engineering?",
				a: [
					"The systematic process of creating, testing, deploying, and tuning detection logic to improve SOC effectiveness",
					"The process of automatically removing compromised workloads and restoring cloud infrastructure",
					"The practice of collecting historical security logs and storing them for compliance purposes",
					"The process of assigning analysts to monitor alerts and manage incident response tickets",
				],
				c: 0,
			},
			{
				q: "What is the purpose of threat modeling during detection engineering?",
				a: [
					"Identify relevant attacker tactics, techniques, and procedures for the cloud environment",
					"Ensure that every cloud service produces identical log formats for SIEM ingestion",
					"Determine the storage capacity required for historical security event retention",
					"Automatically deploy containment playbooks across all connected cloud environments",
				],
				c: 0,
			},
			{
				q: "Why is data source mapping important when developing cloud detection rules?",
				a: [
					"Ensure that required security logs are collected and normalized",
					"Ensure that all security incidents are automatically contained before investigation",
					"Ensure that detection rules are deployed without requiring validation or testing",
					"Ensure that cloud workloads use identical authentication and authorization policies",
				],
				c: 0,
			},
			{
				q: "What happens during the testing and validation stage of detection engineering?",
				a: [
					"Attacks are simulated and true-positive and false-positive results are measured",
					"Detection rules are permanently deployed without additional performance evaluation",
					"Security logs are deleted after being converted into a common data format",
					"Cloud security responsibilities are transferred from the customer to the provider",
				],
				c: 0,
			},
			{
				q: "What is hypothesis-driven threat hunting?",
				a: [
					"Starting with a specific threat hypothesis and investigating whether supporting activity exists",
					"Searching only for known indicators of compromise provided by external intelligence feeds",
					"Using machine learning scores to automatically classify every security event",
					"Monitoring only incidents that have already been confirmed by automated containment tools",
				],
				c: 0,
			},
			{
				q: "How does intelligence-driven threat hunting work?",
				a: [
					"Use threat intelligence reports and emerging TTPs to search historical data for matching activity",
					"Use predefined dashboards to measure analyst workload and incident response times",
					"Use automated containment actions to remove suspicious workloads from cloud environments",
					"Use identity segmentation to prevent unauthorized access to sensitive cloud resources",
				],
				c: 0,
			},
			{
				q: "What is the purpose of situational awareness during threat hunting?",
				a: [
					"Focus investigations around known compromised accounts, new cloud regions, or recent misconfigurations",
					"Replace historical log analysis with automated incident notifications and ticket creation",
					"Identify only threats that match previously documented malware signatures",
					"Measure the percentage of security actions that are performed without analyst involvement",
				],
				c: 0,
			},
			{
				q: "Which activity belongs to the preparation stage of the cloud incident response lifecycle?",
				a: [
					"Establishing playbooks, tools, access, and communication plans before incidents occur",
					"Removing malicious activity, restoring affected services, and validating clean systems",
					"Using SIEM alerts to perform triage, determine scope, and assess incident impact",
					"Isolating affected resources, revoking credentials, and blocking suspicious traffic",
				],
				c: 0,
			},
			{
				q: "What is the primary goal of the containment stage in incident response?",
				a: [
					"Limit the impact of an incident by isolating resources, revoking credentials, and blocking traffic",
					"Identify security gaps and update procedures based on completed investigations",
					"Prepare incident response tools, access permissions, and communication plans",
					"Remove threats completely, restore affected services, and validate system integrity",
				],
				c: 0,
			},
			{
				q: "What happens during the eradication and recovery stage of incident response?",
				a: [
					"Remove the threat, restore services, and validate that affected systems are clean",
					"Collect initial SIEM alerts, perform triage, and determine the incident's scope",
					"Isolate affected resources, revoke credentials, and prevent additional malicious traffic",
					"Review detection gaps, document lessons learned, and update response procedures",
				],
				c: 0,
			},
			{
				q: "What does Mean Time to Detect (MTTD) measure?",
				a: [
					"How quickly a security threat is identified after it occurs",
					"How much time passes between detection and incident containment",
					"The number of security alerts generated by an analyst each day",
					"The percentage of response activities completed through automation",
				],
				c: 0,
			},
			{
				q: "What does Mean Time to Respond (MTTR) measure in SOC operations?",
				a: [
					"The time between detecting a threat and containing or remediating it",
					"The time required to identify a threat after its initial occurrence",
					"The percentage of security alerts that represent genuine incidents",
					"The number of cloud security techniques covered by existing detections",
				],
				c: 0,
			},
			{
				q: "What can an unusually high daily alert volume indicate?",
				a: [
					"Excessive security noise that may increase analyst workload and contribute to alert fatigue",
					"Improved detection precision resulting from the elimination of false positives",
					"Successful automation of every incident response and containment procedure",
					"Complete detection coverage across all relevant attacker techniques",
				],
				c: 0,
			},
			{
				q: "What does the true positive rate measure in SOC operations?",
				a: [
					"The percentage of alerts that represent real security incidents",
					"The percentage of response actions completed without human intervention",
					"The average time required to detect an attacker within a cloud environment",
					"The percentage of relevant MITRE ATT&CK techniques covered by detections",
				],
				c: 0,
			},
			{
				q: "What does detection coverage measure?",
				a: [
					"The percentage of relevant MITRE ATT&CK techniques that are detected",
					"The percentage of incident response actions performed through automation",
					"The percentage of generated alerts that represent confirmed security incidents",
					"The percentage of cloud workloads that successfully complete compliance checks",
				],
				c: 0,
			},
			{
				q: "What is alert fatigue in cloud security operations?",
				a: [
					"An overwhelming number of low-fidelity alerts causes analysts to become less effective at identifying real threats",
					"An insufficient number of security events prevents analysts from identifying emerging attack techniques",
					"A lack of automation forces security teams to manually investigate every cloud configuration change",
					"An excessive number of integrations prevents security platforms from collecting historical telemetry",
				],
				c: 0,
			},
			{
				q: "What is tool sprawl in a cloud SOC environment?",
				a: [
					"The use of multiple overlapping security platforms that increase complexity and integration costs",
					"The collection of excessive security telemetry that increases long-term storage expenses",
					"The shortage of analysts capable of investigating cloud-specific security incidents",
					"The rapid modification of cloud infrastructure before detection rules can be updated",
				],
				c: 0,
			},
			{
				q: "Why can false positives create problems for a SOC?",
				a: [
					"Poorly tuned detection rules waste analyst time and reduce trust in security alerts",
					"Incorrectly normalized logs prevent cloud platforms from generating authentication records",
					"Excessive automated containment prevents analysts from collecting forensic evidence",
					"Unusual user behavior automatically disables the SIEM platform's correlation capabilities",
				],
				c: 0,
			},
			{
				q: "What is the purpose of adopting Detection-as-Code?",
				a: [
					"Version control detection rules and apply peer review and CI testing to detection logic",
					"Replace detection rules with manually documented incident response procedures",
					"Automatically collect every available cloud log regardless of its security value",
					"Move security analytics from cloud-native services into manually maintained appliances",
				],
				c: 0,
			},
			{
				q: "Which cloud log sources should SOC teams prioritize according to cloud SOC best practices?",
				a: [
					"Identity, control plane, and data-access events",
					"Application performance, storage capacity, and software update events",
					"Employee productivity, workstation activity, and general network usage",
					"Hardware temperature, server uptime, and database maintenance events",
				],
				c: 0,
			},
			{
				q: "How should SOAR be used to improve repetitive security operations?",
				a: [
					"Automate routine enrichment, containment, and notification activities",
					"Replace security monitoring with manual configuration reviews and audits",
					"Store historical telemetry and normalize logs before SIEM ingestion",
					"Prevent analysts from approving high-impact incident response actions",
				],
				c: 0,
			},
			{
				q: "What is the purpose of closing the feedback loop in cloud SOC operations?",
				a: [
					"Use incident response lessons to improve detection engineering and response playbooks",
					"Transfer completed incident records to external providers without additional analysis",
					"Remove outdated security alerts without reviewing the detection rules that generated them",
					"Separate incident response procedures from detection development and testing activities",
				],
				c: 0,
			},
			{
				q: "How should a SOC respond to a compromised IAM key detected through unusual API activity?",
				a: [
					"Use SIEM to detect unusual API calls, SOAR to disable the key and notify its owner, then hunt for related activity",
					"Use SOAR to collect historical logs, SIEM to disable the key, then remove all cloud audit records",
					"Use SIEM to update the IAM policy, SOAR to normalize the API logs, then disable the affected cloud account",
					"Use SIEM to identify the key owner, then wait for manual confirmation before beginning any investigation",
				],
				c: 0,
			},
			{
				q: "How can a SOAR platform respond to a public cloud storage bucket exposure?",
				a: [
					"Ingest the CSPM alert, verify resource sensitivity, create a ticket, and apply an automatic remediation policy",
					"Collect historical storage logs, normalize the bucket configuration, and generate a compliance dashboard",
					"Disable every cloud identity, isolate the storage provider, and delete the organization's audit records",
					"Generate a threat hypothesis, perform manual forensic analysis, and wait for a future configuration review",
				],
				c: 0,
			},
			{
				q: "What security response is appropriate when a cloud container exhibits cryptomining behavior?",
				a: [
					"Correlate anomalous CPU usage and network egress, then use SOAR to isolate the node or terminate the pod",
					"Normalize the container's application logs, generate a compliance report, and increase its resource allocation",
					"Disable all cloud identities, revoke every API credential, and remove the SIEM correlation rules",
					"Collect historical network events, update storage policies, and wait for the next scheduled deployment",
				],
				c: 0,
			},
			{
				q: "How can a SOC respond to suspected OAuth application abuse?",
				a: [
					"Correlate consent grants with unusual mailbox access, enrich the event with app reputation, and revoke access",
					"Monitor CPU usage, identify unusual container activity, and isolate the affected cloud infrastructure",
					"Correlate repeated password failures, disable all user accounts, and remove historical authentication records",
					"Review storage permissions, normalize cloud audit logs, and update network segmentation policies",
				],
				c: 0,
			},
			{
				q: "What does the Zero Trust principle 'Never Trust, Always Verify' require from a modern SOC?",
				a: [
					"Continuously validate identity, device, and contextual information for every access request",
					"Automatically trust authenticated users once they have successfully entered the organizational network",
					"Require all cloud services to use a centralized physical security appliance for access verification",
					"Assume that all users and devices are trustworthy unless a security incident is confirmed",
				],
				c: 0,
			},
			{
				q: "What does the Assume Breach principle emphasize?",
				a: [
					"Operate under the assumption that an adversary may already be inside and focus on limiting the blast radius",
					"Prevent every possible intrusion before allowing security monitoring to begin",
					"Trust internal network traffic while focusing detection efforts exclusively on external connections",
					"Automatically terminate all cloud workloads whenever suspicious authentication activity occurs",
				],
				c: 0,
			},
			{
				q: "How can SIEM and SOAR support least privilege within a modern SOC?",
				a: [
					"SIEM monitors privilege usage while SOAR can automatically revoke excessive permissions",
					"SIEM grants additional permissions while SOAR monitors changes to user authentication methods",
					"SIEM encrypts privileged accounts while SOAR generates new identity provider credentials",
					"SIEM manages network segmentation while SOAR disables cloud audit logging for inactive accounts",
				],
				c: 0,
			},
			{
				q: "What is the purpose of micro-segmentation signals in modern security operations?",
				a: [
					"Provide valuable network and identity segmentation telemetry that can support threat detection",
					"Replace identity monitoring with centralized network encryption and access management",
					"Prevent security platforms from collecting information about communication between cloud workloads",
					"Automatically convert application traffic into compliance evidence for regulatory reporting",
				],
				c: 0,
			},
			{
				q: "How can generative AI improve SOC operations?",
				a: [
					"Assist with alert summarization, investigations, and automated playbook suggestions",
					"Replace all security analysts and independently manage every incident response decision",
					"Eliminate the need for log collection, detection engineering, and security monitoring",
					"Automatically guarantee that all generated alerts represent genuine security incidents",
				],
				c: 0,
			},
			{
				q: "What does XDR convergence aim to accomplish?",
				a: [
					"Unify endpoint, network, identity, and cloud telemetry within extended detection and response",
					"Separate endpoint monitoring from network analysis and cloud identity management",
					"Replace SIEM analytics with independent storage systems for every security technology",
					"Combine cloud infrastructure deployment with automated application performance monitoring",
				],
				c: 0,
			},
			{
				q: "What is a key benefit of security data lakes?",
				a: [
					"Open formats such as OCSF and inexpensive object storage support flexible long-term analytics",
					"Proprietary storage formats and expensive physical appliances provide centralized log processing",
					"Automatic deletion of historical telemetry reduces the need for forensic investigation tools",
					"Manual log conversion eliminates the need for cloud-native security integrations",
				],
				c: 0,
			},
			{
				q: "What does the future trend of autonomous response involve?",
				a: [
					"Increasingly autonomous containment actions supported by strong guardrails and human oversight",
					"Removing human approval from every security action regardless of its potential impact",
					"Replacing automated incident response with documented procedures for manual investigations",
					"Limiting automated containment to low-priority events without integration into SOC workflows",
				],
				c: 0,
			},
			{
				q: "What does a cloud-native-by-default SOC prioritize?",
				a: [
					"Designing security operations around multi-cloud, identity-centric, and serverless environments",
					"Designing security operations around physical appliances, isolated networks, and on-premises infrastructure",
					"Designing security operations around manual log collection and fixed infrastructure deployments",
					"Designing security operations around endpoint-only monitoring and traditional perimeter defenses",
				],
				c: 0,
			},
			{
				q: "How do SOC, SIEM, and SOAR work together in a modern cloud security operations model?",
				a: [
					"SOC provides people and processes, SIEM provides detection and analytics, and SOAR coordinates automated response",
					"SOC provides log storage, SIEM manages incident containment, and SOAR performs organizational compliance auditing",
					"SOC provides cloud infrastructure, SIEM manages user authentication, and SOAR performs network encryption",
					"SOC provides automated detection, SIEM manages analyst scheduling, and SOAR stores historical telemetry",
				],
				c: 0,
			},
		],
		quiz4: [
			{
				q: "What is the main topic of this lecture?",
				a: [
					"Cloud networking and infrastructure",
					"Cloud databases and managed services",
					"Virtual machines and operating systems",
					"Cloud storage and file systems",
				],
				c: 1,
			},
			{
				q: "Which is a key learning objective of this lecture?",
				a: [
					"Understanding cloud database services",
					"Developing custom database engines",
					"Building physical database servers",
					"Programming database operating systems",
				],
				c: 0,
			},
			{
				q: "Which topic is included in today's agenda?",
				a: [
					"Network security protocols",
					"Operating system management",
					"Database design trade-offs",
					"Virtual machine configuration",
				],
				c: 2,
			},
			{
				q: "What is a benefit of managed cloud databases?",
				a: [
					"Eliminating all database costs",
					"Removing the need for applications",
					"Replacing every database administrator",
					"Automating backups and maintenance",
				],
				c: 3,
			},
			{
				q: "Which deployment model came after IaaS databases?",
				a: [
					"Managed RDS",
					"On-premises servers",
					"Local databases",
					"Physical hosting",
				],
				c: 0,
			},
			{
				q: "Which database category supports flexible schemas?",
				a: [
					"Relational databases",
					"NoSQL databases",
					"Traditional SQL databases",
					"Distributed file systems",
				],
				c: 1,
			},
			{
				q: "What does atomicity guarantee in ACID?",
				a: [
					"Transactions always execute quickly",
					"Data is permanently stored",
					"Transactions complete fully or roll back",
					"Multiple users cannot access data",
				],
				c: 2,
			},
			{
				q: "What does vertical scaling involve?",
				a: [
					"Adding more database servers",
					"Distributing data across regions",
					"Creating additional database replicas",
					"Upgrading an existing server",
				],
				c: 3,
			},
			{
				q: "What is a limitation of vertical scaling?",
				a: [
					"Hardware eventually reaches its limits",
					"It requires multiple geographic regions",
					"It cannot increase processing power",
					"It always requires additional servers",
				],
				c: 0,
			},
			{
				q: "Which database type is commonly used for complex joins?",
				a: [
					"Key-value databases",
					"Relational databases",
					"Document databases",
					"Graph databases",
				],
				c: 1,
			},
			{
				q: "Which database type is commonly used for real-time leaderboards?",
				a: [
					"Relational databases",
					"Graph databases",
					"Key-value stores",
					"Traditional file systems",
				],
				c: 2,
			},
			{
				q: "What does NewSQL combine?",
				a: [
					"File storage and object caching",
					"Document storage and graph queries",
					"Traditional servers and local backups",
					"SQL transactions and horizontal scalability",
				],
				c: 3,
			},
			{
				q: "What does partition tolerance mean in the CAP theorem?",
				a: [
					"The system operates despite network partitions",
					"The database prevents all duplicate records",
					"The system always returns the newest data",
					"The database automatically increases storage",
				],
				c: 0,
			},
			{
				q: "Which AWS service provides managed MySQL and PostgreSQL databases?",
				a: [
					"Amazon Neptune",
					"Amazon RDS",
					"Amazon DynamoDB",
					"Amazon Timestream",
				],
				c: 1,
			},
			{
				q: "Which AWS service provides a managed graph database?",
				a: [
					"Amazon RDS",
					"Amazon Aurora",
					"Amazon Neptune",
					"Amazon Keyspaces",
				],
				c: 2,
			},
			{
				q: "Which Azure service supports globally distributed multi-model databases?",
				a: [
					"Azure SQL Database",
					"Azure Cache for Redis",
					"Azure Synapse",
					"Azure Cosmos DB",
				],
				c: 3,
			},
			{
				q: "Which Google Cloud service provides globally distributed relational databases?",
				a: ["Cloud Spanner", "Cloud SQL", "Firestore", "Memorystore"],
				c: 0,
			},
			{
				q: "Which AWS service corresponds to Google's Memorystore for in-memory caching?",
				a: [
					"Amazon Neptune",
					"Amazon ElastiCache",
					"Amazon DocumentDB",
					"Amazon RDS",
				],
				c: 1,
			},
			{
				q: "What is sharding used for?",
				a: [
					"Encrypting database connections",
					"Creating automated database backups",
					"Splitting data across multiple nodes",
					"Reducing the number of database users",
				],
				c: 2,
			},
			{
				q: "Which consistency model guarantees the latest committed write?",
				a: [
					"Eventual consistency",
					"Session consistency",
					"Bounded staleness",
					"Strong consistency",
				],
				c: 3,
			},
			{
				q: "What is the purpose of a Multi-AZ deployment?",
				a: [
					"Providing automatic failover",
					"Reducing database storage costs",
					"Improving query complexity",
					"Replacing database backups",
				],
				c: 0,
			},
			{
				q: "What should influence the choice of a cloud database?",
				a: [
					"Server brand and appearance",
					"Data model and access patterns",
					"Programming language popularity",
					"Number of available cloud regions",
				],
				c: 1,
			},
			{
				q: "Which service is suitable for IoT time-series ingestion?",
				a: [
					"Amazon Neptune",
					"Azure SQL Database",
					"Amazon Timestream",
					"Google Cloud SQL",
				],
				c: 2,
			},
			{
				q: "What is a homogeneous database migration?",
				a: [
					"Moving between different database engines",
					"Converting relational data into documents",
					"Replacing a database with file storage",
					"Moving between the same database engines",
				],
				c: 3,
			},
			{
				q: "Which is a common cloud database cost driver?",
				a: [
					"Data transfer",
					"User interface design",
					"Programming language choice",
					"Database naming conventions",
				],
				c: 0,
			},
			{
				q: "Which security practice should be used for database access?",
				a: [
					"Sharing administrator credentials",
					"Applying least-privilege access",
					"Disabling authentication requirements",
					"Allowing unrestricted public access",
				],
				c: 1,
			},
			{
				q: "What is an important consideration when choosing a cloud database?",
				a: [
					"Using the largest available instance",
					"Avoiding all distributed databases",
					"Balancing consistency and availability",
					"Selecting services based only on popularity",
				],
				c: 2,
			},
			{
				q: "What is an important next step when learning cloud databases?",
				a: [
					"Replacing all existing database systems",
					"Disabling monitoring and performance alerts",
					"Avoiding automated backups",
					"Experimenting with free-tier database services",
				],
				c: 3,
			},
			{
				q: "What does ACID stand for?",
				a: [
					"Atomicity, Consistency, Isolation, Durability",
					"Access, Control, Integration, Distribution",
					"Availability, Consistency, Indexing, Deployment",
					"Atomicity, Connectivity, Isolation, Data",
				],
				c: 0,
			},
			{
				q: "What does SQL stand for?",
				a: [
					"Structured Query Language",
					"Standard Question Logic",
					"System Query Listing",
					"Sequential Query Language",
				],
				c: 0,
			},
			{
				q: "What does NoSQL generally refer to?",
				a: [
					"Network Operating System Query Language",
					"Not Only SQL",
					"Non-Organized Storage Query Logic",
					"New Object Storage Language",
				],
				c: 1,
			},
			{
				q: "What does CAP stand for?",
				a: [
					"Consistency, Access, Processing",
					"Capacity, Availability, Performance",
					"Consistency, Availability, Partition Tolerance",
					"Control, Authentication, Protection",
				],
				c: 2,
			},
			{
				q: "How many properties are included in ACID?",
				a: ["Three", "Five", "Six", "Four"],
				c: 3,
			},
			{
				q: "How many consistency levels does Azure Cosmos DB offer?",
				a: ["Five", "Three", "Four", "Six"],
				c: 0,
			},
			{
				q: "What does IaaS stand for?",
				a: [
					"Internet as a Service",
					"Infrastructure as a Service",
					"Integration as a System",
					"Information and Storage",
				],
				c: 1,
			},
			{
				q: "What does OLTP stand for?",
				a: [
					"Online Link Transfer Protocol",
					"Operational Language Transaction Processing",
					"Online Transaction Processing",
					"Open Layer Transfer Protocol",
				],
				c: 2,
			},
			{
				q: "How much RAM is used in the vertical scaling example after upgrading?",
				a: ["16 GB", "32 GB", "48 GB", "64 GB"],
				c: 3,
			},
			{
				q: "In the scaling example, how many CPU cores does the upgraded server have?",
				a: ["16 cores", "8 cores", "12 cores", "32 cores"],
				c: 0,
			},
			{
				q: "How many database servers share the workload after horizontal scaling in the example?",
				a: ["Two", "Three", "Four", "Five"],
				c: 1,
			},
			{
				q: "What does HA stand for in database architecture?",
				a: [
					"Hardware Allocation",
					"Host Administration",
					"High Availability",
					"Hybrid Access",
				],
				c: 2,
			},
			{
				q: "What does RDS stand for in Amazon RDS?",
				a: [
					"Remote Data Storage",
					"Relational Deployment System",
					"Resource Database Software",
					"Relational Database Service",
				],
				c: 3,
			},
			{
				q: "What does AWS stand for?",
				a: [
					"Amazon Web Services",
					"Advanced Web Systems",
					"Automated Workload Storage",
					"Application Web Software",
				],
				c: 0,
			},
			{
				q: "What does GCP stand for?",
				a: [
					"Global Computing Platform",
					"Google Cloud Platform",
					"General Cloud Processing",
					"Google Computing Protocol",
				],
				c: 1,
			},
			{
				q: "What does IoT stand for?",
				a: [
					"Integration of Technology",
					"Internet of Terminals",
					"Internet of Things",
					"Interface of Technology",
				],
				c: 2,
			},
			{
				q: "What does SLA stand for?",
				a: [
					"System Level Access",
					"Service Link Agreement",
					"Software Licensing Application",
					"Service Level Agreement",
				],
				c: 3,
			},
			{
				q: "What availability range is typical for managed database SLAs?",
				a: ["99.9% to 99.99%", "90% to 95%", "95% to 98%", "99% to 99.5%"],
				c: 0,
			},
			{
				q: "What does IAM stand for?",
				a: [
					"Internal Application Management",
					"Identity and Access Management",
					"Integrated Authentication Method",
					"Internet Access Monitoring",
				],
				c: 1,
			},
			{
				q: "What does IOPS measure in database storage?",
				a: [
					"Internet operations per server",
					"Input output processing speed",
					"Input/output operations per second",
					"Internal operating processes",
				],
				c: 2,
			},
			{
				q: "What does BSON stand for?",
				a: [
					"Binary Structured Object Notation",
					"Basic Standard Object Network",
					"Binary JSON",
					"Backend System Object Notation",
				],
				c: 2,
			},
			{
				q: "What does CPU stand for?",
				a: [
					"Central Processing Unit",
					"Computer Program Utility",
					"Core Processing User",
					"Central Performance Unit",
				],
				c: 0,
			},
			{
				q: "What does RAM stand for?",
				a: [
					"Read Access Memory",
					"Random Access Memory",
					"Rapid Application Management",
					"Remote Allocation Module",
				],
				c: 1,
			},
			{
				q: "What does DR refer to in cloud database architecture?",
				a: [
					"Data Replication",
					"Database Routing",
					"Distributed Resources",
					"Disaster Recovery",
				],
				c: 3,
			},
			{
				q: "What does RBAC stand for?",
				a: [
					"Remote Backup Access Control",
					"Resource-Based Application Configuration",
					"Role-Based Access Control",
					"Regional Backup Administration Center",
				],
				c: 2,
			},
			{
				q: "What does KMS stand for in cloud security?",
				a: [
					"Key Management Service",
					"Kernel Monitoring System",
					"Knowledge Management Software",
					"Key Migration Standard",
				],
				c: 0,
			},
			{
				q: "What does ORM stand for?",
				a: [
					"Online Resource Management",
					"Object-Relational Mapping",
					"Operational Record Management",
					"Object Retrieval Method",
				],
				c: 1,
			},
			{
				q: "What does RDF stand for in graph databases?",
				a: [
					"Relational Data Framework",
					"Remote Database Format",
					"Resource Distribution Function",
					"Resource Description Framework",
				],
				c: 3,
			},
			{
				q: "What does API stand for?",
				a: [
					"Application Programming Interface",
					"Automated Processing Integration",
					"Application Performance Index",
					"Advanced Program Interaction",
				],
				c: 0,
			},
			{
				q: "What does DMS stand for in AWS Database Migration Service?",
				a: [
					"Database Management Software",
					"Database Migration Service",
					"Distributed Memory Storage",
					"Data Monitoring System",
				],
				c: 1,
			},
			{
				q: "What does RCU represent in DynamoDB?",
				a: [
					"Read Configuration Unit",
					"Remote Compute Usage",
					"Read Capacity Unit",
					"Regional Connection Utility",
				],
				c: 2,
			},
			{
				q: "What does WCU represent in DynamoDB?",
				a: [
					"Wide Column Utility",
					"Web Connection Unit",
					"Write Configuration Utility",
					"Write Capacity Unit",
				],
				c: 3,
			},
			{
				q: "What does OLTP primarily involve?",
				a: [
					"Processing everyday database transactions",
					"Analyzing historical data for reports",
					"Managing cloud infrastructure resources",
					"Transferring files between storage systems",
				],
				c: 0,
			},
			{
				q: "What does IOPS measure?",
				a: [
					"Database users per hour",
					"Storage operations performed per second",
					"Network connections per database",
					"Memory capacity per server",
				],
				c: 1,
			},
			{
				q: "In the vertical scaling example, what was the original RAM capacity?",
				a: ["32 GB", "64 GB", "16 GB", "8 GB"],
				c: 2,
			},
			{
				q: "How many CPU cores did the original scaling example have?",
				a: ["2", "8", "16", "4"],
				c: 3,
			},
			{
				q: "How many additional servers were added in the horizontal scaling example?",
				a: ["Two", "Three", "Four", "Five"],
				c: 0,
			},
			{
				q: "How many users did the original database server handle in the scaling example?",
				a: ["5,000", "10,000", "15,000", "20,000"],
				c: 1,
			},
			{
				q: "What was the storage capacity shown for the original SQL server in the scaling diagram?",
				a: ["500 GB", "2 TB", "1 TB", "5 TB"],
				c: 2,
			},
			{
				q: "What was the CPU capacity shown for the original SQL server?",
				a: ["2 CPUs", "4 CPUs", "8 CPUs", "1 CPU"],
				c: 3,
			},
			{
				q: "What is the lower end of the typical managed database SLA range?",
				a: ["99.9%", "99%", "99.95%", "99.99%"],
				c: 0,
			},
			{
				q: "What is the upper end of the typical managed database SLA range?",
				a: ["99.9%", "99.99%", "99.5%", "99.95%"],
				c: 1,
			},
			{
				q: "How long can automatic Multi-AZ failover typically take?",
				a: [
					"Several hours",
					"One full day",
					"Seconds to minutes",
					"Several weeks",
				],
				c: 2,
			},
			{
				q: "How many consistency levels does Azure Cosmos DB provide?",
				a: ["Three", "Four", "Six", "Five"],
				c: 3,
			},
			{
				q: "Which database deployment model still requires OS management?",
				a: [
					"IaaS databases",
					"Managed RDS",
					"Serverless databases",
					"Cloud-native databases",
				],
				c: 0,
			},
			{
				q: "Which database category is designed for social network relationships?",
				a: [
					"Key-value",
					"Graph databases",
					"Relational databases",
					"Wide-column databases",
				],
				c: 1,
			},
			{
				q: "Which database category is particularly suitable for time-series workloads?",
				a: [
					"Graph databases",
					"Relational databases",
					"Wide-column databases",
					"Traditional file systems",
				],
				c: 2,
			},
			{
				q: "What is the main advantage of read replicas?",
				a: [
					"Automatically encrypting stored records",
					"Replacing the primary database entirely",
					"Eliminating all write operations",
					"Handling additional read traffic",
				],
				c: 3,
			},
			{
				q: "What is storage auto-growth designed to do?",
				a: [
					"Expand database storage without downtime",
					"Automatically delete older database records",
					"Move all data to another cloud provider",
					"Reduce the number of database connections",
				],
				c: 0,
			},
			{
				q: "Which consistency model allows replicas to become synchronized over time?",
				a: [
					"Strong consistency",
					"Eventual consistency",
					"Session consistency",
					"Consistent prefix",
				],
				c: 1,
			},
			{
				q: "What does session consistency guarantee?",
				a: [
					"Every user sees identical data worldwide",
					"All replicas update simultaneously",
					"A client can see its own writes",
					"Database transactions never overlap",
				],
				c: 2,
			},
			{
				q: "Which consistency model prevents reads from seeing out-of-order writes?",
				a: [
					"Eventual consistency",
					"Bounded staleness",
					"Strong consistency",
					"Consistent prefix",
				],
				c: 3,
			},
			{
				q: "What does bounded staleness limit?",
				a: [
					"How far behind replicas can be",
					"How many users can access a database",
					"How much storage a database can use",
					"How many tables a database supports",
				],
				c: 0,
			},
			{
				q: "Which database migration changes the database engine?",
				a: [
					"Homogeneous migration",
					"Heterogeneous migration",
					"Vertical migration",
					"Regional migration",
				],
				c: 1,
			},
			{
				q: "Which tool is associated with AWS database migrations?",
				a: [
					"Azure Database Migration Service",
					"Google Database Migration Service",
					"AWS DMS",
					"Amazon CloudWatch",
				],
				c: 2,
			},
			{
				q: "Which migration strategy moves applications in stages?",
				a: [
					"Big-bang migration",
					"Manual migration",
					"Single-server migration",
					"Phased migration",
				],
				c: 3,
			},
			{
				q: "What is a potential cost of cross-region database replication?",
				a: [
					"Data transfer charges",
					"Programming language licenses",
					"Operating system installation",
					"Application interface development",
				],
				c: 0,
			},
			{
				q: "Which database cost is commonly charged per GB-month?",
				a: [
					"Compute capacity",
					"Storage",
					"Database connections",
					"User authentication",
				],
				c: 1,
			},
			{
				q: "When can serverless database pricing be more economical?",
				a: [
					"When workloads never change",
					"When maximum capacity is always required",
					"When workloads have unpredictable spikes",
					"When databases are permanently offline",
				],
				c: 2,
			},
			{
				q: "What is a benefit of continuous replication during migration?",
				a: [
					"Removing the need for database testing",
					"Eliminating all network traffic",
					"Preventing future database updates",
					"Keeping the destination database updated",
				],
				c: 3,
			},
			{
				q: "Which database feature helps recover data to an earlier point in time?",
				a: [
					"Automated backups",
					"Read replicas",
					"Horizontal scaling",
					"Query optimization",
				],
				c: 0,
			},
			{
				q: "Which three metrics are specifically recommended for database monitoring?",
				a: [
					"Screen size, memory color, and file names",
					"CPU, connections, and latency",
					"Usernames, passwords, and table names",
					"Operating system, browser, and display size",
				],
				c: 1,
			},
			{
				q: "Where should cloud encryption keys be managed?",
				a: [
					"Within application source code",
					"In publicly accessible storage",
					"Through a cloud KMS",
					"Inside database table names",
				],
				c: 2,
			},
			{
				q: "What is the purpose of least-privilege access?",
				a: [
					"Giving every user administrator permissions",
					"Removing all database authentication",
					"Allowing unrestricted database access",
					"Granting only necessary permissions",
				],
				c: 3,
			},
			{
				q: "Which database service is designed for mobile and web applications on GCP?",
				a: ["Firestore", "Cloud Spanner", "AlloyDB", "Cloud SQL"],
				c: 0,
			},
			{
				q: "Which AWS service is compatible with Apache Cassandra?",
				a: [
					"Amazon Neptune",
					"Amazon Keyspaces",
					"Amazon Aurora",
					"Amazon DocumentDB",
				],
				c: 1,
			},
			{
				q: "Which database service provides Redis-compatible in-memory storage on AWS?",
				a: [
					"Amazon RDS",
					"Amazon Timestream",
					"Amazon MemoryDB",
					"Amazon Neptune",
				],
				c: 2,
			},
			{
				q: "Which database service is PostgreSQL-compatible and designed for enterprise workloads on GCP?",
				a: ["Firestore", "Bigtable", "Memorystore", "AlloyDB"],
				c: 3,
			},
		],
		finalExam: {
			Week7_Thursday: [
				// Slide 1 - Cloud Databases: Security, Operations & Advanced Patterns
				{
					q: "Why does operating a cloud database require more than simply deploying it?",
					a: [
						"Organizations must secure information, manage access, monitor performance, control costs, and prepare for failures.",
						"Organizations must manually maintain every physical server and replace all cloud infrastructure.",
						"Cloud databases require applications to manage all network infrastructure and provider services.",
						"Cloud databases cannot provide scalability or availability without additional hardware.",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 2 - Learning Objectives
				{
					q: "Which two measurements help organizations define their database disaster-recovery requirements?",
					a: [
						"Recovery Time Objective (RTO) and Recovery Point Objective (RPO)",
						"Input/Output Operations Per Second (IOPS) and database query latency",
						"CPU utilization and available database storage capacity",
						"Identity and Access Management (IAM) and Role-Based Access Control (RBAC)",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 4 - Shared Responsibility for Databases
				{
					q: "An organization uses a managed database service but gives every application administrator unrestricted database access. Who is responsible for correcting this permission problem?",
					a: [
						"The customer, because it configures user permissions and manages access to its data.",
						"The cloud provider, because it maintains the physical servers and database infrastructure.",
						"The cloud provider, because managed services automatically determine application permissions.",
						"The database hardware manufacturer, because it controls the underlying storage equipment.",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Although a cloud provider may maintain automated backup infrastructure, the customer must configure retention requirements and test restoration procedures.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 5 - Encryption at Rest & in Transit
				{
					q: "An application sends a database query over a network. Which security mechanism protects the information while it is being transmitted?",
					a: [
						"Transport Layer Security (TLS), which encrypts communication between connected systems.",
						"Transparent Data Encryption (TDE), which encrypts database files stored on disk.",
						"Storage tiering, which moves information between different storage categories.",
						"Role-Based Access Control (RBAC), which assigns database permissions according to roles.",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 6 - Identity & Access Control
				{
					q: "An online shopping application component only needs to display product information. Which security principle should determine its database permissions?",
					a: [
						"Least Privilege, granting the component only the permissions required to read product records.",
						"Full Administrative Access, allowing the component to modify all database structures and records.",
						"Shared Credentials, allowing every application component to use the same database account.",
						"Public Authentication, allowing the component to connect without verifying its identity.",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["DDL commands modify database structures, while DML commands are used to insert, retrieve, update, and delete records.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 7 - Network Security for Databases
				{
					q: "An online shopping application has a web server, an application server, and a database. Which network arrangement best follows the lecture's recommendations?",
					a: [
						"Allow the application server to access the database through a private network while restricting direct public access.",
						"Allow customers to connect directly to the database through its public IP address.",
						"Place the database on an unrestricted public subnet so every application component can reach it.",
						"Disable network filtering so the database can accept connections from any external system.",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["A Bastion Host or AWS Systems Manager Session Manager can provide controlled administrative access to private database resources.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 8 - Backup Strategies
				{
					q: "An employee accidentally deletes important customer records at 2:00 PM. Which backup capability could allow administrators to recover the database to a moment shortly before the deletion?",
					a: [
						"Point-in-Time Recovery (PITR), which restores the database to a selected time within its retention period.",
						"Storage Tiering, which moves frequently accessed information into higher-performance storage.",
						"Connection Pooling, which reuses database connections to reduce processing overhead.",
						"Read Scaling, which distributes database read requests across multiple instances.",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["A BACPAC file packages a database's schema and data into a single file, while a database dump commonly contains exported SQL statements or data.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 9 - Disaster Recovery Patterns
				{
					q: "An organization needs a disaster-recovery arrangement with very low recovery time and near-zero data loss. Which pattern best matches those requirements?",
					a: [
						"Multi-Region Active, where database operations are supported across multiple active regions.",
						"Backup and Restore, where services are rebuilt using stored backup copies.",
						"Pilot Light, where only the minimum core infrastructure remains running.",
						"Warm Standby, where a scaled but functional secondary environment is maintained.",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 10 - Monitoring & Observability
				{
					q: "A database administrator notices that a read replica is returning older information than the primary database. Which metric should be investigated?",
					a: [
						"Replication lag, which measures the delay between changes on the primary and their appearance on replicas.",
						"Storage throughput, which measures the amount of data transferred over a period of time.",
						"CPU utilization, which measures the processing capacity being consumed by the database.",
						"Connection count, which measures how many users or applications are connected.",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["An alerting strategy should distinguish between different incident severities and route alerts to the appropriate technical staff.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 11 - Performance Tuning Essentials
				{
					q: "A database frequently searches for customers using their email addresses. Which optimization could improve the performance of these searches?",
					a: [
						"Create an index on the email-address column so the database can locate matching records more efficiently.",
						"Remove frequently used indexes so the database has fewer structures to maintain.",
						"Increase the number of application passwords so more users can access the database.",
						"Move all customer records into object storage to avoid using relational database tables.",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Connection pooling reduces the overhead of repeatedly opening and closing database connections by maintaining reusable connections.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 12 - Cost Optimization Levers
				{
					q: "A company operates a database continuously with predictable demand throughout the year. Which pricing approach could reduce its cloud expenditure?",
					a: [
						"Reserved Instances or Savings Plans, which can provide discounts in exchange for a longer commitment.",
						"On-Demand Capacity, which always requires a fixed multi-year payment regardless of usage.",
						"Cross-Region Replication, which automatically eliminates all database transfer charges.",
						"Manual Snapshots, which replace the need to pay for database storage and processing.",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 13 - Serverless Database Patterns
				{
					q: "An application experiences unpredictable bursts of database requests and does not want to provision a fixed request capacity in advance. Which service option is particularly suited to this workload?",
					a: [
						"DynamoDB On-Demand, which charges according to database requests rather than requiring fixed provisioned request capacity.",
						"A permanently oversized relational instance, which maintains the same capacity regardless of demand.",
						"A manual snapshot schedule, which automatically adjusts database processing capacity.",
						"A fixed storage archive, which provides automatic scaling for relational database queries.",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 14 - Multi-Region & Global Databases
				{
					q: "Which database service uses a primary region and secondary regions, where the primary normally handles writes and secondary regions can support reads and disaster recovery?",
					a: [
						"Amazon Aurora Global Database",
						"Amazon DynamoDB Global Tables",
						"Google Cloud Spanner",
						"Azure Cosmos DB Serverless",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Multi-region database architectures can introduce additional costs through replicated storage and cross-region data transfers.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 15 - Advanced Migration Techniques
				{
					q: "An organization is migrating a database to the cloud. It wants changes made to the original database to continue reaching the target database while the migration is underway. Which technique supports this?",
					a: [
						"Continuous Replication using Change Data Capture (CDC) to transfer new and modified records.",
						"Storage Tiering to move older records into lower-cost archival storage.",
						"Connection Pooling to maintain reusable connections between applications and databases.",
						"Role-Based Access Control to assign permissions to users based on their responsibilities.",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["During a blue-green cutover, the new environment is prepared and tested while the existing production environment continues serving users before traffic is redirected.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 16 - Compliance & Data Governance
				{
					q: "An organization must ensure that certain customer information is stored and processed within a particular geographic boundary. Which governance consideration applies?",
					a: [
						"Data residency, which concerns the geographic location where information is stored and processed.",
						"Connection pooling, which concerns the reuse of database connections.",
						"Query optimization, which concerns improving database query execution.",
						"Read scaling, which concerns distributing database read requests.",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Access reviews help organizations identify users or applications that no longer require permissions to production databases.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 17 - Common Failure Modes & Mitigations
				{
					q: "A production database is approaching its maximum storage capacity. Which mitigation best matches the lecture's recommendations?",
					a: [
						"Configure storage auto-growth, monitor free space, and clean up unnecessary data where appropriate.",
						"Increase database connection pooling and remove all storage monitoring alerts.",
						"Disable database backups and move all application requests to read replicas.",
						"Rotate database credentials and increase the number of administrative accounts.",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Credential leakage can be mitigated by avoiding hardcoded credentials, rotating secrets, and using identity-based access where possible.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 18 - Operational Runbooks to Maintain
				{
					q: "An administrator accidentally deletes important records and needs to restore the database to a moment before the deletion. Which operational runbook should be followed?",
					a: [
						"Point-in-Time Restore, which documents how to restore, validate, and redirect application traffic.",
						"Credential Rotation, which documents how to replace database passwords and authentication credentials.",
						"Scaling Up or Down, which documents how to adjust database capacity and verify performance.",
						"Maintenance Windows, which documents how to schedule upgrades and notify affected users.",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["An incident-response runbook should identify who to contact, which metrics to examine, how to investigate the problem, and how to verify recovery.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 19 - Database Security Checklist
				{
					q: "Which combination of controls best matches the database security checklist?",
					a: [
						"Encryption at rest, enforced TLS, private network access, least-privilege permissions, audit logging, and tested backups.",
						"Public database access, shared administrator accounts, unencrypted connections, and manually maintained credentials.",
						"Automatic scaling, storage tiering, read replicas, query caching, and reserved pricing commitments.",
						"Blue-green deployment, schema conversion, continuous replication, and application feature flags.",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 20 - Recommended Observability Stack
				{
					q: "An administrator wants to trace a slow online shopping request as it moves through the web server, application server, payment service, and database. Which observability capability is most appropriate?",
					a: [
						"Distributed tracing, which follows requests across multiple application components.",
						"Storage tiering, which moves information between different storage categories.",
						"Database snapshots, which create copies of database information.",
						"Role-Based Access Control, which assigns permissions according to user roles.",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Central logging and SIEM systems can help correlate database authentication events with unusual activity from other application components.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 21 - Common Anti-Patterns to Avoid
				{
					q: "An organization allows every employee to connect to its production database using the same administrator account. Which anti-pattern does this represent?",
					a: [
						"Using shared administrator accounts instead of assigning appropriate individual permissions.",
						"Using separate database roles for application and administrative responsibilities.",
						"Using private endpoints to restrict database access to approved networks.",
						"Using automated backups with documented restoration procedures.",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Over-relying on vertical scaling can be problematic because increasing the size of a database instance does not necessarily address every performance issue.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 22 - Emerging Trends
				{
					q: "Which emerging database technology is particularly relevant to Retrieval-Augmented Generation (RAG) applications?",
					a: [
						"Vector databases, which can store and retrieve vector representations used by AI applications.",
						"Relational snapshots, which preserve database copies before scheduled maintenance.",
						"Connection proxies, which reuse database connections across application requests.",
						"Storage archives, which retain older database exports for long-term preservation.",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["FinOps for data focuses on managing and optimizing cloud expenditure associated with data and database services.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 23 - Illustrative Architecture Patterns
				{
					q: "An Internet of Things (IoT) application collects timestamped information from connected devices. Which architecture best matches the lecture's example?",
					a: [
						"A time-series database for incoming measurements, object storage for raw data, and an analytics warehouse for reporting.",
						"A relational database for all measurements, a payment gateway for raw data, and a cache for long-term reporting.",
						"A document database for all measurements, a database proxy for archival storage, and a snapshot for analytics.",
						"A global relational database for all measurements, a web server for archival storage, and a queue for reporting.",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The financial-system example uses a relational database, Multi-AZ deployment, cross-region disaster recovery, and strict encryption.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 24 - Summary
				{
					q: "Which statement best summarizes the lecture's approach to secure and reliable cloud database operation?",
					a: [
						"It requires appropriate security controls, tested recovery plans, continuous monitoring, optimization, and operational discipline.",
						"It primarily requires choosing the largest available database instance and allowing the provider to manage everything.",
						"It depends on eliminating backups and relying exclusively on multi-region replication for recovery.",
						"It requires using serverless databases for every workload and avoiding traditional database architectures.",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Serverless and multi-region architectures provide flexibility, but they can also introduce additional costs, consistency concerns, latency, and operational complexity.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 25 - Next Steps & Resources
				{
					q: "Which combination of actions is recommended as a practical starting point for operating a cloud database securely?",
					a: [
						"Enable encryption, restrict public access, configure automated backups, and establish monitoring dashboards.",
						"Disable encryption, allow unrestricted access, remove backups, and avoid collecting database metrics.",
						"Replace all database roles with shared accounts and postpone monitoring until an incident occurs.",
						"Use only manual snapshots, public endpoints, and fixed database capacity for every workload.",
					],
					c: 0,
				},
			],
			Week8_Tuesday: [
				// Slide 1 - DevOps & CI/CD Foundations in the Cloud
				{
					q: "What is the central goal of connecting software development and operations in a cloud environment?",
					a: [
						"To make software delivery more automated, repeatable, scalable, and observable",
						"To allow development teams to work independently from operations teams",
						"To replace application testing with cloud-based deployment services",
						"To reduce the need for version control and infrastructure management",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["DevOps treats building and operating software as connected activities rather than completely separate processes.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 3 - What is DevOps?
				{
					q: "What does shared ownership mean in a DevOps environment?",
					a: [
						"Only operations staff are responsible for application reliability",
						"Development teams are responsible for features, while security teams handle all quality concerns",
						"Everyone involved contributes to reliability and user outcomes",
						"Business teams make technical decisions without involving developers",
					],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["DevOps encourages collaboration between development, operations, security, and business teams.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 4 - Core DevOps Principles
				{
					q: "What does the DevOps principle of 'shift left' involve?",
					a: [
						"Moving security, testing, and quality checks earlier in the development lifecycle",
						"Moving application deployment to the final stage of development",
						"Reducing the number of automated tests before production",
						"Separating security responsibilities from development activities",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Infrastructure as Code involves defining infrastructure through version-controlled files or templates.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 5 - Why DevOps Thrives in the Cloud
				{
					q: "How do elastic cloud resources support DevOps workflows?",
					a: [
						"They require teams to maintain permanent build machines for every project",
						"They allow build agents and test environments to be created when needed",
						"They prevent pipelines from deploying applications across multiple regions",
						"They eliminate the need to monitor infrastructure usage and costs",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The cloud's pay-as-you-go model can align costs with actual pipeline usage and compute time.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 6 - Continuous Integration, Continuous Delivery, and Continuous Deployment
				{
					q: "What is the main difference between continuous delivery and continuous deployment?",
					a: [
						"Continuous delivery requires manual testing, while continuous deployment removes all testing",
						"Continuous delivery keeps software releasable, while continuous deployment automatically releases qualifying changes",
						"Continuous delivery only builds software, while continuous deployment only packages artifacts",
						"Continuous delivery deploys every change to production, while continuous deployment requires approval",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Continuous deployment releases qualifying changes to production without requiring a human approval gate.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 7 - CI/CD Pipeline Stages
				{
					q: "Which sequence correctly represents the five main stages of a CI/CD pipeline?",
					a: [
						"Build, Source, Artifact, Test, Deploy",
						"Source, Test, Build, Deploy, Artifact",
						"Source, Build, Test, Artifact, Deploy",
						"Test, Source, Build, Artifact, Deploy",
					],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The artifact stage stores the packaged output that can be promoted to later environments.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 8 - Source Control & Pipeline Triggers
				{
					q: "Which of the following is an example of an event-driven pipeline trigger?",
					a: [
						"A developer manually editing a local configuration file",
						"A scheduled event or a pull request being created",
						"An application displaying a message to an end user",
						"A cloud server remaining active without receiving changes",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Protected branches can require code reviews, successful status checks, and signed commits before accepting changes.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 9 - Build Stage Deep Dive
				{
					q: "What is the purpose of dependency lock files during the build stage?",
					a: [
						"To prevent developers from adding new application features",
						"To ensure builds use consistent dependency versions across environments",
						"To automatically deploy completed builds to production",
						"To remove external libraries before application compilation",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Ephemeral build agents are temporary cloud-hosted runners that can be created when needed and removed after a job.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 10 - Automated Testing in the Pipeline
				{
					q: "Which type of automated test examines interactions between application components and external systems?",
					a: [
						"Unit testing",
						"Performance testing",
						"Integration testing",
						"End-to-end testing",
					],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Static Application Security Testing (SAST) examines source code for potential security weaknesses without requiring the application to run.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 11 - Artifact Management
				{
					q: "Why should artifacts remain immutable as they move through different environments?",
					a: [
						"To ensure the same versioned package that passed testing is used during deployment",
						"To allow each environment to modify the package independently",
						"To prevent teams from retrieving previously released application versions",
						"To automatically update dependencies whenever an artifact is deployed",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["NuGet, npm, PyPI, and Maven are examples of package registries or package management ecosystems.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 12 - Deployment Strategies
				{
					q: "Which deployment strategy sends a small percentage of traffic to a new application version before increasing its exposure?",
					a: ["Rolling update", "Recreate", "Blue-green", "Canary"],
					c: 3,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["A recreate deployment stops the old application version before starting the new one, which can cause downtime.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 13 - Cloud-Native CI/CD Platforms
				{
					q: "Which group contains only platform-agnostic CI/CD tools listed in the lecture?",
					a: [
						"CodePipeline, CodeBuild, and CodeDeploy",
						"Cloud Build, Cloud Deploy, and Artifact Registry",
						"GitHub Actions, GitLab CI, Jenkins, and CircleCI",
						"Azure DevOps, Azure Pipelines, and Container Apps",
					],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["AWS CodePipeline, CodeBuild, and CodeDeploy are examples of services associated with AWS CI/CD.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 14 - Infrastructure as Code (IaC)
				{
					q: "What does idempotent apply mean when managing infrastructure?",
					a: [
						"Every deployment creates a completely new set of resources",
						"Repeatedly applying the same configuration converges on the same desired state",
						"Infrastructure changes can only be performed manually",
						"Applying infrastructure code permanently prevents future configuration changes",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Drift detection identifies differences between the infrastructure defined in code and the infrastructure that actually exists.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 15 - Containers in the CI/CD Pipeline
				{
					q: "What is a benefit of using multi-stage container builds?",
					a: [
						"They allow different application versions to share one running container",
						"They keep the final image smaller by excluding unnecessary build tools",
						"They eliminate the need to test container images before deployment",
						"They require every environment to use a different container image",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Using the same container image in development, testing, staging, and production helps reduce environment differences.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 16 - Deploying to Kubernetes
				{
					q: "What is the primary role of GitOps controllers such as Argo CD and Flux?",
					a: [
						"To compile application source code into executable binaries",
						"To scan application dependencies for known security vulnerabilities",
						"To reconcile the running cluster state with configuration stored in Git",
						"To replace Kubernetes manifests with manually configured resources",
					],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Kubernetes resource requests and limits help prevent one workload from consuming excessive resources and affecting others.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 17 - Environment Promotion Path
				{
					q: "What is the main purpose of the staging environment in the promotion path?",
					a: [
						"To provide a production-like environment for final release validation",
						"To allow developers to make rapid changes without automated testing",
						"To replace integration testing with manual code reviews",
						"To serve as the permanent location for application source code",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The production environment should use a controlled release process with monitoring and rollback readiness.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 18 - Secrets in CI/CD Pipelines
				{
					q: "Why are short-lived credentials preferred over long-lived static keys in CI/CD pipelines?",
					a: [
						"They allow pipeline roles to avoid using permissions entirely",
						"They reduce the period during which a stolen credential can be misused",
						"They remove the need for secret managers and access auditing",
						"They allow credentials to be stored directly in source repositories",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Least privilege means that each pipeline role should receive only the permissions required for its particular stage.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 19 - Observability & Feedback Loops
				{
					q: "What does lead time for changes measure as a DORA metric?",
					a: [
						"The percentage of deployments that cause incidents",
						"The number of times a pipeline successfully runs each day",
						"The time between a code commit and its production deployment",
						"The average time required to restore a failed cloud server",
					],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Change failure rate measures the percentage of deployments that result in incidents or other failures.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 20 - Common Pipeline Patterns
				{
					q: "What is the purpose of matrix builds in a CI/CD pipeline?",
					a: [
						"To test software across multiple operating systems, languages, or runtime versions",
						"To deploy the same application to several production regions simultaneously",
						"To combine multiple repositories into a single source-control branch",
						"To separate infrastructure configuration from application source code",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Monorepo pipelines can use path-based triggers to run only the relevant builds and tests when specific parts of a repository change.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 21 - Security Foundations for Pipelines
				{
					q: "What is the purpose of signing commits and container images in a secure pipeline?",
					a: [
						"To reduce the size of application packages before deployment",
						"To verify the integrity and origin of source changes and resulting packages",
						"To automatically remove credentials from all pipeline environments",
						"To ensure that every deployment uses a different artifact version",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Audit logging records pipeline actions so that teams can investigate events and review what happened during builds and deployments.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 22 - CI/CD Best Practices
				{
					q: "What does the recommendation to 'fail loudly and early' mean for a CI/CD pipeline?",
					a: [
						"Allowing failed tests to continue so later stages can finish",
						"Stopping the pipeline when a required quality gate fails",
						"Disabling automated checks when a deployment deadline approaches",
						"Waiting until production to identify application quality problems",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Treating the pipeline as a product means assigning ownership to it, testing it, monitoring it, and improving it over time.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 23 - Common Challenges & Pitfalls
				{
					q: "What is secret sprawl in a software delivery environment?",
					a: [
						"The use of temporary credentials instead of permanent access keys",
						"The process of automatically rotating credentials after deployment",
						"Credentials becoming scattered across repositories, files, tools, and systems",
						"The practice of restricting secret access to authorized pipeline stages",
					],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Environment drift occurs when manual changes or inconsistent configurations cause environments such as staging and production to diverge.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 24 - Key Takeaways
				{
					q: "Which statement best summarizes the relationship between DevOps and automation?",
					a: [
						"DevOps is primarily a collection of tools that replaces team collaboration",
						"DevOps combines organizational culture and automation to improve software delivery",
						"DevOps focuses on deployment speed while leaving reliability to operations teams",
						"DevOps eliminates the need for security and observability once a pipeline exists",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Infrastructure as Code and containers help make environments more reproducible and reduce differences between development, testing, and production.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 25 - Summary & Next Steps
				{
					q: "Which assessment of this statement is correct?",
					a: ["The CI/CD pipeline model follows the stages of source, build, test, artifact, and deploy.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},
			],
			Week9_Tuesday: [
				// Slide 1 - Multi-Cloud Architecture Fundamentals
				{
					q: "What does multi-cloud architecture involve?",
					a: [
						"Using multiple private data centres managed by one organization",
						"Using two or more public cloud providers as part of an IT environment",
						"Combining several applications within a single cloud provider",
						"Moving all organizational workloads from public clouds to on-premises systems",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Adopting multiple cloud providers requires coordination of application design, identity, networking, data placement, and costs.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 2 - Learning Objectives
				{
					q: "Which assessment of this statement is correct?",
					a: ["The decision framework includes assessing business drivers, mapping workloads, selecting patterns, defining boundaries, and validating the design.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 3 - What Is Multi-Cloud?
				{
					q: "Which characteristic best distinguishes a multi-cloud environment?",
					a: [
						"It deliberately uses multiple public cloud providers for applications and services",
						"It combines a private data centre with a single public cloud provider",
						"It requires every application component to operate across all providers",
						"It uses only provider-independent infrastructure and management services",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 4 - Multi-Cloud vs. Hybrid Cloud vs. Poly-Cloud
				{
					q: "What is the primary distinction between hybrid cloud and multi-cloud?",
					a: [
						"Hybrid cloud uses several public providers, while multi-cloud requires a private data centre",
						"Hybrid cloud selects specialized services, while multi-cloud combines only on-premises systems",
						"Hybrid cloud combines public cloud with private or on-premises infrastructure",
						"Hybrid cloud requires separate providers for compute, analytics, and databases",
					],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Poly-cloud emphasizes selecting different cloud providers for their specialized services and capabilities.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 5 - Drivers for Multi-Cloud Adoption
				{
					q: "Why might an organization adopt a second cloud provider after a merger or acquisition?",
					a: [
						"To ensure that both organizations use identical management consoles",
						"To avoid migrating or immediately consolidating inherited cloud environments",
						"To eliminate the need for shared security and governance policies",
						"To guarantee that all applications become portable between providers",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Cost optimization through multi-cloud should consider networking, data transfers, training, licensing, and operational effort in addition to compute prices.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 6 - Business Benefits
				{
					q: "What must an organization have for multi-cloud to provide meaningful resilience during a provider outage?",
					a: [
						"Separate billing accounts and independent cloud management consoles",
						"Applications deployed on different providers without shared dependencies",
						"Replicated data, tested recovery procedures, sufficient capacity, and working connectivity",
						"Identical infrastructure configurations without automated failover procedures",
					],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Using multiple cloud providers can improve negotiation power by giving an organization alternatives when discussing prices and contract terms.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 7 - Technical Benefits
				{
					q: "How can technology diversity benefit a multi-cloud environment?",
					a: [
						"It guarantees that all cloud providers will experience identical failures",
						"It reduces reliance on one technology ecosystem and can reduce correlated failure modes",
						"It ensures that every application uses the same provider-specific database",
						"It eliminates the need for staff to understand different cloud platforms",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Containers, Infrastructure as Code, and well-defined APIs can support migration flexibility, but they do not guarantee complete portability.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 8 - Challenges of Multi-Cloud
				{
					q: "What does identity sprawl refer to in a multi-cloud environment?",
					a: [
						"The duplication of application data across multiple geographic regions",
						"The use of several network connections between cloud providers",
						"The separate management of users, roles, service accounts, and credentials across providers",
						"The process of distributing application traffic between multiple cloud environments",
					],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Using multiple providers can increase the security surface because there are more accounts, interfaces, configurations, and network paths to protect.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 9 - Core Architectural Patterns
				{
					q: "Which architectural pattern provides additional cloud capacity when demand exceeds the primary environment's available capacity?",
					a: [
						"Active-passive",
						"Distributed data",
						"Service abstraction",
						"Cloud bursting",
					],
					c: 3,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["An active-passive architecture normally uses one cloud for production traffic and maintains another as a standby recovery environment.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 10 - Active-Active Architecture
				{
					q: "What is a major trade-off associated with synchronous data consistency in an active-active architecture?",
					a: [
						"It can improve consistency but introduce latency because changes may need confirmation across systems",
						"It eliminates the need for network communication between cloud environments",
						"It allows replicas to remain permanently inconsistent without affecting applications",
						"It reduces the need to coordinate application deployments across providers",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["An active-active architecture can use a global load balancer to distribute requests across multiple cloud environments.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 11 - Active-Passive and Disaster Recovery Patterns
				{
					q: "Which disaster recovery approach keeps only essential core services running in the recovery environment until additional resources are needed?",
					a: [
						"Hot standby",
						"Warm standby",
						"Pilot light",
						"Backup and restore",
					],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["A hot standby is generally more expensive than a pilot-light design because more resources are kept provisioned and ready for failover.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 12 - Cloud Bursting Pattern
				{
					q: "Which situation is particularly suitable for cloud bursting?",
					a: [
						"A system that requires all data to remain permanently within one isolated environment",
						"A retailer that needs temporary additional computing capacity during a seasonal sales peak",
						"An application that cannot operate outside its primary cloud under any circumstances",
						"A workload that must maintain identical resource consumption throughout the year",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Cold-start latency can occur when additional resources in a secondary cloud take time to start and become ready during peak demand.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 13 - Data Gravity and Placement
				{
					q: "What does the concept of data gravity suggest when designing a multi-cloud architecture?",
					a: [
						"Large datasets should always be copied to every available cloud provider",
						"Applications should be distributed evenly regardless of where their data is stored",
						"Compute resources may be more efficiently moved closer to large datasets",
						"Data should be placed according to compute pricing rather than network requirements",
					],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Egress costs can become a significant part of total cost of ownership when large amounts of data are transferred between cloud providers.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 14 - Network Architecture Considerations
				{
					q: "What is the purpose of a transit gateway in a multi-cloud network architecture?",
					a: [
						"To provide a centralized routing hub that simplifies connections between networks",
						"To encrypt application data before it is stored in cloud databases",
						"To automatically synchronize user identities between cloud providers",
						"To replace global DNS services with direct application connections",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Zero-trust networking assumes that users, devices, and services should be authenticated and authorized rather than trusted automatically because of their network location.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 15 - Identity Across Clouds
				{
					q: "What is the primary purpose of identity federation in a multi-cloud environment?",
					a: [
						"To create separate permanent credentials for every cloud provider",
						"To allow users to authenticate through a central identity provider and access approved resources",
						"To remove role-based access control from individual cloud environments",
						"To synchronize application databases between different providers",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Workload identity federation can allow applications and automated services to access resources in another cloud without storing permanent credentials in their code.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 16 - Connectivity Options
				{
					q: "What is a characteristic of site-to-site VPN connectivity compared with dedicated interconnect services?",
					a: [
						"It uses private fiber links with guaranteed predictable network performance",
						"It requires colocation facilities and telecommunications partners in every deployment",
						"It creates encrypted tunnels over the public internet, often with variable latency",
						"It provides application-level identity and traffic management independently of networking",
					],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Service meshes and sidecars operate at the application layer and can provide service-to-service security, identity, and traffic management.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 17 - Service Abstraction Layers
				{
					q: "Which service abstraction layer provides a common entry point for clients while hiding some differences between backend cloud services?",
					a: [
						"Infrastructure as Code",
						"API gateways",
						"Container orchestration",
						"Platform engineering",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Kubernetes and containers can improve workload portability, but provider-specific storage, networking, identity, and managed services may still limit portability.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 18 - Common Multi-Cloud Use Cases
				{
					q: "Which example best represents a multi-cloud data analytics use case?",
					a: [
						"Keeping all application processing and data storage within one provider",
						"Moving every operational database into a private data centre",
						"Using a second provider exclusively to manage employee authentication",
						"Storing operational data in one cloud and processing it with specialized analytics services in another",
					],
					c: 3,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Regulatory partitioning can involve separating workloads into cloud environments that meet different regulatory requirements.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 19 - Industry Examples
				{
					q: "Why might a healthcare organization use a sovereign or regional cloud for patient information?",
					a: [
						"To ensure that sensitive information meets applicable jurisdictional privacy and security requirements",
						"To avoid using specialized analytics or artificial intelligence services",
						"To eliminate the need to govern copies, backups, and derived information",
						"To make patient information available without access restrictions across providers",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Media and streaming organizations may use multiple CDNs, cloud platforms, and encoding services to improve content distribution and processing.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 20 - Decision Framework
				{
					q: "During the workload-mapping stage of the multi-cloud decision framework, what should an organization evaluate?",
					a: [
						"Only the purchase price and licensing model of each cloud provider",
						"Business criticality, data sensitivity, latency requirements, dependencies, and recovery needs",
						"The number of cloud accounts required to distribute administrative responsibilities",
						"Which provider has the largest collection of services available to developers",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The validation stage involves piloting the design and measuring factors such as total cost of ownership, performance, security, and recovery capability.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 21 - Anti-Patterns to Avoid
				{
					q: "What is the lowest-common-denominator anti-pattern?",
					a: [
						"Selecting the most specialized service available from each cloud provider",
						"Allowing teams to create cloud accounts without centralized approval",
						"Restricting architecture to features available across every provider, potentially sacrificing useful capabilities",
						"Using separate monitoring systems without coordinating operational processes",
					],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Ignoring egress costs can cause a multi-cloud architecture to become significantly more expensive than expected, even when compute prices appear low.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 22 - Governance Considerations
				{
					q: "What is the role of a Cloud Center of Excellence (CCoE)?",
					a: [
						"To centralize all application development within one cloud provider",
						"To define cloud standards, approved patterns, guidance, and organizational guardrails",
						"To replace provider-specific identity and network management services",
						"To approve individual application code changes without reviewing infrastructure",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Showback makes cloud costs visible to responsible teams without necessarily transferring the financial charge to them.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 23 - Cost Management Basics
				{
					q: "What is the purpose of right-sizing cloud resources?",
					a: [
						"Selecting compute and storage capacity that better matches actual workload requirements",
						"Increasing resource capacity to handle the highest possible demand at all times",
						"Moving all workloads to the provider with the lowest advertised compute price",
						"Replacing cost dashboards with manual reviews of individual cloud invoices",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Spot or preemptible instances are suitable for workloads such as certain batch-processing tasks that can tolerate interruptions.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 24 - Best Practices Overview
				{
					q: "Why should an organization unify identity across its cloud providers?",
					a: [
						"To ensure every user receives identical administrative permissions",
						"To eliminate the need for authentication when accessing internal resources",
						"To provide consistent authentication, authorization, role design, and access controls",
						"To prevent applications from using provider-specific services and APIs",
					],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Centralized observability combines metrics, logs, and traces to help teams understand system health and investigate problems across cloud environments.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 25 - Summary and Next Steps
				{
					q: "Which assessment of this statement is correct?",
					a: ["Identity, networking, observability, governance, and cost management are important shared concerns in multi-cloud environments.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},
			],
			Week9_Thursday: [
				// Slide 1 - Multi-Cloud Architecture Implementation & Operations
				{
					q: "What is the main focus of multi-cloud implementation and operations?",
					a: [
						"Using multiple providers while coordinating portability, security, governance, and operations",
						"Moving all organizational workloads into one standardized cloud environment",
						"Replacing cloud-native services with manually managed infrastructure",
						"Separating application development from infrastructure and security management",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Successful multi-cloud operations require more than simply deploying workloads to multiple cloud providers.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 3 - Designing for Portability
				{
					q: "Why should application state be kept outside the compute layer when designing portable workloads?",
					a: [
						"To ensure application instances can be replaced without losing persistent data",
						"To prevent applications from using databases or external storage services",
						"To make every application instance responsible for its own permanent data",
						"To ensure application state is stored within provider-specific container images",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Externalizing configuration through environment variables, config maps, and secret managers can help applications run across different environments.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 4 - Designing for Portability
				{
					q: "In the portability architecture diagram, what is the purpose of using the same container image across Cloud A, Cloud B, and a private cloud?",
					a: [
						"To ensure each environment uses identical infrastructure and networking services",
						"To allow application logic to be deployed consistently while environment-specific configuration is supplied separately",
						"To eliminate the need for external databases and object storage",
						"To require every provider to use the same proprietary container platform",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["A portable application separates business logic from provider-specific infrastructure and keeps persistent state outside replaceable compute resources.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 5 - Containers & Kubernetes Federation
				{
					q: "What is a major advantage of using a multi-cluster federation approach instead of one Kubernetes cluster spanning multiple clouds?",
					a: [
						"It removes the need for workload placement and service discovery",
						"It guarantees that every cluster shares the same physical network",
						"It provides stronger isolation and independent scaling across clusters",
						"It eliminates coordination requirements between cloud environments",
					],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["A single Kubernetes cluster spanning multiple clouds can introduce networking and latency complexity because nodes communicate across provider boundaries.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 6 - Infrastructure as Code Across Clouds
				{
					q: "Which tool uses a Kubernetes-native control plane to provision and manage infrastructure across different providers?",
					a: ["Crossplane", "CloudFormation", "OpenTelemetry", "Prometheus"],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["A shared IaC module strategy can provide common abstractions while still allowing provider-specific extensions when necessary.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 7 - CI/CD for Multi-Cloud
				{
					q: "What is the purpose of environment promotion in a unified multi-cloud CI/CD pipeline?",
					a: [
						"To rebuild application artifacts separately for every deployment environment",
						"To allow developers to bypass testing when deploying to secondary providers",
						"To maintain a consistent progression from development through testing and production",
						"To prevent the same approved artifact from being used across multiple environments",
					],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["GitOps stores declarative desired state in version control and synchronizes that state with the corresponding cloud environments.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 8 - Data Management Strategies
				{
					q: "What is a major concern when using asynchronous data replication across cloud providers?",
					a: [
						"Replicas must always update simultaneously before any write can complete",
						"Replicas may temporarily contain different data, requiring conflict resolution",
						"Data cannot be transferred between databases that use different regions",
						"Applications must stop processing requests whenever a replication event occurs",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Partitioning data by region or sovereignty can help organizations satisfy data placement requirements and reduce unnecessary cross-cloud operations.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 9 - Consistency Models
				{
					q: "Which consistency model ensures that a user can immediately see their own updates, even if other replicas have not fully converged?",
					a: [
						"Strong consistency",
						"Eventual consistency",
						"Causal consistency",
						"Read-your-writes consistency",
					],
					c: 3,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Strong consistency generally provides immediate agreement between readers but can introduce additional latency and cost in distributed environments.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 10 - Observability Across Clouds
				{
					q: "What does distributed tracing provide in a multi-cloud environment?",
					a: [
						"A way to follow requests as they move through services across different clouds",
						"A method of automatically replicating application databases between providers",
						"A centralized system for provisioning cloud accounts and infrastructure",
						"A way to replace application logs with aggregated billing information",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Consistent labels, trace IDs, and service maps help correlate monitoring information across different cloud environments.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 11 - Security Architecture
				{
					q: "What is the purpose of combining CSPM and CWPP solutions in a multi-cloud security architecture?",
					a: [
						"To manage application releases and distribute container images",
						"To monitor cloud configuration posture and protect running workloads",
						"To synchronize databases and resolve conflicts between replicas",
						"To allocate cloud spending and generate cost forecasts",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["A centralized key management strategy can coordinate encryption governance while still using provider-specific key stores.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 12 - Zero Trust in Multi-Cloud
				{
					q: "What does the principle of 'deny by default' mean in a zero-trust architecture?",
					a: [
						"All services within the same cloud network are automatically trusted",
						"Only external users must authenticate before accessing applications",
						"Communication is blocked unless it has been explicitly authorized",
						"Network access is granted permanently after a user successfully signs in",
					],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Zero trust relies on continuous verification, least-privilege access, and identity-based decisions rather than automatically trusting network location.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 13 - Policy as Code
				{
					q: "What is the purpose of tools such as Checkov, tfsec, and Terrascan?",
					a: [
						"To identify infrastructure configuration and security violations before deployment",
						"To synchronize application databases between different cloud providers",
						"To automatically distribute user requests across multiple cloud regions",
						"To collect distributed traces from running application containers",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Open Policy Agent and Gatekeeper can evaluate policies during Kubernetes admission and runtime operations.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 14 - Landing Zones & Control Planes
				{
					q: "What is a landing zone in a multi-cloud architecture?",
					a: [
						"A temporary environment used exclusively for application performance testing",
						"A pre-configured cloud foundation containing security, identity, networking, and governance controls",
						"A centralized database that stores copies of all cloud provider configurations",
						"A deployment environment that allows teams to bypass organizational policies",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["An account factory can automate the creation of new cloud accounts or projects using approved templates and configurations.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 15 - Service Mesh in Multi-Cloud
				{
					q: "Which feature allows a service mesh to authenticate both communicating services and encrypt their traffic?",
					a: [
						"DNS-based routing",
						"Connection pooling",
						"Mutual TLS (mTLS)",
						"Database replication",
					],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Service meshes can provide traffic shaping, retries, observability, and policy enforcement, but they also introduce operational complexity and resource overhead.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 16 - API Gateways & Traffic Management
				{
					q: "How can an API gateway support a consistent developer experience in a multi-cloud architecture?",
					a: [
						"By requiring clients to connect directly to provider-specific backend services",
						"By providing a common external interface while routing requests to different cloud backends",
						"By storing all application data within the gateway instead of backend services",
						"By preventing different cloud environments from using separate application services",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Weighted routing can gradually direct a percentage of requests toward a new deployment or cloud environment.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 17 - Disaster Recovery & Business Continuity
				{
					q: "What does Recovery Point Objective (RPO) measure?",
					a: [
						"The maximum acceptable amount of data loss measured in time",
						"The maximum time required to restore an application after disruption",
						"The amount of computing capacity reserved in a secondary cloud",
						"The time required to detect a failure and begin a failover process",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 18 - Performance Optimization
				{
					q: "Why is data locality important in a multi-cloud architecture?",
					a: [
						"It ensures every application uses the same database provider",
						"It reduces the need for persistent connections between application services",
						"It keeps compute resources close to the data they frequently access",
						"It allows all data transfers to avoid encryption and network monitoring",
					],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Connection pooling reduces repeated connection setup overhead by reusing established connections.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 19 - Vendor Lock-in Mitigation
				{
					q: "Which practice helps reduce vendor lock-in by making application interfaces and operational practices more consistent?",
					a: [
						"Increasing reliance on proprietary provider-specific SDKs",
						"Using open standards such as Kubernetes, OpenTelemetry, SQL, and S3-compatible APIs",
						"Avoiding abstraction layers and standardized application interfaces",
						"Keeping all migration procedures undocumented until a provider change is required",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 20 - FinOps for Multi-Cloud
				{
					q: "Which activity belongs to the 'Inform' stage of the FinOps model?",
					a: [
						"Rightsizing compute resources and eliminating unused infrastructure",
						"Assigning budget ownership and allocating costs to departments",
						"Creating unified cost visibility, shared tagging, and anomaly alerts",
						"Migrating workloads to different providers to reduce network latency",
					],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Chargeback allocates cloud costs to responsible teams or business units, while showback reports their spending without necessarily transferring the charge.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 21 - Compliance & Regulatory
				{
					q: "What does data residency refer to when managing multi-cloud workloads?",
					a: [
						"The geographic location where data is stored or processed",
						"The amount of time data remains available in a database",
						"The number of cloud providers that maintain a copy of the data",
						"The process of encrypting data before transferring it between providers",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 22 - Organizational Models
				{
					q: "What is a major advantage of a federated organizational model for multi-cloud management?",
					a: [
						"It allows every team to select tools and policies without shared standards",
						"It centralizes every deployment decision within a single approval team",
						"It combines shared platform capabilities and guardrails with application-team autonomy",
						"It removes the need for centralized identity, security, and observability services",
					],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["A decentralized model can provide teams with flexibility and speed, but may create inconsistent controls, duplicated effort, and difficult cost management.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 23 - Tooling Landscape
				{
					q: "Which group contains tools primarily associated with multi-cloud observability?",
					a: [
						"Terraform, Pulumi, Crossplane, and CloudFormation",
						"Kubernetes, Anthos, Azure Arc, and Rancher",
						"Wiz, Prisma Cloud, Lacework, and Orca",
						"OpenTelemetry, Datadog, Dynatrace, New Relic, and Grafana",
					],
					c: 3,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The tooling landscape presents examples of products within different categories rather than prescribing one mandatory tool for every organization.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 24 - Multi-Cloud Maturity Model
				{
					q: "Which maturity level involves policy-as-code, automated disaster recovery, an embedded FinOps culture, and portable platforms?",
					a: ["Aware", "Managed", "Optimized", "Ad-hoc"],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["At the Adaptive maturity level, workload placement decisions are continuously informed by cost, risk, performance, and business requirements.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 25 - Implementation Roadmap & Summary
				{
					q: "Which sequence correctly represents the five stages of the multi-cloud implementation roadmap?",
					a: [
						"Foundation, Assess, Migrate, Platform, Optimize",
						"Assess & Strategize, Foundation, Platform, Migrate & Modernize, Optimize & Govern",
						"Assess, Platform, Foundation, Optimize, Migrate",
						"Migrate, Foundation, Assess, Govern, Platform",
					],
					c: 1,
				},
			],
			Week10_Tuesday: [
				// Slide 1 - Cloud Data Engineering Foundations
				{
					q: "What is the primary purpose of cloud data engineering?",
					a: [
						"Designing user interfaces for cloud applications",
						"Building reliable systems to move, transform, and deliver data",
						"Managing virtual machines and network hardware",
						"Developing statistical models for business predictions",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 3 - What Is Cloud Data Engineering?
				{
					q: "Which sequence represents the four fundamental stages of a cloud data pipeline?",
					a: [
						"Store, ingest, serve, transform",
						"Ingest, store, transform, serve",
						"Transform, serve, ingest, store",
						"Serve, transform, store, ingest",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Data latency measures the time between data being generated and becoming available to the systems that need it.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 4 - Data Engineering vs. Related Disciplines
				{
					q: "Which responsibility is most closely associated with a data engineer?",
					a: [
						"Developing predictive models and statistical experiments",
						"Creating business reports and visualizations",
						"Maintaining reliable data pipelines and infrastructure",
						"Defining business metrics and semantic models",
					],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Analytics engineers commonly work with semantic models, dbt transformations, and consistent business metrics.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 5 - The Modern Data Stack
				{
					q: "Which modern data stack layer coordinates task execution and manages dependencies between pipeline activities?",
					a: ["Ingestion", "Storage", "Orchestration", "Serving and BI"],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Apache Airflow, Dagster, and Prefect are examples of tools used for pipeline orchestration.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 6 - Data Lake, Data Warehouse, and Lakehouse
				{
					q: "What distinguishes a data lake from a traditional data warehouse?",
					a: [
						"A lake primarily stores raw data using schema-on-read",
						"A lake only supports structured SQL tables",
						"A lake enforces all schemas before storing data",
						"A lake is designed exclusively for business intelligence",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["A lakehouse combines characteristics of data lakes and warehouses, including ACID capabilities on object storage.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 7 - Batch vs. Streaming Processing
				{
					q: "What is a key characteristic of Kappa architecture?",
					a: [
						"It maintains separate batch and speed processing layers",
						"It processes only scheduled historical datasets",
						"It uses a stream-first pipeline for processing and reprocessing data",
						"It eliminates the need for event ingestion",
					],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Micro-batch processing groups incoming events into small time windows and processes them frequently.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 8 - ETL vs. ELT
				{
					q: "What is the primary difference between ETL and ELT?",
					a: [
						"ETL uses streaming, while ELT uses batch processing",
						"ETL transforms before loading, while ELT transforms after loading",
						"ETL stores raw data, while ELT cannot retain source data",
						"ETL requires cloud warehouses, while ELT requires local servers",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["ELT can use the computing capabilities of a cloud data warehouse to perform transformations after loading raw data.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 9 - Cloud Object Storage for Data
				{
					q: "Why can partitioning a dataset by date improve query performance?",
					a: [
						"It converts all records into a relational schema",
						"It eliminates the need for data transformations",
						"It allows queries to scan only relevant subsets of data",
						"It automatically removes duplicate records",
					],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Parquet and ORC are column-oriented formats that can improve efficiency for analytical queries reading selected columns.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 10 - Data Ingestion Patterns
				{
					q: "What is the main advantage of incremental ingestion compared with repeatedly performing a full load?",
					a: [
						"It transfers only new or changed data",
						"It eliminates the need to identify data sources",
						"It automatically transforms all incoming records",
						"It requires every source to publish real-time events",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Change Data Capture can identify inserted, updated, and deleted records in a source database.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 11 - Transformation Layer
				{
					q: "What is the purpose of a quality gate in a data transformation pipeline?",
					a: [
						"To determine which cloud provider hosts the pipeline",
						"To prevent data failing defined requirements from being published",
						"To automatically increase available storage capacity",
						"To replace orchestration with manual execution",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Apache Spark supports large-scale transformations by distributing processing across multiple machines.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 12 - Pipeline Orchestration
				{
					q: "What does a directed acyclic graph (DAG) represent in Apache Airflow?",
					a: [
						"The physical layout of a cloud storage system",
						"The relationships and dependencies between pipeline tasks",
						"The structure of a relational database schema",
						"The network connections between cloud providers",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Backfills allow historical periods or missing data to be processed after a pipeline interruption or change.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 13 - Data Modeling Fundamentals
				{
					q: "Which data modelling approach uses a central fact table surrounded by dimension tables?",
					a: [
						"Snowflake schema",
						"Data Vault",
						"Star schema",
						"Medallion architecture",
					],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["In medallion architecture, Bronze represents raw data, Silver represents cleaned data, and Gold represents business-ready data.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 14 - Data Quality Dimensions
				{
					q: "A transaction is accidentally recorded twice, causing totals to be overstated. Which data quality dimension is violated?",
					a: ["Accuracy", "Timeliness", "Completeness", "Uniqueness"],
					c: 3,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["A dataset can be complete but still inaccurate if all required fields are present but contain incorrect values.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 15 - Schema Management and Evolution
				{
					q: "What is the purpose of a schema registry?",
					a: [
						"To store complete copies of all database records",
						"To centrally manage schema definitions and data contracts",
						"To schedule transformations across multiple pipelines",
						"To encrypt data before it enters cloud storage",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Schema-on-read interprets the structure of data when it is queried rather than enforcing it when the data is loaded.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 16 - Major Cloud Data Platforms
				{
					q: "Which AWS service is primarily associated with analytical data warehousing?",
					a: ["Amazon Redshift", "Amazon Kinesis", "Amazon S3", "AWS Glue"],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Google Cloud Pub/Sub is identified as an event ingestion service in the platform comparison.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 17 - Metadata, Catalog, and Discovery
				{
					q: "What is the primary purpose of data lineage?",
					a: [
						"To determine how much storage a dataset requires",
						"To track data from its sources through transformations to consumers",
						"To define permissions for individual database users",
						"To automatically remove outdated records from storage",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["A business glossary establishes shared definitions for business terms and metrics across an organization.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 18 - Security Foundations for Data Platforms
				{
					q: "What does the principle of least privilege require?",
					a: [
						"Giving all users identical access permissions",
						"Allowing services to access every available dataset",
						"Providing only the permissions necessary for assigned responsibilities",
						"Removing authentication requirements for internal systems",
					],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Encryption at rest protects stored information, while TLS helps protect information transmitted between systems.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 19 - Cost Drivers in Cloud Data Platforms
				{
					q: "Which practice can help reduce storage costs for data that is rarely accessed?",
					a: [
						"Moving older information to colder storage tiers",
						"Keeping all information in frequently accessed storage",
						"Increasing the number of active compute clusters",
						"Replicating every dataset across additional regions",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Cross-region replication and data leaving a cloud environment can introduce additional data transfer costs.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 20 - Observability for Data Pipelines
				{
					q: "What does data freshness monitoring measure?",
					a: [
						"The number of columns in a dataset",
						"The time since a critical table was last successfully updated",
						"The total storage capacity available to a pipeline",
						"The number of users accessing a data catalog",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Schema drift alerts help detect unexpected changes to dataset columns or data types that could affect downstream systems.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 21 - Common Anti-Patterns
				{
					q: "What is pipeline sprawl?",
					a: [
						"Using a single pipeline for several related transformations",
						"Accumulating many uncoordinated jobs without shared standards",
						"Organizing datasets into clearly defined ownership groups",
						"Replacing manual jobs with automated orchestration",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Over-engineering occurs when teams introduce unnecessary architectural complexity for workloads that could use simpler solutions.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 22 - Foundational Best Practices
				{
					q: "What does idempotency mean when designing data pipelines?",
					a: [
						"A pipeline can only be executed once successfully",
						"A pipeline produces different results on every execution",
						"Re-running a job does not create incorrect or duplicated results",
						"A pipeline automatically removes all historical data",
					],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Treating data as a product includes providing clear ownership, SLAs, documentation, and versioning.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 23 - Technology Snapshot
				{
					q: "Which combination correctly matches technologies with their primary data platform responsibilities?",
					a: [
						"Airflow for storage, Spark for ingestion, and S3 for orchestration",
						"Kafka for ingestion, dbt for transformation, and Airflow for orchestration",
						"Snowflake for ingestion, Parquet for orchestration, and Spark for cataloguing",
						"Fivetran for serving, BigQuery for ingestion, and Dagster for storage",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["BigQuery, Snowflake, Redshift, and Synapse are identified as warehouse technologies in the technology snapshot.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 24 - Key Takeaways
				{
					q: "What is the main relationship between batch and streaming processing?",
					a: [
						"Streaming completely replaces batch in modern platforms",
						"Batch is only useful for processing unstructured data",
						"They are complementary approaches suited to different requirements",
						"Both require identical processing schedules and latency",
					],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 25 - Summary and Next Steps
				{
					q: "Which combination represents the operational foundations emphasized at the end of the lecture?",
					a: [
						"Quality, schema management, metadata, security, cost, and observability",
						"Interface design, application testing, networking, and processor scheduling",
						"Hardware maintenance, compiler optimization, memory allocation, and caching",
						"User authentication, software licensing, virtualization, and interface design",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["A successful cloud data platform must deliver trusted data reliably and economically to the people and systems that depend on it.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},
			],
			Week11_Thursday: [
				// Slide 1 - Cloud AI/ML Services
				{
					q: "What is a primary benefit of using cloud-based AI/ML services?",
					a: [
						"Organizations can access AI capabilities without maintaining expensive hardware",
						"Organizations no longer need to prepare or manage training data",
						"Organizations can eliminate the need for machine learning expertise",
						"Organizations can avoid monitoring deployed models",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Cloud AI/ML services allow organizations to use advanced machine learning capabilities without purchasing and maintaining their own dedicated GPU infrastructure.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 4 - What is Cloud AI/ML?
				{
					q: "Which resource can cloud AI/ML platforms provide on demand for machine learning workloads?",
					a: [
						"GPUs and TPUs with scalable computing resources",
						"Physical servers that organizations must permanently own",
						"Dedicated storage devices that cannot be resized",
						"Local processors that cannot access cloud resources",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Cloud AI/ML platforms can support the full machine learning process, from data preparation through deployment and monitoring.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 5 - Why Cloud for AI/ML?
				{
					q: "How does elastic computing benefit organizations running AI workloads?",
					a: [
						"It allows computing resources to scale according to demand",
						"It permanently reserves the same computing capacity",
						"It prevents organizations from using specialized hardware",
						"It requires organizations to purchase additional servers",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Cloud AI platforms can accelerate experimentation through managed notebooks, AutoML services, and pre-built models.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 6 - The Cloud AI/ML Lifecycle
				{
					q: "Which stage of the AI/ML lifecycle evaluates model accuracy, fairness, and explainability?",
					a: ["Data", "Train", "Evaluate", "Deploy"],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The monitoring stage can track model drift, performance, security issues, and operational costs after deployment.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 7 - Major Cloud AI Platforms
				{
					q: "Which Google Cloud service provides a unified machine learning platform?",
					a: [
						"Amazon SageMaker",
						"Azure Machine Learning",
						"Google Vertex AI",
						"Amazon Bedrock",
					],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["AWS Bedrock provides access to foundation models for generative AI applications.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 8 - Generative AI in the Cloud
				{
					q: "What is the primary purpose of Retrieval-Augmented Generation (RAG)?",
					a: [
						"Combining language models with retrieval systems to provide relevant information",
						"Replacing language models with traditional relational databases",
						"Training foundation models entirely without external data",
						"Preventing language models from accessing organizational information",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["LoRA is a parameter-efficient fine-tuning technique that can help customize foundation models.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 9 - MLOps Capabilities in Cloud
				{
					q: "What is the purpose of a model registry in an MLOps environment?",
					a: [
						"To centrally store and manage approved model versions",
						"To collect raw data from external applications",
						"To automatically generate training datasets",
						"To provide network access to deployed endpoints",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Experiment tracking records parameters, metrics, and artifacts so teams can compare and reproduce training experiments.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 10 - Data Preparation & Feature Stores
				{
					q: "What is the main purpose of feature engineering?",
					a: [
						"Transforming raw data into meaningful variables for machine learning",
						"Encrypting deployed models before making them available",
						"Replacing training datasets with pre-built foundation models",
						"Reducing the number of users accessing a cloud platform",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Feature stores help maintain consistency between features used during model training and those used in production.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 11 - Responsible AI & Governance
				{
					q: "Which responsible AI principle focuses on documenting model behavior through model cards and explanations?",
					a: ["Fairness", "Transparency", "Accountability", "Privacy"],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Differential privacy and federated learning are approaches that can support privacy protection in AI systems.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 12 - Security Considerations for AI Workloads
				{
					q: "Which security measure helps prevent unauthorized access to training datasets and AI resources?",
					a: [
						"Applying least-privilege identity and access permissions",
						"Allowing all users to share administrator credentials",
						"Exposing machine learning endpoints to public networks",
						"Disabling access controls during model training",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Model inversion and data poisoning are examples of threats that organizations should consider when securing AI workloads.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 13 - Cost Management & Optimization
				{
					q: "Which technique can reduce inference costs when low-latency responses are not required?",
					a: [
						"Using batch processing",
						"Increasing model precision",
						"Keeping every endpoint permanently active",
						"Running every prediction on dedicated hardware",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Spending alerts, resource tagging, chargeback processes, and idle resource detection are cost governance practices.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 14 - Cloud AI Architecture Patterns
				{
					q: "Which architecture pattern combines cloud-based model training with local inference on edge devices?",
					a: [
						"Batch training pipeline",
						"Online inference",
						"Hybrid edge architecture",
						"Human-in-the-loop architecture",
					],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["A RAG application combines embeddings, a vector database, and a language model to generate context-aware responses.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 15 - Real-World Use Cases
				{
					q: "Which AI application is commonly associated with the manufacturing industry?",
					a: [
						"Personalized product recommendations",
						"Predictive maintenance and quality inspection",
						"Medical image analysis and drug discovery",
						"Automatic captioning and content moderation",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Financial institutions can use machine learning for fraud detection, credit risk assessment, and document processing.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 16 - Common Challenges
				{
					q: "What does model drift refer to in a machine learning system?",
					a: [
						"A gradual decrease in model performance as real-world conditions change",
						"An increase in available computing resources during training",
						"A process that automatically improves model accuracy",
						"A reduction in the amount of data stored in a feature store",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Cloud AI projects can face challenges involving insufficient labeled data, skills shortages, unpredictable costs, and evolving regulations.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 17 - Cloud AI Best Practices
				{
					q: "Why should organizations treat machine learning models as software assets?",
					a: [
						"To manage them through version control, testing, and CI/CD processes",
						"To avoid tracking model changes after deployment",
						"To prevent models from being evaluated before release",
						"To eliminate the need for monitoring and documentation",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Cloud AI best practices recommend applying least privilege, monitoring model drift, and integrating responsible AI throughout the model lifecycle.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 18 - Summary & Next Steps
				{
					q: "Which combination correctly represents major cloud AI platform offerings?",
					a: [
						"AWS SageMaker and Bedrock, Azure ML and OpenAI, Google Vertex AI and Gemini",
						"AWS Vertex AI and Gemini, Azure SageMaker and Bedrock, Google ML and OpenAI",
						"AWS OpenAI and Vertex AI, Azure Bedrock and Gemini, Google SageMaker and ML",
						"AWS Gemini and Azure Bedrock, Azure Vertex AI, Google OpenAI and SageMaker",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Building scalable cloud AI solutions requires attention to security, governance, responsible AI, and cost management.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},
			],
			Week12_Tuesday: [
				// Slide 1 - Cloud Governance & FinOps
				{
					q: "What is the main purpose of combining cloud governance and FinOps?",
					a: [
						"To balance cloud agility with security, compliance, and financial accountability",
						"To eliminate the need for cloud infrastructure management",
						"To ensure all cloud resources are controlled by finance departments",
						"To replace cloud providers with privately managed infrastructure",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Cloud governance and FinOps help organizations ensure that cloud adoption delivers business value while maintaining appropriate controls.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 2 - Learning Objectives
				{
					q: "Which practice helps organizations automatically enforce cloud governance requirements?",
					a: [
						"Policy-as-code",
						"Manual resource provisioning",
						"Unrestricted account creation",
						"Unstructured cost reporting",
					],
					c: 0,
				},

				// Slide 3 - What is Cloud Governance?
				{
					q: "Which statement best describes cloud governance?",
					a: [
						"A framework of policies, processes, and controls that guide cloud usage",
						"A service that automatically selects the cheapest cloud provider",
						"A financial system used exclusively to calculate monthly invoices",
						"A security tool designed only to protect physical data centers",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 4 - Why Cloud Governance Matters
				{
					q: "Which governance benefit helps prevent departments from creating unmanaged cloud resources?",
					a: [
						"Cost control",
						"Operational clarity",
						"Business alignment",
						"Architecture standardization",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Cloud governance improves operational clarity by establishing ownership, responsibilities, and escalation procedures.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 5 - Governance Pillars
				{
					q: "Which governance pillar establishes approved designs, landing zones, and technology standards?",
					a: ["Compliance", "Architecture", "Operations", "Security"],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The five major governance pillars are cost, security, compliance, operations, and architecture.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 6 - Shared Responsibility & Governance
				{
					q: "Which responsibility generally belongs to the cloud customer rather than the cloud provider?",
					a: [
						"Maintaining physical data center infrastructure",
						"Managing hypervisor availability",
						"Classifying organizational data",
						"Operating the provider's network fabric",
					],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The governance layer establishes policies, monitors enforcement, handles exceptions, and supports continuous improvement.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 7 - Cloud Operating Models
				{
					q: "Which cloud operating model combines a central platform team with decentralized domain teams?",
					a: ["Centralized", "Federated", "Decentralized", "Independent"],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["A decentralized operating model maximizes team flexibility but can increase configuration drift and governance risks.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 8 - Policies & Standards
				{
					q: "Which policy category governs data classification, retention, residency, and sharing?",
					a: [
						"Security policies",
						"Change policies",
						"Architecture standards",
						"Data policies",
					],
					c: 3,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Naming and tagging standards help organizations consistently identify cloud resources and track their costs.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 9 - Landing Zones & Guardrails
				{
					q: "What is the primary purpose of a cloud landing zone?",
					a: [
						"Providing a preconfigured and secure foundation for cloud deployments",
						"Automatically reducing the price of cloud services",
						"Replacing identity management with network restrictions",
						"Allowing teams to create environments without shared standards",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["An account factory automates the provisioning of new cloud accounts or subscriptions using established organizational standards.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 10 - Compliance Frameworks
				{
					q: "Which compliance framework specifically addresses the protection of payment card information?",
					a: ["ISO 27001", "PCI DSS", "SOC 2", "GDPR"],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["GDPR and PIPEDA are privacy regulations that govern aspects of collecting, storing, and processing personal information.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 11 - Continuous Compliance
				{
					q: "What does a shift-left approach to compliance involve?",
					a: [
						"Validating controls earlier during design and development",
						"Performing compliance checks only after deployment",
						"Moving security responsibilities entirely to auditors",
						"Replacing automated evidence collection with annual reviews",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Continuous compliance aims to maintain audit readiness through ongoing evidence collection rather than relying only on periodic audits.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 12 - Cloud Risk Management
				{
					q: "After identifying and assessing a cloud risk, what is the next stage in the risk management process?",
					a: ["Report", "Monitor", "Treat", "Identify"],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Risk treatment strategies can include mitigating, transferring, accepting, or avoiding a risk.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 13 - Change Management
				{
					q: "Which type of change is pre-approved and generally considered low risk?",
					a: [
						"Emergency change",
						"Normal change",
						"Standard change",
						"Unplanned change",
					],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Infrastructure as Code can make pull requests and deployment pipelines part of an organization's official change audit trail.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 14 - What is FinOps?
				{
					q: "What is the primary goal of FinOps?",
					a: [
						"Maximizing business value from cloud spending",
						"Reducing every cloud expense regardless of its purpose",
						"Transferring all cloud decisions to finance departments",
						"Eliminating the use of variable cloud pricing",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["FinOps is an ongoing cultural and operational practice rather than a one-time cost reduction project.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 15 - FinOps Principles
				{
					q: "What does the FinOps principle of ownership at the edge mean?",
					a: [
						"Cloud providers are responsible for every organizational expense",
						"Teams consuming cloud resources are accountable for their spending",
						"Only finance departments can make resource optimization decisions",
						"Central FinOps teams directly manage every cloud workload",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["FinOps decisions should focus on business value delivered rather than always selecting the lowest-priced service.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 16 - FinOps Lifecycle
				{
					q: "During which FinOps lifecycle phase do organizations perform rightsizing and remove unnecessary resources?",
					a: ["Inform", "Optimize", "Operate", "Report"],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The Inform phase includes spending visibility, allocation, forecasting, benchmarking, and anomaly detection.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 17 - Cost Visibility & Allocation
				{
					q: "How can organizations allocate cloud spending to individual departments or applications?",
					a: [
						"Using tags, labels, and organizational hierarchies",
						"Using encryption keys and network routing tables",
						"Using deployment regions and availability zones alone",
						"Using service-level agreements and support contracts",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Shared expenses such as networking, platform infrastructure, and support services may require fair allocation methods.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 18 - Budgets & Alerts
				{
					q: "What is the purpose of a forecast alert in cloud cost management?",
					a: [
						"Notifying teams when projected spending may exceed a budget",
						"Reporting only expenses that have already been paid",
						"Automatically preventing all new resource deployments",
						"Identifying security vulnerabilities in cloud configurations",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Anomaly detection identifies unusual spending patterns by comparing current costs against historical baselines.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 19 - Unit Economics
				{
					q: "Which metric is an example of cloud unit economics?",
					a: [
						"Total number of cloud accounts",
						"Cost per transaction",
						"Number of deployed availability zones",
						"Total number of employee devices",
					],
					c: 1,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Unit economics connects technical spending to measurable business outcomes such as cost per user or cost per order.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 20 - Multi-Cloud FinOps Challenges
				{
					q: "Why is data normalization important when managing costs across multiple cloud providers?",
					a: [
						"It converts different billing exports into a common structure",
						"It forces providers to use identical pricing models",
						"It automatically removes all resource costs from invoices",
						"It replaces provider-specific reservation strategies",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Different pricing models, discount structures, and commitment strategies can make multi-cloud cost comparisons difficult.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 21 - Integrating Governance & FinOps
				{
					q: "What is one benefit of integrating governance and FinOps into shared organizational processes?",
					a: [
						"Combining financial, security, and compliance information for better decisions",
						"Separating cost management from technical resource decisions",
						"Removing the need for organizational policies and standards",
						"Allowing teams to bypass budget and security requirements",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Cloud Centers of Excellence and FinOps forums can provide shared spaces for technical, security, and financial stakeholders to collaborate.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 22 - Governance & FinOps Maturity
				{
					q: "Which maturity level introduces policy-as-code, unit economics, and continuous optimization?",
					a: ["Defined", "Managed", "Optimized", "Ad-hoc"],
					c: 2,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["At the Adaptive maturity level, organizations can make real-time cloud placement and spending decisions aligned with business value.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 23 - Implementation Roadmap
				{
					q: "What is an appropriate early step when implementing cloud governance and FinOps?",
					a: [
						"Establishing a CCoE mandate, operating model, and stakeholder map",
						"Automating every policy before defining organizational standards",
						"Introducing commitment purchases before reviewing cloud spending",
						"Removing existing tagging requirements across cloud environments",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["The implementation roadmap introduces cost visibility and budgets before progressing toward more advanced automation and continuous compliance.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},

				// Slide 24 - Summary & Key Takeaways
				{
					q: "Which practice helps improve governance consistency compared with relying primarily on manual reviews?",
					a: [
						"Policy-as-code and automated continuous controls",
						"Periodic manual inspections without automated enforcement",
						"Independent resource creation without shared standards",
						"One-time cost reviews without ongoing monitoring",
					],
					c: 0,
				},
				{
					q: "Which assessment of this statement is correct?",
					a: ["Governance and FinOps maturity improves through continuous measurement, optimization, and refinement of organizational practices.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
					c: 0,
				},
			],
			MultiPart: [
				// Week 7 — Cloud Databases

				{
					q: "Which two measurements help organizations define their database disaster-recovery requirements?",
					a: ["Continue to the first part"],
					c: 0,
					interaction: {
						type: "multi-part",
						parts: [
							{
								type: "multiple-choice",
								prompt:
									"Part 1 — What does Recovery Time Objective (RTO) measure?",
								options: [
									"The maximum acceptable time required to restore a service after an outage",
									"The maximum amount of data that can be permanently stored in a database",
									"The amount of time between scheduled database backup operations",
									"The maximum number of requests a database can process during recovery",
								],
								correctIndex: 0,
								explanation:
									"RTO defines the acceptable amount of time required to restore a service after a disruption.",
							},
							{
								type: "multiple-choice",
								prompt:
									"Part 2 — What does Recovery Point Objective (RPO) measure?",
								options: [
									"The maximum acceptable time required to restore database infrastructure",
									"The maximum acceptable amount of data loss measured in time",
									"The minimum amount of storage required for database backups",
									"The time needed to transfer a database between cloud providers",
								],
								correctIndex: 1,
								explanation:
									"RPO defines how much data loss an organization can tolerate, expressed as a period of time.",
							},
							{
								type: "multiple-choice",
								prompt:
									"Part 3 — A company has an RTO of two hours and an RPO of fifteen minutes. What does this mean?",
								options: [
									"The database must be restored within fifteen minutes, with two hours of data loss permitted",
									"The database must be restored within two hours, with no more than fifteen minutes of data loss",
									"The database must be backed up every two hours and restored every fifteen minutes",
									"The database must remain available for two hours before backups can be performed",
								],
								correctIndex: 1,
								explanation:
									"RTO is the recovery time limit, while RPO is the acceptable data-loss window.",
							},
							{
								type: "multiple-choice",
								prompt:
									"Part 4 — Which change would generally require a more demanding disaster-recovery arrangement?",
								options: [
									"Increasing the acceptable recovery time and allowing more data loss",
									"Reducing the acceptable recovery time and allowing less data loss",
									"Increasing the number of database users without changing recovery requirements",
									"Reducing database monitoring while maintaining the same backup schedule",
								],
								correctIndex: 1,
								explanation:
									"Lower RTO and RPO targets require faster recovery and more frequent or continuous data protection.",
							},
						],
					},
				},

				{
					q: "Why does operating a cloud database require more than simply deploying it?",
					a: ["Continue to the first part"],
					c: 0,
					interaction: {
						type: "multi-part",
						parts: [
							{
								type: "multiple-choice",
								prompt:
									"Part 1 — Which combination best describes the ongoing responsibilities of operating a cloud database?",
								options: [
									"Securing information, managing access, monitoring performance, controlling costs, and preparing for failures",
									"Maintaining physical servers, replacing hardware, and manually managing every provider service",
									"Developing application interfaces, designing websites, and managing customer-facing features",
									"Purchasing database hardware, installing operating systems, and maintaining physical data centres",
								],
								correctIndex: 0,
								explanation:
									"Cloud database operations include security, access management, monitoring, cost management, and recovery planning.",
							},
							{
								type: "multiple-choice",
								prompt:
									"Part 2 — Who is generally responsible for configuring database user permissions in a managed cloud database?",
								options: [
									"The customer, because it controls access to its users and application data",
									"The cloud provider, because it automatically determines every application permission",
									"The database hardware manufacturer, because it controls the underlying storage",
									"The internet service provider, because it manages connections to the database",
								],
								correctIndex: 0,
								explanation:
									"The customer remains responsible for configuring permissions and managing access to its data.",
							},
							{
								type: "multiple-choice",
								prompt: "Part 3 — Why is database monitoring important?",
								options: [
									"It identifies performance problems, resource constraints, and unusual activity",
									"It automatically eliminates the need for backups and recovery procedures",
									"It prevents all database failures by increasing available storage",
									"It transfers responsibility for database security to the cloud provider",
								],
								correctIndex: 0,
								explanation:
									"Monitoring helps administrators identify performance issues, resource usage, and potential problems.",
							},
							{
								type: "multiple-choice",
								prompt:
									"Part 4 — Why should organizations prepare recovery procedures before a database failure occurs?",
								options: [
									"To ensure administrators can restore services and verify that recovery was successful",
									"To guarantee that database outages will never affect application availability",
									"To remove the need for database backups and replication",
									"To ensure the cloud provider automatically restores every application component",
								],
								correctIndex: 0,
								explanation:
									"Prepared and tested recovery procedures help organizations respond to failures and restore operations.",
							},
						],
					},
				},

				{
					q: "What is the purpose of a database backup strategy?",
					a: ["Continue to the first part"],
					c: 0,
					interaction: {
						type: "multi-part",
						parts: [
							{
								type: "multiple-choice",
								prompt:
									"Part 1 — What does Point-in-Time Recovery (PITR) allow administrators to do?",
								options: [
									"Restore a database to a selected moment within its configured retention period",
									"Automatically replicate every database change to all available cloud regions",
									"Increase database storage capacity without changing existing records",
									"Restore only the database structure while permanently discarding its records",
								],
								correctIndex: 0,
								explanation:
									"PITR allows a database to be restored to a selected point in time within its retention period.",
							},
							{
								type: "multiple-choice",
								prompt:
									"Part 2 — An employee accidentally deletes customer records. Which capability would help recover the information from before the deletion?",
								options: [
									"Point-in-Time Recovery, which restores the database to an earlier selected time",
									"Connection Pooling, which reuses database connections between application requests",
									"Storage Tiering, which moves older records into lower-cost storage categories",
									"Read Scaling, which distributes database read requests across multiple instances",
								],
								correctIndex: 0,
								explanation:
									"PITR can restore the database to a moment before the accidental deletion.",
							},
							{
								type: "multiple-choice",
								prompt:
									"Part 3 — What is the main difference between database backups and replication?",
								options: [
									"Backups preserve recoverable copies, while replication copies changes between database systems",
									"Backups distribute live queries, while replication only stores database structures",
									"Backups prevent all accidental changes, while replication automatically reverses deletions",
									"Backups improve query performance, while replication replaces database monitoring",
								],
								correctIndex: 0,
								explanation:
									"Backups provide recoverable copies of data. Replication keeps another database or replica updated with changes.",
							},
							{
								type: "multiple-choice",
								prompt:
									"Part 4 — Why should an organization test its database restoration procedures?",
								options: [
									"To confirm that backups can be restored and that the recovered database works correctly",
									"To ensure the database never needs another backup after its first restoration",
									"To eliminate the need to configure backup retention requirements",
									"To guarantee that all replicated databases contain identical information at every moment",
								],
								correctIndex: 0,
								explanation:
									"Testing verifies that backup files and restoration procedures actually work when recovery is required.",
							},
						],
					},
				},

				// Week 9 — Multi-Cloud Architecture

				{
					q: "What is the main focus of multi-cloud implementation and operations?",
					a: ["Continue to the first part"],
					c: 0,
					interaction: {
						type: "multi-part",
						parts: [
							{
								type: "multiple-choice",
								prompt: "Part 1 — What does multi-cloud architecture involve?",
								options: [
									"Using two or more public cloud providers as part of an organization's IT environment",
									"Combining multiple applications within a single public cloud provider",
									"Moving all organizational workloads from public clouds to private data centres",
									"Using several physical servers managed within one organization's local network",
								],
								correctIndex: 0,
								explanation:
									"Multi-cloud involves using multiple public cloud providers within an IT environment.",
							},
							{
								type: "multiple-choice",
								prompt:
									"Part 2 — What is one reason organizations try to make applications portable across cloud providers?",
								options: [
									"To reduce dependence on provider-specific services and make workloads easier to move",
									"To ensure every application must run simultaneously on every available provider",
									"To eliminate the need for separate cloud accounts and security configurations",
									"To guarantee that all cloud providers offer identical services and pricing",
								],
								correctIndex: 0,
								explanation:
									"Portability can reduce vendor lock-in and provide more flexibility when choosing where workloads run.",
							},
							{
								type: "multiple-choice",
								prompt:
									"Part 3 — Why should application state be kept separate from the compute layer when designing portable applications?",
								options: [
									"It makes it easier to replace or move application instances without losing their stored state",
									"It ensures that application instances never need to communicate with databases",
									"It automatically synchronizes every application between different cloud providers",
									"It prevents applications from using external storage or managed cloud services",
								],
								correctIndex: 0,
								explanation:
									"Separating state from compute allows application instances to be replaced or moved without relying on local instance storage.",
							},
							{
								type: "multiple-choice",
								prompt:
									"Part 4 — Which challenge becomes more important when operating across multiple cloud providers?",
								options: [
									"Coordinating identity, networking, security, data placement, and operational costs",
									"Eliminating all differences between provider services without additional configuration",
									"Using a single provider-specific management service for every cloud environment",
									"Removing the need for monitoring because each provider manages its own infrastructure",
								],
								correctIndex: 0,
								explanation:
									"Multi-cloud environments require coordination across providers for security, identity, networking, data, and costs.",
							},
						],
					},
				},

				{
					q: "What is the purpose of environment promotion in a unified multi-cloud CI/CD pipeline?",
					a: ["Continue to the first part"],
					c: 0,
					interaction: {
						type: "multi-part",
						parts: [
							{
								type: "multiple-choice",
								prompt:
									"Part 1 — What is the typical progression of environments in a deployment pipeline?",
								options: [
									"Development, testing, staging, and production",
									"Production, development, storage, and testing",
									"Testing, production, development, and deployment",
									"Staging, production, source control, and development",
								],
								correctIndex: 0,
								explanation:
									"Applications normally progress through development, testing, staging, and production.",
							},
							{
								type: "multiple-choice",
								prompt: "Part 2 — What does environment promotion mean?",
								options: [
									"Moving an approved application artifact through progressively more controlled environments",
									"Rebuilding the application independently for every environment and cloud provider",
									"Allowing developers to deploy directly to production without completing testing",
									"Replacing the application artifact whenever it moves into another environment",
								],
								correctIndex: 0,
								explanation:
									"Environment promotion moves an approved artifact through the deployment stages.",
							},
							{
								type: "multiple-choice",
								prompt:
									"Part 3 — Why should the same approved artifact be used across environments?",
								options: [
									"It reduces differences between tested software and the software eventually deployed",
									"It allows each environment to contain different application source code",
									"It eliminates the need for testing when deploying to production",
									"It ensures that environment-specific configuration is stored inside the artifact",
								],
								correctIndex: 0,
								explanation:
									"Using the same artifact reduces inconsistencies between development, testing, and production deployments.",
							},
							{
								type: "multiple-choice",
								prompt:
									"Part 4 — What is the role of GitOps in a deployment pipeline?",
								options: [
									"It stores declarative desired state in version control and synchronizes it with cloud environments",
									"It automatically rewrites application source code whenever a deployment fails",
									"It replaces version control with manually configured cloud resources",
									"It prevents infrastructure changes from being tracked or reviewed",
								],
								correctIndex: 0,
								explanation:
									"GitOps uses version-controlled desired state and synchronizes that configuration with running environments.",
							},
						],
					},
				},

				{
					q: 'What does the principle of "deny by default" mean in a zero-trust architecture?',
					a: ["Continue to the first part"],
					c: 0,
					interaction: {
						type: "multi-part",
						parts: [
							{
								type: "multiple-choice",
								prompt: "Part 1 — What does deny by default mean?",
								options: [
									"Communication is blocked unless it has been explicitly authorized",
									"All services within the same cloud network are automatically trusted",
									"Network access is permanently granted after a user signs in once",
									"Only users connecting from outside the organization must be authenticated",
								],
								correctIndex: 0,
								explanation:
									"Deny by default means access is blocked unless an explicit authorization rule permits it.",
							},
							{
								type: "multiple-choice",
								prompt:
									"Part 2 — What does continuous verification mean in zero-trust security?",
								options: [
									"Access decisions continue to be evaluated rather than trusting a connection permanently",
									"Users only need to authenticate the first time they access an application",
									"Systems automatically trust requests originating from internal networks",
									"Applications receive permanent access after passing an initial security check",
								],
								correctIndex: 0,
								explanation:
									"Zero trust continuously verifies identities and access conditions instead of assuming ongoing trust.",
							},
							{
								type: "multiple-choice",
								prompt:
									"Part 3 — Which statement best describes least-privilege access?",
								options: [
									"Users and services receive only the permissions necessary to perform their responsibilities",
									"Every authenticated user receives administrator permissions within their cloud environment",
									"Users receive identical permissions so that access management remains consistent",
									"Applications are allowed to access every network resource after authentication",
								],
								correctIndex: 0,
								explanation:
									"Least privilege limits permissions to only what is required for a particular task.",
							},
							{
								type: "multiple-choice",
								prompt:
									"Part 4 — An employee attempts to access a database that is not required for their job. How should a zero-trust system respond?",
								options: [
									"Deny the request because the employee does not have explicit permission",
									"Allow access because the employee has already signed into the company network",
									"Allow temporary administrator access because the database is internally hosted",
									"Grant access automatically if the employee has accessed another database before",
								],
								correctIndex: 0,
								explanation:
									"Access should only be granted when the request meets the required identity and authorization policies.",
							},
						],
					},
				},

				// Week 10 — Cloud Data Engineering

				{
					q: "Which sequence represents the four fundamental stages of a cloud data pipeline?",
					a: ["Continue to the first part"],
					c: 0,
					interaction: {
						type: "multi-part",
						parts: [
							{
								type: "multiple-choice",
								prompt:
									"Part 1 — Which sequence correctly identifies the four fundamental stages?",
								options: [
									"Store, ingest, serve, transform",
									"Ingest, store, transform, serve",
									"Transform, serve, ingest, store",
									"Serve, transform, store, ingest",
								],
								correctIndex: 1,
								explanation:
									"The four stages are ingestion, storage, transformation, and serving.",
							},
							{
								type: "multiple-choice",
								prompt: "Part 2 — What happens during the ingestion stage?",
								options: [
									"Data is collected and brought into the pipeline from its sources",
									"Data is presented to users through reports and analytical applications",
									"Data is cleaned and converted into formats required by downstream systems",
									"Data is permanently removed after its processing requirements are completed",
								],
								correctIndex: 0,
								explanation:
									"Ingestion brings data from source systems into the pipeline.",
							},
							{
								type: "multiple-choice",
								prompt:
									"Part 3 — What is the main purpose of the transformation stage?",
								options: [
									"To clean, organize, and convert data into useful formats",
									"To collect information from external systems for the first time",
									"To provide dashboards and reports directly to end users",
									"To manage cloud provider accounts and infrastructure permissions",
								],
								correctIndex: 0,
								explanation:
									"Transformation prepares data by cleaning and converting it into useful structures.",
							},
							{
								type: "multiple-choice",
								prompt: "Part 4 — What happens during the serving stage?",
								options: [
									"Processed data is made available to applications, analytics, and business intelligence tools",
									"Raw data is collected from databases and external information sources",
									"Data is temporarily stored before being transferred into the pipeline",
									"Source records are identified and captured through change tracking",
								],
								correctIndex: 0,
								explanation:
									"Serving makes processed data available to the systems and users that need it.",
							},
						],
					},
				},

				{
					q: "What is the primary difference between ETL and ELT?",
					a: ["Continue to the first part"],
					c: 0,
					interaction: {
						type: "multi-part",
						parts: [
							{
								type: "multiple-choice",
								prompt: "Part 1 — What does ETL stand for?",
								options: [
									"Extract, Transform, Load",
									"Evaluate, Transfer, Link",
									"Extract, Transfer, Launch",
									"Execute, Transform, Log",
								],
								correctIndex: 0,
								explanation: "ETL stands for Extract, Transform, Load.",
							},
							{
								type: "multiple-choice",
								prompt:
									"Part 2 — What is the order of operations in an ETL process?",
								options: [
									"Data is extracted, transformed, and then loaded into its destination",
									"Data is loaded, extracted, and then transformed within its destination",
									"Data is transformed, loaded, and then extracted from its source",
									"Data is loaded, transformed, and then extracted from its destination",
								],
								correctIndex: 0,
								explanation:
									"ETL performs transformations before loading the processed data into its destination.",
							},
							{
								type: "multiple-choice",
								prompt: "Part 3 — What does ELT change compared with ETL?",
								options: [
									"It loads extracted data before performing transformations",
									"It transforms all data before extracting it from its source",
									"It eliminates the need to extract data from source systems",
									"It requires data to be transformed outside the cloud environment",
								],
								correctIndex: 0,
								explanation:
									"ELT loads the extracted data first and performs transformations afterward.",
							},
							{
								type: "multiple-choice",
								prompt:
									"Part 4 — Why is ELT particularly useful with cloud data warehouses?",
								options: [
									"It can use the warehouse's computing capabilities to transform data after loading",
									"It eliminates the need for storage by transforming data during ingestion",
									"It prevents raw data from being retained in the destination system",
									"It requires all transformations to run on the original source database",
								],
								correctIndex: 0,
								explanation:
									"ELT can take advantage of cloud warehouse computing resources to perform transformations after loading.",
							},
						],
					},
				},

				{
					q: "What distinguishes a data lake from a traditional data warehouse?",
					a: ["Continue to the first part"],
					c: 0,
					interaction: {
						type: "multi-part",
						parts: [
							{
								type: "multiple-choice",
								prompt: "Part 1 — What is a key characteristic of a data lake?",
								options: [
									"It primarily stores raw data and commonly uses schema-on-read",
									"It only supports structured SQL tables with predefined schemas",
									"It requires every record to be transformed before being stored",
									"It is designed exclusively for producing business intelligence reports",
								],
								correctIndex: 0,
								explanation:
									"Data lakes can store raw data in different formats and commonly use schema-on-read.",
							},
							{
								type: "multiple-choice",
								prompt: "Part 2 — What does schema-on-read mean?",
								options: [
									"The structure of the data is interpreted when it is accessed or read",
									"Every record must follow a predefined structure before it can be stored",
									"Data is automatically converted into relational tables during ingestion",
									"The database removes the need to define structures for analytical queries",
								],
								correctIndex: 0,
								explanation:
									"Schema-on-read applies or interprets a structure when the stored data is accessed.",
							},
							{
								type: "multiple-choice",
								prompt:
									"Part 3 — Which statement best describes a traditional data warehouse?",
								options: [
									"It organizes prepared data into structured formats for reporting and analysis",
									"It stores only unprocessed files without defining their structure",
									"It is designed primarily for storing application backups and media files",
									"It prevents users from performing analytical queries against stored information",
								],
								correctIndex: 0,
								explanation:
									"Traditional data warehouses organize structured, prepared data for analytical workloads.",
							},
							{
								type: "multiple-choice",
								prompt: "Part 4 — What does a lakehouse combine?",
								options: [
									"Characteristics of data lakes and data warehouses, including ACID capabilities on object storage",
									"Traditional relational databases and physical data centre networking",
									"Real-time event processing and application deployment automation",
									"Cloud object storage and identity management without analytical capabilities",
								],
								correctIndex: 0,
								explanation:
									"A lakehouse combines aspects of lakes and warehouses, including support for ACID capabilities on object storage.",
							},
						],
					},
				},

				{
					q: "What is a key characteristic of Kappa architecture?",
					a: ["Continue to the first part"],
					c: 0,
					interaction: {
						type: "multi-part",
						parts: [
							{
								type: "multiple-choice",
								prompt:
									"Part 1 — What is the main characteristic of Kappa architecture?",
								options: [
									"It uses a stream-first pipeline for processing and reprocessing data",
									"It maintains separate batch and speed processing layers",
									"It processes only scheduled historical datasets",
									"It eliminates the need for event ingestion",
								],
								correctIndex: 0,
								explanation:
									"Kappa architecture uses a stream-first approach for processing and reprocessing data.",
							},
							{
								type: "multiple-choice",
								prompt:
									"Part 2 — How does Kappa architecture differ from Lambda architecture?",
								options: [
									"Kappa uses a streaming-based approach, while Lambda separates batch and speed processing layers",
									"Kappa uses only batch processing, while Lambda relies exclusively on streaming",
									"Kappa eliminates data processing, while Lambda requires all data to be stored permanently",
									"Kappa requires separate databases for every event, while Lambda uses one database",
								],
								correctIndex: 0,
								explanation:
									"Kappa uses a stream-first pipeline, whereas Lambda uses separate batch and speed processing layers.",
							},
							{
								type: "multiple-choice",
								prompt: "Part 3 — What is micro-batch processing?",
								options: [
									"Grouping incoming events into small time windows and processing them frequently",
									"Processing all historical information once at the end of each year",
									"Processing each event individually without grouping or scheduling",
									"Storing incoming events without performing any processing operations",
								],
								correctIndex: 0,
								explanation:
									"Micro-batch processing groups events into small windows and processes those groups frequently.",
							},
							{
								type: "multiple-choice",
								prompt:
									"Part 4 — Which workload would be a suitable example of stream-first processing?",
								options: [
									"Continuously processing incoming events from an application as they arrive",
									"Generating a report from a fixed historical dataset once every year",
									"Manually exporting database records whenever an administrator requests them",
									"Creating a monthly archive of application logs without processing new events",
								],
								correctIndex: 0,
								explanation:
									"Stream-first processing is suited to workloads that continuously process incoming events.",
							},
						],
					},
				},

				// Week 11 — Cloud AI and Machine Learning

				{
					q: "What is the primary purpose of Retrieval-Augmented Generation (RAG)?",
					a: ["Continue to the first part"],
					c: 0,
					interaction: {
						type: "multi-part",
						parts: [
							{
								type: "multiple-choice",
								prompt:
									"Part 1 — What does Retrieval-Augmented Generation combine?",
								options: [
									"Language models with retrieval systems to provide relevant information",
									"Relational databases with traditional applications to replace language models",
									"Foundation model training with hardware virtualization to remove external data",
									"Machine learning algorithms with network security to prevent information retrieval",
								],
								correctIndex: 0,
								explanation:
									"RAG combines retrieval systems with language models so relevant information can be used when generating responses.",
							},
							{
								type: "multiple-choice",
								prompt:
									"Part 2 — What is the purpose of embeddings in a RAG system?",
								options: [
									"Representing information as numerical vectors that capture semantic meaning",
									"Encrypting documents so language models cannot access their contents",
									"Compressing application code before deploying it to a cloud environment",
									"Replacing the language model with a traditional relational database",
								],
								correctIndex: 0,
								explanation:
									"Embeddings represent information as vectors, allowing semantically similar content to be identified.",
							},
							{
								type: "multiple-choice",
								prompt:
									"Part 3 — What is the role of a vector database in RAG?",
								options: [
									"Storing and searching vector embeddings to retrieve relevant information",
									"Training foundation models using only their original training datasets",
									"Managing application permissions and controlling access to cloud infrastructure",
									"Converting natural language responses into executable application code",
								],
								correctIndex: 0,
								explanation:
									"A vector database stores embeddings and supports similarity searches to retrieve relevant information.",
							},
							{
								type: "multiple-choice",
								prompt:
									"Part 4 — How does retrieved information help a language model generate a response?",
								options: [
									"Relevant retrieved content is provided as context for the model's response",
									"Retrieved documents automatically replace the language model's existing parameters",
									"The vector database directly generates the final natural language response",
									"Retrieved information permanently retrains the foundation model after every request",
								],
								correctIndex: 0,
								explanation:
									"Retrieved information provides additional context that the language model can use when generating its response.",
							},
						],
					},
				},

				{
					q: "What is the purpose of a model registry in an MLOps environment?",
					a: ["Continue to the first part"],
					c: 0,
					interaction: {
						type: "multi-part",
						parts: [
							{
								type: "multiple-choice",
								prompt:
									"Part 1 — What is the primary purpose of a model registry?",
								options: [
									"Centrally storing and managing approved machine learning model versions",
									"Collecting raw data from external applications before model training",
									"Automatically generating training datasets from application logs",
									"Providing network connectivity to cloud-hosted application endpoints",
								],
								correctIndex: 0,
								explanation:
									"A model registry centrally stores and manages approved model versions.",
							},
							{
								type: "multiple-choice",
								prompt: "Part 2 — Why is model versioning important?",
								options: [
									"It allows teams to track model changes and identify which version is being used",
									"It ensures that every model deployment permanently replaces previous versions",
									"It eliminates the need to evaluate models before they are deployed",
									"It automatically improves model accuracy whenever a new version is created",
								],
								correctIndex: 0,
								explanation:
									"Versioning helps teams track changes and identify the models used in different environments.",
							},
							{
								type: "multiple-choice",
								prompt: "Part 3 — What does experiment tracking record?",
								options: [
									"Parameters, metrics, and artifacts so teams can compare and reproduce experiments",
									"Only the number of users accessing a deployed model endpoint",
									"Cloud network routes and firewall rules used during model deployment",
									"Database credentials and storage permissions for application services",
								],
								correctIndex: 0,
								explanation:
									"Experiment tracking records parameters, metrics, and artifacts to support comparison and reproducibility.",
							},
							{
								type: "multiple-choice",
								prompt:
									"Part 4 — How does a model registry support the model deployment lifecycle?",
								options: [
									"It helps teams manage approved versions as models move toward deployment",
									"It automatically collects all incoming data and replaces the training process",
									"It removes the need to monitor models after they become available",
									"It prevents teams from comparing different model versions or experiments",
								],
								correctIndex: 0,
								explanation:
									"A registry helps manage model versions and supports the process of approving and deploying models.",
							},
						],
					},
				},

				// Week 12 — Cloud Governance and FinOps

				{
					q: "What is the main purpose of combining cloud governance and FinOps?",
					a: ["Continue to the first part"],
					c: 0,
					interaction: {
						type: "multi-part",
						parts: [
							{
								type: "multiple-choice",
								prompt: "Part 1 — What is the purpose of cloud governance?",
								options: [
									"Establishing policies, controls, and responsibilities for managing cloud resources",
									"Reducing all cloud spending regardless of the business value provided",
									"Allowing individual teams to deploy resources without organizational restrictions",
									"Replacing cloud monitoring with manual reviews of monthly invoices",
								],
								correctIndex: 0,
								explanation:
									"Cloud governance establishes the policies and controls used to manage cloud environments.",
							},
							{
								type: "multiple-choice",
								prompt: "Part 2 — What is the primary goal of FinOps?",
								options: [
									"Maximizing business value from cloud spending",
									"Eliminating every cloud expense regardless of its purpose",
									"Transferring all cloud decisions to finance departments",
									"Replacing variable cloud pricing with fixed hardware purchases",
								],
								correctIndex: 0,
								explanation:
									"FinOps focuses on maximizing the business value organizations receive from their cloud spending.",
							},
							{
								type: "multiple-choice",
								prompt:
									"Part 3 — Which sequence represents the three FinOps lifecycle phases?",
								options: [
									"Inform, Optimize, Operate",
									"Identify, Monitor, Report",
									"Plan, Deploy, Maintain",
									"Purchase, Configure, Replace",
								],
								correctIndex: 0,
								explanation:
									"The three FinOps lifecycle phases are Inform, Optimize, and Operate.",
							},
							{
								type: "multiple-choice",
								prompt:
									"Part 4 — During which FinOps phase do organizations improve resource efficiency through rightsizing and removing unnecessary resources?",
								options: ["Inform", "Optimize", "Operate", "Report"],
								correctIndex: 1,
								explanation:
									"The Optimize phase focuses on improving resource efficiency, including rightsizing and removing unnecessary resources.",
							},
							{
								type: "multiple-choice",
								prompt:
									"Part 5 — Which activity is associated with the Inform phase?",
								options: [
									"Providing spending visibility, allocation, forecasting, benchmarking, and anomaly detection",
									"Removing unnecessary resources and changing instance sizes to reduce expenditure",
									"Deploying application updates and maintaining production infrastructure",
									"Replacing cloud resources with physical servers to eliminate variable costs",
								],
								correctIndex: 0,
								explanation:
									"Inform provides visibility into spending through allocation, forecasting, benchmarking, and anomaly detection.",
							},
						],
					},
				},
			],
		},
	},
};

window.questionCodes = {
	CompArch: "COMP-2453",
	CloudComp: "COMP-4312",
	SocIndi: "SOCI-2755",
	DataSci: "COMP-4112",
	SoftEngi: "COMP-3415",
	CompGFX: "COMP-4471",
};

window.quizThemes = {
	Default: {
		pageBg: "#000000",
		visualBg: "#000000",
		courseText: "#000000",
		questionText: "#000000",
		panelBg: "#000000",
		panelBorder: "#000000",
		buttonBg: "#000000",
		buttonAccent: "#000000",
		success: "#000000",
		danger: "#000000",
	},
	CompArch: {
		pageBg: "#7f1818",
		visualBg: "#7f1818",
		courseText: "#440a0a",
		questionText: "#fff6f6",
		hudText: "#ffffff",
		panelBg: "#c37714",
		panelBorder: "#d38517",
		buttonBg: "#ecd506",
		buttonAccent: "#7a6617",
		success: "#39c85a",
		danger: "#d94b4b",
	},
	CloudComp: {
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
	},
	SocIndi: {
		pageBg: "#6b4d6e",
		visualBg: "#b85ac4",
		courseText: "#321a3b",
		questionText: "#fdf3ff",
		panelBg: "#d9a8d9",
		panelBorder: "#c38ad3",
		buttonBg: "#f4d5ea",
		buttonAccent: "#7a1f60",
		success: "#39c85a",
		danger: "#d94b4b",
	},
	DataSci: {
		pageBg: "#4b2e16",
		visualBg: "#6b431d",
		courseText: "#3a210e",
		questionText: "#fff4bf",
		hudText: "#ffffff",
		panelBg: "#a96f24",
		panelBorder: "#d39a32",
		buttonBg: "#f0d34f",
		buttonAccent: "#6b431d",
		success: "#39c85a",
		danger: "#d94b4b",
	},
	CompGFX: {
		pageBg: "#6f8074",
		visualBg: "#348a58",
		courseText: "#174d2a",
		questionText: "#174d2a",
		panelBg: "#6f8074",
		panelBorder: "#91bf9b",
		buttonBg: "#bec8c0",
		buttonAccent: "#286b3b",
		success: "#39c85a",
		danger: "#d94b4b",
	},
	SoftEngi: {
		pageBg: "#212121",
		visualBg: "#2F2F2F",
		courseText: "#ECECEC",
		questionText: "#ECECEC",
		panelBg: "#303030",
		panelBorder: "#454545",
		buttonBg: "#424242",
		buttonAccent: "#10A37F",
		success: "#199bc3",
		danger: "#EF4444",
	},
};
