
/* ============================== */
/* MEMORY MATCH - GAME LOGIC */
/* Version 1.0.001 */
/* ============================== */


/* ============================== */
/* GAME CONFIGURATION */
/* ============================== */

const TOTAL_BOXES = 30;
const TOTAL_PAIRS = 15;


/* ============================== */
/* GAME DATA */
/* ============================== */

// Temporary symbols for testing.
// Later, we'll replace these with actual images.

const PAIR_IMAGES = [
    "assets/photo1.jpeg",
    "assets/photo2.jpeg",
    "assets/photo3.jpeg",
    "assets/photo4.jpeg",
    "assets/photo5.jpeg",
    "assets/photo6.jpeg",
    "assets/photo7.jpeg",
    "assets/photo8.jpeg",
    "assets/photo9.jpeg",
    "assets/photo10.jpeg",
    "assets/photo11.jpeg",
    "assets/photo12.jpeg",
    "assets/photo13.jpeg",
    "assets/photo14.jpeg",
    "assets/photo15.jpeg"
];


/* ============================== */
/* DOM ELEMENTS */
/* ============================== */

const gameIntro = document.getElementById("game-intro");
const gameBoard = document.getElementById("game-board");

const startButton = document.getElementById("start-button");
const restartButton = document.getElementById("restart-button");

const movesDisplay = document.getElementById("moves");
const timerDisplay = document.getElementById("timer");
const pairsDisplay = document.getElementById("pairs");
const victoryCard = document.getElementById("victory-card");
const victoryMoves = document.getElementById("victory-moves");
const victoryTime = document.getElementById("victory-time");
const victoryRestartButton = document.getElementById("victory-restart-button");


/* ============================== */
/* GAME VARIABLES */
/* ============================== */

let moves = 0;
let matchedPairs = 0;

let firstBox = null;
let secondBox = null;

let lockBoard = false;
let gameStarted = false;

let timerInterval = null;
let elapsedSeconds = 0;


/* ============================== */
/* SHUFFLE FUNCTION */
/* ============================== */

function shuffleBoxes(array) {

    const shuffled = [...array];

    for (let i = shuffled.length - 1; i > 0; i--) {

        const randomIndex = Math.floor(
            Math.random() * (i + 1)
        );

        [shuffled[i], shuffled[randomIndex]] =
        [shuffled[randomIndex], shuffled[i]];

    }

    return shuffled;
}


/* ============================== */
/* CREATE BOXES */
/* ============================== */

function createBoxes() {

    gameBoard.innerHTML = "";

    let boxContents = [];

    PAIR_IMAGES.forEach((image, index) => {
        boxContents.push({ id: index, image });
        boxContents.push({ id: index, image });
    });

    // Randomize all 30 boxes.

    boxContents = shuffleBoxes(boxContents);

    // Generate the HTML for each box.

    boxContents.forEach((content) => {

        const box = document.createElement("div");

        box.classList.add("memory-box");

        box.dataset.id = content.id;

        box.innerHTML = `
            <div class="box-inner">
                <div class="box-front"></div>
                <div class="box-back">
                    <img src="${content.image}" alt="Memory photo ${content.id + 1}">
                </div>
            </div>`;

                box.addEventListener("click", () => {
                    flipBox(box);
                });

        gameBoard.appendChild(box);

    });

}


/* ============================== */
/* FLIP BOX */
/* ============================== */

function flipBox(box) {

    // Prevent invalid clicks.

    if (
        !gameStarted ||
        lockBoard ||
        box === firstBox ||
        box.classList.contains("flipped") ||
        box.classList.contains("matched")
    ) {
        return;
    }

    box.classList.add("flipped");

    // First box selected.

    if (!firstBox) {

        firstBox = box;

        return;

    }

    // Second box selected.

    secondBox = box;

    moves++;

    movesDisplay.textContent = moves;

    checkMatch();

}


/* ============================== */
/* CHECK MATCH */
/* ============================== */

function checkMatch() {

    const isMatch =
        firstBox.dataset.id === secondBox.dataset.id;

    if (isMatch) {

        disableMatchedBoxes();

    } else {

        unflipBoxes();

    }

}


/* ============================== */
/* MATCH FOUND */
/* ============================== */

function disableMatchedBoxes() {

    firstBox.classList.add("matched");
    secondBox.classList.add("matched");

    matchedPairs++;

    pairsDisplay.textContent =
        `${matchedPairs} / ${TOTAL_PAIRS}`;

    resetSelection();

    // Check victory.

    if (matchedPairs === TOTAL_PAIRS) {

        endGame();

    }

}


/* ============================== */
/* NO MATCH */
/* ============================== */

function unflipBoxes() {

    lockBoard = true;

    setTimeout(() => {

        firstBox.classList.remove("flipped");
        secondBox.classList.remove("flipped");

        resetSelection();

    }, 1000);

}


/* ============================== */
/* RESET SELECTION */
/* ============================== */

function resetSelection() {

    firstBox = null;
    secondBox = null;

    lockBoard = false;

}


/* ============================== */
/* TIMER */
/* ============================== */

function startTimer() {

    clearInterval(timerInterval);

    elapsedSeconds = 0;

    updateTimer();

    timerInterval = setInterval(() => {

        elapsedSeconds++;

        updateTimer();

    }, 1000);

}


function updateTimer() {

    const minutes = Math.floor(elapsedSeconds / 60);

    const seconds = elapsedSeconds % 60;

    timerDisplay.textContent =
        `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

}


/* ============================== */
/* START GAME */
/* ============================== */

function startGame() {

    moves = 0;
    matchedPairs = 0;

    firstBox = null;
    secondBox = null;

    lockBoard = false;
    gameStarted = true;

    movesDisplay.textContent = "0";

    pairsDisplay.textContent =
        `0 / ${TOTAL_PAIRS}`;

    gameIntro.style.display = "none";

    gameBoard.style.display = "grid";

    document.querySelector(".game-controls").style.display = "flex";

    createBoxes();

    startTimer();

}


/* ============================== */
/* END GAME */
/* ============================== */

function endGame() {

    gameStarted = false;

    clearInterval(timerInterval);

    setTimeout(() => {

        victoryMoves.textContent = moves;
        victoryTime.textContent = timerDisplay.textContent;

        victoryCard.classList.remove("hidden");

    }, 500);

}


/* ============================== */
/* RESTART GAME */
/* ============================== */

function restartGame() {

    clearInterval(timerInterval);

    startGame();

}


/* ============================== */
/* EVENT LISTENERS */
/* ============================== */

startButton.addEventListener("click", startGame);

restartButton.addEventListener("click", restartGame);

victoryRestartButton.addEventListener("click", () => {

    victoryCard.classList.add("hidden");

    restartGame();

});