import React from 'react'

const Marquee = ({ text, speed = 25 }) => {
  const repeatedText = Array(8).fill(text).join(' ')

  return (
    <div className="w-full py-6 bg-[#0a0a12] border-y border-white/5 overflow-hidden flex select-none relative z-10">
      <div className="animate-marquee whitespace-nowrap flex text-[10px] md:text-xs font-mono font-bold uppercase tracking-widest text-[#4ade80]/75 gap-4">
        <span className="inline-block">{repeatedText}</span>
      </div>
      
      {/* CSS overlay to ensure smooth animation and infinite illusion */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee ${speed}s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  )
}

export default Marquee
