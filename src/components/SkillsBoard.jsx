import React, { useRef } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Cpu, Code2, Globe, Eye, Settings } from 'lucide-react'

const skillCategories = [
  {
    title: 'Embedded Systems',
    icon: <Cpu size={22} />,
    glowClass: 'glow-green',
    color: '#4ade80',
    skills: [
      { name: 'Embedded C', percent: 92 },
      { name: 'ESP32', percent: 95 },
      { name: 'Arduino', percent: 90 },
      { name: 'Raspberry Pi', percent: 88 },
      { name: 'Sensor Interfacing', percent: 88 },
    ],
  },
  {
    title: 'Programming',
    icon: <Code2 size={22} />,
    glowClass: 'glow-cyan',
    color: '#38bdf8',
    skills: [
      { name: 'C', percent: 92 },
      { name: 'Python', percent: 90 },
      { name: 'Java', percent: 82 },
      { name: 'JavaScript', percent: 87 },
      { name: 'TypeScript', percent: 80 },
    ],
  },
  {
    title: 'Web Development',
    icon: <Globe size={22} />,
    glowClass: 'glow-purple',
    color: '#8b5cf6',
    skills: [
      { name: 'React / Next.js', percent: 88 },
      { name: 'Node.js', percent: 85 },
      { name: 'Django', percent: 80 },
      { name: 'MongoDB', percent: 83 },
      { name: 'Tailwind CSS/Angular.js', percent: 90 },
    ],
  },
  {
    title: 'AI & Computer Vision',
    icon: <Eye size={22} />,
    glowClass: 'glow-pink',
    color: '#f472b6',
    skills: [
      { name: 'OpenCV', percent: 92 },
      { name: 'MediaPipe', percent: 85 },
      { name: 'Computer Vision', percent: 90 },
    ],
  },
  {
    title: 'Systems',
    icon: <Settings size={22} />,
    glowClass: 'glow-green',
    color: '#4ade80',
    skills: [
      { name: 'Linux(debian)', percent: 88 },
      { name: 'Git & GitHub', percent: 90 },
      { name: 'Computer Networks', percent: 80 },
    ],
  },
]

const SkillCard = ({ category, index }) => {
  const [cardRef, inView] = useInView({
    triggerOnce: false,
    threshold: 0.1,
  })

  // Alternating entry directions
  const initialX = index % 2 === 0 ? -60 : 60

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, x: initialX }}
      animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: initialX }}
      transition={{ duration: 0.8, delay: index * 0.08, type: 'spring', stiffness: 60 }}
      whileHover={{ y: -6, scale: 1.02 }}
      className={`glass-card premium-pulse-card p-8 rounded-2xl border border-white/5 relative flex flex-col justify-between overflow-hidden group`}
      style={{
        '--card-glow-color': `${category.color}73`,
        '--card-glow-bg': `${category.color}0d`,
        '--card-glow-shadow': `${category.color}40`,
      }}
    >
      {/* Background radial glow */}
      <div className={`absolute top-0 right-0 w-24 h-24 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none blur-3xl`} style={{ backgroundColor: `${category.color}15` }} />

      <div>
        {/* Header */}
        <div className="flex items-center gap-4 mb-8 pb-4 border-b border-white/5">
          <div
            className="p-3 rounded-xl flex-shrink-0 transition-transform duration-500 group-hover:rotate-[360deg]"
            style={{ backgroundColor: `${category.color}15`, color: category.color }}
          >
            {category.icon}
          </div>
          <h3 className="text-lg md:text-xl font-display font-extrabold text-white tracking-wide">
            {category.title}
          </h3>
        </div>

        {/* Skill details with percentage bars */}
        <div className="space-y-6">
          {category.skills.map((skill, idx) => (
            <div key={idx} className="space-y-2">
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-text-secondary font-medium">{skill.name}</span>
                <span className="text-white font-bold">{skill.percent}%</span>
              </div>
              <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden relative">
                <motion.div
                  initial={{ width: 0 }}
                  animate={inView ? { width: `${skill.percent}%` } : { width: 0 }}
                  transition={{ duration: 1.2, delay: idx * 0.1, ease: 'easeOut' }}
                  className="absolute left-0 top-0 h-full rounded-full transition-all duration-300 group-hover:!w-full group-hover:duration-500"
                  style={{
                    background: `linear-gradient(to right, ${category.color}, #ffffff)`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

const SkillsBoard = () => {
  const [ref, inView] = useInView({
    triggerOnce: false,
    threshold: 0.1,
  })

  return (
    <section id="skills" className="relative py-28 px-6 bg-[#050508] border-t border-white/5 overflow-hidden">
      {/* Ambient background blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-accent-purple/3 blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">

        {/* Heading */}
        <div ref={ref} className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold text-white mt-2 leading-none">
              SKILLS.
            </h2>
          </motion.div>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="w-16 h-[2px] bg-accent-primary hidden md:block mb-4 origin-left"
          />
        </div>

        {/* Grid of Categories */}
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
