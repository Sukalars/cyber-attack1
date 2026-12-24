(function () {
  "use strict";

  const SAMPLE_FILES = ["essay.docx", "budget.xlsx", "slides.pptx", "photos.zip"];

  const STAGES = [
    {
      title: "Stage 1 — Initial Entry",
      description:
        "The ransomware first reaches a computer through a deceptive email, link, or download.",
      activeNode: 0,
      filesEncrypted: "0%",
      encryptedStatus: "Normal",
      systemAccess: "100%",
      accessStatus: "Normal",
      progress: 6,
      counterText: "4 / 4 accessible",
      fileStates: ["Accessible", "Accessible", "Accessible", "Accessible"],
      fileClass: "",
      explanation:
        "Phishing emails, fake software updates, and compromised links are common entry points. Users may unknowingly trigger ransomware simply by opening an attachment or running an unverified file.",
      showExtortionNotice: false,
      quiz: {
        question: "What makes ransomware especially disruptive?",
        options: [
          "It only displays pop-up advertisements on websites.",
          "It locks or encrypts files and demands payment to restore access.",
          "It only changes the desktop wallpaper to a blue colour."
        ],
        correctIndex: 1,
        correctFeedback:
          "Correct. Ransomware disrupts individuals and organisations by locking important files and pressuring victims to pay for recovery.",
        incorrectFeedback:
          "Not quite. Unlike simple pop-ups or visual tweaks, ransomware locks or encrypts files and demands payment to restore access."
      }
    },
    {
      title: "Stage 2 — Execution",
      description:
        "After the deceptive file or link is opened, the simulated malicious programme begins running in the background.",
      activeNode: 1,
      filesEncrypted: "0%",
      encryptedStatus: "Monitoring",
      systemAccess: "95%",
      accessStatus: "Active session",
      progress: 26,
      counterText: "4 / 4 accessible",
      fileStates: ["Accessible", "Accessible", "Accessible", "Accessible"],
      fileClass: "",
      explanation:
        "At this stage, a hidden process launches inside the user session without obvious warning. It checks basic system settings and prepares to locate folders while the computer still appears normal.",
      showExtortionNotice: false,
      quiz: {
        question: "Why might a user not notice ransomware immediately during execution?",
        options: [
          "It always turns off the monitor straight away.",
          "It can run quietly in the background while the system appears normal.",
          "It asks for permission with a clear security warning first."
        ],
        correctIndex: 1,
        correctFeedback:
          "Correct. Ransomware often operates quietly in the background at launch so users do not realise anything is wrong yet.",
        incorrectFeedback:
          "Not quite. During execution, ransomware typically hides in the background while normal desktop activity continues."
      }
    },
    {
      title: "Stage 3 — Discovery",
      description:
        "The simulation scans folders and connected storage for documents, spreadsheets, slides, and archives.",
      activeNode: 2,
      filesEncrypted: "0%",
      encryptedStatus: "Scanning",
      systemAccess: "80%",
      accessStatus: "High activity",
      progress: 52,
      counterText: "4 / 4 targeted",
      fileStates: ["Scanning...", "Scanning...", "Scanning...", "Scanning..."],
      fileClass: "scanning",
      explanation:
        "Before locking anything, ransomware locates valuable file types such as .docx, .xlsx, .pptx, and .zip. Connected drives and synced folders may also be checked to widen the impact.",
      showExtortionNotice: false,
      quiz: {
        question: "Why is file discovery simulated before encryption?",
        options: [
          "To show how malware identifies important files and folders to target.",
          "To sort the user's documents alphabetically for backup.",
          "To improve the computer's internet download speed."
        ],
        correctIndex: 0,
        correctFeedback:
          "Correct. Discovery illustrates how attackers find target documents, spreadsheets, and shared folders before locking them.",
        incorrectFeedback:
          "Not quite. Ransomware scans folders specifically to locate valuable files and connected storage prior to encryption."
      }
    },
    {
      title: "Stage 4 — Encryption",
      description:
        "Simulated sample files switch to a locked state to illustrate loss of normal file access.",
      activeNode: 3,
      filesEncrypted: "100%",
      encryptedStatus: "Sample files locked",
      systemAccess: "25%",
      accessStatus: "Restricted",
      progress: 80,
      counterText: "0 / 4 accessible",
      fileStates: ["Locked (demo)", "Locked (demo)", "Locked (demo)", "Locked (demo)"],
      fileClass: "locked",
      explanation:
        "In a real attack, encryption scrambles file contents using keys controlled by the attacker. This classroom demo only updates visual labels on placeholder cards—no real files are changed.",
      showExtortionNotice: false,
      quiz: {
        question: "What is the safest way to recover data after a ransomware encryption event?",
        options: [
          "Forward the suspicious attachment to colleagues to check it.",
          "Restore clean copies from verified offline or isolated backups.",
          "Turn off all security updates permanently."
        ],
        correctIndex: 1,
        correctFeedback:
          "Correct. Maintaining tested, offline or isolated backups enables organisations to recover without relying on attackers.",
        incorrectFeedback:
          "Not quite. Verified offline or isolated backups provide the safest recovery path after an incident."
      }
    },
    {
      title: "Stage 5 — Extortion",
      description:
        "Attackers reveal a payment message pressuring victims to pay in exchange for restoring access.",
      activeNode: 3,
      filesEncrypted: "100%",
      encryptedStatus: "Locked",
      systemAccess: "10%",
      accessStatus: "Disrupted",
      progress: 100,
      counterText: "0 / 4 accessible",
      fileStates: ["Unavailable (demo)", "Unavailable (demo)", "Unavailable (demo)", "Unavailable (demo)"],
      fileClass: "locked",
      explanation:
        "Extortion messages create urgency and fear. Security agencies generally advise isolating affected devices, reporting the incident, and restoring from trusted backups rather than paying demands.",
      showExtortionNotice: true,
      quiz: {
        question: "What is the best immediate response to a suspected ransomware screen?",
        options: [
          "Disconnect from networks, report the incident, and avoid paying demands.",
          "Click links in the message to look for an instant unlock code.",
          "Copy affected folders onto shared classroom USB drives."
        ],
        correctIndex: 0,
        correctFeedback:
          "Correct. Isolating the device limits spread, and reporting allows trained IT or security staff to guide recovery.",
        incorrectFeedback:
          "Not quite. Disconnecting from networks, reporting the incident, and avoiding payment links helps contain the impact."
      }
    }
  ];

  let currentStage = 0;

  // DOM References
  const stepTabs = Array.from(document.querySelectorAll(".step-tab"));
  const nodeCards = Array.from(document.querySelectorAll(".node-card"));
  const stageTitle = document.getElementById("stageTitle");
  const stageDescription = document.getElementById("stageDescription");
  const filesCounter = document.getElementById("filesCounter");
  const filesGrid = document.getElementById("filesGrid");
  const extortionNotice = document.getElementById("extortionNotice");
  const explanationText = document.getElementById("explanationText");
  const encryptedValue = document.getElementById("encryptedValue");
  const encryptedStatus = document.getElementById("encryptedStatus");
  const accessValue = document.getElementById("accessValue");
  const accessStatus = document.getElementById("accessStatus");
  const progressTrack = document.getElementById("progressTrack");
  const progressFill = document.getElementById("progressFill");
  const quizQuestion = document.getElementById("quizQuestion");
  const quizOptions = document.getElementById("quizOptions");
  const quizFeedback = document.getElementById("quizFeedback");
  const resetBtn = document.getElementById("resetBtn");
  const nextBtn = document.getElementById("nextBtn");

  function renderQuiz(quiz) {
    quizQuestion.textContent = quiz.question;
    quizOptions.innerHTML = "";
    quizFeedback.hidden = true;
    quizFeedback.textContent = "";

    quiz.options.forEach(function (optionText, index) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-option";
      btn.textContent = optionText;

      btn.addEventListener("click", function () {
        const allOptions = quizOptions.querySelectorAll(".quiz-option");
        allOptions.forEach(function (el) {
          el.classList.remove("selected-correct", "selected-incorrect");
        });

        if (index === quiz.correctIndex) {
          btn.classList.add("selected-correct");
          quizFeedback.textContent = quiz.correctFeedback;
        } else {
          btn.classList.add("selected-incorrect");
          quizFeedback.textContent = quiz.incorrectFeedback;
        }
        quizFeedback.hidden = false;
      });

      quizOptions.appendChild(btn);
    });
  }

  function renderStage(index) {
    currentStage = Math.max(0, Math.min(index, STAGES.length - 1));
    const stage = STAGES[currentStage];

    // Stepper tabs
    stepTabs.forEach(function (tab, i) {
      tab.classList.toggle("active", i === currentStage);
      tab.classList.toggle("completed", i < currentStage);
      if (i === currentStage) {
        tab.setAttribute("aria-current", "step");
      } else {
        tab.removeAttribute("aria-current");
      }
    });

    // Heading & explanation
    stageTitle.textContent = stage.title;
    stageDescription.textContent = stage.description;
    explanationText.textContent = stage.explanation;
    extortionNotice.hidden = !stage.showExtortionNotice;

    // Nodes
    nodeCards.forEach(function (card, i) {
      card.classList.toggle("active", i === stage.activeNode);
      card.classList.toggle("visited", i < stage.activeNode);
    });

    // Simulated files
    filesCounter.textContent = stage.counterText;
    filesGrid.innerHTML = "";
    SAMPLE_FILES.forEach(function (filename, i) {
      const card = document.createElement("div");
      card.className = "file-card" + (stage.fileClass ? " " + stage.fileClass : "");

      const nameEl = document.createElement("span");
      nameEl.className = "file-name";
      nameEl.textContent = filename;

      const statusEl = document.createElement("span");
      statusEl.className = "file-status";
      statusEl.textContent = stage.fileStates[i];

      card.appendChild(nameEl);
      card.appendChild(statusEl);
      filesGrid.appendChild(card);
    });

    // Monitoring panel
    encryptedValue.textContent = stage.filesEncrypted;
    encryptedStatus.textContent = stage.encryptedStatus;
    accessValue.textContent = stage.systemAccess;
    accessStatus.textContent = stage.accessStatus;
    progressFill.style.width = stage.progress + "%";
    progressTrack.setAttribute("aria-valuenow", String(stage.progress));

    // Quiz
    renderQuiz(stage.quiz);

    // Primary button label
    if (currentStage === STAGES.length - 1) {
      nextBtn.textContent = "Restart Simulation";
    } else {
      nextBtn.innerHTML = "Next Stage &rarr;";
    }
  }

  // Event listeners
  stepTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      const target = Number(tab.getAttribute("data-stage"));
      renderStage(target);
    });
  });

  nextBtn.addEventListener("click", function () {
    if (currentStage === STAGES.length - 1) {
      renderStage(0);
    } else {
      renderStage(currentStage + 1);
    }
  });

  resetBtn.addEventListener("click", function () {
    renderStage(0);
  });

  // Initial render
  renderStage(0);
})();
