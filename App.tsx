
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DraftState, TeamSide, Phase, Hero, Team, Sponsor } from './types';
import { HEROES, TEAM_LEFT, TEAM_RIGHT, SPONSORS } from './constants';
import HeroSlot from './components/HeroSlot';
import BanSlot from './components/BanSlot';
import { analyzeDraft } from './services/geminiService';

const DRAFT_SEQUENCE = [
  { side: TeamSide.LEFT, type: 'BAN' }, { side: TeamSide.RIGHT, type: 'BAN' },
  { side: TeamSide.LEFT, type: 'BAN' }, { side: TeamSide.RIGHT, type: 'BAN' },
  { side: TeamSide.LEFT, type: 'BAN' }, { side: TeamSide.RIGHT, type: 'BAN' },
  { side: TeamSide.LEFT, type: 'PICK' },
  { side: TeamSide.RIGHT, type: 'PICK' }, { side: TeamSide.RIGHT, type: 'PICK' },
  { side: TeamSide.LEFT, type: 'PICK' }, { side: TeamSide.LEFT, type: 'PICK' },
  { side: TeamSide.RIGHT, type: 'PICK' },
  { side: TeamSide.RIGHT, type: 'BAN' }, { side: TeamSide.LEFT, type: 'BAN' },
  { side: TeamSide.RIGHT, type: 'BAN' }, { side: TeamSide.LEFT, type: 'BAN' },
  { side: TeamSide.RIGHT, type: 'PICK' },
  { side: TeamSide.LEFT, type: 'PICK' }, { side: TeamSide.LEFT, type: 'PICK' },
  { side: TeamSide.RIGHT, type: 'PICK' },
];

const App: React.FC = () => {
  const [state, setState] = useState<DraftState>({
    currentSide: TeamSide.LEFT,
    phase: Phase.BANS_1,
    leftBans: [null, null, null, null, null],
    rightBans: [null, null, null, null, null],
    leftPicks: [null, null, null, null, null],
    rightPicks: [null, null, null, null, null],
    timer: 30,
    turnIndex: 0,
  });

  const [selectedHero, setSelectedHero] = useState<Hero | null>(null);

  const currentTurn = useMemo(() => DRAFT_SEQUENCE[state.turnIndex], [state.turnIndex]);

  useEffect(() => {
    const interval = setInterval(() => {
      setState(prev => ({
        ...prev,
        timer: prev.timer > 0 ? prev.timer - 1 : 0
      }));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const confirmAction = () => {
    if (!selectedHero || !currentTurn) return;

    setState(prev => {
      const isLeft = currentTurn.side === TeamSide.LEFT;
      const newState = { ...prev };

      if (currentTurn.type === 'BAN') {
        const targetBans = isLeft ? [...prev.leftBans] : [...prev.rightBans];
        const idx = targetBans.indexOf(null);
        if (idx !== -1) targetBans[idx] = selectedHero;
        if (isLeft) newState.leftBans = targetBans; else newState.rightBans = targetBans;
      } else {
        const targetPicks = isLeft ? [...prev.leftPicks] : [...prev.rightPicks];
        const idx = targetPicks.indexOf(null);
        if (idx !== -1) targetPicks[idx] = selectedHero;
        if (isLeft) newState.leftPicks = targetPicks; else newState.rightPicks = targetPicks;
      }

      const nextIndex = prev.turnIndex + 1;
      newState.turnIndex = nextIndex;
      newState.timer = 30;
      newState.currentSide = DRAFT_SEQUENCE[nextIndex]?.side || prev.currentSide;
      return newState;
    });
    setSelectedHero(null);
  };

  const activePicks = (side: TeamSide) => {
    const isOurSide = currentTurn?.side === side && currentTurn?.type === 'PICK';
    if (!isOurSide) return -1;
    return (side === TeamSide.LEFT ? state.leftPicks : state.rightPicks).indexOf(null);
  };

  return (
    <div className="w-[1920px] h-[1080px] flex flex-col justify-end bg-transparent overflow-hidden">
      
      {/* CAMERA SPACE - RESERVED (TOP 700PX APPROX) */}
      <div className="flex-1 pointer-events-none" />

      {/* DASHBOARD AREA */}
      <div className="relative z-50 w-full flex flex-col items-center">
        
        {/* HERO SELECTOR (Floating during draft) */}
        {state.turnIndex < DRAFT_SEQUENCE.length && (
          <div className="w-full flex justify-center gap-4 mb-6 px-20">
             <div className="w-[1400px] bg-[#0a0a0c]/90 border border-slate-700/50 p-2.5 rounded-sm flex gap-2.5 overflow-x-auto scrollbar-hide backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.8)]">
                {HEROES.map(hero => (
                  <div 
                    key={hero.id}
                    onClick={() => setSelectedHero(hero)}
                    className={`flex-shrink-0 w-[70px] h-[70px] rounded-sm cursor-pointer border-2 transition-all overflow-hidden relative ${
                      selectedHero?.id === hero.id 
                        ? 'border-yellow-500 scale-110 shadow-[0_0_30px_rgba(234,179,8,0.8)] z-10' 
                        : 'border-slate-800 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={hero.image} className="w-full h-full object-cover object-top" alt={hero.name} />
                  </div>
                ))}
             </div>
             <button 
                onClick={confirmAction}
                disabled={!selectedHero}
                className={`w-[240px] h-auto font-orbitron font-black text-base transition-all skew-x-[-18deg] uppercase tracking-[0.2em] ${
                  selectedHero ? 'bg-yellow-500 text-black shadow-[0_0_35px_rgba(234,179,8,0.6)] hover:bg-yellow-400' : 'bg-slate-800 text-slate-500 opacity-40 cursor-not-allowed'
                }`}
              >
                LOCK_{currentTurn?.type}
              </button>
          </div>
        )}

        {/* BROADCAST TRAY - FIXED 1920X360 APPROX AT THE BOTTOM */}
        <div className="w-[1920px] bg-[#050507] border-t-2 border-slate-800/60 flex justify-center items-stretch p-1.5 gap-1 shadow-2xl">
          
          {/* LEFT TEAM PICKS & INFO */}
          <div className="flex flex-col gap-1 w-[805px]">
             <div className="flex gap-1 justify-end">
                {TEAM_LEFT.players.map((p, i) => (
                  <HeroSlot key={i} hero={state.leftPicks[i]} player={p} side={TeamSide.LEFT} isActive={activePicks(TeamSide.LEFT) === i} />
                ))}
             </div>
             {/* LEFT TEAM BAN & META BAR */}
             <div className="flex items-center justify-between brushed-metal px-6 py-2.5 border border-slate-700/40">
                <div className="flex items-center gap-3">
                   <div className="p-2.5 bg-white/5 border border-slate-700/50 shadow-inner">
                      <img src={TEAM_LEFT.logo} className="w-12 h-12 object-contain" alt="Logo" />
                   </div>
                   <div className="flex gap-2">
                      {state.leftBans.map((b, i) => <BanSlot key={i} hero={b} />)}
                   </div>
                </div>
                <div className="text-right">
                   <div className="text-2xl font-orbitron font-black text-cyan-400 tracking-[0.1em] uppercase truncate drop-shadow-md">{TEAM_LEFT.name}</div>
                   <div className="text-[12px] font-bold text-slate-500 uppercase tracking-[0.2em] italic">COACH: {TEAM_LEFT.coach}</div>
                </div>
             </div>
          </div>

          {/* CENTRAL TIMER & SCORE BLOCK */}
          <div className="w-[310px] flex flex-col border-x border-slate-800/80 bg-[#0c0d11] relative overflow-hidden">
             <div className="flex-1 flex flex-col items-center justify-center py-6">
                <div className="flex items-center gap-8 mb-3">
                   <span className="text-5xl font-orbitron font-black text-white italic drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">0</span>
                   <div className="px-4 py-1.5 bg-yellow-500 text-black font-orbitron font-black text-sm skew-x-[-20deg] shadow-[0_0_20px_rgba(234,179,8,0.5)]">BO3</div>
                   <span className="text-5xl font-orbitron font-black text-white italic drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">0</span>
                </div>
                <div className="text-[12px] font-orbitron font-black text-slate-500 tracking-[0.5em] uppercase mb-1 opacity-70">DRAFT PHASE</div>
                <div className={`text-7xl font-orbitron font-black italic tracking-tighter drop-shadow-[0_0_15px_rgba(0,0,0,0.8)] ${state.timer < 10 ? 'text-red-500 animate-pulse' : 'text-white'}`}>
                   {state.timer < 10 ? `0${state.timer}` : state.timer}
                </div>
             </div>
             {/* Tournament Title */}
             <div className="bg-slate-950 p-2.5 flex items-center justify-center border-t border-slate-800/60">
                <div className="text-[11px] font-orbitron font-black text-yellow-500/80 tracking-[0.5em] uppercase">M7 WORLD CHAMPIONSHIP</div>
             </div>
          </div>

          {/* RIGHT TEAM PICKS & INFO */}
          <div className="flex flex-col gap-1 w-[805px]">
             <div className="flex gap-1 justify-start">
                {TEAM_RIGHT.players.map((p, i) => (
                  <HeroSlot key={i} hero={state.rightPicks[i]} player={p} side={TeamSide.RIGHT} isActive={activePicks(TeamSide.RIGHT) === i} />
                ))}
             </div>
             {/* RIGHT TEAM BAN & META BAR */}
             <div className="flex items-center justify-between brushed-metal px-6 py-2.5 border border-slate-700/40 flex-row-reverse">
                <div className="flex items-center gap-3 flex-row-reverse">
                   <div className="p-2.5 bg-white/5 border border-slate-700/50 shadow-inner">
                      <img src={TEAM_RIGHT.logo} className="w-12 h-12 object-contain" alt="Logo" />
                   </div>
                   <div className="flex gap-2 flex-row-reverse">
                      {state.rightBans.map((b, i) => <BanSlot key={i} hero={b} />)}
                   </div>
                </div>
                <div className="text-left">
                   <div className="text-2xl font-orbitron font-black text-red-400 tracking-[0.1em] uppercase truncate drop-shadow-md">{TEAM_RIGHT.name}</div>
                   <div className="text-[12px] font-bold text-slate-500 uppercase tracking-[0.2em] italic">COACH: {TEAM_RIGHT.coach}</div>
                </div>
             </div>
          </div>
        </div>

        {/* BOTTOM SPONSOR FOOTER */}
        <div className="w-[1920px] h-10 bg-black flex items-center overflow-hidden border-t border-slate-900 shadow-inner">
           <div className="marquee">
             <div className="marquee-content">
                {SPONSORS.map(s => (
                  <div key={s.id} className="flex items-center gap-6 px-20 opacity-40">
                    <img src={s.logo} className="h-5 brightness-0 invert" alt={s.name} />
                    <span className="text-[11px] font-bold text-slate-500 uppercase tracking-[0.3em] font-orbitron">{s.name}</span>
                  </div>
                ))}
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default App;
