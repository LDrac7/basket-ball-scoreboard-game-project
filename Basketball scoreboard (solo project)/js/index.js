let count = Number(sessionStorage.getItem("time"));
let timer = document.getElementById("time-box");
let scoreA = document.getElementById("A-box");
let scoreB = document.getElementById("B-box");
let gameOver = false;
let timerLeft = count;
timer.textContent = count;
scoreA.textContet = 0;
scoreB.textContent = 0;

function countdown() {
    let num = count;

    let interval = setInterval(() => {

        if (gameOver == false) {
            num--;
            timer.textContent = num;
        } else {
            gameOverRecord();
        };

        timeLeft = num;

        if (num <= 0) {
            clearInterval(interval);
            gameOver = true;
            gameOverRecord();
        };

    }, 1000);
};

window.onload = function() {
    countdown();
};

function updateScoreboardA(incr) {
    if (scoreA.textContent < Number(100) && gameOver == false) {
        scoreA.textContent = Number(scoreA.textContent) + Number(incr);
    } else if (scoreA.textContent >= Number(100) && gameOver == false) {
        scoreA.textContent = 100;
        gameOver = true;
        gameOverRecord();
    };
};

function updateScoreboardB(incr) {
    if (scoreB.textContent < Number(100) && gameOver == false) {
        scoreB.textContent = Number(scoreB.textContent) + Number(incr);
    } else if (scoreB.textContent >= Number(100) && gameOver == false) {
        scoreB.textContent = 100;
        gameOver = true;
        gameOverRecord();
    };
};

function gameOverRecord () {
    sessionStorage.setItem("teamA", scoreA.textContent);
    sessionStorage.setItem("teamB", scoreB.textContent);
    sessionStorage.setItem("timeRemain", timeLeft);

    setTimeout(() => {
        window.location.href = "game-over.html";
    }, 1500);
};
