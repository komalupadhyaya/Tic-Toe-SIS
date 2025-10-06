import { Board, Player, Difficulty, AIMove, MinimaxResult } from '../types/game';
import { checkWinner, checkDraw } from './gameLogic';

// Get all available moves (empty squares)
const getAvailableMoves = (board: Board): number[] => {
  return board.map((square, index) => square === null ? index : -1)
              .filter(index => index !== -1);
};

// Easy AI: Random move selection
export const getEasyAIMove = (board: Board): AIMove => {
  const availableMoves = getAvailableMoves(board);
  
  if (availableMoves.length === 0) {
    return { index: -1 };
  }
  
  const randomIndex = Math.floor(Math.random() * availableMoves.length);
  return { index: availableMoves[randomIndex] };
};

// Medium AI: Basic strategy with some randomness
export const getMediumAIMove = (board: Board, aiPlayer: Player): AIMove => {
  const availableMoves = getAvailableMoves(board);
  
  if (availableMoves.length === 0) {
    return { index: -1 };
  }
  
  const humanPlayer: Player = aiPlayer === 'X' ? 'O' : 'X';
  
  // 1. Try to win
  for (const move of availableMoves) {
    const testBoard = [...board];
    testBoard[move] = aiPlayer;
    const { winner } = checkWinner(testBoard);
    if (winner === aiPlayer) {
      return { index: move };
    }
  }
  
  // 2. Block human from winning
  for (const move of availableMoves) {
    const testBoard = [...board];
    testBoard[move] = humanPlayer;
    const { winner } = checkWinner(testBoard);
    if (winner === humanPlayer) {
      return { index: move };
    }
  }
  
  // 3. Take center if available
  if (board[4] === null) {
    return { index: 4 };
  }
  
  // 4. Take corners
  const corners = [0, 2, 6, 8];
  const availableCorners = corners.filter(corner => board[corner] === null);
  if (availableCorners.length > 0) {
    const randomCorner = availableCorners[Math.floor(Math.random() * availableCorners.length)];
    return { index: randomCorner };
  }
  
  // 5. Take any available move
  const randomIndex = Math.floor(Math.random() * availableMoves.length);
  return { index: availableMoves[randomIndex] };
};

// Minimax algorithm for impossible AI
const minimax = (
  board: Board, 
  depth: number, 
  isMaximizing: boolean, 
  aiPlayer: Player,
  alpha: number = -Infinity,
  beta: number = Infinity
): MinimaxResult => {
  const humanPlayer: Player = aiPlayer === 'X' ? 'O' : 'X';
  const { winner } = checkWinner(board);
  
  // Terminal states
  if (winner === aiPlayer) {
    return { index: -1, score: 10 - depth };
  }
  if (winner === humanPlayer) {
    return { index: -1, score: depth - 10 };
  }
  if (checkDraw(board)) {
    return { index: -1, score: 0 };
  }
  
  const availableMoves = getAvailableMoves(board);
  
  if (isMaximizing) {
    let bestScore = -Infinity;
    let bestMove = availableMoves[0];
    
    for (const move of availableMoves) {
      const newBoard = [...board];
      newBoard[move] = aiPlayer;
      
      const result = minimax(newBoard, depth + 1, false, aiPlayer, alpha, beta);
      
      if (result.score > bestScore) {
        bestScore = result.score;
        bestMove = move;
      }
      
      alpha = Math.max(alpha, result.score);
      if (beta <= alpha) {
        break; // Alpha-beta pruning
      }
    }
    
    return { index: bestMove, score: bestScore };
  } else {
    let bestScore = Infinity;
    let bestMove = availableMoves[0];
    
    for (const move of availableMoves) {
      const newBoard = [...board];
      newBoard[move] = humanPlayer;
      
      const result = minimax(newBoard, depth + 1, true, aiPlayer, alpha, beta);
      
      if (result.score < bestScore) {
        bestScore = result.score;
        bestMove = move;
      }
      
      beta = Math.min(beta, result.score);
      if (beta <= alpha) {
        break; // Alpha-beta pruning
      }
    }
    
    return { index: bestMove, score: bestScore };
  }
};

// Impossible AI: Perfect play using minimax
export const getImpossibleAIMove = (board: Board, aiPlayer: Player): AIMove => {
  const availableMoves = getAvailableMoves(board);
  
  if (availableMoves.length === 0) {
    return { index: -1 };
  }
  
  // If it's the first move, take center or corner for efficiency
  if (availableMoves.length === 9) {
    return { index: 4 }; // Take center
  }
  
  const result = minimax(board, 0, true, aiPlayer);
  return { index: result.index, score: result.score };
};

// Main AI move function
export const getAIMove = (board: Board, difficulty: Difficulty, aiPlayer: Player): AIMove => {
  switch (difficulty) {
    case 'easy':
      return getEasyAIMove(board);
    case 'medium':
      return getMediumAIMove(board, aiPlayer);
    case 'impossible':
      return getImpossibleAIMove(board, aiPlayer);
    default:
      return getEasyAIMove(board);
  }
};

// Add a small delay to make AI moves feel more natural
export const getAIMoveWithDelay = (
  board: Board, 
  difficulty: Difficulty, 
  aiPlayer: Player,
  delay: number = 500
): Promise<AIMove> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const move = getAIMove(board, difficulty, aiPlayer);
      resolve(move);
    }, delay);
  });
};
