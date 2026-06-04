import React, { useEffect, useState, useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Cpu, Eye, Globe, Code, Zap } from 'lucide-react'

// Counting number utility component
const CountingNumber = ({ value, duration = 2.0 }) => {
  const [count, setCount] = useState(0)
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  useEffect(() => {
    if (!inView) return
    let start = 0
    const end = parseInt(value, 10)
    if (start === end) return

    const totalMiliseconds = duration * 1000
    const incrementTime = Math.abs(Math.floor(totalMiliseconds / end))

    const timer = setInterval(() => {
      start += 1
      setCount(start)
      if (start === end) {
        clearInterval(timer)
      }
    }, incrementTime)

    return () => clearInterval(timer)
  }, [inView, value, duration])

  return <span ref={ref}>{count}</span>
}

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: false,
    threshold: 0.1,
  })

  // Motion values for 3D card tilt effect
  const cardRef = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  // Spring animations for smooth tilt follow-back
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [12, -12]), { damping: 25, stiffness: 200 })
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-12, 12]), { damping: 25, stiffness: 200 })

  const handleMouseMove = (e) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const width = rect.width
    const height = rect.height
    const mouseX = e.clientX - rect.left - width / 2
    const mouseY = e.clientY - rect.top - height / 2
    x.set(mouseX / width)
    y.set(mouseY / height)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  const highlights = [
    { icon: <Cpu size={18} />, title: 'IoT Engineering', text: 'Sensors networking, ESP32, Arduino boards, and real-time cloud data pipelines.' },
    { icon: <Eye size={18} />, title: 'Computer Vision', text: 'Image processing, object tracking, and deep learning algorithms with OpenCV.' },
    { icon: <Code size={18} />, title: 'Embedded Systems', text: 'Microcontroller firmwares, memory optimizations, and hardware integrations.' },
    { icon: <Globe size={18} />, title: 'Full Stack Development', text: 'Responsive React/Next.js interfaces, Node.js RESTful APIs, and MongoDB datastores.' },
    { icon: <Zap size={18} />, title: 'AI Solutions', text: 'Building neural systems that process real-world signals for predictive intelligence.' },
  ]

  const stats = [
    { value: '3', suffix: '+', label: 'Years Experience' },
    { value: '10', suffix: '+', label: 'Projects Completed' },
    { value: '15', suffix: '+', label: 'Technologies Mastered' },
  ]

  return (
    <section id="about" ref={ref} className="relative py-28 px-6 bg-[#050508] border-t border-white/5 overflow-hidden">
      {/* Decorative subtle ambient lights */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 rounded-full bg-accent-purple/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 rounded-full bg-accent-cyan/5 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">

        {/* Editorial Heading */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold text-white mt-2 leading-none">
              ABOUT ME
            </h2>
          </motion.div>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="w-16 h-[2px] bg-accent-primary hidden md:block mb-4 origin-left"
          />
        </div>

        {/* Large Statement */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="mb-20 max-w-4xl"
        >
          <h3 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold leading-tight text-white/95">
            "I BUILD INTELLIGENT SYSTEMS THAT <span className="bg-gradient-to-r from-accent-primary via-accent-cyan to-accent-pink bg-clip-text text-transparent">CONNECT THE PHYSICAL AND DIGITAL</span> WORLDS."
          </h3>
        </motion.div>

        {/* Two Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

          {/* Left Column: Tilting Glassmorphic Stats/Profile Card */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              ref={cardRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{
                rotateX,
                rotateY,
                perspective: 1000,
                '--card-glow-color': 'rgba(74, 222, 128, 0.45)',
                '--card-glow-bg': 'rgba(74, 222, 128, 0.05)',
                '--card-glow-shadow': 'rgba(74, 222, 128, 0.25)',
              }}
              className="w-full max-w-[380px] p-8 rounded-2xl glass-card premium-pulse-card border border-white/5 relative overflow-hidden flex flex-col justify-between aspect-[3/4]"
            >
              {/* Card Sheen Reflection Overlay */}
              <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/0 pointer-events-none" />

              {/* Profile Image Frame */}
              <div className="relative w-full aspect-square rounded-xl overflow-hidden border border-white/10 bg-[#0a0a12]/80 flex items-center justify-center p-3">
                <img
                  src="/gani.jpg"
                  alt="Peddireddy Ganesh Reddy"
                  className="w-full h-full object-cover rounded-lg"
                  onError={(e) => {
                    e.target.src = "https://api.dicebear.com/7.x/bottts-neutral/svg?seed=Ganesh";
                  }}
                />
              </div>

              {/* Stats Indicators Inside Card */}
              <div className="space-y-4 mt-6">
                <h4 className="text-sm font-mono tracking-widest text-[#38bdf8] uppercase">CORE METADATA</h4>
                <div className="flex justify-between items-center text-xs text-text-secondary border-b border-white/5 pb-2">
                  <span>Name:</span>
                  <span className="text-white font-semibold">Peddireddy Ganesh Reddy</span>
                </div>
                <div className="flex justify-between items-center text-xs text-text-secondary border-b border-white/5 pb-2">
                  <span>Focus:</span>
                  <span className="text-white font-semibold">IOT,Full-Stack,Linux(Debian)</span>
                </div>
                <div className="flex justify-between items-center text-xs text-text-secondary">
                  <span>Status:</span>
                  <span className="text-accent-primary font-semibold flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent-primary animate-ping" />
                    Available to Build
                  </span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Narrative + Experience Metrics */}
          <div className="lg:col-span-7 space-y-12">

            {/* Professional Summary Description */}
            <div className="space-y-6 text-text-secondary text-sm md:text-base leading-relaxed">
              <p>
                Highly motivated Electronics and Communication Engineering student and Full-Stack Developer with hands-on experience in Artificial Intelligence, Machine Learning, IoT, Computer Vision, and Web Development.
              </p>
              <p>
                Skilled in designing and developing innovative, real-world solutions using Python, Java, OpenCV, ESP32, Arduino, and modern web frameworks. I bridge the physical-digital divide by turning analog sensor signals into responsive digital workflows.
              </p>
            </div>

            {/* Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-6">
              {highlights.map((hl, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="p-5 rounded-xl bg-white/3 premium-pulse-card border border-white/5 flex gap-4 items-start"
                  style={{
                    '--card-glow-color': 'rgba(74, 222, 128, 0.45)',
                    '--card-glow-bg': 'rgba(74, 222, 128, 0.05)',
                    '--card-glow-shadow': 'rgba(74, 222, 128, 0.25)',
                  }}
                >
                  <div className="p-2.5 bg-accent-primary/10 rounded-lg text-accent-primary flex-shrink-0">
                    {hl.icon}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white mb-1">{hl.title}</h4>
                    <p className="text-xs text-text-secondary leading-relaxed">{hl.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Incremental Stats Banner */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-white/5 text-center sm:text-left">
              {stats.map((stat, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="text-3xl md:text-4xl lg:text-5xl font-display font-extrabold text-white">
                    <CountingNumber value={stat.value} />
                    <span className="text-accent-cyan">{stat.suffix}</span>
                  </div>
                  <div className="text-[10px] md:text-xs font-mono tracking-wider text-text-muted uppercase">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  )
}

export default About
