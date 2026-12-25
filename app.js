const questions = [
  {
    question: "What data type does dataset always return in JavaScript?",
    options: ["Number", "Boolean", "String", "Array"],
    answer: 2,
  },
  {
    question: "What does event.preventDefault() stop on a form submit?",
    options: [
      "The input from clearing",
      "The page from reloading",
      "The button from working",
      "The CSS from loading",
    ],
    answer: 1,
  },
  {
    question:
      "Which property sets plain text inside an element without running HTML tags?",
    options: ["innerHTML", "outerHTML", "textContent", "appendChild"],
    answer: 2,
  },
  {
    question: "What is a closure in JavaScript?",
    options: [
      "A loop that never stops",
      "A function that remembers variables from its outer scope",
      "A way to close the browser tab",
      "A syntax error",
    ],
    answer: 1,
  },
  {
    question: "What does the array reduce() method do?",
    options: [
      "Removes the last item from an array",
      "Combines all items into a single value",
      "Sorts items alphabetically",
      "Reverses the array order",
    ],
    answer: 1,
  },
];

let currentQuestion = 0;
let score = 0;
let answered = false;

const questionNo = document.getElementById("ques-no");
const text = document.getElementById("text");
const optionsBox = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const feedback = document.getElementById("feedback");
const restartBtn = document.getElementById("restart-btn");
const progressFill = document.getElementById("progress-fill");

function render() {
  const q = questions[currentQuestion];
  questionNo.textContent = "Question " + (currentQuestion + 1) + " / " + questions.length;
  text.textContent = q.question;
  optionsBox.textContent = "";
  feedback.textContent = "";
  nextBtn.style.display = "none";

  const percent = ((currentQuestion + 1) / questions.length) * 100;
  progressFill.style.width = percent + "%";

  q.options.forEach(function (opt, i) {
    const btn = document.createElement("button");
    btn.textContent = opt;
    btn.dataset.index = i;
    optionsBox.appendChild(btn);

    btn.addEventListener("click", function () {
      if (answered) return;
      answered = true;

      const selected = Number(btn.dataset.index);

      const allBtns = optionsBox.querySelectorAll("button");

      if (selected === q.answer) {
        score++;
        btn.classList.add("correct");
        feedback.textContent = "Correct";
      } else {
        btn.classList.add("wrong");
        feedback.textContent = "Wrong";
        allBtns[q.answer].classList.add("correct");
      }

      allBtns.forEach(function (b) {
        b.disabled = true;
      });

      nextBtn.style.display = "inline-block";
    });
  });
}

render();

nextBtn.addEventListener("click", function () {
  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    answered = false;
    render();
  } else {
    questionNo.textContent = "Quiz Finished!";
    text.textContent = "Your Score: " + score + " / " + questions.length;
    optionsBox.textContent = "";
    feedback.textContent = "";
    nextBtn.style.display = "none";
    restartBtn.style.display = "inline-block";
  }
});

restartBtn.addEventListener("click", function () {
  currentQuestion = 0;
  score = 0;
  answered = false;
  restartBtn.style.display = "none";
  render();
});
