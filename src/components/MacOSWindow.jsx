import React, { useRef } from 'react'
import { motion } from 'framer-motion'

function MacOSWindow({ 
  id, 
  title, 
  isOpen, 
  isMinimized, 
  isMaximized, 
  onClose, 
  onMinimize, 
  onMaximize, 
  onFocus, 
  zIndex,
  width = 'w-[850px]', 
  height = 'h-[550px]',
  children 
}) {
  const windowRef = useRef(null)

  if (!isOpen) return null
  if (isMinimized) return null

  return (
    <motion.div
      ref={windowRef}
      drag
      dragHandleClassName="mac-title-bar"
      dragMomentum={false}
      dragElastic={0}
      // Limit dragging to keep window visible on screen
      dragConstraints={{ left: -100, right: window.innerWidth - 300, top: 24, bottom: window.innerHeight - 150 }}
      onPointerDown={onFocus}
      initial={{ scale: 0.9, opacity: 0, y: 30 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      exit={{ scale: 0.9, opacity: 0, y: 30 }}
      transition={{ type: 'spring', damping: 25, stiffness: 220 }}
      className={`fixed ${isMaximized ? 'top-6 left-0 w-full h-[calc(100vh-92px)]' : `${width} ${height}`} 
        mac-window-glass border border-[#444444]/65 rounded-xl shadow-lg flex flex-col overflow-hidden z-[${zIndex}]`}
      style={{ zIndex }}
    >
      {/* Title Bar / Chrome */}
      <div 
        className="mac-title-bar h-8 bg-bg-sidebar border-b border-[#333333] flex items-center justify-between px-3 cursor-default select-none relative"
        onDoubleClick={onMaximize}
      >
        {/* Traffic Lights */}
        <div className="flex items-center gap-2 z-10">
          {/* Close */}
          <button 
            onClick={(e) => { e.stopPropagation(); onClose(); }}
            className="w-3 h-3 rounded-full bg-traffic-red hover:brightness-75 flex items-center justify-center text-[8px] text-red-950 font-bold group relative cursor-default"
          >
            <span className="opacity-0 group-hover:opacity-100 transition-opacity absolute">×</span>
          </button>
          {/* Minimize */}
          <button 
            onClick={(e) => { e.stopPropagation(); onMinimize(); }}
            className="w-3 h-3 rounded-full bg-traffic-yellow hover:brightness-75 flex items-center justify-center text-[8px] text-amber-950 font-bold group relative cursor-default"
          >
            <span className="opacity-0 group-hover:opacity-100 transition-opacity absolute">-</span>
          </button>
          {/* Maximize */}
          <button 
            onClick={(e) => { e.stopPropagation(); onMaximize(); }}
            className="w-3 h-3 rounded-full bg-traffic-green hover:brightness-75 flex items-center justify-center text-[7px] text-green-950 font-bold group relative cursor-default"
          >
            <span className="opacity-0 group-hover:opacity-100 transition-opacity absolute">↕</span>
          </button>
        </div>

        {/* Centered Window Title */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <span className="text-text-white text-[12px] font-semibold tracking-wide">
            {title}
          </span>
        </div>

        {/* Right spacing placeholder */}
        <div className="w-[52px]" />
      </div>

      {/* Content Area */}
      <div className="flex-1 flex overflow-hidden bg-bg-dark">
        {children}
      </div>
    </motion.div>
  )
}

export default MacOSWindow
