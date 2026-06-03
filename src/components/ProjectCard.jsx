import React, { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { ExternalLink, Github } from 'lucide-react'
import '../styles/morphisms.css'

// 1. Animated Eye Toy (Project 1)
function EyeToy() {
  return (
    <svg width="70" height="70" viewBox="0 0 100 100" className="drop-shadow-lg">
      <defs>
        <radialGradient id="eyeSclera" cx="35%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="70%" stopColor="#f1f5f9" />
          <stop offset="100%" stopColor="#cbd5e1" />
        </radialGradient>
        <radialGradient id="eyeIris" cx="35%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="75%" stopColor="#0284c7" />
          <stop offset="100%" stopColor="#0369a1" />
        </radialGradient>
      </defs>
      
      {/* Outer Eyelid Backing (Puffy) */}
      <path d="M10,50 Q50,15 90,50 Q50,85 10,50 Z" fill="#b45309" opacity="0.3" />
      
      {/* Eye Socket Sclera */}
      <path d="M15,50 Q50,20 85,50 Q50,80 15,50 Z" fill="url(#eyeSclera)" />
      
      {/* Pupil & Iris Group (animated looking around) */}
      <g style={{ animation: 'lookAround 4s ease-in-out infinite' }}>
        {/* Iris */}
        <circle cx="50" cy="50" r="18" fill="url(#eyeIris)" />
        {/* Pupil */}
        <circle cx="50" cy="50" r="9" fill="#0f172a" />
        {/* Highlight bead */}
        <circle cx="45" cy="45" r="4" fill="#ffffff" opacity="0.9" />
      </g>
      
      {/* Outer Eyelid Overlay */}
      <path d="M15,50 Q50,20 85,50" fill="none" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" />
      <path d="M15,50 Q50,80 85,50" fill="none" stroke="#d97706" strokeWidth="4" strokeLinecap="round" />

      <style>{`
        @keyframes lookAround {
          0%, 100% { transform: translate(0, 0); }
          20% { transform: translate(6px, -4px); }
          40% { transform: translate(-6px, 2px); }
          60% { transform: translate(4px, 5px); }
          80% { transform: translate(-3px, -3px); }
        }
      `}</style>
    </svg>
  )
}

// 2. Soft Animated Heart (Project 2)
function HeartToy() {
  return (
    <svg width="70" height="70" viewBox="0 0 100 100" className="drop-shadow-lg" style={{ animation: 'heartbeat 1.5s ease-in-out infinite' }}>
      <defs>
        <radialGradient id="heartGrad" cx="30%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#fda4af" />
          <stop offset="25%" stopColor="#f43f5e" />
          <stop offset="100%" stopColor="#9f1239" />
        </radialGradient>
      </defs>
      
      {/* 3D Puffy Heart Shape */}
      <path
        d="M50,80 C50,80 15,55 15,35 C15,20 28,15 40,25 C45,28 50,33 50,33 C50,33 55,28 60,25 C72,15 85,20 85,35 C85,55 50,80 50,80 Z"
        fill="url(#heartGrad)"
      />
      
      {/* Specular Highlight Ellipse */}
      <ellipse cx="32" cy="32" rx="6" ry="10" transform="rotate(-30 32 32)" fill="#ffffff" opacity="0.6" />
      
      <style>{`
        @keyframes heartbeat {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.12); }
        }
      `}</style>
    </svg>
  )
}

// 3. 3D Hand Sculpture (Project 3)
function HandToy() {
  return (
    <svg width="70" height="70" viewBox="0 0 100 100" className="drop-shadow-lg" style={{ animation: 'gentleWave 3s ease-in-out infinite' }}>
      <defs>
        <radialGradient id="handGrad" cx="30%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#c084fc" />
          <stop offset="30%" stopColor="#8b5cf6" />
          <stop offset="100%" stopColor="#5b21b6" />
        </radialGradient>
      </defs>
      
      {/* Cute Chubby Hand */}
      <g fill="url(#handGrad)">
        {/* Palm */}
        <rect x="28" y="45" width="40" height="35" rx="18" />
        {/* Thumb */}
        <rect x="12" y="52" width="20" height="14" rx="7" transform="rotate(-30 18 58)" />
        {/* Index Finger */}
        <rect x="30" y="20" width="10" height="32" rx="5" />
        {/* Middle Finger */}
        <rect x="43" y="15" width="10" height="36" rx="5" />
        {/* Ring Finger */}
        <rect x="56" y="18" width="10" height="32" rx="5" />
        {/* Pinky Finger */}
        <rect x="68" y="28" width="9" height="24" rx="4.5" />
      </g>
      
      {/* Highlight Beads on Palm & Fingers */}
      <circle cx="34" cy="28" r="2.5" fill="#ffffff" opacity="0.5" />
      <circle cx="47" cy="22" r="2.5" fill="#ffffff" opacity="0.5" />
      <circle cx="60" cy="26" r="2.5" fill="#ffffff" opacity="0.5" />
      <ellipse cx="48" cy="60" rx="6" ry="12" fill="#ffffff" opacity="0.25" />

      <style>{`
        @keyframes gentleWave {
          0%, 100% { transform: rotate(0deg); }
          50% { transform: rotate(12deg); }
        }
      `}</style>
    </svg>
  )
}

// 4. Animated QR Cube (Project 4)
function QRCubeToy() {
  return (
    <div className="w-16 h-16 flex items-center justify-center" style={{ perspective: '800px' }}>
      <div className="w-12 h-12 relative transform-style-3d animate-cube-spin">
        {/* Front Face */}
        <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-emerald-400 to-emerald-600 shadow-inner flex items-center justify-center border border-emerald-300/30 transform translate-z-6">
          <div className="w-6 h-6 border-2 border-white rounded flex items-center justify-center">
            <div className="w-3 h-3 bg-white rounded-sm" />
          </div>
        </div>
        {/* Back Face */}
        <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-emerald-600 to-emerald-800 flex items-center justify-center border border-emerald-500/20 transform rotate-y-180 -translate-z-6">
          <div className="w-6 h-6 border-2 border-white/80 rounded" />
        </div>
        {/* Top Face */}
        <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-emerald-300 to-emerald-500 flex items-center justify-center border border-emerald-200/20 transform rotate-x-90 translate-y-[-24px]">
          <div className="w-4 h-4 bg-white/70 rounded-sm" />
        </div>
        {/* Bottom Face */}
        <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-emerald-700 to-emerald-900 transform -rotate-x-90 translate-y-[24px]" />
        {/* Left Face */}
        <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-emerald-500 to-emerald-700 transform -rotate-y-90 translate-x-[-24px]" />
        {/* Right Face */}
        <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-emerald-500 to-emerald-700 transform rotate-y-90 translate-x-[24px]" />
      </div>
      
      <style>{`
        .transform-style-3d {
          transform-style: preserve-3d;
        }
        .translate-z-6 {
          transform: translateZ(24px);
        }
        .-translate-z-6 {
          transform: rotateY(180deg) translateZ(24px);
        }
        @keyframes cubeSpin {
          0% { transform: rotateX(-20deg) rotateY(0deg); }
          100% { transform: rotateX(-20deg) rotateY(360deg); }
        }
        .animate-cube-spin {
          animation: cubeSpin 6s linear infinite;
        }
      `}</style>
    </div>
  )
}

// 5. Mini Sprout Toy (Project 5)
function SproutToy() {
  return (
    <svg width="70" height="70" viewBox="0 0 100 100" className="drop-shadow-lg" style={{ animation: 'floatSprout 2.5s ease-in-out infinite' }}>
      <defs>
        <radialGradient id="soilGrad" cx="30%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#d97706" />
          <stop offset="100%" stopColor="#78350f" />
        </radialGradient>
        <radialGradient id="leafGrad" cx="30%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#4ade80" />
          <stop offset="60%" stopColor="#16a34a" />
          <stop offset="100%" stopColor="#14532d" />
        </radialGradient>
      </defs>
      
      {/* Soil base */}
      <ellipse cx="50" cy="75" rx="22" ry="8" fill="url(#soilGrad)" />
      
      {/* Stem */}
      <path d="M50,75 Q50,45 60,35" fill="none" stroke="#16a34a" strokeWidth="6" strokeLinecap="round" />
      
      {/* Left Leaf */}
      <path d="M50,60 Q28,45 42,32 Q50,48 50,60 Z" fill="url(#leafGrad)" />
      <ellipse cx="38" cy="42" rx="2" ry="5" transform="rotate(-30 38 42)" fill="#ffffff" opacity="0.4" />

      {/* Right Leaf */}
      <path d="M54,48 Q74,32 64,22 Q54,34 54,48 Z" fill="url(#leafGrad)" />
      <ellipse cx="61" cy="30" rx="1.5" ry="4" transform="rotate(30 61 30)" fill="#ffffff" opacity="0.4" />

      <style>{`
        @keyframes floatSprout {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-8px) rotate(3deg); }
        }
      `}</style>
    </svg>
  )
}

const ProjectCard = ({ project, index }) => {
  const cardRef = useRef(null)
  const [inViewRef, inView] = useInView({
    triggerOnce: false,
    threshold: 0.01,
    rootMargin: "150px 0px 150px 0px"
  })
  
  // Combine refs
  const setRefs = (node) => {
    cardRef.current = node
    inViewRef(node)
  }
  
  // Mouse position state for 3D tilt
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [hovered, setHovered] = useState(false)

  const handleMouseMove = (e) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    
    // Normalize coordinates to -1 to 1 range
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1
    const y = ((e.clientY - rect.top) / rect.height) * 2 - 1
    
    // Scale down rotation severity
    setTilt({ x: x * 8, y: y * -8 })
  }

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 })
    setHovered(false)
  }

  const getIcon = () => {
    switch (project.id) {
      case 1: return <EyeToy />
      case 2: return <HeartToy />
      case 3: return <HandToy />
      case 4: return <QRCubeToy />
      case 5: return <SproutToy />
      default: return null
    }
  }

  const getInitialDirection = () => {
    switch (index % 5) {
      case 0:
        return { opacity: 0, x: -120, y: 0 }
      case 1:
        return { opacity: 0, x: 0, y: -120 }
      case 2:
        return { opacity: 0, x: 120, y: 0 }
      case 3:
        return { opacity: 0, x: -120, y: 120 }
      case 4:
        return { opacity: 0, x: 120, y: 120 }
      default:
        return { opacity: 0, y: 120 }
    }
  }

  return (
    <motion.div
      ref={setRefs}
      initial={getInitialDirection()}
      animate={inView ? { opacity: 1, x: 0, y: 0 } : getInitialDirection()}
      transition={inView
        ? { duration: 0.8, delay: index * 0.08, type: 'spring', damping: 20, stiffness: 65 }
        : { duration: 1.5, ease: 'easeOut' }
      }
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      className={`clay-card ${project.clayClass} p-8 flex flex-col justify-between relative`}
      style={{
        transformStyle: 'preserve-3d',
        transform: hovered 
          ? `perspective(1000px) scale(1.05) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)` 
          : 'perspective(1000px) scale(1) rotateX(0deg) rotateY(0deg)',
        boxShadow: hovered 
          ? '0 30px 60px rgba(0, 0, 0, 0.45), inset 4px 4px 10px rgba(255, 255, 255, 0.3), inset -4px -4px 12px rgba(0, 0, 0, 0.3)'
          : '0 20px 40px rgba(0, 0, 0, 0.25), inset 4px 4px 10px rgba(255, 255, 255, 0.2), inset -4px -4px 12px rgba(0, 0, 0, 0.4)',
        transition: hovered ? 'transform 0.1s ease-out, box-shadow 0.2s ease' : 'transform 0.5s ease, box-shadow 0.5s ease'
      }}
    >
      
      {/* Header with floating 3D Clay Toy */}
      <div className="flex justify-between items-start gap-4 mb-6">
        <div>
          <span className="text-white/70 text-xs font-bold font-mono uppercase tracking-wider bg-black/35 px-3 py-1.5 rounded border border-white/5 shadow-inner">
            {project.date}
          </span>
          <h3 className="text-2xl font-bold text-white tracking-tight mt-3">
            {project.title}
          </h3>
        </div>
        {/* Floating 3D Icon */}
        <div className="flex-shrink-0 bg-[#2A3138] border border-white/5 p-2.5 rounded shadow-inner backdrop-blur-sm">
          {getIcon()}
        </div>
      </div>

      {/* Description */}
      <p className="text-white/90 text-sm md:text-base leading-relaxed mb-6 flex-grow">
        {project.description}
      </p>

      {/* Tech Stack Puffy Capsules */}
      <div className="flex flex-wrap gap-2.5 mb-8">
        {project.techStack.map((tech, i) => (
          <span
            key={i}
            className="px-3.5 py-1.5 bg-[#1E2328] border border-white/5 rounded-sm text-xs font-mono font-semibold text-text-secondary tracking-wide shadow-inner"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-5 mt-auto pt-4 border-t border-white/10">
        {project.githubLink && (
          <a
            href={project.githubLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-white hover:text-accent-primary font-semibold text-sm transition-all font-mono uppercase tracking-wider"
          >
            <Github size={18} />
            Code
          </a>
        )}
        {project.liveLink && (
          <a
            href={project.liveLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-[#00B4FF] text-[#1E2328] px-4 py-2 rounded font-mono font-bold text-xs uppercase tracking-wider shadow-[0_2px_4px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.35)] hover:bg-[#1cbaff] transition-all ml-auto"
          >
            <ExternalLink size={14} />
            Demo
          </a>
        )}
      </div>

      {/* Specular Highlight Sheen overlay */}
      <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-white/10 to-transparent pointer-events-none" />
    </motion.div>
  )
}

export default ProjectCard
