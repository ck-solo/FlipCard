import { createContext, useContext, useEffect, useState } from "react";
import { cardsData } from "../data/cards";

const GameContext = createContext();
export const useGame = () => useContext(GameContext);

const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5);

export const GameProvider = ({ children }) => {
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [moves, setMoves] = useState(0);
  const [score, setScore] = useState(0);
  const [started, setStarted] = useState(false);
  const [lock, setLock] = useState(false);
  const [finished, setFinished] = useState(false);

 
  const startGame = () => {
    setCards(shuffle(cardsData));
    setFlipped([]);
    setMatched([]);
    setMoves(0);
    setScore(0);
    setFinished(false)
    setStarted(true);
  };

  const resetGame = () => {
    setStarted(false);
    setCards([]);
  };
 
  const flipCard = (card) => {
    if (!started || lock) return;
    if (flipped.find((c) => c.id === card.id)) return;
    if (flipped.length === 2) return;

    setFlipped((p) => [...p, card]);
  };
 
  useEffect(() => {
    if (flipped.length !== 2) return;

    setLock(true);
    setMoves((m) => m + 1);

    const [a, b] = flipped;

    if (a.value === b.value) {
      setMatched((m) => [...m, a.value]);
      setScore((s) => s + 50);  
      setFlipped([]);
      setLock(false);
    } else {
      setTimeout(() => {
        setFlipped([]);
        setLock(false);
      }, 800);
    }
  }, [flipped]);

  useEffect(() => {
  if (!cards.length) return;
 
  const totalPairs = cardsData.length / 2;

  if (matched.length === totalPairs) {
    setFinished(true);
    setStarted(false);
  }
}, [matched, cards]);

  return (
    <GameContext.Provider
      value={{
        cards,
        flipped,
        matched,
        flipCard,
        startGame,
        resetGame,
        moves,
        score, 
        started,
         finished,
      }}
    >
      {children}
    </GameContext.Provider>
  );
};
