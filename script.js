const cells = document.querySelectorAll(".cell");

const statusText = document.getElementById("status");

const scoreX = document.getElementById("scoreX");
const scoreO = document.getElementById("scoreO");

const playBtn = document.getElementById("playBtn");
const nextRoundBtn = document.getElementById("nextRoundBtn");
const resetBtn = document.getElementById("resetBtn");
const stopBtn = document.getElementById("stopBtn");

let currentPlayer = "X";
let gameActive = false;

let xScore = 0;
let oScore = 0;

const winPatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],

    [0,3,6],
    [1,4,7],
    [2,5,8],

    [0,4,8],
    [2,4,6]
];

function startGame(){
    clearBoard();
    gameActive = true;
    currentPlayer = "X";
    statusText.textContent = `Player ${currentPlayer}'s Turn`;
}

function handleCellClick(){

    if(!gameActive) return;

    if(this.textContent !== "") return;

    this.textContent = currentPlayer;
    this.classList.add(currentPlayer.toLowerCase());

    checkWinner();
}

function checkWinner(){

    let roundWon = false;

    winPatterns.forEach(pattern => {

        const a = cells[pattern[0]].textContent;
        const b = cells[pattern[1]].textContent;
        const c = cells[pattern[2]].textContent;

        if(a === "" || b === "" || c === "")
            return;

        if(a === b && b === c){
            roundWon = true;
        }
    });

    if(roundWon){

        statusText.textContent =
        `🎉 Player ${currentPlayer} Wins!`;

        if(currentPlayer === "X"){
            xScore++;
            scoreX.textContent = xScore;
        }
        else{
            oScore++;
            scoreO.textContent = oScore;
        }

        gameActive = false;
        return;
    }

    let draw =
    [...cells].every(cell => cell.textContent !== "");

    if(draw){
        statusText.textContent = " Match Draw!";
        gameActive = false;
        return;
    }

    currentPlayer =
    currentPlayer === "X" ? "O" : "X";

    statusText.textContent =
    `Player ${currentPlayer}'s Turn`;
}

function clearBoard(){

    cells.forEach(cell => {

        cell.textContent = "";

        cell.classList.remove("x");
        cell.classList.remove("o");
    });
}

function nextRound(){

    clearBoard();

    gameActive = true;

    currentPlayer = "X";

    statusText.textContent =
    `Player ${currentPlayer}'s Turn`;
}

function resetScores(){

    xScore = 0;
    oScore = 0;

    scoreX.textContent = "0";
    scoreO.textContent = "0";

    nextRound();
}

cells.forEach(cell =>
    cell.addEventListener("click", handleCellClick)
);

playBtn.addEventListener("click", startGame);
nextRoundBtn.addEventListener("click", nextRound);
resetBtn.addEventListener("click", resetScores);