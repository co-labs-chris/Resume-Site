import React from 'react';
import { Layers, Zap, Repeat, GitMerge, FlaskConical, ScanLine } from 'lucide-react';
import { motion } from 'framer-motion';

const items = [
  {
    title: "Growth Systems",
    description: "Designing the structures that allow growth to compound rather than reset.",
    icon: Layers
  },
  {
    title: "Activation & Onboarding",
    description: "Helping users reach real value quickly and consistently.",
    icon: Zap
  },
  {
    title: "Lifecycle & Retention",
    description: "Building systems that sustain engagement long after acquisition.",
    icon: Repeat
  },
  {
    title: "Product ↔ Growth Alignment",
    description: "Ensuring growth mechanics reinforce the product, not fight it.",
    icon: GitMerge
  },
  {
    title: "Experimentation & Signal",
    description: "Turning testing into clarity, not activity.",
    icon: FlaskConical
  },
  {
    title: "Constraint Diagnosis",
    description: "Identifying the invisible friction limiting momentum.",
    icon: ScanLine
  }
];

export const FocusGrid = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3">
        {items.map((item, index) => {
            const isDesktopRow1 = index < 3;
            const isDesktopColLast = (index + 1) % 3 === 0;
            const isMobileLast = index === items.length - 1;

            return (
                <motion.div 
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    className={`
                        relative p-10 flex flex-col items-center text-center gap-6 group
                        ${/* Mobile: Bottom border for all except last */ !isMobileLast ? 'border-b md:border-b-0' : ''}
                        ${/* Desktop: Right border for all except last col */ !isDesktopColLast ? 'md:border-r' : ''}
                        ${/* Desktop: Bottom border for first row */ isDesktopRow1 ? 'md:border-b' : ''}
                        border-stone-200
                    `}
                >
                    <div className="p-3 rounded-2xl bg-stone-100 group-hover:bg-stone-200 transition-colors duration-500">
                        <item.icon strokeWidth={1.5} className="w-6 h-6 text-stone-700" />
                    </div>
                    
                    <div className="space-y-3">
                        <h3 className="font-sans font-medium text-lg text-stone-900 tracking-tight">
                            {item.title}
                        </h3>
                        <p className="font-sans text-sm text-stone-500 leading-relaxed max-w-[240px] mx-auto">
                            {item.description}
                        </p>
                    </div>

                    {/* Intersection Markers (Desktop Only) */}
                    {/* Render a plus at the bottom-right of the cell if it's not the last column and is in the first row. 
                        This handles the center intersections. 
                    */}
                    { (index === 0 || index === 1) && (
                        <div className="absolute -bottom-1.5 -right-1.5 z-10 text-stone-300 font-mono text-[10px] hidden md:block select-none">
                            +
                        </div>
                    )}
                </motion.div>
            )
        })}
    </div>
  )
}