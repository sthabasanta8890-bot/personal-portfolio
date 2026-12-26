/* A small chess bot: looks one move ahead plus the captures that follow,
   then adds some human-like carelessness. Tune LEVEL to make it stronger or weaker. */
import { Chess } from 'chess.js';

export const LEVEL = {
  noise: 18,     // random error in its judgement, in centipawns (bigger = weaker)
  blunder: 0.012,// chance it does not check your reply (bigger = weaker)
};

const VALUE = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 0 };

function evaluate(game) {
  let score = 0; // from white's side
  const board = game.board();
  for (let r = 0; r < 8; r++) {
    for (let f = 0; f < 8; f++) {
      const piece = board[r][f];
      if (!piece) continue;
      const centre = 6 - Math.abs(3.5 - r) - Math.abs(3.5 - f); // 0 (corner) to 5 (middle)
      const forward = piece.color === 'w' ? 6 - r : r - 1;
      let bonus = 0;
      if (piece.type === 'p') bonus = forward * 6 + (centre > 3 ? 15 : 0);
      else if (piece.type === 'n' || piece.type === 'b') bonus = centre * 8;
      else if (piece.type === 'q') bonus = centre * 2;
      else if (piece.type === 'k') bonus = forward > 0 ? -forward * 15 : 0;
      const value = VALUE[piece.type] + bonus;
      score += piece.color === 'w' ? value : -value;
    }
  }
  return game.turn() === 'w' ? score : -score;
}

/* keep following captures so the bot does not stop in the middle of a trade */
function quiet(game, alpha, beta, depth) {
  const stand = evaluate(game);
  if (depth === 0 || stand >= beta) return stand;
  let best = stand;
  if (stand > alpha) alpha = stand;
  const captures = game.moves({ verbose: true }).filter((m) => m.captured);
  captures.sort((a, b) => VALUE[b.captured] - VALUE[a.captured] || VALUE[a.piece] - VALUE[b.piece]);
  for (const move of captures) {
    game.move(move);
    const score = -quiet(game, -beta, -alpha, depth - 1);
    game.undo();
    if (score > best) best = score;
    if (score > alpha) alpha = score;
    if (alpha >= beta) break;
  }
  return best;
}

const random = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random());

/* returns the move the bot wants to play, or null if the game is over */
export function chooseMove(fen, history = [], level = LEVEL) {
  const game = new Chess(fen);
  const moves = game.moves({ verbose: true });
  const careless = Math.random() < level.blunder;
  let best = null;
  let bestScore = -Infinity;

  for (const move of moves) {
    game.move(move);
    let score;
    if (game.isCheckmate()) score = 100000;
    else if (game.isStalemate() || game.isInsufficientMaterial()) score = 0;
    else score = careless ? -evaluate(game) : -quiet(game, -Infinity, Infinity, 4);
    game.undo();

    if (move.flags.includes('k') || move.flags.includes('q')) score += 50; // likes to castle
    if (move.promotion && move.promotion !== 'q') score -= 500;
    if (history.slice(-8).includes(move.lan)) score -= 40; // avoid going back and forth
    score += random() * level.noise;

    if (score > bestScore) { bestScore = score; best = move; }
  }
  return best;
}
