# 🎮 Tic-Tac-Toe Web Application

A complete, production-ready Tic-Tac-Toe web application built with **HTML5**, **CSS3**, and **Vanilla JavaScript (ES6+)**.

## ✨ Features

### Gameplay
- ✅ **3×3 Game Board** - Classic Tic-Tac-Toe layout
- ✅ **Two-Player Mode** - Player X vs Player O
- ✅ **Automatic Turn Alternation** - Players take turns automatically
- ✅ **Turn Display** - Shows whose turn it is
- ✅ **Win Detection** - Detects all winning combinations
- ✅ **Draw/Tie Detection** - Identifies draws
- ✅ **Winning Highlight** - Highlights winning row/column/diagonal with animation
- ✅ **Game Over Messages** - Clear winner or draw announcement
- ✅ **Play Again Button** - Restart without returning to menu
- ✅ **Reset Button** - Return to mode selection

### AI Opponent
- ✅ **Easy Mode** - Random valid moves (perfect for beginners)
- ✅ **Medium Mode** - Mix of strategic and random moves (balanced challenge)
- ✅ **Hard Mode** - **Minimax algorithm** (impossible to beat)
- ✅ **Seamless Mode Switching** - Choose difficulty anytime from menu

### User Interface
- ✅ **Modern Professional Design** - Clean, attractive interface
- ✅ **Fully Responsive** - Works on mobile, tablet, and desktop
- ✅ **Smooth Animations** - Pop-in effects and hover transitions
- ✅ **Dark Mode Toggle** - Light/dark theme with localStorage persistence
- ✅ **Attractive Color Scheme** - Gradient colors and smooth transitions
- ✅ **Player Scores Display** - Real-time score tracking
- ✅ **Game Status Messages** - Clear feedback on game state

### Additional Features
- ✅ **Sound Effects** - Web Audio API-generated sounds for:
  - Moving (placed X or O)
  - Winning
  - Drawing
  - Button clicks
- ✅ **Scoreboard** - Tracks:
  - Player X wins
  - Player O wins
  - Draws
- ✅ **Persistent Storage** - Scores saved in localStorage
- ✅ **Clear Scores Option** - Reset all scores with confirmation
- ✅ **Mute Option** - Toggle sound on/off

## 📁 Project Structure

```
tictactoe/
├── index.html          # Main HTML structure
├── styles.css          # Complete CSS styling (responsive & theme)
├── app.js             # Game logic, AI, and interactions
├── README.md          # This file
├── QUICKSTART.md      # Quick start guide
└── TECHNICAL.md       # Technical documentation
```

## 🚀 Getting Started

### Quick Start

1. **Download/Extract** the project folder
2. **Open** `index.html` in your web browser
3. **Select a game mode** and start playing!

### Running Locally

**Option 1: Direct File Opening**
- Simply double-click `index.html` or drag it into your browser

**Option 2: Local Server (Recommended)**
- Python 3:
  ```bash
  python -m http.server 8000
  ```
- Python 2:
  ```bash
  python -m SimpleHTTPServer 8000
  ```
- Node.js (with http-server):
  ```bash
  npx http-server
  ```
- Then open `http://localhost:8000` in your browser

## 🎯 How to Play

### Game Modes

#### 👥 Two Player
- Player 1 is **X**
- Player 2 is **O**
- Take turns clicking empty cells
- First to get 3 in a row wins!

#### 🤖 Easy AI
- You are **X**, AI is **O**
- AI makes random valid moves
- Great for learning the game
- Winnable with strategy

#### 🧠 Medium AI
- You are **X**, AI is **O**
- AI uses mix of strategy and randomness
- Challenging but beatable
- Good for intermediate players

#### ⚡ Hard AI (Minimax)
- You are **X**, AI is **O**
- AI uses Minimax algorithm
- **Impossible to beat** (best you can do is draw)
- For experienced players

### Winning

Get 3 of your symbols in a row:
- **Horizontally** (top, middle, or bottom row)
- **Vertically** (left, middle, or right column)
- **Diagonally** (either diagonal)

When someone wins:
- ✅ Winning cells highlight with animation
- ✅ Winner announcement displays
- ✅ Scores update automatically
- ✅ Click "Play Again" for new round

### Drawing

If all 9 cells are filled with no winner, it's a draw!

## 🎨 Interface Guide

### Header
- **Title** - Tic-Tac-Toe with gradient text
- **Dark Mode Toggle** (🌙/☀️) - Switch between light and dark themes
- **Subtitle** - "Master the Classic Game"

### Game Section
- **Status Display** - Shows current turn or game result
- **Game Board** - 3×3 grid of clickable cells
- **Game Over Message** - Shows when game ends
- **Action Buttons**:
  - **Play Again** - Start new round with same settings
  - **Back to Menu** - Return to mode selection

### Scoreboard (Right Sidebar)
- **Player X Wins** - Total X victories
- **Player O Wins** - Total O victories
- **Draws** - Total tie games
- **Clear Scores** - Reset all scores (with confirmation)

### Footer
- **Sound Toggle** (🔊) - Mute/unmute game sounds
- **Credits** - Technology stack info

## ⌨️ Keyboard Shortcuts

- **Number Keys (1-9)**: Click corresponding cell
- **Tab**: Navigate between buttons
- **Enter/Space**: Activate focused button

## 🔊 Sound Effects

| Action | Description |
|--------|-------------|
| Move | Beep when X or O is placed |
| Win | Higher pitched sound for victory |
| Draw | Mid-range sound for tie |
| Click | Button interaction sound |

All sounds generated using Web Audio API (no external files needed).

## 🎨 Themes

### Light Mode (Default)
- Clean white background
- Dark text for readability
- Soft shadows
- Bright accent colors

### Dark Mode
- Dark background (#1f2937)
- Light text (#f3f4f6)
- Enhanced contrast
- Reduced eye strain

### Switching Themes
- Click moon icon (🌙) in header to switch to dark mode
- Click sun icon (☀️) to switch back to light mode
- **Preference saved** in localStorage

## 💾 Data Persistence

### Saved Data
- **Scores** - All game results stored in localStorage
- **Theme Preference** - Light/dark mode choice
- **Sound Preference** - Mute/unmute setting

### Storage Location
- Browser's localStorage (no data sent to servers)
- Persists across browser sessions
- Can be cleared using "Clear Scores" button or browser dev tools

### Clearing Data
1. Click "Clear Scores" button in scoreboard
2. Confirm deletion
3. All scores reset to 0

## 🧠 AI Algorithm: Minimax

### How Hard AI Works

The **Hard AI** uses the **Minimax algorithm**, a decision-making algorithm that:

1. **Evaluates** all possible future game states
2. **Scores** outcomes (win=+10, loss=-10, draw=0)
3. **Minimizes** player's max score (plays optimally)
4. **Maximizes** its own score
5. **Chooses** the move with best outcome

### Result
- **Unbeatable** - Hard AI never loses
- **Optimal Play** - Always makes perfect moves
- **Performance** - Instant decision making

### Why Medium AI is Different
- Medium AI uses **shallow Minimax** (limited depth)
- Makes 50% strategic and 50% random moves
- This creates a beatable but challenging opponent

## 🔧 Technical Details

### Technologies
- **HTML5** - Semantic markup
- **CSS3** - Grid layouts, animations, gradients, flexbox
- **JavaScript ES6+** - Classes, arrows, destructuring, modules

### Key Features
- **No External Dependencies** - Vanilla JavaScript only
- **No Frameworks** - Pure browser APIs
- **Modular Code** - Well-organized functions
- **Comments** - Extensively documented
- **Performance** - Optimized algorithms
- **Accessibility** - Keyboard navigation, ARIA labels

### File Sizes
- **HTML**: ~6 KB
- **CSS**: ~15 KB
- **JavaScript**: ~20 KB
- **Total**: ~41 KB (uncompressed)

## 📱 Responsive Breakpoints

| Device | Width | Layout |
|--------|-------|--------|
| Desktop | >1024px | 2-column (game + sidebar) |
| Tablet | 768-1024px | 1-column, wider scoreboard |
| Mobile | <768px | Single column, optimized |
| Small Mobile | <480px | Minimal spacing, compact |

## ♿ Accessibility

- ✅ **Keyboard Navigation** - Fully keyboard accessible
- ✅ **ARIA Labels** - Screen reader friendly
- ✅ **Focus Indicators** - Clear focus visible
- ✅ **Color Contrast** - WCAG compliant
- ✅ **Reduced Motion Support** - Respects prefers-reduced-motion
- ✅ **Semantic HTML** - Proper heading hierarchy

## 🐛 Troubleshooting

### Game Not Loading
- Check browser console (F12) for errors
- Ensure all three files (HTML, CSS, JS) are in same folder
- Try clearing browser cache (Ctrl+Shift+Delete)
- Use a modern browser (Chrome, Firefox, Safari, Edge)

### Scores Not Saving
- Enable localStorage in browser settings
- Check browser isn't in private/incognito mode
- Ensure cookies/storage is allowed
- Try another browser

### Sound Not Playing
- Check browser volume is not muted
- Enable sound in game (click 🔊 button)
- Verify Web Audio API is supported
- Check browser hasn't blocked audio

### AI Too Easy/Hard
- **Easy**: Random moves, should be beatable
- **Medium**: Mix of strategy, reasonably challenging
- **Hard**: Minimax algorithm, should never lose

### Mobile Layout Issues
- Try zooming out slightly (browser zoom 80-90%)
- Rotate device to landscape for better view
- Use a modern mobile browser (Chrome, Safari, Firefox)

## 🎓 Learning Resources

### Understanding Minimax Algorithm
```
Minimax is a recursive algorithm that:
1. Simulates all possible future moves
2. Scores the resulting game states
3. Assumes both players play optimally
4. Returns the best move for AI

Time Complexity: O(9!) = O(362,880) for full game
Space Complexity: O(9) for recursion depth
```

### Modifying AI Difficulty

**Change Medium AI behavior** (in app.js):
```javascript
// Current: 50% strategic, 50% random
if (Math.random() > 0.5) { /* minimax */ }

// Make harder: 70% strategic, 30% random
if (Math.random() > 0.3) { /* minimax */ }

// Make easier: 30% strategic, 70% random
if (Math.random() > 0.7) { /* minimax */ }
```

## 📝 Code Comments

All code is extensively commented including:
- Function descriptions
- Parameter types
- Return value explanations
- Algorithm explanations
- Complex logic breakdowns

This makes the code excellent for:
- Learning game development
- Understanding AI algorithms
- Reference for web development patterns
- Educational purposes

## 🎁 Customization Ideas

### Easy Modifications
- Change color scheme in CSS variables
- Adjust sound frequencies in `playSound()` function
- Modify board size (requires layout changes)
- Add new game modes

### Advanced Modifications
- Add multiplayer online (requires backend)
- Add game history/replay feature
- Create custom AI training
- Add difficulty slider

## 📄 License

This project is free to use for personal and educational purposes.

## 👤 Author

Built as a complete game development project demonstrating:
- Professional web development practices
- Game development concepts
- Artificial intelligence (Minimax algorithm)
- Responsive web design
- Modern JavaScript patterns

---

## 🎮 Ready to Play?

1. Open `index.html` in your browser
2. Choose your game mode
3. Click cells to play
4. Have fun!

**Challenge the Hard AI for the ultimate test!** 🚀

---

**Last Updated**: June 2026
**Version**: 1.0
**Status**: Production Ready ✅
