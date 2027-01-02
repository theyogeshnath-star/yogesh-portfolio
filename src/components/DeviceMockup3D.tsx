import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface DeviceMockup3DProps {
  desktopSrc: string;
  desktopAlt: string;
  mobileSrc?: string;
  mobileAlt?: string;
  accentLabel: string;
  onClick?: () => void;
}

export const DeviceMockup3D: React.FC<DeviceMockup3DProps> = ({
  desktopSrc,
  desktopAlt,
  mobileSrc,
  mobileAlt,
  accentLabel,
  onClick,
}) => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 4, ry: -7 });
  const [glare, setGlare] = useState({ x: 30, y: 20 });

  useEffect(() => {
    const stage = stageRef.current;
    const wrap = wrapRef.current;
    if (!stage || !wrap || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        stage,
        { rotateY: -10, rotateX: 8, y: 24 },
        {
          rotateY: 2,
          rotateX: 1,
          y: -12,
          ease: 'none',
          scrollTrigger: {
            trigger: wrap,
            start: 'top 90%',
            end: 'bottom 20%',
            scrub: 0.7,
          },
        }
      );
    }, wrapRef);
    return () => ctx.revert();
  }, []);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 10, ry: px * 14 });
    setGlare({ x: (px + 0.5) * 100, y: (py + 0.5) * 100 });
  };

  const handleLeave = () => {
    setTilt({ rx: 4, ry: -7 });
    setGlare({ x: 30, y: 20 });
  };

  return (
    <div ref={wrapRef} className="perspective-scene py-4 px-1 sm:px-3">
      <div
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        onClick={onClick}
        role={onClick ? 'button' : undefined}
        tabIndex={onClick ? 0 : undefined}
        onKeyDown={(e) => {
          if (onClick && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            onClick();
          }
        }}
        className={`relative preserve-3d ${onClick ? 'cursor-pointer group focus:outline-none' : ''}`}
      >
        <div
          ref={stageRef}
          className="relative preserve-3d transition-transform duration-200 ease-out"
          style={{
            transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          }}
        >
          {/* Floating 3D Laptop Frame */}
          <div className="relative rounded-2xl bg-[#141518] p-2.5 sm:p-3 shadow-[0_38px_70px_-24px_rgba(20,21,24,0.45)] border border-[#2C3039]">
            {/* Camera notch strip */}
            <div className="flex items-center justify-between px-2 pb-2">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#3A3F4A]" />
                <span className="w-2 h-2 rounded-full bg-[#3A3F4A]" />
                <span className="w-2 h-2 rounded-full bg-[#C58A28]" />
              </div>
              <span className="text-[9px] font-mono uppercase tracking-[0.16em] text-zinc-400">
                {accentLabel}
              </span>
            </div>

            {/* Real Screenshot Display + Cursor-Responsive Glass Reflection Sheen */}
            <div className="relative overflow-hidden rounded-lg bg-[#F7F6F2] border border-[#2C3039]">
              <img
                src={desktopSrc}
                alt={desktopAlt}
                width={1920}
                height={799}
                loading="lazy"
                className="w-full aspect-[1920/799] object-contain bg-[#F7F6F2] transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,0.22) 0%, transparent 55%)`,
                }}
              />
            </div>
          </div>

          {/* Sculptural Laptop Hinge Base */}
          <div className="mx-auto w-[92%] h-2.5 sm:h-3 bg-gradient-to-b from-[#2A2D35] to-[#141518] rounded-b-xl shadow-[0_18px_36px_-10px_rgba(20,21,24,0.5)] relative">
            <div className="mx-auto w-20 h-1 bg-[#404552] rounded-b-md" />
          </div>

          {/* Floating 3D Mobile Mockup (Layered forward in Z space) */}
          {mobileSrc && (
            <div
              className="hidden sm:block absolute -bottom-5 -right-2 lg:-right-5 w-[132px] lg:w-[152px] rounded-[22px] bg-[#141518] p-1.5 border border-[#3A3F4A] shadow-[0_28px_55px_-14px_rgba(20,21,24,0.6)] transition-transform duration-300 group-hover:-translate-y-2"
              style={{ transform: 'translateZ(48px)' }}
            >
              <div className="w-10 h-1 bg-[#3A3F4A] rounded-full mx-auto mb-1" />
              <div className="overflow-hidden rounded-[16px] bg-[#141518]">
                <img
                  src={mobileSrc}
                  alt={mobileAlt || 'Mobile screenshot'}
                  width={780}
                  height={1688}
                  loading="lazy"
                  className="w-full aspect-[9/17] object-cover object-top"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
