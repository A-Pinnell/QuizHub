"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const { test } = require("node:test");
const { getPartHint } = require("../../../js/multi-part.js");

const context = { window: {} };
vm.runInNewContext(fs.readFileSync("js/questionBank.js", "utf8"), context);
vm.runInNewContext(fs.readFileSync("mindgraph/comparch/js/mindgraph-mcq-banks.js", "utf8"), context);
vm.runInNewContext(fs.readFileSync("mindgraph/comparch/js/mindgraph-day7-written.js", "utf8"), context);
vm.runInNewContext(fs.readFileSync("mindgraph/comparch/js/mindgraph-day8-written.js", "utf8"), context);
vm.runInNewContext(fs.readFileSync("mindgraph/comparch/js/mindgraph-day9-written.js", "utf8"), context);
vm.runInNewContext(fs.readFileSync("mindgraph/comparch/js/mindgraph-day10-written.js", "utf8"), context);
vm.runInNewContext(fs.readFileSync("mindgraph/comparch/js/mindgraph-day11-written.js", "utf8"), context);
vm.runInNewContext(fs.readFileSync("mindgraph/comparch/js/mindgraph-data.js", "utf8"), context);
const { days, finalQuestions } = context.window.QuizHubMindgraphData;
const day7WrittenQuestionBank = context.window.QuizHubMindgraphDay7Written;
const day8WrittenQuestionBank = context.window.QuizHubMindgraphDay8Written;
const day9WrittenQuestionBank = context.window.QuizHubMindgraphDay9Written;
const day10WrittenQuestionBank = context.window.QuizHubMindgraphDay10Written;
const day11WrittenQuestionBank = context.window.QuizHubMindgraphDay11Written;
const mindgraphMcqBanks = context.window.QuizHubMindgraphMcqBanks;

test("Mindgraph contains the five lecture-day graph and thirty topics", () => {
	assert.equal(days.map((day) => day.day).join(","), "7,8,9,10,11");
	assert.equal(days.flatMap((day) => day.topics).length, 30);
	assert.equal(new Set(days.flatMap((day) => day.topics).map((topic) => topic.id)).size, 30);
});

test("completed days are omitted from the center connection graph", () => {
	const mindgraphScript = fs.readFileSync("mindgraph/mindgraph.js", "utf8");
	const mindgraphCss = fs.readFileSync("mindgraph/mindgraph.css", "utf8");

	assert.match(
		mindgraphScript,
		/button\.classList\.toggle\("completed", completed === day\.topics\.length\)/,
	);
	assert.match(
		mindgraphScript,
		/for \(const day of data\.days\) \{\s*if \(day\.topics\.every\(\(topic\) => getTopicProgress\(topic\.id\)\.mcComplete\)\) \{\s*continue;\s*\}/,
	);
	assert.match(mindgraphCss, /\.day-node\.completed\s*\{\s*animation: completed-day-float/);
	assert.match(mindgraphCss, /@keyframes completed-day-float[\s\S]*?50%\s*\{\s*translate: 0 -7px;/);
});

test("final practice uses the graph core without stale unlock-button references", () => {
	const mindgraphHtml = fs.readFileSync("mindgraph/mindgraph.html", "utf8");
	const mindgraphScript = fs.readFileSync("mindgraph/mindgraph.js", "utf8");

	assert.match(mindgraphHtml, /id="graphCore"/);
	assert.doesNotMatch(mindgraphHtml, /id="finalUnlock"/);
	assert.doesNotMatch(mindgraphScript, /finalUnlock/);
});

test("Mindgraph final practice cycles its soundtrack and plays a one-shot ending track", () => {
	const mindgraphScript = fs.readFileSync("mindgraph/mindgraph.js", "utf8");

	assert.match(
		mindgraphScript,
		/function startMindgraphFinalMusic\(restart = false\)/,
	);
	assert.match(
		mindgraphScript,
		/const mindgraphFinalMusicSources = \[\s*new URL\("\.\.\/music\/mindgraph\/final2\.mp3"[\s\S]*?new URL\("\.\.\/music\/mindgraph\/final\.mp3"/,
	);
	assert.match(
		mindgraphScript,
		/mindgraphFinalMusicIndex =\s*\(mindgraphFinalMusicIndex \+ 1\) % mindgraphFinalMusicSources\.length/,
	);
	assert.match(
		mindgraphScript,
		/else if \(view === "final"\) \{\s*startMindgraphFinalMusic\(shouldAnimate\);/,
	);
	assert.match(mindgraphScript, /\.\.\/music\/mindgraph\/GAMEOVER\.mp3/);
	assert.match(mindgraphScript, /function startMindgraphGameOverMusic\(restart = false\)/);
	assert.match(mindgraphScript, /mindgraphQuizMusic\.loop = false;/);
	assert.match(
		mindgraphScript,
		/mindgraphQuizMusicSelection === "mindgraphGameOver"[\s\S]*?mindgraphGameOverFinished = true/,
	);
	assert.match(
		mindgraphScript,
		/if \(!elements\.completionView\.hidden\) \{\s*startMindgraphGameOverMusic\(\);/,
	);
});

test("Mindgraph questions can be skipped and audio controls reuse site preferences", () => {
	const mindgraphHtml = fs.readFileSync("mindgraph/mindgraph.html", "utf8");
	const mindgraphScript = fs.readFileSync("mindgraph/mindgraph.js", "utf8");

	assert.match(mindgraphHtml, /id="skipQuestionButton"/);
	assert.match(mindgraphHtml, /id="skipFinalQuestionButton"/);
	assert.match(mindgraphHtml, /id="guestSkipButton"/);
	assert.match(mindgraphHtml, /id="mindgraphMusicToggle"/);
	assert.match(mindgraphHtml, /id="mindgraphSoundToggle"/);
	assert.match(mindgraphHtml, /id="mindgraphMusicPickerButton"/);
	assert.match(mindgraphHtml, /quiz-music-picker\.css/);
	assert.match(mindgraphHtml, /quiz-music-picker\.js/);
	assert.match(mindgraphScript, /function skipTopicQuestion\(\)/);
	assert.match(mindgraphScript, /function skipFinalQuestion\(\)/);
	assert.match(mindgraphScript, /answerIndex: null/);
	assert.match(mindgraphScript, /sendCompetitionAction\("skip-question"/);
	assert.match(mindgraphScript, /window\.QuizHubMusicPicker\.attach/);
	assert.match(mindgraphScript, /setSoundMuted\(muted\)/);
});

test("solo multiple-choice selections are confirmed immediately", () => {
	const mindgraphScript = fs.readFileSync("mindgraph/mindgraph.js", "utf8");

	assert.match(mindgraphScript, /elements\.submitAnswerButton\.hidden = !isAdvanced/);
	assert.match(
		mindgraphScript,
		/selectedAnswer = index;[\s\S]*?void submitTopicAnswer\(\)/,
	);
	assert.match(
		mindgraphScript,
		/elements\.finalSubmitButton\.hidden =\s*question\.type === "multiple-choice"/,
	);
	assert.match(
		mindgraphScript,
		/finalAnswers = \[index\];[\s\S]*?void submitFinalAnswer\(\)/,
	);
});

test("the assigned host display controller gets the graph and only the host display plays music", () => {
	const mindgraphScript = fs.readFileSync("mindgraph/mindgraph.js", "utf8");

	assert.match(
		mindgraphScript,
		/partyConnection\.on\("joined", \(message\) => \{[\s\S]*partyController =\s*message\.room\.hostDisplayPlayerId === message\.playerId/,
	);
	assert.match(
		mindgraphScript,
		/partyConnection\.on\("launch", \(\) => \{[\s\S]*partyController =\s*partyRoomSnapshot\?\.hostDisplayPlayerId === partyPlayerId;\s*syncPartyPermissions\(\);\s*if \(partyHost \|\| partyController\)/,
	);
	assert.match(
		mindgraphScript,
		/\(partyHost \|\| partyController\)[\s\S]*room\?\.mindgraphState\?\.updatedByPlayerId !== partyPlayerId/,
	);
	assert.match(
		mindgraphScript,
		/function syncPartyState\(view\) \{[\s\S]*?!isMindgraphController\(\)/,
	);
	assert.match(
		mindgraphScript,
		/function partyMusicSuppressed\(\) \{\s*return partyMode && !partyHost;/,
	);
	assert.match(
		mindgraphScript,
		/const controllerJourneyId = `MG-\$\{room\.code \|\| partyRoomCode \|\| "PARTY"\}`;[\s\S]*?startJourney\(normalizeJourney\(\{ id: controllerJourneyId \}\)\)/,
	);
	assert.match(
		mindgraphScript,
		/partyConnection\.on\("host-display-music", \(message\) => \{\s*if \(!partyHost\) return;/,
	);
});

test("host display controller room updates do not reset its active practice view", () => {
	const mindgraphScript = fs.readFileSync("mindgraph/mindgraph.js", "utf8");
	const roomStateHandlerStart = mindgraphScript.indexOf(
		'partyConnection.on("room-state", (message) => {',
	);
	const roomStateHandlerEnd = mindgraphScript.indexOf(
		'partyConnection.on("close", () => {',
		roomStateHandlerStart,
	);
	assert.notEqual(roomStateHandlerStart, -1);
	assert.notEqual(roomStateHandlerEnd, -1);
	const roomStateHandler = mindgraphScript.slice(
		roomStateHandlerStart,
		roomStateHandlerEnd,
	);

	assert.doesNotMatch(
		roomStateHandler,
		/elements\.(graphView|practiceView|finalView)\.hidden\s*=/,
	);
	assert.match(
		roomStateHandler,
		/if \(\s*\(partyHost \|\| partyController\)[\s\S]*?applyPartyState\(room\.mindgraphState\)/,
	);
});

test("every topic has multiple-choice, hint, and advanced written practice", () => {
	const mindgraphHtml = fs.readFileSync("mindgraph/mindgraph.html", "utf8");
	assert.match(mindgraphHtml, /js\/questionBank\.js/);
	assert.match(mindgraphHtml, /js\/mindgraph-mcq-banks\.js/);
	assert.match(mindgraphHtml, /js\/mindgraph-day7-written\.js/);
	assert.match(mindgraphHtml, /js\/mindgraph-day8-written\.js/);
	assert.match(mindgraphHtml, /js\/mindgraph-day9-written\.js/);
	assert.match(mindgraphHtml, /js\/mindgraph-day10-written\.js/);
	assert.match(mindgraphHtml, /js\/mindgraph-day11-written\.js/);
	assert.ok(
		mindgraphHtml.indexOf("./comparch/js/mindgraph-day7-written.js") <
			mindgraphHtml.indexOf("./comparch/js/mindgraph-data.js"),
		"Day 7 written questions must load before Mindgraph data",
	);
	assert.ok(
		mindgraphHtml.indexOf("./comparch/js/mindgraph-day8-written.js") <
			mindgraphHtml.indexOf("./comparch/js/mindgraph-data.js"),
		"Day 8 written questions must load before Mindgraph data",
	);
	assert.ok(
		mindgraphHtml.indexOf("./comparch/js/mindgraph-day9-written.js") <
			mindgraphHtml.indexOf("./comparch/js/mindgraph-data.js"),
		"Day 9 written questions must load before Mindgraph data",
	);
	assert.ok(
		mindgraphHtml.indexOf("./comparch/js/mindgraph-day10-written.js") <
			mindgraphHtml.indexOf("./comparch/js/mindgraph-data.js"),
		"Day 10 written questions must load before Mindgraph data",
	);
	assert.ok(
		mindgraphHtml.indexOf("./comparch/js/mindgraph-day11-written.js") <
			mindgraphHtml.indexOf("./comparch/js/mindgraph-data.js"),
		"Day 11 written questions must load before Mindgraph data",
	);
	assert.ok(
		mindgraphHtml.indexOf("./comparch/js/mindgraph-mcq-banks.js") <
			mindgraphHtml.indexOf("./comparch/js/mindgraph-data.js"),
		"Lecture MCQs must load before Mindgraph data",
	);
	assert.equal(Object.keys(mindgraphMcqBanks).length, 30);
	for (const day of days) {
		for (const topic of day.topics) {
			assert.equal(topic.questions.length, 20, `${topic.id} needs 20 core questions`);
			const sourceQuestions = mindgraphMcqBanks[topic.id];
			assert.equal(sourceQuestions.length, 20, `${topic.id} source bank needs 20 questions`);
			for (const [questionIndex, question] of topic.questions.entries()) {
				const sourceQuestion = sourceQuestions[questionIndex];
				assert.equal(question.q, sourceQuestion.q);
				assert.deepEqual(Array.from(question.a), Array.from(sourceQuestion.a));
				assert.equal(question.c, sourceQuestion.c);
				assert.equal(question.hint, sourceQuestion.hint);
			}
			assert.ok(topic.advanced.prompt, `${topic.id} needs an advanced prompt`);
			assert.ok(topic.advanced.answer.length > 0, `${topic.id} needs a model answer`);
			assert.ok(topic.advanced.keywords.length >= 3, `${topic.id} needs grading keywords`);
			assert.equal(
				topic.advanced.questions.length,
				10,
				`${topic.id} needs 10 written questions`,
			);
			for (const [questionIndex, writtenQuestion] of topic.advanced.questions.entries()) {
				assert.equal(writtenQuestion.parts.length, 2, `${topic.id} written question ${questionIndex + 1} needs two parts`);
				for (const [partIndex, part] of writtenQuestion.parts.entries()) {
					if (
						day.id === "day-7" ||
						day.id === "day-8" ||
						day.id === "day-9" ||
						day.id === "day-10" ||
						day.id === "day-11"
					) {
						const sourceBank =
							day.id === "day-7"
								? day7WrittenQuestionBank
								: day.id === "day-8"
									? day8WrittenQuestionBank
									: day.id === "day-9"
										? day9WrittenQuestionBank
										: day.id === "day-10"
											? day10WrittenQuestionBank
											: day11WrittenQuestionBank;
						const sourcePart = sourceBank[topic.id][questionIndex];
						assert.equal(part.prompt, sourcePart[partIndex * 2]);
						assert.equal(part.answer, sourcePart[partIndex * 2 + 1]);
					} else {
						const sourceQuestion = topic.questions[questionIndex * 2 + partIndex];
						assert.ok(part.prompt.includes(sourceQuestion.q));
						assert.ok(part.answer.includes(topic.advanced.answer));
					}
					assert.ok(part.keywords.length >= 3);
					assert.equal(part.type, "written");
					assert.ok(
						getPartHint(part).trim(),
						`${topic.id} written question ${questionIndex + 1}, part ${partIndex + 1} needs a hint`,
					);
				}
			}
			for (const question of topic.questions) {
				assert.ok(question.q);
				assert.ok(question.hint);
				assert.ok(question.a.length >= 4);
				assert.ok(question.c >= 0 && question.c < question.a.length);
			}
		}
	}
});

test("topic debrief reports concept strengths and review areas for solo and party quizzes", () => {
	const mindgraphHtml = fs.readFileSync("mindgraph/mindgraph.html", "utf8");
	const mindgraphScript = fs.readFileSync("mindgraph/mindgraph.js", "utf8");

	assert.match(mindgraphHtml, /id="topicInsightsDialog"/);
	assert.match(mindgraphHtml, /id="topicInsightsBest"/);
	assert.match(mindgraphHtml, /id="topicInsightsReview"/);
	assert.match(
		mindgraphScript,
		/function showTopicQuizInsights\(topic, isParty = false\)/,
	);
	assert.match(mindgraphScript, /recordTopicQuizOutcome\([\s\S]*?result\.points/);
	assert.match(
		mindgraphScript,
		/insightConceptIndex\(found\.topic, question, questionIndex\)/,
	);
	assert.match(
		mindgraphScript,
		/respondents\.filter\(\(entry\) => entry\.correct\)\.length/,
	);
	assert.match(mindgraphScript, /showTopicQuizInsights\(completedTopic, true\)/);
});

test("written practice checks each part and animates the next part into view", () => {
	const mindgraphScript = fs.readFileSync("mindgraph/mindgraph.js", "utf8");
	const mindgraphCss = fs.readFileSync("mindgraph/mindgraph.css", "utf8");
	const mindgraphHtml = fs.readFileSync("mindgraph/mindgraph.html", "utf8");

	assert.match(mindgraphScript, /function skipAdvancedPart\(found\)/);
	assert.match(mindgraphScript, /advancedAnsweredParts\+\+/);
	assert.match(mindgraphScript, /"Next part"/);
	assert.match(mindgraphScript, /"Finish question"/);
	assert.match(mindgraphScript, /function finishAdvancedWrittenQuestion/);
	assert.match(mindgraphCss, /@keyframes written-part-enter/);
	assert.match(mindgraphHtml, /10 two-part, notes-based written questions/);
});

test("final practice mixes multiple-choice, written, and multi-part scenarios", () => {
	const mindgraphHtml = fs.readFileSync("mindgraph/mindgraph.html", "utf8");
	const mindgraphScript = fs.readFileSync("mindgraph/mindgraph.js", "utf8");

	assert.match(
		mindgraphScript,
		/finalResults:\s*document\.getElementById\("finalResults"\)/,
	);
	assert.match(
		mindgraphScript,
		/finalQuestionCard:\s*document\.getElementById\("finalQuestionCard"\)/,
	);
	assert.match(mindgraphHtml, /id="finalResults"/);
	assert.equal(finalQuestions.length, 60);
	assert.equal(
		finalQuestions[0].prompt,
		days[0].topics[0].questions[0].q,
		"The first final question should use the mapped Mindgraph bank prompt.",
	);
	assert.equal(finalQuestions[0].a.length, 4);
	assert.ok(
		finalQuestions[0].c >= 0 &&
			finalQuestions[0].c < finalQuestions[0].a.length,
	);
	assert.ok(finalQuestions.some((question) => question.type === "multiple-choice"));
	assert.ok(finalQuestions.some((question) => question.type === "written"));
	for (const [index, question] of finalQuestions.entries()) {
		assert.ok(question.prompt, `Final question ${index + 1} needs a prompt`);
	}
	const multiPart = finalQuestions.filter((question) => question.type === "multi-part");
	assert.ok(multiPart.length >= 2);
	for (const question of multiPart) {
		assert.ok(question.parts.some((part) => part.type === "multiple-choice"));
		assert.ok(question.parts.some((part) => part.type === "written"));
	}
});

test("main menu exposes a dedicated Mindgraph launch in the quiz popup with its own transition", () => {
	const indexHtml = fs.readFileSync("index.html", "utf8");
	const indexScript = fs.readFileSync("js/index.js", "utf8");
	const titleCss = fs.readFileSync("css/title.css", "utf8");

	assert.match(indexHtml, /id="mindgraphModalLaunch"/);
	assert.match(indexScript, /function launchMindgraph/);
	assert.match(indexScript, /mindgraph-launch-transition/);
	assert.match(titleCss, /@font-face[\s\S]*?font-family: "Repgam"/);
});

test("journeys use their code without a password requirement", () => {
	const mindgraphHtml = fs.readFileSync("mindgraph/mindgraph.html", "utf8");
	const mindgraphScript = fs.readFileSync("mindgraph/mindgraph.js", "utf8");

	assert.match(mindgraphHtml, /Resume journey/);
	assert.match(mindgraphHtml, /Journey code/);
	assert.doesNotMatch(mindgraphHtml, /type="password"/);
	assert.doesNotMatch(mindgraphScript, /hashPassword|passwordSalt|passwordHash/);
	assert.match(mindgraphScript, /readJourneys\(\)\.find/);
	assert.match(mindgraphScript, /document\.getElementById\("newJourneyButton"\).*createJourney/s);
	assert.doesNotMatch(mindgraphHtml, /id="createDialog"/);
});

test("title action buttons use Repgam and a selection glitch", () => {
	const mindgraphCss = fs.readFileSync("mindgraph/mindgraph.css", "utf8");
	const mindgraphHtml = fs.readFileSync("mindgraph/mindgraph.html", "utf8");
	const mindgraphScript = fs.readFileSync("mindgraph/mindgraph.js", "utf8");

	assert.match(mindgraphCss, /\.title-action[\s\S]*font-family: "Repgam"/);
	assert.match(mindgraphCss, /\.title-action\.primary-button:hover\s*\{\s*transform: none;/);
	assert.match(mindgraphCss, /@keyframes entry-action-glitch/);
	assert.match(mindgraphCss, /entry-action-scan/);
	assert.match(mindgraphScript, /querySelectorAll\("\.title-action"\)[\s\S]*?pointerenter", playGraphMoveSound/);
	assert.match(mindgraphScript, /HS_SE_018\.wav/);
	assert.match(mindgraphHtml, /class="mindgraph-title"[\s\S]*?class="mindgraph-beta"[^>]*>[\s\S]*?<\/div>/);
	assert.equal((mindgraphHtml.match(/class="[^"]*title-action/g) || []).length, 4);
});

test("the title screen hides the header contents but keeps the QuizHub back link", () => {
	const mindgraphCss = fs.readFileSync("mindgraph/mindgraph.css", "utf8");
	const mindgraphHtml = fs.readFileSync("mindgraph/mindgraph.html", "utf8");
	const mindgraphScript = fs.readFileSync("mindgraph/mindgraph.js", "utf8");

	assert.match(mindgraphHtml, /<body class="mindgraph-title-screen">/);
	assert.match(mindgraphHtml, /class="mindgraph-back"[\s\S]*?id="mindgraphBack"/);
	assert.match(mindgraphCss, /body\.mindgraph-title-screen \.mindgraph-header\s*\{[\s\S]*?background: transparent/);
	assert.match(mindgraphCss, /body\.mindgraph-title-screen \.mindgraph-brand,[\s\S]*?\.mindgraph-header-actions\s*\{\s*display: none/);
	assert.match(mindgraphScript, /classList\.toggle\(\s*"mindgraph-title-screen",\s*!elements\.entryScreen\.hidden/);
});

test("Mindgraph uses the requested interaction sounds", () => {
	const indexScript = fs.readFileSync("js/index.js", "utf8");
	const mindgraphScript = fs.readFileSync("mindgraph/mindgraph.js", "utf8");
	const mindgraphCss = fs.readFileSync("mindgraph/mindgraph.css", "utf8");

	assert.match(indexScript, /sfx\/mindgraph\/HS_SE_002\.wav/);
	assert.match(mindgraphScript, /HS_SE_010\.wav/);
	assert.match(mindgraphScript, /HS_SE_011\.wav/);
	assert.match(mindgraphScript, /sfx\/mindgraph\/comeback\.wav/);
	assert.match(
		mindgraphScript,
		/function closeFinalPracticeCard\(\)[\s\S]*final-returning[\s\S]*playMindgraphSound\("comeback"\)/,
	);
	assert.match(mindgraphCss, /\.graph-core\.final-returning \.core-half-left/);
	assert.match(mindgraphCss, /\.graph-core\.final-returning \.core-half-right/);
	assert.match(mindgraphScript, /HS_SE_018\.wav/);
	assert.match(mindgraphScript, /HS_SE_001\.wav/);
	assert.match(mindgraphScript, /HS_SE_036\.wav/);
	assert.match(mindgraphScript, /HS_SE_037\.wav/);
	assert.match(mindgraphScript, /sfx\/mindgraph\/break\.wav/);
	assert.match(mindgraphScript, /sound\.volume = 0\.5/);
	assert.match(mindgraphScript, /playMindgraphSound\("popupOpen"\);\s*openDay\(day\.id\)/);
	assert.match(mindgraphScript, /function closeActiveDay\(\)[\s\S]*playMindgraphSound\("popupClose"\)/);
	assert.match(mindgraphScript, /!elements\.finalGraphCard\.hidden[\s\S]*elements\.finalGraphCard\.contains\(event\.target\)[\s\S]*closeFinalPracticeCard\(\)/);
});

test("Mindgraph title music and appearance sound are wired without journey names", () => {
	const indexHtml = fs.readFileSync("index.html", "utf8");
	const indexScript = fs.readFileSync("js/index.js", "utf8");
	const mindgraphHtml = fs.readFileSync("mindgraph/mindgraph.html", "utf8");
	const mindgraphScript = fs.readFileSync("mindgraph/mindgraph.js", "utf8");
	const mindgraphCss = fs.readFileSync("mindgraph/mindgraph.css", "utf8");
	const titleCss = fs.readFileSync("css/title.css", "utf8");
	const partyLobbyScript = fs.readFileSync("js/party-lobby.js", "utf8");

	assert.match(mindgraphScript, /music\/mindgraph\/Title\.mp3/);
	assert.match(mindgraphScript, /sfx\/mindgraph\/appear\.wav/);
	assert.match(mindgraphScript, /startTitleMusic\(\)/);
	assert.match(mindgraphScript, /playMindgraphSound\("appear"\);\s*\}, 1550\)/);
	assert.match(mindgraphCss, /title-shine 1\.1s 1\.55s ease-out/);
	assert.match(mindgraphScript, /function returnToQuizHub/);
	assert.match(mindgraphScript, /mindgraph-return-transition/);
	assert.match(mindgraphScript, /destination\.searchParams\.set\("fromMindgraph", "1"\)/);
	assert.match(mindgraphScript, /}, 280\)/);
	assert.match(mindgraphCss, /@keyframes mindgraph-return-reveal/);
	assert.match(mindgraphCss, /clip-path: circle\(0 at 17% 50%\)/);
	assert.match(indexScript, /returningFromMindgraph/);
	assert.doesNotMatch(indexHtml, /mindgraph-return-arrival/);
	assert.doesNotMatch(indexScript, /menu-return-mindgraph/);
	assert.doesNotMatch(titleCss, /mindgraph-menu-return|mindgraph-menu-arrival|menu-return-mindgraph|mindgraph-return-arrival/);
	assert.doesNotMatch(mindgraphHtml, /Journey name|journeyNameInput/);
	assert.doesNotMatch(mindgraphScript, /journeyName|partyName/);
});

test("Mindgraph multiplayer uses a dedicated main-menu session flow", () => {
	const mindgraphHtml = fs.readFileSync("mindgraph/mindgraph.html", "utf8");
	const partyJoinScript = fs.readFileSync("js/party-join.js", "utf8");
	const mindgraphScript = fs.readFileSync("mindgraph/mindgraph.js", "utf8");
	const serverScript = fs.readFileSync("server.js", "utf8");
	const mindgraphCss = fs.readFileSync("mindgraph/mindgraph.css", "utf8");

	assert.match(mindgraphHtml, /id="hostMindgraphButton"/);
	assert.match(mindgraphHtml, /id="joinMindgraphButton"/);
	assert.match(mindgraphHtml, /id="multiplayerSession"/);
	assert.match(partyJoinScript, /mindgraph=1/);
	assert.match(serverScript, /Mindgraph: \["session"\]/);
	assert.match(mindgraphScript, /music\/mindgraph\/graph\.mp3/);
	assert.match(mindgraphScript, /mindgraph-suggestion/);
	assert.match(mindgraphScript, /startGuestSession/);
	assert.match(mindgraphScript, /guestSuggestionForm/);
	assert.match(mindgraphScript, /partySuggestions\.hidden = !partySessionStarted \|\| !partyHost/);
	assert.doesNotMatch(mindgraphScript, /elements\.partySuggestions\.hidden = false/);
	assert.match(mindgraphScript, /if \(elements\.partySuggestions\.hidden\)[\s\S]*suggestionList\.replaceChildren\(\)/);
	assert.match(mindgraphScript, /mindgraph-question/);
	assert.match(mindgraphScript, /host-display-options/);
	assert.match(mindgraphScript, /renderScoreboard/);
	assert.match(mindgraphScript, /partySuggestions\.hidden = !partySessionStarted \|\| !partyHost/);
	assert.match(mindgraphScript, /None ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â host controls directly/);
	assert.match(mindgraphScript, /mindgraph-controller/);
	assert.match(mindgraphScript, /guestSuggestionPanel\.hidden = true/);
	assert.match(mindgraphScript, /journeyCode\.textContent = `MG-\$\{partyRoomCode \|\| "PARTY"\}`/);
	assert.match(
		mindgraphScript,
		/\(partyHost \|\| partyController\) &&\s*!partyQuizActive &&\s*room\?\.mindgraphState\?\.updatedByPlayerId !== partyPlayerId/,
	);
	assert.match(mindgraphScript, /room\?\.mindgraphState\?\.updatedByPlayerId !== partyPlayerId/);
	assert.match(mindgraphHtml, /<\/div>\s*<section class="guest-session-view"/);
	assert.match(mindgraphHtml, /id="mindgraphCompetitionAnnouncement"/);
	assert.match(mindgraphCss, /\.mindgraph-player-quiz #guestPartyAnswers/);
	assert.match(mindgraphCss, /\.answer-option\.answer-red/);
	assert.match(mindgraphCss, /\.answer-option\.answer-green/);
	assert.match(mindgraphCss, /\.answer-option\.answer-yellow/);
	assert.match(mindgraphCss, /\.answer-option\.answer-blue/);
	assert.match(mindgraphScript, /partyConnection\.on\("powerup-used"/);
	assert.match(mindgraphScript, /partyConnection\.on\("all-in-locked"/);
	assert.match(mindgraphScript, /String\.fromCharCode\(65 \+ index\)/);
	assert.match(
		mindgraphScript,
		/answerColorClasses = \[\s*"answer-red",\s*"answer-green",\s*"answer-yellow",\s*"answer-blue",\s*\]/,
	);
	assert.ok(mindgraphHtml.indexOf('id="mindgraphPowerupsDialog"') > mindgraphHtml.indexOf("</main>"));
	assert.match(mindgraphScript, /finalGraphCard/);
	assert.match(mindgraphScript, /graphDragMoved/);
	assert.match(mindgraphScript, /classList\.toggle\("completed"/);
});

test("Mindgraph multiplayer shuffles answers per player and wires every Competition powerup", () => {
	const mindgraphHtml = fs.readFileSync("mindgraph/mindgraph.html", "utf8");
	const mindgraphScript = fs.readFileSync("mindgraph/mindgraph.js", "utf8");
	const serverScript = fs.readFileSync("server.js", "utf8");
	const powerups = [
		"captcha",
		"icey",
		"split",
		"shield",
		"scramble",
		"ghost",
		"streak-bonus",
		"streak-keeper",
		"charge-drain",
		"thief",
		"top-thief",
		"reveal-players",
		"switch",
		"jinx",
		"copycat",
		"bounty",
	];

	for (const powerup of powerups) {
		assert.ok(
			mindgraphHtml.includes(`data-mindgraph-powerup="${powerup}"`),
			`Missing ${powerup} control`,
		);
		assert.ok(mindgraphScript.includes(`"${powerup}"`), `Missing ${powerup} handling`);
	}
	assert.match(
		mindgraphScript,
		/message\.scrambledPlayerIds\?\.includes\(partyPlayerId\)[\s\S]*scrambleOrder\.map\(\(position\) => originalAnswers\[position\]\)[\s\S]*scrambleOrder\.map\(\(position\) => originalOrder\[position\]\)/,
	);
	assert.match(
		serverScript,
		/const scrambledPlayerIds = partType === "written"\s*\?\s*\[\]\s*:\s*getScrambledPlayerIds\(room\);[\s\S]*decrementScrambleTurns\(room, scrambledPlayerIds\);/,
	);
	assert.match(mindgraphScript, /function submitMindgraphCaptcha\(\)/);
	assert.match(mindgraphScript, /function startMindgraphJinx\(\)/);
	assert.match(mindgraphScript, /function renderMindgraphBounties\(\)/);
	assert.match(mindgraphScript, /guestReturnGraphButton\.hidden = !partyController/);
});

test("Mindgraph power announcements and All In behavior match Competition mode", () => {
	const mindgraphScript = fs.readFileSync("mindgraph/mindgraph.js", "utf8");
	const mindgraphCss = fs.readFileSync("mindgraph/mindgraph.css", "utf8");
	const serverScript = fs.readFileSync("server.js", "utf8");

	assert.match(
		mindgraphCss,
		/\.mindgraph-competition-announcement[\s\S]*top: max\(12px, env\(safe-area-inset-top\)\)[\s\S]*z-index: 10001/,
	);
	assert.match(
		mindgraphScript,
		/partyConnection\.on\("powerup-used", \(message\) => \{[\s\S]*showCompetitionAnnouncement\(/,
	);
	assert.match(
		mindgraphScript,
		/function submitMindgraphAllIn\(\)[\s\S]*score <= 0[\s\S]*sendCompetitionAction\("all-in-decision"/,
	);
	assert.match(
		mindgraphScript,
		/function updateCompetitionPanel\(room\)[\s\S]*score <= 0/,
	);
	assert.match(
		mindgraphScript,
		/partyConnection\.on\("all-in-locked"[\s\S]*points if correct, lose all your points if wrong/,
	);
	assert.match(
		serverScript,
		/if \(player\.score <= 0\)[\s\S]*You need points to go All In/,
	);
});

test("Mindgraph multiplayer has immediate feedback and synchronized quiz exit", () => {
	const mindgraphHtml = fs.readFileSync("mindgraph/mindgraph.html", "utf8");
	const mindgraphScript = fs.readFileSync("mindgraph/mindgraph.js", "utf8");
	const serverScript = fs.readFileSync("server.js", "utf8");

	assert.match(mindgraphHtml, /id="singleplayerActions"/);
	assert.match(mindgraphHtml, /id="leaveQuizDialog"/);
	assert.match(mindgraphHtml, /All progress on this quiz will be lost/);
	assert.doesNotMatch(mindgraphHtml, /id="hostRevealButton"|id="hostNextButton"/);
	assert.match(mindgraphScript, /partyConnection\.on\("answer-confirmed"/);
	assert.match(mindgraphScript, /partyConnection\.on\("mindgraph-graph-return"/);
	assert.match(mindgraphScript, /guestSuggestionPanel\.hidden = false/);
	assert.match(serverScript, /type: "mindgraph-graph-return"/);
	assert.match(serverScript, /correct: room\.answers\.get\(player\.id\) === room\.question\.correctIndex/);
	assert.match(mindgraphScript, /const shouldAnimate = nextView\.hidden/);
	assert.match(
		mindgraphScript,
		/playMindgraphSound\("break"\);[\s\S]*playMindgraphSound\("popupOpen"\);/,
	);
});

test("party written practice accepts guest answers and keeps the host display read-only", () => {
	const mindgraphHtml = fs.readFileSync("mindgraph/mindgraph.html", "utf8");
	const mindgraphScript = fs.readFileSync("mindgraph/mindgraph.js", "utf8");
	const quizScript = fs.readFileSync("js/quiz.js", "utf8");
	const serverScript = fs.readFileSync("server.js", "utf8");

	assert.ok(
		mindgraphHtml.indexOf("js/multi-part.js") <
			mindgraphHtml.indexOf("./mindgraph.js"),
	);
	assert.match(
		mindgraphScript,
		/function submitPartyWrittenAnswer\([\s\S]*?writtenResponse: response[\s\S]*?(?=\n\tfunction renderPartyQuestion)/,
	);
	assert.doesNotMatch(
		mindgraphScript,
		/function submitPartyWrittenAnswer\([\s\S]*?partyQuestion\.correctIndex[\s\S]*?(?=\n\tfunction renderPartyQuestion)/,
	);
	assert.match(mindgraphScript, /writtenWrap\.hidden = !isWritten \|\| partyHost/);
	assert.match(mindgraphScript, /getPartHint\(writtenPart\)/);
	assert.match(
		mindgraphScript,
		/elements\.guestPartyAnswers\s*\.querySelectorAll\("textarea, button"\)[\s\S]*Response locked\./,
	);
	assert.match(
		mindgraphScript,
		/if \(!partyQuestion \|\| partyQuestionAnswered \|\| partyQuestionRevealed\) return;/,
	);
	assert.match(
		mindgraphScript,
		/if \(partyQuestion\?\.partType !== "written"\) \{\s*partyAdvanceTimer = window\.setTimeout/,
	);
	assert.match(
		mindgraphScript,
		/elements\.nextQuestionButton\.hidden = !isMindgraphController\(\);[\s\S]*elements\.nextQuestionButton\.disabled = false;/,
	);
	assert.match(mindgraphHtml, /id="guestWrittenHintButton"/);
	assert.match(mindgraphHtml, /id="guestAdvanceButton"/);
	assert.match(mindgraphHtml, /id="guestWrittenDraftList"/);
	assert.match(mindgraphHtml, /id="partyWrittenDraftList"/);
	assert.match(mindgraphScript, /type: "written-draft"/);
	assert.match(
		mindgraphScript,
		/function renderMindgraphWrittenDrafts\(\)[\s\S]*renderMindgraphWrittenDraftList\(elements\.partyWrittenDraftList\)[\s\S]*renderMindgraphWrittenDraftList\(elements\.guestWrittenDraftList\)/,
	);
	assert.match(
		mindgraphScript,
		/partyConnection\.on\("written-draft", \(message\) =>[\s\S]*updateMindgraphWrittenDraft\(message\)/,
	);
	assert.match(
		mindgraphScript,
		/textarea\.addEventListener\("input", \(\) => \{\s*queueMindgraphWrittenDraft\(textarea\.value\)/,
	);
	assert.match(
		mindgraphScript,
		/const fullQuestionDisplay = partyHost;[\s\S]*if \(fullQuestionDisplay\)/,
	);
	assert.match(
		mindgraphScript,
		/function advanceMindgraphPartyQuestion\(\)[\s\S]*sendCompetitionAction\("mindgraph-next"/,
	);
	assert.match(mindgraphScript, /const textarea = document\.createElement\("textarea"\)/);
	assert.match(
		mindgraphScript,
		/partyController = room\.hostDisplayPlayerId === partyPlayerId/,
	);
	assert.match(mindgraphScript, /function isMindgraphController\(\)/);
	assert.match(
		mindgraphScript,
		/room\.players\?\.filter\([\s\S]*!\(room\.hostDisplay && player\.host\)/,
	);
	assert.match(serverScript, /partType === "written"[\s\S]*validWrittenPart/);
	assert.match(serverScript, /writtenPoints[\s\S]*writtenResponse/);
	assert.match(serverScript, /case "written-draft"/);
	assert.match(quizScript, /queueNetworkWrittenDraft\(input\.value\)/);
	assert.match(quizScript, /party-multipart-live-responses/);
	assert.match(serverScript, /correctAnswer: room\.question\.writtenPart\.answer/);
});

test("the host display shows full answer text while player controllers use letter choices", () => {
	const mindgraphScript = fs.readFileSync("mindgraph/mindgraph.js", "utf8");

	assert.match(
		mindgraphScript,
		/const fullQuestionDisplay = partyHost;[\s\S]*const target = fullQuestionDisplay\s*\?\s*elements\.practiceView\s*:\s*elements\.guestPartyQuestion/,
	);
	assert.match(
		mindgraphScript,
		/button\.textContent = `\$\{String\.fromCharCode\(65 \+ index\)\}\. \$\{answer\}`/,
	);
	assert.match(
		mindgraphScript,
		/button\.textContent = String\.fromCharCode\(65 \+ index\);/,
	);
});

test("Mindgraph title elements orbit and multiplayer music stays off for guests", () => {
	const mindgraphScript = fs.readFileSync("mindgraph/mindgraph.js", "utf8");
	const mindgraphCss = fs.readFileSync("mindgraph/mindgraph.css", "utf8");

	assert.match(mindgraphCss, /animation: title-constellation-spin/);
	assert.match(mindgraphCss, /animation: title-node-orbit/);
	assert.match(mindgraphCss, /@keyframes title-node-orbit[\s\S]*translateX\(42px\)/);
	assert.match(
		mindgraphScript,
		/function partyMusicSuppressed\(\)[\s\S]*partyMode && !partyHost/,
	);
	assert.match(
		mindgraphScript,
		/hostMindgraphButton[\s\S]*playMindgraphSound\("popupOpen"\)/,
	);
	assert.match(
		mindgraphScript,
		/joinMindgraphButton[\s\S]*playMindgraphSound\("popupOpen"\)/,
	);
});

test("Mindgraph developer tools and quiz music rotation are available", () => {
	const mindgraphHtml = fs.readFileSync("mindgraph/mindgraph.html", "utf8");
	const mindgraphScript = fs.readFileSync("mindgraph/mindgraph.js", "utf8");
	const devMenuHtml = fs.readFileSync("dev-menu.html", "utf8");
	const devMenuScript = fs.readFileSync("js/dev-menu.js", "utf8");

	assert.match(mindgraphHtml, /js\/dev\.js/);
	assert.match(devMenuHtml, /data-dev-page="mindgraph"/);
	assert.match(devMenuHtml, /id="devMindgraphUnlockFinal"/);
	assert.match(devMenuHtml, /id="devMindgraphPreviewCompletion"/);
	assert.match(devMenuHtml, /id="devMindgraphDeleteJourneys"/);
	assert.match(devMenuHtml, /id="devMindgraphCompleteDay"/);
	assert.match(devMenuScript, /mindgraph-preview-completion/);
	assert.match(devMenuScript, /mindgraph-complete-day/);
	assert.match(
		mindgraphScript,
		/action === "mindgraph-preview-completion"[\s\S]*?showFinalCompletion\(\{ score: 8, maxScore: 10 \}\)/,
	);
	assert.match(mindgraphScript, /mindgraphQuizMusic\.volume = 0\.45/);
	assert.match(mindgraphScript, /: "rotation"/);
	assert.doesNotMatch(mindgraphScript, /graphMusic\.volume\s*=/);
	assert.match(mindgraphHtml, /id="mindgraphMusicToggle"/);
});

test("Cloud Computing is archived and quiz choices can scroll on short screens", () => {
	const indexHtml = fs.readFileSync("index.html", "utf8");
	const titleCss = fs.readFileSync("css/title.css", "utf8");

	assert.doesNotMatch(
		indexHtml.match(/<section class="menu" aria-label="Quiz courses page 1">[\s\S]*?<\/section>/)?.[0] || "",
		/data-course="CloudComp"/,
	);
	assert.match(
		indexHtml.match(/<div class="archived-courses-grid">[\s\S]*?<\/div>/)?.[0] || "",
		/data-course="CloudComp"/,
	);
	assert.match(titleCss, /\.quiz-options[\s\S]*?overflow-y: auto/);
	assert.match(titleCss, /\.quiz-menu[\s\S]*?max-height: calc\(100dvh - 24px\)/);
});

test("the graph menu can host an invite lobby and the title screen shows earned stars", () => {
	const mindgraphScript = fs.readFileSync("mindgraph/mindgraph.js", "utf8");
	const mindgraphHtml = fs.readFileSync("mindgraph/mindgraph.html", "utf8");

	assert.match(
		mindgraphHtml,
		/id="invitePlayersButton"[\s\S]*?>\s*Invite players/,
	);
	assert.doesNotMatch(mindgraphHtml, /id="joinGraphSessionButton"/);
	assert.match(
		mindgraphScript,
		/function openGraphInviteLobby\(\)[\s\S]*openGraphPartyDialog\(\)[\s\S]*partyUsesCurrentJourney = true;[\s\S]*hostMindgraphSession\(\)/,
	);
	assert.match(
		mindgraphScript,
		/invitePlayersButton\.addEventListener\("click", openGraphInviteLobby\)/,
	);
	assert.match(
		mindgraphScript,
		/function openGraphPartyDialog\(\)[\s\S]*graphPartyDialog\.showModal\(\)/,
	);
	assert.match(
		fs.readFileSync("mindgraph/mindgraph.css", "utf8"),
		/\.mindgraph-party-dialog\s*\{[^}]*animation: mindgraph-party-dialog-enter 110ms/,
	);
	const graphInviteFlow = mindgraphScript.match(
		/function openGraphInviteLobby\(\)[\s\S]*?\n\t\}/,
	)[0];
	assert.doesNotMatch(graphInviteFlow, /journeyScreen\.hidden = true/);
	assert.match(
		mindgraphScript,
		/partyUsesCurrentJourney && currentJourney[\s\S]*syncPartyState\("graph"\);[\s\S]*syncPartyProgress\(\)/,
	);
	assert.match(
		mindgraphScript,
		/completedTopicIds: data\.days[\s\S]*?\.map\(\(topic\) => topic\.id\)/,
	);
	assert.match(
		mindgraphScript,
		/function applyHostMindgraphProgress\(room\)[\s\S]*?currentJourney\.topicProgress\[topic\.id\][\s\S]*?renderGraph\(\)/,
	);
	assert.match(mindgraphHtml, /id="mindgraphGoldStars"/);
	assert.match(mindgraphScript, /const goldStarsCookie = "quizHubMindgraphGoldStars"/);
	assert.match(
		mindgraphScript,
		/function addMindgraphGoldStar\(\)[\s\S]*?Max-Age=315360000; Path=\/; SameSite=Lax/,
	);
});

test("completing the final practice awards a star and opens the animated building screen", () => {
	const mindgraphScript = fs.readFileSync("mindgraph/mindgraph.js", "utf8");
	const mindgraphCss = fs.readFileSync("mindgraph/mindgraph.css", "utf8");
	const mindgraphHtml = fs.readFileSync("mindgraph/mindgraph.html", "utf8");

	assert.match(mindgraphScript, /addMindgraphGoldStar\(\);\s*showFinalResults\(\)/);
	assert.match(
		mindgraphScript,
		/function showFinalCompletion\(progress = currentJourney\.finalProgress\)[\s\S]*?completionView\.classList\.add\("visible"\)/,
	);
	assert.match(mindgraphHtml, /NOW GO AND DEFEAT THE FINAL EXAM/);
	assert.match(
		mindgraphHtml,
		/id="returnToMindgraphTitleButton"[\s\S]*?>\s*Return to title/,
	);
	assert.match(mindgraphHtml, /class="final-building"[\s\S]*?<svg/);
	assert.match(mindgraphHtml, /Lakehead/);
	assert.match(mindgraphHtml, /Barrie STEM Hub/);
	assert.doesNotMatch(mindgraphHtml, /MINDGRAPH INSTITUTE/);
	assert.match(mindgraphHtml, /M25 62h590v254H25Z/);
	assert.match(
		mindgraphCss,
		/\.final-completion\.visible \.final-building[\s\S]*?final-building-rise/,
	);
});
