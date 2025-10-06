import React from 'react';
import { GameMode, ModeInfo } from '../types/game';

interface ModeSelectorProps {
  currentMode: GameMode;
  onModeChange: (mode: GameMode) => void;
  disabled?: boolean;
}

const ModeSelector: React.FC<ModeSelectorProps> = ({ 
  currentMode, 
  onModeChange, 
  disabled = false 
}) => {
  const modes: ModeInfo[] = [
    {
      id: 'friend',
      name: 'Friend',
      description: 'Play with a friend on the same device',
      icon: '👥'
    },
    {
      id: 'easy',
      name: 'Easy Bot',
      description: 'AI makes random moves',
      icon: '🤖'
    },
    {
      id: 'medium',
      name: 'Medium Bot',
      description: 'AI uses basic strategy',
      icon: '🧠'
    },
    {
      id: 'impossible',
      name: 'Impossible Bot',
      description: 'AI plays perfectly using minimax',
      icon: '🔥'
    }
  ];

  return (
    <div className="w-full max-w-4xl mx-auto mb-8">
      <h2 className="text-2xl font-bold text-center text-gray-800 dark:text-white mb-4">
        🎮 Select Game Mode
      </h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {modes.map((mode) => (
          <button
            key={mode.id}
            onClick={() => onModeChange(mode.id)}
            disabled={disabled}
            className={`
              relative p-4 rounded-lg border-2 transition-all duration-200
              ${currentMode === mode.id
                ? 'border-blue-500 bg-blue-50 dark:bg-blue-900 shadow-lg scale-105'
                : 'border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 hover:border-blue-400 hover:shadow-md'
              }
              ${disabled 
                ? 'opacity-50 cursor-not-allowed' 
                : 'cursor-pointer hover:scale-102 active:scale-98'
              }
              focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
            `}
          >
            {/* Selection indicator */}
            {currentMode === mode.id && (
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                <span className="text-white text-sm">✓</span>
              </div>
            )}
            
            {/* Mode icon */}
            <div className="text-3xl mb-2 text-center">
              {mode.icon}
            </div>
            
            {/* Mode name */}
            <h3 className={`
              font-semibold text-lg mb-1 text-center
              ${currentMode === mode.id 
                ? 'text-blue-700 dark:text-blue-300' 
                : 'text-gray-800 dark:text-white'
              }
            `}>
              {mode.name}
            </h3>
            
            {/* Mode description */}
            <p className={`
              text-sm text-center leading-tight
              ${currentMode === mode.id 
                ? 'text-blue-600 dark:text-blue-400' 
                : 'text-gray-600 dark:text-gray-400'
              }
            `}>
              {mode.description}
            </p>
            
            {/* Difficulty indicator for AI modes */}
            {mode.id !== 'friend' && (
              <div className="mt-2 flex justify-center">
                <div className={`
                  px-2 py-1 rounded-full text-xs font-medium
                  ${mode.id === 'easy' 
                    ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                    : mode.id === 'medium'
                    ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                    : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                  }
                `}>
                  {mode.id === 'easy' ? 'Beginner' : 
                   mode.id === 'medium' ? 'Intermediate' : 'Expert'}
                </div>
              </div>
            )}
          </button>
        ))}
      </div>
      
      {/* Current mode info */}
      <div className="mt-4 text-center">
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Current mode: <span className="font-semibold text-blue-600 dark:text-blue-400">
            {modes.find(m => m.id === currentMode)?.name}
          </span>
        </p>
      </div>
    </div>
  );
};

export default ModeSelector;
