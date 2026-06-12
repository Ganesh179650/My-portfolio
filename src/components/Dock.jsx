import React from 'react'
import { motion } from 'framer-motion'
import { Folder, Globe, MessageSquare, Mail, Trash2 } from 'lucide-react'

const dockItems = [
  { id: 'finder', name: 'Finder', icon: Folder, color: 'text-sky-400 bg-sky-500/10 border-sky-400/20' },
  { id: 'browser', name: 'Safari', icon: Globe, color: 'text-teal-400 bg-teal-500/10 border-teal-400/20' },
  { id: 'messages', name: 'Messages', icon: MessageSquare, color: 'text-green-400 bg-green-500/10 border-green-400/20' },
  { id: 'mail', name: 'Mail', icon: Mail, color: 'text-purple-400 bg-purple-500/10 border-purple-400/20' },
  { id: 'trash', name: 'Trash', icon: Trash2, color: 'text-zinc-400 bg-zinc-500/10 border-zinc-400/20' },
]

function Dock({ openWindows, onLaunchApp }) {
  return (
    <div className="fixed bottom-3 left-1/2 transform -translate-x-1/2 h-[68px] z-[9990] flex select-none pointer-events-auto">
      <div className="mac-dock-glass border border-white/10 rounded-2xl flex items-end gap-4 px-4 pb-2.5 pt-2 shadow-lg relative">
        {dockItems.map((app) => {
          const Icon = app.icon
          const isOpen = openWindows[app.id]?.isOpen
          
          return (
            <div 
              key={app.id} 
              className="relative flex flex-col items-center justify-end pb-1 group"
            >
              {/* Tooltip Name Bubble */}
              <div className="absolute -top-10 scale-0 group-hover:scale-100 transition-transform bg-[#0a0a0f]/90 text-text-white text-[10px] px-2.5 py-1 rounded-md border border-[#333333] shadow-md pointer-events-none select-none font-medium whitespace-nowrap z-[10005]">
                {app.name}
              </div>

              {/* Icon Container */}
              <motion.button
                onClick={() => onLaunchApp(app.id)}
                whileHover={{ 
                  scale: 1.3, 
                  y: -10,
                  transition: { type: 'spring', stiffness: 220, damping: 10 }
                }}
                className={`w-11 h-11 rounded-xl flex items-center justify-center border transition-shadow shadow-sm hover:shadow-glow group-hover:brightness-110 cursor-default ${app.color}`}
              >
                <Icon size={24} className="stroke-[1.8]" />
              </motion.button>

              {/* Active App Indicator Dot */}
              {isOpen && <div className="active-dot" />}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Dock
