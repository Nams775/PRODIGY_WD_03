// Game state variables
let currentPlayer = 'X';
let gameBoard = ['', '', '', '', '', '', '', '', ''];
let gameActive = true;
let scores = {
    X: 0,
    O: 0,
    tie: 0
};

// Winning combinations
const winningConditions = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
    [0, 4, 8], [2, 4, 6]             // diagonals
];

// DOM elements
const boardElement = document.getElementById('board');
const currentPlayerElement = document.getElementById('current-player');
const statusElement = document.getElementById('status');
const restartButton = document.getElementById('restart-btn');
const resetScoreButton = document.getElementById('reset-score-btn');
const scoreXElement = document.getElementById('score-x');
const scoreOElement = document.getElementById('score-o');
const scoreTieElement = document.getElementById('score-tie');

// Initialize the game board
function initializeBoard() {
    boardElement.innerHTML = '';
    
    for (let i = 0; i < 9; i++) {
        const cell = document.createElement('div');
        cell.classList.add('cell');
        cell.setAttribute('data-index', i);
        cell.addEventListener('click', () => handleCellClick(i));
        boardElement.appendChild(cell);
    }
    
    updateGameStatus();
}

// Handle cell click
function handleCellClick(index) {
    // Check if cell is empty and game is active
    if (gameBoard[index] !== '' || !gameActive) {
        return;
    }
    
    // Update game board
    gameBoard[index] = currentPlayer;
    const cellElement = document.querySelector(`.cell[data-index="${index}"]`);
    cellElement.textContent = currentPlayer;
    cellElement.classList.add(currentPlayer.toLowerCase());
    
    // Check for win or draw
    if (checkWin()) {
        endGame(false);
        return;
    }
    
    if (checkDraw()) {
        endGame(true);
        return;
    }
    
    // Switch player
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    updateGameStatus();
}

// Check for win
function checkWin() {
    for (let condition of winningConditions) {
        const [a, b, c] = condition;
        if (
            gameBoard[a] && 
            gameBoard[a] === gameBoard[b] && 
            gameBoard[a] === gameBoard[c]
        ) {
            // Highlight winning cells
            condition.forEach(index => {
                document.querySelector(`.cell[data-index="${index}"]`).classList.add('winner');
            });
            
            return true;
        }
    }
    return false;
}

// Check for draw
function checkDraw() {
    return !gameBoard.includes('');
}

// End the game
function endGame(isDraw) {
    gameActive = false;
    
    if (isDraw) {
        statusElement.textContent = "Game ended in a draw!";
        scores.tie++;
        scoreTieElement.textContent = scores.tie;
        statusElement.style.background = "rgba(106, 106, 138, 0.3)";
    } else {
        statusElement.textContent = `Player ${currentPlayer} wins!`;
        scores[currentPlayer]++;
        
        if (currentPlayer === 'X') {
            scoreXElement.textContent = scores.X;
            statusElement.style.background = "rgba(255, 126, 95, 0.2)";
        } else {
            scoreOElement.textContent = scores.O;
            statusElement.style.background = "rgba(106, 17, 203, 0.2)";
        }
    }
}

// Update game status display
function updateGameStatus() {
    currentPlayerElement.textContent = currentPlayer;
    currentPlayerElement.className = currentPlayer === 'X' ? 'player-x' : 'player-o';
    
    if (gameActive) {
        statusElement.textContent = `Player ${currentPlayer}'s turn`;
        statusElement.style.background = "rgba(255, 255, 255, 0.08)";
    }
}

// Restart the game
function restartGame() {
    currentPlayer = 'X';
    gameBoard = ['', '', '', '', '', '', '', '', ''];
    gameActive = true;
    
    // Clear cell contents and classes
    document.querySelectorAll('.cell').forEach(cell => {
        cell.textContent = '';
        cell.classList.remove('x', 'o', 'winner');
    });
    
    updateGameStatus();
}

// Reset scores
function resetScores() {
    scores = { X: 0, O: 0, tie: 0 };
    scoreXElement.textContent = '0';
    scoreOElement.textContent = '0';
    scoreTieElement.textContent = '0';
    
    // Also restart the current game
    restartGame();
}

// Event listeners
restartButton.addEventListener('click', restartGame);
resetScoreButton.addEventListener('click', resetScores);

// Initialize the game when page loads
document.addEventListener('DOMContentLoaded', initializeBoard);