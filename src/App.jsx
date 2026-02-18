import { GameProvider, useGame } from "./Context/GameContext";
import Gameboard from "./Components/Gameboard";
import HUD from "./Components/HUD";
import ResultPopup from "./Components/ResultPopup";

function Layout() {
  const { theme } = useGame();

  const bg =
    theme === "sunset"
      ? "bg-gradient-to-br from-orange-400 via-pink-500 to-purple-600"
      : "bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-700";

  return (
    <div className={`min-h-screen ${bg} p-6 text-center`}>
      <h1 className="text-4xl font-bold text-white">
        Memory Flip Game 🧠
      </h1>

      <HUD />
      <Gameboard />
      <ResultPopup />
    </div>
  );
}

export default function App() {
  return (
    <GameProvider>
      <Layout />
    </GameProvider>
  );
}
