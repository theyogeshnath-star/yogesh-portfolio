import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface KineticBandProps {
  primaryText: string;
  outlineText: string;
  theme?: 'ivory' | 'charcoal';
}

export const KineticBand: React.FC<KineticBandProps> = ({
  primaryText,
  outlineText,
  theme = 'ivory',
}) => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const topRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        topRef.current,
        { xPercent: -6 },
        {
          xPercent: 4,
          ease: 'none',
          scrollTrigger: {
            trigger: wrapRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.7,
          },
        }
      );
      gsap.fromTo(
        bottomRef.current,
        { xPercent: 5 },
        {
          xPercent: -6,
          ease: 'none',
          scrollTrigger: {
            trigger: wrapRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.7,
          },
        }
      );
    }, wrapRef);
    return () => ctx.revert();
  }, []);

  const isDark = theme === 'charcoal';

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className={`relative w-full overflow-hidden select-none py-10 sm:py-14 border-t ${
        isDark
          ? 'bg-[#141518] border-[#2C3039]'
          : 'bg-[#F7F6F2] border-[#DDD9CE]'
      }`}
    >
      <div
        ref={topRef}
        className={`font-poster uppercase whitespace-nowrap leading-[0.86] tracking-[-0.02em] px-4 ${
          isDark ? 'text-[#F7F6F2]' : 'text-[#141518]'
        }`}
        style={{ fontSize: 'clamp(3.6rem, 11.5vw, 10.8rem)' }}
      >
        {primaryText} <span className="text-[#C58A28]">/</span> {primaryText}
      </div>
      <div
        ref={bottomRef}
        className={`font-poster uppercase whitespace-nowrap leading-[0.86] tracking-[-0.02em] px-4 -mt-1 sm:-mt-2 ${
          isDark ? 'text-stroke-amber opacity-85' : 'text-stroke-ink opacity-30'
        }`}
        style={{ fontSize: 'clamp(3.6rem, 11.5vw, 10.8rem)' }}
      >
        {outlineText} <span className="text-[#C58A28] opacity-100" style={{ WebkitTextStroke: '0px' }}>·</span> {outlineText}
      </div>
    </div>
  );
};
