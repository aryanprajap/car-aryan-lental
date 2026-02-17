"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { useState, useEffect, useRef } from "react"
import SettingsMenu from "./settings-menu"

export default function Header() {
  const pathname = usePathname()
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [showProfileMenu, setShowProfileMenu] = useState(false)
  const profileRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Check if user is logged in from localStorage
    const userLoggedIn = localStorage.getItem("isLoggedIn") === "true"
    setIsLoggedIn(userLoggedIn)

    // Close profile menu when clicking outside
    function handleClickOutside(event: MouseEvent) {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setShowProfileMenu(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)

    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [])

  const handleLogout = () => {
    localStorage.setItem("isLoggedIn", "false")
    setIsLoggedIn(false)
    setShowProfileMenu(false)
    window.location.href = "/"
  }

  const toggleProfileMenu = () => {
    setShowProfileMenu(!showProfileMenu)
  }

  const toggleMobileMenu = () => {
    const hamburger = document.querySelector(".hamburger")
    const navLinks = document.querySelector(".nav-links")

    hamburger?.classList.toggle("active")
    navLinks?.classList.toggle("active")
  }

  // Removed the scrolled class since we now have a consistent header
  return (
    <header>
      <div className="container">
        <div className="logo">
          <Link href="/">
            <h1>
              Bharat<span>Rentals</span>
            </h1>
          </Link>
        </div>
        <nav>
          <ul className="nav-links">
            <li>
              <Link href="/" className={pathname === "/" ? "active" : ""}>
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className={pathname === "/about" ? "active" : ""}>
                About
              </Link>
            </li>
            <li>
              <Link href="/cars" className={pathname === "/cars" ? "active" : ""}>
                Cars
              </Link>
            </li>
            <li>
              <Link href="/contact" className={pathname === "/contact" ? "active" : ""}>
                Contact
              </Link>
            </li>
          </ul>
        </nav>
        <div className="header-actions">
          <Link href="/booking" className={`book-now-btn ${pathname === "/booking" ? "active" : ""}`}>
            Book Now
          </Link>

          {isLoggedIn ? (
            <div className={`profile-dropdown ${showProfileMenu ? "active" : ""}`} ref={profileRef}>
              <Image
                src="/placeholder.svg?height=80&width=80"
                alt="Profile"
                width={40}
                height={40}
                className="profile-img"
                onClick={toggleProfileMenu}
              />
              {showProfileMenu && (
                <div className="profile-menu">
                  <div className="profile-menu-header">
                    <h4>John Doe</h4>
                    <p>john.doe@example.com</p>
                  </div>
                  <ul className="profile-menu-items">
                    <li className="profile-menu-item">
                      <Link href="/profile">
                        <i className="fas fa-user"></i> My Profile
                      </Link>
                    </li>
                    <li className="profile-menu-item">
                      <Link href="/bookings">
                        <i className="fas fa-calendar-alt"></i> My Bookings
                      </Link>
                    </li>
                    <li className="profile-menu-item">
                      <Link href="/favorites">
                        <i className="fas fa-heart"></i> Favorites
                      </Link>
                    </li>
                    <div className="profile-menu-divider"></div>
                    <li className="profile-menu-item">
                      <a href="#" onClick={handleLogout}>
                        <i className="fas fa-sign-out-alt"></i> Logout
                      </a>
                    </li>
                  </ul>
                </div>
              )}
            </div>
          ) : (
            <Link href="/login" className="auth-button">
              <i className="fas fa-user"></i> Sign In
            </Link>
          )}

          <SettingsMenu />

          <div className="hamburger" onClick={toggleMobileMenu}>
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </div>
        </div>
      </div>
    </header>
  )
}

