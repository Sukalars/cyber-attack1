const questions = [
  {
    category: "PHISHING", icon: "✉", title: "A message that feels urgent",
    text: "You receive a text message claiming that a parcel cannot be delivered until you pay a small fee. The message includes an unfamiliar link and says you must act today.",
    answers: [
      "Open the link and enter your bank card details.",
      "Ignore the link, check the delivery through the courier's official website or app, and report the message.",
      "Forward the message to friends to ask whether they have received it."
    ],
    correct: 1,
    feedback: "This is a possible smishing (SMS phishing) attempt. Check delivery information using the courier's official app or website, not the message link."
  },
  {
    category: "PASSWORD SECURITY", icon: "🔐", title: "One password for every account",
    text: "You use the same short password for your email, social media and online banking because it is easier to remember.",
    answers: [
      "Keep using it because remembering one password is convenient.",
      "Share it with a trusted friend so they can help you remember.",
      "Use a unique, strong password for each account and turn on multi-factor authentication."
    ],
    correct: 2,
    feedback: "A unique password for each account limits the damage if one service is breached. A password manager and multi-factor authentication can add protection."
  },
  {
    category: "PUBLIC WI-FI", icon: "📶", title: "An unfamiliar Wi-Fi hotspot",
    text: "At a café, you see two networks with similar names. One is labelled 'Cafe_Free_WiFi_5G' but staff cannot confirm who operates it. You need to check your bank account.",
    answers: [
      "Connect to whichever network has the strongest signal and sign in.",
      "Ask staff to confirm the official network; avoid sensitive transactions on an untrusted connection.",
      "Use the network and disable your phone's screen lock."
    ],
    correct: 1,
    feedback: "Lookalike hotspots can be used to trick people. Confirm the correct network and use mobile data or another trusted connection for sensitive activity."
  },
  {
    category: "MALWARE", icon: "🦠", title: "A surprise software download",
    text: "A pop-up says your computer is infected and asks you to download a free 'security cleaner' from an unfamiliar website immediately.",
    answers: [
      "Close the pop-up and run a scan using security software already installed or obtained from a trusted provider.",
      "Download the cleaner because the warning looks official.",
      "Disable your device's security settings so the download works."
    ],
    correct: 0,
    feedback: "Fake security alerts can distribute malware. Do not download software from pop-ups. Use trusted security tools and official sources."
  },
  {
    category: "SOCIAL ENGINEERING", icon: "🎭", title: "A caller asks for a verification code",
    text: "Someone calls claiming to be from technical support. They say your account is at risk and ask you to read out the one-time verification code sent to your phone.",
    answers: [
      "Read the code because the caller knows your name.",
      "Ask them to wait while you find the message.",
      "Do not share the code. End the call and contact the organisation using a verified contact method."
    ],
    correct: 2,
    feedback: "One-time codes are designed to verify you. A genuine support worker should not need you to disclose them. Contact the organisation independently."
  },
  {
    category: "PRIVACY", icon: "📸", title: "A public post reveals too much",
    text: "You are about to post a holiday photo that shows your boarding pass and the address label on your luggage.",
    answers: [
      "Post it publicly because the trip is exciting.",
      "Remove or cover personal details and review the audience before sharing.",
      "Add your phone number so people can contact you if needed."
    ],
    correct: 1,
    feedback: "Boarding passes and address labels may reveal personal information. Check images carefully and limit who can see personal posts."
  },
  {
    category: "ACCOUNT SECURITY", icon: "🚨", title: "A login alert you did not expect",
    text: "You receive a notification about a successful sign-in from a location you do not recognise. You did not try to log in.",
    answers: [
      "Ignore it because the notification may be a mistake.",
      "Reply to the notification with your password.",
      "Visit the service through its official app or typed address, change your password, review active sessions and enable multi-factor authentication."
    ],
    correct: 2,
    feedback: "Treat unexpected login alerts seriously. Use the official service, secure your account, sign out unknown sessions and check recovery details."
  },
  {
    category: "SAFE BROWSING", icon: "🌐", title: "A website asks for unnecessary details",
    text: "A website offering a free game asks for your full name, home address, date of birth and payment card details before you can download it.",
    answers: [
      "Stop and assess whether the website is trustworthy and whether the information is genuinely necessary.",
      "Enter all details because the game is free.",
      "Use a family member's personal information instead."
    ],
    correct: 0,
    feedback: "Be cautious when a service requests excessive personal information. Check the website's legitimacy and privacy practices, and avoid sharing unnecessary data."
  }
];

let currentQuestion = 0;
let selectedAnswer = null;
let score = 0;
let answersLog = [];

const $ = (id) => document.getElementById(id);
const letters = ["A", "B", "C"];

function renderQuestion() {
  const q = questions[currentQuestion];
  selectedAnswer = null;
  $("question-view").hidden = false;
  $("results-view").hidden = true;
  $("progress-row").hidden = false;
  $("step-pill").textContent = `QUESTION ${String(currentQuestion + 1).padStart(2, "0")} / ${String(questions.length).padStart(2, "0")}`;
  $("progress-fill").style.width = `${(currentQuestion / questions.length) * 100}%`;
  $("progress-label").textContent = `${Math.round((currentQuestion / questions.length) * 100)}% completed`;
  $("category-label").textContent = q.category;
  $("scenario-icon").textContent = q.icon;
  $("question-title").textContent = q.title;
  $("question-text").textContent = q.text;
  $("feedback").hidden = true;
  $("feedback").className = "feedback";
  $("next-btn").disabled = true;
  $("next-btn").innerHTML = 'Submit answer <span>→</span>';

  const list = $("answer-list");
  list.replaceChildren();
  q.answers.forEach((answerText, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer-option";
    button.innerHTML = `<span class="option-letter">${letters[index]}</span><span></span>`;
    button.querySelector("span:last-child").textContent = answerText;
    button.addEventListener("click", () => selectAnswer(index));
    list.appendChild(button);
  });
}

function selectAnswer(index) {
  if (answersLog[currentQuestion] !== undefined) return;
  selectedAnswer = index;
  [...$("answer-list").children].forEach((button, i) => {
    button.classList.toggle("selected", i === index);
  });
  $("next-btn").disabled = false;
}

function submitAnswer() {
  if (selectedAnswer === null || answersLog[currentQuestion] !== undefined) return;
  const q = questions[currentQuestion];
  const isCorrect = selectedAnswer === q.correct;
  if (isCorrect) score += 1;
  answersLog[currentQuestion] = { selected: selectedAnswer, correct: isCorrect };

  [...$("answer-list").children].forEach((button, i) => {
    button.disabled = true;
    if (i === q.correct) button.classList.add("correct");
    else if (i === selectedAnswer) button.classList.add("incorrect");
  });

  const feedback = $("feedback");
  feedback.hidden = false;
  feedback.className = `feedback ${isCorrect ? "good" : "bad"}`;
  feedback.textContent = `${isCorrect ? "✓ Correct! " : "Not quite. "} ${q.feedback}`;
  $("next-btn").disabled = false;
  $("next-btn").innerHTML = currentQuestion === questions.length - 1
    ? 'View my results <span>→</span>'
    : 'Next scenario <span>→</span>';
  $("progress-fill").style.width = `${((currentQuestion + 1) / questions.length) * 100}%`;
  $("progress-label").textContent = `${Math.round(((currentQuestion + 1) / questions.length) * 100)}% completed`;
}

function goNext() {
  if (answersLog[currentQuestion] === undefined) {
    submitAnswer();
    return;
  }
  if (currentQuestion < questions.length - 1) {
    currentQuestion += 1;
    renderQuestion();
  } else {
    showResults();
  }
}

function showResults() {
  $("question-view").hidden = true;
  $("results-view").hidden = false;
  $("step-pill").textContent = "COMPLETED";
  $("progress-fill").style.width = "100%";
  $("progress-label").textContent = "100% completed";
  const percent = Math.round((score / questions.length) * 100);
  $("final-score").textContent = `${score}/${questions.length}`;
  $("final-percent").textContent = `${percent}%`;
  $("correct-count").textContent = String(score);

  let title, message, note;
  if (percent >= 88) {
    title = "Excellent cyber awareness!";
    message = "You made strong decisions across the scenarios.";
    note = "Keep applying these habits: verify unexpected requests, protect account credentials and report suspicious activity.";
  } else if (percent >= 63) {
    title = "Good effort — keep learning!";
    message = "You recognised several threats. Review the explanations to strengthen your cyber safety habits.";
    note = "Focus on the scenarios you missed and practise checking links, protecting verification codes and limiting personal information.";
  } else {
    title = "A great start!";
    message = "Cyber safety is a skill that improves with practice. Review the feedback and try again.";
    note = "Remember: pause before responding, use official channels to verify requests and never share passwords or one-time codes.";
  }
  $("result-title").textContent = title;
  $("result-message").textContent = message;
  $("result-note").textContent = note;
  $("result-medal").textContent = percent >= 88 ? "🏆" : percent >= 63 ? "⭐" : "🛡";
}

function startChallenge() {
  $("intro-view").hidden = true;
  $("results-view").hidden = true;
  $("progress-row").hidden = false;
  renderQuestion();
}

function restart() {
  currentQuestion = 0;
  selectedAnswer = null;
  score = 0;
  answersLog = [];
  startChallenge();
}

$("start-btn").addEventListener("click", startChallenge);
$("next-btn").addEventListener("click", goNext);
$("restart-btn").addEventListener("click", restart);
$("total-count").textContent = String(questions.length);
$("step-pill").textContent = `QUESTION 01 / ${String(questions.length).padStart(2, "0")}`;
$("progress-row").hidden = true;
$("question-view").hidden = true;
$("results-view").hidden = true;

