export type Player = 'X' | 'O';
export type SquareValue = Player | null;
export type Board = SquareValue[];

export type GameMode = 'friend' | 'easy' | 'medium' | 'impossible';
export type Difficulty = 'easy' | 'medium' | 'impossible';

export interface GameState {
  board: Board;
  currentPlayer: Player;
  winner: Player | null;
  isDraw: boolean;
  isGameOver: boolean;
  winningLine: number[] | null;
  gameMode: GameMode;
  isAITurn: boolean;
}

export interface SquareProps {
  value: SquareValue;
  onClick: () => void;
  isWinning: boolean;
  index: number;
  disabled?: boolean;
}

export interface BoardProps {
  board: Board;
  onSquareClick: (index: number) => void;
  winningLine: number[] | null;
  disabled?: boolean;
}

export interface GameStatus {
  message: string;
  isGameOver: boolean;
}

export interface ScoreBoard {
  friend: {
    playerX: number;
    playerO: number;
    draws: number;
  };
  easy: {
    player: number;
    ai: number;
    draws: number;
  };
  medium: {
    player: number;
    ai: number;
    draws: number;
  };
  impossible: {
    player: number;
    ai: number;
    draws: number;
  };
}

export interface ModeInfo {
  id: GameMode;
  name: string;
  description: string;
  icon: string;
}

export interface AIMove {
  index: number;
  score?: number;
}

export interface MinimaxResult {
  index: number;
  score: number;
}
