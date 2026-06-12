import React from 'react'
import { Github, Mail } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const techStack = []

  return (
    <footer className="bg-nb-yellow border-t-4 border-nb-black relative overflow-hidden">
      {/* Grid pattern */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(10,10,10,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(10,10,10,0.06) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="max-w-7xl mx-auto px-8 md:px-16 py-12 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-10">

          {/* Brand */}
          <div>
            <h3
              className="font-display font-bold text-nb-black uppercase leading-none"
              style={{ fontSize: 'clamp(1.8rem, 5vw, 3.5rem)', textShadow: '3px 3px 0 rgba(0,0,0,0.12)' }}
            >
              GANESH
              <br />
              REDDY.
            </h3>
            <p className="font-mono font-bold text-[11px] tracking-widest uppercase text-nb-black/60 mt-2">
              IoT Engineer • Computer Vision Dev • Full Stack Dev
            </p>
          </div>

          {/* Tech & social */}
          <div className="flex flex-col gap-5 items-start md:items-end">
            {/* Built with */}
            <div className="flex flex-wrap gap-2">
              {techStack.map((t) => (
                <span
                  key={t}
                  className="font-mono text-[10px] font-bold tracking-widest uppercase px-2 py-1"
                  style={{ border: '2px solid #0a0a0a', color: '#0a0a0a' }}
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Social icons */}
            <div className="flex gap-3">
              <a
                href="https://github.com/Ganesh179650/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-nb-black text-nb-yellow transition-all"
                style={{ border: '3px solid #0a0a0a', boxShadow: '4px 4px 0 #0a0a0a' }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translate(-2px,-2px)'
                  e.currentTarget.style.boxShadow = '6px 6px 0 #0a0a0a'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translate(0,0)'
                  e.currentTarget.style.boxShadow = '4px 4px 0 #0a0a0a'
                }}
              >
                <Github size={20} />
              </a>
              <a
                href="mailto:gr179650@gmail.com"
                className="p-3 bg-nb-black text-nb-yellow transition-all"
                style={{ border: '3px solid #0a0a0a', boxShadow: '4px 4px 0 #0a0a0a' }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translate(-2px,-2px)'
                  e.currentTarget.style.boxShadow = '6px 6px 0 #0a0a0a'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translate(0,0)'
                  e.currentTarget.style.boxShadow = '4px 4px 0 #0a0a0a'
                }}
              >
                <Mail size={20} />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div
          className="mt-10 pt-6 flex flex-col md:flex-row justify-between items-center gap-3"
          style={{ borderTop: '3px solid rgba(10,10,10,0.2)' }}
        >
          <p className="font-mono text-[11px] font-bold text-nb-black/60 uppercase tracking-widest">
            © {currentYear} ALL RIGHTS RESERVED — PEDDIREDDY GANESH REDDY
          </p>
          <p className="font-mono text-[11px] font-bold text-nb-black/40 uppercase tracking-widest">
            MADE WITH ❤ IN INDIA
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
