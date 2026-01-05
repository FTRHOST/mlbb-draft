
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Hero } from '../types';

interface BanSlotProps {
  hero: Hero | null;
}

const BanSlot: React.FC<BanSlotProps> = ({ hero }) => {
  return (
    <div className="relative w-[48px] h-[48px] bg-slate-950 border border-slate-700/50 overflow-hidden shadow-inner flex-shrink-0">
      <AnimatePresence mode="wait">
        {hero ? (
          <motion.div 
            key={hero.id}
            initial={{ opacity: 0, scale: 1.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full h-full relative"
          >
            {/* Automatic Face Crop: 1:1 square centered on the face (top of portrait) */}
            <img 
              src={hero.image} 
              className="w-full h-full object-cover object-top grayscale opacity-60" 
              alt={hero.name}
            />
            
            <div className="absolute inset-0 bg-red-950/20" />
            
            {/* Red X Overlay */}
            <div className="absolute inset-0 flex items-center justify-center p-2">
              <div className="relative w-full h-full flex items-center justify-center">
                 <div className="absolute w-full h-[3px] bg-red-600 rotate-45 shadow-[0_0_8px_rgba(220,38,38,1)]" />
                 <div className="absolute w-full h-[3px] bg-red-600 -rotate-45 shadow-[0_0_8px_rgba(220,38,38,1)]" />
              </div>
            </div>
          </motion.div>
        ) : (
          <div className="w-full h-full bg-slate-900/60" />
        )}
      </AnimatePresence>
    </div>
  );
};

export default BanSlot;
