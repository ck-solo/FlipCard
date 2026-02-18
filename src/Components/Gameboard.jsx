import { useGame } from "../context/GameContext";
import Card from "./Card";

export default function GameBoard() {
  const { cards, started } = useGame();

  if (!started)
    return (
      <p className="text-blue-200 text-4xl
       mt-10">
        Start the cosmic mission 🚀
      </p>
    );

  return (
    <div className="grid grid-cols-6 gap-2 justify-center mt-8">
      {cards.map((c) => (
        <Card key={c.id} card={c} />
      ))}
    </div>
  );
}
