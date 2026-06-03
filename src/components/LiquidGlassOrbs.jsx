import React from 'react'
import '../styles/morphisms.css'

const LiquidGlassOrbs = () => {
  const orbs = [
    { size: 400, top: '10%', left: '10%', delay: 0 },
    { size: 300, top: '60%', left: '80%', delay: 2 },
    { size: 350, top: '40%', left: '50%', delay: 4 },
    { size: 250, top: '80%', left: '20%', delay: 1 },
    { size: 320, top: '20%', left: '70%', delay: 3 },
  ]

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {orbs.map((orb, index) => (
        <div
          key={index}
          className="liquid-orb animate-float"
          style={{
            width: orb.size,
            height: orb.size,
            top: orb.top,
            left: orb.left,
            animationDelay: `${orb.delay}s`,
          }}
        />
      ))}
    </div>
  )
}

export default LiquidGlassOrbs
