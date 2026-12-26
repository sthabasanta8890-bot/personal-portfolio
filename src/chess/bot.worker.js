/* runs the bot in the background so the page does not freeze while it thinks */
import { chooseMove } from './bot.js';

self.onmessage = ({ data }) => {
  const move = chooseMove(data.fen, data.history);
  self.postMessage({ fen: data.fen, move: move && { from: move.from, to: move.to, promotion: move.promotion } });
};
