import React, { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const timelineItems = [
  {
    year: '2025',
    title: 'Truck Driver Alert System',
    category: 'Computer Vision Safety',
    desc: 'Developed a real-time eye tracking driver drowsiness detection system with active alert protocols integrating Python, OpenCV, and hardware modules.',
  },
  {
    year: '2025',
    title: 'Healthcare Platform',
    category: 'Full Stack Development',
    desc: 'Built a centralized community health scheduler and database hub connecting patients with medical providers using React, Node.js, and MongoDB.',
  },
  {
    year: '2025',
    title: 'Hand Gesture Drawing (Air Draw)',
    category: 'Computer Vision / HCI',
    desc: 'Implemented contactless drawing interface tracks hand gestures using MediaPipe and OpenCV to render sketches on a digital canvas.',
  },
  {
    year: '2025',
    title: 'QR Security Scanner',
    category: 'Progressive Web App',
    desc: 'Constructed an offline-first PWA QR scanner with immediate security API lookups and safety rating diagnostics for URL payloads.',
  },
  {
    year: '2025',
    title: 'AgriRent Platform',
    category: 'Full Stack Marketplace',
    desc: 'Designed peer-to-peer machinery sharing portal for local farmers, implementing active transaction states, owner contact privacy filters, and offline capabilities.',
  },
  {
    year: 'Present',
    title: 'IoT Engineering & Full Stack Development',
    category: 'Specialization Focus',
    desc: 'Focusing on high-performance integrations, connecting local sensors, microcontrollers (ESP32/Arduino), and WebGL graphics engines.',
  },
]

const TimelineNode = ({ item, index }) => {
  const [ref, inView] = useInView({
    triggerOnce: false,
    threshold: 0.1,
  })

  // Alternate side placement for desktop
  const isLeft = index % 2 === 0

  return (
    <div
      ref={ref}
      className={`relative flex flex-col md:flex-row items-center justify-between w-full mb-16 md:mb-24 last:mb-0 ${isLeft ? 'md:flex-row-reverse' : ''
        }`}
    >
      {/* Spacer to push content to correct side */}
      <div className="hidden md:block w-[45%]" />

      {/* Center Timeline Node Dot */}
      <div className="absolute left-[20px] md:left-1/2 md:-translate-x-1/2 top-4 z-20">
        <motion.div
          initial={{ scale: 0 }}
          animate={inView ? { scale: 1 } : { scale: 0 }}
          transition={{ duration: 0.6, type: 'spring', stiffness: 100 }}
          className={`w-6 h-6 rounded-full border-4 border-bg-primary flex items-center justify-center transition-colors duration-300 ${inView ? 'bg-accent-primary shadow-[0_0_15px_rgba(74,222,128,0.6)]' : 'bg-white/10'
            }`}
        >
          <div className="w-1.5 h-1.5 rounded-full bg-bg-primary" />
        </motion.div>
      </div>

      {/* Card Content Container */}
      <motion.div
        initial={{ opacity: 0, x: isLeft ? -50 : 50, y: 20 }}
        animate={inView ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, x: isLeft ? -50 : 50, y: 20 }}
        transition={{ duration: 0.8, type: 'spring', stiffness: 60 }}
        className="w-[calc(100%-50px)] md:w-[45%] ml-[50px] md:ml-0 p-8 glass-card premium-pulse-card border border-white/5 rounded-2xl relative overflow-hidden"
        style={{
          '--card-glow-color': 'rgba(74, 222, 128, 0.45)',
          '--card-glow-bg': 'rgba(74, 222, 128, 0.05)',
          '--card-glow-shadow': 'rgba(74, 222, 128, 0.25)',
        }}
      >
        {/* Decorative corner tag */}
        <div className="absolute top-0 right-0 w-24 h-24 bg-white/2 opacity-[0.02] rotate-45 transform translate-x-12 -translate-y-12 pointer-events-none" />

        <div className="flex flex-col gap-2">
          <div className="flex justify-between items-center">
            <span className="text-xs font-mono font-bold tracking-widest text-[#38bdf8] uppercase">
              {item.year}
            </span>
            <span className="text-[9px] font-mono text-text-muted uppercase tracking-widest border border-white/5 bg-white/3 px-2 py-0.5 rounded">
              {item.category}
            </span>
          </div>
          <h3 className="text-xl font-display font-extrabold text-white leading-tight">
            {item.title}
          </h3>
          <p className="text-text-secondary text-sm leading-relaxed mt-2">
            {item.desc}
          </p>
        </div>
      </motion.div>
    </div>
  )
}

const Experience = () => {
  const containerRef = useRef(null)
  const [headingRef, inView] = useInView({
    triggerOnce: false,
    threshold: 0.1,
  })

  // Track scroll progress of the container to draw the timeline line
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  })

  // Spring smooth the scroll scaling
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30 })

  return (
    <section id="experience" className="relative py-28 px-6 bg-[#050508] border-t border-white/5 overflow-hidden">
      {/* Decorative ambient lights */}
      <div className="absolute top-1/3 right-1/10 w-96 h-96 rounded-full bg-accent-pink/3 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 left-1/10 w-96 h-96 rounded-full bg-accent-primary/3 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">

        {/* Section Heading */}
        <div ref={headingRef} className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold text-white mt-2 leading-none">
              EXPERIENCE.
            </h2>
          </motion.div>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="w-16 h-[2px] bg-accent-primary hidden md:block mb-4 origin-left"
          />
        </div>

        {/* Timeline Container */}
        <div ref={containerRef} className="relative w-full">

          {/* Vertical Drawing Line */}
          {/* Desktop central line */}
          <div className="absolute left-[31px] md:left-1/2 md:-translate-x-1/2 top-4 bottom-4 w-[2px] bg-white/5 z-10">
            <motion.div
              style={{ scaleY }}
              className="w-full h-full bg-gradient-to-b from-accent-primary via-accent-cyan to-accent-pink origin-top"
            />
          </div>

          {/* Timeline Nodes */}
          <div className="relative">
            {timelineItems.map((item, idx) => (
              <TimelineNode key={idx} item={item} index={idx} />
            ))}
          </div>

        </div>

      </div>
    </section>
  )
}

export default Experience
