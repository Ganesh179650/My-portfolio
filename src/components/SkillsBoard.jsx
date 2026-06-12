import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Cpu, Code2, Globe, Eye, Settings } from 'lucide-react'

// Simple Icons CDN helper — returns URL with the card's accent color
const siUrl = (slug, hex) =>
  `https://cdn.simpleicons.org/${slug}/${hex.replace('#', '')}`

// Custom SVG icons for skills with no Simple Icons entry
const SensorIcon = ({ color }) => (
  <svg viewBox="0 0 24 24" fill="none" width="16" height="16" xmlns="http://www.w3.org/2000/svg">
    <rect x="7" y="7" width="10" height="10" rx="1" stroke={color} strokeWidth="1.5" />
    <rect x="9" y="9" width="6" height="6" rx="0.5" fill={color} opacity="0.4" />
    {/* pins left */}
    <line x1="7" y1="9" x2="4" y2="9" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    <line x1="7" y1="12" x2="4" y2="12" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    <line x1="7" y1="15" x2="4" y2="15" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    {/* pins right */}
    <line x1="17" y1="9" x2="20" y2="9" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    <line x1="17" y1="12" x2="20" y2="12" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    <line x1="17" y1="15" x2="20" y2="15" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    {/* pins top */}
    <line x1="10" y1="7" x2="10" y2="4" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    <line x1="14" y1="7" x2="14" y2="4" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    {/* pins bottom */}
    <line x1="10" y1="17" x2="10" y2="20" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    <line x1="14" y1="17" x2="14" y2="20" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
  </svg>
)

const CVIcon = ({ color }) => (
  <svg viewBox="0 0 24 24" fill="none" width="16" height="16" xmlns="http://www.w3.org/2000/svg">
    {/* outer eye */}
    <path d="M2 12 C5 6, 19 6, 22 12 C19 18, 5 18, 2 12 Z" stroke={color} strokeWidth="1.5" strokeLinejoin="round" />
    {/* iris */}
    <circle cx="12" cy="12" r="3" stroke={color} strokeWidth="1.5" />
    {/* pupil */}
    <circle cx="12" cy="12" r="1.2" fill={color} />
    {/* scan lines */}
    <line x1="4" y1="9" x2="6" y2="9" stroke={color} strokeWidth="1" strokeLinecap="round" opacity="0.6" />
    <line x1="18" y1="9" x2="20" y2="9" stroke={color} strokeWidth="1" strokeLinecap="round" opacity="0.6" />
    <line x1="4" y1="15" x2="6" y2="15" stroke={color} strokeWidth="1" strokeLinecap="round" opacity="0.6" />
    <line x1="18" y1="15" x2="20" y2="15" stroke={color} strokeWidth="1" strokeLinecap="round" opacity="0.6" />
  </svg>
)

const skillCategories = [
  {
    title: 'Embedded Systems',
    icon: <Cpu size={22} />,
    color: '#FFE600',
    skills: [
      { name: 'Embedded C',         percent: 92, logo: siUrl('c',           'FFE600') },
      { name: 'ESP32',              percent: 95, logo: siUrl('espressif',   'FFE600') },
      { name: 'Arduino',            percent: 90, logo: siUrl('arduino',     'FFE600') },
      { name: 'Raspberry Pi',       percent: 88, logo: siUrl('raspberrypi', 'FFE600') },
      { name: 'Sensor Interfacing', percent: 88, logo: 'sensor-svg' },
    ],
  },
  {
    title: 'Programming',
    icon: <Code2 size={22} />,
    color: '#00CFFF',
    skills: [
      { name: 'C',          percent: 92, logo: siUrl('c',          '00CFFF') },
      { name: 'Python',     percent: 90, logo: siUrl('python',     '00CFFF') },
      { name: 'Java',       percent: 82, logo: siUrl('openjdk',    '00CFFF') },
      { name: 'JavaScript', percent: 87, logo: siUrl('javascript', '00CFFF') },
      { name: 'TypeScript', percent: 80, logo: siUrl('typescript', '00CFFF') },
    ],
  },
  {
    title: 'Web Development',
    icon: <Globe size={22} />,
    color: '#FF2D78',
    skills: [
      { name: 'React / Next.js',    percent: 88, logo: siUrl('react',       'FF2D78') },
      { name: 'Node.js',            percent: 85, logo: siUrl('nodedotjs',   'FF2D78') },
      { name: 'Django',             percent: 80, logo: siUrl('django',      'FF2D78') },
      { name: 'MongoDB',            percent: 83, logo: siUrl('mongodb',     'FF2D78') },
      { name: 'Tailwind / Angular', percent: 90, logo: siUrl('tailwindcss', 'FF2D78') },
    ],
  },
  {
    title: 'AI & Computer Vision',
    icon: <Eye size={22} />,
    color: '#00FF94',
    skills: [
      { name: 'OpenCV',          percent: 92, logo: siUrl('opencv',     '00FF94') },
      { name: 'MediaPipe',       percent: 85, logo: siUrl('google',     '00FF94') },
      { name: 'Computer Vision', percent: 90, logo: 'cv-svg' },
    ],
  },
  {
    title: 'Systems',
    icon: <Settings size={22} />,
    color: '#FF6B00',
    skills: [
      { name: 'Linux (Debian)',    percent: 88, logo: siUrl('debian', 'FF6B00') },
      { name: 'Git & GitHub',      percent: 90, logo: siUrl('git',    'FF6B00') },
      { name: 'Computer Networks', percent: 80, logo: siUrl('cisco',  'FF6B00') },
    ],
  },
]

/* ── Tiny skill logo with spin-on-hover ─────────────────────── */
const SkillLogo = ({ src, color }) => {
  const [hovered, setHovered] = useState(false)

  if (!src) return null

  // Custom SVG icons (no CDN entry)
  const isSensorSvg = src === 'sensor-svg'
  const isCvSvg     = src === 'cv-svg'

  if (isSensorSvg || isCvSvg) {
    return (
      <motion.span
        animate={hovered ? { rotate: 360, scale: 1.25 } : { rotate: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: 'easeInOut' }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="flex-shrink-0 select-none inline-flex"
        style={{ filter: `drop-shadow(0 0 3px ${color})` }}
      >
        {isSensorSvg ? <SensorIcon color={color} /> : <CVIcon color={color} />}
      </motion.span>
    )
  }

  return (
    <motion.img
      src={src}
      alt=""
      loading="lazy"
      animate={hovered ? { rotate: 360, scale: 1.25 } : { rotate: 0, scale: 1 }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="w-4 h-4 flex-shrink-0 object-contain select-none"
      style={{ filter: 'drop-shadow(0 0 3px currentColor)' }}
      onError={(e) => { e.currentTarget.style.display = 'none' }}
    />
  )
}

/* ── Single skill row ───────────────────────────────────────── */
const SkillRow = ({ skill, color, inView }) => (
  <div className="space-y-1.5">
    <div className="flex justify-between items-center text-xs font-mono">
      <span className="flex items-center gap-2 text-nb-white/70 font-bold uppercase tracking-wider">
        <SkillLogo src={skill.logo} color={color} />
        {skill.name}
      </span>
      <span className="font-bold tabular-nums" style={{ color }}>{skill.percent}%</span>
    </div>

    {/* Progress bar */}
    <div
      className="relative h-3 bg-nb-black"
      style={{ border: `2px solid ${color}` }}
    >
      <motion.div
        initial={{ width: 0 }}
        animate={inView ? { width: `${skill.percent}%` } : { width: 0 }}
        transition={{ duration: 1.0, delay: 0.1, ease: 'easeOut' }}
        className="absolute left-0 top-0 h-full"
        style={{ background: color }}
      />
    </div>
  </div>
)

/* ── Skill card ─────────────────────────────────────────────── */
const SkillCard = ({ category, index }) => {
  const [cardRef, inView] = useInView({ triggerOnce: false, threshold: 0.1 })

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      className="bg-nb-black p-6 relative flex flex-col gap-6 group nb-hover-card"
      style={{
        border: `3px solid ${category.color}`,
        boxShadow: `6px 6px 0px ${category.color}`,
        transition: 'transform 0.15s, box-shadow 0.15s',
        '--card-accent': category.color,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translate(-3px,-3px)'
        e.currentTarget.style.boxShadow = `9px 9px 0px ${category.color}`
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translate(0,0)'
        e.currentTarget.style.boxShadow = `6px 6px 0px ${category.color}`
      }}
    >
      {/* Header */}
      <div
        className="flex items-center gap-3 pb-4"
        style={{ borderBottom: `2px solid ${category.color}` }}
      >
        <div
          className="p-2 flex-shrink-0 transition-transform duration-500 group-hover:rotate-[360deg]"
          style={{ background: category.color, color: '#0a0a0a' }}
        >
          {category.icon}
        </div>
        <h3 className="font-mono font-bold text-nb-white text-base uppercase tracking-wide">
          {category.title}
        </h3>
      </div>

      {/* Skill rows */}
      <div className="space-y-4">
        {category.skills.map((skill, idx) => (
          <SkillRow key={idx} skill={skill} color={category.color} inView={inView} />
        ))}
      </div>
    </motion.div>
  )
}

/* ── Section ────────────────────────────────────────────────── */
const SkillsBoard = () => {
  const [ref, inView] = useInView({ triggerOnce: false, threshold: 0.1 })

  return (
    <section id="skills" className="relative py-28 px-8 md:px-16 bg-nb-black overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-2 bg-nb-pink" />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Label */}
        <div ref={ref} className="mb-6">
          <motion.span
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.5 }}
            className="nb-section-tag"
          >
            03 — SKILLS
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
          MY
          <br />
          <span style={{ color: 'transparent', WebkitTextStroke: '3px #f5f0e8' }}>
            ARSENAL.
          </span>
        </motion.h2>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <SkillCard key={index} category={category} index={index} />
          ))}
        </div>

      </div>
    </section>
  )
}

export default SkillsBoard
