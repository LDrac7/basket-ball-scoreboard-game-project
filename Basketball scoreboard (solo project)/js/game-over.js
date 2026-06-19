let gameOutcome = document.getElementById("game-outcome");
let teamA_score = document.getElementById("A-score");
let teamB_score = document.getElementById("B-score");
let game_time = document.getElementById("game-length");
let remaining_time = document.getElementById("time-left");

if (Number(sessionStorage.getItem("teamA")) > Number(sessionStorage.getItem("teamB"))) {
    let diff = Number(sessionStorage.getItem("teamA")) - Number(sessionStorage.getItem("teamB"));
    gameOutcome.textContent = "Team A wins by " + diff + " points!!!"
} else if (Number(sessionStorage.getItem("teamA")) < Number(sessionStorage.getItem("teamB"))) {
    let diff = Number(sessionStorage.getItem("teamB")) - Number(sessionStorage.getItem("teamA"));
    gameOutcome.textContent = "Team B wins by " + diff + " points!!!"
} else {
    gameOutcome.textContent = "It's a DRAW!!!"
};

game_time.textContent += sessionStorage.getItem("time") + " sec";
remaining_time.textContent += sessionStorage.getItem("timeRemain") + " sec";
teamA_score.textContent += sessionStorage.getItem("teamA");
teamB_score.textContent += sessionStorage.getItem("teamB");

document.addEventListener("keydown", function(event) {
    if (event.key == " ") {
        window.location.href = "../index.html";
    };
});