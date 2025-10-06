import React from 'react';
import Square from './Square';
import { BoardProps } from '../types/game';

const Board: React.FC<BoardProps> = ({ board, onSquareClick, winningLine, disabled = false }) => {
  const renderSquare = (index: number) => {
    const isWinning = winningLine ? winningLine.includes(index) : false;

    return (
      <Square
        key={index}
        value={board[index]}
        onClick={() => onSquareClick(index)}
        isWinning={isWinning}
        index={index}
        disabled={disabled}
      />
    );
  };

  return (
    <div className="inline-block p-4 bg-gray-100 dark:bg-gray-900 rounded-lg shadow-lg">
      <div className="grid grid-cols-3 gap-2 p-2">
        {Array.from({ length: 9 }, (_, index) => renderSquare(index))}
      </div>
    </div>
  );
};

export default Board;
