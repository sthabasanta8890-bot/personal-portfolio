import { useEffect, useMemo, useRef, useState } from 'react';
import { Chess as Game } from 'chess.js';

const FILES = 'abcdefgh'.split('');
const NAMES = { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' };
const VALUE = { q: 0, r: 1, b: 2, n: 3, p: 4 };
export const PieceIcon = ({ color, type, className, style }) => (
  <svg viewBox="0 0 40 40" aria-hidden="true" className={className} style={style}><use href={`pieces.svg#${color}${type}`} /></svg>
);

const column = (square) => FILES.indexOf(square[0]);
const row = (square) => 8 - Number(square[1]);

/* every piece keeps the same id for the whole game, so it can glide to its new place */
function place(moves) {
  const pieces = new Game().board().flat().filter(Boolean)
    .map((p) => ({ id: p.square, type: p.type, color: p.color, square: p.square, taken: false }));
  const at = (square) => pieces.find((p) => !p.taken && p.square === square);

  for (const move of moves) {
    const piece = at(move.from);
    if (move.captured) {
      // en passant takes the pawn beside us, not on the landing square
      at(move.flags.includes('e') ? move.to[0] + move.from[1] : move.to).taken = true;
    }
    piece.square = move.to;
    if (move.promotion) piece.type = move.promotion;
    // castling also moves the rook
    if (move.flags.includes('k')) at('h' + move.from[1]).square = 'f' + move.from[1];
    if (move.flags.includes('q')) at('a' + move.from[1]).square = 'd' + move.from[1];
  }
  return pieces;
}

/* sizes are counted in squares: taken pieces go beside the board on wide screens, above and below on tall ones */
function layout(width, height) {
  const wide = width > height * 1.2;
  const columns = wide ? 11.6 : 8.6;
  const rows = wide ? 8.6 : 11.2;
  const unit = Math.max(0, Math.min((width - 12) / columns, (height - 12) / rows));
  return { wide, unit, width: columns * unit, height: rows * unit, x: (columns - 8) / 2 * unit, y: (rows - 8) / 2 * unit };
}

export default function Board({ moves, selected, targets, check, onSquare }) {
  const holder = useRef(null);
  const [size, setSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const watch = new ResizeObserver(([entry]) => setSize(entry.contentRect));
    watch.observe(holder.current);
    return () => watch.disconnect();
  }, []);

  const pieces = useMemo(() => place(moves), [moves]);
  const { wide, unit, width, height, x, y } = layout(size.width, size.height);
  const last = moves.at(-1);

  // where a taken piece waits: white ones on the left (or top), black ones on the right (or bottom)
  const trays = {};
  for (const color of ['w', 'b']) {
    pieces.filter((p) => p.taken && p.color === color)
      .sort((a, b) => VALUE[a.type] - VALUE[b.type])
      .forEach((p, i) => { trays[p.id] = i; });
  }
  function spot(piece) {
    if (!piece.taken) return { left: x + column(piece.square) * unit, top: y + row(piece.square) * unit, scale: 1 };
    const i = trays[piece.id];
    const side = piece.color === 'w' ? 0 : 1;
    if (wide) {
      const start = side ? x + 8.36 * unit : x - 1.8 * unit;
      return { left: start + (i % 2) * 0.72 * unit, top: y + Math.floor(i / 2) * unit * 0.95, scale: 0.85 };
    }
    const start = side ? y + 8.45 * unit : y - 1.4 * unit;
    return { left: x + (i % 8) * 0.75 * unit, top: start + Math.floor(i / 8) * 0.55 * unit, scale: 0.82 };
  }

  return (
    <div ref={holder} className="absolute inset-0 grid place-items-center overflow-hidden [text-shadow:none]">
      <div className="relative" style={{ width, height }}>
        <div className="absolute rounded-lg bg-[#141a26]/80 shadow-[0_14px_34px_#000a] outline outline-1 outline-white/20" style={{ left: x - 0.3 * unit, top: y - 0.3 * unit, width: 8.6 * unit, height: 8.6 * unit }} />

        {FILES.map((file, i) => (
          <span key={file}>
            <span className="absolute text-center text-[#aab3c3]" style={{ left: x + i * unit, top: y + 8 * unit, width: unit, fontSize: unit * 0.2, lineHeight: `${unit * 0.3}px` }}>{file}</span>
            <span className="absolute text-center text-[#aab3c3]" style={{ left: x - 0.3 * unit, top: y + i * unit, width: 0.3 * unit, fontSize: unit * 0.2, lineHeight: `${unit}px` }}>{8 - i}</span>
          </span>
        ))}

        {Array.from({ length: 64 }, (_, i) => {
          const square = FILES[i % 8] + (8 - Math.floor(i / 8));
          const piece = pieces.find((p) => !p.taken && p.square === square);
          const target = targets.some((m) => m.to === square);
          const marked = square === selected || square === last?.from || square === last?.to;
          return (
            <button
              key={square} type="button" data-square={square} onClick={() => onSquare(square)}
              aria-label={piece ? `${square}, ${piece.color === 'w' ? 'white' : 'black'} ${NAMES[piece.type]}` : square}
              className={`absolute touch-manipulation rounded-none border-0 p-0 ${(i % 8 + Math.floor(i / 8)) % 2 ? 'bg-[#2b2e35]' : 'bg-[#e9e8e4]'}`}
              style={{ left: x + (i % 8) * unit, top: y + Math.floor(i / 8) * unit, width: unit + 0.5, height: unit + 0.5 }}
            >
              {marked && <span className="absolute inset-0 bg-[rgba(217,178,90,.45)]" />}
              {square === check && <span className="absolute inset-0 bg-[rgba(220,60,50,.65)]" />}
              {target && (piece
                ? <span className="absolute inset-[3%] rounded-full border-[3px] border-solid border-[#4da3ff]" />
                : <span className="absolute inset-[36%] rounded-full bg-[#4da3ff]/85" />)}
            </button>
          );
        })}

        {pieces.map((piece) => {
          const { left, top, scale } = spot(piece);
          const moved = !piece.taken && piece.square === last?.to;
          return (
            <PieceIcon
              key={piece.id} color={piece.color} type={piece.type}
              className="pointer-events-none absolute top-0 left-0 drop-shadow-[0_1px_1px_rgba(255,255,255,.35)] transition-transform duration-500 ease-[cubic-bezier(.45,.05,.25,1)] will-change-transform motion-reduce:transition-none"
              style={{ width: unit * 0.88, height: unit * 0.88, transform: `translate(${left + unit * 0.06}px, ${top + unit * 0.06}px) scale(${piece.square === selected && !piece.taken ? 1.12 : scale})`, zIndex: moved ? 3 : piece.taken ? 2 : 1 }}
            />
          );
        })}
      </div>
    </div>
  );
}
