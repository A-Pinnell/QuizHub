(() => {
  "use strict";

  if (new URLSearchParams(window.location.search).get("finalNumbers") === "true") return;

  const $ = (id) => document.getElementById(id);
  const state = {
    gameType: document.body.dataset.gameType || "conversion",
    floatDirection: "encode",
    operation: "+",
    questions: 10,
    timerLimit: 30,
    music: true,
    sound: true,
    decimal: false,
    guide: false,
    current: 0,
    score: 0,
    correct: 0,
    incorrect: 0,
    answer: 0,
    first: 0,
    second: 0,
    conversionDirection: "b2d",
    userBits: [],
    remaining: 0,
    paused: false,
    accepting: false,
    nextPending: false,
    timerId: null,
    feedbackTimer: null
  };
  let party = null;
  let partyQuestion = null;
  let floatingPointQuestion = null;

  const music = $("music");
  const resolveAssetUrl = (path) => new URL(path, window.location.href).toString();
  const defaultMusicSource = music.src;
  const setupMusicSource = document.body.dataset.setupMusic
    ? resolveAssetUrl(document.body.dataset.setupMusic)
    : null;
  const gameMusicSource = document.body.dataset.gameMusic
    ? resolveAssetUrl(document.body.dataset.gameMusic)
    : null;
  const hasDedicatedMusic = Boolean(setupMusicSource && gameMusicSource);
  let musicMode = "setup";
  let setupMusicStarted = false;
  if (hasDedicatedMusic) {
    music.src = setupMusicSource;
  } else {
    music.src = window.quizHubPreferences.resolveQuizMusic(defaultMusicSource);
  }
  let introMusicMainSource = null;
  if (!hasDedicatedMusic) {
    const introSource = window.quizHubPreferences.resolveQuizMusicIntro();
    if (introSource) {
      introMusicMainSource = music.src;
      music.src = introSource;
    }
  }
  music.loop = hasDedicatedMusic
    ? true
    : !introMusicMainSource &&
      !window.quizHubPreferences.isQuizMusicRotation;
  const soundFiles = {
    correct: resolveAssetUrl("./sfx/Correct.wav"),
    highlight: resolveAssetUrl("./sfx/highlight.wav"),
    incorrect: resolveAssetUrl("./sfx/Incorrect.wav"),
    begin: resolveAssetUrl("./sfx/QuizBegin.wav"),
    popup: resolveAssetUrl("./sfx/Popup.wav"),
    started: resolveAssetUrl("./secret/Started.mp3")
  };
  const soundCache = {};
  let activeHighlightSound = null;
  Object.entries(soundFiles).forEach(([name, path]) => {
    const sound = new Audio(path);
    sound.preload = "auto";
    soundCache[name] = sound;
  });

  let audioContext = null;
  let audioUnlocked = false;
  const operationNames = { "+": "ADDITION", "-": "SUBTRACTION", "*": "MULTIPLICATION", "/": "DIVISION" };
  const operationSymbols = { "+": "+", "-": "−", "*": "×", "/": "÷" };

  function unlockBinaryAudio() {
    if (audioUnlocked) return;
    audioUnlocked = true;
    Object.values(soundCache).forEach(sound => {
      try {
        sound.load();
        sound.muted = false;
      } catch (_) {}
    });
  }

  function playSound(name) {
    if (!state.sound) return;
    if (name === "highlight" && activeHighlightSound &&
      !activeHighlightSound.paused && !activeHighlightSound.ended) return;
    unlockBinaryAudio();
    const soundName = window.quizHubPreferences.secretMode && ["popup", "begin", "select"].includes(name)
      ? "started"
      : name;
    const defaultSource = soundFiles[soundName];
    if (!defaultSource) return;
    const soundSource = window.quizHubPreferences.resolveSfx(soundName, defaultSource);
    const sound = soundSource === defaultSource
      ? soundCache[soundName].cloneNode()
      : new Audio(soundSource);
    if (name === "highlight") activeHighlightSound = sound;
    try {
      sound.currentTime = 0;
      sound.play().catch(() => {});
    } catch (_) {}
  }

  document.addEventListener("pointerdown", unlockBinaryAudio, { capture: true });
  document.addEventListener("touchstart", unlockBinaryAudio, { capture: true, passive: true });
  document.addEventListener("keydown", unlockBinaryAudio, { capture: true });

  function show(screenId) {
    ["setupScreen", "gameScreen", "resultsScreen"].forEach(id => $(id).classList.toggle("hidden", id !== screenId));
  }

  function chooseGroup(containerId, callback) {
    const container = $(containerId);
    if (!container) return;
    container.querySelectorAll(".choice").forEach(button => button.addEventListener("click", () => {
      container.querySelectorAll(".choice").forEach(b => b.classList.remove("selected"));
      button.classList.add("selected");
      callback(button.dataset.value);
    }));
  }

  chooseGroup("gameTypeChoices", value => { state.gameType = value; updateSetupVisibility(); });
  chooseGroup("floatDirectionChoices", value => { state.floatDirection = value; });
  chooseGroup("operationChoices", value => state.operation = value);
  chooseGroup("questionChoices", value => state.questions = value === "endless" ? "endless" : Number(value));

  const timerInput = $("timerMinutes");
  const noTimerToggle = $("noTimerToggle");

  function updateTimerSelection() {
    const enabled = Number(state.timerLimit) > 0;
    timerInput.disabled = !enabled;
    noTimerToggle.classList.toggle("selected", !enabled);
    noTimerToggle.setAttribute("aria-pressed", String(!enabled));
    noTimerToggle.textContent = enabled ? "No Time Limit" : "Timer Off";
    if (!enabled && state.timerLimit === 0) {
      timerInput.value = timerInput.value && Number(timerInput.value) > 0 ? String(timerInput.value) : "30";
    }
  }

  timerInput.addEventListener("input", () => {
    const parsed = Number(timerInput.value);
    if (!Number.isFinite(parsed)) {
      state.timerLimit = 1;
      timerInput.value = "1";
      updateTimerSelection();
      return;
    }
    if (party) {
      state.remaining = Math.max(1, Number(state.timerLimit) * 60);
      renderTimer();
      state.timerId = setInterval(() => {
        if (state.paused || !state.accepting) return;
        state.remaining -= 1;
        renderTimer();
        if (state.remaining <= 0) {
          clearInterval(state.timerId);
          state.accepting = false;
          if (party.isHost) party.timeout();
        }
      }, 1000);
      return;
    }
    const clamped = Math.min(60, Math.max(1, Math.round(parsed)));
    state.timerLimit = clamped;
    timerInput.value = String(clamped);
    updateTimerSelection();
  });

  noTimerToggle.addEventListener("click", () => {
    if (Number(state.timerLimit) > 0) {
      state.timerLimit = 0;
      timerInput.disabled = true;
      timerInput.value = "30";
      updateTimerSelection();
      return;
    }
    const restored = Number(timerInput.value) > 0 ? Number(timerInput.value) : 30;
    state.timerLimit = Math.min(60, Math.max(1, Math.round(restored)));
    timerInput.value = String(state.timerLimit);
    updateTimerSelection();
    timerInput.focus();
  });

  timerInput.addEventListener("focus", () => {
    if (Number(state.timerLimit) === 0) {
      state.timerLimit = 30;
      timerInput.value = "30";
    }
    updateTimerSelection();
  });

  const guideOff = $("guideOff");
  const guideOn = $("guideOn");
  if (guideOff && guideOn) {
    [guideOff, guideOn].forEach(button => button.addEventListener("click", () => {
      [guideOff, guideOn].forEach(b => b.classList.remove("selected"));
      button.classList.add("selected");
      state.guide = button.dataset.value === "on";
    }));
  }

  function updateSetupVisibility() {
    $("operationSetting")?.classList.toggle("hidden", state.gameType !== "operation");
  }

  function setToggle(button, enabled) {
    button.classList.toggle("active", enabled);
    button.querySelector("strong").textContent = enabled ? "ON" : "OFF";
  }

  $("musicToggle").addEventListener("click", () => { state.music = !state.music; setToggle($("musicToggle"), state.music); updateMusic(); });
  $("soundToggle").addEventListener("click", () => { state.sound = !state.sound; setToggle($("soundToggle"), state.sound); if (state.sound) { playSound("popup"); playTone(520, .06, "square"); } });
  $("decimalToggle")?.addEventListener("click", () => { state.decimal = !state.decimal; setToggle($("decimalToggle"), state.decimal); document.body.classList.toggle("show-decimals", state.decimal); });

  function updateMusic() {
    music.loop = hasDedicatedMusic
      ? true
      : !introMusicMainSource &&
        !window.quizHubPreferences.isQuizMusicRotation;
    if (!state.music) { music.pause(); return; }
    music.volume = .45;
    const playback = music.play();
    if (hasDedicatedMusic && musicMode === "setup") {
      playback.then(() => { setupMusicStarted = true; }).catch(() => {});
    } else {
      playback.catch(() => {});
    }
  }
  function setMusicMode(mode) {
    if (!hasDedicatedMusic) return;
    musicMode = mode;
    const source = mode === "game" ? gameMusicSource : setupMusicSource;
    if (music.src !== source) {
      music.src = source;
      music.load();
    }
    music.loop = true;
  }
  music.addEventListener("ended", () => {
    if (hasDedicatedMusic) return;
    if (introMusicMainSource) {
      music.src = introMusicMainSource;
      introMusicMainSource = null;
      music.load();
      updateMusic();
      return;
    }
    if (!window.quizHubPreferences.isQuizMusicRotation || !state.music || state.paused) return;
    music.src = window.quizHubPreferences.getNextQuizMusic(
      music.currentSrc || music.src,
      defaultMusicSource
    );
    music.load();
    updateMusic();
  });
  if (!hasDedicatedMusic) {
    window.QuizHubMusicPicker.attach({
      button: $("quizMusicCycle"),
      isSoundEnabled: () => state.sound,
      isMusicEnabled: () => state.music && !state.paused,
      onSelectionStart: () => music.pause(),
      onTrackSelected: (shouldPlay, reshuffle, selection, useAlternateTrack9) => {
        const mainSource = reshuffle
          ? window.quizHubPreferences.getNextQuizMusic(
              music.currentSrc || music.src,
              defaultMusicSource
            )
          : window.quizHubPreferences.resolveQuizMusic(
              defaultMusicSource,
              selection,
              useAlternateTrack9,
            );
        introMusicMainSource = reshuffle
          ? null
          : window.quizHubPreferences.resolveQuizMusicIntro(selection);
        music.src = introMusicMainSource || mainSource;
        music.load();
        if (shouldPlay) updateMusic();
      }
    });
  }

  function playTone(freq, duration = .08, type = "sine") {
    if (!state.sound) return;
    try {
      audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
      const o = audioContext.createOscillator(), g = audioContext.createGain();
      o.type = type;
      o.frequency.value = freq;
      g.gain.setValueAtTime(
        .045 * window.quizHubPreferences.soundVolume,
        audioContext.currentTime
      );
      g.gain.exponentialRampToValueAtTime(.001, audioContext.currentTime + duration);
      o.connect(g);
      g.connect(audioContext.destination);
      o.start();
      o.stop(audioContext.currentTime + duration);
    } catch (_) {}
  }

  function randomInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
  function bitsFor(value, width = 8) { return value.toString(2).padStart(width, "0").slice(-width).split(""); }
  function normalizeBinaryValue(value) {
    const match = value.trim().replace(/₂$/, "").replace(/\u2212/g, "-")
      .match(/^([+-]?)([01]*)(?:\.([01]*))?$/);
    if (!match || (!match[2] && !match[3])) return null;
    const integer = (match[2] || "0").replace(/^0+(?=\d)/, "");
    const fraction = (match[3] || "").replace(/0+$/, "");
    const sign = match[1] === "-" && (integer !== "0" || fraction) ? "-" : "";
    return `${sign}${integer}${fraction ? `.${fraction}` : ""}`;
  }

  function bitButtons(bits, editable, className = "answer-bits", offset = 0) {
    const wrap = document.createElement("div");
    wrap.className = `bits ${className}`;
    bits.forEach((bit, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = `bit ${bit === "1" ? "on" : ""}`;
      b.textContent = bit;
      b.dataset.index = String(i + offset);
      b.dataset.editable = editable ? "true" : "false";
      if (editable) {
        b.addEventListener("click", (event) => {
          event.preventDefault();
          event.stopPropagation();
          const index = Number(b.dataset.index);
          const next = state.userBits[index] === "1" ? "0" : "1";
          state.userBits[index] = next;
          b.textContent = next;
          b.classList.toggle("on", next === "1");
          playTone(360 + index * 35, .04, "square");
          party?.updateActivity("answering");
        });
      } else {
        b.disabled = true;
      }
      wrap.appendChild(b);
    });
    return wrap;
  }

  function renderUserBits() {
    const host = $("userBits");
    if (!host) return;
    host.replaceChildren(bitButtons(state.userBits, true));
  }

  function makeConversionProblem() {
    const value = randomInt(0, 255);
    state.answer = value;
    state.first = value;
    state.conversionDirection = Math.random() < .5 ? "b2d" : "d2b";
    const host = $("conversionProblem");
    host.replaceChildren();
    const title = document.createElement("div");
    title.className = "conversion-title";

    if (state.conversionDirection === "b2d") {
      $("operationBadge").textContent = "BINARY → DECIMAL";
      title.textContent = "Convert this binary number to decimal";
      host.append(title, bitButtons(bitsFor(value), false, "given-bits"));
      const eq = document.createElement("div");
      eq.className = "conversion-equals";
      eq.textContent = "=";
      host.appendChild(eq);
      const answer = document.createElement("input");
      answer.className = "decimal-answer-input";
      answer.id = "conversionAnswer";
      answer.type = "number";
      answer.min = "0";
      answer.max = "255";
      answer.inputMode = "numeric";
      answer.placeholder = "?";
      answer.setAttribute("aria-label", "Decimal answer");
      host.appendChild(answer);
      state.userBits = [];
      $("questionHint").textContent = "Enter the decimal answer, then submit.";
    } else {
      $("operationBadge").textContent = "DECIMAL → BINARY";
      title.textContent = "Convert this decimal number to binary";
      const decimal = document.createElement("div");
      decimal.className = "conversion-decimal";
      decimal.textContent = value;
      host.append(title, decimal);
      const eq = document.createElement("div");
      eq.className = "conversion-equals";
      eq.textContent = "=";
      host.appendChild(eq);
      const user = document.createElement("div");
      user.id = "userBits";
      user.className = "user-bits-host";
      host.appendChild(user);
      state.userBits = Array(8).fill("0");
      renderUserBits();
      $("questionHint").textContent = "Click each bit to switch it between 0 and 1, then submit.";
    }

    addSubmitButton(host);
    state.accepting = true;
  }

  function makeTwosComplementProblem() {
    const sourceValue = randomInt(0, 255);
    const sourceBits = sourceValue.toString(2).padStart(8, "0");
    state.answer = ((~sourceValue) + 1) & 0xFF;
    state.first = sourceValue;
    const host = $("conversionProblem");
    host.replaceChildren();
    $("operationBadge").textContent = "TWO'S COMPLEMENT";

    const title = document.createElement("div");
    title.className = "conversion-title";
    title.textContent = "Find the two's complement of this binary number";

    const binary = document.createElement("div");
    binary.className = "conversion-decimal";
    binary.textContent = sourceBits;

    const eq = document.createElement("div");
    eq.className = "conversion-equals";
    eq.textContent = "=";

    const user = document.createElement("div");
    user.id = "userBits";
    user.className = "user-bits-host";

    host.append(title, bitButtons(sourceBits.split(""), false, "given-bits"), eq, user);
    state.userBits = Array(8).fill("0");
    renderUserBits();
    $("questionHint").textContent = "";
    addSubmitButton(host);
    state.accepting = true;
  }

  function makeSinglePrecisionProblem() {
    const exponent = randomInt(-7, 7);
    const signBit = randomInt(0, 1);
    const maxSignificantDigits = Math.min(10, 10 + Math.min(exponent, 0));
    const significantDigits = randomInt(1, maxSignificantDigits);
    const fraction = randomInt(0, 2 ** (significantDigits - 1) - 1)
      .toString(2)
      .padStart(significantDigits - 1, "0")
      .padEnd(23, "0");
    const significand = `1${fraction}`;
    let integerPart;
    let fractionPart;

    if (exponent >= 0) {
      integerPart = significand.slice(0, exponent + 1);
      fractionPart = significand.slice(exponent + 1);
    } else {
      integerPart = "0";
      fractionPart = `${"0".repeat(-exponent - 1)}${significand}`;
    }

    fractionPart = fractionPart.replace(/0+$/, "") || "0";
    const biasedExponent = exponent + 127;
    const exponentBits = biasedExponent.toString(2).padStart(8, "0");
    floatingPointQuestion = {
      signBit: String(signBit),
      exponent,
      biasedExponent,
      exponentBits,
      fraction,
      binaryValue: normalizeBinaryValue(`${signBit ? "-" : ""}${integerPart}.${fractionPart}`),
      normalized: `${signBit ? "-" : "+"}1.${fraction.replace(/0+$/, "") || "0"}₂ × 2^${exponent}`
    };
    const encodedBits = `${signBit}${exponentBits}${fraction}`;
    state.answer = state.floatDirection === "encode"
      ? encodedBits
      : floatingPointQuestion.binaryValue;
    state.userBits = state.floatDirection === "encode" ? Array(32).fill("0") : [];

    const host = $("conversionProblem");
    host.replaceChildren();
    $("operationBadge").textContent = "IEEE 754 SINGLE PRECISION";

    const title = document.createElement("div");
    title.className = "conversion-title";
    title.textContent = state.floatDirection === "encode"
      ? "Encode this binary value as a 32-bit single-precision float"
      : "Convert this 32-bit single-precision float to binary";

    const fields = document.createElement("div");
    fields.className = "ieee-answer";
    const fieldsToShow = state.floatDirection === "encode"
      ? [
          { label: "Sign (1 bit)", bits: state.userBits.slice(0, 1), offset: 0 },
          { label: "Biased exponent (8 bits)", bits: state.userBits.slice(1, 9), offset: 1 },
          { label: "Fraction (23 bits)", bits: state.userBits.slice(9), offset: 9 }
        ]
      : [
          { label: "Sign (1 bit)", bits: encodedBits.slice(0, 1) },
          { label: "Biased exponent (8 bits)", bits: encodedBits.slice(1, 9) },
          { label: "Fraction (23 bits)", bits: encodedBits.slice(9) }
        ];
    fieldsToShow.forEach(({ label, bits, offset }) => {
      const field = document.createElement("div");
      field.className = "ieee-field";
      const fieldLabel = document.createElement("span");
      fieldLabel.className = "ieee-field-label";
      fieldLabel.textContent = label;
      field.append(
        fieldLabel,
        bitButtons(Array.isArray(bits) ? bits : bits.split(""), state.floatDirection === "encode", "ieee-bits", offset)
      );
      fields.appendChild(field);
    });

    host.append(title, fields);
    if (state.floatDirection === "encode") {
      const source = document.createElement("div");
      source.className = "float-source";
      source.textContent = `${signBit ? "-" : "+"}${integerPart}.${fractionPart}₂`;
      host.insertBefore(source, fields);
      $("questionHint").textContent = "Click the bits to enter the sign, biased exponent, and fraction.";
    } else {
      const answer = document.createElement("input");
      answer.className = "decimal-answer-input";
      answer.id = "binaryFloatAnswer";
      answer.type = "text";
      answer.autocomplete = "off";
      answer.spellcheck = false;
      answer.inputMode = "text";
      answer.placeholder = "e.g. -0.101";
      answer.setAttribute("aria-label", "Binary value answer");
      host.appendChild(answer);
      $("questionHint").textContent = "Enter the signed binary value; the binary point is optional when the value is an integer.";
    }
    addSubmitButton(host);
    state.accepting = true;
  }

  function addConversionDecimalControls(host) {
    const controls = document.createElement("div");
    controls.className = "decimal-keypad";
    controls.id = "decimalKeypad";
    for (let n = 0; n <= 255; n++) {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = n;
      b.className = "decimal-choice";
      b.dataset.value = n;
      b.addEventListener("click", () => {
        state.userBits = String(n).split("");
        $("conversionAnswer").textContent = n;
        controls.querySelectorAll(".selected").forEach(x => x.classList.remove("selected"));
        b.classList.add("selected");
      });
      controls.appendChild(b);
    }
    host.appendChild(controls);
  }

  function addSubmitButton(host) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "submit-answer";
    button.id = "submitAnswer";
    button.textContent = "Submit Answer →";
    button.addEventListener("click", submitAnswer);
    host.appendChild(button);
  }

  function makeOperationProblem() {
    let a, b, answer;
    if (state.operation === "+") { a = randomInt(0, 127); b = randomInt(0, 255 - a); answer = a + b; }
    else if (state.operation === "-") { a = randomInt(0, 255); b = randomInt(0, a); answer = a - b; }
    else if (state.operation === "*") { a = randomInt(0, 15); b = randomInt(0, 15); answer = a * b; }
    else { b = randomInt(1, 15); answer = randomInt(0, 15); a = b * answer; }

    state.first = a;
    state.second = b;
    state.answer = answer;
    $("operationBadge").textContent = operationNames[state.operation];
    const host = $("operationProblem");
    host.replaceChildren();
    state.userBits = Array(8).fill("0");
    const table = document.createElement("div");
    table.className = "binary-operation";
    const row = (value, symbol, answerRow = false) => {
      const r = document.createElement("div");
      r.className = "operation-row" + (answerRow ? " answer-row" : "");
      const sign = document.createElement("span");
      sign.className = "operation-sign";
      sign.textContent = symbol || "";
      r.appendChild(sign);
      r.appendChild(bitButtons(answerRow ? state.userBits : bitsFor(value), answerRow, answerRow ? "operation-answer-bits" : "given-bits"));
      return r;
    };
    table.append(row(a, ""), row(b, operationSymbols[state.operation]), row(answer, "=", true));
    host.appendChild(table);
    $("questionHint").textContent = "Click each answer bit to switch it between 0 and 1, then submit.";
    const submit = document.createElement("button");
    submit.type = "button";
    submit.className = "submit-answer";
    submit.id = "submitAnswer";
    submit.textContent = "Submit Answer →";
    submit.addEventListener("click", submitAnswer);
    host.appendChild(submit);
    state.accepting = true;
  }

  function makeProblem() {
    $("conversionProblem").classList.toggle("hidden", state.gameType === "operation");
    $("operationProblem").classList.toggle("hidden", state.gameType !== "operation");
    const feedback = $("feedback");
    feedback.textContent = "";
    feedback.className = "feedback";

    if (state.gameType === "operation") {
      makeOperationProblem();
      return;
    }

    if (state.gameType === "float") {
      makeSinglePrecisionProblem();
      return;
    }

    if (state.gameType === "twos") {
      makeTwosComplementProblem();
      return;
    }

    makeConversionProblem();
  }

  function updateStats() {
    $("score").textContent = state.score;
    $("correct").textContent = state.correct;
    $("incorrect").textContent = state.incorrect;
    $("questionNumber").textContent = `${state.current} / ${state.questions === "endless" ? "∞" : state.questions}`;
  }

  function setNextButtonVisible(visible) {
    const nextButton = $("nextQuestionButton");
    if (!nextButton) return;
    nextButton.classList.toggle("hidden", !visible);
  }

  function startTimer() {
    clearInterval(state.timerId);
    if (Number(state.timerLimit) <= 0) {
      $("timerBox").classList.add("disabled");
      $("timer").textContent = "—";
      return;
    }
    if (party) {
      state.remaining = Math.max(1, Number(state.timerLimit) * 60);
      renderTimer();
      state.timerId = setInterval(() => {
        if (state.paused || !state.accepting) return;
        state.remaining -= 1;
        renderTimer();
        if (state.remaining <= 0) {
          clearInterval(state.timerId);
          state.accepting = false;
          if (party.isHost) party.timeout();
        }
      }, 1000);
      return;
    }
    const minutes = Number(state.timerLimit) || 1;
    const seconds = Math.max(1, Math.min(60 * 60, minutes * 60));
    $("timerBox").classList.remove("disabled");
    state.remaining = seconds;
    renderTimer();
    state.timerId = setInterval(() => {
      if (state.paused) return;
      state.remaining -= 1;
      renderTimer();
      if (state.remaining <= 0) {
        clearInterval(state.timerId);
        state.accepting = false;
        state.nextPending = true;
        setNextButtonVisible(true);
        state.incorrect += 1;
        showFeedback("⏱ Time's up", false);
        updateStats();
        clearTimeout(state.feedbackTimer);
      }
    }, 1000);
  }

  function renderTimer() {
    const m = Math.floor(state.remaining / 60);
    const s = state.remaining % 60;
    $("timer").textContent = m ? `${m}:${String(s).padStart(2, "0")}` : `${s}s`;
    $("timerBox").classList.toggle("warning", state.remaining <= 10);
  }

  function startGame() {
    if (party) {
      party.start(getPartySettings());
      return;
    }
    clearInterval(state.timerId);
    clearTimeout(state.feedbackTimer);
    state.current = 1;
    state.score = 0;
    state.correct = 0;
    state.incorrect = 0;
    state.paused = false;
    state.accepting = false;
    state.nextPending = false;
    setNextButtonVisible(false);
    show("gameScreen");
    setMusicMode("game");
    $("placeValueGuide")?.classList.toggle("hidden", !state.guide);
    updateStats();
    startTimer();
    updateMusic();
    makeProblem();
    playSound("begin");
    playTone(620, .09);
  }

  function advanceQuestion() {
    if (party) {
      party.next();
      return;
    }
    if (!state.nextPending && state.accepting) return;
    clearInterval(state.timerId);
    state.nextPending = false;
    setNextButtonVisible(false);
    if (state.questions !== "endless" && state.current >= state.questions) {
      finishGame("QUIZ COMPLETE");
      return;
    }
    state.current += 1;
    updateStats();
    makeProblem();
    startTimer();
  }

  function skipQuestion() {
    if (party) return;
    if (!state.accepting || state.paused) return;
    clearInterval(state.timerId);
    state.accepting = false;
    state.nextPending = true;
    setNextButtonVisible(true);
    state.incorrect += 1;
    showFeedback("⏭ Skipped", false);
    updateStats();
    clearTimeout(state.feedbackTimer);
  }

  function submitAnswer() {
    if (!state.accepting || state.paused) return;
    if (party) {
      const answer = partyQuestion?.answerKind === "binary"
        ? state.userBits.join("")
        : $("conversionAnswer")?.value.trim() || "";
      if (!answer) {
        showFeedback("Enter an answer first.", false);
        return;
      }
      showFeedback("Submitting answer…", true);
      party.sendAnswer(answer);
      return;
    }

    let userAnswer;

    if (state.gameType === "float") {
      if (state.floatDirection === "encode") {
        userAnswer = state.userBits.join("");
      } else {
        const answerInput = $("binaryFloatAnswer");
        const chosen = answerInput?.value || "";
        if (!chosen.trim()) {
          showFeedback("Enter a binary answer first.", false);
          return;
        }
        userAnswer = normalizeBinaryValue(chosen);
        if (userAnswer === null) {
          showFeedback("Enter a signed binary value using only 0, 1, and an optional binary point.", false);
          return;
        }
      }
    } else if (state.gameType === "operation") {
      userAnswer = parseInt(state.userBits.join(""), 2);
    } else if (state.gameType === "twos") {
      userAnswer = parseInt(state.userBits.join(""), 2);
    } else {
      if (state.conversionDirection === "b2d") {
        const chosen = $("conversionAnswer")?.value.trim() || "";
        if (chosen === "") {
          showFeedback("Enter a decimal answer first.", false);
          return;
        }
        userAnswer = Number(chosen);
        if (!Number.isInteger(userAnswer) || userAnswer < 0 || userAnswer > 255) {
          showFeedback("Enter a whole number from 0 to 255.", false);
          return;
        }
      } else {
        userAnswer = parseInt(state.userBits.join(""), 2);
      }
    }

    state.accepting = false;
    state.nextPending = true;
    clearInterval(state.timerId);
    setNextButtonVisible(true);

    const ok = userAnswer === state.answer;
    if (ok) {
      state.correct++;
      state.score += 100;
      showFeedback(
        state.gameType === "float"
          ? `✓ Correct! ${floatingPointQuestion.normalized}; biased exponent = ${floatingPointQuestion.biasedExponent}.`
          : "✓ Correct!",
        true
      );
      playSound("correct");
      playTone(740, .08);
      setTimeout(() => playTone(980, .1), 65);
    } else {
      state.incorrect++;
      const expected = state.gameType === "float"
        ? state.floatDirection === "encode"
          ? `${floatingPointQuestion.signBit} | ${floatingPointQuestion.exponentBits} | ${floatingPointQuestion.fraction} (${floatingPointQuestion.normalized}; biased exponent = ${floatingPointQuestion.biasedExponent})`
          : `${floatingPointQuestion.binaryValue}₂ (${floatingPointQuestion.normalized})`
        : state.gameType === "twos"
        ? state.answer.toString(2).padStart(8, "0")
        : state.answer.toString(2).padStart(8, "0") + ` (${state.answer})`;
      showFeedback(`✕ Incorrect — ${expected}.`, false);
      playSound("incorrect");
      playTone(180, .14, "sawtooth");
    }

    updateStats();
    clearTimeout(state.feedbackTimer);
  }

  function showFeedback(text, good) {
    const f = $("feedback");
    f.textContent = text;
    f.className = `feedback ${good ? "good" : "bad"}`;
  }

  function finishGame(title = "QUIZ COMPLETE") {
    clearInterval(state.timerId);
    state.accepting = false;
    state.nextPending = false;
    setNextButtonVisible(false);
    $("resultsTitle").textContent = title;
    $("finalScore").textContent = state.score;
    $("finalCorrect").textContent = state.correct;
    $("finalIncorrect").textContent = state.incorrect;
    const total = state.correct + state.incorrect;
    $("finalAccuracy").textContent = total ? `${Math.round(state.correct / total * 100)}%` : "0%";
    show("resultsScreen");
    if (party) {
      $("resultsMenuButton").textContent = "Leave Party";
      $("againButton").disabled = true;
    }
    playSound("popup");
    playTone(620, .1);
  }

  function openSetup() {
    if (party) {
      party.leave();
      return;
    }
    clearInterval(state.timerId);
    state.paused = false;
    state.nextPending = false;
    setNextButtonVisible(false);
    $("pauseOverlay").classList.add("hidden");
    music.pause();
    music.currentTime = 0;
    setMusicMode("setup");
    if (hasDedicatedMusic && state.music) updateMusic();
    show("setupScreen");
  }

  function togglePause() {
    state.paused = !state.paused;
    $("pauseOverlay").classList.toggle("hidden", !state.paused);
    $("pauseButton").textContent = state.paused ? "Resume" : "Pause";
    if (state.paused) music.pause();
    else updateMusic();
  }

  $("startButton").addEventListener("click", startGame);
  $("exitSetup").addEventListener("click", () => { if (party) party.leave(); else { music.pause(); music.currentTime = 0; window.location.href = "index.html"; } });
  $("gameMenuButton").addEventListener("click", () => { if (party || confirm("Leave this quiz and return to the setup menu? Your current progress will be lost.")) openSetup(); });
  $("endGameButton").addEventListener("click", () => { if (party) party.end(); else finishGame("GAME ENDED"); });
  $("skipButton").addEventListener("click", skipQuestion);
  $("nextQuestionButton").addEventListener("click", () => {
    if (state.nextPending) {
      advanceQuestion();
    }
  });
  $("pauseButton").addEventListener("click", togglePause);
  $("resumeButton").addEventListener("click", togglePause);
  $("pauseMenuButton").addEventListener("click", openSetup);
  $("resultsMenuButton").addEventListener("click", openSetup);
  $("againButton").addEventListener("click", startGame);
  $("musicButton").addEventListener("click", () => { state.music = !state.music; $("musicButton").textContent = `♫ Music: ${state.music ? "On" : "Off"}`; setToggle($("musicToggle"), state.music); updateMusic(); });
  $("soundButton").addEventListener("click", () => { state.sound = !state.sound; $("soundButton").textContent = `🔊 Sound: ${state.sound ? "On" : "Off"}`; setToggle($("soundToggle"), state.sound); if (state.sound) { playSound("popup"); playTone(520, .06); } });

  setToggle($("musicToggle"), state.music);
  setToggle($("soundToggle"), state.sound);
  if ($("decimalToggle")) setToggle($("decimalToggle"), state.decimal);
  updateTimerSelection();
  updateSetupVisibility();
  if (hasDedicatedMusic) {
    updateMusic();
    document.addEventListener("pointerdown", () => {
      if (musicMode === "setup" && !setupMusicStarted && music.paused && state.music) {
        updateMusic();
      }
    }, { capture: true });
  }

  function getPartySettings() {
    return {
      gameType: state.gameType,
      operation: state.operation,
      questions: state.questions,
      timerLimit: state.timerLimit,
      guide: state.guide,
      decimal: state.decimal
    };
  }

  function selectPartyChoice(groupId, value) {
    $(groupId).querySelectorAll(".choice").forEach((button) => {
      button.classList.toggle("selected", button.dataset.value === String(value));
    });
  }

  function describePartyQuestion() {
    let prompt;
    let challenge;
    let answerKind;
    let correctAnswer;
    if (state.gameType === "operation") {
      prompt = "Solve this binary arithmetic problem";
      challenge = `${bitsFor(state.first).join("")} ${operationSymbols[state.operation]} ${bitsFor(state.second).join("")} = ?`;
      answerKind = "binary";
      correctAnswer = bitsFor(state.answer).join("");
    } else if (state.gameType === "twos") {
      prompt = "Find the two's complement of this binary number";
      challenge = `${bitsFor(state.first).join("")} = ?`;
      answerKind = "binary";
      correctAnswer = bitsFor(state.answer).join("");
    } else if (state.conversionDirection === "b2d") {
      prompt = "Convert this binary number to decimal";
      challenge = `${bitsFor(state.first).join("")} = ?`;
      answerKind = "number";
      correctAnswer = String(state.answer);
    } else {
      prompt = "Convert this decimal number to binary";
      challenge = `${state.first} = ?`;
      answerKind = "binary";
      correctAnswer = bitsFor(state.answer).join("");
    }
    return {
      badge: $("operationBadge").textContent,
      prompt,
      challenge,
      answerKind,
      correctAnswer,
      ...(state.gameType === "conversion" && state.conversionDirection === "b2d"
        ? { displayBits: bitsFor(state.first).join("") }
        : {})
    };
  }

  function renderPartyQuestion(question) {
    partyQuestion = question;
    state.accepting = true;
    state.nextPending = false;
    setNextButtonVisible(false);
    state.userBits = [];
    $("operationBadge").textContent = question.badge;
    $("conversionProblem").classList.remove("hidden");
    $("operationProblem").classList.add("hidden");
    $("feedback").textContent = "";
    $("feedback").className = "feedback";
    const host = $("conversionProblem");
    host.replaceChildren();
    const title = document.createElement("div");
    title.className = "conversion-title";
    title.textContent = question.prompt;
    const equals = document.createElement("div");
    equals.className = "conversion-equals";
    equals.textContent = "=";
    host.appendChild(title);
    if (question.displayBits) {
      host.appendChild(bitButtons(question.displayBits.split(""), false, "given-bits"));
    } else {
      const challenge = document.createElement("div");
      challenge.className = "conversion-decimal";
      challenge.textContent = question.challenge.replace(" = ?", "");
      host.appendChild(challenge);
    }
    host.appendChild(equals);
    if (question.answerKind === "binary") {
      const user = document.createElement("div");
      user.id = "userBits";
      user.className = "user-bits-host";
      host.appendChild(user);
      state.userBits = Array(8).fill("0");
      renderUserBits();
    } else {
      const input = document.createElement("input");
      input.className = "decimal-answer-input";
      input.id = "conversionAnswer";
      input.type = "number";
      input.min = "0";
      input.max = "255";
      input.inputMode = "numeric";
      input.placeholder = "?";
      input.setAttribute("aria-label", "Decimal answer");
      host.appendChild(input);
    }
    addSubmitButton(host);
    $("questionHint").textContent = question.answerKind === "binary"
      ? "Tap each bit to switch it between 0 and 1, then submit."
      : "Enter your decimal answer, then submit.";
    show("gameScreen");
    startTimer();
  }

  function beginPartyGame() {
    state.current = 0;
    state.score = 0;
    state.correct = 0;
    state.incorrect = 0;
    state.paused = false;
    state.accepting = false;
    state.nextPending = false;
    $("againButton").disabled = false;
    $("resultsMenuButton").textContent = "Leave Party";
    $("placeValueGuide").classList.toggle("hidden", !state.guide);
    updateStats();
    show("gameScreen");
    updateMusic();
    playSound("begin");
  }

  function applyPartySettings(settings) {
    state.gameType = settings.gameType;
    state.operation = settings.operation;
    state.questions = settings.questions;
    state.timerLimit = settings.timerLimit;
    state.guide = settings.guide;
    state.decimal = settings.decimal;
    selectPartyChoice("gameTypeChoices", state.gameType);
    selectPartyChoice("operationChoices", state.operation);
    selectPartyChoice("questionChoices", state.questions);
    $("timerMinutes").value = String(state.timerLimit || 30);
    updateTimerSelection();
    [$("guideOff"), $("guideOn")].forEach((button) => button.classList.toggle("selected", button.dataset.value === (state.guide ? "on" : "off")));
    setToggle($("decimalToggle"), state.decimal);
    document.body.classList.toggle("show-decimals", state.decimal);
    updateSetupVisibility();
  }

  party = document.body.dataset.partyDisabled === "true"
    ? null
    : window.QuizHubProceduralParty.attach({
    kind: "binary",
    createQuestion: () => {
      setNextButtonVisible(false);
      makeProblem();
      startTimer();
      partyQuestion = describePartyQuestion();
      return partyQuestion;
    },
    renderQuestion: renderPartyQuestion,
    setQuestionNumber: (questionNumber) => {
      state.current = questionNumber + 1;
      updateStats();
    },
    applySettings: applyPartySettings,
    beginGame: beginPartyGame,
    setAnswerLocked: () => { state.accepting = false; clearInterval(state.timerId); },
    onReveal: (reveal, id) => {
      state.accepting = false;
      clearInterval(state.timerId);
      const ownAnswer = reveal.answers.find((entry) => entry.playerId === id);
      if (ownAnswer && !party.isHostDisplay) {
        state.correct += ownAnswer.correct ? 1 : 0;
        state.incorrect += ownAnswer.correct ? 0 : 1;
        state.score = ownAnswer.score;
        updateStats();
      }
      setNextButtonVisible(party.canAdvance);
    },
    onAnswerLocked: () => showFeedback("Answer locked in. Waiting for everyone else.", true),
    onError: (message) => showFeedback(message, false),
    finishGame: () => finishGame("QUIZ COMPLETE")
    });

  if (party) {
    $("endGameButton").textContent = "End Party Quiz";
    if (!party.canAdvance) $("endGameButton").classList.add("hidden");
    $("pauseButton").classList.add("hidden");
    $("skipButton").classList.add("hidden");
    $("nextQuestionButton").addEventListener("click", () => {
      if (party.canAdvance) party.next();
    });
    document.addEventListener("input", (event) => {
      if (event.target.id === "conversionAnswer") party.updateActivity("answering");
    });
  }
})();
