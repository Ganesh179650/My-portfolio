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
    techStack: ['Python', 'OpenCV', 'Email Alerts', 'ESP32'],
    liveLink: null,
    githubLink: 'https://github.com/Ganesh179650/TruckDriverAlertSystem',
    colors: { light: '#D4A574', dark: '#A67C52' },
  },
  {
    id: 2,
    title: 'Healthcare Platform',
    date: 'November 2025',
    description: 'Centralized healthcare platform bridging providers and communities with appointment scheduling and health records.',
    techStack: ['React', 'Node.js', 'MongoDB', 'Responsive Design'],
    liveLink: 'https://health-connect-kjex.onrender.com',
    githubLink: 'https://github.com/Ganesh179650/csp',
    colors: { light: '#E8956E', dark: '#C9713F' },
  },
  {
    id: 3,
    title: 'Hand Gesture Drawing ',
    date: 'May 2025',
    description: 'Real-time gesture recognition for contactless digital drawing using MediaPipe and computer vision.',
    techStack: ['MediaPipe', 'OpenCV', 'JavaScript', 'Canvas API'],
    liveLink: null,
    githubLink: 'https://github.com/Ganesh179650/HandGestureDrawing_computerVision',
    colors: { light: '#B89CC4', dark: '#8B6BA8' },
  },
  {
    id: 4,
    title: 'QR Security Scanner',
    date: 'December 2025',
    description: 'PWA for scanning and analyzing QR codes for security threats with real-time risk assessment.',
    techStack: ['React', 'PWA', 'Security Analysis'],
    liveLink: 'https://qr-security.onrender.com',
    githubLink: 'https://github.com/Ganesh179650/qr-security',
    colors: { light: '#7BC67B', dark: '#4A8C4A' },
  },

  {
    id: 5,
    title: 'AgriRent – Smart Farm Equipment Rental',
    date: 'January 2026',
    description: 'Digital agriculture platform connecting farmers with equipment owners for affordable machinery rentals, reducing operational costs and improving productivity.',
    techStack: ['React', 'Node.js', 'MongoDB', 'Agriculture Tech'],
    liveLink: 'https://agrirent-1t5r.onrender.com',
    githubLink: 'https://github.com/Ganesh179650/Agrirent',
    colors: { light: '#90EE90', dark: '#228B22' },
  },
]

const ProjectShowcase = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section id="projects" className="relative py-20 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="neo-text text-4xl md:text-5xl font-bold mb-4 border-4 border-black bg-white p-4 inline-block">
            Projects
          </h2>
          <p className="text-text-secondary text-lg mt-4">
            Innovative solutions in IoT, Computer Vision, and Web Development
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default ProjectShowcase
