import { useEffect, useRef, useState } from 'react';
import { Chess as Game } from 'chess.js';
import { CONFIG } from '../data.js';

const FILES = 'abcdefgh'.split('');
const RANKS = [8, 7, 6, 5, 4, 3, 2, 1];
const NAMES = { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' };
const TAUNTS = [
  "I've seen better moves in an opening book. Try again!",
  'Interesting choice. Are you sure about that?',
  'Basanta would have seen that coming.',
  'Take your time. I have all day.',
  'Bold move. Let us see how it works out.',
];
const small = 'rounded-lg border border-solid px-3.5 py-2 text-[13px] bg-white/[.04] hover:bg-[#fff1]';
const coord = 'text-[12px] leading-5 text-[#aab3c3]';

const start = () => ({ game: new Game(), history: [] });

export default function Chess({ id, open, desktop, onClose }) {
  const [state, setState] = useState(start);
  const [selected, setSelected] = useState(null);
  const [promotion, setPromotion] = useState(null); // {from, to} waiting for a piece choice
  const [position, setPosition] = useState(null); // null = centred
  const win = useRef(null);
  const [seen, setSeen] = useState(false); // result popup closed

  const { game, history } = state;
  const fen = game.fen();
  const board = game.board();
  const thinking = game.turn() === 'b' && !game.isGameOver();
  const targets = selected ? game.moves({ square: selected, verbose: true }) : [];
  const last = history.at(-1);

  useEffect(() => { if (open) setPosition(null); }, [open, desktop]);

  function play(move) {
    setState((old) => {
      const next = new Game();
      next.loadPgn(old.game.pgn()); // copy that keeps the move history (needed for draws)
      const done = next.move(move);
      return { game: next, history: [...old.history, done.lan] };
    });
    setSelected(null);
    setPromotion(null);
  }

  // the bot answers whenever it is black's turn
  useEffect(() => {
    if (!thinking) return;
    const worker = new Worker(new URL('../chess/bot.worker.js', import.meta.url), { type: 'module' });
    const started = Date.now();
    let timer;
    worker.onmessage = ({ data }) => {
      if (data.fen !== fen || !data.move) return;
      timer = setTimeout(() => play(data.move), Math.max(0, 600 - (Date.now() - started)));
    };
    worker.postMessage({ fen, history });
    return () => { clearTimeout(timer); worker.terminate(); };
  }, [fen, thinking]); // eslint-disable-line react-hooks/exhaustive-deps

  function choose(square) {
    if (thinking || game.isGameOver() || promotion) return;
    const move = targets.find((m) => m.to === square);
    if (move) {
      if (move.promotion) return setPromotion({ from: move.from, to: move.to });
      return play({ from: move.from, to: move.to });
    }
    setSelected(game.get(square)?.color === 'w' && square !== selected ? square : null);
  }

  function restart() {
    setState(start());
    setSeen(false);
    setSelected(null);
    setPromotion(null);
  }

  function startDrag(event) {
    if (!desktop || event.target.closest('button, a')) return;
    const bar = event.currentTarget;
    const rect = win.current.getBoundingClientRect();
    const dx = event.clientX - rect.left;
    const dy = event.clientY - rect.top;
    setPosition({ left: rect.left, top: rect.top });
    bar.setPointerCapture(event.pointerId);
    const move = (e) => setPosition({
      left: Math.max(0, Math.min(window.innerWidth - win.current.offsetWidth, e.clientX - dx)),
      top: Math.max(0, Math.min(window.innerHeight - 44, e.clientY - dy)),
    });
    const stop = () => {
      bar.removeEventListener('pointermove', move);
      bar.removeEventListener('lostpointercapture', stop);
    };
    bar.addEventListener('pointermove', move);
    bar.addEventListener('lostpointercapture', stop);
  }

  let title = "Beat this bot to match Basanta's level";
  let line = TAUNTS[Math.floor(history.length / 2) % TAUNTS.length];
  if (game.isCheckmate()) {
    title = game.turn() === 'b' ? 'Checkmate. You win!' : 'Checkmate. The bot wins.';
    line = game.turn() === 'b' ? 'Well played. You matched Basanta!' : TAUNTS[0];
  } else if (game.isDraw()) {
    title = "It's a draw.";
    line = 'So close. One more game?';
  } else if (game.isCheck()) {
    title = game.turn() === 'w' ? 'Check! Protect your king.' : 'Check!';
  }

  return (
    <section
      ref={win} id={`win-${id}`} hidden={!open} role="dialog" aria-label="Chess"
      style={desktop && position ? { ...position, translate: 'none' } : undefined}
      className="fixed top-1/2 left-1/2 z-10 flex max-h-[calc(100dvh-24px)] w-[min(620px,calc(100dvh-180px),calc(100vw-24px))] min-w-[min(520px,calc(100vw-24px))] -translate-x-1/2 -translate-y-1/2 animate-pop flex-col overflow-auto rounded-[14px] border border-solid border-white/[.2] bg-[rgba(14,18,28,.62)] shadow-[0_30px_80px_#0009] backdrop-blur-[6px] [text-shadow:0_1px_10px_#000b] phone:top-2 phone:right-2 phone:bottom-2 phone:left-2 phone:max-h-none phone:w-auto phone:min-w-0 phone:translate-x-0 phone:translate-y-0"
    >
      <header onPointerDown={startDrag} className="grid flex-none cursor-grab touch-none grid-cols-[1fr_auto_auto] items-start gap-x-3 border-b border-solid border-line px-5 py-3.5 select-none phone:grid-cols-[1fr_auto] phone:gap-y-2 phone:px-4">
        <div className="col-start-1 row-start-1 flex items-center gap-2.5 text-[19px] font-bold whitespace-nowrap text-white phone:text-[17px]">BASANTA VS YOU <i className="size-3 rounded-full bg-[#f2c766] shadow-[0_0_10px_#d9b25a]" /></div>
        <span className="col-start-1 row-start-2 mt-2 justify-self-start rounded-md bg-white/[.08] px-2.5 py-1.5 text-[13px] whitespace-nowrap text-[#d5dbe6] phone:row-start-3 phone:mt-0">🤖 Bot Level: 1000 Elo</span>
        <a href={CONFIG.chess} target="_blank" rel="noopener noreferrer" className={`${small} col-start-2 row-start-1 border-line text-[#dbe2ee] phone:col-span-2 phone:col-start-1 phone:row-start-2 phone:justify-self-center`}>♟&#xFE0E;&nbsp; Share Chess.com Profile</a>
        <button type="button" onClick={onClose} aria-label="Close window" className="col-start-3 row-start-1 border-0 bg-transparent px-1 py-1 text-[30px] leading-none text-white phone:col-start-2">×</button>
      </header>

      <div className="relative mx-auto w-[min(100%,calc(100dvh-215px))] flex-none px-3 py-2 phone:my-auto phone:w-full phone:px-2 short:w-[min(100%,calc(100dvh-280px))]">
        <div className="grid grid-cols-[20px_repeat(8,1fr)_20px] items-center justify-items-center">
          <span />{FILES.map((f) => <span key={f} className={coord}>{f}</span>)}<span />
          {RANKS.map((rank, r) => [
            <span key={`l${rank}`} className={coord}>{rank}</span>,
            ...FILES.map((file, f) => {
              const square = file + rank;
              const piece = board[r][f];
              const target = targets.some((m) => m.to === square);
              const marked = square === selected || (last && (square === last.slice(0, 2) || square === last.slice(2, 4)));
              const inCheck = piece?.type === 'k' && piece.color === game.turn() && game.isCheck();
              return (
                <button
                  key={square} type="button" data-square={square} onClick={() => choose(square)}
                  aria-label={piece ? `${square}, ${piece.color === 'w' ? 'white' : 'black'} ${NAMES[piece.type]}` : square}
                  className={`relative grid aspect-square w-full touch-manipulation place-items-center rounded-none border-0 p-0 ${(r + f) % 2 ? 'bg-[#2b2e35]' : 'bg-[#e9e8e4]'}`}
                >
                  {marked && <span className="absolute inset-0 bg-[rgba(217,178,90,.45)]" />}
                  {inCheck && <span className="absolute inset-0 bg-[rgba(220,60,50,.65)]" />}
                  {piece && <svg viewBox="0 0 40 40" aria-hidden="true" className="relative size-[88%] drop-shadow-[0_1px_1px_rgba(255,255,255,.35)]"><use href={`pieces.svg#${piece.color}${piece.type}`} /></svg>}
                  {target && (piece
                    ? <span className="absolute inset-0 border-4 border-solid border-[rgba(77,163,255,.9)]" />
                    : <span className="absolute size-[30%] rounded-full bg-[rgba(77,163,255,.85)]" />)}
                </button>
              );
            }),
            <span key={`r${rank}`} className={coord}>{rank}</span>,
          ])}
          <span />{FILES.map((f) => <span key={f} className={coord}>{f}</span>)}<span />
        </div>

        {game.isCheckmate() && !seen && (
          <div className="absolute inset-0 z-10 grid place-items-center bg-black/55 p-4">
            <div role="alertdialog" aria-label="Game result" className="w-full max-w-[320px] animate-pop rounded-2xl border border-solid border-[#d9b25a] bg-[#141a26] p-6 text-center shadow-[0_20px_60px_#000c]">
              <div className="text-[44px] leading-none">{game.turn() === 'b' ? '🏆' : '🧠'}</div>
              <p className="mt-3 text-[20px] font-bold text-white">{game.turn() === 'b' ? 'Good one broo, you tricked me!' : 'You need to sharpen your brain bro!'}</p>
              <p className="mt-1.5 text-[13px] text-[#aab3c3]">{game.turn() === 'b' ? 'Checkmate. damn you win.' : 'Checkmate. I win.'}</p>
              <div className="mt-5 flex justify-center gap-2.5">
                <button type="button" onClick={restart} className={`${small} border-[#d9b25a] font-semibold text-[#f2c766]`}>Play again</button>
                <button type="button" onClick={() => setSeen(true)} className={`${small} border-line text-[#dbe2ee]`}>See board</button>
              </div>
            </div>
          </div>
        )}

        {promotion && (
          <div className="absolute inset-0 grid place-items-center bg-black/55">
            <div className="flex gap-2 rounded-xl border border-solid border-line bg-[#141a26] p-3">
              {['q', 'r', 'b', 'n'].map((p) => (
                <button key={p} type="button" aria-label={`Promote to ${NAMES[p]}`} onClick={() => play({ ...promotion, promotion: p })} className="size-14 rounded-lg border-0 bg-[#e9e8e4] p-1">
                  <svg viewBox="0 0 40 40" className="size-full"><use href={`pieces.svg#w${p}`} /></svg>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <footer className="mt-auto flex flex-none items-center gap-3 border-t border-solid border-line px-5 py-3.5 phone:flex-col phone:items-stretch phone:gap-2 phone:px-4 short:flex-row short:flex-wrap short:py-2">
        <div aria-live="polite" className="min-h-10 flex-1 phone:mb-1.5 phone:flex-none short:basis-full">
          <p className="text-[14px] text-white">{title}</p>
          <p className="mt-0.5 text-[12.5px] text-[#aab3c3] italic">{thinking ? 'Bot is thinking…' : `« ${line} »`}</p>
        </div>
        <button type="button" onClick={restart} className={`${small} px-5 py-2.5 font-semibold border-[#d9b25a] text-[#f2c766] short:flex-1`}>New Game</button>
        <button type="button" onClick={restart} className={`${small} px-7 py-2.5 border-line text-[#dbe2ee] short:flex-1`}>Reset</button>
      </footer>
    </section>
  );
}
