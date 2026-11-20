import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface PreloaderProps {
  onComplete: () => void;
}

const CONCEPTS = [
  { text: 'RAG PIPELINES', color: '#FFFFFF' },
  { text: 'LLM ARCHITECTURES', color: '#FACC15' },
  { text: 'MULTI-AGENT SYSTEMS', color: '#FFFFFF' },
  { text: 'YOGESH NATH S.', color: '#FACC15' },
];

type Phase = 'words' | 'cluster' | 'exit' | 'done';

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [phase, setPhase] = useState<Phase>('words');
  const [currentWord, setCurrentWord] = useState(0);
  const [skipped, setSkipped] = useState(false);

  const complete = () => {
    sessionStorage.setItem('portfolio_intro_seen', '1');
    onComplete();
  };

  const handleSkip = () => {
    if (!skipped) {
      setSkipped(true);
      complete();
    }
  };

  useEffect(() => {
    if (skipped) return;
    if (sessionStorage.getItem('portfolio_intro_seen')) {
      onComplete();
      return;
    }
    const wordInterval = setInterval(() => {
      setCurrentWord((prev) => {
        if (prev >= CONCEPTS.length - 1) {
          clearInterval(wordInterval);
          setTimeout(() => setPhase('cluster'), 250);
          return prev;
        }
        return prev + 1;
      });
    }, 360);
    return () => clearInterval(wordInterval);
  }, [skipped, onComplete]);

  useEffect(() => {
    if (phase === 'cluster') {
      const t = setTimeout(() => setPhase('exit'), 800);
      return () => clearTimeout(t);
    }
    if (phase === 'exit') {
      const t = setTimeout(() => complete(), 450);
      return () => clearTimeout(t);
    }
  }, [phase]);

  if (skipped) return null;

  const orbAngles = [0, 60, 120, 180, 240, 300];

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[200] flex items-center justify-center overflow-hidden"
          style={{ background: '#0A0A0A' }}
          animate={phase === 'exit' ? { opacity: 0 } : { opacity: 1 }}
          transition={{ duration: 0.4 }}
        >
          {/* Skip button */}
          <button
            onClick={handleSkip}
            className="absolute top-6 right-8 text-xs font-mono text-zinc-500 hover:text-yellow transition-colors z-10 tracking-widest uppercase"
          >
            Skip →
          </button>

          {/* Minimal grid lines */}
          <div
            className="absolute inset-0 pointer-events-none opacity-20"
            style={{
              backgroundImage:
                'linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            }}
          />

          {/* Phase: words */}
          {phase === 'words' && (
            <div className="relative flex items-center justify-center w-full h-full">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentWord}
                  initial={{ opacity: 0, y: 40, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -40, scale: 1.05 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute text-center select-none"
                >
                  <span
                    className="font-black tracking-tighter"
                    style={{
                      fontSize: 'clamp(2.2rem, 7vw, 5.5rem)',
                      color: CONCEPTS[currentWord].color,
                      textShadow: CONCEPTS[currentWord].color === '#FACC15'
                        ? '0 0 35px rgba(250,204,21,0.5)'
                        : '0 0 30px rgba(255,255,255,0.2)',
                      fontFamily: "'JetBrains Mono', monospace",
                      letterSpacing: '-0.03em',
                    }}
                  >
                    {CONCEPTS[currentWord].text}
                  </span>
                  <div
                    className="mt-3 mx-auto"
                    style={{
                      height: 2,
                      width: '40%',
                      background: `linear-gradient(90deg, transparent, ${CONCEPTS[currentWord].color}, transparent)`,
                    }}
                  />
                </motion.div>
              </AnimatePresence>

              {/* Word counter dots */}
              <div className="absolute bottom-12 flex gap-2">
                {CONCEPTS.map((_, i) => (
                  <div
                    key={i}
                    className="rounded-full transition-all duration-200"
                    style={{
                      width: i === currentWord ? 24 : 6,
                      height: 6,
                      background: i <= currentWord ? '#FACC15' : 'rgba(255,255,255,0.2)',
                    }}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Phase: cluster */}
          {phase === 'cluster' && (
            <motion.div
              initial={{ scale: 0.4, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex items-center justify-center"
              style={{ width: 180, height: 180 }}
            >
              {orbAngles.map((angle, i) => {
                const rad = (angle * Math.PI) / 180;
                const r = 64;
                const x = Math.cos(rad) * r;
                const y = Math.sin(rad) * r;
                return (
                  <motion.div
                    key={i}
                    className="absolute rounded-full"
                    style={{
                      width: 8,
                      height: 8,
                      left: '50%',
                      top: '50%',
                      transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                      background: i % 2 === 0 ? '#FACC15' : '#FFFFFF',
                      boxShadow: `0 0 10px ${i % 2 === 0 ? '#FACC15' : '#FFFFFF'}`,
                    }}
                    animate={{ opacity: [0.4, 1, 0.4] }}
                    transition={{ duration: 0.7, delay: i * 0.1, repeat: Infinity }}
                  />
                );
              })}
              <svg className="absolute inset-0 w-full h-full">
                {orbAngles.map((angle, i) => {
                  const rad = (angle * Math.PI) / 180;
                  const r = 64;
                  const x = 90 + Math.cos(rad) * r;
                  const y = 90 + Math.sin(rad) * r;
                  return (
                    <line
                      key={i}
                      x1={90} y1={90} x2={x} y2={y}
                      stroke={i % 2 === 0 ? '#FACC15' : '#FFFFFF'}
                      strokeWidth="1"
                      strokeOpacity="0.3"
                    />
                  );
                })}
              </svg>
              {/* Central glowing core in Yellow */}
              <div
                className="absolute rounded-full"
                style={{
                  width: 28,
                  height: 28,
                  left: '50%',
                  top: '50%',
                  transform: 'translate(-50%, -50%)',
                  background: 'radial-gradient(circle, #FACC15 0%, #EAB308 60%, transparent 100%)',
                  boxShadow: '0 0 35px 10px rgba(250,204,21,0.6)',
                }}
              />
              <div
                className="absolute -bottom-10 w-full text-center font-mono text-xs tracking-widest uppercase font-semibold"
                style={{ color: '#FACC15' }}
              >
                AI SYSTEMS ARCHITECT
              </div>
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
