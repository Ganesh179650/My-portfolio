import React, { useState, useEffect } from 'react'
import { Wifi, Battery, Volume2, Search, Sliders, Sun, Moon } from 'lucide-react'

function TopMenuBar({ onOpenSearch, activeWindow, toggleTheme, isDarkMode }) {
  const [time, setTime] = useState('')
  const [activeMenu, setActiveMenu] = useState(null)

  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      const options = {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      }
      setTime(now.toLocaleString('en-US', options).replace(/,/g, ''))
    }

    updateTime()
    const timer = setInterval(updateTime, 10000)
    return () => clearInterval(timer)
  }, [])

  // Close dropdown when clicking outside
  useEffect(() => {
    if (activeMenu === null) return
    const handleOutsideClick = () => setActiveMenu(null)
    window.addEventListener('click', handleOutsideClick)
    return () => window.removeEventListener('click', handleOutsideClick)
  }, [activeMenu])

  const menuItems = {
    Apple: ['About Ganesh', 'System Settings...', 'App Store...', 'Force Quit Finder', 'Sleep', 'Restart...', 'Shut Down...'],
    Finder: ['About Finder', 'Preferences...', 'Empty Trash...', 'Secure Empty Trash'],
    File: ['New Finder Window', 'New Folder', 'Open Selected', 'Close Window', 'Get Info'],
    Edit: ['Undo', 'Redo', 'Cut', 'Copy', 'Paste', 'Select All'],
    View: ['As Icons', 'As List', 'As Columns', 'Show Sidebar', 'Enter Full Screen'],
    Go: ['Back', 'Forward', 'Enclosing Folder', 'Recents', 'Documents', 'Downloads'],
    Window: ['Minimize', 'Zoom', 'Bring All to Front'],
    Help: ['Search Help', 'macOS Help', 'Ganesh\'s Portfolio Tips']
  }

  const handleMenuClick = (e, menuName) => {
    e.stopPropagation()
    setActiveMenu(activeMenu === menuName ? null : menuName)
  }

  return (
    <div className="fixed top-0 left-0 w-full h-6 mac-menu-glass border-b border-[#333333]/40 text-text-gray px-4 flex items-center justify-between z-[9999] select-none text-[11px] font-medium tracking-wide">
      {/* Left Menu Items */}
      <div className="flex items-center gap-4">
        {/* Apple Menu */}
        <div className="relative">
          <span 
            className="cursor-default text-text-white font-bold hover:bg-white/10 px-2 py-0.5 rounded transition-colors"
            onClick={(e) => handleMenuClick(e, 'Apple')}
          >
            
          </span>
          {activeMenu === 'Apple' && (
            <div className="absolute left-0 mt-1 w-48 bg-[#1a1a2e]/95 border border-[#333333] rounded-md shadow-lg py-1 z-[10000] backdrop-blur-md">
              {menuItems.Apple.map((item, idx) => (
                <div 
                  key={idx} 
                  className={`px-4 py-1 hover:bg-[#7c3aed] hover:text-white text-text-gray cursor-default ${
                    item.includes('...') ? 'border-b border-[#333333]/40 pb-1.5 mb-1.5' : ''
                  }`}
                >
                  {item}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Active Window Menu */}
        <div className="relative">
          <span 
            className="cursor-default text-text-white font-bold hover:bg-white/10 px-2 py-0.5 rounded transition-colors"
            onClick={(e) => handleMenuClick(e, 'Finder')}
          >
            {activeWindow || 'Finder'}
          </span>
          {activeMenu === 'Finder' && (
            <div className="absolute left-0 mt-1 w-48 bg-[#1a1a2e]/95 border border-[#333333] rounded-md shadow-lg py-1 z-[10000] backdrop-blur-md">
              {menuItems.Finder.map((item, idx) => (
                <div key={idx} className="px-4 py-1 hover:bg-[#7c3aed] hover:text-white text-text-gray cursor-default">
                  {item}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Other Standard menus */}
        {['File', 'Edit', 'View', 'Go', 'Window', 'Help'].map((menu) => (
          <div key={menu} className="relative hidden sm:block">
            <span 
              className="cursor-default hover:bg-white/10 px-2 py-0.5 rounded transition-colors"
              onClick={(e) => handleMenuClick(e, menu)}
            >
              {menu}
            </span>
            {activeMenu === menu && (
              <div className="absolute left-0 mt-1 w-48 bg-[#1a1a2e]/95 border border-[#333333] rounded-md shadow-lg py-1 z-[10000] backdrop-blur-md">
                {menuItems[menu].map((item, idx) => (
                  <div key={idx} className="px-4 py-1 hover:bg-[#7c3aed] hover:text-white text-text-gray cursor-default">
                    {item}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Center navigation indicator or portfolio owner name */}
      <div className="absolute left-1/2 transform -translate-x-1/2 font-display text-[12px] text-text-white font-bold tracking-widest hidden md:block select-none opacity-80">
        PEDDIREDDY GANESH REDDY
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-3.5">
        {/* Theme Toggle */}
        <button 
          onClick={toggleTheme}
          className="hover:bg-white/10 p-0.5 rounded transition-colors cursor-default"
          title="Toggle Light/Dark Theme"
        >
          {isDarkMode ? <Sun size={12} className="text-text-gray hover:text-text-white" /> : <Moon size={12} className="text-text-gray hover:text-text-white" />}
        </button>

        {/* Spotlight Search Icon */}
        <button 
          onClick={onOpenSearch}
          className="hover:bg-white/10 p-0.5 rounded transition-colors cursor-default"
          title="Spotlight Search (Cmd+Space)"
        >
          <Search size={12} className="text-text-gray hover:text-text-white" />
        </button>

        <Wifi size={12} className="text-text-gray" />
        <Volume2 size={12} className="text-text-gray" />
        <Sliders size={12} className="text-text-gray hidden sm:block" />
        
        {/* Battery percent indicator */}
        <div className="flex items-center gap-1">
          <span className="text-[10px]">100%</span>
          <Battery size={13} className="text-traffic-green" />
        </div>

        {/* Time display */}
        <span className="text-text-white font-semibold">{time}</span>
      </div>
    </div>
  )
}

export default TopMenuBar
