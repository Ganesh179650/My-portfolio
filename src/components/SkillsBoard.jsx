import React from 'react'
import { motion } from 'framer-motion'
import { Cpu, Eye, Globe, Network } from 'lucide-react'
import '../styles/morphisms.css'

const SkillsBoard = () => {
  const skillCategories = [
    {
      title: 'Embedded Systems',
      icon: <Cpu className="text-accent-primary" size={24} />,
      skills: ['Embedded C', 'Python', 'Java', 'ESP32', 'Arduino', 'Linux (Debian)'],
    },
    {
      title: 'AI & Vision',
      icon: <Eye className="text-accent-primary" size={24} />,
      skills: ['OpenCV', 'MediaPipe', 'Computer Vision'],
    },
    {
      title: 'Web Development',
      icon: <Globe className="text-accent-secondary" size={24} />,
      skills: ['React', 'Node.js', 'MongoDB', 'Firebase', 'GitHub'],
    },
    {
      title: 'Networking & IoT',
      icon: <Network className="text-accent-secondary" size={24} />,
      skills: ['Computer Networks', 'IoT Systems', 'IoT'],
    },
  ]

  return (
    <section id="skills" className="relative py-24 px-6 overflow-hidden bg-clay-grad-1">
      {/* Telemetry Indicator LEDs in background panel */}
      <div className="absolute top-10 left-20 w-2.5 h-2.5 rounded-full bg-accent-primary animate-ping" />
      <div className="absolute bottom-10 right-16 w-2.5 h-2.5 rounded-full bg-accent-secondary animate-ping" style={{ animationDelay: '1.4s' }} />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight drop-shadow-md">
            Skills
          </h2>
          <div className="w-24 h-2 bg-accent-primary rounded mx-auto mt-4 shadow-[0_0_10px_rgba(0,180,255,0.5)]" />
        </div>

        {/* Giant Floating Clay Board */}
        <div className="clay-board p-8 md:p-14 relative max-w-5xl mx-auto">
          {/* Custom sculpted clay rivets/screws at corners for skeuo-clay feel */}
          <div className="absolute top-5 left-5 w-5 h-5 rounded-full bg-[#3C434C] shadow-[inset_0_1px_2px_rgba(255,255,255,0.2)] flex items-center justify-center border border-black/30">
            <div className="w-1.5 h-1.5 rounded-full bg-accent-primary" />
          </div>
          <div className="absolute top-5 right-5 w-5 h-5 rounded-full bg-[#3C434C] shadow-[inset_0_1px_2px_rgba(255,255,255,0.2)] flex items-center justify-center border border-black/30">
            <div className="w-1.5 h-1.5 rounded-full bg-accent-primary" />
          </div>
          <div className="absolute bottom-5 left-5 w-5 h-5 rounded-full bg-[#3C434C] shadow-[inset_0_1px_2px_rgba(255,255,255,0.2)] flex items-center justify-center border border-black/30">
            <div className="w-1.5 h-1.5 rounded-full bg-accent-secondary" />
          </div>
          <div className="absolute bottom-5 right-5 w-5 h-5 rounded-full bg-[#3C434C] shadow-[inset_0_1px_2px_rgba(255,255,255,0.2)] flex items-center justify-center border border-black/30">
            <div className="w-1.5 h-1.5 rounded-full bg-accent-secondary" />
          </div>

          {/* Grid of Categories */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {skillCategories.map((category, catIndex) => (
              <div
                key={catIndex}
                className={`p-6 md:p-8 rounded-lg flex flex-col ${
                  catIndex === 0 ? 'clay-card-cyan' :
                  catIndex === 1 ? 'clay-card-violet' :
                  catIndex === 2 ? 'clay-card-emerald' :
                  'clay-card-amber'
                }`}
              >
                {/* Category Header */}
                <div className="flex items-center gap-4 mb-6 pb-4 border-b border-white/10">
                  <div className="p-3 bg-black/40 rounded-lg shadow-md text-white flex-shrink-0 border border-white/10">
                    {category.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white tracking-wide">
                    {category.title}
                  </h3>
                </div>
 
                {/* Skills Badges Grid */}
                <div className="flex flex-wrap gap-3.5 mt-2">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skillIndex}
                      whileHover={{ y: -6, scale: 1.05, boxShadow: '0 12px 20px rgba(0,0,0,0.3)' }}
                      whileTap={{ scale: 0.95 }}
                      className="clay-badge text-sm md:text-base cursor-pointer"
                    >
                      <span>{skill}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default SkillsBoard
