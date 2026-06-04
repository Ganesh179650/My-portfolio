import React, { useRef, useEffect } from 'react'
import gsap from 'gsap'

const MagneticButton = ({ children, className = '', onClick, type = 'button' }) => {
  const buttonRef = useRef(null)

  useEffect(() => {
    const btn = buttonRef.current
    if (!btn) return

    const handleMouseMove = (e) => {
      const rect = btn.getBoundingClientRect()
      // Calculate mouse position relative to button center
      const x = e.clientX - rect.left - rect.width / 2
      const y = e.clientY - rect.top - rect.height / 2
      
      // Pull button towards mouse (max offset 20px)
      gsap.to(btn, {
        x: x * 0.35,
        y: y * 0.35,
        duration: 0.3,
        ease: 'power2.out',
      })
    }

    const handleMouseLeave = () => {
      // Spring back to center
      gsap.to(btn, {
        x: 0,
        y: 0,
        duration: 0.6,
        ease: 'elastic.out(1, 0.3)',
      })
    }

    btn.addEventListener('mousemove', handleMouseMove)
    btn.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      btn.removeEventListener('mousemove', handleMouseMove)
      btn.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [])

  return (
    <button
      ref={buttonRef}
      type={type}
      onClick={onClick}
      className={`relative inline-flex items-center justify-center transition-all ${className}`}
    >
      {children}
    </button>
  )
}

export default MagneticButton
