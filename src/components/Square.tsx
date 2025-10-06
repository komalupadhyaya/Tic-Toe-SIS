import React from 'react';
import { SquareProps } from '../types/game';

const Square: React.FC<SquareProps> = ({ value, onClick, isWinning, index, disabled = false }) => {
  const baseClasses = `
    w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-28 lg:h-28
    border-2 border-gray-400 dark:border-gray-600
    bg-white dark:bg-gray-800
    flex items-center justify-center
    text-2xl sm:text-3xl md:text-4xl lg:text-5xl
    font-bold
    cursor-pointer
    transition-all duration-200
    hover:bg-gray-50 dark:hover:bg-gray-700
    hover:scale-105
    active:scale-95
    focus:outline-none focus:ring-2 focus:ring-blue-500
  `;

  const winningClasses = isWinning 
    ? 'bg-green-200 dark:bg-green-800 shadow-glow animate-pulse-glow border-green-500' 
    : '';

  const playerClasses = value === 'X' 
    ? 'text-blue-600 dark:text-blue-400' 
    : value === 'O' 
    ? 'text-red-600 dark:text-red-400' 
    : '';

  const disabledClasses = (value || disabled) ? 'cursor-not-allowed opacity-75' : '';

  return (
    <button
      className={`${baseClasses} ${winningClasses} ${playerClasses} ${disabledClasses}`}
      onClick={onClick}
      disabled={!!value || disabled}
      aria-label={`Square ${index + 1}, ${value || 'empty'}`}
    >
      {value}
    </button>
  );
};

export default Square;
