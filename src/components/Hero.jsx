import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Marquee from './Marquee'

const Hero = () => {
  const [scrollOpacity, setScrollOpacity] = useState(1)
  const [isMobile, setIsMobile] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  // Screen size detection for responsive adjustments
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      const fadeThreshold = window.innerHeight * 0.5
      if (scrollY < fadeThreshold) {
        setScrollOpacity(1 - scrollY / fadeThreshold)
      } else {
        setScrollOpacity(0)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const roles = ['IOT ENGINEER', 'COMPUTER VISION DEV', 'FULL STACK DEV']
  const [roleIdx, setRoleIdx] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setRoleIdx(i => (i + 1) % roles.length), 2200)
    return () => clearInterval(t)
  }, [])

  return (
    <div className="relative bg-nb-black overflow-hidden min-h-screen flex flex-col justify-between">

      {/* Grid background pattern */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(245,240,232,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(245,240,232,0.04) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* Yellow accent block – top left */}
      <div
        className="absolute top-0 left-0 w-48 h-48 bg-nb-yellow pointer-events-none"
        style={{ clipPath: 'polygon(0 0, 100% 0, 0 100%)' }}
      />
      {/* Pink accent block – bottom right */}
      <div
        className="absolute bottom-0 right-0 w-32 h-32 bg-nb-pink pointer-events-none"
        style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 100%)' }}
      />

      {/* Hero content */}
      <section className="relative z-10 w-full flex-grow flex items-center px-8 md:px-16 pt-28 pb-16">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Text Content & Stats */}
          <div className="lg:col-span-7 flex flex-col justify-center order-2 lg:order-1">
            {/* Name heading */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mb-4"
            >
              <h1
                className="font-display font-bold leading-[0.9] tracking-tight text-nb-white uppercase"
                style={{ fontSize: 'clamp(3.5rem, 8.5vw, 7.5rem)' }}
              >
                GANESH
              </h1>
              <h1
                className="font-display font-bold leading-[0.9] tracking-tight uppercase"
                style={{
                  fontSize: 'clamp(3.5rem, 8.5vw, 7.5rem)',
                  color: 'transparent',
                  WebkitTextStroke: '3px #f5f0e8',
                }}
              >
                REDDY
              </h1>
            </motion.div>

            {/* Animated role line */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="mb-8 flex items-center gap-4"
            >
              <div
                className="w-10 h-1 bg-nb-yellow flex-shrink-0"
                style={{ minWidth: 40 }}
              />
              <motion.span
                key={roleIdx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="font-mono font-bold text-nb-yellow tracking-widest text-sm md:text-base uppercase"
              >
                {roles[roleIdx]}
              </motion.span>
            </motion.div>

            {/* Description + CTA row */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-col md:flex-row gap-8 items-start md:items-end mb-10"
            >
              <p className="max-w-md text-nb-white/70 font-body text-sm md:text-base leading-relaxed border-l-4 border-nb-yellow pl-5">
                Building intelligent systems that bridge the physical and digital
                worlds — through IoT, AI, Embedded Systems, and modern web tech.
              </p>
            </motion.div>

            {/* Stat badges - positioned responsively inside content column */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="flex gap-4 flex-wrap"
            >
              {[
                { val: '2+', label: 'YRS EXP' },
                { val: '10+', label: 'PROJECTS' },
                { val: '15+', label: 'TECH STACK' },
              ].map((s) => (
                <div
                  key={s.label}
                  className="bg-nb-black border-3 border-nb-white flex gap-3 items-center px-4 py-2 nb-card"
                  style={{ border: '3px solid #f5f0e8' }}
                >
                  <span className="font-mono font-bold text-nb-yellow text-lg leading-none">
                    {s.val}
                  </span>
                  <span className="font-mono text-[9px] tracking-widest text-nb-white/60 uppercase">
                    {s.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Cyberpunk Portrait Frame with 3D Pop Out Effect */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end items-center order-1 lg:order-2 mt-8 lg:mt-0">
            <div 
              className="relative w-[280px] h-[340px] sm:w-[310px] sm:h-[370px] cursor-pointer group"
              style={{ perspective: '1000px' }}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              {/* 1. Background Card Frame */}
              <motion.div
                className="absolute inset-0 bg-nb-black"
                style={{
                  border: '4px solid #f5f0e8',
                  transformStyle: 'preserve-3d',
                }}
                animate={isHovered ? {
                  rotateX: 32,
                  y: 24,
                  z: -30,
                  boxShadow: '16px 16px 0px #00D9FF',
                } : {
                  rotateX: 0,
                  y: 0,
                  z: 0,
                  boxShadow: '12px 12px 0px #FFFF00',
                }}
                transition={{ type: 'spring', stiffness: 200, damping: 18 }}
              >
                {/* Inner Frame */}
                <div className="absolute top-2.5 left-2.5 right-2.5 bottom-2.5 border border-white/20 pointer-events-none z-10" />

                {/* Scanline Overlay */}
                <div className="absolute inset-0 pointer-events-none opacity-[0.08] bg-[linear-gradient(rgba(245,240,232,0.1)_50%,transparent_50%)] bg-[length:100%_4px] z-10" />

                {/* Grid HUD Overlay */}
                <div className="absolute top-4 left-4 font-mono text-[9px] text-[#00D9FF] uppercase tracking-widest select-none pointer-events-none z-10 opacity-70">
                  SYS.STATUS: OPERATIONAL
                </div>

                {/* Corner HUD ticks */}
                <div className="absolute top-2 left-2 w-2 h-2 border-t border-l border-[#FFFF00] z-10" />
                <div className="absolute top-2 right-2 w-2 h-2 border-t border-r border-[#FFFF00] z-10" />
                <div className="absolute bottom-2 left-2 w-2 h-2 border-b border-l border-[#FFFF00] z-10" />
                <div className="absolute bottom-2 right-2 w-2 h-2 border-b border-r border-[#FFFF00] z-10" />
              </motion.div>

              {/* 2. Foreground Portrait Image popping out */}
              <motion.div
                className="absolute inset-2.5 z-20 overflow-hidden border border-white/10"
                style={{ transformStyle: 'preserve-3d' }}
                animate={isHovered ? {
                  rotateX: -8,
                  y: -42,
                  z: 80,
                  scale: 1.1,
                  boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.75), 0 0 30px rgba(0, 217, 255, 0.25)',
                } : {
                  rotateX: 0,
                  y: 0,
                  z: 0,
                  scale: 1,
                  boxShadow: 'none',
                }}
                transition={{ type: 'spring', stiffness: 200, damping: 14 }}
              >
                <img
                  src="/gani_anime.jpg"
                  alt="Peddireddy Ganesh Reddy"
                  className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-500"
                  onError={(e) => {
                    e.target.src = 'https://api.dicebear.com/7.x/identicon/svg?seed=Ganesh';
                  }}
                />
              </motion.div>
            </div>
          </div>

        </div>
      </section>

      {/* Marquee ticker */}
      <div className="w-full z-10">
        <Marquee text="IOT • COMPUTER VISION • EMBEDDED SYSTEMS • AI • FULL STACK • REACT • PYTHON • OPENCV • ESP32 • " speed={22} />
      </div>
    </div>
  )
}

export default Hero
