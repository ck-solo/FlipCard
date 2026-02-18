const emojis = [
  "🍎","🐶","🚗","⚽","🎧","🍕","🐱","🌈","🔥","🎮","⛈️","⚡",
  "🚀","🎲","🍩","🦄","🌙","⭐","🎸","🏀","🍔","🎯","⛈️","⚡"
];

export const cardsData = [...emojis, ...emojis].map((v, i) => ({
  id: i + 1,
  value: v,
}));
