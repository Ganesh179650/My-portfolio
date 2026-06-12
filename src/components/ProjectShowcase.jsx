import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Github, ExternalLink, Cpu, Info, CheckCircle2, Eye, Activity, Brush, QrCode, Sprout } from 'lucide-react'

const projects = [
  {
    id: 1,
    title: 'Truck Driver Alert System',
    shortDesc: 'CV safety solution monitoring driver fatigue in real-time.',
    usecase: 'Designed to combat highway fatigue. Real-time eye-closure analysis detects drowsiness and triggers physical alarms to prevent collisions.',
    utility: 'Installed inside vehicle cabins, analyzing driver state locally. Communicates with an ESP32 board to sound a physical buzzer on drowsiness.',
    buildComponents: ['Python', 'OpenCV (dlib)', 'WebSockets'],
    github: 'https://github.com/Ganesh179650/TruckDriverAlertSystem',
    demo: null,
    color: '#FFE600',
    num: '01',
  },
  {
    id: 2,
    title: 'Healthcare Platform',
    shortDesc: 'Centralized healthcare scheduler and health records database.',
    usecase: 'Bridges patients and medical services. Simplifies scheduling, organizes histories, and handles online queue management.',
    utility: 'A web portal serving clinics and patients. Secured database records and user logins ensure HIPAA-aligned information security.',
    buildComponents: ['React.js', 'Node.js & Express', 'MongoDB', 'Tailwind CSS', 'REST APIs'],
    github: 'https://github.com/Ganesh179650/csp',
    demo: 'https://health-connect-kjex.onrender.com',
    color: '#00CFFF',
    num: '02',
  },
  {
    id: 3,
    title: 'Hand Gesture Drawing',
    shortDesc: 'Interactive contactless canvas drawing via hand tracking.',
    usecase: 'Allows touchless interaction on digital screens. Users draw with simple air gestures — ideal for sterile environments.',
    utility: 'Uses a laptop webcam to track hand landmarks. Calculates coordinate movements to draw continuous bezier paths onto a screen canvas.',
    buildComponents: ['MediaPipe Hands', 'OpenCV', 'JavaScript', 'HTML5 Canvas API'],
    github: 'https://github.com/Ganesh179650/HandGestureDrawing_computerVision',
    demo: null,
    color: '#FF2D78',
    num: '03',
  },
  {
    id: 4,
    title: 'QR Security Scanner',
    shortDesc: 'PWA auditing QR destinations against web threat databases.',
    usecase: 'Protects users from malicious QR codes. Automatically scans, crawls targets, and grades link risks.',
    utility: 'Runs offline as a PWA, storing threat definitions locally. Queries security APIs to audit redirection paths before redirecting.',
    buildComponents: ['React.js', 'PWA Service Workers', 'Google Safe Browsing API', 'Tailwind CSS'],
    github: 'https://github.com/Ganesh179650/qr-security',
    demo: 'https://qr-security.onrender.com',
    color: '#00FF94',
    num: '04',
  },
  {
    id: 5,
    title: 'AgriRent',
    shortDesc: 'Peer-to-peer digital rental platform for agricultural equipment.',
    usecase: 'Empowers local farming communities. Farmers rent out idle tractors, harvesters, and irrigation rigs — lowering startup costs.',
    utility: 'Built with secure transaction states, privacy gates, responsive search grids, and PWA capabilities for remote offline usage.',
    buildComponents: ['React.js', 'Node.js & Express', 'MongoDB', 'Tailwind CSS', 'PWA'],
    github: 'https://github.com/Ganesh179650/Agrirent',
    demo: 'https://agrirent-1t5r.onrender.com',
    color: '#FF6B00',
    num: '05',
  },
]

const projectIcons = {
  1: { Icon: Eye, animClass: 'animate-eye-blink' },
  2: { Icon: Activity, animClass: 'animate-heart-beat' },
  3: { Icon: Brush, animClass: 'animate-brush-draw' },
  4: { Icon: QrCode, animClass: 'animate-scanner-scan' },
  5: { Icon: Sprout, animClass: 'animate-sprout-grow' },
}

const ProjectShowcase = () => {
  const [rotationAngle, setRotationAngle] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [hoveredIdx, setHoveredIdx] = useState(null)

  const totalProjs = projects.length
  const theta = 360 / totalProjs

  const normalizedAngle = ((rotationAngle % 360) + 360) % 360
  const activeIdx = Math.round((360 - normalizedAngle) / theta) % totalProjs
  const activeProj = projects[activeIdx]

  // Auto rotation: anti-clockwise like certifications
  useEffect(() => {
    if (isPaused) return
    const interval = setInterval(() => {
      setRotationAngle((prev) => prev - theta)
    }, 4000)
    return () => clearInterval(interval)
  }, [isPaused, theta])

  const handleCardClick = (idx) => {
    if (idx === activeIdx) return
    const baseTarget = -idx * theta
    let diff = (baseTarget - rotationAngle) % 360
    if (diff > 180) diff -= 360
    if (diff < -180) diff += 360
    setRotationAngle(rotationAngle + diff)
  }

  const [ref, inView] = useInView({ triggerOnce: false, threshold: 0.1 })

  return (
    <section id="projects" className="relative bg-nb-black py-28 px-8 md:px-16 overflow-hidden projects-section">
      <div className="absolute top-0 left-0 right-0 h-2 bg-nb-green" />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Label */}
        <div ref={ref} className="mb-6">
          <motion.span
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.5 }}
            className="nb-section-tag"
          >
            05 — FEATURED WORK
          </motion.span>
        </div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display font-bold text-nb-white uppercase mb-16 leading-none"
          style={{ fontSize: 'clamp(2.5rem, 7vw, 6rem)' }}
        >
          PROJECTS
          <br />
          <span style={{ color: 'transparent', WebkitTextStroke: '3px #f5f0e8' }}>BUILT.</span>
        </motion.h2>

        {/* Main grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">

          {/* LEFT: Sticky detail panel */}
          <div className="col-span-1 lg:col-span-6 lg:sticky lg:top-28 order-2 lg:order-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProj.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.35 }}
                className="bg-nb-black p-8 flex flex-col justify-between relative nb-hover-card"
                style={{
                  border: `4px solid ${activeProj.color}`,
                  boxShadow: `10px 10px 0px ${activeProj.color}`,
                  '--card-accent': activeProj.color,
                }}
              >
                {/* Top stripe */}
                <div className="absolute top-0 left-0 right-0 h-1.5" style={{ background: activeProj.color }} />



                <div className="space-y-6">
                  <div className="flex items-center gap-3 flex-wrap">
                    <h3 className="font-display font-bold text-nb-white text-3xl leading-tight">
                      {activeProj.title}
                    </h3>
                    {projectIcons[activeProj.id] && (() => {
                      const { Icon, animClass } = projectIcons[activeProj.id]
                      return (
                        <div style={{ color: activeProj.color }} className={animClass}>
                          <Icon size={26} className="mt-1" />
                        </div>
                      )
                    })()}
                  </div>

                  {/* What is the use */}
                  <div className="space-y-1.5">
                    <h4
                      className="font-mono font-bold text-xs tracking-widest uppercase flex items-center gap-2"
                      style={{ color: activeProj.color }}
                    >
                      <Info size={13} /> WHAT IS THE USE?
                    </h4>
                    <p className="text-nb-white/55 text-sm leading-relaxed">{activeProj.usecase}</p>
                  </div>

                  {/* How it works */}
                  <div className="space-y-1.5">
                    <h4 className="font-mono font-bold text-xs tracking-widest uppercase flex items-center gap-2 text-nb-white/60">
                      <CheckCircle2 size={13} /> HOW IT WORKS
                    </h4>
                    <p className="text-nb-white/55 text-sm leading-relaxed">{activeProj.utility}</p>
                  </div>

                  {/* Tech stack */}
                  <div className="space-y-2 pt-4" style={{ borderTop: `2px solid ${activeProj.color}` }}>
                    <h4
                      className="font-mono font-bold text-xs tracking-widest uppercase flex items-center gap-2"
                      style={{ color: activeProj.color }}
                    >
                      <Cpu size={13} /> THINGS USED FOR BUILD
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {activeProj.buildComponents.map((comp, idx) => (
                        <span
                          key={idx}
                          className="font-mono text-[10px] font-bold tracking-wider uppercase px-2 py-1"
                          style={{
                            border: `2px solid ${activeProj.color}`,
                            color: activeProj.color,
                          }}
                        >
                          {comp}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Links */}
                <div className="flex items-center gap-6 pt-6 mt-6" style={{ borderTop: '2px solid rgba(245,240,232,0.15)' }}>
                  {activeProj.github && (
                    <a
                      href={activeProj.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="nb-btn nb-btn-outline text-nb-white"
                      style={{ borderColor: '#f5f0e8', boxShadow: '4px 4px 0 #f5f0e8' }}
                    >
                      <Github size={13} /> SOURCE
                    </a>
                  )}
                  {activeProj.demo && (
                    <a
                      href={activeProj.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="nb-btn"
                      style={{ background: activeProj.color, borderColor: '#0a0a0a', color: '#0a0a0a' }}
                    >
                      <ExternalLink size={13} /> LIVE DEMO
                    </a>
                  )}
                </div>

                {/* Corner accent */}
                <div
                  className="absolute bottom-0 right-0 w-0 h-0"
                  style={{
                    borderStyle: 'solid',
                    borderWidth: '0 0 40px 40px',
                    borderColor: `transparent transparent ${activeProj.color} transparent`,
                  }}
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* RIGHT: 3D rotating carousel */}
          <div className="col-span-1 lg:col-span-6 order-1 lg:order-2 flex justify-center items-center">
            <div 
              className="carousel-container h-[300px] sm:h-[380px]"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              <div 
                className="carousel-3d h-[220px] sm:h-[280px]"
                style={{
                  transform: `rotateY(${rotationAngle}deg)`
                }}
              >
                {projects.map((proj, index) => {
                  const isActive = index === activeIdx
                  
                  // Calculate angular distance for depth styling
                  let diff = Math.abs(index - activeIdx)
                  if (diff > totalProjs / 2) {
                    diff = totalProjs - diff
                  }

                  // Adjust styling based on distance
                  const opacity = isActive ? 1 : Math.max(0.15, 0.7 - diff * 0.25)
                  const filter = isActive ? 'none' : `blur(1.5px) grayscale(40%)`

                  return (
                    <div
                      key={proj.id}
                      className="carousel-card-3d"
                      style={{
                        transform: `rotateY(${index * theta}deg) translateZ(var(--carousel-radius))`,
                        opacity: opacity,
                        filter: filter,
                        zIndex: totalProjs - diff,
                      }}
                      onClick={() => handleCardClick(index)}
                      onMouseEnter={() => setHoveredIdx(index)}
                      onMouseLeave={() => setHoveredIdx(null)}
                    >
                      <div
                        className="w-full h-full bg-nb-black group relative flex flex-col p-6 justify-between transition-all duration-300 select-none text-left"
                        style={{
                          border: `3px solid ${proj.color}`,
                          boxShadow: isActive 
                            ? `8px 8px 0px ${proj.color}` 
                            : `4px 4px 0px rgba(245,240,232,0.15)`,
                          transform: isActive && hoveredIdx === index ? 'translate(-4px, -4px)' : 'none',
                        }}
                      >
                        <div className="space-y-3">
                          <div className="flex items-center gap-3">

                            <h3
                              className="font-display font-bold text-sm sm:text-base leading-tight"
                              style={{ color: '#f5f0e8' }}
                            >
                              {proj.title}
                            </h3>
                          </div>
                          <p className="text-nb-white/50 text-[11px] leading-relaxed line-clamp-3">
                            {proj.shortDesc}
                          </p>
                        </div>

                        {/* Accent indicator at the bottom */}
                        <div className="flex justify-between items-center mt-4 pt-3" style={{ borderTop: `2px solid ${proj.color}` }}>
                          <span className="font-mono text-[9px] uppercase tracking-wider text-nb-white/40">PROJECT</span>
                          {projectIcons[proj.id] && (() => {
                            const { Icon, animClass } = projectIcons[proj.id]
                            return (
                              <div style={{ color: proj.color }} className={animClass}>
                                <Icon size={16} />
                              </div>
                            )
                          })()}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default ProjectShowcase
