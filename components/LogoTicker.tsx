import React from 'react';
import { motion } from 'framer-motion';

const PlusIcon = ({ className = "" }: { className?: string }) => (
  <span className={`absolute text-stone-300 font-mono font-light text-[10px] leading-none select-none z-10 ${className}`}>
    +
  </span>
);

// SVG Logos
const ZoomLogo = () => (
  <svg viewBox="0 0 100 30" fill="none" className="h-6 w-auto opacity-40 grayscale transition-all duration-300 group-hover:grayscale-0 group-hover:opacity-100">
    <path d="M10.5 19.5v-9H15l-2.8 5.2h2.5l2.8-5.2h4v9H17l2.8-5.2h-2.5L14.5 19.5h-4zM24 15c0-2.8 2-5 5-5s5 2.2 5 5-2 5-5 5-5-2.2-5-5zm7.5 0c0-1.5-1-2.8-2.5-2.8S26.5 13.5 26.5 15s1 2.8 2.5 2.8 2.5-1.3 2.5-2.8zM36 15c0-2.8 2-5 5-5s5 2.2 5 5-2 5-5 5-5-2.2-5-5zm7.5 0c0-1.5-1-2.8-2.5-2.8S38.5 13.5 38.5 15s1 2.8 2.5 2.8 2.5-1.3 2.5-2.8zM49 19.5v-9h2.2v1.2c.8-1 1.8-1.5 3.2-1.5 2 0 3.2 1.2 3.2 3.2v6h-2.5v-5.5c0-1-.5-1.5-1.5-1.5s-1.8.8-1.8 2v5H49zM60 19.5v-9h2.2v1.2c.8-1 1.8-1.5 3.2-1.5 2 0 3.2 1.2 3.2 3.2v6h-2.5v-5.5c0-1-.5-1.5-1.5-1.5s-1.8.8-1.8 2v5H60z" fill="currentColor" />
  </svg>
);

const LettaLogo = () => (
  <svg viewBox="0 0 100 30" fill="none" className="h-6 w-auto opacity-40 grayscale transition-all duration-300 group-hover:grayscale-0 group-hover:opacity-100">
    <rect x="5" y="5" width="20" height="20" rx="4" stroke="currentColor" strokeWidth="2.5" />
    <circle cx="15" cy="15" r="3" fill="currentColor" />
    <path d="M35 8h2.5v14H42v2.2H35V8zM46 17c0 1.5 1.2 2.5 3 2.5 1.5 0 2.5-.8 2.8-1.8h2.2c-.5 2.2-2.2 3.8-5 3.8-3.2 0-5.2-2.2-5.2-5.2s2.2-5.5 5.2-5.5c3 0 5 2.2 5 5.2v1H46zm2.8-1.8c-.2-1-.8-1.5-2-1.5-1.2 0-2 .8-2 1.5h4zM58 10.5v3.2h2v2h-2v4.5c0 .8.5 1.2 1.2 1.2.5 0 .8-.1 1-.2v2c-.5.2-1 .2-1.8.2-2 0-3-1-3-3v-4.8h-1.5v-2h1.5v-3h2.5zM65 10.5v3.2h2v2h-2v4.5c0 .8.5 1.2 1.2 1.2.5 0 .8-.1 1-.2v2c-.5.2-1 .2-1.8.2-2 0-3-1-3-3v-4.8h-1.5v-2h1.5v-3h2.5zM78 19.8c-1.2 0-2.2-.5-2.8-1.2-.2 1-.8 1.2-1.5 1.2-.8 0-1.5-.5-1.5-1.5 0-1.2 1-1.8 3-1.8h2.5v-.5c0-1-.8-1.8-2-1.8-1 0-1.8.5-2 1.2H71c.2-2 2-3.2 4.5-3.2 2.5 0 4.2 1.5 4.2 4v5H78zm1.5-3.2h-2.2c-.8 0-1.2.2-1.2.8 0 .5.2.8.8.8.8 0 1.8-.5 2.2-1.2v-.4z" fill="currentColor" />
  </svg>
);

const GleanLogo = () => (
  <svg viewBox="0 0 100 30" fill="none" className="h-6 w-auto opacity-40 grayscale transition-all duration-300 group-hover:grayscale-0 group-hover:opacity-100">
    <path d="M15 15v5.5c-1.5 1-3.2 1.5-5 1.5-4.5 0-8-3.5-8-8s3.5-8 8-8c2.5 0 4.5 1 5.8 2.5l-1.8 1.8c-.8-1-2.2-1.8-4-1.8-3 0-5.2 2.2-5.2 5.5s2.2 5.5 5.2 5.5c1.2 0 2.2-.2 3-.8V15H15zM22 6h2.5v16H22V6zM32 17c0 1.5 1.2 2.5 3 2.5 1.5 0 2.5-.8 2.8-1.8h2.2c-.5 2.2-2.2 3.8-5 3.8-3.2 0-5.2-2.2-5.2-5.2s2.2-5.5 5.2-5.5c3 0 5 2.2 5 5.2v1H32zm2.8-1.8c-.2-1-.8-1.5-2-1.5-1.2 0-2 .8-2 1.5h4zM49 19.8c-1.2 0-2.2-.5-2.8-1.2-.2 1-.8 1.2-1.5 1.2-.8 0-1.5-.5-1.5-1.5 0-1.2 1-1.8 3-1.8h2.5v-.5c0-1-.8-1.8-2-1.8-1 0-1.8.5-2 1.2H42c.2-2 2-3.2 4.5-3.2 2.5 0 4.2 1.5 4.2 4v5H49zm1.5-3.2h-2.2c-.8 0-1.2.2-1.2.8 0 .5.2.8.8.8.8 0 1.8-.5 2.2-1.2v-.4zM56 10.5h2.2v1.2c.8-1 1.8-1.5 3.2-1.5 2 0 3.2 1.2 3.2 3.2v6h-2.5v-5.5c0-1-.5-1.5-1.5-1.5s-1.8.8-1.8 2v5H56v-9z" fill="currentColor" />
  </svg>
);

const HubSpotLogo = () => (
  <svg viewBox="0 0 110 30" fill="none" className="h-6 w-auto opacity-40 grayscale transition-all duration-300 group-hover:grayscale-0 group-hover:opacity-100">
     <path d="M10 6v14h2.5v-6h5v6H20V6h-2.5v6h-5V6H10zM28 13.5v6.5h2.5v-1.2c.8 1 1.8 1.5 3.2 1.5 2 0 3.2-1.2 3.2-3.2v-6h-2.5v5.5c0 1-.5 1.5-1.5 1.5s-1.8-.8-1.8-2v-5H28zM42 6h2.5v7c.8-1 1.8-1.5 3.2-1.5 2.5 0 4.5 2 4.5 5s-2 5-4.5 5c-1.2 0-2.2-.5-3-1.2v1.2H42V6zm4.5 13c1.5 0 2.5-1 2.5-2.8s-1-2.8-2.5-2.8-2.5 1-2.5 2.8 1 2.8 2.5 2.8zM56 16.5h1.5c1.2 0 2-.5 2-1.5s-.8-1.5-2-1.5h-1.5v3zm-2.5 3.5h4c2.5 0 4.5-1.5 4.5-4s-2-4-4.5-4h-4v8zM76.2 16.8c-1-.2-1.5-.5-1.5-1 0-.5.5-.8 1.2-.8 1 0 1.8.5 2.2 1.2h2.2c-.5-2-2-3.2-4.5-3.2-2.5 0-4.2 1.5-4.2 4 0 2.5 1.5 3.2 3.8 3.5 1.2.2 1.5.5 1.5 1 0 .5-.5.8-1.2.8-1.2 0-2-.8-2.5-1.5h-2.2c.5 2 2.2 3.5 4.8 3.5 2.5 0 4.2-1.5 4.2-4 0-2.5-1.5-3.2-3.8-3.5zM88 13.5v8.5h2.5v-1.2c.8 1 1.8 1.5 3.2 1.5 2.5 0 4.5-2 4.5-5s-2-5-4.5-5c-1.5 0-2.5.5-3.2 1.5v-3.5H88zm4.5 6c-1.5 0-2.5-1-2.5-2.8s1-2.8 2.5-2.8 2.5 1 2.5 2.8-1 2.8-2.5 2.8zM68 8.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5zm0 1.5a1 1 0 100 2 1 1 0 000-2zm3.5-1.5a1 1 0 100 2 1 1 0 000-2zm-7 0a1 1 0 100 2 1 1 0 000-2z" fill="currentColor" />
  </svg>
);

const WabiLogo = () => (
  <svg viewBox="0 0 100 30" fill="none" className="h-6 w-auto opacity-40 grayscale transition-all duration-300 group-hover:grayscale-0 group-hover:opacity-100">
    <circle cx="10" cy="11" r="2.5" fill="currentColor" opacity="0.6"/>
    <circle cx="16" cy="11" r="2.5" fill="currentColor" opacity="0.8"/>
    <circle cx="10" cy="17" r="2.5" fill="currentColor" opacity="0.8"/>
    <circle cx="16" cy="17" r="2.5" fill="currentColor" />
    
    <path d="M30 19.5l-2.5-9h2.2l1.5 6 1.5-6h1.8l1.5 6 1.5-6h2.2l-2.5 9h-2.2L33.5 14l-1.5 5.5H30zM46 19.8c-1.2 0-2.2-.5-2.8-1.2-.2 1-.8 1.2-1.5 1.2-.8 0-1.5-.5-1.5-1.5 0-1.2 1-1.8 3-1.8h2.5v-.5c0-1-.8-1.8-2-1.8-1 0-1.8.5-2 1.2H40c.2-2 2-3.2 4.5-3.2 2.5 0 4.2 1.5 4.2 4v5H46zm1.5-3.2h-2.2c-.8 0-1.2.2-1.2.8 0 .5.2.8.8.8.8 0 1.8-.5 2.2-1.2v-.4zM53 6h2.5v7c.8-1 1.8-1.5 3.2-1.5 2.5 0 4.5 2 4.5 5s-2 5-4.5 5c-1.5 0-2.5.5-3.2 1.5V6H53zm4.5 13c1.5 0 2.5-1 2.5-2.8s-1-2.8-2.5-2.8-2.5 1-2.5 2.8 1 2.8 2.5 2.8zM68 6h2.5v2.5H68V6zm0 4.5h2.5v9H68v-9z" fill="currentColor" />
  </svg>
);


export const LogoTicker = () => {
  const logos = [
    { name: 'Zoom', Component: ZoomLogo },
    { name: 'Letta', Component: LettaLogo },
    { name: 'Glean', Component: GleanLogo },
    { name: 'HubSpot', Component: HubSpotLogo },
    { name: 'Wabi', Component: WabiLogo },
  ];

  // Duplicate list to create 3 sets for smooth loop
  const duplicatedLogos = [...logos, ...logos, ...logos];

  return (
    <section className="py-20 md:py-24 max-w-screen-xl mx-auto px-6 md:px-12">
      <div className="text-center mb-8">
        <span className="font-sans text-stone-500 text-sm">Used by Agents from</span>
      </div>
      
      {/* Container with top/bottom borders and static corners */}
      <div className="border-y border-stone-200 relative bg-stone-50">
        
        {/* Static Markers on the track container */}
        <PlusIcon className="-top-1.5 -left-1.5" />
        <PlusIcon className="-top-1.5 -right-1.5" />
        <PlusIcon className="-bottom-1.5 -left-1.5" />
        <PlusIcon className="-bottom-1.5 -right-1.5" />
        
        {/* Fading edges mask */}
        <div className="absolute inset-y-0 left-0 w-12 md:w-24 bg-gradient-to-r from-stone-50 to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-12 md:w-24 bg-gradient-to-l from-stone-50 to-transparent z-10 pointer-events-none" />

        <div className="overflow-hidden flex">
          <motion.div 
            className="flex flex-none"
            animate={{ x: "-33.333%" }} 
            initial={{ x: "0%" }}
            transition={{ 
              ease: "linear", 
              duration: 30, 
              repeat: Infinity 
            }}
            style={{ width: "fit-content" }}
          >
             {duplicatedLogos.map((logo, index) => (
               <div 
                 key={index} 
                 className="flex-none w-40 md:w-60 h-24 md:h-28 flex items-center justify-center border-r border-stone-200 px-8 relative group"
               >
                 <logo.Component />
               </div>
             ))}
          </motion.div>
        </div>

      </div>
    </section>
  );
};