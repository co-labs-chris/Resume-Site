import React from 'react';
import { motion } from 'framer-motion';
import { DefinitionProps } from '../types';

export const Definition: React.FC<DefinitionProps> = ({ term, partOfSpeech, definition, className = "" }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.5, ease: "easeOut" }}
      className={`select-none pointer-events-none ${className}`}
    >
      <div className="flex flex-col gap-1 opacity-20 hover:opacity-40 transition-opacity duration-700">
        <div className="flex items-baseline gap-3">
          <span className="font-sans font-medium text-3xl text-stone-800 tracking-tight">{term}</span>
          <span className="font-mono text-xs text-stone-500">// {partOfSpeech}</span>
        </div>
        <p className="font-sans text-sm text-stone-600 max-w-xs leading-relaxed">
          {definition}
        </p>
      </div>
    </motion.div>
  );
};