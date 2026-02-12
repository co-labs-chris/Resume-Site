import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ToolCategory } from '../types';

interface ToolCardProps {
  category: ToolCategory;
}

export const ToolCard: React.FC<ToolCardProps> = ({ category }) => {
  const [isHovered, setIsHovered] = useState(false);

  // Duplicate tools to create seamless loop
  const duplicatedTools = [...category.tools, ...category.tools];

  return (
    <div 
      className="relative h-[280px] w-full bg-[#FAFAF9] border border-stone-200 p-8 flex flex-col justify-between overflow-hidden group transition-all duration-500 hover:border-stone-400 hover:shadow-sm"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Top Content */}
      <div className="flex flex-col md:flex-row justify-between items-start gap-6 relative z-10">
        <div className="space-y-4">
          <span className="font-mono text-[10px] uppercase tracking-widest text-[#607D79] block">
            // {category.eyebrow}
          </span>
          <h3 className="font-sans font-medium text-3xl leading-none tracking-tight text-[#1A1A1A]">
            {category.title}
          </h3>
        </div>
        
        <p className="font-sans text-xs leading-relaxed text-[#313131] max-w-[160px] md:text-right">
          {category.description}
        </p>
      </div>

      {/* Hover State: Logos/Marquee */}
      <div className="absolute bottom-0 left-0 right-0 h-24 flex items-end pb-8 bg-gradient-to-t from-[#FAFAF9] via-[#FAFAF9] to-transparent z-0">
        <AnimatePresence>
          {isHovered && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="w-full overflow-hidden flex items-center"
            >
              <motion.div 
                className="flex gap-8 whitespace-nowrap px-8"
                animate={{ x: [0, -500] }}
                transition={{ 
                  x: {
                    repeat: Infinity,
                    repeatType: "loop",
                    duration: 15,
                    ease: "linear",
                  },
                }}
              >
                {duplicatedTools.map((tool, idx) => (
                  <div key={`${tool}-${idx}`} className="flex items-center gap-2 group/tool">
                    {/* Placeholder "Logo" Circle */}
                    <div className="w-6 h-6 rounded-full bg-stone-200 flex items-center justify-center text-[8px] font-mono text-stone-500">
                      {tool.charAt(0)}
                    </div>
                    <span className="font-sans font-medium text-lg text-stone-800 tracking-tight">
                      {tool}
                    </span>
                  </div>
                ))}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Decorative Gradient Overlay on Hover */}
      <motion.div 
        className="absolute inset-0 bg-gradient-to-br from-stone-100/0 via-stone-100/0 to-stone-200/30 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.5 }}
      />
    </div>
  );
};