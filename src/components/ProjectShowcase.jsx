import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import ProjectCard from './ProjectCard'
import '../styles/morphisms.css'

const projects = [
  {
    id: 1,
    title: 'Truck Driver Alert System',
    date: 'May 2025',
    description: 'Computer vision safety solution monitoring driver fatigue using real-time eye tracking and alert notifications.',
    techStack: ['Python', 'OpenCV', 'ESP32'],
    liveLink: null,
    githubLink: 'https://github.com/Ganesh179650/TruckDriverAlertSystem',
    clayClass: 'clay-card-amber',
  },
  {
    id: 2,
    title: 'Healthcare Platform',
    date: 'November 2025',
    description: 'Centralized healthcare platform bridging providers and communities with appointment scheduling and health records.',
    techStack: ['React', 'Node.js', 'MongoDB'],
    liveLink: 'https://health-connect-kjex.onrender.com',
    githubLink: 'https://github.com/Ganesh179650/csp',
    clayClass: 'clay-card-rose',
  },
  {
    id: 3,
    title: 'Hand Gesture Drawing',
    date: 'May 2025',
    description: 'Real-time gesture recognition for contactless digital drawing using MediaPipe and computer vision.',
    techStack: ['MediaPipe', 'OpenCV', 'JavaScript'],
    liveLink: null,
    githubLink: 'https://github.com/Ganesh179650/HandGestureDrawing_computerVision',
    clayClass: 'clay-card-violet',
  },
  {
    id: 4,
    title: 'QR Security Scanner',
    date: 'December 2025',
    description: 'Progressive Web Application (PWA) for scanning and analyzing QR codes for security threats with real-time risk assessment.',
    techStack: ['React', 'PWA', 'Security API'],
    liveLink: 'https://qr-security.onrender.com',
    githubLink: 'https://github.com/Ganesh179650/qr-security',
    clayClass: 'clay-card-emerald',
  },
  {
    id: 5,
    title: 'AgriRent – Smart Farm Equipment Rental',
    date: 'January 2026',
    description: 'Digital agriculture platform connecting farmers with equipment owners for affordable machinery rentals, reducing operational costs and improving productivity.',
    techStack: ['React', 'Node.js', 'MongoDB', 'Agriculture Tech'],
    liveLink: 'https://agrirent-1t5r.onrender.com',
    githubLink: 'https://github.com/Ganesh179650/Agrirent',
    clayClass: 'clay-card-cyan',
  },
]

const ProjectShowcase = () => {
  const [ref, inView] = useInView({
    triggerOnce: false,
    threshold: 0.01,
    rootMargin: "150px 0px 150px 0px"
  })

  return (
    <section id="projects" className="relative py-24 px-6 overflow-hidden bg-clay-grad-1">
      {/* Telemetry background indicator LEDs */}
      <div className="absolute top-20 right-10 w-2.5 h-2.5 rounded-full bg-accent-primary animate-ping" style={{ animationDelay: '0.8s' }} />
      <div className="absolute bottom-10 left-10 w-2 h-2 rounded-full bg-accent-secondary animate-ping" style={{ animationDelay: '1.8s' }} />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Heading */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={inView ? { duration: 0.6 } : { duration: 1.2, ease: 'easeOut' }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight drop-shadow-md">
            Projects
          </h2>
          <div className="w-24 h-2 bg-accent-secondary rounded mx-auto mt-4 shadow-[0_0_10px_rgba(255,138,0,0.5)]" />
          <p className="text-text-secondary text-lg mt-4 max-w-xl mx-auto font-mono">

          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default ProjectShowcase
