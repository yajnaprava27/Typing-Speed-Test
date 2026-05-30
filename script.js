const quotes = [

    "Success is not final, failure is not fatal, it is the courage to continue that counts.",

    "The future depends on what you do today.",

    "Learning never exhausts the mind.",

    "Dream big and dare to fail.",

    "Believe you can and you are halfway there.",

    "Stay hungry stay foolish.",

    "Practice makes a person perfect.",

    "Every accomplishment starts with the decision to try."

];

const quoteElement =
    document.getElementById("quote");

const inputElement =
    document.getElementById("input");

const timeElement =
    document.getElementById("time");

const wpmElement =
    document.getElementById("wpm");

const accuracyElement =
    document.getElementById("accuracy");

const restartBtn =
    document.getElementById("restartBtn");

let timer = 60;
let interval;
let started = false;

function loadQuote() {

    const randomQuote =
        quotes[Math.floor(
            Math.random() * quotes.length)];

    quoteElement.innerText =
        randomQuote;
}

loadQuote();

inputElement.addEventListener(
    "input",
    startTest
);

function startTest() {

    if (!started) {

        started = true;

        interval = setInterval(
            updateTimer,
            1000
        );
    }

    calculateResults();
}

function updateTimer() {

    timer--;

    timeElement.innerText =
        timer;

    if (timer === 0) {

        clearInterval(interval);

        inputElement.disabled =
            true;

        alert(
            "Time's Up!"
        );
    }
}

function calculateResults() {

    const typedText =
        inputElement.value;

    const quoteText =
        quoteElement.innerText;

    const typedWords =
        typedText.trim().split(" ").length;

    const minutes =
        (60 - timer) / 60;

    const wpm =
        Math.round(
            typedWords /
            (minutes || 1 / 60)
        );

    wpmElement.innerText =
        wpm;

    let correctChars = 0;

    for (
        let i = 0;
        i < typedText.length;
        i++
    ) {

        if (
            typedText[i] ===
            quoteText[i]
        ) {

            correctChars++;
        }
    }

    const accuracy =
        Math.round(
            (correctChars /
                typedText.length) * 100
        ) || 0;

    accuracyElement.innerText =
        accuracy + "%";
}

restartBtn.addEventListener(
    "click",
    () => {

        clearInterval(interval);

        timer = 60;

        started = false;

        timeElement.innerText =
            timer;

        inputElement.value = "";

        inputElement.disabled =
            false;

        wpmElement.innerText = "0";

        accuracyElement.innerText =
            "0%";

        loadQuote();

    });