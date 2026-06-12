import React from 'react'

const Marquee = ({ text, speed = 25 }) => {
  const repeatedText = Array(10).fill(text).join(' ')

  return (
    <div
      className="w-full overflow-hidden flex select-none relative z-10"
      style={{ background: '#FFE600', borderTop: '4px solid #0a0a0a', borderBottom: '4px solid #0a0a0a' }}
    >
      <div
        className="nb-marquee whitespace-nowrap flex items-center py-4 text-xs font-mono font-bold uppercase tracking-widest text-nb-black gap-4"
        style={{ animationDuration: `${speed}s` }}
      >
        <span className="inline-block">{repeatedText}</span>
      </div>
    </div>
  )
}

export default Marquee
