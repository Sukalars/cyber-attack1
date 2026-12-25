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
      progress: 5,
      counterText: "4 / 4 accessible",
      fileStates: ["Accessible", "Accessible", "Accessible", "Accessible"],
      fileClass: "",
      explanation:
        "Phishing emails, fake software updates, and compromised links are common entry points. Users may unknowingly trigger ransomware simply by opening an attachment or running an unverified file.",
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
      description: "Malware launches within the active user session.",
      activeNode: 1,
      filesEncrypted: "0%",
      encryptedStatus: "Normal",
      systemAccess: "95%",
      accessStatus: "Active",
      progress: 26,
      counterText: "4 / 4 accessible",
      fileStates: ["Accessible", "Accessible", "Accessible", "Accessible"],
      fileClass: "",
      explanation:
        "Malware launches in the background after the entry file is opened.",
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
      title: "Stage 3 — Discovery",
      description: "Scanning files across documents, spreadsheets, slides, and connected folders.",
      activeNode: 2,
      filesEncrypted: "0%",
      encryptedStatus: "Scanning",
      systemAccess: "80%",
      accessStatus: "Scanning",
      progress: 52,
      counterText: "4 / 4 scanning",
      fileStates: ["Scanning", "Scanning", "Scanning", "Scanning"],
      fileClass: "scanning",
      explanation:
        "Scanning files identifies target documents, spreadsheets, slides, and archives.",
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
      title: "Stage 4 — Encryption",
      description: "Files locked (illustrative simulation only).",
      activeNode: 3,
      filesEncrypted: "100%",
      encryptedStatus: "Locked",
      systemAccess: "25%",
      accessStatus: "Restricted",
      progress: 80,
      counterText: "0 / 4 accessible",
      fileStates: ["Locked", "Locked", "Locked", "Locked"],
      fileClass: "locked",
      explanation:
        "Files locked visually on placeholder cards only. No real files on your device are accessed or modified.",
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
      title: "Stage 5 — Extortion",
      description: "Payment demand stage (illustrative simulation only).",
      activeNode: 3,
      filesEncrypted: "100%",
      encryptedStatus: "Locked",
      systemAccess: "10%",
      accessStatus: "Disrupted",
      progress: 100,
      counterText: "0 / 4 accessible",
      fileStates: ["Locked", "Locked", "Locked", "Locked"],
      fileClass: "locked",
      explanation:
        "Payment demand stage represented conceptually. This demonstration contains no real ransom demands or network payloads.",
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

    stepTabs.forEach(function (tab, i) {
      tab.classList.toggle("active", i === currentStage);
      tab.classList.toggle("completed", i < currentStage);
      if (i === currentStage) {
        tab.setAttribute("aria-current", "step");
      } else {
        tab.removeAttribute("aria-current");
      }
    });

    stageTitle.textContent = stage.title;
    stageDescription.textContent = stage.description;
    explanationText.textContent = stage.explanation;

    nodeCards.forEach(function (card, i) {
      card.classList.toggle("active", i === stage.activeNode);
      card.classList.toggle("visited", i < stage.activeNode);
    });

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

    encryptedValue.textContent = stage.filesEncrypted;
    encryptedStatus.textContent = stage.encryptedStatus;
    accessValue.textContent = stage.systemAccess;
    accessStatus.textContent = stage.accessStatus;
    progressFill.style.width = stage.progress + "%";
    progressTrack.setAttribute("aria-valuenow", String(stage.progress));

    renderQuiz(stage.quiz);

    if (currentStage === STAGES.length - 1) {
      nextBtn.textContent = "Restart Simulation";
    } else {
      nextBtn.innerHTML = "Next Stage &rarr;";
    }
  }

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

  renderStage(0);
})();
