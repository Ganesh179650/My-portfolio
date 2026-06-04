import React, { useEffect, useState, useRef } from 'react'
import gsap from 'gsap'

const Preloader = ({ onComplete }) => {
  const [progress, setProgress] = useState(0)
  const [statusIndex, setStatusIndex] = useState(0)
  const containerRef = useRef(null)
  const counterRef = useRef(null)
  const progressBarRef = useRef(null)
  const statusRef = useRef(null)

  const statusTexts = [
    'INITIALIZING SYSTEM...',
    'LOADING HARDWARE DRIVERS...',
    'CONNECTING NETWORK PROTOCOLS...',
    'UPDATING TELEMETRY DATA...',
    'WELCOME.'
  ]

  useEffect(() => {
    // Progress counter animation using GSAP
    const obj = { value: 0 }
    
    // Status text switcher timeline
    const statusTimeline = gsap.timeline()
    statusTexts.forEach((text, i) => {
      statusTimeline.to({}, {
        duration: 0.5,
        onStart: () => setStatusIndex(i),
        delay: i === 0 ? 0 : 0.4
      })
    })

    gsap.to(obj, {
      value: 100,
      duration: 2.5,
      ease: 'power2.out',
      onUpdate: () => {
        setProgress(Math.floor(obj.value))
      },
      onComplete: () => {
        // Exit Animation
        const exitTimeline = gsap.timeline({
          onComplete: () => {
            if (onComplete) onComplete()
          }
        })

        exitTimeline.to([counterRef.current, statusRef.current], {
          opacity: 0,
          y: -20,
          duration: 0.4,
          ease: 'power2.in'
        })
        .to(progressBarRef.current, {
          scaleX: 0,
          transformOrigin: 'left center',
          duration: 0.3,
          ease: 'power2.in'
        })
        .to(containerRef.current, {
          clipPath: 'inset(0 0 100% 0)',
          duration: 0.8,
          ease: 'power4.inOut'
        })
      }
    })
  }, [onComplete])

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 w-screen h-screen z-[9999] bg-[#050508] flex flex-col justify-between p-12 select-none overflow-hidden"
      style={{ clipPath: 'inset(0 0 0% 0)' }}
    >
      {/* Top section with branding */}
      <div className="flex justify-between items-center w-full font-mono text-[10px] text-accent-primary tracking-widest">
        <div>SYS_INIT_V2.0</div>
        <div>PEDDIREDDY GANESH REDDY</div>
      </div>

      {/* Center counter */}
      <div className="flex flex-col items-center justify-center flex-grow">
        <h1
          ref={counterRef}
          className="text-[15vw] font-display font-extrabold text-white leading-none tracking-tighter"
        >
          {progress.toString().padStart(3, '0')}
        </h1>
        <p
          ref={statusRef}
          className="font-mono text-xs md:text-sm text-text-secondary tracking-widest h-6"
        >
          {statusTexts[statusIndex]}
        </p>
      </div>

      {/* Bottom loading bar */}
      <div className="w-full flex flex-col gap-2 font-mono text-[9px] text-text-muted">
        <div className="flex justify-between">
          <div>LOADING_RESOURCE_STREAM</div>
          <div>{progress}%</div>
        </div>
        <div className="w-full h-[2px] bg-white/5 relative overflow-hidden">
          <div
            ref={progressBarRef}
            className="absolute left-0 top-0 h-full bg-accent-primary transition-all duration-75"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  )
}

export default Preloader
