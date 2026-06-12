import React, { useState, useEffect, useRef } from 'react'
import { Search, Folder, FileText } from 'lucide-react'
import { portfolioData } from '../data/portfolioData'

function SpotlightSearch({ isOpen, onClose, onSelectResult }) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [selectedIndex, setSelectedIndex] = useState(0)
  const inputRef = useRef(null)

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setQuery('')
      setResults([])
      setSelectedIndex(0)
      setTimeout(() => inputRef.current?.focus(), 50)
    }
  }, [isOpen])

  // Perform search over portfolioData
  useEffect(() => {
    if (!query.trim()) {
      setResults([])
      return
    }

    const searchResults = []
    const lowerQuery = query.toLowerCase()

    Object.entries(portfolioData).forEach(([folderName, folderObj]) => {
      // Check folder match
      if (folderName.toLowerCase().includes(lowerQuery)) {
        searchResults.push({
          type: 'folder',
          title: folderName,
          subtitle: 'Folder',
          folderKey: folderName,
          fileObj: null
        })
      }

      // Check files inside folder
      folderObj.files.forEach(file => {
        const titleMatch = file.name.toLowerCase().includes(lowerQuery)
        const contentMatch = file.content.toLowerCase().includes(lowerQuery)

        if (titleMatch || contentMatch) {
          searchResults.push({
            type: 'file',
            title: file.name,
            subtitle: `File inside ${folderName}`,
            folderKey: folderName,
            fileObj: file
          })
        }
      })
    })

    setResults(searchResults.slice(0, 7)) // Limit results to 7
    setSelectedIndex(0)
  }, [query])

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return

      if (e.key === 'ArrowDown') {
        e.preventDefault()
        setSelectedIndex(prev => (prev + 1) % Math.max(results.length, 1))
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setSelectedIndex(prev => (prev - 1 + results.length) % Math.max(results.length, 1))
      } else if (e.key === 'Enter') {
        e.preventDefault()
        if (results[selectedIndex]) {
          onSelectResult(results[selectedIndex])
          onClose()
        }
      } else if (e.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, results, selectedIndex, onClose, onSelectResult])

  if (!isOpen) return null

  return (
    <div 
      className="fixed inset-0 bg-black/40 backdrop-blur-[4px] z-[10000] flex items-start justify-center pt-24"
      onClick={onClose}
    >
      <div 
        className="w-[600px] bg-[#1a1a2e]/90 border border-[#444444] rounded-xl shadow-2xl overflow-hidden backdrop-blur-lg flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Box */}
        <div className="flex items-center gap-3 px-4 py-3 border-b border-[#333333]/50">
          <Search size={20} className="text-text-dim" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Spotlight Search..."
            className="flex-1 bg-transparent text-[16px] text-text-white placeholder-text-dim/50 focus:outline-none cursor-text"
          />
        </div>

        {/* Results Pane */}
        {results.length > 0 && (
          <div className="p-2 space-y-0.5 max-h-[300px] overflow-y-auto select-none">
            {results.map((res, idx) => {
              const isSelected = selectedIndex === idx
              return (
                <button
                  key={idx}
                  onClick={() => {
                    onSelectResult(res)
                    onClose()
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-left cursor-default ${
                    isSelected ? 'bg-primary-purple text-text-white' : 'hover:bg-white/5 text-text-gray'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {res.type === 'folder' ? (
                      <Folder size={16} className={isSelected ? 'text-white' : 'text-primary-purple'} />
                    ) : (
                      <FileText size={16} className={isSelected ? 'text-white' : 'text-text-dim'} />
                    )}
                    <div className="truncate">
                      <span className="text-[13px] font-medium block truncate">{res.title}</span>
                      <span className={`text-[10px] block ${isSelected ? 'text-white/70' : 'text-text-dim'}`}>
                        {res.subtitle}
                      </span>
                    </div>
                  </div>
                  <span className={`text-[10px] font-mono ${isSelected ? 'text-white/60' : 'text-text-dim/60'}`}>
                    {res.type === 'folder' ? 'Folder' : 'Document'}
                  </span>
                </button>
              )
            })}
          </div>
        )}

        {/* Placeholder if query is not empty but no results found */}
        {query && results.length === 0 && (
          <div className="p-8 text-center text-text-dim text-[13px] select-none">
            No results found for "{query}"
          </div>
        )}

        {/* Footer shortcuts */}
        <div className="bg-[#0a0a0f]/50 border-t border-[#333333]/20 px-4 py-2 flex items-center justify-between text-[10px] text-text-dim select-none">
          <span>Search files, experiences, and folders</span>
          <div className="flex gap-2">
            <span>↑↓ Navigation</span>
            <span>↵ Open</span>
            <span>esc Close</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SpotlightSearch
