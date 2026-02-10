const questions = [
  {
    question: "Which is the largest animal in the world?",
    answers: [
      { text: "Shark", correct: false },
      { text: "Blue Whale", correct: true },
      { text: "Elephant", correct: false },
      { text: "Tiger", correct: false }
    ]
  },
  {
    question: "Which continent is the largest?",
    answers: [
      { text: "Europe", correct: false },
      { text: "South America", correct: false },
      { text: "Asia", correct: true },
      { text: "Australia", correct: false }
    ]
  },
  {
    question: "Which is the smallest bird in the world?",
    answers: [
      { text: "Peacock", correct: false },
      { text: "Penguin", correct: false },
      { text: "Parrot", correct: false },
      { text: "Humming Bird", correct: true }
    ]
  },

  {
    question: "Which is the longest river in the world?",
    answers: [
      { text: "Nile", correct: true },
      { text: "Amazon", correct: false },
      { text: "Congo", correct: false },
      { text: "Tsangpo", correct: false }
    ]
  }
];

const questionEl = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  nextButton.innerHTML = "Next";
  showQuestion();
}

function showQuestion() {
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionEl.innerHTML = questionNo + ". " + currentQuestion.question;
  
    currentQuestion.answers.forEach(answer => {
      const button = document.createElement("button");
      button.innerHTML = answer.text;
      button.classList.add("btn");
      answerButton.appendChild(button);
    });
  }
  
startQuiz();
  
