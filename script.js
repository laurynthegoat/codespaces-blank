// let submit = document.querySelector(".submit");
// let results = document.querySelector(".results");
// let score = 0
// let colorInput = document.querySelector(".color");


// function getRandomHexColor() {
//     const randomInt = Math.floor(Math.random() * 0xffffff);
//     return "#" + randomInt.toString(16).padStart(6, "0");
// }

// if (colorInput) {
//     colorInput.value = getRandomHexColor();
// }


// function q1(){
//     let input = document.querySelector(".answer-input");
//     let answer = input.value;
//     if (answer == "50" || answer == "50 degrees") {
//         score = score + 1;
        
//     }
// }

// function q2(){
//     let selcted = document.querySelector('input[name="answer1"]:checked');
//     if (selcted && selcted.value === "Correct") {
//         score = score + 1;
//     }
// }

// function q3(){
//     let selcted = document.querySelector('input[name="answer2"]:checked');
//     if (selcted && selcted.value === "Correct") {
//         score = score + 1;
//     }
// }

// function q4(){
//     let selcted = document.querySelector('input[name="answer3"]:checked');
//     if (selcted && selcted.value === "Correct") {
//         score = score + 1;
//     }
// }

// function q5(){
//     let input2 = document.querySelector(".answer-input2");
//     let answer2 = input2.value;
//     if (answer2 == "abs" || answer2 == "stomach" ) {
//         score = score + 1;
//     }
// }

// function q6(){
//     let selcted = document.querySelector('input[name="answer4"]:checked');
//     if (selcted && selcted.value === "Correct") {
//         score = score + 1;
//     }
// }

// function q7(){
//     let answer3 = colorInput.value;
//     if (answer3 == "#ff0000" || answer3 == "#0000ff" || answer3 == "#ffff00") {
//         score = score + 1;
//     }
// }


// submit.addEventListener("click", function () {
//     q1();
//     q2();
//     q3();
//     q4();
//     q5();
//     q6();
//     q7();
// results.innerHTML = `You scored ${score} out of 7!`;
// });

let submit = document.querySelector(".submit");
let results = document.querySelector(".results");
let colorInput = document.querySelector(".color");
let container = document.querySelector(".container");
let reviewBox = document.getElementById("reviewBox");
let verdictBanner = document.getElementById("verdictBanner");
let timerEl = document.getElementById("timer");
let timerBar = document.querySelector(".timer-bar");

let score = 0;
let quizFinished = false;
let timeLeft = 30; // 30-second game show countdown

function getRandomHexColor() {
  const randomInt = Math.floor(Math.random() * 0xffffff);
  return "#" + randomInt.toString(16).padStart(6, "0");
}

if (colorInput) {
  colorInput.value = getRandomHexColor();
}

// --- 1. GAME SHOW COUNTDOWN TIMER ---
const countdown = setInterval(() => {
  if (quizFinished) {
    clearInterval(countdown);
    return;
  }

  timeLeft--;
  let mins = String(Math.floor(timeLeft / 60)).padStart(2, "0");
  let secs = String(timeLeft % 60).padStart(2, "0");
  timerEl.textContent = `${mins}:${secs}`;

  if (timeLeft <= 10) {
    timerBar.classList.add("urgent");
  }

  if (timeLeft <= 0) {
    clearInterval(countdown);
    timerEl.textContent = "00:00";
    gradeQuiz(true);
  }
}, 1000);

// --- 2. QUESTION CHECKERS WITH FEEDBACK ---
function checkQuizQuestions() {
  let report = [];
  score = 0;

  // Q1: Math
  let ans1 = document.querySelector(".answer-input").value.trim().toLowerCase();
  if (ans1 === "50" || ans1 === "50 degrees" || ans1 === "50°") {
    score++;
    report.push({ q: "Q1 (Math)", correct: true });
  } else {
    report.push({
      q: "Q1 (Math)",
      correct: false,
      userAns: ans1 || "No answer",
      rightAns: "50 degrees (180° - 45° - 85°)"
    });
  }

  // Q2: English
  let sel2 = document.querySelector('input[name="answer1"]:checked');
  if (sel2 && sel2.value === "Correct") {
    score++;
    report.push({ q: "Q2 (English)", correct: true });
  } else {
    report.push({
      q: "Q2 (English)",
      correct: false,
      userAns: sel2 ? sel2.parentElement.textContent.trim() : "No answer",
      rightAns: "The dog's bowl was completely empty."
    });
  }

  // Q3: Science
  let sel3 = document.querySelector('input[name="answer2"]:checked');
  if (sel3 && sel3.value === "Correct") {
    score++;
    report.push({ q: "Q3 (Science)", correct: true });
  } else {
    report.push({
      q: "Q3 (Science)",
      correct: false,
      userAns: sel3 ? sel3.parentElement.textContent.trim() : "No answer",
      rightAns: "Mercury"
    });
  }

  // Q4: (Matches your answer3 radio group)
  let sel4 = document.querySelector('input[name="answer3"]:checked');
  if (sel4 && sel4.value === "Correct") {
    score++;
    report.push({ q: "Q4", correct: true });
  } else {
    report.push({
      q: "Q4",
      correct: false,
      userAns: sel4 ? sel4.parentElement.textContent.trim() : "No answer",
      rightAns: "Correct option for Question 4"
    });
  }

  // Q5: P.E. / Health
  let ans5 = document.querySelector(".answer-input2").value.trim().toLowerCase();
  if (ans5.includes("abs") || ans5.includes("abdomin") || ans5.includes("stomach") || ans5.includes("core")) {
    score++;
    report.push({ q: "Q5 (Health)", correct: true });
  } else {
    report.push({
      q: "Q5 (Health)",
      correct: false,
      userAns: ans5 || "No answer",
      rightAns: "Abs / Abdominal muscles (stomach)"
    });
  }

  // Q6: Geography
  let sel6 = document.querySelector('input[name="answer4"]:checked');
  if (sel6 && sel6.value === "Correct") {
    score++;
    report.push({ q: "Q6 (Geography)", correct: true });
  } else {
    report.push({
      q: "Q6 (Geography)",
      correct: false,
      userAns: sel6 ? sel6.parentElement.textContent.trim() : "No answer",
      rightAns: "True (The Pacific Ocean is the largest)"
    });
  }

  // Q7: Art (Primary Colors: Red #ff0000, Blue #0000ff, Yellow #ffff00)
  let ans7 = colorInput.value.toLowerCase();
  if (ans7 === "#ff0000" || ans7 === "#0000ff" || ans7 === "#ffff00") {
    score++;
    report.push({ q: "Q7 (Art)", correct: true });
  } else {
    report.push({
      q: "Q7 (Art)",
      correct: false,
      userAns: ans7.toUpperCase(),
      rightAns: "Pure Red (#FF0000), Pure Blue (#0000FF), or Pure Yellow (#FFFF00)"
    });
  }

  return report;
}

// --- 3. CONFETTI CELEBRATION EFFECT ---
function launchConfetti() {
  const canvas = document.getElementById("confettiCanvas");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ["#f9c511", "#ffffff", "#5a8dd9", "#e0241e", "#2ecc71"];
  const pieces = Array.from({ length: 140 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height - canvas.height,
    size: Math.random() * 9 + 5,
    color: colors[Math.floor(Math.random() * colors.length)],
    speedY: Math.random() * 4 + 2.5,
    speedX: Math.random() * 3 - 1.5,
    angle: Math.random() * 360
  }));

  let frames = 0;
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach((p) => {
      p.y += p.speedY;
      p.x += p.speedX;
      p.angle += 4;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.angle * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
      ctx.restore();
    });
    frames++;
    if (frames < 220) requestAnimationFrame(animate);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  animate();
}

// --- 4. GRADE, SHOW WRONG ANSWERS & TRIGGER EFFECTS ---
function gradeQuiz(timedOut = false) {
  if (quizFinished) return;
  quizFinished = true;
  clearInterval(countdown);
  submit.disabled = true;
  submit.style.opacity = "0.65";

  const report = checkQuizQuestions();
  const passed = score >= 6;

  results.innerHTML = timedOut
    ? `TIME'S UP! You scored ${score} out of 7!`
    : `You scored ${score} out of 7!`;

  if (passed) {
    container.classList.add("winner-glow");
    verdictBanner.className = "verdict-banner win";
    verdictBanner.textContent = "YOU ARE SMARTER THAN A 5TH GRADER!";
    launchConfetti();
  } else {
    container.classList.add("loser-shake");
    verdictBanner.className = "verdict-banner lose";
    verdictBanner.textContent = 'CLASS DISMISSED! SAY IT: "I AM NOT SMARTER THAN A 5TH GRADER!"';
  }

  reviewBox.style.display = "flex";
  reviewBox.innerHTML = report
    .map((item) => {
      if (item.correct) {
        return `<div class="review-card correct-card">✅ ${item.q}: Correct!</div>`;
      }
      return `
        <div class="review-card">
          ❌ ${item.q} — Your Answer: <span class="wrong-ans">${item.userAns}</span>
          <span class="correct-ans">✔ Correct Answer: ${item.rightAns}</span>
        </div>
      `;
    })
    .join("");

  verdictBanner.scrollIntoView({ behavior: "smooth" });
}

submit.addEventListener("click", () => gradeQuiz(false));