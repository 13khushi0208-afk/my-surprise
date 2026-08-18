/* =========================
   QUESTIONS
========================= */

const questions = [

    {
        type: "typing",

        text:
            "What was the first thing you noticed about me? ❤️"
    },

    {
        type: "typing",

        text:
            "What's your favourite memory with me? 🥺"
    },

    {
        type: "choice",

        text:
            "Do you think I'm a special person in your life? 💕"
    },

    {
        type: "typing",

        text:
            "What's one thing about me that always makes you smile? 💗"
    },

    {
        type: "choice",

        text:
            "Will you keep making beautiful memories with me? ❤️"
    }

];


let currentQuestion = 0;


/* =========================
   START
========================= */

function startSurprise() {

    document
        .getElementById("welcome")
        .classList.remove("active");

    document
        .getElementById("questionScreen")
        .classList.add("active");

    showQuestion();

}


/* =========================
   SHOW QUESTION
========================= */

function showQuestion() {

    const question =
        questions[currentQuestion];


    const questionText =
        document.getElementById(
            "questionText"
        );


    const questionNumber =
        document.getElementById(
            "questionNumber"
        );


    questionNumber.innerText =
        "Question " +
        (currentQuestion + 1)
        + " of "
        + questions.length;


    questionText.innerText =
        question.text;


    const typingArea =
        document.getElementById(
            "typingArea"
        );


    const choiceArea =
        document.getElementById(
            "choiceArea"
        );


    if (question.type === "typing") {

        typingArea.style.display =
            "block";

        choiceArea.style.display =
            "none";

        document.getElementById(
            "answer"
        ).value = "";

    }

    else {

        typingArea.style.display =
            "none";

        choiceArea.style.display =
            "flex";

        resetNoButton();

    }

}


/* =========================
   NEXT TYPING QUESTION
========================= */

function nextQuestion() {

    const answer =
        document
            .getElementById("answer")
            .value
            .trim();


    if (answer === "") {

        alert(
            "Pehle answer toh do ❤️"
        );

        return;

    }


    currentQuestion++;


    if (
        currentQuestion
        <
        questions.length
    ) {

        animateQuestionChange();

    }

    else {

        showFinal();

    }

}


/* =========================
   YES ANSWER
========================= */

function yesAnswer() {

    currentQuestion++;


    if (
        currentQuestion
        <
        questions.length
    ) {

        animateQuestionChange();

    }

    else {

        showFinal();

    }

}


/* =========================
   QUESTION TRANSITION
========================= */

function animateQuestionChange() {

    const screen =
        document.getElementById(
            "questionScreen"
        );


    screen.style.animation =
        "none";


    void screen.offsetWidth;


    screen.style.animation =
        "screenIn 0.7s ease";


    showQuestion();

}


/* =========================
   MOVING NO BUTTON
========================= */

function moveNoButton() {

    const button =
        document.getElementById(
            "noBtn"
        );


    const area =
        document.getElementById(
            "choiceArea"
        );


    const areaRect =
        area.getBoundingClientRect();


    const maxX =
        Math.max(
            0,
            areaRect.width
            - button.offsetWidth
        );


    const maxY =
        70;


    const randomX =
        Math.random() * maxX
        - maxX / 2;


    const randomY =
        Math.random() * maxY
        - maxY / 2;


    button.style.transform =
        `translate(${randomX}px, ${randomY}px)`;

}


/* =========================
   RESET NO BUTTON
========================= */

function resetNoButton() {

    const button =
        document.getElementById(
            "noBtn"
        );


    button.style.transform =
        "translate(0, 0)";

}


/* =========================
   FINAL SCREEN
========================= */

function showFinal() {

    document
        .getElementById(
            "questionScreen"
        )
        .classList.remove("active");


    document
        .getElementById(
            "finalScreen"
        )
        .classList.add("active");


    createConfetti();

    createExtraHearts();

}


/* =========================
   CONFETTI
========================= */

function createConfetti() {

    const container =
        document.getElementById(
            "confetti"
        );


    const symbols = [
        "💖",
        "💕",
        "✨",
        "💗",
        "🎉",
        "💞"
    ];


    for (
        let i = 0;
        i < 70;
        i++
    ) {

        const piece =
            document.createElement(
                "div"
            );


        piece.className =
            "confetti-piece";


        piece.innerText =
            symbols[
                Math.floor(
                    Math.random()
                    * symbols.length
                )
            ];


        piece.style.left =
            Math.random()
            * 100
            + "vw";


        piece.style.animationDelay =
            Math.random()
            * 2
            + "s";


        piece.style.fontSize =
            (
                Math.random()
                * 15
                + 12
            )
            + "px";


        container.appendChild(
            piece
        );


        setTimeout(() => {

            piece.remove();

        }, 5000);

    }

}


/* =========================
   EXTRA HEARTS
========================= */

function createExtraHearts() {

    const hearts = [
        "❤️",
        "💕",
        "💗",
        "💖",
        "💞"
    ];


    for (
        let i = 0;
        i < 25;
        i++
    ) {

        const heart =
            document.createElement(
                "div"
            );


        heart.innerText =
            hearts[
                Math.floor(
                    Math.random()
                    * hearts.length
                )
            ];


        heart.style.position =
            "fixed";


        heart.style.left =
            Math.random()
            * 100
            + "vw";


        heart.style.bottom =
            "-30px";


        heart.style.fontSize =
            (
                Math.random()
                * 20
                + 15
            )
            + "px";


        heart.style.zIndex =
            "90";


        heart.style.animation =
            "floatUp 5s linear";


        document.body.appendChild(
            heart
        );


        setTimeout(() => {

            heart.remove();

        }, 5000);

    }

}