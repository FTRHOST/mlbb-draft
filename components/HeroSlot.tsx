
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Hero, Player, TeamSide } from '../types';

interface HeroSlotProps {
  hero: Hero | null;
  player: Player;
  side: TeamSide;
  isActive: boolean;
}

const HeroSlot: React.FC<HeroSlotProps> = ({ hero, player, side, isActive }) => {
  const isLeft = side === TeamSide.LEFT;
  
  // Dimensions: 160px wide, 260px tall. Ratio: 260/160 = 1.625 (same as 390/240)
  return (
    <div className={`relative h-[260px] w-[160px] border border-slate-700/50 bg-[#020205] overflow-hidden flex-shrink-0 shadow-2xl`}>
      {/* Background Hero Image */}
      <AnimatePresence mode="wait">
        {hero ? (
          <motion.div 
            key={hero.id}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute inset-0 z-0"
          >
            <img 
              src={hero.image} 
              alt={hero.name} 
              className="w-full h-full object-cover object-top" 
            />
            {/* Darker Vignette Gradient */}
            <div className={`absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-95`} />
          </motion.div>
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-slate-900/20">
             <div className="w-10 h-10 border-2 border-slate-800/30 rounded-full animate-pulse opacity-10" />
          </div>
        )}
      </AnimatePresence>

      {/* Active Selection Overlay */}
      {isActive && (
        <motion.div 
          animate={{ opacity: [0.1, 0.5, 0.1] }}
          transition={{ repeat: Infinity, duration: 1 }}
          className={`absolute inset-0 z-10 ${isLeft ? 'bg-cyan-500/15 shadow-[inset_0_0_50px_rgba(6,182,212,0.4)]' : 'bg-red-500/15 shadow-[inset_0_0_50px_rgba(239,68,68,0.4)]'}`}
        />
      )}

      {/* Hero Name Tag (Top) */}
      {hero && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`absolute top-2.5 ${isLeft ? 'left-2.5' : 'right-2.5'} z-30`}
        >
           <div className="text-[11px] font-orbitron font-black text-white uppercase italic drop-shadow-[0_2px_4px_rgba(0,0,0,1)] tracking-tight">
            {hero.name}
           </div>
        </motion.div>
      )}

      {/* Player Identity (Bottom) */}
      <div className={`absolute bottom-0 left-0 right-0 z-20 h-[65px] bg-gradient-to-t from-black via-black/90 to-transparent flex flex-col items-center justify-end pb-3 border-t border-white/5`}>
        <div className="text-[9px] text-slate-500 font-bold uppercase tracking-[0.3em] mb-0.5">{player.role}</div>
        <div className="text-[16px] font-bold text-white tracking-wide text-center truncate px-2 uppercase drop-shadow-[0_2px_2px_rgba(0,0,0,1)]">
          {player.name}
        </div>
      </div>

      {/* Status Accent Bar */}
      <div className={`absolute top-0 bottom-0 ${isLeft ? 'left-0' : 'right-0'} w-[5px] z-40 transition-all duration-300 ${
        isActive 
          ? (isLeft ? 'bg-cyan-400 shadow-[0_0_20px_rgba(34,211,238,1)]' : 'bg-red-400 shadow-[0_0_20px_rgba(248,113,113,1)]')
          : (isLeft ? 'bg-cyan-900/20' : 'bg-red-900/20')
      }`} />
    </div>
  );
};

export default HeroSlot;
