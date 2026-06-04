import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Github, ExternalLink, Cpu, Info, CheckCircle2 } from 'lucide-react'

const projects = [
  {
    id: 1,
    title: "Truck Driver Alert System",
    shortDesc: "Computer vision safety solution monitoring driver fatigue in real-time.",
    usecase: "Designed to combat highway fatigue. Real-time eye-closure analysis detects drowsiness and triggers physical alarms to prevent collisions and save lives.",
    utility: "Installed inside vehicle cabins, analyzing driver state locally. If drowsiness is detected, it communicates with an ESP32 board to sound a physical buzzer.",
    buildComponents: ["Python", "OpenCV (dlib facial landmarks)", "ESP32 Board", "Buzzer Module", "WebSockets"],
    github: "https://github.com/Ganesh179650/TruckDriverAlertSystem",
    demo: null,
    color: "from-amber-500/20 to-orange-500/10",
    glowColor: "rgba(245, 158, 11, 0.25)",
    year: "2025",
    graphic: (
      <svg viewBox="0 0 100 100" fill="none" className="w-16 h-16 stroke-amber-400">
        <circle cx="50" cy="50" r="35" strokeDasharray="4 4" strokeWidth="1.5" />
        <path d="M25,50 Q50,20 75,50 Q50,80 25,50 Z" strokeWidth="1.5" />
        <circle cx="50" cy="50" r="10" className="fill-amber-400/30" />
      </svg>
    )
  },
  {
    id: 2,
    title: "Healthcare Platform",
    shortDesc: "Centralized healthcare scheduler and remote health records database.",
    usecase: "Bridges the gap between patients and medical services. Simplifies scheduling, organizes histories, and handles online queue management to reduce hospital lines.",
    utility: "A comprehensive web portal serving clinics and patients. Secured database records and user logins ensure HIPAA-aligned information security.",
    buildComponents: ["React.js", "Node.js & Express", "MongoDB", "Tailwind CSS", "REST APIs"],
    github: "https://github.com/Ganesh179650/csp",
    demo: "https://health-connect-kjex.onrender.com",
    color: "from-rose-500/20 to-pink-500/10",
    glowColor: "rgba(244, 63, 94, 0.25)",
    year: "2025",
    graphic: (
      <svg viewBox="0 0 100 100" fill="none" className="w-16 h-16 stroke-rose-400">
        <path d="M10 50 L30 50 L40 20 L55 80 L65 40 L75 55 L85 50 L95 50" strokeWidth="2" />
        <circle cx="55" cy="80" r="3" className="fill-rose-400" />
        <circle cx="40" cy="20" r="3" className="fill-rose-400" />
      </svg>
    )
  },
  {
    id: 3,
    title: "Hand Gesture Drawing",
    shortDesc: "Interactive contactless canvas drawing using hand tracking models.",
    usecase: "Allows touchless interaction on digital screens. Users draw, sketch, or control interfaces with simple air gestures, ideal for sterile environments.",
    utility: "Uses a laptop webcam to track hand landmarks. Calculates coordinate movements to draw continuous bezier paths onto a screen canvas.",
    buildComponents: ["MediaPipe Hands", "OpenCV", "JavaScript", "HTML5 Canvas API"],
    github: "https://github.com/Ganesh179650/HandGestureDrawing_computerVision",
    demo: null,
    color: "from-purple-500/20 to-indigo-500/10",
    glowColor: "rgba(168, 85, 247, 0.25)",
    year: "2025",
    graphic: (
      <svg viewBox="0 0 100 100" fill="none" className="w-16 h-16 stroke-purple-400">
        <path d="M30 80 C 30 50, 45 40, 50 30 C 55 20, 65 30, 70 50" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="50" cy="30" r="5" className="fill-purple-400" />
        <path d="M15 15 C 30 40, 60 10, 85 45" strokeDasharray="3 3" strokeWidth="1.5" />
      </svg>
    )
  },
  {
    id: 4,
    title: "QR Security Scanner",
    shortDesc: "PWA auditing QR destinations against web threat databases.",
    usecase: "Protects users from malicious QR codes redirecting to phishing pages. Automatically scans, crawls destination targets, and grades link risks.",
    utility: "Runs offline as a PWA, storing threat definitions locally. When internet is active, queries security APIs to audit redirection paths before redirecting.",
    buildComponents: ["React.js", "PWA Service Workers", "Google Safe Browsing API", "Tailwind CSS"],
    github: "https://github.com/Ganesh179650/qr-security",
    demo: "https://qr-security.onrender.com",
    color: "from-emerald-500/20 to-green-500/10",
    glowColor: "rgba(16, 185, 129, 0.25)",
    year: "2025",
    graphic: (
      <svg viewBox="0 0 100 100" fill="none" className="w-16 h-16 stroke-emerald-400">
        <rect x="25" y="25" width="50" height="50" rx="4" strokeWidth="1.8" />
        <rect x="33" y="33" width="12" height="12" className="fill-emerald-400" />
        <rect x="55" y="33" width="12" height="12" className="fill-emerald-400" />
        <rect x="33" y="55" width="12" height="12" className="fill-emerald-400" />
      </svg>
    )
  },
  {
    id: 5,
    title: "AgriRent",
    shortDesc: "Peer-to-peer sharing marketplace and digital rental platform for agricultural equipment.",
    usecase: "Empowers local farming communities. Farmers rent out idle tractors, harvesters, and irrigation rigs to other farmers, lowering startup costs and maximizing local seasonal yields.",
    utility: "Built with secure transaction states, privacy gates (hiding owner contacts until approval), responsive search grids, and PWA capabilities for remote offline usage in the fields.",
    buildComponents: ["React.js", "Node.js & Express", "MongoDB", "Tailwind CSS", "PWA (Service Workers)"],
    github: "https://github.com/Ganesh179650/Agrirent",
    demo: 'https://agrirent-1t5r.onrender.com',
    color: "from-green-500/20 to-emerald-500/10",
    glowColor: "rgba(34, 197, 94, 0.25)",
    year: "2025",
    graphic: (
      <svg viewBox="0 0 100 100" fill="none" className="w-16 h-16 stroke-green-400">
        <path d="M50 80 C50 50, 20 40, 20 20 C40 20, 50 50, 50 80 Z" strokeWidth="1.5" />
        <path d="M50 80 C50 50, 80 40, 80 20 C60 20, 50 50, 50 80 Z" strokeWidth="1.5" />
        <line x1="50" y1="80" x2="50" y2="20" strokeWidth="1.5" />
        <circle cx="50" cy="80" r="4" className="fill-green-400" />
      </svg>
    )
  }
]

const ProjectShowcase = () => {
  const [activeIdx, setActiveIdx] = useState(0)
  const activeProj = projects[activeIdx]
  const [ref, inView] = useInView({
    triggerOnce: false,
    threshold: 0.1,
  })

  return (
    <section id="projects" className="relative bg-[#050508] border-t border-white/5 py-28 px-6 overflow-hidden">
      {/* Decorative ambient lights */}
      <div className="absolute top-1/3 left-10 w-96 h-96 rounded-full bg-accent-primary/3 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-10 w-96 h-96 rounded-full bg-accent-cyan/3 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">

        {/* Section Title */}
        <div ref={ref} className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold text-white mt-2 leading-none">
              FEATURED WORK.
            </h2>
          </motion.div>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="w-16 h-[2px] bg-accent-primary hidden md:block mb-4 origin-left"
          />
        </div>

        {/* Responsive Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

          {/* LEFT PANEL: Sticky/Fixed Details (Desktop only) */}
          <div className="hidden lg:block lg:col-span-6 sticky top-28 h-[calc(100vh-200px)] flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProj.id}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="glass-card p-10 border border-white/5 rounded-2xl h-full flex flex-col justify-between relative overflow-hidden"
                style={{
                  boxShadow: `0 30px 60px rgba(0, 0, 0, 0.6), 0 0 50px ${activeProj.glowColor}`
                }}
              >
                {/* Glow reflection strip */}
                <div className={`absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-accent-primary via-accent-cyan to-accent-pink`} />

                {/* Graphic backdrop placeholder */}
                <div className="absolute top-8 right-8 opacity-25">
                  {activeProj.graphic}
                </div>

                <div className="space-y-6">
                  {/* Category Label */}
                  <span className="text-[10px] font-mono tracking-widest text-[#38bdf8] uppercase bg-[#38bdf8]/10 border border-[#38bdf8]/20 px-3 py-1 rounded-full inline-block">
                    {activeProj.year} // PROJECT UTILITY
                  </span>

                  {/* Title */}
                  <h3 className="text-3xl font-display font-extrabold text-white leading-tight">
                    {activeProj.title}
                  </h3>

                  {/* What it is */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-mono font-bold text-accent-primary flex items-center gap-2">
                      <Info size={14} />
                      WHAT IS THE USE?
                    </h4>
                    <p className="text-sm text-text-secondary leading-relaxed">
                      {activeProj.usecase}
                    </p>
                  </div>

                  {/* How it is useful */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-mono font-bold text-accent-cyan flex items-center gap-2">
                      <CheckCircle2 size={14} />
                      HOW IT WORKS
                    </h4>
                    <p className="text-sm text-text-secondary leading-relaxed">
                      {activeProj.utility}
                    </p>
                  </div>

                  {/* Components / Built with */}
                  <div className="space-y-3 pt-4 border-t border-white/5">
                    <h4 className="text-xs font-mono font-bold text-accent-pink flex items-center gap-2">
                      <Cpu size={14} />
                      THINGS USED FOR BUILD
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {activeProj.buildComponents.map((comp, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 text-[10px] font-mono font-bold tracking-wider text-text-muted border border-white/5 bg-white/3 rounded uppercase"
                        >
                          {comp}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Link Buttons */}
                <div className="flex items-center gap-6 pt-6 border-t border-white/5">
                  {activeProj.github && (
                    <a
                      href={activeProj.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-xs font-mono font-bold tracking-widest text-text-secondary hover:text-white transition-colors"
                    >
                      <Github size={15} />
                      VIEW SOURCE
                    </a>
                  )}
                  {activeProj.demo && (
                    <a
                      href={activeProj.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-xs font-mono font-bold tracking-widest text-accent-primary hover:text-[#5cf293] transition-colors"
                    >
                      <ExternalLink size={15} />
                      LIVE DEMO
                    </a>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* RIGHT PANEL: Scrollable list of project cards */}
          <div className="lg:col-span-6 space-y-6">
            {projects.map((proj, idx) => {
              const isActive = activeIdx === idx

              return (
                <motion.div
                  key={proj.id}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                  className={`project-card-interactive premium-pulse-card group cursor-pointer p-6 rounded-2xl transition-all duration-300 border relative ${isActive
                    ? 'bg-white/5 border-white/10 shadow-[0_15px_30px_rgba(0,0,0,0.5)]'
                    : 'bg-transparent border-white/2 hover:border-white/5'
                    }`}
                  style={{
                    '--card-glow-color': 'rgba(56, 189, 248, 0.45)',
                    '--card-glow-bg': 'rgba(56, 189, 248, 0.05)',
                    '--card-glow-shadow': 'rgba(56, 189, 248, 0.25)',
                  }}
                  whileHover={{ x: isActive ? 0 : 8 }}
                >
                  {/* Left Indicator Ribbon on Active */}
                  {isActive && (
                    <div className="absolute left-0 top-1/4 bottom-1/4 w-[3px] bg-accent-primary rounded-r" />
                  )}

                  <div className="flex justify-between items-start gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-mono text-text-muted">0{proj.id}</span>
                        <h3 className={`text-xl font-display font-extrabold transition-colors ${isActive ? 'text-accent-primary' : 'text-white/80 group-hover:text-white'
                          }`}>
                          {proj.title}
                        </h3>
                      </div>
                      <p className="text-xs text-text-secondary leading-relaxed max-w-md">
                        {proj.shortDesc}
                      </p>
                    </div>

                    {/* Miniature icon */}
                    <div className={`p-2.5 rounded-lg border border-white/5 transition-colors ${isActive ? 'bg-white/5 text-accent-cyan' : 'bg-transparent text-text-muted'
                      }`}>
                      {proj.graphic}
                    </div>
                  </div>

                  {/* Tablet/Mobile details: Renders inline when screen < 1024px */}
                  {isActive && (
                    <div className="lg:hidden mt-6 pt-6 border-t border-white/5 space-y-6 animate-fadeIn">
                      <div className="space-y-2">
                        <h4 className="text-[10px] font-mono font-bold text-accent-primary uppercase">// WHAT IS THE USE?</h4>
                        <p className="text-xs text-text-secondary leading-relaxed">{proj.usecase}</p>
                      </div>

                      <div className="space-y-2">
                        <h4 className="text-[10px] font-mono font-bold text-accent-cyan uppercase">// HOW IT WORKS</h4>
                        <p className="text-xs text-text-secondary leading-relaxed">{proj.utility}</p>
                      </div>

                      <div className="space-y-2">
                        <h4 className="text-[10px] font-mono font-bold text-accent-pink uppercase">// THINGS USED FOR BUILD</h4>
                        <div className="flex flex-wrap gap-1.5">
                          {proj.buildComponents.map((comp, i) => (
                            <span key={i} className="px-2 py-0.5 text-[9px] font-mono text-text-muted border border-white/5 bg-white/3 rounded uppercase">
                              {comp}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center gap-6 pt-4">
                        {proj.github && (
                          <a
                            href={proj.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1.5 text-xs font-mono font-bold text-text-secondary"
                          >
                            <Github size={13} />
                            SOURCE
                          </a>
                        )}
                        {proj.demo && (
                          <a
                            href={proj.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1.5 text-xs font-mono font-bold text-accent-primary"
                          >
                            <ExternalLink size={13} />
                            LIVE DEMO
                          </a>
                        )}
                      </div>
                    </div>
                  )}

                </motion.div>
              )
            })}
          </div>

        </div>

      </div>
    </section>
  )
}

export default ProjectShowcase
