import React, { useState, useEffect } from 'react'
import { ArrowLeft, ArrowRight, RotateCw, ExternalLink, ShieldCheck, HeartPulse, Truck, Sparkles, BookOpen } from 'lucide-react'

// Mock page layouts for projects without live deploy links, or as iframe fallbacks
const MockWebPages = {
  "Truck Driver Alert System": () => (
    <div className="bg-[#0f0f15] text-white p-8 h-full overflow-y-auto flex flex-col justify-between">
      <div className="space-y-6 max-w-2xl mx-auto">
        <div className="flex items-center gap-3 text-amber-400">
          <Truck size={36} />
          <span className="text-2xl font-bold tracking-wider">FATIGUE GUARD IoT</span>
        </div>
        
        <h1 className="text-3xl font-extrabold font-display leading-tight">
          AI-Powered Driver Drowsiness Detection System
        </h1>
        
        <p className="text-text-dim text-[14px] leading-relaxed">
          Fatigue Guard uses local computer vision algorithms to track eye aspect ratio (EAR) and facial landmarks. 
          Upon detecting drowsy states, it instantly communicates with an ESP32 microprocessor to trigger active cabin buzzer alarms.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
          <div className="border border-white/10 rounded-xl p-4 bg-white/5">
            <span className="text-xs text-amber-400 font-mono font-bold block mb-1">LOCAL COMPUTER VISION</span>
            <p className="text-[12px] text-text-dim">68 Facial landmarks mapped locally at 30+ frames per second via OpenCV & dlib models.</p>
          </div>
          <div className="border border-white/10 rounded-xl p-4 bg-white/5">
            <span className="text-xs text-amber-400 font-mono font-bold block mb-1">HARDWARE SYNC</span>
            <p className="text-[12px] text-text-dim">Immediate serial/WebSocket alerts sent to cabin actuators for active driver awakening.</p>
          </div>
        </div>

        <div className="border border-amber-400/20 rounded-xl p-4 bg-amber-400/5 flex items-center gap-3">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping" />
          <span className="text-[12px] font-mono text-amber-300">Target Environment: Heavy Trucking Logistics & Long-haul Transport.</span>
        </div>
      </div>

      <div className="text-center pt-8 border-t border-white/5 mt-8 max-w-2xl mx-auto w-full">
        <a 
          href="https://github.com/Ganesh179650/TruckDriverAlertSystem"
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-black px-6 py-2.5 rounded-lg text-[13px] font-bold cursor-default"
        >
          View Source Repository on GitHub
          <ExternalLink size={14} />
        </a>
      </div>
    </div>
  ),
  "Hand Gesture Drawing": () => (
    <div className="bg-[#0b0f19] text-white p-8 h-full overflow-y-auto flex flex-col justify-between">
      <div className="space-y-6 max-w-2xl mx-auto">
        <div className="flex items-center gap-3 text-purple-400">
          <Sparkles size={32} />
          <span className="text-2xl font-bold tracking-wider">AIRDRAW AI</span>
        </div>
        
        <h1 className="text-3xl font-extrabold font-display leading-tight">
          Touchless Digital Canvas Drawing Interface
        </h1>
        
        <p className="text-text-dim text-[14px] leading-relaxed">
          AirDraw translates real-world hand positions and finger gestures captured by standard laptop webcams into 
          fluid vector sketches, allowing completely contactless digital drawing.
        </p>

        <div className="border border-purple-400/20 rounded-xl p-5 bg-purple-400/5">
          <h4 className="text-[13px] font-bold text-purple-300 mb-2">Supported Gestures:</h4>
          <ul className="space-y-2 text-[12px] text-text-dim list-disc pl-5">
            <li><strong className="text-text-white">Index finger raised:</strong> Hover cursor / Draw stroke on canvas.</li>
            <li><strong className="text-text-white">Index + Middle fingers raised:</strong> Toggle selection palette / Brush color.</li>
            <li><strong className="text-text-white">Fist closure:</strong> Erase canvas buffer and reset path arrays.</li>
          </ul>
        </div>
      </div>

      <div className="text-center pt-8 border-t border-white/5 mt-8 max-w-2xl mx-auto w-full">
        <a 
          href="https://github.com/Ganesh179650/HandGestureDrawing_computerVision"
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-6 py-2.5 rounded-lg text-[13px] font-bold cursor-default"
        >
          View Source Repository on GitHub
          <ExternalLink size={14} />
        </a>
      </div>
    </div>
  )
}

const ProjectUrls = {
  "Healthcare Platform": "https://health-connect-kjex.onrender.com",
  "QR Security Scanner": "https://qr-security.onrender.com",
  "AgriRent Platform": "https://agrirent-1t5r.onrender.com"
}

function BrowserWindow({ initialProjectName }) {
  const [url, setUrl] = useState("https://google.com")
  const [projectName, setProjectName] = useState(initialProjectName)

  // Map incoming project name to URL
  useEffect(() => {
    if (initialProjectName) {
      setProjectName(initialProjectName)
      const targetUrl = ProjectUrls[initialProjectName]
      if (targetUrl) {
        setUrl(targetUrl)
      } else {
        setUrl(`https://portfolio.ganesh.internal/projects/${encodeURIComponent(initialProjectName)}`)
      }
    }
  }, [initialProjectName])

  const handleRefresh = () => {
    // Re-set url to trigger iframe reload
    const currentUrl = url
    setUrl("")
    setTimeout(() => setUrl(currentUrl), 50)
  }

  // Check if we render a mock page layout or an iframe
  const renderBrowserBody = () => {
    if (projectName && MockWebPages[projectName]) {
      const MockPage = MockWebPages[projectName]
      return <MockPage />
    }

    // Otherwise, render full iframe
    return (
      <div className="w-full h-full bg-white relative flex flex-col items-center justify-center">
        {url ? (
          <iframe 
            src={url}
            title="Browser Preview"
            className="w-full h-full border-none bg-white"
            sandbox="allow-scripts allow-same-origin allow-forms"
            onError={() => {
              console.log("Iframe load failure due to CSP headers.")
            }}
          />
        ) : (
          <div className="text-[#333333] text-sm animate-pulse">Loading Web View...</div>
        )}
        
        {/* Subtle overlay warning about CORS/IFRAME restrictions */}
        <div className="absolute bottom-2 right-2 bg-black/85 text-[10px] text-text-gray px-3 py-1 rounded-md border border-[#333333] pointer-events-none flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-traffic-green" />
          IFrame Sandbox Active (Secure)
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1 flex flex-col h-full bg-[#1e1e1e] overflow-hidden select-text">
      {/* Browser Address Bar Area */}
      <div className="h-10 bg-[#2a2a2a] border-b border-[#111111] flex items-center px-4 justify-between flex-shrink-0 select-none">
        
        {/* Controls: Back, Forward, Refresh */}
        <div className="flex items-center gap-3 text-text-dim">
          <button className="hover:text-text-white cursor-default opacity-50"><ArrowLeft size={14} /></button>
          <button className="hover:text-text-white cursor-default opacity-50"><ArrowRight size={14} /></button>
          <button onClick={handleRefresh} className="hover:text-text-white cursor-default"><RotateCw size={14} /></button>
        </div>

        {/* URL Address Box */}
        <div className="flex-1 max-w-xl mx-4 bg-[#1a1a1a] border border-[#3c3c3c] rounded-md h-6.5 flex items-center px-3 text-[11px] text-text-gray select-all">
          <span className="text-text-dim mr-1.5 select-none font-mono">https://</span>
          <span className="truncate font-mono">{url.replace('https://', '')}</span>
        </div>

        {/* Action Button: Open in New Tab */}
        <a 
          href={ProjectUrls[projectName] || "https://github.com/Ganesh179650"}
          target="_blank" 
          rel="noopener noreferrer"
          className="text-text-dim hover:text-text-white cursor-default flex items-center gap-1 text-[11px]"
          title="Open in new window"
        >
          <ExternalLink size={12} />
          <span className="hidden md:inline">Open Tab</span>
        </a>
      </div>

      {/* Browser Body Rendering */}
      <div className="flex-1 overflow-hidden bg-white">
        {renderBrowserBody()}
      </div>
    </div>
  )
}

export default BrowserWindow
