import { Board, Player, GameState, GameMode } from '../types/game';

// All possible winning combinations
const WINNING_LINES = [
  [0, 1, 2], // Top row
  [3, 4, 5], // Middle row
  [6, 7, 8], // Bottom row
  [0, 3, 6], // Left column
  [1, 4, 7], // Middle column
  [2, 5, 8], // Right column
  [0, 4, 8], // Diagonal top-left to bottom-right
  [2, 4, 6], // Diagonal top-right to bottom-left
];

export const checkWinner = (board: Board): { winner: Player | null; winningLine: number[] | null } => {
  for (const line of WINNING_LINES) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a] as Player, winningLine: line };
    }
  }
  return { winner: null, winningLine: null };
};

export const checkDraw = (board: Board): boolean => {
  return board.every(square => square !== null);
};

export const getGameStatus = (gameState: GameState): string => {
  if (gameState.winner) {
    return `🎉 Player ${gameState.winner} wins!`;
  }
  if (gameState.isDraw) {
    return "🤝 It's a draw!";
  }
  return `Player ${gameState.currentPlayer}'s turn`;
};

export const createInitialGameState = (gameMode: GameMode = 'friend'): GameState => ({
  board: Array(9).fill(null),
  currentPlayer: 'X',
  winner: null,
  isDraw: false,
  isGameOver: false,
  winningLine: null,
  gameMode,
  isAITurn: gameMode !== 'friend' && false, // AI starts as O, so initially false
});

export const makeMove = (gameState: GameState, index: number): GameState => {
  // Don't allow moves if game is over or square is occupied
  if (gameState.isGameOver || gameState.board[index]) {
    return gameState;
  }

  // Create new board with the move
  const newBoard = [...gameState.board];
  newBoard[index] = gameState.currentPlayer;

  // Check for winner
  const { winner, winningLine } = checkWinner(newBoard);
  const isDraw = !winner && checkDraw(newBoard);
  const isGameOver = winner !== null || isDraw;

  const nextPlayer: Player = gameState.currentPlayer === 'X' ? 'O' : 'X';

  // Determine if it's AI's turn next
  const isAITurn = gameState.gameMode !== 'friend' &&
                   !isGameOver &&
                   nextPlayer === 'O'; // AI is always 'O'

  return {
    board: newBoard,
    currentPlayer: nextPlayer,
    winner,
    isDraw,
    isGameOver,
    winningLine,
    gameMode: gameState.gameMode,
    isAITurn,
  };
};

// Helper function to check if current player is AI
export const isAIPlayer = (gameState: GameState): boolean => {
  return gameState.gameMode !== 'friend' && gameState.currentPlayer === 'O';
};

// Helper function to get game mode display name
export const getGameModeDisplayName = (gameMode: GameMode): string => {
  switch (gameMode) {
    case 'friend':
      return 'Friend Mode';
    case 'easy':
      return 'Easy Bot';
    case 'medium':
      return 'Medium Bot';
    case 'impossible':
      return 'Impossible Bot';
    default:
      return 'Unknown Mode';
  }
};
