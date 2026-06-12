import React, { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const timelineItems = [
  {
    year: '2025',
    title: 'Truck Driver Alert System',
    category: 'Computer Vision Safety',
    color: '#FFE600',
    desc: 'Real-time eye-tracking driver drowsiness detection system with active alert protocols integrating Python, OpenCV, and hardware modules.',
  },
  {
    year: '2025',
    title: 'Healthcare Platform',
    category: 'Full Stack Development',
    color: '#00CFFF',
    desc: 'Centralized community health scheduler and database hub connecting patients with medical providers using React, Node.js, and MongoDB.',
  },
  {
    year: '2025',
    title: 'Hand Gesture Drawing (Air Draw)',
    category: 'Computer Vision / HCI',
    color: '#FF2D78',
    desc: 'Contactless drawing interface tracking hand gestures using MediaPipe and OpenCV to render sketches on a digital canvas.',
  },
  {
    year: '2025',
    title: 'QR Security Scanner',
    category: 'Progressive Web App',
    color: '#00FF94',
    desc: 'Offline-first PWA QR scanner with immediate security API lookups and safety rating diagnostics for URL payloads.',
  },
  {
    year: '2025',
    title: 'AgriRent Platform',
    category: 'Full Stack Marketplace',
    color: '#FF6B00',
    desc: 'Peer-to-peer machinery sharing portal for local farmers, implementing active transaction states, owner contact privacy filters, and offline capabilities.',
  },
  {
    year: 'NOW',
    title: 'IoT Engineering & Full Stack',
    category: 'Specialization Focus',
    color: '#9D00FF',
    desc: 'Focusing on high-performance integrations, connecting local sensors, microcontrollers (ESP32/Arduino), and modern web stacks.',
  },
]

const TimelineNode = ({ item, index }) => {
  const [ref, inView] = useInView({ triggerOnce: false, threshold: 0.1 })
  const isLeft = index % 2 === 0

  return (
    <div
      ref={ref}
      className={`relative flex flex-col md:flex-row items-center justify-between w-full mb-14 last:mb-0 ${
        isLeft ? 'md:flex-row-reverse' : ''
      }`}
    >
      {/* Spacer */}
      <div className="hidden md:block w-[45%]" />

      {/* Center dot */}
      <div className="absolute left-[20px] md:left-1/2 md:-translate-x-1/2 top-5 z-20">
        <motion.div
          initial={{ scale: 0 }}
          animate={inView ? { scale: 1 } : { scale: 0 }}
          transition={{ duration: 0.4, type: 'spring', stiffness: 200 }}
          className="w-6 h-6 flex items-center justify-center"
          style={{
            background: inView ? item.color : '#0a0a0a',
            border: '3px solid #f5f0e8',
            boxShadow: inView ? `3px 3px 0px ${item.color}` : '3px 3px 0px #f5f0e8',
          }}
        />
      </div>

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
        animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: isLeft ? -50 : 50 }}
        transition={{ duration: 0.6, type: 'spring', stiffness: 70 }}
        className="w-[calc(100%-50px)] md:w-[45%] ml-[50px] md:ml-0 p-7 bg-nb-black relative nb-hover-card"
        style={{
          border: `3px solid ${item.color}`,
          boxShadow: `6px 6px 0px ${item.color}`,
          '--card-accent': item.color,
        }}
      >
        {/* Top stripe */}
        <div className="absolute top-0 left-0 right-0 h-1" style={{ background: item.color }} />

        <div className="flex flex-col gap-2 mt-1">
          <div className="flex justify-between items-center flex-wrap gap-2">

            <span
              className="font-mono text-[10px] font-bold tracking-widest uppercase px-2 py-0.5"
              style={{ background: item.color, color: '#0a0a0a' }}
            >
              {item.category}
            </span>
          </div>
          <h3 className="font-display font-bold text-nb-white text-xl leading-tight mt-1">
            {item.title}
          </h3>
          <p className="text-nb-white/55 text-sm leading-relaxed mt-1">{item.desc}</p>
        </div>

        {/* Corner accent matching card color */}
        <div
          className="absolute bottom-0 right-0 w-0 h-0"
          style={{
            borderStyle: 'solid',
            borderWidth: '0 0 28px 28px',
            borderColor: `transparent transparent ${item.color} transparent`,
          }}
        />
      </motion.div>
    </div>
  )
}

const Experience = () => {
  const containerRef = useRef(null)
  const [headingRef, inView] = useInView({ triggerOnce: false, threshold: 0.1 })

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  })
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30 })

  return (
    <section id="experience" className="relative py-28 px-8 md:px-16 bg-nb-black overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-2 bg-nb-blue" />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Label */}
        <div ref={headingRef} className="mb-6">
          <motion.span
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.5 }}
            className="nb-section-tag"
          >
            04 — EXPERIENCE
          </motion.span>
        </div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display font-bold text-nb-white uppercase mb-20 leading-none"
          style={{ fontSize: 'clamp(2.5rem, 7vw, 6rem)' }}
        >
          WORK
          <br />
          <span style={{ color: 'transparent', WebkitTextStroke: '3px #f5f0e8' }}>TIMELINE.</span>
        </motion.h2>

        {/* Timeline container */}
        <div ref={containerRef} className="relative w-full">

          {/* Vertical line */}
          <div className="absolute left-[31px] md:left-1/2 md:-translate-x-1/2 top-4 bottom-4 w-[3px] bg-nb-white/10 z-10">
            <motion.div
              className="w-full h-full origin-top"
              style={{ background: '#FFE600', scaleY }}
            />
          </div>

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
