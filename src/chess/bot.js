/* The chess bot. It searches several moves ahead (alpha-beta search) and thinks
   for a fixed time. Change LEVEL to make it stronger or weaker. */

export const LEVEL = {
  time: 1200, // thinking time in milliseconds (bigger = stronger)
  depth: 32,  // most half-moves it may look ahead (try 2, 3 or 4 for an easy bot)
};

/* ---------- board: 0x88 layout, square 0 is a8 ---------- */
const PAWN = 1, KNIGHT = 2, BISHOP = 3, ROOK = 4, QUEEN = 5, KING = 6;
const WHITE = 0, BLACK = 8;
const LETTERS = ' pnbrqk';
const KNIGHT_STEPS = [-33, -31, -18, -14, 14, 18, 31, 33];
const LINES = [-16, -1, 1, 16];
const DIAGONALS = [-17, -15, 15, 17];
const ALL = [...LINES, ...DIAGONALS];
const EP = 1, CASTLE = 2, DOUBLE = 4;

// castling rights that survive a move from or to each square
const KEEP = new Array(128).fill(15);
KEEP[0] = 7; KEEP[4] = 3; KEEP[7] = 11; KEEP[112] = 13; KEEP[116] = 12; KEEP[119] = 14;

// random numbers that give every position its own fingerprint
let seed = 2463534242;
const rand = () => { seed ^= seed << 13; seed >>>= 0; seed ^= seed >>> 17; seed ^= seed << 5; return (seed >>>= 0); };
const table = (n) => Array.from({ length: n }, rand);
const Z1 = table(16 * 128), Z2 = table(16 * 128), ZC1 = table(16), ZC2 = table(16), ZE1 = table(129), ZE2 = table(129);
const ZT1 = rand(), ZT2 = rand();

const board = new Int8Array(128);
let side, castling, ep, halfmove, key, lock;
const king = { [WHITE]: 0, [BLACK]: 0 };
const past = []; // fingerprints of earlier positions, to see repetitions

const name = (s) => 'abcdefgh'[s & 7] + (8 - (s >> 4));
const index = (text) => (8 - Number(text[1])) * 16 + 'abcdefgh'.indexOf(text[0]);

function toggle(piece, square) { const i = piece * 128 + square; key ^= Z1[i]; lock ^= Z2[i]; }

export function load(fen) {
  const [rows, turn, rights, passant, half] = fen.split(' ');
  board.fill(0);
  key = 0; lock = 0; past.length = 0;
  rows.split('/').forEach((row, r) => {
    let f = 0;
    for (const c of row) {
      if (c >= '1' && c <= '8') { f += Number(c); continue; }
      const type = LETTERS.indexOf(c.toLowerCase());
      const piece = type | (c === c.toLowerCase() ? BLACK : WHITE);
      board[r * 16 + f] = piece;
      if (type === KING) king[piece & 8] = r * 16 + f;
      toggle(piece, r * 16 + f);
      f++;
    }
  });
  side = turn === 'w' ? WHITE : BLACK;
  castling = (rights.includes('K') ? 1 : 0) | (rights.includes('Q') ? 2 : 0) | (rights.includes('k') ? 4 : 0) | (rights.includes('q') ? 8 : 0);
  ep = passant === '-' ? -1 : index(passant);
  halfmove = Number(half) || 0;
  key ^= ZC1[castling] ^ ZE1[ep + 1]; lock ^= ZC2[castling] ^ ZE2[ep + 1];
  if (side) { key ^= ZT1; lock ^= ZT2; }
}

function attacked(square, by) {
  const pawnFrom = by === WHITE ? [15, 17] : [-15, -17];
  for (const d of pawnFrom) if (!((square + d) & 0x88) && board[square + d] === (PAWN | by)) return true;
  for (const d of KNIGHT_STEPS) if (!((square + d) & 0x88) && board[square + d] === (KNIGHT | by)) return true;
  for (const d of ALL) {
    const diagonal = d !== -16 && d !== -1 && d !== 1 && d !== 16;
    for (let s = square + d, n = 1; !(s & 0x88); s += d, n++) {
      const p = board[s];
      if (!p) continue;
      if ((p & 8) === by) {
        const t = p & 7;
        if (t === QUEEN || t === (diagonal ? BISHOP : ROOK) || (t === KING && n === 1)) return true;
      }
      break;
    }
  }
  return false;
}
const inCheck = () => attacked(king[side], side ^ 8);

/* a move is one number: from, to, promotion piece and a flag */
const pack = (from, to, promo = 0, flag = 0) => from | (to << 7) | (promo << 14) | (flag << 17);

function generate(noisyOnly) {
  const list = [];
  const forward = side === WHITE ? -16 : 16;
  for (let from = 0; from < 128; from++) {
    if (from & 0x88) { from += 7; continue; }
    const piece = board[from];
    if (!piece || (piece & 8) !== side) continue;
    const type = piece & 7;

    if (type === PAWN) {
      const one = from + forward;
      const last = (one >> 4) === (side === WHITE ? 0 : 7);
      const add = (to, flag) => {
        if (last) for (const p of noisyOnly ? [QUEEN] : [QUEEN, ROOK, BISHOP, KNIGHT]) list.push(pack(from, to, p, flag));
        else list.push(pack(from, to, 0, flag));
      };
      if (!board[one]) {
        if (!noisyOnly || last) add(one, 0);
        const start = (from >> 4) === (side === WHITE ? 6 : 1);
        if (!noisyOnly && start && !board[one + forward]) list.push(pack(from, one + forward, 0, DOUBLE));
      }
      for (const to of [one - 1, one + 1]) {
        if (to & 0x88) continue;
        if (board[to] && (board[to] & 8) !== side) add(to, 0);
        else if (to === ep) list.push(pack(from, to, 0, EP));
      }
      continue;
    }

    const steps = type === KNIGHT ? KNIGHT_STEPS : type === BISHOP ? DIAGONALS : type === ROOK ? LINES : ALL;
    const slides = type === BISHOP || type === ROOK || type === QUEEN;
    for (const d of steps) {
      for (let to = from + d; !(to & 0x88); to += d) {
        const target = board[to];
        if (target) { if ((target & 8) !== side) list.push(pack(from, to)); break; }
        if (!noisyOnly) list.push(pack(from, to));
        if (!slides) break;
      }
    }

    if (type === KING && !noisyOnly) {
      const home = side === WHITE ? 116 : 4;
      const bits = side === WHITE ? [1, 2] : [4, 8];
      const enemy = side ^ 8;
      if (from === home && castling & (bits[0] | bits[1]) && !attacked(home, enemy)) {
        if (castling & bits[0] && !board[home + 1] && !board[home + 2] && board[home + 3] === (ROOK | side)
          && !attacked(home + 1, enemy)) list.push(pack(home, home + 2, 0, CASTLE));
        if (castling & bits[1] && !board[home - 1] && !board[home - 2] && !board[home - 3] && board[home - 4] === (ROOK | side)
          && !attacked(home - 1, enemy)) list.push(pack(home, home - 2, 0, CASTLE));
      }
    }
  }
  return list;
}

const undo = [];

/* plays the move and returns false (and takes it back) if it leaves our king in check */
function make(move) {
  const from = move & 127, to = (move >> 7) & 127, promo = (move >> 14) & 7, flag = move >> 17;
  const piece = board[from];
  const capturedAt = flag === EP ? to + (side === WHITE ? 16 : -16) : to;
  const captured = board[capturedAt];
  undo.push({ move, piece, captured, capturedAt, castling, ep, halfmove, key, lock });
  past.push(key);

  key ^= ZC1[castling] ^ ZE1[ep + 1]; lock ^= ZC2[castling] ^ ZE2[ep + 1];
  if (captured) { board[capturedAt] = 0; toggle(captured, capturedAt); }
  board[from] = 0; toggle(piece, from);
  const placed = promo ? promo | side : piece;
  board[to] = placed; toggle(placed, to);
  if ((piece & 7) === KING) king[side] = to;
  if (flag === CASTLE) {
    const [a, b] = to > from ? [from + 3, from + 1] : [from - 4, from - 1];
    const rook = board[a];
    board[a] = 0; board[b] = rook; toggle(rook, a); toggle(rook, b);
  }
  castling &= KEEP[from] & KEEP[to];
  // remember en passant only when an enemy pawn is really able to use it
  ep = flag === DOUBLE && [to - 1, to + 1].some((s) => !(s & 0x88) && board[s] === (PAWN | (side ^ 8))) ? (from + to) >> 1 : -1;
  halfmove = captured || (piece & 7) === PAWN ? 0 : halfmove + 1;
  key ^= ZC1[castling] ^ ZE1[ep + 1] ^ ZT1; lock ^= ZC2[castling] ^ ZE2[ep + 1] ^ ZT2;

  const mover = side;
  side ^= 8;
  if (attacked(king[mover], side)) { unmake(); return false; }
  return true;
}

function unmake() {
  const u = undo.pop();
  past.pop();
  const from = u.move & 127, to = (u.move >> 7) & 127, flag = u.move >> 17;
  side ^= 8;
  board[to] = 0;
  board[from] = u.piece;
  if (u.captured) board[u.capturedAt] = u.captured;
  if ((u.piece & 7) === KING) king[side] = from;
  if (flag === CASTLE) {
    const [a, b] = to > from ? [from + 3, from + 1] : [from - 4, from - 1];
    board[a] = board[b]; board[b] = 0;
  }
  ({ castling, ep, halfmove, key, lock } = u);
}

/* ---------- judging a position ---------- */
const VALUE = [0, 100, 320, 330, 500, 900, 0];
// how good each square is, seen from white (a8 first)
const rows = (text) => text.trim().split(/\s+/).map(Number);
const SQUARES = [
  null,
  rows(`0 0 0 0 0 0 0 0  60 60 60 60 60 60 60 60  15 15 25 35 35 25 15 15  5 5 10 27 27 10 5 5
        0 0 0 22 22 0 0 0  5 -5 -8 2 2 -8 -5 5  5 10 10 -22 -22 10 10 5  0 0 0 0 0 0 0 0`),
  rows(`-50 -40 -30 -30 -30 -30 -40 -50  -40 -20 0 0 0 0 -20 -40  -30 0 12 16 16 12 0 -30  -30 5 16 22 22 16 5 -30
        -30 0 16 22 22 16 0 -30  -30 5 12 16 16 12 5 -30  -40 -20 0 5 5 0 -20 -40  -50 -40 -30 -30 -30 -30 -40 -50`),
  rows(`-20 -10 -10 -10 -10 -10 -10 -20  -10 0 0 0 0 0 0 -10  -10 0 5 10 10 5 0 -10  -10 5 5 10 10 5 5 -10
        -10 0 10 10 10 10 0 -10  -10 10 10 10 10 10 10 -10  -10 8 0 0 0 0 8 -10  -20 -10 -12 -10 -10 -12 -10 -20`),
  rows(`0 0 0 0 0 0 0 0  10 15 15 15 15 15 15 10  -5 0 0 0 0 0 0 -5  -5 0 0 0 0 0 0 -5
        -5 0 0 0 0 0 0 -5  -5 0 0 0 0 0 0 -5  -5 0 0 0 0 0 0 -5  0 0 2 8 8 4 0 0`),
  rows(`-20 -10 -10 -5 -5 -10 -10 -20  -10 0 0 0 0 0 0 -10  -10 0 5 5 5 5 0 -10  -5 0 5 5 5 5 0 -5
        0 0 5 5 5 5 0 -5  -10 5 5 5 5 5 0 -10  -10 0 5 0 0 0 0 -10  -20 -10 -10 -5 -5 -10 -10 -20`),
  rows(`-30 -40 -40 -50 -50 -40 -40 -30  -30 -40 -40 -50 -50 -40 -40 -30  -30 -40 -40 -50 -50 -40 -40 -30  -30 -40 -40 -50 -50 -40 -40 -30
        -20 -30 -30 -40 -40 -30 -30 -20  -10 -20 -20 -20 -20 -20 -20 -10  20 20 -5 -5 -5 -5 20 20  20 35 10 0 0 10 35 20`),
];
const KING_ENDGAME = rows(`-50 -40 -30 -20 -20 -30 -40 -50  -30 -20 -10 0 0 -10 -20 -30  -30 -10 20 30 30 20 -10 -30  -30 -10 30 40 40 30 -10 -30
        -30 -10 30 40 40 30 -10 -30  -30 -10 20 30 30 20 -10 -30  -30 -30 0 0 0 0 -30 -30  -50 -30 -30 -30 -30 -30 -30 -50`);
const PHASE = [0, 0, 1, 1, 2, 4, 0];
const PASSED = [0, 10, 15, 25, 45, 75, 120, 0];

function evaluate() {
  let mg = 0, eg = 0, phase = 0;
  const pawns = [[], []];
  const bishops = [0, 0];
  const rooks = [];
  for (let s = 0; s < 128; s++) {
    if (s & 0x88) { s += 7; continue; }
    const p = board[s];
    if (!p) continue;
    const type = p & 7, black = p >> 3, sign = black ? -1 : 1;
    const i = (black ? 7 - (s >> 4) : s >> 4) * 8 + (s & 7);
    const score = VALUE[type] + SQUARES[type][i];
    mg += sign * score;
    eg += sign * (type === KING ? KING_ENDGAME[i] : score);
    phase += PHASE[type];
    if (type === PAWN) pawns[black].push(s);
    if (type === BISHOP) bishops[black]++;
    if (type === ROOK) rooks.push(s);
    if (type === KNIGHT || type === BISHOP || type === ROOK || type === QUEEN) {
      let free = 0;
      for (const d of type === KNIGHT ? KNIGHT_STEPS : type === BISHOP ? DIAGONALS : type === ROOK ? LINES : ALL) {
        for (let t = s + d; !(t & 0x88); t += d) {
          if (!board[t] || (board[t] & 8) !== (p & 8)) free++;
          if (board[t] || type === KNIGHT) break;
        }
      }
      const move = sign * free * (type === QUEEN ? 1 : 3);
      mg += move; eg += move;
    }
    if (type === KING) {
      const ahead = s + (black ? 16 : -16);
      let shield = 0;
      for (const t of [ahead - 1, ahead, ahead + 1]) if (!(t & 0x88) && board[t] === (PAWN | (p & 8))) shield++;
      mg += sign * shield * 12;
    }
  }
  for (const black of [0, 1]) {
    const sign = black ? -1 : 1;
    if (bishops[black] > 1) { mg += sign * 30; eg += sign * 45; }
    for (const s of pawns[black]) {
      const file = s & 7, rank = s >> 4;
      const own = pawns[black], other = pawns[1 - black];
      if (own.some((o) => o !== s && (o & 7) === file)) { mg -= sign * 8; eg -= sign * 12; }
      if (!own.some((o) => Math.abs((o & 7) - file) === 1)) { mg -= sign * 12; eg -= sign * 12; }
      const passed = !other.some((o) => Math.abs((o & 7) - file) <= 1 && (black ? (o >> 4) > rank : (o >> 4) < rank));
      if (passed) { const bonus = PASSED[black ? rank : 7 - rank]; mg += sign * bonus * 0.5; eg += sign * bonus; }
    }
  }
  for (const s of rooks) {
    const black = board[s] >> 3, file = s & 7;
    if (!pawns[black].some((o) => (o & 7) === file)) { const bonus = black ? -18 : 18; mg += bonus; eg += bonus / 2; }
  }
  phase = Math.min(phase, 24);
  const total = Math.round((mg * phase + eg * (24 - phase)) / 24);
  return (side === WHITE ? total : -total) + 10;
}

/* ---------- search ---------- */
const MATE = 100000;
const memory = new Map(); // positions already searched
let deadline = 0, nodes = 0, stopped = false;
let history, killers;

function order(list, best, ply) {
  const score = (m) => {
    if (m === best) return 1e9;
    const to = (m >> 7) & 127, victim = m >> 17 === EP ? PAWN : board[to] & 7;
    if (victim || (m >> 14) & 7) return 1e7 + VALUE[victim] * 10 - VALUE[board[m & 127] & 7] / 10 + VALUE[(m >> 14) & 7];
    if (killers[ply]?.includes(m)) return 1e6;
    return history[(m & 127) * 128 + to];
  };
  return list.map((m) => [score(m), m]).sort((a, b) => b[0] - a[0]).map((x) => x[1]);
}

function outOfTime() {
  if (!stopped && (++nodes & 1023) === 0 && Date.now() > deadline) stopped = true;
  return stopped;
}

/* only captures, so a trade is finished before the position is judged */
function quiet(alpha, beta, ply) {
  if (outOfTime()) return 0;
  const stand = evaluate();
  if (stand >= beta || ply > 60) return stand;
  if (stand > alpha) alpha = stand;
  let best = stand;
  for (const move of order(generate(true), 0, ply)) {
    const victim = VALUE[board[(move >> 7) & 127] & 7] || 100;
    if (stand + victim + 200 < alpha && !((move >> 14) & 7)) continue;
    if (!make(move)) continue;
    const score = -quiet(-beta, -alpha, ply + 1);
    unmake();
    if (score > best) best = score;
    if (score > alpha) alpha = score;
    if (alpha >= beta) break;
  }
  return best;
}

const repeated = () => {
  for (let i = past.length - 2; i >= 0 && i >= past.length - halfmove; i -= 2) if (past[i] === key) return true;
  return false;
};

function search(depth, alpha, beta, ply, allowNull) {
  if (ply && (halfmove >= 100 || repeated())) return 0;
  const check = inCheck();
  if (check) depth++; // look further when the king is attacked
  if (depth <= 0) return quiet(alpha, beta, ply);
  if (outOfTime()) return 0;

  const seen = memory.get(key);
  if (ply && seen && seen.lock === lock && seen.depth >= depth) {
    let s = seen.score;
    if (s > MATE - 1000) s -= ply; else if (s < -MATE + 1000) s += ply;
    if (seen.type === 0 || (seen.type === 1 && s >= beta) || (seen.type === 2 && s <= alpha)) return s;
  }

  // if we are still winning after passing our turn, this line needs less work
  if (allowNull && !check && depth >= 3 && ply && beta < MATE - 1000 && evaluate() >= beta
    && board.some((p) => p && (p & 8) === side && (p & 7) > PAWN && (p & 7) < KING)) {
    const saved = { ep, key, lock, halfmove };
    past.push(key);
    key ^= ZE1[ep + 1] ^ ZE1[0] ^ ZT1; lock ^= ZE2[ep + 1] ^ ZE2[0] ^ ZT2;
    ep = -1; halfmove = 0; side ^= 8;
    const score = -search(depth - 3, -beta, -beta + 1, ply + 1, false);
    side ^= 8; past.pop();
    ({ ep, key, lock, halfmove } = saved);
    if (stopped) return 0;
    if (score >= beta) return beta;
  }

  let best = -Infinity, bestMove = 0, legal = 0;
  const start = alpha;
  for (const move of order(generate(false), seen && seen.lock === lock ? seen.move : 0, ply)) {
    const to = (move >> 7) & 127;
    const calm = !board[to] && !((move >> 14) & 7) && move >> 17 !== EP;
    if (!make(move)) continue;
    legal++;
    let score;
    if (legal === 1) score = -search(depth - 1, -beta, -alpha, ply + 1, true);
    else {
      const less = calm && !check && depth >= 3 && legal > 4 && !inCheck() ? (legal > 12 ? 2 : 1) : 0;
      score = -search(depth - 1 - less, -alpha - 1, -alpha, ply + 1, true);
      if (score > alpha && (less || score < beta)) score = -search(depth - 1, -beta, -alpha, ply + 1, true);
    }
    unmake();
    if (stopped) return 0;
    if (score > best) { best = score; bestMove = move; }
    if (score > alpha) alpha = score;
    if (alpha >= beta) {
      if (calm) {
        killers[ply] = [move, killers[ply]?.[0]];
        history[(move & 127) * 128 + to] += depth * depth;
      }
      break;
    }
  }
  if (!legal) return check ? -MATE + ply : 0; // checkmate or stalemate

  let stored = best;
  if (stored > MATE - 1000) stored += ply; else if (stored < -MATE + 1000) stored -= ply;
  if (memory.size > 400000) memory.clear();
  memory.set(key, { lock, depth, score: stored, move: bestMove, type: best >= beta ? 1 : best > start ? 0 : 2 });
  return best;
}

const text = (m) => ({
  from: name(m & 127),
  to: name((m >> 7) & 127),
  promotion: (m >> 14) & 7 ? LETTERS[(m >> 14) & 7] : undefined,
});
const legalMoves = () => generate(false).filter((m) => (make(m) ? (unmake(), true) : false));

/* returns the move the bot wants to play, or null if the game is over */
export function chooseMove(fen, played = [], level = LEVEL) {
  // replay the game so the bot knows which positions already happened
  load('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1');
  for (const lan of played) {
    const move = legalMoves().find((m) => { const t = text(m); return t.from + t.to + (t.promotion || '') === lan; });
    if (move === undefined) break;
    make(move);
  }
  const replayed = past.slice();
  const expected = (load(fen), key);
  past.push(...replayed);
  key = expected;
  undo.length = 0;

  let moves = legalMoves();
  if (!moves.length) return null;
  memory.clear();
  history = new Array(128 * 128).fill(0);
  killers = [];
  deadline = Date.now() + level.time;
  nodes = 0;
  stopped = false;

  let best = moves[0];
  for (let depth = 1; depth <= level.depth; depth++) {
    let alpha = -Infinity, found = 0;
    for (const move of order(moves, best, 0)) {
      make(move);
      let score;
      if (!found) score = -search(depth - 1, -Infinity, -alpha, 1, true);
      else {
        score = -search(depth - 1, -alpha - 1, -alpha, 1, true);
        if (score > alpha) score = -search(depth - 1, -Infinity, -alpha, 1, true);
      }
      unmake();
      if (stopped) break;
      if (score > alpha) { alpha = score; found = move; }
    }
    if (found) best = found;
    if (stopped || Math.abs(alpha) > MATE - 1000 || moves.length === 1 || Date.now() > deadline - level.time / 2) break;
  }
  return text(best);
}

/* counts all positions to a given depth; only used to test the move rules */
export function perft(depth) {
  if (!depth) return 1;
  let count = 0;
  for (const move of generate(false)) {
    if (!make(move)) continue;
    count += perft(depth - 1);
    unmake();
  }
  return count;
}
