

const winUrlParams=new URLSearchParams(window.location.search);
const shouldShowSecretIntro=window.quizHubPreferences.secretMode && winUrlParams.get("secretIntro")!=="1";
if(shouldShowSecretIntro){
  const returnTarget=new URL(window.location.href);
  returnTarget.searchParams.set("secretIntro","1");
  const introTarget=new URL("secret-message.html",window.location.href);
  introTarget.searchParams.set("returnTo",returnTarget.toString());
  window.location.replace(introTarget.toString());
}

window.addEventListener("load", function(){
  "use strict";
  if(shouldShowSecretIntro) return;

  let soundsMuted=localStorage.getItem("quizHubMuted")==="true";
  let musicMuted=localStorage.getItem("quizHubMusicMuted")==="true";
  let resultMusic=null;

  const soundToggle=document.getElementById("soundToggle");
  const musicToggle=document.getElementById("musicToggle");
  function updateSoundToggle(){
    soundToggle.textContent=soundsMuted?"🔇":"🔊";
    soundToggle.setAttribute("aria-label",soundsMuted?"Unmute sounds":"Mute sounds");
    soundToggle.setAttribute("aria-pressed",String(soundsMuted));
  }
  function updateMusicToggle(){
    musicToggle.textContent=musicMuted?"♫̸":"♫";
    musicToggle.setAttribute("aria-label",musicMuted?"Unmute music":"Mute music");
    musicToggle.setAttribute("aria-pressed",String(musicMuted));
  }
  function playResultMusic(){
    if(musicMuted || !resultMusic) return;
    resultMusic.play().catch((error)=>{
      if(error.name!=="NotAllowedError"){
        console.error("Could not play quiz failure music:",error);
      }
    });
  }
  soundToggle.addEventListener("click",function(){
    soundsMuted=!soundsMuted;
    localStorage.setItem("quizHubMuted",String(soundsMuted));
    updateSoundToggle();
  });
  updateSoundToggle();
  musicToggle.addEventListener("click",function(){
    musicMuted=!musicMuted;
    localStorage.setItem("quizHubMusicMuted",String(musicMuted));
    if(musicMuted) resultMusic?.pause();
    else playResultMusic();
    updateMusicToggle();
  });
  updateMusicToggle();

  document.addEventListener("keydown",function(event){
    if(event.key.toLowerCase()!=="m" || event.target.tagName==="INPUT") return;
    event.preventDefault();
    soundsMuted=!(soundsMuted && localStorage.getItem("quizHubMusicMuted")==="true");
    musicMuted=soundsMuted;
    localStorage.setItem("quizHubMuted",String(soundsMuted));
    localStorage.setItem("quizHubMusicMuted",String(soundsMuted));
    updateSoundToggle();
    if(musicMuted) resultMusic?.pause();
    else playResultMusic();
    updateMusicToggle();
  });

  const highlightSoundPath="sfx/highlight.wav";
  let activeHighlightSound=null;
  document.addEventListener("pointerover",function(event){
    const button=event.target.closest("button");
    if(!soundsMuted && button && !button.contains(event.relatedTarget)){
      if(activeHighlightSound && !activeHighlightSound.paused && !activeHighlightSound.ended) return;
      activeHighlightSound=new Audio(window.quizHubPreferences.resolveSfx(
        "highlight",
        new URL(highlightSoundPath,window.location.href).toString()
      ));
      activeHighlightSound.play().catch(()=>{});
    }
  });

  const params = new URLSearchParams(window.location.search);
  let data = null;

  // URLSearchParams already decodes the query parameter once.
  const raw = params.get("results");
  if(raw){
    try{ data = JSON.parse(raw); }
    catch(err){ console.error("Could not read quiz results:",err); }
  }

  // Compatibility fallback if the quiz later stores results in sessionStorage.
  if(!data){
    try{
      const saved = sessionStorage.getItem("lakeheadQuizResults");
      if(saved) data = JSON.parse(saved);
    }catch(err){}
  }

  const scoreEl = document.getElementById("score");
  const resultsTitle = document.getElementById("resultsTitle");
  const resultsKicker = document.getElementById("resultsKicker");
  const longestComboEl = document.getElementById("longestCombo");
  const summaryEl = document.getElementById("summary");
  const reviewEl = document.getElementById("review");
  const errorEl = document.getElementById("error");
  const retryBtn = document.getElementById("retry");
  const menuBtn = document.getElementById("menu");
  const retakeIncorrectBtn = document.getElementById("retakeIncorrect");
  const filterButtons = [...document.querySelectorAll(".filter-btn")];
  const winClose = document.getElementById("winClose");

  winClose.addEventListener("click",function(){
    window.location.href = "index.html?fromWin=1";
  });

  if(!data || !Array.isArray(data.history)){
    scoreEl.textContent = "—";
    summaryEl.textContent = "Results could not be loaded.";
    errorEl.classList.add("show");
    retryBtn.style.display = "none";
    retakeIncorrectBtn.style.display = "none";
    return;
  }

  const category =
    typeof data.category === "string" && data.category.trim()
      ? data.category
      : "Mixed STEM";

  const total = Number.isFinite(Number(data.total))
    ? Number(data.total)
    : data.history.length;

  const score = Number.isFinite(Number(data.score))
    ? Number(data.score)
    : 0;
  const maxScore = Number.isFinite(Number(data.maxScore)) && Number(data.maxScore) > 0
    ? Number(data.maxScore)
    : total;
  const longestCombo = Number.isFinite(Number(data.longestCombo))
    ? Math.max(0, Number(data.longestCombo))
    : 0;

  const perfectCompletion=data.completed===true &&
    data.isRetake!==true &&
    data.partyMode!==true &&
    total>0 &&
    data.history.length===total &&
    data.history.every((item)=>item && item.correct===true);
  if(perfectCompletion){
    const target = new URL("perfect-win.html", window.location.href);
    if(raw){
      target.searchParams.set("results", raw);
    }else{
      try{
        sessionStorage.setItem("lakeheadQuizResults", JSON.stringify(data));
      }catch(error){
        console.error("Could not save perfect-run results:",error);
        target.searchParams.set("results", JSON.stringify(data));
      }
    }
    window.location.replace(target.toString());
    return;
  }

  const correctCount = data.history.filter((item) => item && item.correct === true).length;
  const incorrectCount = data.history.filter((item) => item && item.correct !== true).length;
  const statisticsPracticeGameOver =
    data.quizType === "statisticsPractice" && data.endReason === "game-over";
  if (statisticsPracticeGameOver) {
    resultsKicker.textContent = "STATISTIC PRACTICE / GAME OVER";
  }

  scoreEl.textContent = score + " / " + maxScore;
  longestComboEl.textContent = `Longest combo: ${longestCombo}`;

  // Passing = at least 50%.
  const passed =
    !statisticsPracticeGameOver && maxScore > 0 && score / maxScore >= 0.5;
  resultsTitle.textContent = statisticsPracticeGameOver
    ? "TRIAL OVER"
    : passed
      ? "Great work!"
      : "TRY AGAIN!";

  const resultSound=new Audio(passed?"sfx/Win.wav":"sfx/Lose.mp3");
  if(!soundsMuted) resultSound.play().catch(()=>{});
  if(!passed && !musicMuted){
    resultMusic=new Audio("music/NoGood.mp3");
    playResultMusic();
  }

  summaryEl.textContent = statisticsPracticeGameOver
    ? `Out of hearts after ${data.wrongEntries} incorrect entr${data.wrongEntries === 1 ? "y" : "ies"} across ${data.history.length} question${data.history.length === 1 ? "" : "s"}. Adjust the heart limit and take another run.`
    : passed
      ? `You passed! ${correctCount} correct and ${incorrectCount} missed.${maxScore !== total ? ` You earned ${score} of ${maxScore} points.` : ""}`
      : `Keep practicing — ${incorrectCount} missed questions are ready to retry.${maxScore !== total ? ` You earned ${score} of ${maxScore} points.` : ""}`;

  function resolveQuizBank(course, quizType){
    const source = window.questionBank?.[course] || window.archiveBank?.[course] || [];

    if (Array.isArray(source)) return source;
    if (!source || typeof source !== "object") return [];

    if (quizType && Array.isArray(source[quizType])) return source[quizType];

    const finalExam = window.QuizHubDevScenes?.quizCatalog?.[course]?.find(
      (quiz) => quiz.id === quizType && Array.isArray(quiz.focusSections),
    );
    if (finalExam) {
      const sections = Array.isArray(data.reviewSections)
        ? data.reviewSections
        : finalExam.focusSections.map((section) => section.id);
      return sections.flatMap((section) =>
        Array.isArray(source.finalExam?.[section])
          ? source.finalExam[section]
          : [],
      );
    }

    if (quizType === "textbookQuiz") {
      return Array.isArray(source.textbook)
        ? source.textbook
        : Array.isArray(source.textbookQuestions)
          ? source.textbookQuestions
          : [];
    }

    if (quizType === "reviewQuiz") {
      if (course === "SocIndi" && source.review && !Array.isArray(source.review)) {
        const sections = Array.isArray(data.reviewSections)
          ? data.reviewSections
          : Object.keys(source.review);
        return sections.flatMap((section) => Array.isArray(source.review[section]) ? source.review[section] : []);
      }
      return Array.isArray(source.review)
        ? source.review
        : Array.isArray(source.reviewQuestions)
          ? source.reviewQuestions
          : [];
    }

    return Array.isArray(source.review)
      ? source.review
      : Array.isArray(source.textbook)
        ? source.textbook
        : Object.values(source).find(Array.isArray) || [];
  }

  function findQuestionIndex(item){
    if (!item || typeof item !== "object") return null;

    if (Number.isInteger(Number(item.questionIndex)) && Number(item.questionIndex) >= 0) {
      return Number(item.questionIndex);
    }

    const bank = resolveQuizBank(category, data.quizType || null);

    const normalized = typeof item.question === "string"
      ? item.question.trim().toLowerCase().replace(/\s+/g, " ")
      : "";

    const foundIndex = bank.findIndex((entry) => {
      if (!entry || typeof entry.q !== "string") return false;
      return entry.q.trim().toLowerCase().replace(/\s+/g, " ") === normalized;
    });

    return foundIndex >= 0 ? foundIndex : null;
  }

  function getIncorrectQuestionIndexes(){
    const bank = resolveQuizBank(category, data.quizType || null);

    const indexes = [];
    data.history.forEach((item) => {
      if (!item || item.correct === true) return;
      const questionIndex = findQuestionIndex(item);
      if (questionIndex === null || !bank[questionIndex]) return;
      if (!indexes.includes(questionIndex)) {
        indexes.push(questionIndex);
      }
    });

    return indexes;
  }

  let activeFilter = "all";

  function renderReview(){
    reviewEl.innerHTML = "";
    reviewEl.scrollTop = 0;
    const items = data.history.filter((item) => {
      if (activeFilter === "correct") return item && item.correct === true;
      if (activeFilter === "incorrect") return item && item.correct !== true;
      return true;
    });

    if (!items.length){
      const empty = document.createElement("div");
      empty.className = "answer";
      empty.textContent = activeFilter === "all"
        ? "No questions were recorded for this quiz."
        : "No questions match this filter.";
      reviewEl.appendChild(empty);
      return;
    }

    items.forEach(function(item,index){
      const originalIndex = data.history.indexOf(item);
      const article = document.createElement("article");
      const correct = item && item.correct === true;
      const skipped = item && item.skipped === true;

      article.className = "item " + (correct ? "correct" : "wrong");
      article.style.animationDelay = (index * 65) + "ms";

      const q = document.createElement("div");
      q.className = "q";
      q.textContent = (originalIndex + 1) + ". " + (item.question || "Question");

      const answer = document.createElement("div");
      answer.className = "answer";

      const yourLabel = document.createElement("strong");
      yourLabel.textContent = "Your answer:";
      answer.appendChild(yourLabel);
      answer.appendChild(document.createTextNode(
        " " + (skipped ? "Skipped" : (item.selected || "No answer"))
      ));

      answer.appendChild(document.createElement("br"));

      const correctLabel = document.createElement("strong");
      correctLabel.textContent = "Correct answer:";
      answer.appendChild(correctLabel);
      answer.appendChild(document.createTextNode(
        " " + (item.correctAnswer || "—")
      ));

      const status = document.createElement("div");
      status.className = "status";
      status.textContent =
        correct ? "CORRECT" : (skipped ? "SKIPPED" : "INCORRECT");

      article.appendChild(q);
      article.appendChild(answer);
      article.appendChild(status);
      reviewEl.appendChild(article);
    });
  }

  filterButtons.forEach(function(button){
    button.addEventListener("click",function(){
      activeFilter = button.dataset.filter || "all";
      filterButtons.forEach((btn) => btn.classList.toggle("active", btn === button));
      renderReview();
    });
  });

  const incorrectQuestionIndexes = getIncorrectQuestionIndexes();
  function preserveTimingSettings(target){
    if(Number.isFinite(Number(data.timeLimitMinutes)) && Number(data.timeLimitMinutes)>0){
      target.searchParams.set("timeLimit",String(Number(data.timeLimitMinutes)));
    }
    if(Number.isInteger(Number(data.perQuestionTimeMinutes)) &&
      Number(data.perQuestionTimeMinutes)>=1 && Number(data.perQuestionTimeMinutes)<=60){
      target.searchParams.set("questionTimeLimit",String(Number(data.perQuestionTimeMinutes)));
    }
  }

  retakeIncorrectBtn.disabled = incorrectQuestionIndexes.length === 0;
  retakeIncorrectBtn.textContent = incorrectQuestionIndexes.length > 0
    ? `RETAKE ${incorrectQuestionIndexes.length} MISSED`
    : "NO MISSED QUESTIONS";

  retakeIncorrectBtn.addEventListener("click",function(){
    if (incorrectQuestionIndexes.length === 0) return;

    const target = new URL("quiz.html", window.location.href);
    target.searchParams.set("category", category);
    target.searchParams.set("quiz", data.quizType || "reviewQuiz");
    preserveTimingSettings(target);
    if (Array.isArray(data.reviewSections)) {
      target.searchParams.set("reviewSections", data.reviewSections.join(","));
    }
    target.searchParams.set("miniQuiz", "true");
    target.searchParams.set("miniQuestions", incorrectQuestionIndexes.join(","));
    window.location.href = target.toString();
  });

  renderReview();

  retryBtn.addEventListener("click",function(){
    const target = new URL("quiz.html", window.location.href);
    target.searchParams.set("category", category);
    target.searchParams.set("quiz", data.quizType || "reviewQuiz");
    preserveTimingSettings(target);
    if (Array.isArray(data.reviewSections)) {
      target.searchParams.set("reviewSections", data.reviewSections.join(","));
    }
    window.location.href = target.toString();
  });

  menuBtn.addEventListener("click",function(){
    window.location.href = "index.html?fromWin=1";
  });

  /* -------------------------------------------------------
     CSS/JS FIREWORKS
     Passed: many fireworks
     Failed: no fireworks
     ------------------------------------------------------- */
  const canvas = document.getElementById("fireworks");
  const ctx = canvas.getContext("2d");
  let W = 0, H = 0, dpr = 1;
  let fireworks = [];
  let particles = [];
  let launchTimer = null;
  let animationId = null;

  function resize(){
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.quizHubDisplayViewport.width;
    H = window.quizHubDisplayViewport.height;
    canvas.width = Math.floor(W * dpr);
    canvas.height = Math.floor(H * dpr);
    canvas.style.width = W + "px";
    canvas.style.height = H + "px";
    ctx.setTransform(dpr,0,0,dpr,0,0);
  }

  window.addEventListener("resize",resize);
  resize();

  function random(min,max){
    return min + Math.random() * (max-min);
  }

  function launch(x, targetY){
    fireworks.push({
      x:x,
      y:H + 12,
      vx:random(-.7,.7),
      vy:random(-12.5,-15.5),
      targetY:targetY,
      hue:random(0,360),
      trail:[]
    });
  }

  function burst(x,y,hue){
    const count = Math.floor(random(65,105));

    for(let i=0;i<count;i++){
      const angle = (Math.PI * 2 * i / count) + random(-.035,.035);
      const speed = random(2.2,7.5);
      particles.push({
        x:x,y:y,
        vx:Math.cos(angle)*speed,
        vy:Math.sin(angle)*speed,
        gravity:.075,
        drag:.985,
        life:random(48,92),
        maxLife:0,
        hue:hue + random(-28,28),
        size:random(1.2,2.8)
      });
    }

    // Bright central flash.
    particles.push({
      x:x,y:y,vx:0,vy:0,gravity:0,drag:1,
      life:18,maxLife:18,hue:hue,size:9,flash:true
    });
  }

  function update(){
    ctx.clearRect(0,0,W,H);

    // Slightly transparent dark overlay creates glowing trails.
    ctx.fillStyle = "rgba(8,17,29,.16)";
    ctx.fillRect(0,0,W,H);

    for(let i=fireworks.length-1;i>=0;i--){
      const f = fireworks[i];

      f.trail.push({x:f.x,y:f.y});
      if(f.trail.length > 8) f.trail.shift();

      f.x += f.vx;
      f.y += f.vy;
      f.vy += .105;

      ctx.beginPath();
      for(let j=0;j<f.trail.length;j++){
        const p=f.trail[j];
        if(j===0) ctx.moveTo(p.x,p.y);
        else ctx.lineTo(p.x,p.y);
      }
      ctx.strokeStyle = "rgba(255,220,170,.65)";
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(f.x,f.y,2.5,0,Math.PI*2);
      ctx.fillStyle="#fff5cf";
      ctx.fill();

      if(f.y <= f.targetY){
        burst(f.x,f.y,f.hue);
        fireworks.splice(i,1);
      }
    }

    for(let i=particles.length-1;i>=0;i--){
      const p=particles[i];

      p.x += p.vx;
      p.y += p.vy;
      p.vx *= p.drag;
      p.vy = p.vy * p.drag + p.gravity;
      p.life--;

      const alpha = Math.max(0,p.life / (p.maxLife || 70));

      if(p.flash){
        ctx.beginPath();
        ctx.arc(p.x,p.y,p.size*(1-alpha+.3),0,Math.PI*2);
        ctx.fillStyle="rgba(255,244,195,"+alpha+")";
        ctx.fill();
      }else{
        ctx.beginPath();
        ctx.arc(p.x,p.y,p.size,0,Math.PI*2);
        ctx.fillStyle="hsla("+p.hue+",95%,70%,"+alpha+")";
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(p.x,p.y);
        ctx.lineTo(p.x-p.vx*3,p.y-p.vy*3);
        ctx.strokeStyle="hsla("+p.hue+",95%,72%,"+(alpha*.45)+")";
        ctx.lineWidth=1.2;
        ctx.stroke();
      }

      if(p.life<=0) particles.splice(i,1);
    }

    animationId=requestAnimationFrame(update);
  }

  function startFireworks(){
    if(!passed){
      canvas.hidden=true;
      return;
    }
    const reduced = window.quizHubPreferences.reduceMotion ||
      (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

    if(reduced) return;

    update();

    // Continuous celebration regardless of score.
    // Several initial launches make the page feel alive immediately,
    // then a steady stream keeps the sky filled with fireworks.
    setTimeout(()=>launch(W*.18, H*.30),250);
    setTimeout(()=>launch(W*.50, H*.22),500);
    setTimeout(()=>launch(W*.82, H*.28),750);
    setTimeout(()=>launch(W*.35, H*.38),1000);
    setTimeout(()=>launch(W*.68, H*.34),1250);

    launchTimer = setInterval(function(){
      launch(
        random(W*.08,W*.92),
        random(H*.16,H*.45)
      );
    },420);
  }

  startFireworks();

  window.addEventListener("beforeunload",function(){
    if(launchTimer) clearInterval(launchTimer);
    if(animationId) cancelAnimationFrame(animationId);
  });
});