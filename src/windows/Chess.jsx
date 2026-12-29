import { useEffect, useMemo, useRef, useState } from 'react';
import { Chess as Game } from 'chess.js';
import { CONFIG } from '../data.js';
import Board, { PieceIcon } from '../chess/Board.jsx';

const NAMES = { q: 'queen', r: 'rook', b: 'bishop', n: 'knight' };
const TAUNTS = [
  "I've seen better moves in an opening book. Try again!",
  'Interesting choice. Are you sure about that?',
  'Basanta would have seen that coming.',
  'Take your time. I have all day.',
  'Bold move. Let us see how it works out.',
];
const small = 'rounded-lg border border-solid px-3.5 py-2 text-[13px] bg-white/[.04] hover:bg-[#fff1]';

export default function Chess({ id, open, desktop, onClose }) {
  const [moves, setMoves] = useState([]);
  const [selected, setSelected] = useState(null);
  const [promotion, setPromotion] = useState(null);
  const [position, setPosition] = useState(null); // null = centred
  const [result, setResult] = useState(false); // win / lose popup
  const win = useRef(null);

  const game = useMemo(() => {
    const next = new Game();
    for (const m of moves) next.move({ from: m.from, to: m.to, promotion: m.promotion });
    return next;
  }, [moves]);

  const thinking = game.turn() === 'b' && !game.isGameOver();
  const targets = selected ? game.moves({ square: selected, verbose: true }) : [];
  const check = game.isCheck() ? game.findPiece({ type: 'k', color: game.turn() })[0] : null;

  useEffect(() => { if (open) { setPosition(null); } }, [open, desktop]);

  // show the popup after the last piece has landed
  useEffect(() => {
    if (!game.isCheckmate()) return setResult(false);
    const timer = setTimeout(() => setResult(true), 800);
    return () => clearTimeout(timer);
  }, [game]);

  function play(move) {
    setMoves((old) => {
      const next = new Game();
      for (const m of old) next.move({ from: m.from, to: m.to, promotion: m.promotion });
      return [...old, next.move(move)];
    });
    setSelected(null);
    setPromotion(null);
  }

  // the bot answers after a short, human-like pause
  useEffect(() => {
    if (!thinking) return;
    const fen = game.fen();
    const started = Date.now();
    const pause = 1500 + Math.random() * 1500;
    let worker, timer, rescue, answered = false;

    function answer(move) {
      if (answered) return;
      answered = true;
      clearTimeout(rescue);
      timer = setTimeout(() => play(move), Math.max(0, pause - (Date.now() - started)));
    }
    // if the bot ever fails or hangs, still play a legal move so the game never gets stuck
    function fallback() {
      const legal = game.moves({ verbose: true });
      const captures = legal.filter((m) => m.captured);
      const list = captures.length ? captures : legal;
      const { from, to, promotion } = list[Math.floor(Math.random() * list.length)];
      answer({ from, to, promotion });
    }

    rescue = setTimeout(fallback, 8000);
    try {
      worker = new Worker(new URL('../chess/bot.worker.js', import.meta.url), { type: 'module' });
      worker.onerror = fallback;
      worker.onmessage = ({ data }) => {
        if (data.fen !== fen) return;
        if (data.move) answer(data.move);
        else fallback();
      };
      worker.postMessage({ fen, history: moves.map((m) => m.lan) });
    } catch {
      fallback();
    }
    return () => { answered = true; clearTimeout(timer); clearTimeout(rescue); worker?.terminate(); };
  }, [game, thinking]); // eslint-disable-line react-hooks/exhaustive-deps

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
    setMoves([]);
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
    const drag = (e) => setPosition({
      left: Math.max(0, Math.min(window.innerWidth - win.current.offsetWidth, e.clientX - dx)),
      top: Math.max(0, Math.min(window.innerHeight - 44, e.clientY - dy)),
    });
    const stop = () => {
      bar.removeEventListener('pointermove', drag);
      bar.removeEventListener('lostpointercapture', stop);
    };
    bar.addEventListener('pointermove', drag);
    bar.addEventListener('lostpointercapture', stop);
  }

  let title = "Beat this bot to match Basanta's level";
  let line = TAUNTS[Math.floor(moves.length / 2) % TAUNTS.length];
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
      className={`fixed top-1/2 left-1/2 z-10 h-[min(720px,calc(100dvh-24px))] w-[min(900px,calc(100vw-24px))] -translate-x-1/2 -translate-y-1/2 animate-pop flex-col overflow-hidden rounded-[14px] border border-solid border-white/[.2] bg-[rgba(14,18,28,.62)] shadow-[0_30px_80px_#0009] backdrop-blur-[6px] [text-shadow:0_1px_10px_#000b] phone:top-2 phone:right-2 phone:bottom-2 phone:left-2 phone:h-auto phone:w-auto phone:translate-x-0 phone:translate-y-0 ${open ? 'flex' : 'hidden'}`}
    >
      <header onPointerDown={startDrag} className="grid flex-none cursor-grab touch-none grid-cols-[1fr_auto_auto] items-center gap-x-3 gap-y-1.5 border-b border-solid border-line px-5 py-3 select-none phone:grid-cols-[1fr_auto] phone:px-4 short:py-1.5">
        <div className="col-start-1 row-start-1 flex items-center gap-2.5 text-[19px] font-bold whitespace-nowrap text-white phone:text-[17px]">BASANTA VS YOU <i className="size-3 rounded-full bg-[#f2c766] shadow-[0_0_10px_#d9b25a]" /></div>
        <span className="col-start-1 row-start-2 justify-self-start rounded-md bg-white/[.08] px-2.5 py-1 text-[13px] whitespace-nowrap text-[#d5dbe6]">🤖 Bot Level: Strong</span>
        <a href={CONFIG.chess} target="_blank" rel="noopener noreferrer" className={`${small} col-start-2 row-start-1 border-line text-[#dbe2ee] phone:row-start-2 phone:col-span-1 phone:justify-self-end phone:py-1`}>♟&#xFE0E;&nbsp; <span className="phone:hidden">Share Chess.com Profile</span><span className="hidden phone:inline">Chess.com</span></a>
        <button type="button" onClick={onClose} aria-label="Close window" className="col-start-3 row-start-1 border-0 bg-transparent px-1 py-1 text-[30px] leading-none text-white phone:col-start-2">×</button>
      </header>

      <div className="relative min-h-0 flex-1">
        <Board moves={moves} selected={selected} targets={targets} check={check} onSquare={choose} />

        {result && (
          <div className="absolute inset-0 z-10 grid place-items-center bg-black/55 p-4">
            <div role="alertdialog" aria-label="Game result" className="w-full max-w-[320px] animate-pop rounded-2xl border border-solid border-[#d9b25a] bg-[#141a26] p-6 text-center shadow-[0_20px_60px_#000c]">
              <div className="text-[44px] leading-none">{game.turn() === 'b' ? '🏆' : '🧠'}</div>
              <p className="mt-3 text-[20px] font-bold text-white">{game.turn() === 'b' ? 'good one broo you tricked me' : 'you need to sharp your brain bro'}</p>
              <p className="mt-1.5 text-[13px] text-[#aab3c3]">{game.turn() === 'b' ? 'Checkmate. You win.' : 'Checkmate. The bot wins.'}</p>
              <div className="mt-5 flex justify-center gap-2.5">
                <button type="button" onClick={restart} className={`${small} border-[#d9b25a] font-semibold text-[#f2c766]`}>Play again</button>
                <button type="button" onClick={() => setResult(false)} className={`${small} border-line text-[#dbe2ee]`}>See board</button>
              </div>
            </div>
          </div>
        )}

        {promotion && (
          <div className="absolute inset-0 z-10 grid place-items-center bg-black/55">
            <div className="z-10 flex gap-2 rounded-xl border border-solid border-line bg-[#141a26] p-3">
              {Object.keys(NAMES).map((p) => (
                <button key={p} type="button" aria-label={`Promote to ${NAMES[p]}`} onClick={() => play({ ...promotion, promotion: p })} className="size-16 rounded-lg border-0 bg-[#e9e8e4] p-1"><PieceIcon color="w" type={p} className="size-full" /></button>
              ))}
            </div>
          </div>
        )}
      </div>

      <footer className="flex flex-none items-center gap-3 border-t border-solid border-line px-5 py-3 phone:flex-wrap phone:gap-2 phone:px-4 short:py-1.5">
        <div aria-live="polite" className="min-h-10 flex-1 phone:basis-full">
          <p className="text-[14px] text-white">{title}</p>
          <p className="mt-0.5 text-[12.5px] text-[#aab3c3] italic">{thinking ? 'Bot is thinking…' : `« ${line} »`}</p>
        </div>
        <button type="button" onClick={restart} className={`${small} px-5 font-semibold border-[#d9b25a] text-[#f2c766] phone:flex-1`}>New Game</button>
        <button type="button" onClick={restart} className={`${small} px-7 border-line text-[#dbe2ee] phone:flex-1`}>Reset</button>
      </footer>
    </section>
  );
}
