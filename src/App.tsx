import { useState, useEffect } from 'react';
import Board from './components/Board';
import ModeSelector from './components/ModeSelector';
import { GameState, ScoreBoard, GameMode, Difficulty } from './types/game';
import { createInitialGameState, makeMove, getGameStatus } from './utils/gameLogic';
import { getAIMoveWithDelay } from './utils/ai';

function App() {
  const [gameState, setGameState] = useState<GameState>(createInitialGameState('friend'));
  const [currentMode, setCurrentMode] = useState<GameMode>('friend');
  const [scoreBoard, setScoreBoard] = useState<ScoreBoard>({
    friend: { playerX: 0, playerO: 0, draws: 0 },
    easy: { player: 0, ai: 0, draws: 0 },
    medium: { player: 0, ai: 0, draws: 0 },
    impossible: { player: 0, ai: 0, draws: 0 },
  });
  const [isAIThinking, setIsAIThinking] = useState(false);

  // Handle AI moves
  useEffect(() => {
    const handleAIMove = async () => {
      if (gameState.isAITurn && !gameState.isGameOver && !isAIThinking) {
        setIsAIThinking(true);

        try {
          const difficulty = currentMode as Difficulty;
          const aiMove = await getAIMoveWithDelay(gameState.board, difficulty, 'O', 800);

          if (aiMove.index !== -1) {
            const newGameState = makeMove(gameState, aiMove.index);
            setGameState(newGameState);

            // Update scoreboard when AI game ends
            if (newGameState.isGameOver && !gameState.isGameOver) {
              updateScoreboardForAI(newGameState, currentMode);
            }
          }
        } catch (error) {
          console.error('AI move error:', error);
        } finally {
          setIsAIThinking(false);
        }
      }
    };

    handleAIMove();
  }, [gameState.isAITurn, gameState.isGameOver, currentMode, isAIThinking]);

  const updateScoreboardForAI = (newGameState: GameState, mode: GameMode) => {
    if (mode === 'friend') return;

    setScoreBoard(prev => {
      const modeScore = { ...prev[mode] };

      if (newGameState.winner === 'X') {
        modeScore.player += 1;
      } else if (newGameState.winner === 'O') {
        modeScore.ai += 1;
      } else if (newGameState.isDraw) {
        modeScore.draws += 1;
      }

      return { ...prev, [mode]: modeScore };
    });
  };

  const handleSquareClick = (index: number) => {
    // Don't allow moves during AI thinking or if it's AI's turn
    if (isAIThinking || gameState.isAITurn) return;

    const newGameState = makeMove(gameState, index);
    setGameState(newGameState);

    // Update scoreboard when game ends
    if (newGameState.isGameOver && !gameState.isGameOver) {
      if (currentMode === 'friend') {
        updateScoreboardForFriend(newGameState);
      } else {
        updateScoreboardForAI(newGameState, currentMode);
      }
    }
  };

  const updateScoreboardForFriend = (newGameState: GameState) => {
    setScoreBoard(prev => {
      const friendScore = { ...prev.friend };

      if (newGameState.winner === 'X') {
        friendScore.playerX += 1;
      } else if (newGameState.winner === 'O') {
        friendScore.playerO += 1;
      } else if (newGameState.isDraw) {
        friendScore.draws += 1;
      }

      return { ...prev, friend: friendScore };
    });
  };

  const handleModeChange = (mode: GameMode) => {
    setCurrentMode(mode);
    setGameState(createInitialGameState(mode));
    setIsAIThinking(false);
  };

  const resetGame = () => {
    setGameState(createInitialGameState(currentMode));
    setIsAIThinking(false);
  };

  const resetScoreboard = () => {
    setScoreBoard({
      friend: { playerX: 0, playerO: 0, draws: 0 },
      easy: { player: 0, ai: 0, draws: 0 },
      medium: { player: 0, ai: 0, draws: 0 },
      impossible: { player: 0, ai: 0, draws: 0 },
    });
  };

  const getStatusMessage = () => {
    if (isAIThinking) {
      return '🤖 AI is thinking...';
    }
    return getGameStatus(gameState);
  };

  const statusMessage = getStatusMessage();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 py-8 px-4 transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-800 dark:text-white mb-4">
            Tic-Toe-SIS
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            A modern Tic-Tac-Toe game with AI opponents
          </p>
        </div>

        {/* Mode Selection */}
        <ModeSelector
          currentMode={currentMode}
          onModeChange={handleModeChange}
          disabled={isAIThinking}
        />

        {/* Controls */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          <button
            onClick={resetGame}
            disabled={isAIThinking}
            className="px-6 py-2 bg-blue-500 hover:bg-blue-600 disabled:bg-blue-300 disabled:cursor-not-allowed text-white rounded-lg transition-colors duration-200 font-semibold"
          >
            🔄 New Game
          </button>
          <button
            onClick={resetScoreboard}
            disabled={isAIThinking}
            className="px-4 py-2 bg-red-500 hover:bg-red-600 disabled:bg-red-300 disabled:cursor-not-allowed text-white rounded-lg transition-colors duration-200 font-semibold"
          >
            🗑️ Reset Score
          </button>
        </div>

        {/* Game Status */}
        <div className="text-center mb-8">
          <div className="inline-block px-6 py-3 bg-white dark:bg-gray-800 rounded-lg shadow-lg">
            <p className="text-xl md:text-2xl font-semibold text-gray-800 dark:text-white">
              {statusMessage}
            </p>
            {currentMode !== 'friend' && (
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                You are X • AI is O
              </p>
            )}
          </div>
        </div>

        {/* Game Board */}
        <div className="flex justify-center mb-8">
          <Board
            board={gameState.board}
            onSquareClick={handleSquareClick}
            winningLine={gameState.winningLine}
            disabled={isAIThinking || gameState.isAITurn}
          />
        </div>

        {/* Scoreboard */}
        <div className="max-w-md mx-auto">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold text-center text-gray-800 dark:text-white mb-4">
              📊 Scoreboard - {currentMode === 'friend' ? 'Friend Mode' : `${currentMode.charAt(0).toUpperCase() + currentMode.slice(1)} Bot`}
            </h2>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="p-3 bg-blue-50 dark:bg-blue-900 rounded-lg">
                <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                  {currentMode === 'friend' ? scoreBoard.friend.playerX : scoreBoard[currentMode].player}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  {currentMode === 'friend' ? 'Player X' : 'You (X)'}
                </div>
              </div>
              <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div className="text-2xl font-bold text-gray-600 dark:text-gray-400">
                  {currentMode === 'friend' ? scoreBoard.friend.draws : scoreBoard[currentMode].draws}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  Draws
                </div>
              </div>
              <div className="p-3 bg-red-50 dark:bg-red-900 rounded-lg">
                <div className="text-2xl font-bold text-red-600 dark:text-red-400">
                  {currentMode === 'friend' ? scoreBoard.friend.playerO : scoreBoard[currentMode].ai}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  {currentMode === 'friend' ? 'Player O' : 'AI (O)'}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-gray-500 dark:text-gray-400">
          <p>Built with React, TypeScript, Vite & Tailwind CSS</p>
          <p className="text-sm mt-2">
            {currentMode !== 'friend' && `Playing against ${currentMode.charAt(0).toUpperCase() + currentMode.slice(1)} AI`}
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
