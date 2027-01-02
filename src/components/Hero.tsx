import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, ArrowUpRight, MapPin } from 'lucide-react';
import profileData from '../data/profile.json';
import { MagneticButton } from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

const HeroSphere3D = lazy(() => import('./HeroSphere3D'));

interface HeroProps {
  onScrollTo: (sectionId: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onScrollTo }) => {
  const heroRef = useRef<HTMLElement>(null);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [useWebGL, setUseWebGL] = useState(false);

  useEffect(() => {
    const isSmall = window.innerWidth < 768;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isSmall && !reduced) {
      setUseWebGL(true);
    }
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      gsap.from('.hero-stagger', {
        y: 28,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.07,
        clearProps: 'transform,opacity',
      });
      gsap.from('.hero-portrait', {
        y: 36,
        scale: 0.97,
        opacity: 0,
        duration: 1.0,
        ease: 'power3.out',
        delay: 0.12,
        clearProps: 'transform,opacity',
      });
      gsap.from('.hero-wordmark', {
        y: 44,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        delay: 0.2,
        clearProps: 'transform,opacity',
      });

      // Scroll-linked multilayer parallax (keeps portrait undistorted)
      gsap.to('.hero-portrait-parallax', {
        yPercent: -8,
        ease: 'none',
        scrollTrigger: { trigger: heroRef.current, start: 'top top', end: 'bottom top', scrub: true },
      });
      gsap.to('.hero-rings-parallax', {
        yPercent: -16,
        scale: 1.06,
        ease: 'none',
        scrollTrigger: { trigger: heroRef.current, start: 'top top', end: 'bottom top', scrub: true },
      });
      gsap.to('.hero-wordmark-parallax', {
        yPercent: 18,
        ease: 'none',
        scrollTrigger: { trigger: heroRef.current, start: 'top top', end: 'bottom top', scrub: true },
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setPointer({ x: nx, y: ny });
  };

  const handleMouseLeave = () => setPointer({ x: 0, y: 0 });

  return (
    <section
      id="top"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative h-auto lg:h-[100svh] lg:min-h-[680px] lg:max-h-[960px] bg-[#F7F6F2] text-[#141518] overflow-hidden flex flex-col pt-16"
    >
      {/* Subtle ivory editorial drafting grid */}
      <div className="absolute inset-0 ivory-grid opacity-70 pointer-events-none" />

      {/* Top Metadata Strip */}
      <div className="relative z-30 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 pt-5 flex flex-wrap items-center justify-between gap-3">
        <div className="hero-stagger inline-flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.18em] text-[#141518]">
          <span className="w-2 h-2 rounded-full bg-[#C58A28] animate-pulse" />
          <span>{profileData.experienceYears} · AI Engineer · Adhiran Infotech</span>
        </div>

        <div className="hero-stagger inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.14em] text-[#5C616B]">
          <MapPin className="w-3.5 h-3.5 text-[#C58A28]" />
          <span>{profileData.location}</span>
        </div>
      </div>

      {/* Main Centered Stage */}
      <div className="relative flex-1 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 flex flex-col lg:block">
        {/* Left Headline Column */}
        <div className="relative z-30 pt-6 lg:pt-[7vh] max-w-md xl:max-w-lg">
          <p className="hero-stagger text-[11px] font-mono uppercase tracking-[0.22em] text-[#C58A28] font-semibold mb-3">
            Agentic AI · RAG · Production Systems
          </p>

          <h1 className="hero-stagger font-poster uppercase text-[#141518] tracking-[-0.02em] leading-[0.88]" style={{ fontSize: 'clamp(3.2rem, 7.2vw, 6.8rem)' }}>
            <span className="block overflow-hidden"><span className="inline-block">I BUILD AI</span></span>
            <span className="block overflow-hidden">
              <span className="inline-block text-[#C58A28]">THAT</span>{' '}
              <span className="inline-block text-stroke-ink">WORKS.</span>
            </span>
          </h1>

          <p className="hero-stagger mt-4 text-sm sm:text-[15px] text-[#3D414A] leading-relaxed max-w-sm">
            Production-oriented agentic workflows, grounded retrieval pipelines, compliance guardrails, and intelligent business automation.
          </p>

          <div className="hero-stagger mt-5 flex flex-wrap items-center gap-2.5">
            <a
              href={profileData.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#141518]/25 bg-white/80 text-[11px] font-mono uppercase tracking-[0.12em] text-[#141518] hover:border-[#141518] transition-colors"
            >
              <span>Resume</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={profileData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#141518]/25 bg-white/80 text-[11px] font-mono uppercase tracking-[0.12em] text-[#141518] hover:border-[#141518] transition-colors"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Center 3D Amber Sphere + Cutout Portrait */}
        <div className="relative lg:absolute lg:inset-0 flex items-end justify-center pointer-events-none mt-4 lg:mt-0">
          {/* Subtle 3D orbital rings + atmospheric particles framing the portrait's built-in amber sphere */}
          <div
            className="hero-rings-parallax absolute bottom-[4%] lg:bottom-[2%] left-1/2 w-[320px] h-[320px] sm:w-[460px] sm:h-[460px] lg:w-[600px] lg:h-[600px] xl:w-[660px] xl:h-[660px] z-10"
            style={{
              transform: `translate(-50%, 0) translate3d(${pointer.x * -10}px, ${pointer.y * -8}px, 0)`,
              transition: 'transform 0.25s ease-out',
            }}
          >
            {useWebGL && (
              <Suspense fallback={null}>
                <div className="relative w-full h-full">
                  <HeroSphere3D pointerX={pointer.x} pointerY={pointer.y} />
                </div>
              </Suspense>
            )}
          </div>

          {/* Transparent Hero Portrait (with sculpted amber sphere — photorealistic, undistorted) */}
          <div
            className="hero-portrait hero-portrait-parallax relative z-20 flex items-end justify-center"
            style={{
              transform: `translate3d(${pointer.x * 10}px, ${pointer.y * 5}px, 0)`,
              transition: 'transform 0.2s ease-out',
            }}
          >
            <img
              src="/assets/profile/yogesh-hero.png"
              alt="Yogesh Nath S — AI Engineer"
              width={849}
              height={1200}
              className="w-[270px] sm:w-[360px] lg:w-auto lg:h-[70vh] lg:max-h-[610px] object-contain object-bottom select-none drop-shadow-[0_24px_38px_rgba(20,21,24,0.18)]"
            />
          </div>
        </div>

        {/* Floating Circular Magnetic CTA */}
        <div className="hidden lg:flex absolute right-4 xl:right-8 top-[36%] z-40">
          <MagneticButton
            type="button"
            strength={0.32}
            onClick={() => onScrollTo('projects')}
            className="w-28 h-28 xl:w-32 xl:h-32 rounded-full bg-[#141518] text-[#F7F6F2] hover:bg-[#C58A28] transition-colors shadow-[0_20px_50px_-10px_rgba(20,21,24,0.38)] flex flex-col items-center justify-center gap-1 text-center px-2 focus:outline-none focus:ring-2 focus:ring-[#C58A28]"
          >
            <span className="text-[10px] font-mono uppercase tracking-[0.14em] leading-tight font-semibold">
              View
              <br />
              Projects
            </span>
            <ArrowDownRight className="w-4 h-4" />
          </MagneticButton>
        </div>

        {/* Layered Oversized Wordmark Across Bottom (Above the Fold, No Harsh Line Through Suit) */}
        <div className="relative lg:absolute lg:inset-x-0 lg:bottom-0 z-30 pointer-events-none pt-2 pb-4 lg:pb-5">
          {/* Soft ivory gradient scrim blending only the very bottom edge of the jacket */}
          <div className="hidden lg:block absolute inset-x-[-20%] bottom-0 h-32 bg-gradient-to-t from-[#F7F6F2] via-[#F7F6F2]/75 to-transparent -z-10" />
          <div
            className="hero-wordmark hero-wordmark-parallax font-poster uppercase text-[#141518] leading-[0.82] tracking-[-0.03em] select-none text-center whitespace-nowrap overflow-hidden"
            style={{ fontSize: 'clamp(3.1rem, 13.6vw, 13.2rem)' }}
            aria-label="Yogesh Nath S"
          >
            YOGESH NATH <span className="text-stroke-amber">S</span>
          </div>
          <div className="mt-2.5 flex flex-wrap items-center justify-center lg:justify-between gap-x-5 gap-y-1 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.14em] text-[#5C616B] pointer-events-auto">
            <span>4.2 Yrs Production Exp · 4 Domains · 2 Live Products · 10 Verified Certifications</span>
            <button
              type="button"
              onClick={() => onScrollTo('projects')}
              className="lg:hidden inline-flex items-center gap-1.5 px-4 py-1.5 mt-1 rounded-full bg-[#141518] text-[#F7F6F2] text-[10px] font-mono uppercase tracking-wider"
            >
              <span>View Projects</span>
              <ArrowDownRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
