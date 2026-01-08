let fields = [
    null, null, null,
    null, null, null,
    null, null, null
];

let currentPlayer = 'x';
let gameActive = true;

const WINNING_COMBINATIONS = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Horizontal
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Vertical
    [0, 4, 8], [2, 4, 6]             // Diagonal
];

function handleClick(index) {
    if (fields[index] === null && gameActive) {
        fields[index] = currentPlayer;
        
        // Render current move immediately
        const cell = document.querySelectorAll('.cell')[index];
        cell.classList.add(currentPlayer);
        
        if (checkWin()) {
            gameActive = false;
            showResult(`Spieler ${currentPlayer.toUpperCase()} gewinnt!`);
        } else if (checkDraw()) {
            gameActive = false;
            showResult('Unentschieden!');
        } else {
            currentPlayer = currentPlayer === 'x' ? 'o' : 'x';
            updateTurnIndicator();
        }
    }
}

function checkWin() {
    return WINNING_COMBINATIONS.some(combination => {
        return combination.every(index => {
            return fields[index] === currentPlayer;
        });
    });
}

function checkDraw() {
    return fields.every(field => field !== null);
}

function updateTurnIndicator() {
    const xIndicator = document.querySelector('.player-x');
    const oIndicator = document.querySelector('.player-o');
    
    if (currentPlayer === 'x') {
        xIndicator.classList.add('active');
        oIndicator.classList.remove('active');
    } else {
        oIndicator.classList.add('active');
        xIndicator.classList.remove('active');
    }
}

function showResult(message) {
    const overlay = document.getElementById('result-overlay');
    const winnerText = document.getElementById('winner-text');
    winnerText.innerText = message;
    overlay.classList.remove('d-none');
}

function restartGame() {
    fields = [
        null, null, null,
        null, null, null,
        null, null, null
    ];
    currentPlayer = 'x';
    gameActive = true;
    
    // Clear board UI
    document.querySelectorAll('.cell').forEach(cell => {
        cell.classList.remove('x', 'o');
    });
    
    // Hide overlay
    document.getElementById('result-overlay').classList.add('d-none');
    
    updateTurnIndicator();
}