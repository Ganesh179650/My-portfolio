import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'

const CustomCursor = () => {
  const dotRef = useRef(null)

  useEffect(() => {
    const dot = dotRef.current
    if (!dot) return

    // Set initial position out of view
    gsap.set(dot, { x: -100, y: -100 })

    const handleMouseMove = (e) => {
      gsap.set(dot, { x: e.clientX, y: e.clientY })
    }

    window.addEventListener('mousemove', handleMouseMove)

    // Interactive event listeners
    const handleMouseOver = (e) => {
      const target = e.target

      // Check if hovering link, button, or clickable item
      const isClickable = 
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.closest('a') || 
        target.closest('button') ||
        target.classList.contains('cursor-pointer')

      // Check if hovering project card
      const isProjectCard = target.closest('.project-card-interactive')

      if (isProjectCard) {
        gsap.to(dot, { scale: 2.2, backgroundColor: '#4ade80', duration: 0.2 })
      } else if (isClickable) {
        gsap.to(dot, { scale: 1.8, backgroundColor: '#38bdf8', duration: 0.2 })
      } else {
        gsap.to(dot, { scale: 1.0, backgroundColor: '#ffffff', duration: 0.2 })
      }
    }

    const handleMouseDown = () => {
      gsap.to(dot, { scale: 0.7, duration: 0.1 })
    }

    const handleMouseUp = () => {
      gsap.to(dot, { scale: 1.0, duration: 0.1 })
    }

    window.addEventListener('mouseover', handleMouseOver)
    window.addEventListener('mousedown', handleMouseDown)
    window.addEventListener('mouseup', handleMouseUp)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseover', handleMouseOver)
      window.removeEventListener('mousedown', handleMouseDown)
      window.removeEventListener('mouseup', handleMouseUp)
    }
  }, [])

  return (
    <div ref={dotRef} className="cursor-dot hidden md:block" />
  )
}

export default CustomCursor
