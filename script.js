let boxes = document.querySelectorAll(".box");
let boxTexts = document.querySelectorAll(".boxtext");
let turnText = document.getElementById("turnText");
let subText = document.getElementById("subText");
let resultText = document.getElementById("resultText");
let xScoreEl = document.getElementById("xScore");
let oScoreEl = document.getElementById("oScore");
let dScoreEl = document.getElementById("dScore");
let restartBtn = document.getElementById("restartBtn");
let resetScoresBtn = document.getElementById("resetScoresBtn");
let undoBtn = document.getElementById("undoBtn");
let turnDot = document.getElementById("turnDot");
let modeBtn = document.getElementById("modeBtn");

// Game variables
let turn = "X";
let moveHistory = [];
let gameOver = false;
let scores = { X: 0, O: 0, D: 0 };
let vsAI = false;

// Winning patterns
const winPatterns = [
  [0,1,2], [3,4,5], [6,7,8],
  [0,3,6], [1,4,7], [2,5,8],
  [0,4,8], [2,4,6]
];

// Check for win
function checkWin() {
  for (let pattern of winPatterns) {
    let [a, b, c] = pattern;
    if (
      boxTexts[a].innerText &&
      boxTexts[a].innerText === boxTexts[b].innerText &&
      boxTexts[b].innerText === boxTexts[c].innerText
    ) {
      highlightWin(pattern);
      resultText.innerText = `${turn} Wins! 🎉`;
      scores[turn]++;
      updateScores();
      gameOver = true;
      return true;
    }
  }

  // Check for draw
  if ([...boxTexts].every(b => b.innerText !== "")) {
    resultText.innerText = "It's a Draw! 🌸";
    scores.D++;
    updateScores();
    gameOver = true;
    return true;
  }
  return false;
}

// Highlight winning boxes
function highlightWin(pattern) {
  pattern.forEach(i => {
    boxes[i].style.backgroundColor = "#f8cee0";
  });
}

// Update scoreboard
function updateScores() {
  xScoreEl.innerText = scores.X;
  oScoreEl.innerText = scores.O;
  dScoreEl.innerText = scores.D;
}

// Change turn
function changeTurn() {
  turn = turn === "X" ? "O" : "X";
  turnText.innerText = `${turn}'s Turn`;
  subText.innerText = `Player ${turn === "X" ? 1 : 2}: ${turn}`;
  turnDot.style.background = turn === "X" ? "#ee80b7" : "#a058a0";
}

// Handle box click
boxes.forEach((box, index) => {
  box.addEventListener("click", () => {
    if (gameOver || boxTexts[index].innerText !== "") return;

    boxTexts[index].innerText = turn;
    moveHistory.push(index);

    if (!checkWin()) {
      changeTurn();
      if (vsAI && turn === "O" && !gameOver) aiMove();
    }
  });
});

// Simple AI (random)
function aiMove() {
  let empty = [];
  boxTexts.forEach((b, i) => {
    if (b.innerText === "") empty.push(i);
  });

  let random = empty[Math.floor(Math.random() * empty.length)];
  boxTexts[random].innerText = "O";
  moveHistory.push(random);
  if (!checkWin()) changeTurn();
}

// Restart
restartBtn.addEventListener("click", startNewGame);

function startNewGame() {
  boxTexts.forEach(b => b.innerText = "");
  boxes.forEach(b => b.style.backgroundColor = "white");
  moveHistory = [];
  gameOver = false;
  turn = "X";
  turnText.innerText = "X's Turn";
  subText.innerText = "Player 1: X";
  resultText.innerText = "Good luck! 🌸";
  turnDot.style.background = "#ee80b7";
}

// Reset scores
resetScoresBtn.addEventListener("click", () => {
  scores = { X: 0, O: 0, D: 0 };
  updateScores();
});

// Undo
undoBtn.addEventListener("click", () => {
  if (moveHistory.length === 0 || gameOver) return;
  let last = moveHistory.pop();
  boxTexts[last].innerText = "";
  resultText.innerText = "Move undone 💫";
  gameOver = false;
  boxes.forEach(b => b.style.backgroundColor = "white");
  changeTurn();
});

// Mode toggle
modeBtn.addEventListener("click", () => {
  vsAI = !vsAI;
  modeBtn.innerText = vsAI ? "Mode: Human vs AI 🤖" : "Mode: Human vs Human";
  startNewGame();
});
