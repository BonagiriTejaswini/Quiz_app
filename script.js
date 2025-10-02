const quizData = [
  {
    question: "Which language is used for web apps?",
    answers: ["Python", "JavaScript", "C++", "Java"],
    correct: 1
  },
  {
    question: "What does CSS stand for?",
    answers: ["Colorful Style Sheets", "Cascading Style Sheets", "Computer Style Sheets", "Creative Style System"],
    correct: 1
  },
  {
    question: "Which is not a JavaScript framework?",
    answers: ["React", "Angular", "Vue", "Django"],
    correct: 3
  },
  {
    question: "HTML is used for?",
    answers: ["Structuring content", "Styling content", "Programming logic", "Database management"],
    correct: 0
  }
];

const questionEl = document.getElementById("question");
const answerBtns = document.querySelectorAll(".answer-btn");
const nextBtn = document.getElementById("next-btn");
const resultEl = document.getElementById("result");

let currentQuestion = 0;
let score = 0;

function loadQuestion() {
  const q = quizData[currentQuestion];
  questionEl.textContent = q.question;
  answerBtns.forEach((btn, index) => {
    btn.textContent = q.answers[index];
    btn.onclick = () => selectAnswer(index);
  });
}

function selectAnswer(selectedIndex) {
  const correctIndex = quizData[currentQuestion].correct;
  if (selectedIndex === correctIndex) {
    score++;
    alert("Correct!");
  } else {
    alert("Wrong! Correct answer: " + quizData[currentQuestion].answers[correctIndex]);
  }
  nextBtn.style.display = "block";
}

nextBtn.onclick = () => {
  currentQuestion++;
  if (currentQuestion < quizData.length) {
    loadQuestion();
    nextBtn.style.display = "none";
  } else {
    showResult();
  }
};

function showResult() {
  document.getElementById("quiz").classList.add("hidden");
  nextBtn.classList.add("hidden");
  resultEl.textContent = `You scored ${score} out of ${quizData.length}!`;
  resultEl.classList.remove("hidden");
}

loadQuestion();
nextBtn.style.display = "none";
