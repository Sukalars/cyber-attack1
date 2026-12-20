/* =========================================================
   Ransomware: Interactive Cyber Attack Demonstration
   Client-side classroom simulation only. No real files affected.
   ========================================================= */

(function () {
  "use strict";

  const SAMPLE_FILES = [
    "essay.docx",
    "budget.xlsx",
    "slides.pptx",
    "photos.zip"
  ];

  const STAGES = [
    {
      heading: "Stage 1 — Initial Entry",
      intro: "The ransomware first reaches a computer through a deceptive email, link, or download.",
      activeCards: [0],
      encryptedPct: "0%",
      encryptedSub: "Normal",
      accessPct: "100%",
      accessSub: "Normal",
      progress: 6,
      fileState: "normal",
      vaultText: "4 / 4 accessible",
      lessonTitle: "What is happening?",
      lessonBody:
        "Phishing emails, fake software updates, and compromised links are common entry points. Users may unknowingly trigger ransomware simply by opening an attachment or running an unverified file.",
      showRansomNote: false
    },
    {
      heading: "Stage 2 — Execution",
      intro: "Once opened, the malicious program runs in the background inside the user's computer.",
      activeCards: [0, 1],
      encryptedPct: "10%",
      encryptedSub: "Starting",
      accessPct: "95%",
      accessSub: "Normal",
      progress: 18,
      fileState: "normal",
      vaultText: "4 / 4 accessible",
      lessonTitle: "What is happening?",
      lessonBody:
        "The malware launches with the active user's permissions and prepares to locate valuable data. At this stage, the desktop can still look completely normal while background activity begins.",
      showRansomNote: false
    },
    {
      heading: "Stage 3 — File Discovery",
      intro: "The malware scans the device for personal documents, spreadsheets, slides, and connected folders.",
      activeCards: [0, 1, 2],
      encryptedPct: "35%",
      encryptedSub: "Targeting",
      accessPct: "70%",
      accessSub: "Slowing down",
      progress: 42,
      fileState: "scanning",
      vaultText: "Scanning 4 files...",
      lessonTitle: "What is happening?",
      lessonBody:
        "Ransomware searches local drives and reachable shared folders to identify high-value files—such as assignments, work records, and project archives—before locking them.",
      showRansomNote: false
    },
    {
      heading: "Stage 4 — File Encryption",
      intro: "Target files are scrambled or locked so they can no longer be opened normally.",
      activeCards: [0, 1, 2, 3],
      encryptedPct: "100%",
      encryptedSub: "All files locked",
      accessPct: "15%",
      accessSub: "Restricted",
      progress: 92,
      fileState: "locked",
      vaultText: "0 / 4 accessible",
      lessonTitle: "What is happening?",
      lessonBody:
        "The ransomware replaces readable documents with locked versions (simulated here with a .locked extension). Without the matching decryption key, the original contents cannot be opened.",
      showRansomNote: false
    },
    {
      heading: "Stage 5 — Ransom Demand",
      intro: "A notice appears warning that files are locked and demanding payment to restore access.",
      activeCards: [0, 1, 2, 3],
      encryptedPct: "100%",
      encryptedSub: "Locked",
      accessPct: "0%",
      accessSub: "Ransom screen",
      progress: 100,
      fileState: "locked",
      vaultText: "0 / 4 accessible (Locked)",
      lessonTitle: "The key lesson:",
      lessonBody:
        "Ransomware combines file encryption with urgency—such as countdown timers and threats—to pressure victims into paying. Even if a payment is sent, regaining access is never guaranteed.",
      showRansomNote: true
    }
  ];

  let currentStage = 0;
  let timerId = null;
  let remainingSeconds = 72 * 3600 - 1;

  // DOM References
  const stageTabs = document.querySelectorAll(".stage-tab");
  const flowCards = document.querySelectorAll(".flow-card");
  const stageHeading = document.getElementById("stage-heading");
  const stageIntro = document.getElementById("stage-intro");
  const fileGrid = document.getElementById("file-grid");
  const vaultStatusText = document.getElementById("vault-status-text");
  const ransomPreview = document.getElementById("ransom-preview");
  const mockTimer = document.getElementById("mock-timer");
  const lessonTitle = document.getElementById("lesson-title");
  const lessonBody = document.getElementById("lesson-body");

  const metricEncrypted = document.getElementById("metric-encrypted");
  const metricEncryptedSub = document.getElementById("metric-encrypted-sub");
  const metricAccess = document.getElementById("metric-access");
  const metricAccessSub = document.getElementById("metric-access-sub");
  const progressTrack = document.getElementById("progress-track");
  const progressFill = document.getElementById("progress-fill");

  const btnReset = document.getElementById("btn-reset");
  const btnNext = document.getElementById("btn-next");

  const quizOptions = document.querySelectorAll(".quiz-option");
  const quizFeedback = document.getElementById("quiz-feedback");

  function formatTimer(totalSec) {
    const hrs = String(Math.floor(totalSec / 3600)).padStart(2, "0");
    const mins = String(Math.floor((totalSec % 3600) / 60)).padStart(2, "0");
    const secs = String(totalSec % 60).padStart(2, "0");
    return hrs + ":" + mins + ":" + secs;
  }

  function stopMockTimer() {
    if (timerId !== null) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  function startMockTimer() {
    stopMockTimer();
    remainingSeconds = 72 * 3600 - 1;
    mockTimer.textContent = formatTimer(remainingSeconds);

    timerId = setInterval(function () {
      if (remainingSeconds > 0) {
        remainingSeconds -= 1;
        mockTimer.textContent = formatTimer(remainingSeconds);
      }
    }, 1000);
  }

  function renderSampleFiles(fileState) {
    fileGrid.innerHTML = "";

    SAMPLE_FILES.forEach(function (filename) {
      const chip = document.createElement("div");
      chip.className = "file-chip";

      const nameEl = document.createElement("span");
      nameEl.className = "file-chip-name";

      const stateEl = document.createElement("span");
      stateEl.className = "file-chip-state";

      if (fileState === "scanning") {
        chip.classList.add("scanning");
        nameEl.textContent = filename;
        stateEl.textContent = "Scanning...";
      } else if (fileState === "locked") {
        chip.classList.add("locked");
        nameEl.textContent = filename + ".locked";
        stateEl.textContent = "Encrypted (mock)";
      } else {
        nameEl.textContent = filename;
        stateEl.textContent = "Accessible";
      }

      chip.appendChild(nameEl);
      chip.appendChild(stateEl);
      fileGrid.appendChild(chip);
    });
  }

  function renderStage(index) {
    currentStage = Math.max(0, Math.min(STAGES.length - 1, index));
    const data = STAGES[currentStage];

    // Update tabs
    stageTabs.forEach(function (tab, i) {
      const isCurrent = i === currentStage;
      tab.classList.toggle("active", isCurrent);
      if (isCurrent) {
        tab.setAttribute("aria-current", "step");
      } else {
        tab.removeAttribute("aria-current");
      }
    });

    // Update flow cards
    flowCards.forEach(function (card, i) {
      card.classList.toggle("active", data.activeCards.indexOf(i) !== -1);
    });

    // Update left stage text & lesson
    stageHeading.textContent = data.heading;
    stageIntro.textContent = data.intro;
    lessonTitle.textContent = data.lessonTitle;
    lessonBody.textContent = data.lessonBody;

    // Update sample files & ransom preview
    vaultStatusText.textContent = data.vaultText;
    renderSampleFiles(data.fileState);

    if (data.showRansomNote) {
      ransomPreview.classList.remove("hidden");
      startMockTimer();
    } else {
      ransomPreview.classList.add("hidden");
      stopMockTimer();
    }

    // Update right monitoring metrics
    metricEncrypted.textContent = data.encryptedPct;
    metricEncryptedSub.textContent = data.encryptedSub;
    metricAccess.textContent = data.accessPct;
    metricAccessSub.textContent = data.accessSub;
    progressFill.style.width = data.progress + "%";
    progressTrack.setAttribute("aria-valuenow", String(data.progress));

    // Update Next / Restart button label
    if (currentStage === STAGES.length - 1) {
      btnNext.innerHTML = "Restart &#8635;";
    } else {
      btnNext.innerHTML = "Next Stage &rarr;";
    }
  }

  function handleStudentCheck(button) {
    const isCorrect = button.getAttribute("data-correct") === "true";

    quizOptions.forEach(function (opt) {
      opt.classList.remove("selected-correct", "selected-wrong");
    });

    quizFeedback.classList.remove("hidden");

    if (isCorrect) {
      button.classList.add("selected-correct");
      quizFeedback.innerHTML =
        "<strong>Correct!</strong> Ransomware locks or encrypts a victim&rsquo;s files and demands a financial payment to restore access.";
    } else {
      button.classList.add("selected-wrong");
      quizFeedback.innerHTML =
        "<strong>Not quite — try again.</strong> Focus on how ransomware blocks access to files and uses extortion.";
    }
  }

  // Event listeners
  stageTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      const target = Number(tab.getAttribute("data-stage"));
      renderStage(target);
    });
  });

  flowCards.forEach(function (card) {
    card.addEventListener("click", function () {
      const target = Number(card.getAttribute("data-jump"));
      renderStage(target);
    });
  });

  btnReset.addEventListener("click", function () {
    renderStage(0);
  });

  btnNext.addEventListener("click", function () {
    if (currentStage === STAGES.length - 1) {
      renderStage(0);
    } else {
      renderStage(currentStage + 1);
    }
  });

  quizOptions.forEach(function (button) {
    button.addEventListener("click", function () {
      handleStudentCheck(button);
    });
  });

  // Initialize Stage 1
  renderStage(0);
})();
