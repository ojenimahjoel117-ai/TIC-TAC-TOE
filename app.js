/* ========================================
   TIC-TAC-TOE GAME - JAVASCRIPT APPLICATION
   Complete Game Logic with AI & Features
   ======================================== */

// ========== CONFIGURATION & STATE ==========

const PLAYERS = {
    X: 'X',
    O: 'O'
};

const GAME_MODES = {
    TWO_PLAYER: 'two-player',
    EASY_AI: 'easy-ai',
    MEDIUM_AI: 'medium-ai',
    HARD_AI: 'hard-ai'
};

const WIN_COMBINATIONS = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
    [0, 4, 8], [2, 4, 6]             // Diagonals
];

// Game State
let gameState = {
    board: Array(9).fill(''),
    currentPlayer: PLAYERS.X,
    gameMode: null,
    isGameOver: false,
    winner: null,
    scores: {
        X: 0,
        O: 0,
        draw: 0
    },
    soundEnabled: true,
    isDarkMode: false,
    aiPlayer: PLAYERS.O,
    aiThinking: false,
    nextStartPlayer: PLAYERS.X
};

// ========== DOM ELEMENTS ==========

const modeSelectionEl = document.getElementById('modeSelection');
const gameSectionEl = document.getElementById('gameSection');
const gameStatusEl = document.getElementById('gameStatus');
const gameModeDisplayEl = document.getElementById('gameModeDisplay');
const boardEl = document.getElementById('gameBoard');
const cellsEl = document.querySelectorAll('.cell');
const gameOverMessageEl = document.getElementById('gameOverMessage');
const gameOverTitleEl = document.getElementById('gameOverTitle');
const gameOverTextEl = document.getElementById('gameOverText');
const playAgainBtnEl = document.getElementById('playAgainBtn');
const resetBtnEl = document.getElementById('resetBtn');
const themeToggleEl = document.getElementById('themeToggle');
const soundToggleEl = document.getElementById('soundToggle');
const scoreXEl = document.getElementById('scoreX');
const scoreOEl = document.getElementById('scoreO');
const scoreDrawEl = document.getElementById('scoreDraw');
const clearScoresBtnEl = document.getElementById('clearScoresBtn');

// Mode buttons
const twoPlayerBtnEl = document.getElementById('twoPlayerBtn');
const easyAIBtnEl = document.getElementById('easyAIBtn');
const mediumAIBtnEl = document.getElementById('mediumAIBtn');
const hardAIBtnEl = document.getElementById('hardAIBtn');

// ========== INITIALIZATION ==========

/**
 * Initialize the game on page load
 */
document.addEventListener('DOMContentLoaded', () => {
    loadScores();
    loadThemePreference();
    loadSoundPreference();
    attachEventListeners();
    updateScoreDisplay();
});

/**
 * Attach all event listeners
 */
function attachEventListeners() {
    // Mode selection buttons
    twoPlayerBtnEl.addEventListener('click', () => startGame(GAME_MODES.TWO_PLAYER));
    easyAIBtnEl.addEventListener('click', () => startGame(GAME_MODES.EASY_AI));
    mediumAIBtnEl.addEventListener('click', () => startGame(GAME_MODES.MEDIUM_AI));
    hardAIBtnEl.addEventListener('click', () => startGame(GAME_MODES.HARD_AI));

    // Game board cells
    cellsEl.forEach(cell => {
        cell.addEventListener('click', handleCellClick);
    });

    // Action buttons
    playAgainBtnEl.addEventListener('click', resetGame);
    resetBtnEl.addEventListener('click', backToMenu);

    // Theme toggle
    themeToggleEl.addEventListener('click', toggleTheme);

    // Sound toggle
    soundToggleEl.addEventListener('click', toggleSound);

    // Clear scores
    clearScoresBtnEl.addEventListener('click', clearScores);
}

// ========== GAME INITIALIZATION & FLOW ==========

/**
 * Start a new game with selected mode
 * @param {string} mode - Game mode
 */
function startGame(mode) {
    gameState.gameMode = mode;
    gameState.board = Array(9).fill('');
    gameState.currentPlayer = gameState.nextStartPlayer;
    gameState.isGameOver = false;
    gameState.winner = null;
    gameState.aiThinking = false;

    // Set AI player based on mode
    if (mode === GAME_MODES.TWO_PLAYER) {
        gameModeDisplayEl.textContent = 'Two Player Mode';
    } else {
        gameState.aiPlayer = PLAYERS.O;
        const modeNames = {
            [GAME_MODES.EASY_AI]: 'Easy AI',
            [GAME_MODES.MEDIUM_AI]: 'Medium AI',
            [GAME_MODES.HARD_AI]: 'Hard AI (Minimax)'
        };
        gameModeDisplayEl.textContent = `You (X) vs ${modeNames[mode]}`;
    }

    // Show game section, hide mode selection
    modeSelectionEl.style.display = 'none';
    gameSectionEl.style.display = 'block';
    gameOverMessageEl.style.display = 'none';

    // Render board
    renderBoard();
    updateGameStatus();

    // If AI starts (rarely used), make AI move
    if (gameState.currentPlayer === gameState.aiPlayer && mode !== GAME_MODES.TWO_PLAYER) {
        makeAIMove();
    }
}

/**
 * Handle cell click event
 * @param {Event} event - Click event
 */
function handleCellClick(event) {
    if (gameState.aiThinking || gameState.isGameOver) return;

    const cellIndex = parseInt(event.target.dataset.index);

    // Check if cell is already occupied
    if (gameState.board[cellIndex] !== '') return;

    // Make player move
    makeMove(cellIndex, gameState.currentPlayer);

    // If not game over and not two player mode, make AI move
    if (!gameState.isGameOver && gameState.gameMode !== GAME_MODES.TWO_PLAYER) {
        setTimeout(makeAIMove, 500);
    }
}

/**
 * Make a move on the board
 * @param {number} index - Board index
 * @param {string} player - Player symbol
 */
function makeMove(index, player) {
    gameState.board[index] = player;
    playSound('move');

    // Check for winner
    const winner = checkWinner();
    if (winner) {
        gameState.isGameOver = true;
        gameState.winner = winner;
        gameState.scores[winner]++;
        playSound('win');
        updateScoreDisplay();
        renderBoard();
        displayGameOver(`${winner} Wins! 🎉`);
        return;
    }

    // Check for draw
    if (isBoardFull()) {
        gameState.isGameOver = true;
        gameState.scores.draw++;
        playSound('draw');
        updateScoreDisplay();
        renderBoard();
        displayGameOver("It's a Draw! 🤝");
        return;
    }

    // Switch player
    gameState.currentPlayer = gameState.currentPlayer === PLAYERS.X ? PLAYERS.O : PLAYERS.X;
    renderBoard();
    updateGameStatus();
}

/**
 * Check for a winner
 * @returns {string|null} - Winner symbol or null
 */
function checkWinner() {
    for (let combination of WIN_COMBINATIONS) {
        const [a, b, c] = combination;
        if (gameState.board[a] && 
            gameState.board[a] === gameState.board[b] && 
            gameState.board[a] === gameState.board[c]) {
            highlightWinningCells(combination);
            return gameState.board[a];
        }
    }
    return null;
}

/**
 * Highlight winning cells
 * @param {Array} combination - Winning combination indices
 */
function highlightWinningCells(combination) {
    combination.forEach(index => {
        cellsEl[index].classList.add('winner');
    });
}

/**
 * Check if board is full
 * @returns {boolean} - True if board is full
 */
function isBoardFull() {
    return gameState.board.every(cell => cell !== '');
}

// ========== AI LOGIC ==========

/**
 * Make AI move based on difficulty level
 */
function makeAIMove() {
    gameState.aiThinking = true;
    updateGameStatus();

    let move;
    switch (gameState.gameMode) {
        case GAME_MODES.EASY_AI:
            move = getEasyAIMove();
            break;
        case GAME_MODES.MEDIUM_AI:
            move = getMediumAIMove();
            break;
        case GAME_MODES.HARD_AI:
            move = getHardAIMove();
            break;
        default:
            move = getRandomMove();
    }

    makeMove(move, PLAYERS.O);
    gameState.aiThinking = false;
}

/**
 * Easy AI - Random valid move
 * @returns {number} - Board index
 */
function getEasyAIMove() {
    const availableMoves = gameState.board
        .map((cell, index) => cell === '' ? index : null)
        .filter(index => index !== null);
    return availableMoves[Math.floor(Math.random() * availableMoves.length)];
}

/**
 * Medium AI - Mix of random and strategic moves
 * @returns {number} - Board index
 */
function getMediumAIMove() {
    // 50% chance to use minimax, 50% random
    if (Math.random() > 0.5) {
        return getBestMove(true); // Shallow minimax
    }
    return getEasyAIMove();
}

/**
 * Hard AI - Minimax algorithm (impossible to beat)
 * @returns {number} - Board index
 */
function getHardAIMove() {
    return getBestMove(false); // Full minimax
}

/**
 * Get best move using Minimax algorithm
 * @param {boolean} shallow - Use shallow search (medium AI)
 * @returns {number} - Best move index
 */
function getBestMove(shallow = false) {
    let bestScore = -Infinity;
    let bestMove = 0;
    const depth = shallow ? 4 : 0; // Limit depth for medium AI

    for (let i = 0; i < 9; i++) {
        if (gameState.board[i] === '') {
            gameState.board[i] = PLAYERS.O;
            const score = minimax(gameState.board, 0, false, depth);
            gameState.board[i] = '';

            if (score > bestScore) {
                bestScore = score;
                bestMove = i;
            }
        }
    }

    return bestMove;
}

/**
 * Minimax algorithm for optimal play
 * @param {Array} board - Current board state
 * @param {number} depth - Current depth in recursion
 * @param {boolean} isMaximizing - Maximizing or minimizing player
 * @param {number} maxDepth - Maximum depth to search
 * @returns {number} - Score
 */
function minimax(board, depth, isMaximizing, maxDepth = 0) {
    // Check terminal states
    let winner = checkWinnerOnBoard(board);
    if (winner === PLAYERS.O) return 10 - depth;
    if (winner === PLAYERS.X) return depth - 10;
    if (isBoardFullOnBoard(board)) return 0;

    // Depth limit for shallow search
    if (maxDepth > 0 && depth >= maxDepth) return 0;

    if (isMaximizing) {
        // AI (O) is maximizing
        let bestScore = -Infinity;
        for (let i = 0; i < 9; i++) {
            if (board[i] === '') {
                board[i] = PLAYERS.O;
                const score = minimax(board, depth + 1, false, maxDepth);
                board[i] = '';
                bestScore = Math.max(score, bestScore);
            }
        }
        return bestScore;
    } else {
        // Player (X) is minimizing
        let bestScore = Infinity;
        for (let i = 0; i < 9; i++) {
            if (board[i] === '') {
                board[i] = PLAYERS.X;
                const score = minimax(board, depth + 1, true, maxDepth);
                board[i] = '';
                bestScore = Math.min(score, bestScore);
            }
        }
        return bestScore;
    }
}

/**
 * Check winner on a given board (helper for minimax)
 * @param {Array} board - Board to check
 * @returns {string|null} - Winner or null
 */
function checkWinnerOnBoard(board) {
    for (let combination of WIN_COMBINATIONS) {
        const [a, b, c] = combination;
        if (board[a] && 
            board[a] === board[b] && 
            board[a] === board[c]) {
            return board[a];
        }
    }
    return null;
}

/**
 * Check if board is full (helper for minimax)
 * @param {Array} board - Board to check
 * @returns {boolean} - True if full
 */
function isBoardFullOnBoard(board) {
    return board.every(cell => cell !== '');
}

/**
 * Get random available move
 * @returns {number} - Random board index
 */
function getRandomMove() {
    const availableMoves = gameState.board
        .map((cell, index) => cell === '' ? index : null)
        .filter(index => index !== null);
    return availableMoves[Math.floor(Math.random() * availableMoves.length)];
}

// ========== RENDERING & UI UPDATES ==========

/**
 * Render the game board
 */
function renderBoard() {
    cellsEl.forEach((cell, index) => {
        const value = gameState.board[index];
        cell.textContent = value;
        cell.setAttribute('data-value', value);
        
        // Update class for styling
        cell.className = 'cell';
        if (value === PLAYERS.X) {
            cell.classList.add('x');
        } else if (value === PLAYERS.O) {
            cell.classList.add('o');
        }

        // Disable if game is over
        if (gameState.isGameOver) {
            cell.disabled = true;
        } else {
            cell.disabled = false;
        }
    });
}

/**
 * Update game status message
 */
function updateGameStatus() {
    if (gameState.aiThinking) {
        gameStatusEl.textContent = 'AI is thinking... 🤔';
    } else if (gameState.isGameOver) {
        gameStatusEl.textContent = 'Game Over!';
    } else {
        gameStatusEl.textContent = `${gameState.currentPlayer}'s Turn`;
    }
}

/**
 * Display game over message
 * @param {string} message - Game over message
 */
function displayGameOver(message) {
    gameOverTextEl.textContent = message;
    gameOverMessageEl.style.display = 'block';
}

// ========== GAME RESET & MENU ==========

/**
 * Reset game for another round
 */
function resetGame() {
    // Toggle starting player for next game
    gameState.nextStartPlayer = gameState.nextStartPlayer === PLAYERS.X ? PLAYERS.O : PLAYERS.X;
    
    gameState.board = Array(9).fill('');
    gameState.currentPlayer = gameState.nextStartPlayer;
    gameState.isGameOver = false;
    gameState.winner = null;
    gameState.aiThinking = false;

    gameOverMessageEl.style.display = 'none';
    renderBoard();
    updateGameStatus();

    // If AI starts in new game
    if (gameState.currentPlayer === gameState.aiPlayer && gameState.gameMode !== GAME_MODES.TWO_PLAYER) {
        setTimeout(makeAIMove, 500);
    }
}

/**
 * Back to main menu
 */
function backToMenu() {
    gameState.gameMode = null;
    gameState.isGameOver = false;
    
    gameSectionEl.style.display = 'none';
    modeSelectionEl.style.display = 'block';
    gameOverMessageEl.style.display = 'none';

    // Remove winner highlight
    cellsEl.forEach(cell => cell.classList.remove('winner'));
}

// ========== SCORE MANAGEMENT ==========

/**
 * Update score display
 */
function updateScoreDisplay() {
    scoreXEl.textContent = gameState.scores.X;
    scoreOEl.textContent = gameState.scores.O;
    scoreDrawEl.textContent = gameState.scores.draw;
    saveScores();
}

/**
 * Save scores to localStorage
 */
function saveScores() {
    localStorage.setItem('tictactoe-scores', JSON.stringify(gameState.scores));
}

/**
 * Load scores from localStorage
 */
function loadScores() {
    const saved = localStorage.getItem('tictactoe-scores');
    if (saved) {
        gameState.scores = JSON.parse(saved);
        updateScoreDisplay();
    }
}

/**
 * Clear all scores
 */
function clearScores() {
    if (confirm('Are you sure you want to clear all scores? This cannot be undone.')) {
        gameState.scores = { X: 0, O: 0, draw: 0 };
        updateScoreDisplay();
        playSound('click');
    }
}

// ========== THEME MANAGEMENT ==========

/**
 * Toggle dark/light theme
 */
function toggleTheme() {
    const html = document.documentElement;
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

    html.setAttribute('data-theme', newTheme);
    gameState.isDarkMode = newTheme === 'dark';
    
    // Update icon
    themeToggleEl.textContent = newTheme === 'dark' ? '☀️' : '🌙';
    
    localStorage.setItem('tictactoe-theme', newTheme);
    playSound('click');
}

/**
 * Load theme preference
 */
function loadThemePreference() {
    const savedTheme = localStorage.getItem('tictactoe-theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = savedTheme || (prefersDark ? 'dark' : 'light');

    document.documentElement.setAttribute('data-theme', theme);
    gameState.isDarkMode = theme === 'dark';
    themeToggleEl.textContent = theme === 'dark' ? '☀️' : '🌙';
}

// ========== SOUND MANAGEMENT ==========

/**
 * Toggle sound on/off
 */
function toggleSound() {
    gameState.soundEnabled = !gameState.soundEnabled;
    soundToggleEl.classList.toggle('muted');
    localStorage.setItem('tictactoe-sound', gameState.soundEnabled);
    playSound('click');
}

/**
 * Load sound preference
 */
function loadSoundPreference() {
    const saved = localStorage.getItem('tictactoe-sound');
    gameState.soundEnabled = saved === null ? true : saved === 'true';
    
    if (!gameState.soundEnabled) {
        soundToggleEl.classList.add('muted');
    }
}

/**
 * Play sound effect using Web Audio API
 * @param {string} type - Sound type
 */
function playSound(type) {
    if (!gameState.soundEnabled) return;

    // Create audio context
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    // Define sound parameters
    const sounds = {
        move: {
            frequency: 800,
            duration: 0.1,
            type: 'sine'
        },
        win: {
            frequency: 1200,
            duration: 0.3,
            type: 'sine'
        },
        draw: {
            frequency: 600,
            duration: 0.2,
            type: 'sine'
        },
        click: {
            frequency: 400,
            duration: 0.05,
            type: 'sine'
        }
    };

    const sound = sounds[type] || sounds.click;
    
    oscillator.frequency.value = sound.frequency;
    oscillator.type = sound.type;
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + sound.duration);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + sound.duration);
}

// ========== UTILITY FUNCTIONS ==========

/**
 * Get available moves on board
 * @returns {Array} - Array of available move indices
 */
function getAvailableMoves() {
    return gameState.board
        .map((cell, index) => cell === '' ? index : null)
        .filter(index => index !== null);
}

/**
 * Reset entire application state
 */
function resetAppState() {
    gameState = {
        board: Array(9).fill(''),
        currentPlayer: PLAYERS.X,
        gameMode: null,
        isGameOver: false,
        winner: null,
        scores: gameState.scores, // Keep scores
        soundEnabled: gameState.soundEnabled,
        isDarkMode: gameState.isDarkMode,
        aiPlayer: PLAYERS.O,
        aiThinking: false
    };
}

// ========== KEYBOARD SUPPORT ==========

/**
 * Handle keyboard input for accessibility
 */
document.addEventListener('keydown', (event) => {
    if (!gameSectionEl || gameSectionEl.style.display === 'none') return;
    
    const key = parseInt(event.key);
    
    // Numpad 1-9 to click cells 6-8, 3-5, 0-2 (or number keys 1-9)
    if (key >= 1 && key <= 9) {
        const cellIndex = key - 1;
        if (gameState.board[cellIndex] === '' && !gameState.isGameOver && gameState.currentPlayer === PLAYERS.X) {
            cellsEl[cellIndex].click();
        }
    }
});

// ========== LOG VERSION INFO ==========

console.log('%c🎮 Tic-Tac-Toe Game Loaded!', 'color: #6366f1; font-size: 16px; font-weight: bold;');
console.log('%cFeatures: Two-Player, Easy/Medium/Hard AI, Dark Mode, Persistent Scores', 'color: #ec4899; font-size: 12px;');
