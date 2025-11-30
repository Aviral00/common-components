import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react'
import './Dropdown.css'

// Generate items outside component to avoid regeneration
const generateItems = () => {
  const items = []
  for (let i = 1; i <= 5000; i++) {
    items.push({
      id: i,
      label: `Item ${i} - Option ${i}`,
      description: `This is item number ${i} in the dropdown list`
    })
  }
  return items
}

// Memoized item component to prevent unnecessary re-renders
const DropdownItem = ({ item, onSelect, isSelected }) => {
  const handleClick = useCallback(() => {
    onSelect(item)
  }, [item, onSelect])

  return (
    <div
      className={`dropdown-item ${isSelected ? 'selected' : ''}`}
      onClick={handleClick}
    >
      <div className="item-label">{item.label}</div>
      <div className="item-description">{item.description}</div>
    </div>
  )
}

// Memoized component for list items
const MemoizedDropdownItem = React.memo(DropdownItem)

function Dropdown() {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedItem, setSelectedItem] = useState(null)
  const [filterText, setFilterText] = useState('')
  const [debouncedFilterText, setDebouncedFilterText] = useState('')
  const listRef = useRef(null)
  const scrollContainerRef = useRef(null)
  const itemHeight = 60 // Height of each item in pixels
  const visibleItems = 7 // Number of items visible at once
  const [scrollTop, setScrollTop] = useState(0)

  // Generate items only once using useMemo
  const allItems = useMemo(() => generateItems(), [])

  // Debounce filter text to reduce filtering operations
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedFilterText(filterText)
      setScrollTop(0) // Reset scroll when filter changes
      if (scrollContainerRef.current) {
        scrollContainerRef.current.scrollTop = 0
      }
    }, 150) // 150ms debounce delay

    return () => clearTimeout(timer)
  }, [filterText])

  // Memoize filtered items to avoid recalculation on every render
  const filteredItems = useMemo(() => {
    if (!debouncedFilterText.trim()) {
      return allItems
    }
    const lowerFilter = debouncedFilterText.toLowerCase()
    return allItems.filter(item => 
      item.label.toLowerCase().includes(lowerFilter) ||
      item.description.toLowerCase().includes(lowerFilter)
    )
  }, [allItems, debouncedFilterText])

  // Calculate visible range for virtualization
  const startIndex = Math.max(0, Math.floor(scrollTop / itemHeight) - 1) // -1 for buffer above
  const endIndex = Math.min(
    startIndex + visibleItems + 3, // +3 for buffer (1 above + 2 below)
    filteredItems.length
  )
  const visibleItemsList = filteredItems.slice(startIndex, endIndex)

  // Calculate total height for scroll container
  const totalHeight = filteredItems.length * itemHeight
  const offsetY = startIndex * itemHeight

  const handleItemClick = useCallback((item) => {
    setSelectedItem(item)
    setIsOpen(false)
    setFilterText('')
    setDebouncedFilterText('')
  }, [])

  const handleToggle = useCallback(() => {
    setIsOpen(prev => {
      if (!prev) {
        setFilterText('')
        setDebouncedFilterText('')
        setScrollTop(0)
      }
      return !prev
    })
  }, [])

  const handleScroll = useCallback((e) => {
    setScrollTop(e.target.scrollTop)
  }, [])

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isOpen && listRef.current && !listRef.current.contains(event.target)) {
        setIsOpen(false)
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
      return () => document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen])

  return (
    <div className="dropdown-container">
      <h2>Dropdown with 5000+ Items (Optimized)</h2>
      <div className="dropdown-wrapper" ref={listRef}>
        <button 
          className="dropdown-button"
          onClick={handleToggle}
        >
          {selectedItem ? selectedItem.label : 'Select an item...'}
          <span className="dropdown-arrow">{isOpen ? '▲' : '▼'}</span>
        </button>
        
        {isOpen && (
          <div className="dropdown-menu">
            <input
              type="text"
              className="dropdown-filter"
              placeholder="Filter items... (debounced)"
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
              autoFocus
            />
            <div className="dropdown-info">
              Showing {filteredItems.length} of {allItems.length} items
            </div>
            <div 
              ref={scrollContainerRef}
              className="dropdown-list"
              onScroll={handleScroll}
              style={{ height: `${visibleItems * itemHeight}px` }}
            >
              <div style={{ height: `${totalHeight}px`, position: 'relative' }}>
                <div style={{ transform: `translateY(${offsetY}px)` }}>
                  {visibleItemsList.length > 0 ? (
                    visibleItemsList.map((item, index) => (
                      <MemoizedDropdownItem
                        key={item.id}
                        item={item}
                        onSelect={handleItemClick}
                        isSelected={selectedItem?.id === item.id}
                      />
                    ))
                  ) : (
                    <div className="dropdown-item no-results">
                      No items found
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      {selectedItem && (
        <div className="selected-info">
          Selected: {selectedItem.label}
        </div>
      )}
    </div>
  )
}

export default Dropdown
