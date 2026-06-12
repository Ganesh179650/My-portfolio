import React, { useState, useEffect } from 'react'
import { Folder, FileText, Code, Trash2, ArrowLeft, Download, ExternalLink } from 'lucide-react'
import { portfolioData } from '../data/portfolioData'

// Helper to highlight code snippets manually for sleek presentation
const highlightCode = (code, type) => {
  if (type !== 'code') return code

  const lines = code.split('\n')
  return lines.map((line, index) => {
    // Escape HTML tags to prevent XSS
    let safeLine = line
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")

    // Highlight comments (// or #)
    if (safeLine.trim().startsWith('//') || safeLine.trim().startsWith('#')) {
      return (
        <span key={index} className="text-text-dim/50 italic block">
          {line}
        </span>
      )
    }

    // Highlight strings
    safeLine = safeLine.replace(/(["'`])(.*?)\1/g, '<span class="text-purple-light">$1$2$1</span>')

    // Highlight keywords
    const keywords = [
      'const', 'let', 'var', 'function', 'return', 'class', 'import', 'from',
      'def', 'if', 'else', 'for', 'while', 'in', 'try', 'except', 'catch',
      'require', 'module', 'exports', 'print', 'self', 'import', 'as'
    ]
    
    keywords.forEach(keyword => {
      const regex = new RegExp(`\\b${keyword}\\b`, 'g')
      safeLine = safeLine.replace(regex, `<span class="text-primary-purple font-semibold">${keyword}</span>`)
    })

    return (
      <span 
        key={index} 
        className="block"
        dangerouslySetInnerHTML={{ __html: safeLine || '&nbsp;' }} 
      />
    )
  })
}

function FinderWindow({ activeFolderKey, setActiveFolderKey, onOpenBrowser, onOpenMail }) {
  const [selectedFile, setSelectedFile] = useState(null)
  
  // Mobile responsive views: 'sidebar', 'files', 'preview'
  const [mobileView, setMobileView] = useState('sidebar')
  const [isMobile, setIsMobile] = useState(false)

  // Detect window resizing
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768
      setIsMobile(mobile)
      if (!mobile) setMobileView('sidebar')
    }
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Folder names list from central data
  const folders = Object.keys(portfolioData)
  
  // Selected folder data
  const currentFolder = portfolioData[activeFolderKey] || portfolioData["Accenture"]
  const fileList = currentFolder.files || []

  // Auto-select first file when folder changes
  useEffect(() => {
    if (fileList.length > 0) {
      setSelectedFile(fileList[0])
    } else {
      setSelectedFile(null)
    }
  }, [activeFolderKey, fileList])

  const handleFolderClick = (folderKey) => {
    setActiveFolderKey(folderKey)
    if (isMobile) {
      setMobileView('files')
    }
  }

  const handleFileClick = (file) => {
    setSelectedFile(file)
    if (isMobile) {
      setMobileView('preview')
    }
  }

  const handleDownloadResume = () => {
    // Generate simple text download as fallback
    const resumeText = selectedFile ? selectedFile.content : ""
    const blob = new Blob([resumeText], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'Peddireddy_Ganesh_Reddy_Resume.txt'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  const renderIcon = (folderKey) => {
    if (folderKey === 'Trash') return <Trash2 size={15} className="text-[#a0a0a0]" />
    return <Folder size={15} className="text-primary-purple" />
  }

  // Sidebar list rendering
  const renderSidebar = () => (
    <div className="w-full md:w-[200px] border-r border-[#333333]/50 flex flex-col h-full bg-[#1a1a2e]/35 backdrop-blur-md">
      <div className="p-3 text-[10px] font-bold tracking-widest text-text-dim uppercase">
        Favorites
      </div>
      <div className="flex-1 overflow-y-auto px-2 space-y-1">
        {folders.map((folderKey) => {
          const isSelected = activeFolderKey === folderKey
          return (
            <button
              key={folderKey}
              onClick={() => handleFolderClick(folderKey)}
              className={`w-full text-left flex items-center gap-2.5 px-3 py-1.5 rounded-md text-[13px] transition-colors cursor-default ${
                isSelected 
                  ? 'bg-primary-purple/20 border-l-3 border-primary-purple text-text-white' 
                  : 'text-text-gray hover:bg-primary-purple/10'
              }`}
            >
              {renderIcon(folderKey)}
              <span className="truncate">{folderKey}</span>
            </button>
          )
        })}
      </div>
    </div>
  )

  // Files List inside the folder rendering
  const renderFileList = () => (
    <div className="w-full md:w-[220px] border-r border-[#333333]/50 flex flex-col h-full bg-[#0a0a0a]/50">
      <div className="p-3 border-b border-[#333333]/30 flex items-center gap-2">
        {isMobile && (
          <button 
            onClick={() => setMobileView('sidebar')}
            className="p-1 -ml-1 text-text-dim hover:text-text-white cursor-default"
          >
            <ArrowLeft size={16} />
          </button>
        )}
        <span className="text-[11px] font-bold tracking-widest text-text-dim uppercase">
          {activeFolderKey}
        </span>
      </div>
      <div className="flex-1 overflow-y-auto px-2 py-1.5 space-y-0.5">
        {fileList.length === 0 ? (
          <div className="text-[12px] text-text-dim p-4 text-center">Empty Folder</div>
        ) : (
          fileList.map((file, idx) => {
            const isSelected = selectedFile?.name === file.name
            const isCodeFile = file.name.endsWith('.js') || file.name.endsWith('.py') || file.name.endsWith('.json')
            
            return (
              <button
                key={idx}
                onClick={() => handleFileClick(file)}
                className={`w-full text-left flex items-center gap-2 px-2.5 py-1.5 rounded text-[12px] transition-colors cursor-default ${
                  isSelected 
                    ? 'bg-primary-purple/30 text-text-white font-medium border-l-[3px] border-primary-purple' 
                    : 'text-text-gray hover:bg-primary-purple/10'
                }`}
              >
                {isCodeFile ? (
                  <Code size={14} className="text-purple-light flex-shrink-0" />
                ) : (
                  <FileText size={14} className="text-text-dim flex-shrink-0" />
                )}
                <span className="truncate text-left font-mono">{file.name}</span>
              </button>
            )
          })
        )}
      </div>
    </div>
  )

  // File Preview Panel rendering
  const renderFilePreview = () => (
    <div className="flex-1 flex flex-col h-full bg-[#0a0a0a]">
      {selectedFile ? (
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* File Header */}
          <div className="p-4 border-b border-[#333333]/30 flex items-center justify-between flex-shrink-0">
            <div className="flex items-center gap-3">
              {isMobile && (
                <button 
                  onClick={() => setMobileView('files')}
                  className="p-1 -ml-1 text-text-dim hover:text-text-white cursor-default"
                >
                  <ArrowLeft size={16} />
                </button>
              )}
              <div>
                <h4 className="text-[13px] font-bold text-text-white font-mono">{selectedFile.name}</h4>
                <p className="text-[10px] text-text-dim mt-0.5">Plain text document • {selectedFile.size}</p>
              </div>
            </div>
            
            {/* Quick Action Button for Resume/Demos */}
            <div className="flex gap-2">
              {selectedFile.content.includes('[ACTION:DOWNLOAD_RESUME]') && (
                <button
                  onClick={handleDownloadResume}
                  className="flex items-center gap-1.5 bg-primary-purple hover:bg-purple-light text-white px-3 py-1 rounded-md text-[11px] font-medium transition-all cursor-default"
                >
                  <Download size={12} />
                  Download PDF
                </button>
              )}

              {/* Special action if experience/project has links */}
              {activeFolderKey === 'Experience' && (
                <button
                  onClick={() => onOpenBrowser(selectedFile.name.replace('.txt', ''))}
                  className="flex items-center gap-1.5 bg-primary-purple/20 border border-primary-purple/50 text-text-white hover:bg-primary-purple/30 px-3 py-1 rounded-md text-[11px] font-medium transition-all cursor-default"
                >
                  <ExternalLink size={12} />
                  Live Preview
                </button>
              )}
            </div>
          </div>

          {/* File body content */}
          <div className="flex-1 overflow-y-auto p-5 select-text">
            {selectedFile.content.includes('[ACTION:DOWNLOAD_RESUME]') ? (
              <div className="max-w-2xl mx-auto space-y-4">
                <pre className="font-mono text-[12px] leading-relaxed text-text-gray whitespace-pre-wrap">
                  {selectedFile.content.replace('[ACTION:DOWNLOAD_RESUME]\n', '')}
                </pre>
                <div className="border border-[#333333] rounded-lg p-5 bg-[#1a1a2e]/20 flex flex-col items-center gap-4 text-center mt-6">
                  <span className="text-[15px] font-semibold text-text-white font-display">Need a print-friendly version?</span>
                  <p className="text-[12px] text-text-dim max-w-sm">You can download the full PDF format resume containing my contact and grading details.</p>
                  <button
                    onClick={handleDownloadResume}
                    className="flex items-center gap-2 bg-primary-purple hover:bg-purple-light text-white px-5 py-2 rounded-lg text-[13px] font-bold shadow-md hover:shadow-glow transition-all cursor-default"
                  >
                    <Download size={15} />
                    Download Resume (PDF)
                  </button>
                </div>
              </div>
            ) : (
              <pre className="font-mono text-[12.5px] leading-6 text-text-gray whitespace-pre-wrap max-w-[800px] break-words">
                {highlightCode(selectedFile.content, selectedFile.name.endsWith('.js') || selectedFile.name.endsWith('.py') ? 'code' : 'text')}
              </pre>
            )}
          </div>
        </div>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center text-center p-6 text-text-dim">
          <Folder size={48} className="text-[#333333] mb-4" />
          <p className="text-[13px]">Select a file from the list to preview its contents</p>
        </div>
      )}
    </div>
  )

  // Mobile layout switcher
  if (isMobile) {
    if (mobileView === 'sidebar') return renderSidebar()
    if (mobileView === 'files') return renderFileList()
    return renderFilePreview()
  }

  // Standard Desktop Layout (3 Columns side-by-side)
  return (
    <>
      {renderSidebar()}
      {renderFileList()}
      {renderFilePreview()}
    </>
  )
}

export default FinderWindow
