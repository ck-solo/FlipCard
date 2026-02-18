import { useGame } from "../context/GameContext";

export default function Card({ card }) {
  const { flipCard, flipped, matched } = useGame();

  const open =
    flipped.find((c) => c.id === card.id) ||
    matched.includes(card.value);

  return (
    <div
      onClick={() => flipCard(card)}
      className="perspective w-28 h-30 cursor-pointer"
    >
      <div
        className={`relative w-full h-full duration-500 transform-style ${
          open ? "rotate-y-180" : ""
        }`}
      > 
        <div className="absolute w-full h-full backface-hidden rounded-xl
        bg-linear-to-br from-blue-950 to-indigo-900
        border border-blue-400/20
        shadow-lg shadow-blue-900
        flex items-center justify-center text-blue-400 text-xl">
          ✦
        </div>
 
        <div className="absolute w-full h-full rotate-y-180 backface-hidden
        rounded-xl bg-linear-to-br from-cyan-400 to-blue-500
        flex items-center justify-center text-3xl">
          {card.value}
        </div>
      </div>
    </div>
  );
}
