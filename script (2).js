let questions = [
  {
    q: "JavaScript waa maxay?",
    a: ["Luuqad cunto", "Luuqad barnaamij", "Game", "Hardware"],
    correct: 1
  },
  {
    q: "HTML maxaa loo isticmaalaa?",
    a: ["Style", "Logic", "Structure", "Database"],
    correct: 2
  },
  {
    q: "CSS maxay qabataa?",
    a: ["Xisaab", "Design", "Server", "Database"],
    correct: 1
  }
];

let current = 0;
let score = 0;
let time = 600;
let timer;

function startQuiz() {
  let name = document.getElementById("name").value.trim();
  let id = document.getElementById("studentId").value.trim();

  let nameRegex = /^[A-Za-z\s]+$/;

  if (name === "" || id === "") {
    alert("Fadlan gali Magac iyo ID");
    return;
  }

  if (!nameRegex.test(name)) {
    alert("Magaca waa inuu noqdaa xarfo kaliya");
    return;
  }

  document.getElementById("login").classList.add("hidden");
  document.getElementById("quiz").classList.remove("hidden");

  timer = setInterval(countdown, 1000);
  showQuestion();
}

function countdown() {
  let min = Math.floor(time / 60);
  let sec = time % 60;

  document.getElementById("timer").innerText =
    `⏳ Waqti harsan: ${min}:${sec < 10 ? "0" : ""}${sec}`;

  time--;
  if (time < 0) finishQuiz();
}

function showQuestion() {
  let q = questions[current];
  document.getElementById("question").innerText = q.q;

  let answers = document.getElementById("answers");
  answers.innerHTML = "";

  q.a.forEach((ans, index) => {
    let btn = document.createElement("button");
    btn.innerText = ans;
    btn.onclick = () => checkAnswer(index);
    answers.appendChild(btn);
  });
}

function checkAnswer(choice) {
  if (choice === questions[current].correct) {
    score++;
  }

  current++;
  if (current < questions.length) {
    showQuestion();
  } else {
    finishQuiz();
  }
}

function finishQuiz() {
  clearInterval(timer);
  document.getElementById("quiz").classList.add("hidden");
  document.getElementById("result").classList.remove("hidden");
  document.getElementById("finalScore").innerText =
    `Natiijadaada: ${score} / ${questions.length}`;
}