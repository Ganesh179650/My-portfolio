import React, { useState } from 'react'
import { Send, FileText, CheckCircle2 } from 'lucide-react'

function MailWindow() {
  const [senderEmail, setSenderEmail] = useState('')
  const [subject, setSubject] = useState('')
  const [body, setBody] = useState('')
  const [status, setStatus] = useState('idle') // idle, sending, sent

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!senderEmail || !subject || !body) return

    setStatus('sending')
    // Simulate API request
    setTimeout(() => {
      setStatus('sent')
      // Reset form after delay
      setTimeout(() => {
        setSenderEmail('')
        setSubject('')
        setBody('')
        setStatus('idle')
      }, 3000)
    }, 1500)
  }

  return (
    <div className="flex-1 flex flex-col h-full bg-[#0d0d0f] select-text">
      {/* Mail Window Header / Actions */}
      <div className="h-10 border-b border-[#333333]/30 flex items-center px-4 justify-between select-none bg-[#161626]/20">
        <div className="text-[11px] font-bold text-text-dim uppercase tracking-wider">
          New Message
        </div>
      </div>

      {status === 'sent' ? (
        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center animate-fade-in">
          <CheckCircle2 size={42} className="text-traffic-green mb-4" />
          <h3 className="text-text-white font-bold text-base mb-1">Mail Dispatched</h3>
          <p className="text-text-dim text-xs max-w-xs leading-relaxed">
            Your message has been sent to gr179650@gmail.com. Ganesh will review and reply shortly!
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex-1 flex flex-col p-5 space-y-4">
          
          {/* To Field */}
          <div className="flex items-center gap-3 border-b border-[#333333]/30 pb-2.5">
            <span className="text-[12px] font-medium text-text-dim w-14 select-none">To:</span>
            <span className="text-[12px] font-bold text-text-white bg-primary-purple/20 px-2 py-0.5 rounded border border-primary-purple/40">
              gr179650@gmail.com
            </span>
          </div>

          {/* From Field */}
          <div className="flex items-center gap-3 border-b border-[#333333]/30 pb-2.5">
            <label htmlFor="sender-email" className="text-[12px] font-medium text-text-dim w-14 select-none">From:</label>
            <input
              type="email"
              id="sender-email"
              required
              value={senderEmail}
              onChange={(e) => setSenderEmail(e.target.value)}
              placeholder="your.email@example.com"
              className="flex-1 bg-transparent text-[12px] text-text-white focus:outline-none cursor-text placeholder-text-dim/40"
              disabled={status === 'sending'}
            />
          </div>

          {/* Subject Field */}
          <div className="flex items-center gap-3 border-b border-[#333333]/30 pb-2.5">
            <label htmlFor="mail-subject" className="text-[12px] font-medium text-text-dim w-14 select-none">Subject:</label>
            <input
              type="text"
              id="mail-subject"
              required
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Collaboration/Inquiry Proposal"
              className="flex-1 bg-transparent text-[12px] text-text-white focus:outline-none cursor-text placeholder-text-dim/40"
              disabled={status === 'sending'}
            />
          </div>

          {/* Body Text Area */}
          <div className="flex-1 flex flex-col">
            <textarea
              required
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Write your email body here..."
              className="flex-1 w-full bg-transparent text-[12.5px] text-text-gray font-mono resize-none focus:outline-none cursor-text py-2 min-h-[150px] placeholder-text-dim/35 leading-relaxed"
              disabled={status === 'sending'}
            />
          </div>

          {/* Send Button Trigger */}
          <div className="flex justify-end select-none">
            <button
              type="submit"
              disabled={status === 'sending' || !senderEmail || !subject || !body}
              className="flex items-center gap-2 bg-primary-purple hover:bg-purple-light text-white px-5 py-2 rounded-lg text-[12.5px] font-bold shadow-md hover:shadow-glow transition-all cursor-default disabled:opacity-40"
            >
              {status === 'sending' ? (
                <>
                  <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send size={13} />
                  Send Mail
                </>
              )}
            </button>
          </div>
        </form>
      )}
    </div>
  )
}

export default MailWindow
