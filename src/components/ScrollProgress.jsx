import React, { useEffect, useState } from 'react'

const ScrollProgress = () => {
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight
      if (totalHeight > 0) {
        const progress = (window.scrollY / totalHeight) * 100
        setScrollProgress(progress)
      }
    }

    window.addEventListener('scroll', handleScroll)
    // Run once initially
    handleScroll()

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="fixed top-0 right-0 h-full w-[3px] z-[9998] bg-white/5 pointer-events-none">
      <div
        className="w-full bg-gradient-to-b from-accent-primary via-accent-cyan to-accent-pink origin-top transition-all duration-75"
        style={{ height: `${scrollProgress}%` }}
      />
    </div>
  )
}

export default ScrollProgress
