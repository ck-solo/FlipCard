import { useGame } from "../Context/GameContext";

export default function HUD() {
  const { moves, score, startGame, resetGame } = useGame();

  return (
    <div className="flex justify-center flex-wrap gap-4 mt-6 text-blue-200">

      <div className="hud">Moves: {moves}</div>
      <div className="hud">Score: {score}</div>

      <button
        onClick={startGame}
        className="px-5 py-2 rounded-lg bg-linear-to-r
        from-cyan-500 to-blue-700 hover:scale-105 duration-200"
      >
        Start 🚀
      </button>

      <button
        onClick={resetGame}
        className="px-5 py-2 rounded-lg bg-linear-to-r
        from-indigo-600 to-blue-900 hover:scale-105 duration-200"
      >
        Reset
      </button>
    </div>
  );
}
