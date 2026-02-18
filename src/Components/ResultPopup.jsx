import { useGame } from "../Context/GameContext";

export default function ResultPopup() {
  const { finished, score, moves, time, startGame } = useGame();

  if (!finished) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
      <div className="bg-linear-to-br from-pink-400 to-purple-600 p-8 rounded-2xl text-white text-center animate-bounce">
        <h2 className="text-3xl mb-4">🎉 Game Finished!</h2>
        <p>Score: {score}</p>
        <p>Moves: {moves}</p>
        <p>Time: {time}s</p>

        <button
          onClick={startGame}
          className="mt-4 px-6 py-2 bg-white text-purple-600 rounded-lg"
        >
          Play Again
        </button>
      </div>
    </div>
  );
}
