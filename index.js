 const questions = [
  {
    question: "Which HTML tag is used to link a JavaScript file?",
    answers: [
      { text: "script", correct: true },
      { text: "link", correct: false },
      { text: "js", correct: false },
      { text: "code", correct: false }
    ]
  },
  {
    question: "What does CSS stand for?",
    answers: [
      { text: "Cascading Style Sheets", correct: true },
      { text: "Computer Style System", correct: false },
      { text: "Creative Style Setup", correct: false },
      { text: "Code Styling Structure", correct: false }
    ]
  },
  {
    question: "Which property in CSS is used to change text color?",
    answers: [
      { text: "font-color", correct: false },
      { text: "color", correct: true },
      { text: "text-style", correct: false },
      { text: "background-color", correct: false }
    ]
  },
  {
    question: "Which of the following is NOT a JavaScript framework?",
    answers: [
      { text: "React", correct: false },
      { text: "Vue", correct: false },
      { text: "Angular", correct: false },
      { text: "Django", correct: true }
    ]
  },
  {
    question: "Which HTML tag is used to create a hyperlink?",
    answers: [
      { text: "<a>", correct: true },
      { text: "<link>", correct: false },
      { text: "<href>", correct: false },
      { text: "<hyper>", correct: false }
    ]
  },
  {
    question: "In JavaScript, which keyword is used to declare a variable?",
    answers: [
      { text: "var", correct: false },
      { text: "let", correct: false },
      { text: "const", correct: false },
      { text: "All of the above", correct: true }
    ]
  },
  {
    question: "Which CSS property controls the size of text?",
    answers: [
      { text: "font-size", correct: true },
      { text: "text-size", correct: false },
      { text: "font-weight", correct: false },
      { text: "text-style", correct: false }
    ]
  },
  {
    question: "What does DOM stand for?",
    answers: [
      { text: "Document Object Model", correct: true },
      { text: "Data Object Method", correct: false },
      { text: "Document Oriented Module", correct: false },
      { text: "Digital Object Manager", correct: false }
    ]
  },
  {
    question: "Which CSS property is used to create space inside an element?",
    answers: [
      { text: "margin", correct: false },
      { text: "padding", correct: true },
      { text: "border", correct: false },
      { text: "spacing", correct: false }
    ]
  },
  {
    question: "Which HTML5 element is used to draw graphics?",
    answers: [
      { text: "canvas", correct: true },
      { text: "graphic", correct: false },
      { text: "svg", correct: false },
      { text: "draw", correct: false }
    ]
  }
];

const questionElement = document.getElementById("question");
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
  resetState();
  let currentQuestion = questions[currentQuestionIndex];
  questionElement.innerHTML = currentQuestion.question;

  currentQuestion.answers.forEach(answer => {
    const button = document.createElement("button");
    button.innerHTML = answer.text;
    button.classList.add("btn");
    if (answer.correct) {
      button.dataset.correct = answer.correct;
    }
    button.addEventListener("click", selectAnswer);
    answerButtons.appendChild(button);
  });
}

function resetState() {
  nextButton.style.display = "none";
  while (answerButtons.firstChild) {
    answerButtons.removeChild(answerButtons.firstChild);
  }
}

function selectAnswer(e) {
  const selectedBtn = e.target;
  const isCorrect = selectedBtn.dataset.correct === "true";
  if (isCorrect) {
    selectedBtn.style.background = "#2ecc71";
    score++;
  } else {
    selectedBtn.style.background = "#e74c3c";
  }

  Array.from(answerButtons.children).forEach(button => {
    if (button.dataset.correct === "true") {
      button.style.background = "#2ecc71";
    }
    button.disabled = true;
  });
  nextButton.style.display = "block";
}

function showScore() {
  resetState();
  questionElement.innerHTML = `🎉 You scored ${score} out of ${questions.length}!`;
  nextButton.innerHTML = "Play Again";
  nextButton.style.display = "block";
}

function handleNextButton() {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showScore();
  }
}

nextButton.addEventListener("click", () => {
  if (currentQuestionIndex < questions.length) {
    handleNextButton();
  } else {
    startQuiz();
  }
});

startQuiz();
