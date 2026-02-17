"use client"

import { useState, useRef, useEffect } from "react"
import ThemeToggle from "./theme-toggle"

export default function SettingsMenu() {
  const [isOpen, setIsOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  const toggleMenu = () => {
    setIsOpen(!isOpen)
  }

  // Close menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [])

  return (
    <div className="settings-menu-container" ref={menuRef}>
      <button className="settings-toggle" onClick={toggleMenu} aria-label="Settings menu" aria-expanded={isOpen}>
        <i className="fas fa-cog"></i>
      </button>

      {isOpen && (
        <div className="settings-dropdown">
          <div className="settings-header">
            <h4>Settings</h4>
          </div>
          <div className="settings-item">
            <span>Theme</span>
            <ThemeToggle />
          </div>
        </div>
      )}
    </div>
  )
}

