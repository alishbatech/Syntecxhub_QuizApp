const questions = [
    {
        question: "1. What is the capital of Japan?",
        options: {
            A: "Beijing",
            B: "Seoul",
            C: "Tokyo",
            D: "Bangkok"
        },
        correct: "C"
    },

    {
        question: "2. Which planet is known as the Red Planet?",
        options: {
            A: "Venus",
            B: "Mars",
            C: "Jupiter",
            D: "Saturn"
        },
        correct: "B"
    },

    {
        question: "3. Which is the largest mammal in the world?",
        options: {
            A: "Blue Whale",
            B: "Elephant",
            C: "Giraffe",
            D: "Hippopotamus"
        },
        correct: "A"
    },

    {
        question: "4. Which programming language is mainly used for web development?",
        options: {
            A: "Java",
            B: "Python",
            C: "C++",
            D: "JavaScript"
        },
        correct: "D"
    },

    {
        question: "5. Which is the tallest mountain in the world?",
        options: {
            A: "K2",
            B: "Nanga Parbat",
            C: "Mount Everest",
            D: "Kangchenjunga"
        },
        correct: "C"
    },

    {
        question: "6. How many continents are there on Earth?",
        options: {
            A: "7",
            B: "5",
            C: "8",
            D: "6"
        },
        correct: "A"
    },

    {
        question: "7. Which gas do plants absorb from the atmosphere?",
        options: {
            A: "Hydrogen",
            B: "Nitrogen",
            C: "Oxygen",
            D: "Carbon Dioxide"
        },
        correct: "D"
    },

    {
        question: "8. Which country won the FIFA World Cup 2022?",
        options: {
            A: "Argentina",
            B: "Brazil",
            C: "France",
            D: "Germany"
        },
        correct: "A"
    },

    {
        question: "9. Which company developed React?",
        options: {
            A: "Google",
            B: "Microsoft",
            C: "Apple",
            D: "Meta (Facebook)"
        },
        correct: "D"
    },

    {
        question: "10. Which is the largest ocean on Earth?",
        options: {
            A: "Atlantic Ocean",
            B: "Indian Ocean",
            C: "Arctic Ocean",
            D: "Pacific Ocean"
        },
        correct: "D"
    }
];

let currentIndex = 0;
let userScore = 0;
let selectedAnswer = null;
let selectedOption = null;

let progressTest = document.querySelector('.progress-text')
progressTest.innerText = (currentIndex + 1) + "/" + questions.length;

const quizSection = document.querySelector(".quiz-section")
const resultSection = document.querySelector('.result-section')
const scoreDisplay = document.querySelector('.score-display')

const question = document.getElementById('question')
const options = document.querySelectorAll('.option')
let currentQuestion = questions[currentIndex]
function displayQuestion() {
    options.forEach((option) => {
        option.style.border = "";
    });

    selectedAnswer = null;
    selectedOption = null;
    currentQuestion = questions[currentIndex]
    question.innerText = currentQuestion.question
    options[0].innerText = currentQuestion.options.A
    options[1].innerText = currentQuestion.options.B
    options[2].innerText = currentQuestion.options.C
    options[3].innerText = currentQuestion.options.D
}
displayQuestion()

options.forEach((option) => {

    option.addEventListener('click', (e) => {
        options.forEach((opt) => {

            opt.style.border = ""
        })
        e.target.style.border = "2px solid blue"
        selectedAnswer = e.target.dataset.option
        selectedOption = e.target

    })
});

function displayResult() {
    let finalScore = document.getElementById('finalscore')
    let Percentage = document.getElementById('percentage')
    let finalMessage = document.getElementById('message')

    let percentage = (userScore / questions.length) * 100;
    if (percentage >= 80) {
        finalMessage.innerText = "Excellent!"
    }
    else if (percentage >= 60) {
        finalMessage.innerText = "Good Attempt!"
    }
    else {
        finalMessage.innerText = "Keep Trying!"

    }
    finalScore.innerText = userScore + "/" + questions.length
    Percentage.innerText = Math.round(percentage) + "%"
    quizSection.style.display = "none"
    resultSection.style.display = "flex"
    scoreDisplay.style.display = "flex"


}

const nextBtn = document.querySelector('.nextbtn')

nextBtn.addEventListener('click', () => {
    currentQuestion = questions[currentIndex]
    if (selectedAnswer == null) {
        alert("Please select an option!")
        return;
    }
    else if (selectedAnswer == currentQuestion.correct) {
        selectedOption.style.border = "2px solid green"
        userScore++;
    }
    else {
        selectedOption.style.border = "2px solid red";
    }
    setTimeout(() => {
        currentIndex++
        if (currentIndex === questions.length) {
            displayResult()
        } else {
            progressTest.innerText = (currentIndex + 1) + "/" + questions.length;
            displayQuestion()
        }
    }, 1000);

})

const restartBtn = document.querySelector('.restartbtn')

function restartQuiz(){
     currentIndex = 0;
    userScore = 0;
    selectedAnswer = null;
    selectedOption = null;

    progressTest.innerText = (currentIndex + 1) + "/" + questions.length;
    quizSection.style.display="flex"
    resultSection.style.display="none"
    displayQuestion();
}
restartBtn.addEventListener('click', () => {
   restartQuiz()
}
)







