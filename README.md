# Tic-Toe-SIS

A modern, fully responsive Tic-Tac-Toe game with AI opponents built with React, TypeScript, Vite, and Tailwind CSS.

## 🎮 Features

### Game Modes
- **Friend Mode**: Two-player mode on the same device (Player X vs Player O)
- **Easy Bot**: AI makes random moves - perfect for beginners
- **Medium Bot**: AI uses basic strategy, blocks obvious wins, and makes smart moves
- **Impossible Bot**: AI plays perfectly using the minimax algorithm - unbeatable!

### Core Features
- **Fully Functional Tic-Tac-Toe Game**: Complete 3x3 grid gameplay
- **AI Opponents**: Three difficulty levels with different strategies
- **Winning Combination Highlighting**: Visual highlighting of winning cells with glow effects
- **Game Status Display**: Shows whose turn it is, winner, draw status, or AI thinking
- **Mode Selection**: Easy-to-use interface for switching between game modes
- **Reset/Restart Functionality**: Start new games anytime
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Advanced Scoreboard**: Track wins/losses/draws for each game mode separately
- **Modern UI**: Clean, minimal design with hover effects and smooth animations

## 🛠️ Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling and responsive design
- **ESLint** - Code linting

## 🚀 Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd Tic-Toe-SIS
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   ```

3. Start the development server:
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
# or
yarn build
```

## 🎯 How to Play

### Mode Selection
1. Choose your preferred game mode from the four options:
   - **Friend**: Play with another person on the same device
   - **Easy Bot**: Play against AI that makes random moves
   - **Medium Bot**: Play against AI with basic strategy
   - **Impossible Bot**: Play against unbeatable AI using minimax algorithm

### Gameplay
1. In Friend mode: Players alternate between X and O
2. In AI modes: You are always X, AI is always O
3. Click on any empty square to make your move
4. First player to get 3 in a row (horizontally, vertically, or diagonally) wins
5. If all squares are filled without a winner, it's a draw
6. Watch the AI "thinking" indicator when it's the bot's turn
7. Use the "New Game" button to start over
8. Use "Reset Score" to clear the scoreboard for all modes

## 📱 Responsive Design

The game adapts to different screen sizes:
- **Desktop**: Large grid with full features
- **Tablet**: Medium-sized grid with touch-friendly interface
- **Mobile**: Compact layout optimized for small screens

## 🎨 Features Implemented

### Core Requirements ✅
- [x] 3x3 grid game board
- [x] **Multiple Game Modes**: Friend, Easy Bot, Medium Bot, Impossible Bot
- [x] **AI Opponents**: Three difficulty levels with different strategies
- [x] **Easy AI**: Random move selection
- [x] **Medium AI**: Basic strategy with win/block detection
- [x] **Impossible AI**: Perfect play using minimax algorithm with alpha-beta pruning
- [x] Highlight winning combination with glow effects
- [x] Show game status including AI thinking indicator
- [x] Mode selection interface with styled buttons
- [x] Reset/Restart button
- [x] Responsive layout for all devices
- [x] Tailwind CSS styling
- [x] Modern design with hover effects
- [x] TypeScript types and interfaces
- [x] React hooks for state management

### Advanced Features ✅
- [x] **Multi-mode Scoreboard**: Separate tracking for each game mode
- [x] **AI Move Delays**: Natural feeling AI responses
- [x] **Game State Management**: Proper handling of AI turns and human moves
- [x] **Disabled States**: UI feedback during AI thinking
- [x] **Mode Switching**: Seamless transition between different game modes
- [x] Animated winning cells
- [x] Accessibility features (ARIA labels)
- [x] Smooth transitions and hover effects

## 📁 Project Structure

```
Tic-Toe-SIS/
├── public/
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── Board.tsx          # 3x3 game grid
│   │   ├── Square.tsx         # Individual cell component
│   │   └── ModeSelector.tsx   # Game mode selection interface
│   ├── types/
│   │   └── game.ts            # TypeScript interfaces and types
│   ├── utils/
│   │   ├── gameLogic.ts       # Core game logic and state management
│   │   └── ai.ts              # AI algorithms (Easy, Medium, Impossible)
│   ├── App.tsx                # Main application component
│   ├── main.tsx               # Application entry point
│   ├── index.css              # Global styles with Tailwind
│   └── vite-env.d.ts          # Vite type definitions
├── index.html
├── package.json
├── tailwind.config.js         # Tailwind configuration
├── postcss.config.js          # PostCSS configuration
├── tsconfig.json              # TypeScript configuration
├── tsconfig.node.json         # Node TypeScript configuration
├── vite.config.ts             # Vite configuration
└── README.md
```

## 🧩 Component Architecture

- **App.tsx**: Main component managing game state, AI integration, and UI layout
- **Board.tsx**: 3x3 grid component that renders squares with disabled state support
- **Square.tsx**: Individual cell component with click handling and visual feedback
- **ModeSelector.tsx**: Interactive mode selection with styled buttons and descriptions
- **game.ts**: Comprehensive TypeScript interfaces for all game states and AI modes
- **gameLogic.ts**: Core game logic utilities (winner detection, move validation, AI integration)
- **ai.ts**: AI algorithms implementation (Easy random, Medium strategy, Impossible minimax)

## 🎨 Styling

The project uses Tailwind CSS for:
- Responsive grid layouts
- Dark/light mode support
- Hover and focus effects
- Smooth animations
- Custom glow effects for winning combinations

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

Built with ❤️ using React, TypeScript, Vite & Tailwind CSS
