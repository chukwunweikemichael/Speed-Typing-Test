
const questionEl = document.getElementById("question");
const typingEl = document.getElementById("typing");
const timeEl = document.getElementById("time");
const accuracyEl = document.getElementById("accuracy");
const showBtn = document.querySelector("button");


const questions = [
  "The quick brown fox jumps over the lazy dog.",
  "Practice typing every day to improve your speed.",
  "JavaScript makes websites interactive.",
  "Typing fast is a useful computer skill."
];

let countdownEl = document.getElementById("countdown");
if (!countdownEl) {
  countdownEl = document.createElement("p");
  countdownEl.id = "countdown";
  document.body.insertBefore(countdownEl, showBtn);
}

let startTime = null;
let timer = null;
let countdownTimer = null;
let currentQuestion = "";
let currentIndex = 0;       
let totalAccuracy = 0;      
let totalTime = 0;          

function showQuestion() {

  if (currentIndex >= questions.length) {
    questionEl.innerText = "✅ Test Complete!";
    typingEl.style.display = "none";
    showBtn.style.display = "none";
    countdownEl.style.display = "none";
    let avgAccuracy = Math.round(totalAccuracy / questions.length);
    let avgTime = Math.round(totalTime / questions.length);
    questionEl.innerText += `\nAverage Accuracy: ${avgAccuracy}%\nAverage Time: ${avgTime} sec`;
    return;
  }

  currentQuestion = questions[currentIndex];
  questionEl.innerText = currentQuestion;

  typingEl.value = "";
  timeEl.innerText = 0;
  accuracyEl.innerText = 0;
  countdownEl.innerText = "";
  countdownEl.style.color = "green";

  clearInterval(timer);
  clearInterval(countdownTimer);
  startTime = null;

  startCountdown();
}

typingEl.addEventListener("input", () => {
  if (!startTime) {
    startTime = Date.now();
    timer = setInterval(() => {
      const seconds = Math.floor((Date.now() - startTime) / 1000);
      timeEl.innerText = seconds;
    }, 1000);
  }


  let correct = 0;
  const typedText = typingEl.value;
  for (let i = 0; i < typedText.length; i++) {
    if (typedText[i] === currentQuestion[i]) correct++;
  }
  const accuracy = Math.floor((correct / currentQuestion.length) * 100);
  accuracyEl.innerText = accuracy;

  if (typedText === currentQuestion) {
    nextQuestion();
  }
});

function startCountdown() {
  let count = 15;
  countdownEl.innerText = count;
  countdownEl.style.color = "green";

  countdownTimer = setInterval(() => {
    count--;
    countdownEl.innerText = count;

    if (count > 7) countdownEl.style.color = "green";
    else if (count > 5) countdownEl.style.color = "orange";
    else countdownEl.style.color = "red";

    if (count <= 0) {
      nextQuestion();
    }
  }, 1000);
}

function nextQuestion() {
  clearInterval(timer);
  clearInterval(countdownTimer);

  totalAccuracy += parseInt(accuracyEl.innerText);
  totalTime += parseInt(timeEl.innerText);

  currentIndex++;
  showQuestion();
}

showBtn.addEventListener("click", showQuestion);
