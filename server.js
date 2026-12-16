"use strict";

const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const {
  randomUUID,
  randomInt,
  randomBytes,
  scryptSync,
  timingSafeEqual
} = require("node:crypto");
const { WebSocket, WebSocketServer } = require("ws");
const {
  formulas: formulaReviewFormulas,
  questionsPerFormula: formulaReviewQuestionsPerFormula
} = require("./js/formula-review-bank.js");
const mixedStudy = require("./js/mixed-study.js");
const multiPart = require("./js/multi-part.js");

const root = __dirname;
const port = Number.parseInt(process.env.PORT || "8080", 10);
const roomCodeAlphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ";
const roomLifetimeMs = 2 * 60 * 60 * 1000;
const playerHandoffGraceMs = 60 * 1000;
const maxRoomPlayers = 50;
const maxQuizQuestions = 5000;
const formulaReviewFormulaIds = new Set(formulaReviewFormulas.map((formula) => formula.id));
const formulaReviewFullRoundCount = formulaReviewFormulas.reduce(
  (count, formula) => count + 1 + formula.symbols.length + formula.questions.length,
  0
);
const formulaReviewQuestionsOnlyRoundCount =
  formulaReviewFormulas.length * formulaReviewQuestionsPerFormula;
const testCaptchaTimeoutMs =
  process.env.NODE_ENV === "test"
    ? Number(process.env.QUIZHUB_TEST_CAPTCHA_TIMEOUT_MS)
    : NaN;
const competitionCaptchaTimeoutMs =
  Number.isSafeInteger(testCaptchaTimeoutMs) && testCaptchaTimeoutMs >= 1
    ? testCaptchaTimeoutMs
    : 30_000;
const mimeTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".mp3": "audio/mpeg",
  ".ogg": "audio/ogg",
  ".otf": "font/otf",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".wav": "audio/wav",
  ".wasm": "application/wasm"
};
const rooms = new Map();
const presenceSessions = new Map();
const presenceLifetimeMs = 90_000;
const quizThemes = new Set(["default", "quizhub", "ai-model", "blended"]);
const netHubDataDirectory = process.env.QUIZHUB_DATA_DIR || path.join(root, "data");
const netHubDatabasePath = path.join(netHubDataDirectory, "nethub.json");
const netHubSessions = new Map();
let netHubMutationQueue = Promise.resolve();
const netHubLoginFailures = new Map();
const netHubPinSaltBytes = 16;
const netHubPinHashBytes = 64;
const netHubLoginWindowMs = 15 * 60 * 1000;
const netHubMaxLoginFailures = 5;
const netHubMaxRequestBytes = 16 * 1024 * 1024;
const netHubMaxMusicBytes = 10 * 1024 * 1024;
const netHubMaxQuestions = 250;
const netHubMusicTracks = new Set([
  "default", "BonusTrack", "Practice1", "BinaryQuiz2", "Practice2", "CompArch", "CloudComp",
  "DataSci", "StatisticPractice", "DataSciLautest", "SoftEngi", "CompGFX",
  "CompGFXLautest", "SocIndi", "NetHubBonus1", "NetHubBonus2",
  "NetHubBonus3", "NetHubBonus4", "NetHubBonus5", "NetHubBonus6",
  "NetHubBonus7", "NetHubBonus8", "NetHubBonus9", "NetHubBonus10", "NetHubBonus11"
]);

function validateNetHubDatabase(database) {
  if (!database || !Array.isArray(database.users) || !Array.isArray(database.quizzes)) {
    throw new Error("The NetHub database has an invalid format.");
  }
  return database;
}

function readLocalNetHubDatabase() {
  if (!fs.existsSync(netHubDatabasePath)) return { users: [], quizzes: [] };
  return validateNetHubDatabase(JSON.parse(fs.readFileSync(netHubDatabasePath, "utf8")));
}

async function readNetHubDatabase() {
  return readLocalNetHubDatabase();
}

async function writeNetHubDatabase(database) {
  fs.mkdirSync(netHubDataDirectory, { recursive: true });
  const temporaryPath = `${netHubDatabasePath}.${randomUUID()}.tmp`;
  fs.writeFileSync(temporaryPath, JSON.stringify(database), { mode: 0o600 });
  fs.renameSync(temporaryPath, netHubDatabasePath);
}

function netHubJson(response, status, payload) {
  response.writeHead(status, {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Cache-Control": "no-store",
    "Content-Type": "application/json; charset=utf-8",
    "X-Content-Type-Options": "nosniff"
  });
  response.end(status === 204 ? undefined : JSON.stringify(payload));
}

function readNetHubRequestBody(request) {
  return new Promise((resolve, reject) => {
    let body = "";
    let tooLarge = false;
    request.on("data", (chunk) => {
      if (tooLarge) return;
      body += chunk.toString();
      if (body.length > netHubMaxRequestBytes) {
        tooLarge = true;
        body = "";
      }
    });
    request.on("error", reject);
    request.on("end", () => {
      if (tooLarge) {
        reject(Object.assign(new Error("Request body is too large."), { status: 413 }));
        return;
      }
      try {
        resolve(JSON.parse(body || "{}"));
      } catch {
        reject(Object.assign(new Error("Request body must be valid JSON."), { status: 400 }));
      }
    });
  });
}

function cleanNetHubQuestion(question, index) {
  if (!question || typeof question !== "object" || Array.isArray(question)) {
    throw Object.assign(new Error(`Question ${index + 1} must be an object.`), { status: 400 });
  }
  const prompt = typeof question.q === "string" ? question.q.trim() : "";
  const answers = question.a;
  if (!prompt || prompt.length > 1200) {
    throw Object.assign(new Error(`Question ${index + 1} needs text (up to 1,200 characters).`), { status: 400 });
  }
  if (!Array.isArray(answers) || answers.length < 2 || answers.length > 4 ||
      !answers.every((answer) => typeof answer === "string" && answer.trim() && answer.length <= 300)) {
    throw Object.assign(new Error(`Question ${index + 1} must have 2–4 answer choices, each up to 300 characters.`), { status: 400 });
  }
  if (!Number.isInteger(question.c) || question.c < 0 || question.c >= answers.length) {
    throw Object.assign(new Error(`Question ${index + 1} has an invalid correct-answer index.`), { status: 400 });
  }
  const cleanQuestion = {
    q: prompt,
    a: answers.map((answer) => answer.trim()),
    c: question.c
  };
  for (const imageKey of ["i", "image"]) {
    if (question[imageKey] === undefined) continue;
    const image = typeof question[imageKey] === "string" ? question[imageKey].trim() : "";
    let imageUrl;
    try {
      imageUrl = new URL(image, "https://quizhub.invalid");
    } catch {
      imageUrl = null;
    }
    if (!image || image.length > 2048 || !["http:", "https:"].includes(imageUrl?.protocol)) {
      throw Object.assign(new Error(`Question ${index + 1} has an invalid image URL.`), { status: 400 });
    }
    cleanQuestion[imageKey] = image;
  }
  if (question.interaction !== undefined) {
    const interaction = question.interaction;
    if (!interaction || typeof interaction !== "object" || Array.isArray(interaction)) {
      throw Object.assign(new Error(`Question ${index + 1} has invalid interaction data.`), { status: 400 });
    }
    if (interaction.type === "mesh-table") {
      const validMeshTable =
        ["vertices", "faces"].includes(interaction.table) &&
        typeof interaction.rowPrefix === "string" &&
        interaction.rowPrefix.length > 0 &&
        interaction.rowPrefix.length <= 8 &&
        Array.isArray(interaction.columnHeaders) &&
        interaction.columnHeaders.length > 0 &&
        interaction.columnHeaders.length <= 8 &&
        interaction.columnHeaders.every(
          (header) => typeof header === "string" && header.trim() && header.length <= 100
        ) &&
        Array.isArray(interaction.correctTable) &&
        interaction.correctTable.length > 0 &&
        interaction.correctTable.length <= 100 &&
        interaction.correctTable.every(
          (row) =>
            Array.isArray(row) &&
            row.length === interaction.columnHeaders.length &&
            row.every(
              (value) => typeof value === "string" && value.trim() && value.length <= 300
            )
        );
      if (!validMeshTable) {
        throw Object.assign(new Error(`Question ${index + 1} has an invalid mesh table.`), { status: 400 });
      }
    }
    cleanQuestion.interaction = interaction;
  }
  return cleanQuestion;
}

function cleanNetHubMusic(music) {
  if (!music || typeof music !== "object" || Array.isArray(music)) {
    throw Object.assign(new Error("Choose a valid quiz music track."), { status: 400 });
  }
  if (music.upload !== undefined) {
    const upload = music.upload;
    if (!upload || typeof upload !== "object" || Array.isArray(upload) ||
        typeof upload.name !== "string" || !upload.name.trim() || upload.name.length > 120) {
      throw Object.assign(new Error("The uploaded music file has invalid metadata."), { status: 400 });
    }
    const extension = upload.name.toLowerCase().split(".").pop();
    const match = typeof upload.data === "string"
      ? upload.data.match(/^data:(audio\/(?:mpeg|wav));base64,([A-Za-z0-9+/]*={0,2})$/)
      : null;
    if (!match || match[1] !== upload.type ||
        (match[1] === "audio/mpeg" && extension !== "mp3") ||
        (match[1] === "audio/wav" && extension !== "wav")) {
      throw Object.assign(new Error("Upload a valid MP3 or WAV audio file."), { status: 400 });
    }
    const audio = Buffer.from(match[2], "base64");
    const isWav = match[1] === "audio/wav" &&
      audio.length >= 12 &&
      audio.toString("ascii", 0, 4) === "RIFF" &&
      audio.toString("ascii", 8, 12) === "WAVE";
    const isMp3 = match[1] === "audio/mpeg" &&
      audio.length >= 2 &&
      (audio.toString("ascii", 0, 3) === "ID3" ||
        (audio[0] === 0xff && (audio[1] & 0xe0) === 0xe0));
    if (audio.length > netHubMaxMusicBytes) {
      throw Object.assign(new Error("Quiz music must be no larger than 10 MB."), { status: 400 });
    }
    if (!audio.length || (!isWav && !isMp3)) {
      throw Object.assign(new Error("Upload a valid MP3 or WAV audio file."), { status: 400 });
    }
    return {
      upload: {
        name: upload.name.trim(),
        type: match[1],
        data: `data:${match[1]};base64,${audio.toString("base64")}`
      }
    };
  }
  if (typeof music.track !== "string" || !netHubMusicTracks.has(music.track)) {
    throw Object.assign(new Error("Choose a valid quiz music track."), { status: 400 });
  }
  return { track: music.track };
}

function cleanNetHubQuiz(payload) {
  const title = typeof payload?.title === "string" ? payload.title.trim() : "";
  const courseName = typeof payload?.courseName === "string" ? payload.courseName.trim() : "";
  const courseKey = typeof payload?.courseKey === "string" ? payload.courseKey.trim() : "";
  const theme = payload?.theme;
  if (!title || title.length > 64 || !courseName || courseName.length > 64 ||
      !/^[A-Za-z0-9_-]{1,48}$/.test(courseKey)) {
    throw Object.assign(new Error("Enter a quiz title and course name (up to 64 characters)."), { status: 400 });
  }
  if (!quizThemes.has(theme)) {
    throw Object.assign(new Error("Choose a valid quiz theme."), { status: 400 });
  }
  if (!Array.isArray(payload.questions) || payload.questions.length < 1 ||
      payload.questions.length > netHubMaxQuestions) {
    throw Object.assign(new Error(`A quiz must contain 1–${netHubMaxQuestions} questions.`), { status: 400 });
  }
  const cleanQuiz = {
    title,
    courseName,
    courseKey,
    theme,
    allowShortAnswer: payload.allowShortAnswer === true,
    questions: payload.questions.map(cleanNetHubQuestion)
  };
  if (payload.music !== undefined) cleanQuiz.music = cleanNetHubMusic(payload.music);
  return cleanQuiz;
}

function netHubQuizSummary(quiz, users) {
  const owner = users.find((user) => user.id === quiz.ownerId);
  return {
    id: quiz.id,
    title: quiz.title,
    courseName: quiz.courseName,
    courseKey: quiz.courseKey,
    theme: quiz.theme,
    allowShortAnswer: quiz.allowShortAnswer,
    questionCount: quiz.questions.length,
    author: owner?.username || "QuizHub user",
    createdAt: quiz.createdAt,
    updatedAt: quiz.updatedAt
  };
}

function netHubAuthorizedUser(request, database) {
  const authorization = request.headers.authorization || "";
  const token = authorization.startsWith("Bearer ") ? authorization.slice(7) : "";
  const userId = netHubSessions.get(token);
  return userId ? database.users.find((user) => user.id === userId) || null : null;
}

function hashNetHubPin(pin, salt = randomBytes(netHubPinSaltBytes)) {
  return {
    salt: salt.toString("hex"),
    hash: scryptSync(pin, salt, netHubPinHashBytes).toString("hex")
  };
}

function verifyNetHubPin(pin, user) {
  const salt = Buffer.from(user.pinSalt, "hex");
  const expected = Buffer.from(user.pinHash, "hex");
  if (salt.length !== netHubPinSaltBytes || expected.length !== netHubPinHashBytes) return false;
  const actual = scryptSync(pin, salt, netHubPinHashBytes);
  return timingSafeEqual(actual, expected);
}

function cleanNetHubUsername(value) {
  const username = typeof value === "string" ? value.trim() : "";
  if (!/^[A-Za-z0-9_-]{3,20}$/.test(username)) {
    throw Object.assign(new Error("Username must be 3–20 letters, numbers, underscores, or hyphens."), { status: 400 });
  }
  return username;
}

async function serveNetHub(request, response) {
  const url = new URL(request.url, "http://localhost");
  if (request.method === "OPTIONS") {
    netHubJson(response, 204, {});
    return;
  }
  try {
    if (request.method === "GET" && url.pathname === "/api/nethub/healthz") {
      readLocalNetHubDatabase();
      netHubJson(response, 200, { status: "ok", netHub: true });
      return;
    }
    let database = await readNetHubDatabase();
    const quizPath = url.pathname.match(/^\/api\/nethub\/quizzes(?:\/([0-9a-f-]{36}))?$/i);
    if (request.method === "GET" && url.pathname === "/api/nethub/quizzes") {
      netHubJson(response, 200, {
        quizzes: database.quizzes
          .slice()
          .sort((left, right) => right.createdAt.localeCompare(left.createdAt))
          .map((quiz) => netHubQuizSummary(quiz, database.users))
      });
      return;
    }
    if (request.method === "GET" && quizPath?.[1]) {
      const quiz = database.quizzes.find((item) => item.id === quizPath[1]);
      if (!quiz) {
        netHubJson(response, 404, { error: "Quiz not found." });
        return;
      }
      netHubJson(response, 200, {
        quiz: { ...netHubQuizSummary(quiz, database.users), questions: quiz.questions, music: quiz.music }
      });
      return;
    }
    if (request.method === "POST" && url.pathname === "/api/nethub/auth") {
      const payload = await readNetHubRequestBody(request);
      database = await readNetHubDatabase();
      const username = cleanNetHubUsername(payload.username);
      const pin = typeof payload.pin === "string" ? payload.pin : "";
      if (!/^\d{4}$/.test(pin)) {
        netHubJson(response, 400, { error: "Password must be exactly four digits." });
        return;
      }
      const normalizedUsername = username.toLocaleLowerCase("en");
      const rateKey = `${request.socket.remoteAddress || "unknown"}:${normalizedUsername}`;
      const attempts = netHubLoginFailures.get(rateKey);
      if (attempts && attempts.expiresAt > Date.now() && attempts.count >= netHubMaxLoginFailures) {
        netHubJson(response, 429, { error: "Too many incorrect passwords. Try again in 15 minutes." });
        return;
      }
      const existing = database.users.find((user) => user.normalizedUsername === normalizedUsername);
      let user = existing;
      let created = false;
      if (existing) {
        if (!verifyNetHubPin(pin, existing)) {
          const current = attempts && attempts.expiresAt > Date.now()
            ? attempts
            : { count: 0, expiresAt: Date.now() + netHubLoginWindowMs };
          current.count++;
          netHubLoginFailures.set(rateKey, current);
          netHubJson(response, 401, { error: "Username or 4-digit password is incorrect." });
          return;
        }
      } else {
        const pinHash = hashNetHubPin(pin);
        user = {
          id: randomUUID(),
          username,
          normalizedUsername,
          pinSalt: pinHash.salt,
          pinHash: pinHash.hash,
          createdAt: new Date().toISOString()
        };
        database.users.push(user);
        await writeNetHubDatabase(database);
        created = true;
      }
      netHubLoginFailures.delete(rateKey);
      const token = randomBytes(32).toString("base64url");
      netHubSessions.set(token, user.id);
      netHubJson(response, 200, { token, username: user.username, created });
      return;
    }
    if (request.method === "POST" && url.pathname === "/api/nethub/logout") {
      const token = (request.headers.authorization || "").replace(/^Bearer /, "");
      if (token) netHubSessions.delete(token);
      netHubJson(response, 200, { signedOut: true });
      return;
    }
    const user = netHubAuthorizedUser(request, database);
    if (request.method === "GET" && url.pathname === "/api/nethub/mine") {
      if (!user) {
        netHubJson(response, 401, { error: "Sign in to view your uploads." });
        return;
      }
      netHubJson(response, 200, {
        quizzes: database.quizzes
          .filter((quiz) => quiz.ownerId === user.id)
          .map((quiz) => ({
            ...netHubQuizSummary(quiz, database.users),
            questions: quiz.questions,
            music: quiz.music
          }))
      });
      return;
    }
    if ((request.method === "POST" && url.pathname === "/api/nethub/quizzes") ||
        (["PUT", "DELETE"].includes(request.method) && quizPath?.[1])) {
      if (!user) {
        netHubJson(response, 401, { error: "Sign in to manage your uploads." });
        return;
      }
      if (request.method === "DELETE") {
        const index = database.quizzes.findIndex((quiz) => quiz.id === quizPath[1]);
        if (index === -1) {
          netHubJson(response, 404, { error: "Quiz not found." });
          return;
        }
        if (database.quizzes[index].ownerId !== user.id) {
          netHubJson(response, 403, { error: "You can only delete your own quizzes." });
          return;
        }
        database.quizzes.splice(index, 1);
        await writeNetHubDatabase(database);
        netHubJson(response, 200, { deleted: true });
        return;
      }
      const payload = await readNetHubRequestBody(request);
      database = await readNetHubDatabase();
      const cleanQuiz = cleanNetHubQuiz(payload);
      if (request.method === "PUT") {
        const quiz = database.quizzes.find((item) => item.id === quizPath[1]);
        if (!quiz) {
          netHubJson(response, 404, { error: "Quiz not found." });
          return;
        }
        if (quiz.ownerId !== user.id) {
          netHubJson(response, 403, { error: "You can only edit your own quizzes." });
          return;
        }
        Object.assign(quiz, cleanQuiz, { updatedAt: new Date().toISOString() });
        await writeNetHubDatabase(database);
        netHubJson(response, 200, { quiz: netHubQuizSummary(quiz, database.users) });
        return;
      }
      const quiz = {
        id: randomUUID(),
        ownerId: user.id,
        ...cleanQuiz,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      database.quizzes.push(quiz);
      await writeNetHubDatabase(database);
      netHubJson(response, 201, { quiz: netHubQuizSummary(quiz, database.users) });
      return;
    }
    netHubJson(response, 404, { error: "NetHub endpoint not found." });
  } catch (error) {
    const status = Number.isInteger(error.status) ? error.status : 500;
    if (status === 500) console.error("NetHub request failed:", error);
    netHubJson(response, status, {
      error: status === 500 ? "NetHub is temporarily unavailable." : error.message
    });
  }
}

function removeExpiredPresenceSessions(now = Date.now()) {
  for (const [sessionId, lastSeen] of presenceSessions) {
    if (now - lastSeen >= presenceLifetimeMs) presenceSessions.delete(sessionId);
  }
}

function queueNetHubMutation(request, response) {
  netHubMutationQueue = netHubMutationQueue
    .then(() => serveNetHub(request, response))
    .catch((error) => {
      console.error("NetHub mutation queue failed:", error);
      if (!response.headersSent) {
        netHubJson(response, 500, { error: "NetHub is temporarily unavailable." });
      }
    });
  return netHubMutationQueue;
}

const presenceCleanupTimer = setInterval(removeExpiredPresenceSessions, 30_000);
presenceCleanupTimer.unref();

function presenceResponse(response, status, body) {
  response.writeHead(status, {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, DELETE, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Cache-Control": "no-store",
    "Content-Type": "application/json; charset=utf-8"
  });
  response.end(body === null ? undefined : JSON.stringify(body));
}

function servePresence(request, response) {
  if (request.method === "OPTIONS") {
    presenceResponse(response, 204, null);
    return;
  }
  if (request.method === "GET") {
    removeExpiredPresenceSessions();
    presenceResponse(response, 200, { activeSessions: presenceSessions.size });
    return;
  }
  if (request.method !== "POST" && request.method !== "DELETE") {
    response.writeHead(405, { Allow: "GET, POST, DELETE, OPTIONS" }).end("Method not allowed");
    return;
  }

  let requestBody = "";
  let bodyTooLarge = false;
  request.on("data", (chunk) => {
    requestBody += chunk.toString();
    if (requestBody.length > 1024) {
      bodyTooLarge = true;
      requestBody = "";
    }
  });
  request.on("end", () => {
    if (bodyTooLarge) {
      presenceResponse(response, 413, { error: "Request body is too large." });
      return;
    }
    let payload;
    try {
      payload = JSON.parse(requestBody);
    } catch {
      presenceResponse(response, 400, { error: "Invalid JSON body." });
      return;
    }
    if (
      !payload ||
      typeof payload.sessionId !== "string" ||
      !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(payload.sessionId)
    ) {
      presenceResponse(response, 400, { error: "A valid anonymous session ID is required." });
      return;
    }
    if (request.method === "POST") {
      presenceSessions.set(payload.sessionId, Date.now());
    } else {
      presenceSessions.delete(payload.sessionId);
    }
    removeExpiredPresenceSessions();
    presenceResponse(response, 200, { activeSessions: presenceSessions.size });
  });
}

function send(socket, message) {
  if (socket.readyState === WebSocket.OPEN) socket.send(JSON.stringify(message));
}

function publicRoom(room) {
  return {
    code: room.code,
    capacity: room.capacity,
    stage: room.stage,
    excludedQuizzesEnabled: room.excludedQuizzesEnabled === true,
    hostDisplay: room.hostDisplay,
    hostDisplayPlayerId: room.hostDisplayPlayerId,
    partyOptions: room.partyOptions,
    category: room.category,
    quiz: room.quiz,
    mindgraphMode: room.mindgraphMode === true,
    netHubQuizId: room.netHubQuizId,
    quizTheme: room.quizTheme,
    mixedSources: room.mixedSources,
    quizConfig: room.quizConfig,
    mindgraphState: room.mindgraphState,
    mindgraphProgress: Object.fromEntries(room.mindgraphProgress || []),
    mindgraphSuggestions: [...(room.mindgraphSuggestions || [])],
    question: room.question && {
      questionNumber: room.question.questionNumber,
      questionIndex: room.question.questionIndex,
      answerOrder: room.question.answerOrder,
      ...(Number.isInteger(room.question.partIndex)
        ? {
            partIndex: room.question.partIndex,
            partType: room.question.partType
          }

        : {}),
      presentation: room.question.presentation || "multiple-choice",
      ...(room.question.presentation === "word-match"
        ? { wordMatchAnswerCount: room.question.wordMatchAnswerCount }
        : {}),
      ...(room.question.scrambledPlayerIds
        ? { scrambledPlayerIds: room.question.scrambledPlayerIds }
        : {}),
      ...(room.question.partType === "written"
        ? {
            writtenDrafts: [...(room.writtenDrafts || new Map())].map(
              ([playerId, text]) => ({
                playerId,
                playerName: room.players.get(playerId)?.name || "Player",
                text,
                locked: room.answers?.has(playerId) === true
              })
            )
          }
        : {}),
      ...(room.question.procedural ? {
        procedural: true,
        prompt: room.question.prompt,
        challenge: room.question.challenge,
        badge: room.question.badge,
        answerKind: room.question.answerKind,
        ...(room.question.options ? { options: room.question.options } : {}),
        ...(room.question.tolerance !== undefined ? { tolerance: room.question.tolerance } : {}),
        ...(room.question.displayBits ? { displayBits: room.question.displayBits } : {})
      } : {})
    },
    answersLocked: room.question?.procedural || room.partyOptions?.showLockedAnswers ||
      room.revealPlayersUsed || room.reveal ? room.answersLocked : [],
    revealPlayersActive: room.revealPlayersUsed === true,
    topThiefPlayerId: room.topThiefPlayerId || null,
    revealedAnsweredPlayers: room.revealPlayersUsed
      ? getAnsweredPlayers(room)
      : [],
    allInLocked: [...(room.allInDecisions || new Map()).keys()],
    iceyPlayerIds: [...(room.iceyPlayerIds || new Set())],
    jinxPlayerIds: [...(room.jinxPlayerIds || new Set())],
    captchaPlayerIds: [...(room.captchaPlayerIds || new Set())],
    captchaDeadlines: [...(room.captchaDeadlines || new Map()).entries()],
    switchRequests: [...(room.switchRequests || new Map()).entries()].map(([playerId, targetPlayerId]) => ({
      playerId,
      targetPlayerId
    })),
    copycatPlayerIds: [...(room.copycatRequests || new Set())],
    bounties: (room.bounties || []).map((bounty) => ({
      id: bounty.id,
      playerId: bounty.playerId,
      targetPlayerId: bounty.targetPlayerId,
      prediction: bounty.prediction,
      stake: bounty.stake,
      bets: [...bounty.bets.entries()].map(([bettorId, bet]) => ({
        playerId: bettorId,
        prediction: bet.prediction,
        amount: bet.amount
      }))
    })),
    scrambledPlayers: getActiveScrambles(room),
    activity: [...(room.activity || new Map()).entries()].map(([playerId, status]) => ({ playerId, status })),
    reveal: room.reveal,
    players: [...room.players.values()].map(({ id, name, color, photo, ready, host, score, overallScore, competitionCharge, competitionShield, competitionStreakBonus, competitionStreakKeeper, competitionPowerupsUsed, fakePlayer, socket }) => ({
      id, name, color, photo, ready, host, score, overallScore,
      competitionCharge: competitionCharge || 0,
      competitionShield: competitionShield === true,
      competitionStreakBonus: competitionStreakBonus === true,
      competitionStreakKeeper: competitionStreakKeeper === true,
      competitionPowerupsUsed: competitionPowerupsUsed || 0,
      fakePlayer: fakePlayer === true,
      connected: socket?.readyState === WebSocket.OPEN
    }))
  };
}

function dataSafeTopic(topicId, topicTitle) {
  if (typeof topicId !== "string" || topicId.length > 64) return null;
  const topicPrefixes = new Set([
    "os-role", "processes", "memory-management", "memory-performance",
    "pipeline-basics", "pipeline-hazards", "dependencies", "branch-ilp",
    "risc-cisc", "load-store", "register-compiler", "risc-pipeline",
    "flynn", "multiprocessor-org", "cache-coherence", "threads-scalability",
    "superscalar", "ilp-dependencies", "ooo-renaming", "speculation"
  ]);
  if (topicPrefixes.has(topicId) || /^day-(?:7|8|9|10|11)-extra-[12]$/.test(topicId)) {
    return {
      title: typeof topicTitle === "string" && topicTitle.trim()
        ? topicTitle.trim().slice(0, 120)
        : topicId
    };
  }
  return null;
}

function broadcast(room, message) {
  const serialized = JSON.stringify(message);
  room.players.forEach((player) => {
    if (player.socket?.readyState === WebSocket.OPEN) player.socket.send(serialized);
  });
}

function broadcastExcept(room, message, excludedPlayerId) {
  const serialized = JSON.stringify(message);
  room.players.forEach((player) => {
    if (player.id !== excludedPlayerId && player.socket?.readyState === WebSocket.OPEN) {
      player.socket.send(serialized);
    }
  });
}

function broadcastRoom(room) {
  broadcast(room, { type: "room-state", room: publicRoom(room) });
}

function allReady(room) {
  return room.players.size >= (room.mindgraphMode ? 1 : 2) && room.players.size <= room.capacity &&
    [...room.players.values()].every((player) =>
      player.ready && (player.fakePlayer || player.socket?.readyState === WebSocket.OPEN)
    );
}

function generateRoomCode() {
  for (let attempt = 0; attempt < 100; attempt++) {
    let code = "";
    for (let index = 0; index < 4; index++) {
      code += roomCodeAlphabet[randomInt(roomCodeAlphabet.length)];
    }
    if (!rooms.has(code)) return code;
  }
  throw new Error("Could not generate an available room code.");
}

function cleanProfile(profile) {
  if (!profile || typeof profile !== "object") throw new TypeError("A player profile is required.");
  const name = typeof profile.name === "string" ? profile.name.trim().slice(0, 24) : "";
  const color = typeof profile.color === "string" && /^#[0-9a-f]{6}$/i.test(profile.color)
    ? profile.color
    : "#4688e8";
  const photo = typeof profile.photo === "string" &&
    /^data:image\/(?:jpeg|gif);base64,[a-z0-9+/=]+$/i.test(profile.photo)
    ? profile.photo
    : "";
  if (!name) throw new TypeError("Enter a player name.");
  if (photo.length > 450_000) throw new TypeError("Player images must be smaller than 330 KB.");
  return { name, color, photo };
}

function normalizePlayerName(name) {
  return name.normalize("NFKC").toLocaleLowerCase();
}

function rememberPlayerScore(room, player) {
  if (player.fakePlayer) return;
  room.playerHistory.set(normalizePlayerName(player.name), {
    score: player.score,
    overallScore: player.overallScore,
    competitionCharge: player.competitionCharge || 0,
    competitionPowerupsUsed: player.competitionPowerupsUsed || 0
  });
}

function resetRoomQuizScores(room) {
  room.topThiefPlayerId = null;
  room.playerHistory.forEach((scores) => {
    scores.score = 0;
    scores.competitionCharge = 0;
    scores.competitionPowerupsUsed = 0;
  });
  room.players.forEach((player) => {
    player.score = 0;
    player.competitionCharge = 0;
    player.competitionShield = false;
    player.competitionStreakBonus = false;
    player.competitionStreakKeeper = false;
    player.competitionPowerupsUsed = 0;
    rememberPlayerScore(room, player);
  });
}

function findPlayer(room, playerId) {
  return typeof playerId === "string" ? room.players.get(playerId) : null;
}

function sendError(socket, message) {
  send(socket, { type: "error", message });
}

function competitionPlayers(room) {
  return [...room.players.values()].filter(
    (member) => !(room.hostDisplay && member.host)
  );
}

function getCompetitionRankPoints(room) {
  const contestants = competitionPlayers(room).filter((member) => !member.fakePlayer);
  const contestantIds = new Set(contestants.map((member) => member.id));
  const answerOrder = [...room.answers.keys()].filter((playerId) =>
    contestantIds.has(playerId)
  );
  const rankPoints = new Map();
  let pointsForNextAnswer = contestants.length * 3;
  answerOrder.forEach((playerId, rank) => {
    rankPoints.set(playerId, rank === answerOrder.length - 1 ? 1 : pointsForNextAnswer);
    pointsForNextAnswer -= 3;
  });
  const firstAnswererId = answerOrder[0];
  if (
    room.topThiefPlayerId &&
    firstAnswererId &&
    rankPoints.has(room.topThiefPlayerId) &&
    rankPoints.has(firstAnswererId)
  ) {
    const thiefPoints = rankPoints.get(room.topThiefPlayerId);
    rankPoints.set(room.topThiefPlayerId, rankPoints.get(firstAnswererId));
    rankPoints.set(firstAnswererId, thiefPoints);
  }
  return rankPoints;
}

function isCompetitionMode(room) {
  return room.partyOptions?.competitionMode === true;
}

function canRevealRoomAnswers(room) {
  const playersWhoAnswer = competitionPlayers(room);
  return Boolean(
    room.question && !room.reveal && playersWhoAnswer.length > 0 &&
    playersWhoAnswer.every((player) => room.answers.has(player.id)) &&
    (room.captchaPlayerIds?.size || 0) === 0
  );
}

function clearCompetitionCaptchaPlayer(room, playerId) {
  const timer = room.captchaTimers?.get(playerId);
  if (timer) clearTimeout(timer);
  room.captchaTimers?.delete(playerId);
  room.captchaPlayerIds?.delete(playerId);
  room.captchaDeadlines?.delete(playerId);
  room.captchaChallenges?.delete(playerId);
  room.captchaSolvedCounts?.delete(playerId);
}

function clearCompetitionCaptcha(room) {
  for (const timer of room.captchaTimers?.values() || []) clearTimeout(timer);
  room.captchaTimers?.clear();
  room.captchaPlayerIds?.clear();
  room.captchaDeadlines?.clear();
  room.captchaChallenges?.clear();
  room.captchaSolvedCounts?.clear();
}

function createCompetitionCaptchaChallenge(captchaNumber, challengeId = randomUUID()) {
  const isFinalCaptcha = captchaNumber === 3;
  const symbols = isFinalCaptcha
    ? ["▲", "△", "▶", "▼", "◆", "◇", "■", "□"]
    : ["▲", "●", "■", "◆"];
  const targetSymbol = symbols[randomInt(symbols.length)];
  const gridSize = isFinalCaptcha ? 4 : 3;
  const tileCount = gridSize * gridSize;
  const matchCount = isFinalCaptcha ? 5 + randomInt(3) : 3 + randomInt(3);
  const matchingIndexes = new Set();
  while (matchingIndexes.size < matchCount) {
    matchingIndexes.add(randomInt(tileCount));
  }
  const tiles = Array.from({ length: tileCount }, (_, index) =>
    matchingIndexes.has(index)
      ? targetSymbol
      : symbols.filter((symbol) => symbol !== targetSymbol)[
          randomInt(symbols.length - 1)
        ]
  );
  return {
    id: challengeId,
    puzzleId: randomUUID(),
    captchaNumber,
    gridSize,
    targetSymbol,
    tiles,
    correctIndexes: [...matchingIndexes].sort((a, b) => a - b)
  };
}

function sendCompetitionCaptcha(room, playerId, challenge, details = {}) {
  const player = room.players.get(playerId);
  if (player?.socket?.readyState !== WebSocket.OPEN) return;
  send(player.socket, {
    type: "player-captcha",
    challengeId: challenge.id,
    puzzleId: challenge.puzzleId,
    captchaNumber: challenge.captchaNumber,
    completedCount: room.captchaSolvedCounts.get(playerId) || 0,
    targetSymbol: challenge.targetSymbol,
    tiles: challenge.tiles,
    deadline: room.captchaDeadlines.get(playerId) ?? null,
    ...details
  });
}

function applyCaptchaPenalty(player, missedCount) {
  const requestedPenalty = missedCount * 10;
  const previousScore = Math.max(0, Number(player.score) || 0);
  const previousOverallScore = Math.max(0, Number(player.overallScore) || 0);
  player.score = Math.max(0, previousScore - requestedPenalty);
  player.overallScore = Math.max(0, previousOverallScore - requestedPenalty);
  return previousScore - player.score;
}

function forfeitCompetitionCaptcha(room, playerId, challengeId) {
  if (room.captchaChallenges?.get(playerId)?.id !== challengeId ||
      room.reveal || room.stage !== "quiz") {
    return;
  }
  const missedCount = 3 - (room.captchaSolvedCounts.get(playerId) || 0);
  const player = room.players.get(playerId);
  const pointsLost = player ? applyCaptchaPenalty(player, missedCount) : 0;
  clearCompetitionCaptchaPlayer(room, playerId);
  room.answers.set(playerId, null);
  if (!room.answersLocked.includes(playerId)) room.answersLocked.push(playerId);
  room.activity?.set(playerId, "answered");
  if (room.firstCorrectPlayerId === playerId) {
    room.firstCorrectPlayerId = [...room.answers.entries()]
      .find(([, answerIndex]) => answerIndex === room.question.correctIndex)?.[0] || null;
  }
  if (player) rememberPlayerScore(room, player);
  if (player?.socket?.readyState === WebSocket.OPEN) {
    send(player.socket, {
      type: "captcha-forfeited",
      playerId,
      missedCount,
      pointsLost
    });
  }
  broadcast(room, {
    type: "answer-locked",
    ...(room.partyOptions?.showLockedAnswers ? { playerId } : {}),
    lockedCount: room.answers.size
  });
  defaultUnchosenWagers(room);
  broadcastRoom(room);
  revealIfReady(room);
}

function forfeitActiveCompetitionCaptchas(room) {
  const forfeitedPlayerIds = [...(room.captchaPlayerIds || new Set())];
  for (const playerId of forfeitedPlayerIds) {
    const player = room.players.get(playerId);
    const missedCount = 3 - (room.captchaSolvedCounts.get(playerId) || 0);
    const pointsLost = player ? applyCaptchaPenalty(player, missedCount) : 0;
    if (player) rememberPlayerScore(room, player);
    room.answers.set(playerId, null);
    if (!room.answersLocked.includes(playerId)) room.answersLocked.push(playerId);
    room.activity?.set(playerId, "answered");
    if (player?.socket?.readyState === WebSocket.OPEN) {
      send(player.socket, {
        type: "captcha-forfeited",
        playerId,
        missedCount,
        pointsLost
      });
    }
  }
  if (forfeitedPlayerIds.includes(room.firstCorrectPlayerId)) {
    room.firstCorrectPlayerId = [...room.answers.entries()]
      .find(([, answerIndex]) => answerIndex === room.question.correctIndex)?.[0] || null;
  }
  clearCompetitionCaptcha(room);
}

function getAllInChainCount(room) {
  return [...room.allInDecisions.values()].filter(Boolean).length;
}

function revealIfReady(room) {
  if (canRevealRoomAnswers(room)) revealRoomAnswers(room);
}

function resetMindgraphQuestion(room) {
  room.reveal = null;
  room.question = null;
  room.writtenDrafts = new Map();
  room.answers = new Map();
  room.answersLocked = [];
  room.allInDecisions = new Map();
  room.splitAnswers = new Map();
  room.topThiefPlayerId = null;
  room.iceyPlayerIds.clear();
  room.jinxPlayerIds.clear();
  room.switchRequests.clear();
  room.copycatRequests.clear();
  room.ghostRequests.clear();
  clearCompetitionCaptcha(room);
  room.revealPlayersUsed = false;
  room.firstCorrectPlayerId = null;
  room.firstAnsweredPlayerId = null;
}

function defaultUnchosenWagers(room) {
  if (!isCompetitionMode(room)) return;
  for (const member of competitionPlayers(room)) {
    if (room.answers.has(member.id) && !room.allInDecisions.has(member.id)) {
      room.allInDecisions.set(member.id, false);
    }
  }
}

function copyPositivePowerup(room, sourcePlayer, powerup) {
  if (!["split", "shield", "streak-bonus", "streak-keeper", "top-thief", "reveal-players"].includes(powerup)) {
    return;
  }
  for (const copycatId of [...(room.copycatRequests || new Set())]) {
    if (copycatId === sourcePlayer.id) continue;
    const copycat = room.players.get(copycatId);
    if (!copycat) continue;
    if (powerup === "split") {
      const wrongAnswers = room.question.answerOrder.filter(
        (answerIndex) => answerIndex !== room.question.correctIndex
      );
      if (wrongAnswers.length >= 2 && !room.splitAnswers.has(copycatId)) {
        const removedAnswers = [];
        while (removedAnswers.length < 2) {
          const [removed] = wrongAnswers.splice(randomInt(wrongAnswers.length), 1);
          removedAnswers.push(removed);
        }
        room.splitAnswers.set(copycatId, removedAnswers);
        send(copycat.socket, { type: "powerup-applied", powerup: "split", removedAnswers, copied: true });
      }
    } else if (powerup === "shield") {
      copycat.competitionShield = true;
      send(copycat.socket, { type: "powerup-applied", powerup: "shield", copied: true });
    } else if (powerup === "streak-bonus") {
      copycat.competitionStreakBonus = true;
      send(copycat.socket, { type: "powerup-applied", powerup: "streak-bonus", copied: true });
    } else if (powerup === "streak-keeper") {
      copycat.competitionStreakKeeper = true;
      send(copycat.socket, { type: "powerup-applied", powerup: "streak-keeper", copied: true });
    } else if (powerup === "top-thief") {
      room.topThiefPlayerId = copycatId;
      send(copycat.socket, { type: "powerup-applied", powerup: "top-thief", copied: true });
    } else if (powerup === "reveal-players") {
      room.revealPlayersUsed = true;
      broadcast(room, { type: "reveal-players-activated", answeredPlayers: getAnsweredPlayers(room), copiedBy: copycatId });
      send(copycat.socket, { type: "powerup-applied", powerup: "reveal-players", copied: true });
    }
  }
  room.copycatRequests.clear();
}

function announcePowerup(room, player, powerup, targetPlayers = [], blockedPlayerIds = [], details = {}) {
  broadcast(room, {
    type: "powerup-used",
    player: { id: player.id, name: player.name },
    powerup,
    targets: targetPlayers.map((target) => ({
      id: target.id,
      name: target.name,
      blocked: blockedPlayerIds.includes(target.id)
    })),
    ...details
  });
}

function getScrambledPlayerIds(room) {
  return [...room.scrambleRemaining.entries()]
    .filter(([, remaining]) => remaining > 0)
    .map(([playerId]) => playerId);
}

function getActiveScrambles(room) {
  return [...room.scrambleRemaining.entries()]
    .filter(([, remaining]) => remaining > 0)
    .map(([playerId, remaining]) => ({ playerId, remaining }));
}

function decrementScrambleTurns(room, playerIds) {
  for (const playerId of playerIds) {
    const remaining = room.scrambleRemaining.get(playerId) || 0;
    if (remaining <= 1) room.scrambleRemaining.delete(playerId);
    else room.scrambleRemaining.set(playerId, remaining - 1);
  }
}

function getAnsweredPlayers(room) {
  return [...room.answers.entries()]
    .filter(([, answer]) => Number.isInteger(answer))
    .map(([playerId, answerIndex]) => ({
      player: room.players.get(playerId),
      answerIndex
    }))
    .filter(({ player }) => player && !player.host && !player.fakePlayer)
    .map(({ player, answerIndex }) => ({
      id: player.id,
      name: player.name,
      answerIndex
    }));
}

function getCompetitionPoints(room, member, correct, regularPoints, rankPoints) {
  if (!isCompetitionMode(room)) return regularPoints;
  if (correct) {
    member.competitionCharge = (member.competitionCharge || 0) + 1;
    const points = room.allInDecisions.get(member.id)
      ? member.score * getAllInChainCount(room)
      : rankPoints ?? regularPoints;
    const streakBonus = member.competitionStreakBonus ? 2 : 0;
    member.competitionStreakBonus = false;
    return points + streakBonus;
  }
  if (!room.allInDecisions.get(member.id) && regularPoints > 0) {
    return regularPoints;
  }
  if (!room.allInDecisions.get(member.id)) return 0;
  if (member.competitionShield) {
    member.competitionShield = false;
    return 0;
  }
  return -Math.max(0, member.score);
}

function settleBounties(room) {
  const bounties = room.bounties || [];
  room.bounties = [];
  for (const bounty of bounties) {
    const target = room.players.get(bounty.targetPlayerId);
    const selected = target ? room.answers.get(target.id) : undefined;
    if (selected === undefined) {
      refundBounty(room, bounty);
      broadcast(room, { type: "bounty-cancelled", bountyId: bounty.id });
      continue;
    }
    const correct = room.question.procedural
      ? proceduralAnswersMatch(room.question, selected)
      : selected === room.question.correctIndex;
    const winningPrediction = correct ? "correct" : "wrong";
    const results = [];
    for (const [playerId, bet] of bounty.bets) {
      const player = room.players.get(playerId);
      if (!player) continue;
      const won = bet.prediction === winningPrediction;
      if (won) {
        player.competitionCharge += bet.amount * 2;
      }
      rememberPlayerScore(room, player);
      results.push({ playerId, amount: bet.amount, won });
    }
    broadcast(room, {
      type: "bounty-settled",
      bountyId: bounty.id,
      targetPlayerId: bounty.targetPlayerId,
      winningPrediction,
      correct,
      results
    });
  }
}

function refundBounty(room, bounty) {
  for (const [playerId, bet] of bounty.bets) {
    const player = room.players.get(playerId);
    if (!player) continue;
    player.competitionCharge += bet.amount;
    rememberPlayerScore(room, player);
  }
}

function removePlayerBounties(room, departingPlayer) {
  const remaining = [];
  for (const bounty of room.bounties || []) {
    if (bounty.playerId === departingPlayer.id ||
        bounty.targetPlayerId === departingPlayer.id) {
      refundBounty(room, bounty);
      broadcast(room, { type: "bounty-cancelled", bountyId: bounty.id });
    } else {
      const departingBet = bounty.bets.get(departingPlayer.id);
      if (departingBet) {
        departingPlayer.competitionCharge += departingBet.amount;
        bounty.bets.delete(departingPlayer.id);
      }
      remaining.push(bounty);
    }
  }
  room.bounties = remaining;
}

function normalizeProceduralTextAnswer(answer) {
	const trimmed = answer.trim().replace(/^0x/i, "");
	const binary = trimmed.match(/^(-?)([01]+)(?:\.([01]+))?$/);
	if (binary) {
		const integer = binary[2].replace(/^0+(?=\d)/, "");
		const fraction = (binary[3] || "").replace(/0+$/, "");
		const sign = binary[1] === "-" && (integer !== "0" || fraction) ? "-" : "";
		return `${sign}${integer}${fraction ? `.${fraction}` : ""}`;
	}
	return trimmed.toUpperCase().replace(/^0+(?=[0-9A-F])/, "");
}

function proceduralAnswersMatch(question, answer) {
  if (typeof answer !== "string") return false;
  if (question.answerKind === "choice") return answer === question.correctAnswer;
  if (question.answerKind === "binary") return answer === question.correctAnswer;
  if (question.answerKind === "number") {
    return Number(answer) === Number(question.correctAnswer);
  }
  if (question.tolerance !== undefined) {
    const submitted = Number(answer);
    const expected = Number(question.correctAnswer);
    return Number.isFinite(submitted) && Number.isFinite(expected) &&
      Math.abs(submitted - expected) <= question.tolerance;
  }
  return normalizeProceduralTextAnswer(answer) ===
    normalizeProceduralTextAnswer(question.correctAnswer);
}

function revealRoomAnswers(room) {
  if (!canRevealRoomAnswers(room)) return;
  clearCompetitionCaptcha(room);
  settleBounties(room);
  const competitionRankPoints = getCompetitionRankPoints(room);
  if (room.question.procedural) {
    const firstCorrectPlayerId = room.firstCorrectPlayerId;
    const answerDetails = [...room.players.values()].map((member) => {
      const selected = room.answers.get(member.id);
      const answer = typeof selected === "string" ? selected : "";
      const correct = answer !== "" && proceduralAnswersMatch(room.question, answer);
      const regularPoints = correct
        ? room.partyOptions.earlyPointBonus && member.id === firstCorrectPlayerId ? 3 : 1
        : 0;
      const pointsEarned = getCompetitionPoints(
        room,
        member,
        correct,
        regularPoints,
        competitionRankPoints.get(member.id)
      );
      const streakKept = !correct && selected !== null && selected !== "" &&
        member.competitionStreakKeeper === true;
      if (streakKept) member.competitionStreakKeeper = false;
      member.score += pointsEarned;
      member.overallScore += pointsEarned;
      rememberPlayerScore(room, member);
      return {
        playerId: member.id,
        answer,
        correct,
        pointsEarned,
        score: member.score,
        overallScore: member.overallScore,
        competitionCharge: member.competitionCharge || 0,
        competitionShield: member.competitionShield === true,
        competitionStreakBonus: member.competitionStreakBonus === true,
        competitionStreakKeeper: member.competitionStreakKeeper === true,
        competitionPowerupsUsed: member.competitionPowerupsUsed || 0,
        streakKept
      };
    });
    room.topThiefPlayerId = null;
    room.reveal = {
      correctAnswer: room.question.displayAnswer || room.question.correctAnswer,
      answers: answerDetails
    };
    broadcast(room, { type: "reveal", ...room.reveal });
    return;
  }
  const correctIndex = room.question.correctIndex;
  const firstCorrectPlayerId = room.firstCorrectPlayerId;
  const answerDetails = [...room.players.values()].map((member) => {
    const selected = room.answers.get(member.id);
    const correct = selected === correctIndex;
    const writtenPoints = room.question.partType === "written"
      ? room.writtenPoints?.get(member.id) || 0
      : 0;
    const regularPoints = room.question.partType === "written"
      ? writtenPoints
      : correct
        ? room.partyOptions.earlyPointBonus && member.id === firstCorrectPlayerId ? 3 : 1
        : 0;
    const pointsEarned = getCompetitionPoints(
      room,
      member,
      correct,
      regularPoints,
      competitionRankPoints.get(member.id)
    );
    const streakKept = !correct && selected !== null &&
      member.competitionStreakKeeper === true;
    if (streakKept) member.competitionStreakKeeper = false;
    member.score += pointsEarned;
    member.overallScore += pointsEarned;
    rememberPlayerScore(room, member);
    return {
      playerId: member.id,
      selectedIndex: selected,
      correct,
      ...(room.question.partType === "written"
        ? {
            writtenResponse: room.writtenResponses?.get(member.id) || "",
            writtenPoints
          }
        : {}),
      ...(room.question.presentation === "word-match"
        ? { writtenResponse: room.writtenResponses?.get(member.id) || "" }
        : {}),
      pointsEarned,
      score: member.score,
      overallScore: member.overallScore,
      competitionCharge: member.competitionCharge || 0,
      competitionShield: member.competitionShield === true,
      competitionStreakBonus: member.competitionStreakBonus === true,
      competitionStreakKeeper: member.competitionStreakKeeper === true,
      competitionPowerupsUsed: member.competitionPowerupsUsed || 0,
      streakKept
    };
  });
  room.topThiefPlayerId = null;
  room.reveal = {
    correctIndex,
    answers: answerDetails,
    ...(room.question.partType === "written"
      ? { correctAnswer: room.question.writtenPart.answer }
      : {})
  };
  broadcast(room, { type: "reveal", ...room.reveal });
}

function removePlayer(room, player) {
  if (!player) return;
  if (room.players.get(player.id) !== player) return;
  if (player.expireTimer) clearTimeout(player.expireTimer);
  removePlayerBounties(room, player);
  rememberPlayerScore(room, player);
  room.players.delete(player.id);
  room.answers?.delete(player.id);
  room.writtenResponses?.delete(player.id);
  room.writtenDrafts?.delete(player.id);
  room.writtenPoints?.delete(player.id);
  clearCompetitionCaptchaPlayer(room, player.id);
  room.ghostRequests?.delete(player.id);
  room.ghostRequests?.forEach((requesters, targetId) => {
    requesters.delete(player.id);
    if (requesters.size === 0) room.ghostRequests.delete(targetId);
  });
  room.allInDecisions?.delete(player.id);
  room.activity?.delete(player.id);
  room.mindgraphProgress?.delete(player.id);
  room.splitAnswers?.delete(player.id);
  room.iceyPlayerIds?.delete(player.id);
  room.jinxPlayerIds?.delete(player.id);
  clearCompetitionCaptchaPlayer(room, player.id);
  room.switchRequests?.delete(player.id);
  room.switchRequests?.forEach((targetId, requesterId) => {
    if (targetId === player.id) room.switchRequests.delete(requesterId);
  });
  room.copycatRequests?.delete(player.id);
  room.scrambleRemaining?.delete(player.id);
  if (player.host) {
    clearCompetitionCaptcha(room);
    for (const [playerId, member] of room.players) {
      if (!member.fakePlayer) continue;
      room.players.delete(playerId);
      room.answers?.delete(playerId);
      room.allInDecisions?.delete(playerId);
      room.splitAnswers?.delete(playerId);
    }
  }
  room.answersLocked = room.answersLocked.filter((playerId) => room.players.has(playerId));
  broadcast(room, {
    type: "player-left",
    player: { id: player.id, name: player.name }
  });
  if (room.players.size === 0) {
    clearTimeout(room.expiration);
    rooms.delete(room.code);
    return;
  }
  if (player.host) {
    const newHost = [...room.players.values()].find((member) => !member.fakePlayer);
    if (!newHost) {
      clearTimeout(room.expiration);
      rooms.delete(room.code);
      return;
    }
    newHost.host = true;
    broadcast(room, { type: "host-changed", hostId: newHost.id });
  }
  if (room.hostDisplayPlayerId === player.id) room.hostDisplayPlayerId = null;
  broadcastRoom(room);
  if (room.question && !room.reveal) revealIfReady(room);
}

function handleMessage(socket, rawMessage) {
  let message;
  try {
    message = JSON.parse(rawMessage.toString());
  } catch {
    sendError(socket, "Invalid message format.");
    return;
  }
  if (!message || typeof message.type !== "string") {
    sendError(socket, "Invalid message.");
    return;
  }

  if (message.type === "host") {
    let profile;
    try {
      profile = cleanProfile(message.player);
    } catch (error) {
      sendError(socket, error.message);
      return;
    }
    const capacity = Number(message.capacity);
    if (!Number.isInteger(capacity) || capacity < 2 || capacity > maxRoomPlayers) {
      sendError(socket, `Choose a room size between 2 and ${maxRoomPlayers} players.`);
      return;
    }
    try {
      const code = generateRoomCode();
      const player = {
        ...profile,
        id: randomUUID(),
        ready: true,
        host: true,
        handoff: true,
        score: 0,
        overallScore: 0,
        competitionCharge: 0,
        competitionShield: false,
        competitionStreakBonus: false,
        competitionStreakKeeper: false,
        competitionPowerupsUsed: 0,
        socket,
        expireTimer: null
      };
      const hostDisplay = message.hostDisplay === true || message.mindgraph === true;
      const room = {
        code, capacity, stage: "lobby", players: new Map([[player.id, player]]),
        playerHistory: new Map(),
        excludedQuizzesEnabled: false,
        question: null, answers: new Map(), answersLocked: [], activity: new Map(), reveal: null, quizConfig: null, mixedSources: null,
        mindgraphState: null, mindgraphProgress: new Map(), mindgraphSuggestions: [],
        hostDisplay, hostDisplayPlayerId: message.mindgraph === true ? player.id : null,
        mindgraphMode: message.mindgraph === true,
        netHubQuizId: null,
        partyOptions: { showPlayerScores: true, showLockedAnswers: false, earlyPointBonus: true, competitionMode: false },
        allInDecisions: new Map(),
        splitAnswers: new Map(),
        topThiefPlayerId: null,
        ghostRequests: new Map(),
        iceyPlayerIds: new Set(),
        jinxPlayerIds: new Set(),
        captchaPlayerIds: new Set(),
        captchaDeadlines: new Map(),
        captchaChallenges: new Map(),
        captchaSolvedCounts: new Map(),
        captchaTimers: new Map(),
        switchRequests: new Map(),
        copycatRequests: new Set(),
        bounties: [],
        scrambleRemaining: new Map(),
        revealPlayersUsed: false
      };
      rememberPlayerScore(room, player);
      room.expiration = setTimeout(() => {
        broadcast(room, { type: "error", message: "This room expired." });
        room.players.forEach((member) => member.socket?.close(4000, "Room expired"));
        rooms.delete(code);
      }, roomLifetimeMs);
      room.expiration.unref();
      rooms.set(code, room);
      socket.roomCode = code;
      socket.playerId = player.id;
      send(socket, { type: "hosted", playerId: player.id, room: publicRoom(room) });
      return;
    } catch (error) {
      sendError(socket, error.message);
      return;
    }
  }

  const code = typeof message.code === "string" ? message.code.toUpperCase() : "";
  const room = rooms.get(code);
  if (message.type === "check-room") {
    if (!room || !["lobby", "setup", "quiz"].includes(room.stage)) {
      sendError(socket, "No active lobby has that room code.");
      return;
    }
    send(socket, {
      type: "room-found",
      room: {
        code: room.code,
        capacity: room.capacity,
        players: room.players.size,
        stage: room.stage,
        profiles: [...room.players.values()].map(({ name, color }) => ({ name, color }))
      }
    });
    return;
  }
  if (message.type === "join") {
    if (!room) {
      sendError(socket, "No active lobby has that room code.");
      return;
    }
    const reconnectingPlayer = findPlayer(room, message.playerId);
    if (reconnectingPlayer) {
      if (reconnectingPlayer.socket && reconnectingPlayer.socket !== socket) {
        reconnectingPlayer.socket.close(4001, "Player reconnected");
      }
      if (reconnectingPlayer.expireTimer) clearTimeout(reconnectingPlayer.expireTimer);
      reconnectingPlayer.expireTimer = null;
      reconnectingPlayer.handoff = false;
      reconnectingPlayer.socket = socket;
      socket.roomCode = code;
      socket.playerId = reconnectingPlayer.id;
      send(socket, {
        type: "joined",
        playerId: reconnectingPlayer.id,
        room: publicRoom(room),
        playerAnswered: room.answers.has(reconnectingPlayer.id),
        splitAnswers: room.splitAnswers?.get(reconnectingPlayer.id) || []
      });
      broadcastRoom(room);
      return;
    }
    let profile;
    try {
      profile = cleanProfile(message.player);
    } catch (error) {
      sendError(socket, error.message);
      return;
    }
    const normalizedName = normalizePlayerName(profile.name);
    const disconnectedPlayer = [...room.players.values()].find(
      (existingPlayer) => !existingPlayer.fakePlayer &&
        !existingPlayer.host && !existingPlayer.socket &&
        normalizePlayerName(existingPlayer.name) === normalizedName
    );
    if (disconnectedPlayer) {
      if (disconnectedPlayer.expireTimer) clearTimeout(disconnectedPlayer.expireTimer);
      disconnectedPlayer.expireTimer = null;
      disconnectedPlayer.handoff = false;
      disconnectedPlayer.socket = socket;
      disconnectedPlayer.name = profile.name;
      disconnectedPlayer.color = profile.color;
      disconnectedPlayer.photo = profile.photo;
      socket.roomCode = code;
      socket.playerId = disconnectedPlayer.id;
      send(socket, {
        type: "joined",
        playerId: disconnectedPlayer.id,
        room: publicRoom(room),
        playerAnswered: room.answers.has(disconnectedPlayer.id),
        splitAnswers: room.splitAnswers?.get(disconnectedPlayer.id) || []
      });
      broadcastRoom(room);
      return;
    }
    if (!["lobby", "setup", "quiz"].includes(room.stage)) {
      sendError(socket, "This game is no longer accepting players.");
      return;
    }
    if ([...room.players.values()].some(
      (existingPlayer) => normalizePlayerName(existingPlayer.name) === normalizedName
    )) {
      sendError(socket, "That player name is already in the room. Choose a different name.");
      return;
    }
    if (room.players.size >= room.capacity) {
      sendError(socket, "This lobby is full.");
      return;
    }
    const restoredScore = room.playerHistory.get(normalizedName);
    const player = {
      ...profile,
      id: randomUUID(),
      ready: true,
      host: false,
      handoff: true,
      score: restoredScore?.score || 0,
      overallScore: restoredScore?.overallScore || 0,
      competitionCharge: restoredScore?.competitionCharge || 0,
      competitionShield: false,
      competitionStreakBonus: false,
      competitionStreakKeeper: false,
      competitionPowerupsUsed: restoredScore?.competitionPowerupsUsed || 0,
      socket,
      expireTimer: null
    };
    room.players.set(player.id, player);
    rememberPlayerScore(room, player);
    if (room.question && !room.reveal) {
      room.activity ||= new Map();
      room.activity.set(player.id, "thinking");
    }
    socket.roomCode = code;
    socket.playerId = player.id;
    send(socket, {
      type: "joined",
      playerId: player.id,
      room: publicRoom(room),
      playerAnswered: false,
      splitAnswers: room.splitAnswers?.get(player.id) || []
    });
    broadcastExcept(room, {
      type: "player-joined",
      player: { id: player.id, name: player.name }
    }, player.id);
    broadcastRoom(room);
    return;
  }

  if (!room) {
    sendError(socket, "That game is no longer available.");
    return;
  }
  const player = findPlayer(room, socket.playerId);
  if (!player || player.socket !== socket) {
    sendError(socket, "Reconnect to the lobby before sending game actions.");
    return;
  }

  switch (message.type) {
    case "captcha-request": {
      const challenge = room.captchaChallenges?.get(player.id);
      if (!room.captchaPlayerIds?.has(player.id) || !challenge || room.reveal) {
        return sendError(socket, "There is no active Captcha to resume.");
      }
      sendCompetitionCaptcha(room, player.id, challenge);
      break;
    }
    case "mindgraph-suggestion": {
      if (!room.mindgraphMode || !["lobby", "setup", "quiz"].includes(room.stage)) {
        return sendError(socket, "The Mindgraph session is not active.");
      }
      if (player.host ||
          typeof message.text !== "string" || !message.text.trim() || message.text.length > 240) {
        return sendError(socket, "Choose a valid Mindgraph suggestion.");
      }
      room.mindgraphSuggestions.push({
        id: randomUUID(),
        playerId: player.id,
        playerName: player.name,
        text: message.text.trim(),
        createdAt: Date.now()
      });
      room.mindgraphSuggestions = room.mindgraphSuggestions.slice(-30);
      broadcastRoom(room);
      break;
    }
    case "mindgraph-question": {
      const isController = player.host || (
        room.hostDisplay && player.id === room.hostDisplayPlayerId
      );
      if (!room.mindgraphMode || !isController || room.stage !== "quiz") {
        return sendError(socket, "Only the Mindgraph controller can open a question.");
      }
      const topic = dataSafeTopic(message.topicId, message.topicTitle);
      const questionIndex = message.questionIndex;
      const partType = message.partType ?? "multiple-choice";
      const answerOrder = message.answerOrder;
      const writtenPart = message.writtenPart;
      const validWrittenPart = writtenPart &&
        typeof writtenPart === "object" &&
        !Array.isArray(writtenPart) &&
        typeof writtenPart.answer === "string" &&
        writtenPart.answer.trim().length > 0 &&
        writtenPart.answer.length <= 2000 &&
        Array.isArray(writtenPart.keywords) &&
        writtenPart.keywords.length <= 24 &&
        writtenPart.keywords.every(
          (keyword) => typeof keyword === "string" &&
            keyword.trim().length > 0 && keyword.length <= 200
        );
      if (!topic || !Number.isInteger(questionIndex) || questionIndex < 0 || questionIndex >= 20 ||
          !["multiple-choice", "written"].includes(partType) ||
          (partType === "written"
            ? !Number.isInteger(message.partIndex) ||
              message.partIndex < 0 || message.partIndex > 1 ||
              !validWrittenPart
            : message.partIndex !== undefined || writtenPart !== undefined) ||
          !Array.isArray(answerOrder) || answerOrder.length !== 4 ||
          new Set(answerOrder).size !== 4 ||
          !answerOrder.every((index) => Number.isInteger(index) && index >= 0 && index < 4) ||
          !Number.isInteger(message.correctIndex) || message.correctIndex < 0 || message.correctIndex >= 4 ||
          typeof message.prompt !== "string" || !message.prompt.trim() || message.prompt.length > 1200 ||
          !Array.isArray(message.answers) || message.answers.length !== 4 ||
          !message.answers.every((answer) => typeof answer === "string" && answer.trim())) {
        return sendError(socket, "Invalid Mindgraph question.");
      }
      const questionNumber = room.questionNumber + 1;
      room.questionNumber = questionNumber;
      const scrambledPlayerIds = partType === "written"
        ? []
        : getScrambledPlayerIds(room);
      room.question = {
        questionNumber,
        questionIndex: message.topicId,
        topicQuestionIndex: questionIndex,
        answerOrder,
        correctIndex: message.correctIndex,
        presentation: "multiple-choice",
        partType,
        scrambledPlayerIds,
        ...(partType === "written"
          ? {
              partIndex: message.partIndex,
              writtenPart
            }
          : {})
      };
      room.writtenResponses = new Map();
      room.writtenDrafts = new Map();
      room.writtenPoints = new Map();
      room.answers = new Map();
      room.answersLocked = [];
      room.allInDecisions = new Map();
      room.splitAnswers = new Map();
      room.reveal = null;
      room.topThiefPlayerId = null;
      room.iceyPlayerIds.clear();
      room.jinxPlayerIds.clear();
      room.switchRequests.clear();
      room.copycatRequests.clear();
      room.ghostRequests.clear();
      clearCompetitionCaptcha(room);
      room.revealPlayersUsed = false;
      room.firstCorrectPlayerId = null;
      room.firstAnsweredPlayerId = null;
      room.activity = new Map();
      room.players.forEach((member) => {
        room.activity.set(member.id, room.hostDisplay && member.host ? "answered" : "thinking");
        if (room.hostDisplay && member.host) {
          room.answers.set(member.id, null);
          room.answersLocked.push(member.id);
        }
      });
      decrementScrambleTurns(room, scrambledPlayerIds);
      broadcast(room, {
        type: "mindgraph-question",
        questionNumber,
        topicId: message.topicId,
        topicTitle: topic.title,
        topicQuestionIndex: questionIndex,
        ...(partType === "written"
          ? { partType, partIndex: message.partIndex }
          : {}),
        prompt: message.prompt,
        answers: message.answers,
        answerOrder,
        scrambledPlayerIds,
        writtenDrafts: []
      });
      broadcastRoom(room);
      break;
    }
    case "mindgraph-reveal": {
      const isController = player.host || (
        room.hostDisplay && player.id === room.hostDisplayPlayerId
      );
      if (!room.mindgraphMode || !isController || room.stage !== "quiz" ||
          !room.question || room.reveal ||
          message.questionNumber !== room.questionNumber) {
        return sendError(socket, "There is no Mindgraph question to reveal.");
      }
      revealRoomAnswers(room);
      break;
    }
    case "mindgraph-next": {
      const isController = player.host || (
        room.hostDisplay && player.id === room.hostDisplayPlayerId
      );
      if (!room.mindgraphMode || !isController || room.stage !== "quiz" ||
          !room.reveal || message.questionNumber !== room.questionNumber) {
        return sendError(socket, "Reveal the current Mindgraph question first.");
      }
      resetMindgraphQuestion(room);
      broadcast(room, { type: "mindgraph-next", questionNumber: room.questionNumber });
      broadcastRoom(room);
      break;
    }
    case "mindgraph-return-to-graph": {
      const isController = player.host || (
        room.hostDisplay && player.id === room.hostDisplayPlayerId
      );
      if (!room.mindgraphMode || !isController || room.stage !== "quiz" ||
          message.questionNumber !== room.questionNumber ||
          typeof message.topicComplete !== "boolean" ||
          !["multiple-choice", "advanced"].includes(message.mode ?? "multiple-choice")) {
        return sendError(socket, "Only the Mindgraph controller can return to the graph.");
      }
      const mode = message.mode ?? "multiple-choice";
      const topic = message.topicComplete
        ? dataSafeTopic(message.topicId, "")
        : null;
      if (message.topicComplete &&
          (!room.question || !room.reveal || !topic ||
           room.question.questionIndex !== message.topicId ||
           (mode === "advanced") !== (room.question.partType === "written"))) {
        return sendError(socket, "The Mindgraph topic is not ready to complete.");
      }
      const dayId = room.mindgraphState?.dayId || null;
      resetMindgraphQuestion(room);
      room.mindgraphState = {
        view: "graph",
        dayId,
        topicId: null,
        mode,
        questionIndex: 0,
        finalIndex: room.mindgraphState?.finalIndex || 0,
        updatedByPlayerId: player.id
      };
      broadcast(room, {
        type: "mindgraph-graph-return",
        questionNumber: room.questionNumber,
        topicComplete: message.topicComplete,
        mode,
        ...(topic ? { topicId: message.topicId } : {})
      });
      broadcastRoom(room);
      break;
    }
    case "captcha-solved": {
      const challenge = room.captchaChallenges?.get(player.id);
      if (!room.captchaPlayerIds?.has(player.id) || !challenge || room.reveal ||
          message.challengeId !== challenge.id ||
          message.puzzleId !== challenge.puzzleId ||
          message.captchaNumber !== challenge.captchaNumber) {
        return sendError(socket, "That Captcha is no longer active.");
      }
      const selectedIndexes = message.selectedIndexes;
      if (!Array.isArray(selectedIndexes) ||
          selectedIndexes.length > challenge.tiles.length ||
          !selectedIndexes.every((index) =>
            Number.isInteger(index) && index >= 0 && index < challenge.tiles.length
          ) ||
          new Set(selectedIndexes).size !== selectedIndexes.length) {
        return sendError(socket, "Select a valid set of Captcha tiles.");
      }
      const selected = [...selectedIndexes].sort((a, b) => a - b);
      if (selected.length !== challenge.correctIndexes.length ||
          selected.some((index, position) => index !== challenge.correctIndexes[position])) {
        const pointsLost = applyCaptchaPenalty(player, 1);
        rememberPlayerScore(room, player);
        const nextChallenge = createCompetitionCaptchaChallenge(
          challenge.captchaNumber,
          challenge.id
        );
        room.captchaChallenges.set(player.id, nextChallenge);
        sendCompetitionCaptcha(room, player.id, nextChallenge, { pointsLost });
        broadcastRoom(room);
        break;
      }
      const completedCount = (room.captchaSolvedCounts.get(player.id) || 0) + 1;
      room.captchaSolvedCounts.set(player.id, completedCount);
      if (completedCount < 3) {
        const nextChallenge = createCompetitionCaptchaChallenge(
          completedCount + 1,
          challenge.id
        );
        room.captchaChallenges.set(player.id, nextChallenge);
        sendCompetitionCaptcha(room, player.id, nextChallenge);
        break;
      }
      clearCompetitionCaptchaPlayer(room, player.id);
      send(socket, {
        type: "captcha-cleared",
        playerId: player.id,
        completedCount
      });
      broadcastRoom(room);
      revealIfReady(room);
      break;
    }
    case "host-display-music": {
      const selectedDisplayPlayer = room.hostDisplay
        ? findPlayer(room, room.hostDisplayPlayerId)
        : null;
      const displayHost = [...room.players.values()].find((member) => member.host);
      if (!room.hostDisplay || room.stage !== "quiz" ||
          (player.id !== room.hostDisplayPlayerId && !player.host)) {
        return sendError(socket, "Only the Host Display account or selected Host Display player can change the quiz music.");
      }
      if (typeof message.selection !== "string" ||
          message.selection.length < 1 ||
          message.selection.length > 120 ||
          typeof message.reshuffle !== "boolean" ||
          typeof message.useAlternateTrack9 !== "boolean") {
        return sendError(socket, "Choose a valid Host Display music selection.");
      }
      const recipient = player.host ? selectedDisplayPlayer : displayHost;
      if (!recipient?.socket || recipient.socket.readyState !== WebSocket.OPEN) {
        return sendError(socket, player.host
          ? "The selected Host Display player is not connected."
          : "The Host Display screen is not connected.");
      }
      const musicChange = {
        type: "host-display-music",
        selection: message.selection,
        reshuffle: message.reshuffle,
        useAlternateTrack9: message.useAlternateTrack9
      };
      send(recipient.socket, musicChange);
      send(player.socket, musicChange);
      break;
    }
    case "update-profile": {
      if (room.stage !== "lobby") {
        return sendError(socket, "Player profiles can only be changed in the lobby.");
      }
      let profile;
      try {
        profile = cleanProfile(message.player);
      } catch (error) {
        return sendError(socket, error.message);
      }
      const normalizedName = normalizePlayerName(profile.name);
      if ([...room.players.values()].some(
        (member) => member.id !== player.id &&
          normalizePlayerName(member.name) === normalizedName
      )) {
        return sendError(socket, "That player name is already in the room. Choose a different name.");
      }
      const previousName = normalizePlayerName(player.name);
      if (previousName !== normalizedName) room.playerHistory.delete(previousName);
      Object.assign(player, profile);
      rememberPlayerScore(room, player);
      broadcastRoom(room);
      break;
    }
    case "dev-excluded-quizzes": {
      if (!player.host || room.stage !== "lobby") {
        return sendError(socket, "Only the host can change excluded quiz availability in the lobby.");
      }
      if (typeof message.enabled !== "boolean") {
        return sendError(socket, "Choose whether excluded quizzes are enabled.");
      }
      room.excludedQuizzesEnabled = message.enabled;
      broadcastRoom(room);
      break;
    }
    case "dev-add-fake-players": {
      if (!player.host || room.stage !== "lobby") {
        return sendError(socket, "Only the host can add fake players in the lobby.");
      }
      const count = Number(message.count);
      const availableSlots = room.capacity - room.players.size;
      if (!Number.isInteger(count) || count < 1 || count > availableSlots) {
        return sendError(socket, `Add between 1 and ${Math.max(0, availableSlots)} fake players.`);
      }
      const colors = ["#e85d75", "#f2a541", "#54b9a8", "#8d7be8", "#4b9de0"];
      const names = new Set(
        [...room.players.values()].map((member) => member.name.toLocaleLowerCase())
      );
      let nextNameIndex = 1;
      for (let index = 0; index < count; index++) {
        let name;
        do {
          name = `Test Player ${nextNameIndex++}`;
        } while (names.has(name.toLocaleLowerCase()));
        names.add(name.toLocaleLowerCase());
        const fakePlayer = {
          id: randomUUID(),
          name,
          color: colors[(nextNameIndex - 2) % colors.length],
          photo: "",
          ready: true,
          host: false,
          fakePlayer: true,
          score: 0,
          overallScore: 0,
          socket: null,
          expireTimer: null
        };
        room.players.set(fakePlayer.id, fakePlayer);
      }
      broadcastRoom(room);
      break;
    }
    case "dev-clear-fake-players": {
      if (!player.host || room.stage !== "lobby") {
        return sendError(socket, "Only the host can remove fake players in the lobby.");
      }
      for (const [playerId, member] of room.players) {
        if (member.fakePlayer) room.players.delete(playerId);
      }
      room.hostDisplayPlayerId = room.players.has(room.hostDisplayPlayerId)
        ? room.hostDisplayPlayerId
        : null;
      broadcastRoom(room);
      break;
    }
    case "dev-set-competition-charge": {
      if (!player.host || room.stage !== "quiz" || !isCompetitionMode(room)) {
        return sendError(socket, "Only the host can set Competition Mode charge during a quiz.");
      }
      const charge = message.charge;
      if (!Number.isInteger(charge) || charge < 0 || charge > 100) {
        return sendError(socket, "Choose a whole-number charge between 0 and 100.");
      }
      if (message.allPlayers === true) {
        room.players.forEach((member) => {
          if (member.host) return;
          member.competitionCharge = charge;
          rememberPlayerScore(room, member);
        });
      } else {
        const target = findPlayer(room, message.playerId);
        if (!target || target.host) {
          return sendError(socket, "Choose a player or set charge for all players.");
        }
        target.competitionCharge = charge;
        rememberPlayerScore(room, target);
      }
      broadcastRoom(room);
      break;
    }
    case "launch": {
      if (!player.host) return sendError(socket, "Only the host can choose the quiz.");
      if (!allReady(room)) return sendError(socket, "Wait until every player is ready.");
      const hostDisplayPlayer = room.hostDisplayPlayerId
        ? findPlayer(room, room.hostDisplayPlayerId)
        : null;
      if (room.hostDisplay && !room.mindgraphMode && (!hostDisplayPlayer ||
          hostDisplayPlayer.socket?.readyState !== WebSocket.OPEN)) {
        return sendError(socket, "Select a connected player account in Party Options before starting.");
      }
      if (room.stage !== "lobby") return sendError(socket, "The quiz has already been selected.");
      if (room.hostDisplay && !room.mindgraphMode && room.players.size < 3) {
        return sendError(socket, "Host Display needs at least one other player in addition to the host and selected answering account.");
      }
      const category = typeof message.category === "string" ? message.category : "";
      const quiz = typeof message.quiz === "string" ? message.quiz : "";
      const netHubQuizId = typeof message.netHubQuizId === "string"
        ? message.netHubQuizId
        : null;
      if (category === "Mindgraph" && room.capacity > 10) {
        return sendError(socket, "The Mindgraph supports up to 10 players.");
      }
      if (message.quizTheme !== undefined && !quizThemes.has(message.quizTheme)) {
        return sendError(socket, "Select a valid quiz style.");
      }
      if (isCompetitionMode(room) &&
          category === "CompArch" && ["binary", "finalNumbers", "formulereview", "hexadecimal", "mindgraph"].includes(quiz)) {
        room.partyOptions.competitionMode = false;
      }
      const validQuizzes = {
        Mindgraph: ["session"],
        CompArch: ["quiz1", "quiz2", "quiz3", "quiz4", "finalExam", "test1", "binary", "finalNumbers", "formulereview", "hexadecimal"],
        CompGFX: ["test1", ...(room.excludedQuizzesEnabled ? ["lautest"] : [])],
        CloudComp: ["quiz1", "quiz2", "quiz3", "quiz4", "finalExam", "test1"],
        SocIndi: ["reviewQuiz", "textbookQuiz"],
        DataSci: ["test1", ...(room.excludedQuizzesEnabled ? ["lautest"] : [])],
        SoftEngi: ["test1"]
      };
      let mixedSources = null;
      if (category === "NetHub") {
        if (!netHubQuizId || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(netHubQuizId) ||
            quiz !== `nethub_${netHubQuizId.replaceAll("-", "").toLowerCase()}`) {
          return sendError(socket, "Select a valid NetHub quiz.");
        }
      }
      if (category === "MixedStudy" && quiz === "mixed") {
        try {
          mixedSources = mixedStudy.normalizeSources(message.mixedSources);
        } catch (error) {
          return sendError(socket, error.message);
        }
      } else if (category !== "NetHub" && !validQuizzes[category]?.includes(quiz)) {
        return sendError(socket, "Select a valid course and quiz.");
      }
      if (isCompetitionMode(room) &&
          category === "CompArch" && ["binary", "finalNumbers", "formulereview", "hexadecimal", "mindgraph"].includes(quiz)) {
        room.partyOptions.competitionMode = false;
      }
      room.stage = "setup";
      room.category = category;
      room.quiz = quiz;
      room.netHubQuizId = category === "NetHub" ? netHubQuizId : null;
      room.quizTheme = message.quizTheme || "default";
      room.mixedSources = mixedSources;
      room.quizConfig = null;
      room.mindgraphState = null;
      room.mindgraphProgress = new Map();
      if (category === "Mindgraph") {
        room.partyOptions.competitionMode = true;
        room.stage = "quiz";
        room.quizConfig = { mindgraph: true };
        room.questionNumber = -1;
        room.players.forEach((member) => {
          member.score = 0;
          member.overallScore = 0;
          member.competitionCharge = 0;
          member.competitionShield = false;
          member.competitionStreakBonus = false;
          member.competitionStreakKeeper = false;
          member.competitionPowerupsUsed = 0;
          rememberPlayerScore(room, member);
        });
      }
      room.players.forEach((member) => { member.handoff = true; });
      broadcast(room, {
        type: "launch",
        category,
        quiz,
        netHubQuizId: room.netHubQuizId,
        quizTheme: room.quizTheme,
        mixedSources
      });
      break;
    }
    case "mindgraph-state": {
      if ((!player.host && !(room.hostDisplay && player.id === room.hostDisplayPlayerId)) ||
          room.category !== "Mindgraph" || !["setup", "quiz"].includes(room.stage)) {
        return sendError(socket, "Only the Mindgraph host can update the shared view.");
      }
      const state = message.state;
      const validView = ["graph", "practice", "final"].includes(state?.view);
      const validMode = ["multiple-choice", "advanced"].includes(state?.mode);
      const validIndex = (value) => value === undefined || Number.isInteger(value) && value >= 0;
      if (!validView || !validMode ||
          typeof state.dayId !== "string" && state.dayId !== null ||
          typeof state.topicId !== "string" && state.topicId !== null ||
          !validIndex(state.questionIndex) || !validIndex(state.finalIndex)) {
        return sendError(socket, "Invalid Mindgraph state.");
      }
      room.mindgraphState = {
        view: state.view,
        dayId: state.dayId,
        topicId: state.topicId,
        mode: state.mode,
        questionIndex: state.questionIndex ?? 0,
        finalIndex: state.finalIndex ?? 0,
        updatedByPlayerId: player.id
      };
      broadcastRoom(room);
      break;
    }
    case "mindgraph-progress": {
      if (room.category !== "Mindgraph" || !["setup", "quiz"].includes(room.stage)) {
        return sendError(socket, "The Mindgraph room is not active.");
      }
      const progress = message.progress;
      const completedTopicIds = progress?.completedTopicIds;
      if (!progress ||
          !Number.isInteger(progress.completedTopics) || progress.completedTopics < 0 || progress.completedTopics > 30 ||
          (completedTopicIds !== undefined &&
            (!Array.isArray(completedTopicIds) || completedTopicIds.length > 30 ||
              completedTopicIds.some((topicId) => typeof topicId !== "string" || topicId.length > 80) ||
              new Set(completedTopicIds).size !== completedTopicIds.length)) ||
          !Number.isInteger(progress.advancedTopics) || progress.advancedTopics < 0 || progress.advancedTopics > 30 ||
          typeof progress.finalCompleted !== "boolean" ||
          !Number.isFinite(progress.finalScore) || progress.finalScore < 0) {
        return sendError(socket, "Invalid Mindgraph progress.");
      }
      room.mindgraphProgress.set(player.id, {
        completedTopics: progress.completedTopics,
        ...(Array.isArray(completedTopicIds)
          ? { completedTopicIds: [...completedTopicIds] }
          : {}),
        advancedTopics: progress.advancedTopics,
        finalCompleted: progress.finalCompleted,
        finalScore: progress.finalScore
      });
      broadcastRoom(room);
      break;
    }
    case "party-options": {
      if (!player.host || room.stage !== "lobby") {
        return sendError(socket, "Only the host can change party options in the lobby.");
      }
      const options = message.options;
      if (!options || typeof options.showPlayerScores !== "boolean" ||
          typeof options.showLockedAnswers !== "boolean" ||
          typeof options.earlyPointBonus !== "boolean" ||
          (options.competitionMode !== undefined && typeof options.competitionMode !== "boolean")) {
        return sendError(socket, "Invalid party options.");
      }
      if (options.competitionMode === true && !room.hostDisplay) {
        return sendError(socket, "Competition Mode requires Host Display.");
      }
      room.partyOptions = {
        showPlayerScores: options.showPlayerScores,
        showLockedAnswers: options.showLockedAnswers,
        earlyPointBonus: options.earlyPointBonus,
        competitionMode: options.competitionMode === true
      };
      broadcastRoom(room);
      break;
    }
    case "host-display-options": {
      if (!player.host || room.stage !== "lobby") {
        return sendError(socket, "Only the host can change Host Display in the lobby.");
      }
      if (typeof message.enabled !== "boolean" ||
          !(message.playerId === "" || typeof message.playerId === "string")) {
        return sendError(socket, "Invalid Host Display settings.");
      }
      const selectedPlayer = message.playerId ? findPlayer(room, message.playerId) : null;
      if (message.enabled && message.playerId &&
          (!selectedPlayer || selectedPlayer.host || selectedPlayer.fakePlayer ||
            selectedPlayer.id === player.id)) {
        return sendError(socket, "Choose an account belonging to another player in the room.");
      }
      room.hostDisplay = message.enabled;
      room.hostDisplayPlayerId = message.enabled ? selectedPlayer?.id || null : null;
      if (!room.hostDisplay) room.partyOptions.competitionMode = false;
      broadcastRoom(room);
      break;
    }
    case "replay": {
      if (!player.host || room.stage !== "results") {
        return sendError(socket, "Only the host can replay the party quiz.");
      }
      if (room.players.size < 2) {
        return sendError(socket, "At least two players must remain in the party to replay.");
      }
      if (!allReady(room)) {
        return sendError(socket, "Wait until every player has reconnected before replaying.");
      }
      room.stage = "setup";
      room.quizConfig = null;
      room.question = null;
      room.answers = new Map();
      room.writtenDrafts = new Map();
      room.answersLocked = [];
      room.allInDecisions = new Map();
      room.splitAnswers = new Map();
      room.topThiefPlayerId = null;
      room.iceyPlayerIds.clear();
      room.jinxPlayerIds.clear();
      clearCompetitionCaptcha(room);
      room.switchRequests.clear();
      room.copycatRequests.clear();
      room.bounties = [];
      room.scrambleRemaining.clear();
      room.revealPlayersUsed = false;
      room.players.forEach((member) => { member.competitionShield = false; });
      room.reveal = null;
      room.firstCorrectPlayerId = null;
      room.players.forEach((member) => {
        if (member.expireTimer) clearTimeout(member.expireTimer);
        member.expireTimer = null;
        member.handoff = true;
      });
      resetRoomQuizScores(room);
      broadcast(room, {
        type: "replay",
        category: room.category,
        quiz: room.quiz,
        netHubQuizId: room.netHubQuizId,
        quizTheme: room.quizTheme,
        mixedSources: room.mixedSources
      });
      break;
    }
    case "choose-new-quiz": {
      if (!player.host || room.stage !== "results") {
        return sendError(socket, "Only the host can choose another party quiz.");
      }
      if (!allReady(room)) {
        return sendError(socket, "Wait until every player has reconnected before returning to the lobby.");
      }
      room.stage = "lobby";
      room.category = null;
      room.quiz = null;
      room.netHubQuizId = null;
      room.quizTheme = null;
      room.mixedSources = null;
      room.quizConfig = null;
      room.mindgraphState = null;
      room.mindgraphProgress = new Map();
      room.question = null;
      room.answers = new Map();
      room.answersLocked = [];
      room.allInDecisions = new Map();
      room.splitAnswers = new Map();
      room.topThiefPlayerId = null;
      room.iceyPlayerIds.clear();
      room.jinxPlayerIds?.clear();
      clearCompetitionCaptcha(room);
      room.switchRequests?.clear();
      room.copycatRequests?.clear();
      room.bounties = [];
      room.reveal = null;
      room.firstCorrectPlayerId = null;
      room.players.forEach((member) => {
        if (member.expireTimer) clearTimeout(member.expireTimer);
        member.expireTimer = null;
        member.handoff = true;
      });
      resetRoomQuizScores(room);
      broadcast(room, { type: "choose-new-quiz" });
      broadcastRoom(room);
      break;
    }
    case "quiz-config": {
      if (!player.host || room.stage !== "setup") {
        return sendError(socket, "Only the host can change quiz settings.");
      }
      const config = message.config;
      const timeLimits = [10, 20, 30, 60, 100, 150];
      if (!config || !Number.isInteger(config.questionCount) ||
          config.questionCount < 1 || config.questionCount > maxQuizQuestions ||
          !["random", "static"].includes(config.orderMode) ||
          !(config.timeLimitMinutes === null || timeLimits.includes(config.timeLimitMinutes)) ||
          !(config.perQuestionTimeMinutes === null ||
            (Number.isInteger(config.perQuestionTimeMinutes) &&
              config.perQuestionTimeMinutes >= 1 && config.perQuestionTimeMinutes <= 60)) ||
          !Array.isArray(config.reviewSections) || config.reviewSections.length > 50 ||
          !config.reviewSections.every((section) => typeof section === "string" && section.length <= 100)) {
        return sendError(socket, "Invalid quiz settings.");
      }
      room.quizConfig = {
        questionCount: config.questionCount,
        orderMode: config.orderMode,
        timeLimitMinutes: config.timeLimitMinutes,
        perQuestionTimeMinutes: config.perQuestionTimeMinutes,
        reviewSections: [...new Set(config.reviewSections)]
      };
      broadcastRoom(room);
      break;
    }
    case "quiz-start": {
      if (!player.host || room.stage !== "setup") return sendError(socket, "Only the host can start the quiz.");
      const config = message.config;
      if (!config || !Array.isArray(config.questionSequence) ||
          config.questionSequence.length < 1 || config.questionSequence.length > maxQuizQuestions ||
          !config.questionSequence.every((index) => Number.isInteger(index) && index >= 0) ||
          (config.questionPartSequence !== undefined &&
            (!Array.isArray(config.questionPartSequence) ||
             config.questionPartSequence.length !== config.questionSequence.length ||
             !config.questionPartSequence.every((partIndex) =>
               partIndex === null || Number.isInteger(partIndex) && partIndex >= 0
             )))) {
        return sendError(socket, "Invalid quiz question sequence.");
      }
      if (config.questionPresentation !== undefined &&
          (config.questionPresentation !== "word-match" ||
            !["CompArch", "CloudComp"].includes(room.category) ||
            room.quiz !== "finalExam")) {
        return sendError(socket, "Invalid Word Match quiz presentation.");
      }
      const proceduralType = room.category === "CompArch" && room.quiz === "binary" ? "binary"
        : room.category === "CompArch" && room.quiz === "finalNumbers" ? "finalNumbers"
        : room.category === "CompArch" && room.quiz === "formulereview" ? "formulereview"
        : room.category === "CompArch" && room.quiz === "hexadecimal" ? "hexadecimal" : null;
      if (isCompetitionMode(room) && proceduralType) {
        return sendError(socket, "Competition Mode is only available for standard multiple-choice quizzes.");
      }
      if ((proceduralType && (config.proceduralType !== proceduralType ||
          !config.proceduralSettings || typeof config.proceduralSettings !== "object" ||
          Array.isArray(config.proceduralSettings))) ||
          (!proceduralType && config.proceduralType !== undefined)) {
        return sendError(socket, "Invalid procedural quiz settings.");
      }
      if (proceduralType) {
        const settings = config.proceduralSettings;
        const gameTypes = proceduralType === "formulereview"
          ? ["sequence"]
          : proceduralType === "binary"
          ? ["conversion", "operation", "twos"]
          : proceduralType === "finalNumbers"
            ? ["mixed"]
            : ["conversion", "operation"];
        const operations = ["+", "-", "*", "/"];
        const validQuestions = settings.questions === "endless" ||
          Number.isInteger(settings.questions) && settings.questions >= 1 && settings.questions <= maxQuizQuestions;
        const validTimer = settings.timerLimit === 0 ||
          Number.isInteger(settings.timerLimit) && settings.timerLimit >= 1 && settings.timerLimit <= 60;
        const validFormulaOrder = proceduralType !== "formulereview" ||
          Array.isArray(settings.formulaOrder) &&
          settings.formulaOrder.length === formulaReviewFormulaIds.size &&
          new Set(settings.formulaOrder).size === formulaReviewFormulaIds.size &&
          settings.formulaOrder.every((formulaId) => formulaReviewFormulaIds.has(formulaId));
        const validFormulaReviewMode = proceduralType !== "formulereview" ||
          ["full", "questions-only"].includes(settings.reviewMode) &&
          settings.questions === (settings.reviewMode === "full"
            ? formulaReviewFullRoundCount
            : formulaReviewQuestionsOnlyRoundCount);
        const validSettings = gameTypes.includes(settings.gameType) &&
          operations.includes(settings.operation) && validQuestions && validTimer &&
          validFormulaOrder && validFormulaReviewMode &&
          typeof settings.guide === "boolean" && typeof settings.decimal === "boolean" &&
          (proceduralType !== "hexadecimal" ||
            (["b2h", "h2d", "d2h", "h2b"].includes(settings.conversionMode) &&
              typeof settings.hexGuide === "boolean"));
        if (!validSettings || config.questionSequence.length !==
            (settings.questions === "endless" ? maxQuizQuestions : settings.questions)) {
          return sendError(socket, "Invalid procedural quiz settings.");
        }
      }
      room.quizConfig = { ...config, partyOptions: room.partyOptions };
      room.stage = "quiz";
      room.questionNumber = -1;
      room.players.forEach((member) => {
        member.score = 0;
        member.competitionCharge = 0;
        member.competitionShield = false;
        member.competitionStreakBonus = false;
        member.competitionStreakKeeper = false;
        member.competitionPowerupsUsed = 0;
        rememberPlayerScore(room, member);
      });
      room.iceyPlayerIds.clear();
      room.scrambleRemaining.clear();
      room.jinxPlayerIds?.clear();
      room.switchRequests?.clear();
      room.copycatRequests?.clear();
      room.bounties = [];
      broadcast(room, {
        type: "quiz-start",
        config: room.quizConfig,
        players: publicRoom(room).players
      });
      break;
    }
    case "dev-jump-question": {
      if (!player.host || room.stage !== "quiz") {
        return sendError(socket, "Only the host can jump to a question during the quiz.");
      }
      const questionNumber = message.questionNumber;
      if (!Number.isInteger(questionNumber) ||
          questionNumber < 0 ||
          questionNumber >= room.quizConfig.questionSequence.length) {
        return sendError(socket, "Choose a question in the active quiz.");
      }
      room.questionNumber = questionNumber - 1;
      room.question = null;
      room.answers = new Map();
      room.answersLocked = [];
      room.activity = new Map();
      room.ghostRequests.clear();
      room.firstCorrectPlayerId = null;
      room.firstAnsweredPlayerId = null;
      room.reveal = null;
      room.allInDecisions = new Map();
      room.splitAnswers = new Map();
      room.topThiefPlayerId = null;
      broadcast(room, { type: "dev-jump-question", questionNumber });
      break;
    }
    case "question": {
      const isDisplayPlayer = room.hostDisplay && player.id === room.hostDisplayPlayerId;
      if ((!player.host && !isDisplayPlayer) || room.stage !== "quiz") {
        return sendError(socket, "Only the host or selected Host Display player can advance questions.");
      }
      if (room.quizConfig.proceduralType) {
        const {
          questionNumber, prompt, challenge, badge, answerKind, correctAnswer,
          displayBits, options, tolerance, displayAnswer
        } = message;
        const validChoiceOptions = answerKind === "choice" &&
          Array.isArray(options) && options.length >= 2 && options.length <= 24 &&
          options.every((option) => typeof option === "string" &&
            option.trim().length > 0 && option.length <= 160) &&
          new Set(options).size === options.length &&
          typeof correctAnswer === "string" && options.includes(correctAnswer);
        if (!Number.isInteger(questionNumber) || questionNumber !== room.questionNumber + 1 ||
            questionNumber >= room.quizConfig.questionSequence.length ||
            room.quizConfig.questionSequence[questionNumber] !== questionNumber ||
            typeof prompt !== "string" || !prompt.trim() || prompt.length > 180 ||
            typeof challenge !== "string" || !challenge.trim() || challenge.length > 160 ||
            typeof badge !== "string" || !badge.trim() || badge.length > 48 ||
            !["binary", "number", "text", "freeText", "choice"].includes(answerKind) ||
            (answerKind === "choice" ? !validChoiceOptions : options !== undefined) ||
            typeof correctAnswer !== "string" ||
            correctAnswer.length > (answerKind === "freeText" ? 40 : answerKind === "choice" ? 160 : 24) ||
            !correctAnswer.trim() ||
            (answerKind === "freeText" &&
              !/^-?[0-9A-Fa-f]+(?:\.[0-9A-Fa-f]+)?$/.test(correctAnswer.trim())) ||
            (tolerance !== undefined &&
              (answerKind !== "freeText" || !Number.isFinite(tolerance) || tolerance <= 0 || tolerance > 1)) ||
            (displayAnswer !== undefined &&
              (answerKind !== "freeText" || typeof displayAnswer !== "string" ||
                !displayAnswer.trim() || displayAnswer.length > 40)) ||
            (displayBits !== undefined && (typeof displayBits !== "string" || !/^[01]{8}$/.test(displayBits)))) {
          return sendError(socket, "Invalid procedural quiz question.");
        }
        room.questionNumber = questionNumber;
        room.revealPlayersUsed = false;
        room.question = {
          procedural: true,
          questionNumber,
          prompt: prompt.trim(),
          challenge: challenge.trim(),
          badge: badge.trim(),
          answerKind,
          correctAnswer: correctAnswer.trim(),
          ...(answerKind === "choice" ? { options } : {}),
          ...(tolerance !== undefined ? { tolerance } : {}),
          ...(displayAnswer !== undefined ? { displayAnswer: displayAnswer.trim() } : {}),
          ...(displayBits ? { displayBits } : {})
        };
        room.answers = new Map();
        room.allInDecisions = new Map();
        room.splitAnswers = new Map();
        room.topThiefPlayerId = null;
        room.ghostRequests.clear();
        room.answersLocked = [];
        room.activity = new Map();
        room.players.forEach((member) => {
          room.activity.set(member.id, room.hostDisplay && member.host ? "answered" : "thinking");
        });
        const hostDisplayHost = [...room.players.values()].find((member) => member.host);
        if (room.hostDisplay && hostDisplayHost) {
          room.answers.set(hostDisplayHost.id, null);
          room.answersLocked.push(hostDisplayHost.id);
        }
        const fakePlayers = [...room.players.values()].filter((member) => member.fakePlayer);
        fakePlayers.forEach((fakePlayer) => {
          room.answers.set(fakePlayer.id, "0");
          room.answersLocked.push(fakePlayer.id);
          room.activity.set(fakePlayer.id, "answered");
        });
        room.firstCorrectPlayerId = null;
        room.firstAnsweredPlayerId = null;
        room.topThiefPlayerId = null;
        room.reveal = null;
        broadcast(room, {
          type: "question",
          questionNumber,
          procedural: true,
          prompt: room.question.prompt,
          challenge: room.question.challenge,
          badge: room.question.badge,
          answerKind: room.question.answerKind,
          ...(room.question.options ? { options: room.question.options } : {}),
          ...(room.question.tolerance !== undefined ? { tolerance: room.question.tolerance } : {}),
          ...(room.question.displayBits ? { displayBits: room.question.displayBits } : {})
        });
        revealIfReady(room);
        break;
      }
      const { questionNumber, questionIndex, answerOrder } = message;
      const expectedPartIndex = room.quizConfig.questionPartSequence?.[questionNumber] ?? null;
      const partIndex = message.partIndex ?? null;
      const partType = message.partType ?? null;
      const presentation = message.presentation ?? "multiple-choice";
      const wordMatchAnswerCount = message.wordMatchAnswerCount;
      const validWrittenPart = message.writtenPart &&
        typeof message.writtenPart === "object" &&
        !Array.isArray(message.writtenPart) &&
        typeof message.writtenPart.answer === "string" &&
        message.writtenPart.answer.length > 0 &&
        message.writtenPart.answer.length <= 2000 &&
        (message.writtenPart.keywords === undefined ||
          Array.isArray(message.writtenPart.keywords) &&
          message.writtenPart.keywords.length <= 24 &&
          message.writtenPart.keywords.every(
            (keyword) => typeof keyword === "string" && keyword.length > 0 && keyword.length <= 200
          ));
      if (!Number.isInteger(questionNumber) || questionNumber !== room.questionNumber + 1 ||
          questionNumber >= room.quizConfig.questionSequence.length ||
          room.quizConfig.questionSequence[questionNumber] !== questionIndex ||
          partIndex !== expectedPartIndex ||
          !["multiple-choice", "word-match"].includes(presentation) ||
          (presentation === "word-match" &&
            (partIndex !== null ||
              room.quizConfig.questionPresentation !== "word-match" ||
              !Number.isInteger(wordMatchAnswerCount) ||
              wordMatchAnswerCount < 1 ||
              wordMatchAnswerCount > 32)) ||
          (presentation !== "word-match" && wordMatchAnswerCount !== undefined) ||
          (partIndex === null
            ? partType !== null || message.writtenPart !== undefined
            : !["multiple-choice", "written"].includes(partType) ||
              partType === "written" && !validWrittenPart ||
              partType === "multiple-choice" && message.writtenPart !== undefined) ||
          !Array.isArray(answerOrder) || answerOrder.length < 2 || answerOrder.length > 4 ||
          !answerOrder.every((index) => Number.isInteger(index) && index >= 0 && index < 4) ||
          new Set(answerOrder).size !== answerOrder.length) {
        return sendError(socket, "Invalid quiz question.");
      }
      room.questionNumber = questionNumber;
      room.revealPlayersUsed = false;
      const correctIndex = message.correctIndex;
      if (!Number.isInteger(correctIndex) || !answerOrder.includes(correctIndex)) {
        return sendError(socket, "Invalid correct-answer reference.");
      }
      const scrambledPlayerIds =
        partType === "written" || presentation === "word-match"
          ? []
          : getScrambledPlayerIds(room);
      room.iceyPlayerIds.clear();
       room.jinxPlayerIds?.clear();
       clearCompetitionCaptcha(room);
       room.switchRequests?.clear();
       room.copycatRequests?.clear();
       room.bounties = [];
      room.question = {
        questionNumber,
        questionIndex,
        answerOrder,
        correctIndex,
        presentation,
        ...(presentation === "word-match" ? { wordMatchAnswerCount } : {}),
        ...(partIndex !== null ? { partIndex, partType } : {}),
        ...(partType === "written" ? { writtenPart: message.writtenPart } : {}),
        scrambledPlayerIds
      };
      room.writtenResponses = new Map();
      room.writtenDrafts = new Map();
      room.writtenPoints = new Map();
      decrementScrambleTurns(room, scrambledPlayerIds);
      room.answersLocked = [];
      room.activity = new Map();
      room.answers = new Map();
      room.allInDecisions = new Map();
      room.splitAnswers = new Map();
      room.topThiefPlayerId = null;
      room.ghostRequests.clear();
      clearCompetitionCaptcha(room);
      const hostDisplayHost = [...room.players.values()].find((member) => member.host);
      if (room.hostDisplay && hostDisplayHost) {
        room.answers.set(hostDisplayHost.id, null);
        room.answersLocked.push(hostDisplayHost.id);
      }
      room.firstCorrectPlayerId = null;
      room.firstAnsweredPlayerId = null;
      room.topThiefPlayerId = null;
      room.reveal = null;
      const fakePlayers = [...room.players.values()].filter((member) => member.fakePlayer);
      for (const fakePlayer of fakePlayers) {
        const wrongAnswers = room.question.answerOrder.filter(
          (answerIndex) => answerIndex !== correctIndex
        );
        const answerIndex = randomInt(100) < 65
          ? correctIndex
          : wrongAnswers[randomInt(wrongAnswers.length)];
        room.answers.set(fakePlayer.id, answerIndex);
        room.answersLocked.push(fakePlayer.id);
        room.allInDecisions.set(fakePlayer.id, false);
      }
      broadcast(room, {
        type: "question",
        questionNumber: room.question.questionNumber,
        questionIndex: room.question.questionIndex,
        answerOrder: room.question.answerOrder,
        presentation: room.question.presentation,
        ...(room.question.presentation === "word-match"
          ? { wordMatchAnswerCount: room.question.wordMatchAnswerCount }
          : {}),
        ...(Number.isInteger(partIndex) ? { partIndex, partType } : {}),
        scrambledPlayerIds,
        iceyPlayerIds: [...room.iceyPlayerIds],
        scrambledPlayers: getActiveScrambles(room),
        ...(partType === "written" ? { writtenDrafts: [] } : {})
      });
      revealIfReady(room);
      if (!room.reveal && fakePlayers.length > 0) {
        const startingLockedCount = room.answers.size - fakePlayers.length;
        fakePlayers.forEach((fakePlayer, index) => {
          broadcast(room, {
            type: "answer-locked",
            ...(room.partyOptions.showLockedAnswers ? { playerId: fakePlayer.id } : {}),
            lockedCount: startingLockedCount + index + 1,
            ...(room.partyOptions.showLockedAnswers
              ? { answerIndex: room.answers.get(fakePlayer.id) }
              : {})
          });
        });
      }
      break;
    }
    case "written-draft": {
      if (room.stage !== "quiz" || !room.question ||
          room.question.partType !== "written" || room.reveal ||
          message.questionNumber !== room.questionNumber) {
        return sendError(socket, "There is no open written response.");
      }
      if (room.hostDisplay && player.host) {
        return sendError(socket, "The host display cannot submit a written response.");
      }
      if (room.answers.has(player.id)) {
        return sendError(socket, "Your answer is already locked in.");
      }
      if (typeof message.text !== "string" || message.text.length > 2000) {
        return sendError(socket, "Enter a valid written draft.");
      }
      if (message.text.trim()) room.writtenDrafts.set(player.id, message.text);
      else room.writtenDrafts.delete(player.id);
      broadcast(room, {
        type: "written-draft",
        questionNumber: room.questionNumber,
        playerId: player.id,
        playerName: player.name,
        text: message.text,
        locked: false
      });
      break;
    }
    case "answer": {
      if (room.stage !== "quiz" || !room.question) return sendError(socket, "There is no open question.");
      if (room.hostDisplay && player.host) {
        return sendError(socket, "The host is displaying the quiz and cannot submit an answer.");
      }
      if (message.questionNumber !== room.questionNumber) return sendError(socket, "That question is no longer open.");
      if (room.answers.has(player.id)) return sendError(socket, "Your answer is already locked in.");
      if (room.captchaPlayerIds?.has(player.id)) {
        if (message.answerIndex === null) {
          const challenge = room.captchaChallenges?.get(player.id);
          if (!challenge) {
            return sendError(socket, "Your Captcha challenge is unavailable.");
          }
          forfeitCompetitionCaptcha(room, player.id, challenge.id);
          send(socket, { type: "answer-confirmed" });
          break;
        }
        return sendError(socket, "Solve the Captcha before locking in your answer.");
      }
      if (room.question.procedural) {
        const answerLimit = room.question.answerKind === "freeText"
          ? 40
          : room.question.answerKind === "choice" ? 160 : 24;
        if (typeof message.answer !== "string" ||
            message.answer.length > answerLimit) {
          return sendError(socket, "Enter a valid answer.");
        }
        const answer = message.answer.trim();
        if ((room.question.answerKind === "binary" && !/^[01]{8}$/.test(answer)) ||
            (room.question.answerKind === "number" && !/^\d{1,3}$/.test(answer)) ||
            (room.question.answerKind === "text" && !/^[0-9a-fA-F]{1,6}$/.test(answer)) ||
            (room.question.answerKind === "choice" && !room.question.options.includes(answer)) ||
            (room.question.answerKind === "freeText" &&
              (answer.length > 40 || !/^(?:0x)?-?[0-9A-Fa-f]+(?:\.[0-9A-Fa-f]+)?$/i.test(answer)))) {
          return sendError(socket, "Enter an answer in the requested format.");
        }
        room.answers.set(player.id, answer);
        room.activity.set(player.id, "answered");
        if (proceduralAnswersMatch(room.question, answer)) {
          if (room.firstCorrectPlayerId === null) room.firstCorrectPlayerId = player.id;
        }
        room.answersLocked = [...room.answers.keys()];
        if (!canRevealRoomAnswers(room)) {
          broadcast(room, {
            type: "answer-locked",
            playerId: player.id,
            lockedCount: room.answers.size
          });
          send(player.socket, { type: "answer-confirmed" });
          return;
        }
        send(player.socket, { type: "answer-confirmed" });
        revealRoomAnswers(room);
        break;
      }
      const writtenResponseQuestion =
        room.question.partType === "written" &&
        typeof message.writtenResponse === "string";
      if (!writtenResponseQuestion && message.answerIndex !== null &&
          (!Number.isInteger(message.answerIndex) || !room.question.answerOrder.includes(message.answerIndex))) {
        return sendError(socket, "Choose one of the available answers.");
      }
      let writtenPoints = 0;
      let answerIndex = message.answerIndex;
      if (room.question.presentation === "word-match") {
        if (message.answerIndex === null) {
          if (message.writtenResponse !== undefined) {
            return sendError(socket, "A skipped Word Match response cannot include an answer.");
          }
        } else {
          if (typeof message.writtenResponse !== "string" ||
              !message.writtenResponse.trim() ||
              message.writtenResponse.length > 2000) {
            return sendError(socket, "Enter a valid Word Match response.");
          }
          let wordMatchResponse;
          try {
            wordMatchResponse = JSON.parse(message.writtenResponse);
          } catch {
            return sendError(socket, "Enter a valid Word Match response.");
          }
          if (!Array.isArray(wordMatchResponse) ||
              wordMatchResponse.length !== room.question.wordMatchAnswerCount ||
              !wordMatchResponse.every((word) =>
                typeof word === "string" &&
                word.trim().length > 0 &&
                word.length <= 100 &&
                !/\s/u.test(word.trim())
              )) {
            return sendError(socket, "Enter one word for every Word Match blank.");
          }
          room.writtenResponses.set(player.id, JSON.stringify(wordMatchResponse));
        }
      } else if (room.question.partType === "written") {
        if (message.answerIndex === null) {
          if (message.writtenResponse !== undefined) {
            return sendError(socket, "A skipped written response cannot include an answer.");
          }
        } else {
          if (typeof message.writtenResponse !== "string" ||
              !message.writtenResponse.trim() ||
              message.writtenResponse.length > 2000) {
            return sendError(socket, "Enter a valid written response.");
          }
          writtenPoints = multiPart.gradePart(
            { ...room.question.writtenPart, type: "written" },
            message.writtenResponse
          ).points;
          answerIndex = writtenPoints === 3
            ? room.question.correctIndex
            : room.question.answerOrder.find((index) => index !== room.question.correctIndex);
          room.writtenResponses.set(player.id, message.writtenResponse.trim());
          room.writtenPoints.set(player.id, writtenPoints);
        }
      } else if (message.writtenResponse !== undefined) {
        return sendError(socket, "Written responses are not accepted for this question.");
      }
      if (room.splitAnswers.get(player.id)?.includes(answerIndex)) {
        return sendError(socket, "That answer was removed by Split. Choose one of the remaining answers.");
      }
      room.answers.set(player.id, answerIndex);
      if (room.question.partType === "written") {
        const text = room.writtenResponses.get(player.id) || "";
        if (text) room.writtenDrafts.set(player.id, text);
        else room.writtenDrafts.delete(player.id);
        broadcast(room, {
          type: "written-draft",
          questionNumber: room.questionNumber,
          playerId: player.id,
          playerName: player.name,
          text,
          locked: true
        });
      }
      const switchTargetId = room.switchRequests?.get(player.id);
      let switchApplied = false;
      if (switchTargetId && room.answers.has(switchTargetId) &&
          Number.isInteger(room.answers.get(switchTargetId))) {
        const targetAnswer = room.answers.get(switchTargetId);
        room.answers.set(switchTargetId, answerIndex);
        room.answers.set(player.id, targetAnswer);
        room.switchRequests.delete(player.id);
        switchApplied = true;
        room.firstCorrectPlayerId = [...room.answers.entries()]
          .find(([, answerIndex]) => answerIndex === room.question.correctIndex)?.[0] || null;
        broadcast(room, {
          type: "switch-applied",
          playerId: player.id,
          targetPlayerId: switchTargetId,
          selectedIndex: targetAnswer
        });
      }
      const ghostRequesters = room.ghostRequests.get(player.id);
      if (ghostRequesters) {
        for (const requesterId of ghostRequesters) {
          const requester = room.players.get(requesterId);
          if (requester?.socket?.readyState === WebSocket.OPEN) {
            send(requester.socket, {
              type: "ghost-answer-revealed",
              targetPlayerId: player.id,
              answerIndex
            });
          }
        }
        room.ghostRequests.delete(player.id);
      }
      if (room.firstAnsweredPlayerId === null) room.firstAnsweredPlayerId = player.id;
      if (answerIndex === room.question.correctIndex && room.firstCorrectPlayerId === null) {
        room.firstCorrectPlayerId = player.id;
      }
      room.answersLocked = [...room.answers.keys()];
      broadcast(room, {
        type: "answer-locked",
        ...(room.partyOptions.showLockedAnswers || room.revealPlayersUsed
          ? { playerId: player.id }
          : {}),
        lockedCount: room.answers.size,
        ...(room.partyOptions.showLockedAnswers || room.revealPlayersUsed
          ? { answerIndex: room.answers.get(player.id) }
          : {})
      });
      if (switchApplied &&
          (room.partyOptions.showLockedAnswers || room.revealPlayersUsed)) {
        broadcast(room, {
          type: "answer-locked",
          playerId: switchTargetId,
          lockedCount: room.answers.size,
          answerIndex: room.answers.get(switchTargetId)
        });
      }
      send(player.socket, {
        type: "answer-confirmed",
        ...(room.mindgraphMode
          ? {
              correct: room.answers.get(player.id) === room.question.correctIndex,
              correctIndex: room.question.correctIndex
            }
          : {})
      });
      revealIfReady(room);
      break;
    }
    case "all-in-decision": {
      if (!isCompetitionMode(room) || room.stage !== "quiz" || !room.question ||
          room.reveal || room.answers.size === room.players.size ||
          room.question.procedural || message.allIn !== true ||
          message.questionNumber !== room.questionNumber) {
        return sendError(socket, "All In is only available before the question is revealed.");
      }
      if (room.hostDisplay && player.host) {
        return sendError(socket, "The Host Display cannot choose a wager.");
      }
      if (player.score <= 0) {
        return sendError(socket, "You need points to go All In.");
      }
      if (room.allInDecisions.has(player.id)) {
        return sendError(socket, "Your All In wager is already locked.");
      }
      room.allInDecisions.set(player.id, true);
      const allInChainCount = getAllInChainCount(room);
      broadcast(room, {
        type: "all-in-locked",
        playerId: player.id,
        playerName: player.name,
        allIn: true,
        allInChainCount,
        allInMultiplier: allInChainCount + 1,
        lockedCount: room.allInDecisions.size
      });
      break;
    }
    case "competition-powerup": {
      if (!isCompetitionMode(room) || room.stage !== "quiz" || !room.question ||
          room.question.procedural || typeof message.powerup !== "string") {
        return sendError(socket, "Competition Mode powerups are not available.");
      }
      if (room.question.partType === "written" &&
          ["copycat", "scramble", "split", "switch"].includes(message.powerup)) {
        return sendError(socket, "That powerup is not available for a written response.");
      }
      if (room.hostDisplay && player.host) {
        return sendError(socket, "The Host Display cannot use powerups.");
      }
      if ((room.answers.has(player.id) && message.powerup !== "bounty") ||
          room.allInDecisions.has(player.id)) {
        return sendError(socket, "Powerups must be used before you lock your answer.");
      }
      const costs = {
        captcha: 50,
        icey: 5,
        split: 10,
        shield: 10,
        scramble: 15,
        ghost: 5,
        "streak-bonus": 10,
        "streak-keeper": 20,
        "charge-drain": 15,
        thief: 0,
        "top-thief": 30,
        "reveal-players": 10,
        switch: 20,
        jinx: 20,
        copycat: 15,
        bounty: 0
      };
      if (!Object.hasOwn(costs, message.powerup)) {
        return sendError(socket, "Choose a valid powerup.");
      }
      const powerupCost = costs[message.powerup];
      if (message.powerup !== "icey" && message.powerup !== "thief" &&
          player.competitionCharge < powerupCost) {
        return sendError(socket, "You do not have enough charge for that powerup.");
      }
      if (message.powerup === "switch") {
        const target = findPlayer(room, message.targetPlayerId);
        if (!target || target.id === player.id || target.host || target.fakePlayer ||
            target.socket?.readyState !== WebSocket.OPEN ||
            !room.answers.has(target.id) || !Number.isInteger(room.answers.get(target.id))) {
          return sendError(socket, "Switch requires another player who has already answered.");
        }
        if (room.switchRequests.has(player.id)) {
          return sendError(socket, "Switch is already pending for this question.");
        }
        player.competitionCharge -= powerupCost;
        room.switchRequests.set(player.id, target.id);
        send(player.socket, {
          type: "powerup-applied",
          powerup: "switch",
          targetPlayerId: target.id,
          pending: true
        });
        announcePowerup(room, player, "switch", [target]);
      } else if (message.powerup === "jinx") {
        const target = findPlayer(room, message.targetPlayerId);
        if (!target || target.id === player.id || target.host || target.fakePlayer ||
            target.socket?.readyState !== WebSocket.OPEN) {
          return sendError(socket, "Choose another connected player to Jinx.");
        }
        room.jinxPlayerIds.add(target.id);
        player.competitionCharge -= powerupCost;
        send(target.socket, { type: "player-jinx", playerId: target.id });
        send(player.socket, {
          type: "powerup-applied",
          powerup: "jinx",
          targetPlayerId: target.id
        });
        announcePowerup(room, player, "jinx", [target]);
      } else if (message.powerup === "captcha") {
        if (room.captchaPlayerIds.size > 0) {
          return sendError(socket, "Captcha is already active this question.");
        }
        const targets = [...room.players.values()].filter((target) =>
          target.id !== player.id &&
          !target.host &&
          !target.fakePlayer &&
          target.socket?.readyState === WebSocket.OPEN
        );
        if (targets.length === 0) {
          return sendError(socket, "There are no connected opponents to Captcha.");
        }
        const hasQuestionTimer =
          Number.isInteger(room.quizConfig?.perQuestionTimeMinutes) &&
          room.quizConfig.perQuestionTimeMinutes > 0;
        for (const target of targets) {
          const challenge = createCompetitionCaptchaChallenge(1);
          room.captchaPlayerIds.add(target.id);
          room.captchaChallenges.set(target.id, challenge);
          room.captchaSolvedCounts.set(target.id, 0);
          if (!hasQuestionTimer) {
            const playerDeadline = Date.now() + competitionCaptchaTimeoutMs;
            room.captchaDeadlines.set(target.id, playerDeadline);
            const timer = setTimeout(
              () => forfeitCompetitionCaptcha(room, target.id, challenge.id),
              competitionCaptchaTimeoutMs,
            );
            timer.unref();
            room.captchaTimers.set(target.id, timer);
          } else {
            room.captchaDeadlines.set(target.id, null);
          }
          sendCompetitionCaptcha(room, target.id, challenge);
        }
        player.competitionCharge -= powerupCost;
        send(player.socket, {
          type: "powerup-applied",
          powerup: "captcha",
          targetPlayerIds: targets.map((target) => target.id)
        });
        announcePowerup(room, player, "captcha", targets);
      } else if (message.powerup === "copycat") {
        if (room.copycatRequests.has(player.id)) {
          return sendError(socket, "Copycat is already active this question.");
        }
        room.copycatRequests.add(player.id);
        player.competitionCharge -= powerupCost;
        send(player.socket, {
          type: "powerup-applied",
          powerup: "copycat",
          pending: true
        });
        announcePowerup(room, player, "copycat");
      } else if (message.powerup === "bounty") {
        const target = findPlayer(room, message.targetPlayerId);
        const stake = message.stake;
        const prediction = message.prediction;
        if (!target || target.id === player.id || target.host || target.fakePlayer ||
            target.socket?.readyState !== WebSocket.OPEN) {
          return sendError(socket, "Choose another connected player for the bounty.");
        }
        if (room.answers.has(target.id)) {
          return sendError(socket, "Bounty targets must not have answered yet.");
        }
        if (!["correct", "wrong"].includes(prediction)) {
          return sendError(socket, "Choose whether the player will answer correctly or wrongly.");
        }
        if (![10, 20, 50].includes(stake)) {
          return sendError(socket, "Choose a bounty stake of 10, 20, or 50 charges.");
        }
        if ((player.competitionCharge || 0) < stake) {
          return sendError(socket, "You do not have enough charges for that bounty stake.");
        }
        player.competitionCharge -= stake;
        const bounty = {
          id: randomUUID(),
          playerId: player.id,
          targetPlayerId: target.id,
          prediction,
          stake,
          bets: new Map([[player.id, { prediction, amount: stake }]])
        };
        room.bounties.push(bounty);
        rememberPlayerScore(room, player);
        send(player.socket, {
          type: "powerup-applied",
          powerup: "bounty",
          bountyId: bounty.id,
          targetPlayerId: target.id,
          prediction,
          stake
        });
        broadcast(room, {
          type: "bounty-created",
          bountyId: bounty.id,
          playerId: player.id,
          playerName: player.name,
          targetPlayerId: target.id,
          targetName: target.name,
          prediction,
          stake
        });
        announcePowerup(room, player, "bounty", [target], [], { prediction, stake });
      } else if (message.powerup === "split") {
        const wrongAnswers = room.question.answerOrder.filter(
          (answerIndex) => answerIndex !== room.question.correctIndex
        );
        if (wrongAnswers.length < 2 || room.splitAnswers.has(player.id)) {
          return sendError(socket, "Split is not available for this question.");
        }
        const removedAnswers = [];
        while (removedAnswers.length < 2) {
          const index = randomInt(wrongAnswers.length);
          const [removed] = wrongAnswers.splice(index, 1);
          removedAnswers.push(removed);
        }
        room.splitAnswers.set(player.id, removedAnswers);
        player.competitionCharge -= powerupCost;
        send(player.socket, { type: "powerup-applied", powerup: "split", removedAnswers });
        announcePowerup(room, player, "split");
      } else if (message.powerup === "shield") {
        if (player.competitionShield) {
          return sendError(socket, "Your Shield is already active.");
        }
        player.competitionShield = true;
        player.competitionCharge -= powerupCost;
        send(player.socket, { type: "powerup-applied", powerup: "shield" });
        announcePowerup(room, player, "shield");
      } else if (message.powerup === "scramble") {
        if (room.scrambleRemaining.size > 0 ||
            room.question.scrambledPlayerIds?.length > 0) {
          return sendError(socket, "Scramble is already in effect.");
        }
        room.players.forEach((member) => {
          if (member.id !== player.id && !member.host && !member.fakePlayer) {
            room.scrambleRemaining.set(member.id, 3);
          }
        });
        player.competitionCharge -= powerupCost;
        send(player.socket, { type: "powerup-applied", powerup: "scramble", questions: 3 });
        announcePowerup(room, player, "scramble", [], [], { questions: 3 });
      } else if (message.powerup === "ghost") {
        const target = findPlayer(room, message.targetPlayerId);
        if (!target || target.id === player.id || target.host || target.fakePlayer ||
            target.socket?.readyState !== WebSocket.OPEN) {
          return sendError(socket, "Choose another connected player to inspect.");
        }
        player.competitionCharge -= powerupCost;
        if (room.answers.has(target.id)) {
          send(player.socket, {
            type: "powerup-applied",
            powerup: "ghost",
            targetPlayerId: target.id,
            answerIndex: room.answers.get(target.id)
          });
        } else {
          let ghostRequesters = room.ghostRequests.get(target.id);
          if (!ghostRequesters) {
            ghostRequesters = new Set();
            room.ghostRequests.set(target.id, ghostRequesters);
          }
          ghostRequesters.add(player.id);
          send(player.socket, {
            type: "powerup-applied",
            powerup: "ghost",
            targetPlayerId: target.id,
            pending: true
          });
        }
        announcePowerup(room, player, "ghost", [target]);
      } else if (message.powerup === "streak-bonus") {
        if (player.competitionStreakBonus) {
          return sendError(socket, "Your Streak Bonus is already active.");
        }
        player.competitionStreakBonus = true;
        player.competitionCharge -= powerupCost;
        send(player.socket, { type: "powerup-applied", powerup: "streak-bonus" });
        announcePowerup(room, player, "streak-bonus");
      } else if (message.powerup === "streak-keeper") {
        if (player.competitionStreakKeeper) {
          return sendError(socket, "Your Streak Keeper is already active.");
        }
        player.competitionStreakKeeper = true;
        player.competitionCharge -= powerupCost;
        send(player.socket, { type: "powerup-applied", powerup: "streak-keeper" });
        announcePowerup(room, player, "streak-keeper");
      } else if (message.powerup === "top-thief") {
        if (room.topThiefPlayerId) {
          return sendError(socket, "Top Thief is already active this question.");
        }
        room.topThiefPlayerId = player.id;
        player.competitionCharge -= powerupCost;
        send(player.socket, { type: "powerup-applied", powerup: "top-thief" });
        announcePowerup(room, player, "top-thief");
      } else if (message.powerup === "thief") {
        const target = findPlayer(room, message.targetPlayerId);
        if (!target || target.id === player.id || target.host || target.fakePlayer ||
            target.socket?.readyState !== WebSocket.OPEN) {
          return sendError(socket, "Choose another connected player to steal points from.");
        }
        const stolen = message.amount;
        if (!Number.isSafeInteger(stolen) || stolen < 1 ||
            stolen > Math.max(0, target.score || 0)) {
          return sendError(socket, "Choose a valid number of points to steal.");
        }
        const thiefCost = stolen * 2;
        if (player.competitionCharge < thiefCost) {
          return sendError(socket, "You do not have enough charge to steal that many points.");
        }
        target.score -= stolen;
        target.overallScore -= stolen;
        player.score += stolen;
        player.overallScore += stolen;
        player.competitionCharge -= thiefCost;
        rememberPlayerScore(room, target);
        rememberPlayerScore(room, player);
        send(player.socket, {
          type: "powerup-applied",
          powerup: "thief",
          targetPlayerId: target.id,
          amount: stolen
        });
        send(target.socket, {
          type: "thief-stolen",
          playerId: player.id,
          playerName: player.name,
          amount: stolen
        });
        announcePowerup(room, player, "thief", [target], [], { amount: stolen });
      } else if (message.powerup === "charge-drain") {
        const target = findPlayer(room, message.targetPlayerId);
        if (!target || target.id === player.id || target.host || target.fakePlayer ||
            target.socket?.readyState !== WebSocket.OPEN) {
          return sendError(socket, "Choose another connected player to drain.");
        }
        if ((target.competitionCharge || 0) <= 0) {
          return sendError(socket, "That player has no charge to drain.");
        }
        target.competitionCharge = 0;
        player.competitionCharge -= powerupCost;
        rememberPlayerScore(room, target);
        send(player.socket, {
          type: "powerup-applied",
          powerup: "charge-drain",
          targetPlayerId: target.id
        });
        announcePowerup(room, player, "charge-drain", [target]);
      } else if (message.powerup === "reveal-players") {
        if (room.partyOptions.showLockedAnswers) {
          return sendError(socket, "Reveal Players is only available while player answers are hidden.");
        }
        if (room.revealPlayersUsed) {
          return sendError(socket, "Reveal Players is already active this question.");
        }
        player.competitionCharge -= powerupCost;
        room.revealPlayersUsed = true;
        broadcast(room, {
          type: "reveal-players-activated",
          answeredPlayers: getAnsweredPlayers(room)
        });
        announcePowerup(room, player, "reveal-players");
      } else if (message.powerup === "icey") {
        const targetPlayerIds = message.targetPlayerIds;
        if (!Array.isArray(targetPlayerIds) || targetPlayerIds.length < 1 ||
            targetPlayerIds.length > room.players.size - 1 ||
            !targetPlayerIds.every((targetId) => typeof targetId === "string") ||
            new Set(targetPlayerIds).size !== targetPlayerIds.length) {
          return sendError(socket, "Choose one or more different players for Icey.");
        }
        const targets = targetPlayerIds.map((targetId) => findPlayer(room, targetId));
        if (targets.some((target) => !target || target.id === player.id || target.host ||
            target.fakePlayer || target.socket?.readyState !== WebSocket.OPEN)) {
          return sendError(socket, "Choose only other connected players for Icey.");
        }
        const iceyCost = powerupCost * targets.length;
        if (player.competitionCharge < iceyCost) {
          return sendError(socket, "You do not have enough charge for the selected Icey targets.");
        }
        const targetResults = [];
        for (const target of targets) {
          if (target.competitionShield) {
            target.competitionShield = false;
            targetResults.push({ playerId: target.id, blocked: true });
          } else {
            room.iceyPlayerIds.add(target.id);
            targetResults.push({ playerId: target.id, blocked: false });
            send(target.socket, { type: "player-icey", playerId: target.id });
          }
        }
        player.competitionCharge -= iceyCost;
        send(player.socket, {
          type: "powerup-applied",
          powerup: "icey",
          targets: targetResults
        });
        announcePowerup(
          room,
          player,
          "icey",
          targets,
          targetResults.filter((result) => result.blocked).map((result) => result.playerId)
        );
      } else {
        return sendError(socket, "Choose a valid powerup.");
      }
      copyPositivePowerup(room, player, message.powerup);
      player.competitionPowerupsUsed = (player.competitionPowerupsUsed || 0) + 1;
      rememberPlayerScore(room, player);
      broadcastRoom(room);
      break;
    }
    case "bounty-bet": {
      if (!isCompetitionMode(room) || room.stage !== "quiz" || !room.question ||
          room.reveal || !Array.isArray(room.bounties)) {
        return sendError(socket, "There is no active bounty to bet on.");
      }
      const bounty = room.bounties.find((entry) => entry.id === message.bountyId);
      if (!bounty) {
        return sendError(socket, "That bounty is no longer active.");
      }
      if (player.host || player.fakePlayer) {
        return sendError(socket, "Choose a player account to place a bounty bet.");
      }
      const prediction = message.prediction;
      const amount = message.amount;
      if (!["correct", "wrong"].includes(prediction)) {
        return sendError(socket, "Choose to bet on correct or wrong.");
      }
      if (prediction !== bounty.prediction) {
        return sendError(socket, "Bounty bets must match the selected prediction.");
      }
      if (![10, 20, 50].includes(amount)) {
        return sendError(socket, "Bounty bets must add 10, 20, or 50 charges.");
      }
      if ((player.competitionCharge || 0) < amount) {
        return sendError(socket, "You do not have enough charges for that bounty bet.");
      }
      if (bounty.bets.has(player.id)) {
        return sendError(socket, "You have already placed a bounty bet.");
      }
      player.competitionCharge -= amount;
      bounty.bets.set(player.id, { prediction, amount });
      rememberPlayerScore(room, player);
      send(player.socket, {
        type: "bounty-bet-placed",
        bountyId: bounty.id,
        prediction,
        amount
      });
      broadcast(room, {
        type: "bounty-bet",
        bountyId: bounty.id,
        playerId: player.id,
        playerName: player.name,
        prediction,
        amount
      });
      broadcastRoom(room);
      break;
    }
    case "player-progress": {
      if (room.stage !== "quiz" || !room.question?.procedural ||
          !["thinking", "answering"].includes(message.status) ||
          room.answers.has(player.id) || (room.hostDisplay && player.host)) {
        return sendError(socket, "That activity update is not available.");
      }
      room.activity.set(player.id, message.status);
      broadcast(room, { type: "player-progress", playerId: player.id, status: message.status });
      break;
    }
    case "skip-question": {
      const isHostDisplayController =
        room.hostDisplay && player.id === room.hostDisplayPlayerId;
      if (!player.host && !isHostDisplayController) {
        return sendError(socket, "Only the host or selected Host Display player can skip the question for everyone.");
      }
      if (room.stage !== "quiz" || !room.question || room.reveal) {
        return sendError(socket, "There is no open question to skip.");
      }
      if (message.questionNumber !== room.questionNumber) {
        return sendError(socket, "That question is no longer open.");
      }
      forfeitActiveCompetitionCaptchas(room);
      room.players.forEach((member) => {
        if (!room.answers.has(member.id)) room.answers.set(member.id, null);
      });
      room.answersLocked = [...room.answers.keys()];
      defaultUnchosenWagers(room);
      revealRoomAnswers(room);
      break;
    }
    case "question-timeout": {
      if (!player.host || room.stage !== "quiz" || !room.question) {
        return sendError(socket, "Only the host can time out the question.");
      }
      forfeitActiveCompetitionCaptchas(room);
      room.players.forEach((member) => {
        if (!room.answers.has(member.id)) room.answers.set(member.id, null);
      });
      room.answersLocked = [...room.answers.keys()];
      defaultUnchosenWagers(room);
      revealRoomAnswers(room);
      break;
    }
    case "next-question": {
      const isDisplayPlayer=room.hostDisplay && player.id===room.hostDisplayPlayerId;
      if ((!player.host && !isDisplayPlayer) || !room.reveal) {
        return sendError(socket, "Only the host or selected Host Display player can advance after answers are revealed.");
      }
      if (room.questionNumber + 1 >= room.quizConfig.questionSequence.length) {
        clearCompetitionCaptcha(room);
        room.stage = "results";
        broadcast(room, { type: "game-over", players: publicRoom(room).players });
      } else {
        room.reveal = null;
        room.question = null;
        room.activity = new Map();
        broadcast(room, { type: "next-question" });
      }
      break;
    }
    case "end-game": {
      const isDisplayPlayer=room.hostDisplay && player.id===room.hostDisplayPlayerId;
      if ((!player.host && !isDisplayPlayer) || room.stage !== "quiz") {
        return sendError(socket, "Only the host or selected Host Display player can end the quiz.");
      }
      clearCompetitionCaptcha(room);
      room.stage = "results";
      broadcast(room, {
        type: "game-over",
        players: publicRoom(room).players,
        reason: message.reason === "time" ? "time" : "ended"
      });
      break;
    }
    case "leave": {
      if (player.host && (room.stage === "quiz" || room.stage === "setup")) {
        room.stage = "results";
        broadcastExcept(room, {
          type: "game-over",
          players: publicRoom(room).players,
          reason: "player-left",
          departedPlayerId: player.id
        }, player.id);
      }
      send(socket, { type: "left" });
      removePlayer(room, player);
      break;
    }
    default:
      sendError(socket, "Unsupported game action.");
  }
}

function serveStatic(request, response) {
  const url = new URL(request.url, "http://localhost");
  if (url.pathname === "/presence") {
    servePresence(request, response);
    return;
  }
  if (url.pathname === "/healthz") {
    response.writeHead(200, {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "Access-Control-Allow-Origin": "*"
    }).end(JSON.stringify({ status: "ok" }));
    return;
  }
  let pathname;
  try {
    pathname = decodeURIComponent(url.pathname === "/" ? "/index.html" : url.pathname);
  } catch {
    response.writeHead(400).end("Bad request");
    return;
  }
  const pathParts = pathname.split("/").filter(Boolean);
  const filePath = path.resolve(root, `.${pathname}`);
  const privateFiles = new Set(["package.json", "package-lock.json", "server.js"]);
  if (!filePath.startsWith(root + path.sep) ||
      pathParts.some((part) => part.startsWith(".") || ["node_modules", "test", "data"].includes(part)) ||
      privateFiles.has(pathParts[0])) {
    response.writeHead(404).end("Not found");
    return;
  }
  fs.stat(filePath, (statError, stat) => {
    if (statError || !stat.isFile()) {
      response.writeHead(404).end("Not found");
      return;
    }
    response.writeHead(200, {
      "Content-Length": stat.size,
      "Content-Type": mimeTypes[path.extname(filePath).toLowerCase()] || "application/octet-stream",
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": path.extname(filePath) === ".html" ? "no-cache" : "public, max-age=300"
    });
    fs.createReadStream(filePath).pipe(response);
  });
}

const server = http.createServer((request, response) => {
  const pathname = new URL(request.url, "http://localhost").pathname;
  if (pathname.startsWith("/api/nethub/")) {
    if (["POST", "PUT", "DELETE"].includes(request.method)) {
      queueNetHubMutation(request, response);
    } else {
      serveNetHub(request, response);
    }
    return;
  }
  if (pathname === "/presence") {
    serveStatic(request, response);
    return;
  }
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { Allow: "GET, HEAD" }).end("Method not allowed");
    return;
  }
  serveStatic(request, response);
});
const webSocketServer = new WebSocketServer({ noServer: true, maxPayload: 600_000 });

server.on("upgrade", (request, socket, head) => {
  const url = new URL(request.url, "http://localhost");
  if (url.pathname !== "/party") {
    socket.write("HTTP/1.1 404 Not Found\r\n\r\n");
    socket.destroy();
    return;
  }
  webSocketServer.handleUpgrade(request, socket, head, (webSocket) => {
    webSocketServer.emit("connection", webSocket, request);
  });
});

webSocketServer.on("connection", (socket) => {
  socket.on("message", (message) => handleMessage(socket, message));
  socket.on("close", () => {
    const room = rooms.get(socket.roomCode);
    const player = room && findPlayer(room, socket.playerId);
    if (!player || player.socket !== socket) return;
    player.socket = null;
    if (room.stage === "results" || player.handoff) {
      player.expireTimer = setTimeout(() => {
        if (player.socket || room.players.get(player.id) !== player) return;
        if (player.host && (room.stage === "quiz" || room.stage === "setup")) {
          room.stage = "results";
          broadcastExcept(room, {
            type: "game-over",
            players: publicRoom(room).players,
            reason: "player-left",
            departedPlayerId: player.id
          }, player.id);
        }
        removePlayer(room, player);
      }, playerHandoffGraceMs);
      player.expireTimer.unref();
      return;
    }
    if (room.stage === "lobby") {
      removePlayer(room, player);
      return;
    }
    if (room.stage === "quiz" || room.stage === "setup") {
      if (player.host) {
        room.stage = "results";
        broadcastExcept(room, {
          type: "game-over",
          players: publicRoom(room).players,
          reason: "player-left",
          departedPlayerId: player.id
        }, player.id);
      }
      removePlayer(room, player);
      return;
    }
    removePlayer(room, player);
  });
});

server.listen(port, () => {
  console.log(`QuizHub is listening on http://localhost:${port}`);
});
