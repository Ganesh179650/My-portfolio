import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, Github, Eye, Heart, Hand, Shield, Layout } from 'lucide-react'
import { Canvas } from '@react-three/fiber'
import { useInView } from 'react-intersection-observer'
import '../styles/morphisms.css'

// 3D Components for each project
function Eye3D() {
  return (
    <div className="w-16 h-16 flex items-center justify-center">
      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center animate-pulse">
        <Eye size={24} className="text-white" />
      </div>
    </div>
  )
}

function Heart3D() {
  return (
    <div className="w-16 h-16 flex items-center justify-center">
      <motion.div
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 1, repeat: Infinity }}
      >
        <Heart size={48} className="text-red-400" fill="#f87171" />
      </motion.div>
    </div>
  )
}

function Hand3D({ mouseX, mouseY }) {
  return (
    <div className="w-16 h-16 flex items-center justify-center">
      <motion.div
        animate={{ rotate: mouseX * 10 }}
        transition={{ type: 'spring', stiffness: 300 }}
      >
        <Hand size={48} className="text-purple-400" />
      </motion.div>
    </div>
  )
}

function Shield3D() {
  return (
    <div className="w-16 h-16 flex items-center justify-center">
      <motion.div
        animate={{ rotateY: [0, 360] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <Shield size={48} className="text-green-400" />
      </motion.div>
    </div>
  )
}

function Layout3D() {
  return (
    <div className="w-16 h-16 flex items-center justify-center">
      <Layout size={48} className="text-amber-400" />
    </div>
  )
}

const ProjectCard = ({ project, index }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })
  const [mouseX, setMouseX] = useState(0)
  const [mouseY, setMouseY] = useState(0)

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1
    const y = ((e.clientY - rect.top) / rect.height) * 2 - 1
    setMouseX(x)
    setMouseY(y)
  }

  const getIcon = () => {
    switch (project.id) {
      case 1: return <Eye3D />
      case 2: return <Heart3D />
      case 3: return <Hand3D mouseX={mouseX} mouseY={mouseY} />
      case 4: return <Shield3D />
      case 5: return <Layout3D />
      default: return null
    }
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      className={`claymorphism claymorphism-hover clay-card-${project.id} p-6 relative overflow-hidden`}
      style={{
        background: `linear-gradient(145deg, ${project.colors.light}, ${project.colors.dark})`,
      }}
    >
      {/* 3D Icon */}
      <motion.div
        className="absolute top-4 right-4"
        whileHover={{ scale: 1.2, rotate: 10 }}
        transition={{ type: 'spring', stiffness: 300 }}
      >
        {getIcon()}
      </motion.div>

      {/* Project Title */}
      <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
      <p className="text-sm text-white/80 mb-4">{project.date}</p>

      {/* Description */}
      <p className="text-white/90 mb-4 leading-relaxed">{project.description}</p>

      {/* Tech Stack */}
      <div className="flex flex-wrap gap-2 mb-4">
        {project.techStack.map((tech, i) => (
          <span
            key={i}
            className="px-3 py-1 bg-white/20 rounded-full text-sm text-white backdrop-blur-sm"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Links */}
      <div className="flex gap-4 mt-4">
        {project.liveLink && (
          <motion.a
            href={project.liveLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-white hover:text-accent-primary transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <ExternalLink size={20} />
            Live Demo
          </motion.a>
        )}
        {project.githubLink && (
          <motion.a
            href={project.githubLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-white hover:text-accent-primary transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Github size={20} />
            Code
          </motion.a>
        )}
      </div>

      {/* Hover Effect Overlay */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none"
      />
    </motion.div>
  )
}

export default ProjectCard
