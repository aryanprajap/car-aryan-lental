"use client"

import { useEffect } from "react"

export default function ClientScript() {
  useEffect(() => {
    // Check for saved theme preference
    const savedTheme = localStorage.getItem("theme")
    if (savedTheme === "light") {
      document.documentElement.classList.add("light-mode")
    }

    // Remove header scroll effect since we now have a consistent header

    // Mobile menu toggle
    const hamburger = document.querySelector(".hamburger")
    const navLinks = document.querySelector(".nav-links")

    hamburger?.addEventListener("click", () => {
      hamburger.classList.toggle("active")
      navLinks?.classList.toggle("active")
    })

    // Close mobile menu when clicking on a link
    document.querySelectorAll(".nav-links a").forEach((link) => {
      link.addEventListener("click", () => {
        hamburger?.classList.remove("active")
        navLinks?.classList.remove("active")
      })
    })

    // Quick booking form validation
    const quickBookingForm = document.querySelector(".quick-booking-form")
    if (quickBookingForm) {
      quickBookingForm.addEventListener("submit", (e) => {
        e.preventDefault()

        // Get form values
        const pickupLocation = (document.getElementById("pickup-location") as HTMLSelectElement)?.value
        const pickupDate = (document.getElementById("pickup-date") as HTMLInputElement)?.value
        const returnDate = (document.getElementById("return-date") as HTMLInputElement)?.value
        const carType = (document.getElementById("car-type") as HTMLSelectElement)?.value

        // Simple validation
        if (!pickupLocation || !pickupDate || !returnDate || !carType) {
          showAlert("Please fill in all fields", "error")
          return
        }

        // Check if pickup date is before return date
        const pickup = new Date(pickupDate)
        const returnD = new Date(returnDate)

        if (pickup >= returnD) {
          showAlert("Return date must be after pickup date", "error")
          return
        }

        // If validation passes, redirect to booking page
        window.location.href = "/booking"
      })
    }

    // Fleet tabs functionality
    const fleetTabs = document.querySelectorAll(".fleet-tab")
    const fleetCards = document.querySelectorAll(".fleet-card")

    if (fleetTabs.length > 0) {
      fleetTabs.forEach((tab) => {
        tab.addEventListener("click", () => {
          // Remove active class from all tabs
          fleetTabs.forEach((t) => t.classList.remove("active"))

          // Add active class to clicked tab
          tab.classList.add("active")

          const category = tab.getAttribute("data-category")

          // Show/hide fleet cards based on category
          fleetCards.forEach((card) => {
            if (category === "all") {
              ;(card as HTMLElement).style.display = "block"
            } else if (card.classList.contains(category || "")) {
              ;(card as HTMLElement).style.display = "block"
            } else {
              ;(card as HTMLElement).style.display = "none"
            }
          })
        })
      })
    }

    // Car filter functionality
    const filterButtons = document.querySelectorAll(".filter-btn")
    const carItems = document.querySelectorAll(".car-item")

    if (filterButtons.length > 0) {
      filterButtons.forEach((button) => {
        button.addEventListener("click", () => {
          // Remove active class from all buttons
          filterButtons.forEach((btn) => btn.classList.remove("active"))

          // Add active class to clicked button
          button.classList.add("active")

          const filter = button.getAttribute("data-filter")

          // Show/hide car items based on filter
          carItems.forEach((car) => {
            if (filter === "all") {
              ;(car as HTMLElement).style.display = "block"
            } else if (car.classList.contains(filter || "")) {
              ;(car as HTMLElement).style.display = "block"
            } else {
              ;(car as HTMLElement).style.display = "none"
            }
          })
        })
      })
    }

    // Booking form steps
    const nextStepButtons = document.querySelectorAll(".next-step")
    const prevStepButtons = document.querySelectorAll(".prev-step")
    const formSteps = document.querySelectorAll(".form-step")
    const steps = document.querySelectorAll(".booking-steps .step")

    if (nextStepButtons.length > 0) {
      nextStepButtons.forEach((button, index) => {
        button.addEventListener("click", () => {
          if (index < formSteps.length - 1) {
            formSteps[index].classList.remove("active")
            formSteps[index + 1].classList.add("active")

            steps[index].classList.remove("active")
            steps[index + 1].classList.add("active")
          }
        })
      })
    }

    if (prevStepButtons.length > 0) {
      prevStepButtons.forEach((button, index) => {
        button.addEventListener("click", () => {
          formSteps[index + 1].classList.remove("active")
          formSteps[index].classList.add("active")

          steps[index + 1].classList.remove("active")
          steps[index].classList.add("active")
        })
      })
    }

    // Contact form submission
    const contactForm = document.getElementById("contact-form")
    if (contactForm) {
      contactForm.addEventListener("submit", (e) => {
        e.preventDefault()
        showAlert("Message sent successfully! We'll get back to you soon.", "success")
        contactForm.reset()
      })
    }

    // Alert function
    function showAlert(message: string, type: string) {
      const alertBox = document.createElement("div")
      alertBox.className = `alert ${type}`
      alertBox.textContent = message
      alertBox.style.position = "fixed"
      alertBox.style.top = "20px"
      alertBox.style.right = "20px"
      alertBox.style.padding = "15px 25px"
      alertBox.style.borderRadius = "5px"
      alertBox.style.color = "white"
      alertBox.style.fontWeight = "500"
      alertBox.style.zIndex = "1000"

      if (type === "success") {
        alertBox.style.backgroundColor = "#4CAF50"
      } else if (type === "error") {
        alertBox.style.backgroundColor = "#F44336"
      }

      document.body.appendChild(alertBox)

      // Remove alert after 3 seconds
      setTimeout(() => {
        alertBox.remove()
      }, 3000)
    }
  }, [])

  return null
}

