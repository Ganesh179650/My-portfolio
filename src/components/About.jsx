import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Cpu, Eye, Globe, Code, Zap } from 'lucide-react'

const CountingNumber = ({ value, duration = 2.0 }) => {
  const [count, setCount] = useState(0)
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  useEffect(() => {
    if (!inView) return
    let start = 0
    const end = parseInt(value, 10)
    if (start === end) return
    const totalMs = duration * 1000
    const inc = Math.abs(Math.floor(totalMs / end))
    const timer = setInterval(() => {
      start += 1
      setCount(start)
      if (start === end) clearInterval(timer)
    }, inc)
    return () => clearInterval(timer)
  }, [inView, value, duration])

  return <span ref={ref}>{count}</span>
}

const highlights = [
  { icon: <Cpu size={20} />, title: 'IoT Engineering', color: '#FFE600', text: 'Sensors, ESP32, Arduino boards, real-time cloud data pipelines.' },
  { icon: <Eye size={20} />, title: 'Computer Vision', color: '#FF2D78', text: 'Image processing, object tracking, deep learning with OpenCV.' },
  { icon: <Code size={20} />, title: 'Embedded Systems', color: '#00CFFF', text: 'MCU firmwares, memory optimizations, hardware integrations.' },
  { icon: <Globe size={20} />, title: 'Full Stack Dev', color: '#00FF94', text: 'React/Next.js UIs, Node.js REST APIs, MongoDB datastores.' },
  { icon: <Zap size={20} />, title: 'AI Solutions', color: '#FF6B00', text: 'Neural systems that process real-world signals for predictive intelligence.' },
]

const stats = [
  { value: '2', suffix: '+', label: 'Years Exp.' },
  { value: '10', suffix: '+', label: 'Projects' },
  { value: '15', suffix: '+', label: 'Technologies' },
]

const About = () => {
  const [ref, inView] = useInView({ triggerOnce: false, threshold: 0.1 })

  return (
    <section id="about" ref={ref} className="relative py-28 px-8 md:px-16 bg-nb-black overflow-hidden">
      {/* Grid bg */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(245,240,232,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(245,240,232,0.03) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* Yellow accent stripe */}
      <div className="absolute top-0 left-0 right-0 h-2 bg-nb-yellow" />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
          transition={{ duration: 0.5 }}
          className="mb-6"
        >
          <span className="nb-section-tag">02 — ABOUT ME</span>
        </motion.div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display font-bold text-nb-white uppercase mb-6 leading-none"
          style={{ fontSize: 'clamp(2.5rem, 7vw, 6rem)' }}
        >
          WHO I
          <br />
          <span style={{ color: 'transparent', WebkitTextStroke: '3px #f5f0e8' }}>
            AM.
          </span>
        </motion.h2>

        {/* Pull-quote */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-mono font-bold text-nb-yellow text-base md:text-xl mb-16 border-l-4 border-nb-yellow pl-5 max-w-2xl"
        >
          "I BUILD INTELLIGENT SYSTEMS THAT CONNECT THE PHYSICAL AND DIGITAL WORLDS."
        </motion.p>

        {/* Two column grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

          {/* Left: Profile card */}
          <div className="lg:col-span-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative bg-nb-black nb-hover-card"
              style={{ border: '4px solid #f5f0e8', boxShadow: '10px 10px 0px #FFE600', '--card-accent': '#FFE600' }}
            >
              {/* Photo */}
              <div className="relative w-full aspect-square overflow-hidden border-b-4 border-nb-white">
                <img
                  src="/gani.jpg"
                  alt="Peddireddy Ganesh Reddy"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = 'https://api.dicebear.com/7.x/bottts-neutral/svg?seed=Ganesh'
                  }}
                />
              </div>

              {/* Metadata rows */}
              <div className="p-5">
                <p className="font-mono text-[10px] font-bold tracking-widest text-nb-yellow uppercase mb-4">
                  — CORE METADATA
                </p>
                {[
                  { k: 'Name', v: 'Peddireddy Ganesh Reddy' },
                  { k: 'Focus', v: 'IoT • Full-Stack • Linux' },
                  { k: 'Status', v: '◉ AVAILABLE TO BUILD' },
                ].map((row) => (
                  <div
                    key={row.k}
                    className="flex justify-between items-center py-2 border-t-2 border-nb-white/15 text-xs font-mono"
                  >
                    <span className="text-nb-white/50 font-bold uppercase">{row.k}:</span>
                    <span className={`font-bold ${row.k === 'Status' ? 'text-nb-green' : 'text-nb-white'}`}>
                      {row.v}
                    </span>
                  </div>
                ))}
              </div>

              {/* Corner accent */}
              <div className="nb-corner-accent" />
            </motion.div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3 mt-6">
              {stats.map((stat, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.5, delay: 0.3 + idx * 0.1 }}
                  className="bg-nb-yellow p-4 text-nb-black"
                  style={{ border: '3px solid #0a0a0a', boxShadow: '4px 4px 0 #0a0a0a' }}
                >
                  <div className="font-display font-bold text-2xl leading-none">
                    <CountingNumber value={stat.value} />{stat.suffix}
                  </div>
                  <div className="font-mono text-[10px] font-bold uppercase tracking-wider mt-1 opacity-70">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: bio + highlights */}
          <div className="lg:col-span-8 space-y-10">
            {/* Bio */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="space-y-4 text-nb-white/70 text-sm md:text-base leading-relaxed"
            >
              <p>
                Highly motivated Internet Of Things Engineering student and
                Full-Stack Developer with hands-on experience in Artificial Intelligence,
                Machine Learning, IoT, Computer Vision, and Web Development.
              </p>
              <p>
                Skilled in designing and developing innovative, real-world solutions using
                Python, Java, OpenCV, ESP32, Arduino, and modern web frameworks. I bridge
                the physical-digital divide by turning analog sensor signals into
                responsive digital workflows.
              </p>
            </motion.div>

            {/* Highlights grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {highlights.map((hl, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.5, delay: 0.4 + i * 0.08 }}
                  className="bg-nb-black p-5 flex gap-4 items-start group nb-hover-card"
                  style={{
                    border: '3px solid #f5f0e8',
                    boxShadow: `5px 5px 0px ${hl.color}`,
                    transition: 'transform 0.15s, box-shadow 0.15s',
                    '--card-accent': hl.color,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translate(-2px,-2px)'
                    e.currentTarget.style.boxShadow = `7px 7px 0px ${hl.color}`
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translate(0,0)'
                    e.currentTarget.style.boxShadow = `5px 5px 0px ${hl.color}`
                  }}
                >
                  <div
                    className="p-2 flex-shrink-0"
                    style={{ background: hl.color, color: '#0a0a0a' }}
                  >
                    {hl.icon}
                  </div>
                  <div>
                    <h4 className="font-mono font-bold text-nb-white text-sm mb-1">{hl.title}</h4>
                    <p className="text-nb-white/50 text-xs leading-relaxed">{hl.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default About
