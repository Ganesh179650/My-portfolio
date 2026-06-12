import React, { useState, useRef, useEffect } from 'react'
import { Send, User } from 'lucide-react'

const initialChats = [
  {
    id: 'ganesh',
    name: 'Peddireddy Ganesh Reddy',
    avatar: 'https://api.dicebear.com/7.x/bottts-neutral/svg?seed=Ganesh',
    subtext: 'Online',
    messages: [
      { sender: 'ganesh', text: 'Hi there! Thanks for visiting my macOS portfolio desktop. How can I help you today?', time: 'Just now' }
    ]
  },
  {
    id: 'accenture',
    name: 'Accenture Recruiting',
    avatar: 'https://api.dicebear.com/7.x/identicon/svg?seed=Accenture',
    subtext: 'Left a week ago',
    messages: [
      { sender: 'them', text: 'Welcome to the Accenture team! Let\'s coordinate on the next IoT integration launch.', time: 'May 24' }
    ]
  },
  {
    id: 'kantoglass',
    name: 'Kanto Glass Inspectors',
    avatar: 'https://api.dicebear.com/7.x/identicon/svg?seed=Kanto',
    subtext: 'Left last month',
    messages: [
      { sender: 'them', text: 'Firmware test build stable on the inspection scanners. Battery levels look optimal!', time: 'Apr 12' }
    ]
  }
]

function MessagesWindow() {
  const [activeChatId, setActiveChatId] = useState('ganesh')
  const [chats, setChats] = useState(initialChats)
  const [inputVal, setInputVal] = useState('')
  const messagesEndRef = useRef(null)

  const activeChat = chats.find(c => c.id === activeChatId)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [activeChat?.messages])

  const handleSend = (e) => {
    e.preventDefault()
    if (!inputVal.trim()) return

    const userMsg = { sender: 'user', text: inputVal, time: 'Just now' }
    const updatedMessages = [...activeChat.messages, userMsg]
    
    // Update active chat's messages
    const updatedChats = chats.map(c => {
      if (c.id === activeChatId) {
        return { ...c, messages: updatedMessages }
      }
      return c
    })
    setChats(updatedChats)
    setInputVal('')

    // Generate automated response for Ganesh's chat
    if (activeChatId === 'ganesh') {
      setTimeout(() => {
        let reply = "Thanks for your message! If you have any inquiries or want to collaborate, feel free to email me at gr179650@gmail.com."
        const query = inputVal.toLowerCase()

        if (query.includes('hello') || query.includes('hi')) {
          reply = "Hello! Nice to meet you. Ask me about my experience, projects, or how to download my resume."
        } else if (query.includes('about') || query.includes('who are you') || query.includes('focus')) {
          reply = "I am an Electronics and Communication Engineering undergrad and Full Stack Developer. I build smart IoT telemetry products and train computer vision models."
        } else if (query.includes('resume') || query.includes('cv') || query.includes('download')) {
          reply = "You can view and download my official PDF resume in the Finder app under the 'Resume' folder!"
        } else if (query.includes('experience') || query.includes('work') || query.includes('accenture')) {
          reply = "I have worked with Accenture (Software Engineer), Kanto Glass (Embedded Systems Developer), and TDM Multipower. Click 'Work' on the Finder sidebar to read logs!"
        } else if (query.includes('project') || query.includes('portfolio') || query.includes('build')) {
          reply = "I build products like Fatigue Guard (Truck Driver Alert System), Community Healthcare Scheduler, AirDraw gesture canvas, and AgriRent marketplace."
        } else if (query.includes('contact') || query.includes('email') || query.includes('phone')) {
          reply = "You can email me directly at gr179650@gmail.com or call me at +91 9949411053. I'd love to chat!"
        }

        const botMsg = { sender: 'ganesh', text: reply, time: 'Just now' }
        setChats(prev => prev.map(c => {
          if (c.id === 'ganesh') {
            return { ...c, messages: [...c.messages, userMsg, botMsg] }
          }
          return c
        }))
      }, 800)
    }
  }

  return (
    <div className="flex-1 flex h-full overflow-hidden select-text bg-[#0f0f12]">
      {/* Left Chat List Panel */}
      <div className="w-[220px] border-r border-[#333333]/50 flex flex-col h-full bg-[#161626]/20 select-none">
        <div className="p-3 border-b border-[#333333]/30 text-[10px] font-bold text-text-dim uppercase tracking-wider">
          Conversations
        </div>
        <div className="flex-1 overflow-y-auto p-1.5 space-y-1">
          {chats.map(chat => (
            <button
              key={chat.id}
              onClick={() => setActiveChatId(chat.id)}
              className={`w-full flex items-center gap-3 p-2 rounded-lg text-left transition-colors cursor-default ${
                activeChatId === chat.id 
                  ? 'bg-primary-purple/20 border-l-[3px] border-primary-purple' 
                  : 'hover:bg-white/5'
              }`}
            >
              <img 
                src={chat.avatar} 
                alt={chat.name} 
                className="w-9 h-9 rounded-full bg-[#0a0a0f] border border-white/10 flex-shrink-0"
              />
              <div className="min-w-0 flex-1">
                <h4 className="text-[12px] font-bold text-text-white truncate">{chat.name}</h4>
                <p className="text-[10px] text-text-dim truncate mt-0.5">{chat.subtext}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Right Dialogue Feed */}
      <div className="flex-1 flex flex-col h-full bg-[#0a0a0f]">
        {/* Active Contact Header */}
        <div className="h-12 border-b border-[#333333]/30 flex items-center px-4 justify-between flex-shrink-0 select-none">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-traffic-green" />
            <span className="text-[12px] font-bold text-text-white">{activeChat.name}</span>
          </div>
        </div>

        {/* Scrollable Messages Stream */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3.5">
          {activeChat.messages.map((msg, i) => {
            const isUser = msg.sender === 'user'
            return (
              <div 
                key={i} 
                className={`flex w-full ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                <div 
                  className={`max-w-[70%] rounded-2xl px-3.5 py-2 text-[12.5px] leading-relaxed shadow-sm ${
                    isUser 
                      ? 'bg-primary-purple text-text-white rounded-br-none' 
                      : 'bg-[#1a1a2e] text-text-gray border border-[#333333]/40 rounded-bl-none'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            )
          })}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Composer */}
        <form 
          onSubmit={handleSend}
          className="p-3 border-t border-[#333333]/30 flex gap-2 items-center flex-shrink-0 bg-[#0c0c14]/40"
        >
          <input
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder={activeChatId === 'ganesh' ? "Ask about experience, resume, contact..." : "Read-only chat archive"}
            disabled={activeChatId !== 'ganesh'}
            className="flex-1 bg-[#161626] border border-[#333333] rounded-full px-4 py-1.5 text-[12px] text-text-white placeholder-text-dim/60 focus:outline-none focus:border-primary-purple transition-all cursor-text disabled:opacity-50"
          />
          <button 
            type="submit" 
            disabled={!inputVal.trim() || activeChatId !== 'ganesh'}
            className="bg-primary-purple hover:bg-purple-light text-white p-2 rounded-full transition-all flex items-center justify-center cursor-default disabled:opacity-30"
          >
            <Send size={13} />
          </button>
        </form>
      </div>
    </div>
  )
}

export default MessagesWindow
