import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Mail, ArrowUpRight, Copy } from 'lucide-react';
import { Section } from './components/Section';
import { Definition } from './components/Definition';
import { ToolCard } from './components/ToolCard';
import { LogoTicker } from './components/LogoTicker';
import { FocusGrid } from './components/FocusGrid';
import { Signal, ToolCategory } from './types';

const App: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const [emailCopied, setEmailCopied] = useState(false);

  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  const copyEmail = () => {
    navigator.clipboard.writeText('chris@example.com');
    setEmailCopied(true);
    setTimeout(() => setEmailCopied(false), 2000);
  };

  // FocusAreas data moved to FocusGrid component

  const signals: Signal[] = [
    { label: "ARR Compounding", value: "3.5x", context: "Growth over 24 months via system restructuring" },
    { label: "Retention Lift", value: "+40%", context: "Improvement in D30 retention through activation refinement" },
    { label: "Acquisition Cost", value: "-65%", context: "Reduction in CAC by shifting from paid to organic loops" },
  ];

  const toolCategories: ToolCategory[] = [
    {
      id: "analytics",
      title: "Analytics & Insight",
      eyebrow: "Observation",
      description: "High-fidelity telemetry for user behavior and funnel diagnostics.",
      tools: ["Segment", "Amplitude", "Mixpanel", "PostHog", "Hotjar", "GA4"]
    },
    {
      id: "lifecycle",
      title: "Lifecycle & Systems",
      eyebrow: "Orchestration",
      description: "Automated engagement loops designed for retention and expansion.",
      tools: ["Customer.io", "Braze", "HubSpot", "Intercom", "Loops", "Iterable"]
    },
    {
      id: "infrastructure",
      title: "Data & Infrastructure",
      eyebrow: "Foundation",
      description: "The modern data stack ensuring truth and scalability.",
      tools: ["Snowflake", "dbt", "BigQuery", "Hightouch", "Census", "Fivetran"]
    },
    {
      id: "ai",
      title: "AI & Acceleration",
      eyebrow: "Leverage",
      description: "Generative tools for rapid prototyping and content scaling.",
      tools: ["OpenAI", "Claude", "Jasper", "Midjourney", "Perplexity", "Cursor"]
    }
  ];

  return (
    <div className="bg-stone-50 min-h-screen font-sans selection:bg-stone-200 text-stone-900 relative overflow-hidden">
      
      {/* Persistent Nav / Header */}
      <motion.header 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 left-0 right-0 z-50 px-6 py-6 flex justify-between items-center backdrop-blur-sm bg-stone-50/80 mix-blend-multiply"
      >
        <div className="font-sans font-medium text-lg tracking-tight">Chris Russell</div>
        <a 
          href="mailto:chris@example.com" 
          className="group flex items-center gap-2 text-sm font-medium text-stone-500 hover:text-stone-900 transition-colors"
        >
          <span className="hidden md:inline">Contact</span>
          <Mail size={16} className="group-hover:stroke-stone-900 transition-colors" />
        </a>
      </motion.header>

      {/* Atmospheric Definitions - Absolute Positioning */}
      <div className="absolute top-[20%] right-[10%] hidden lg:block z-0">
        <Definition 
          term="Clarity" 
          partOfSpeech="noun" 
          definition="The quality of being coherent, intelligible, and free from ambiguity." 
        />
      </div>
      <div className="absolute top-[50%] left-[5%] hidden lg:block z-0">
        <Definition 
          term="System" 
          partOfSpeech="noun" 
          definition="A set of principles or procedures according to which something is done." 
        />
      </div>
      <div className="absolute bottom-[20%] right-[15%] hidden lg:block z-0">
        <Definition 
          term="Leverage" 
          partOfSpeech="noun" 
          definition="The exertion of force by means of a lever to achieve a result." 
        />
      </div>

      {/* Hero Section */}
      <motion.section 
        style={{ opacity, scale }}
        className="min-h-[90vh] flex flex-col justify-center px-6 md:px-12 max-w-screen-xl mx-auto relative z-10"
      >
        <div className="max-w-4xl mt-20">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="font-sans font-medium text-5xl md:text-7xl lg:text-8xl leading-[1.05] tracking-tight mb-8 text-stone-900"
          >
            Architecting <br />
            <span className="text-stone-500 italic">durable</span> growth systems.
          </motion.h1>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 1 }}
            className="max-w-xl"
          >
            <p className="text-lg md:text-xl text-stone-600 leading-relaxed font-light">
              I diagnose structural constraints and build scalable engines for product-led companies. 
              Prioritizing compounding returns over short-term spikes.
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* Logo Ticker */}
      <LogoTicker />

      {/* Value Proposition */}
      <Section id="philosophy">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 border-t border-stone-200 pt-12">
          <div className="md:col-span-4">
            <h2 className="font-mono text-xs uppercase tracking-widest text-stone-400">
              // Philosophy
            </h2>
          </div>
          <div className="md:col-span-8 space-y-8">
            <p className="text-2xl md:text-3xl font-sans font-normal leading-tight text-stone-800 tracking-tight">
              Most companies die of indigestion, not starvation. They acquire users faster than they can deliver value, creating a leaky bucket that no amount of marketing can fix.
            </p>
            <p className="text-stone-600 leading-relaxed max-w-2xl">
              I operate at the intersection of product, data, and strategy. My work focuses on aligning your product's core value with your growth mechanisms. I don't believe in "hacks." I believe in rigorous diagnosis, removing friction, and building systems that get smarter as they scale.
            </p>
          </div>
        </div>
      </Section>

      {/* Focus Areas */}
      <Section id="focus">
        <div className="border-t border-stone-200 pt-12">
          <div className="flex justify-between items-baseline mb-16">
            <h2 className="font-mono text-xs uppercase tracking-widest text-stone-400">
              // Focus Areas
            </h2>
            <span className="font-mono text-xs text-stone-400">// Capabilities</span>
          </div>
          
          <FocusGrid />
          
        </div>
      </Section>

      {/* Signals / Stats */}
      <Section id="signals">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-y border-stone-200 py-16">
          {signals.map((signal, index) => (
            <div key={index} className="flex flex-col">
              <span className="font-mono text-xs text-stone-400 mb-2">
                // {signal.label}
              </span>
              <span className="font-sans font-medium text-5xl md:text-6xl text-stone-900 mb-4 tracking-tighter">{signal.value}</span>
              <p className="text-sm text-stone-500 max-w-[200px]">{signal.context}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Tools */}
      <Section id="tools">
        <div className="flex flex-col gap-12 border-t border-stone-200 pt-12">
          <div className="flex justify-between items-baseline mb-4">
            <h2 className="font-mono text-xs uppercase tracking-widest text-stone-400">
              // Tools of Trade
            </h2>
            <span className="font-mono text-xs text-stone-400">// Stack</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {toolCategories.map((category) => (
              <ToolCard key={category.id} category={category} />
            ))}
          </div>
        </div>
      </Section>

      {/* Social Proof */}
      <Section className="bg-stone-100/50 -mx-6 md:-mx-12 px-6 md:px-12 py-24 rounded-3xl my-12">
        <div className="max-w-4xl mx-auto text-center">
          <p className="font-sans text-2xl md:text-3xl italic leading-relaxed text-stone-800 mb-8 font-light">
            "Chris brings a rare combination of technical depth and strategic clarity. He didn't just help us grow; he helped us understand how we grow. The systems he built are still compounding value for us two years later."
          </p>
          <div className="flex flex-col items-center gap-1">
            <span className="font-sans font-medium text-stone-900">Sarah Chen</span>
            <span className="font-mono text-xs text-stone-500">
              // Founder, Apex Digital
            </span>
          </div>
        </div>
      </Section>

      {/* CTA */}
      <footer className="py-32 px-6 md:px-12 max-w-screen-xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end gap-12">
          <div className="space-y-6 max-w-lg">
            <h2 className="font-sans font-medium text-4xl md:text-5xl text-stone-900 tracking-tight">
              Let's build something durable.
            </h2>
            <p className="text-stone-600">
              I accept a limited number of engagements per quarter to ensure deep focus. 
              Currently open for Q4 2024.
            </p>
            <div className="flex items-center gap-4 pt-4">
              <button 
                onClick={copyEmail}
                className="group relative flex items-center gap-3 px-6 py-3 bg-stone-900 text-stone-50 font-medium rounded-full hover:bg-stone-800 transition-all hover:pr-8"
              >
                <span>{emailCopied ? 'Copied' : 'chris@example.com'}</span>
                {emailCopied ? <Copy size={16} /> : <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />}
              </button>
              <a 
                href="#" 
                className="flex items-center gap-2 px-6 py-3 border border-stone-200 rounded-full hover:bg-white hover:border-stone-300 transition-colors text-stone-600"
              >
                <span>LinkedIn</span>
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>

          <div className="flex flex-col items-end gap-8 text-right">
             <div className="flex gap-8 text-sm text-stone-500 font-mono">
                <a href="#" className="hover:text-stone-900 transition-colors">Twitter/X</a>
                <a href="#" className="hover:text-stone-900 transition-colors">Substack</a>
                <a href="#" className="hover:text-stone-900 transition-colors">Read.cv</a>
             </div>
             <div className="text-xs text-stone-400 font-mono">
                // © {new Date().getFullYear()} Chris Russell. <br/>All rights reserved.
             </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;