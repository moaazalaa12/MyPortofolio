// Theme Toggle Functionality
const themeToggle = document.getElementById("theme-toggle")
const body = document.body
const themeIcon = themeToggle.querySelector("i")

// Check for saved theme preference or default to 'light'
const currentTheme = localStorage.getItem("theme") || "light"
body.setAttribute("data-theme", currentTheme)

// Update icon based on current theme
function updateThemeIcon(theme) {
  if (theme === "dark") {
    themeIcon.className = "fas fa-sun"
  } else {
    themeIcon.className = "fas fa-moon"
  }
}

// Initialize icon
updateThemeIcon(currentTheme)

// Theme toggle event listener
themeToggle.addEventListener("click", () => {
  const currentTheme = body.getAttribute("data-theme")
  const newTheme = currentTheme === "dark" ? "light" : "dark"

  body.setAttribute("data-theme", newTheme)
  localStorage.setItem("theme", newTheme)
  updateThemeIcon(newTheme)
})

// Mobile Navigation Toggle
const navToggle = document.getElementById("nav-toggle")
const navMenu = document.getElementById("nav-menu")

navToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active")

  // Animate hamburger menu
  const bars = navToggle.querySelectorAll(".bar")
  bars.forEach((bar, index) => {
    if (navMenu.classList.contains("active")) {
      if (index === 0) bar.style.transform = "rotate(45deg) translate(5px, 5px)"
      if (index === 1) bar.style.opacity = "0"
      if (index === 2) bar.style.transform = "rotate(-45deg) translate(7px, -6px)"
    } else {
      bar.style.transform = "none"
      bar.style.opacity = "1"
    }
  })
})

// Close mobile menu when clicking on a link
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active")
    const bars = navToggle.querySelectorAll(".bar")
    bars.forEach((bar) => {
      bar.style.transform = "none"
      bar.style.opacity = "1"
    })
  })
})

// Typing Animation
const typedTextElement = document.getElementById("typed-text")
const textArray = [
  "Computer Engineering Student",
  "Problem Solver",
  "Java Developer",
  "Competitive Programmer",
  "Full Stack .NET Developer",
]

let textIndex = 0
let charIndex = 0
let isDeleting = false
let typingSpeed = 100

function typeText() {
  const currentText = textArray[textIndex]

  if (isDeleting) {
    typedTextElement.textContent = currentText.substring(0, charIndex - 1)
    charIndex--
    typingSpeed = 50
  } else {
    typedTextElement.textContent = currentText.substring(0, charIndex + 1)
    charIndex++
    typingSpeed = 100
  }

  if (!isDeleting && charIndex === currentText.length) {
    isDeleting = true
    typingSpeed = 2000 // Pause before deleting
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false
    textIndex = (textIndex + 1) % textArray.length
    typingSpeed = 500 // Pause before typing next text
  }

  setTimeout(typeText, typingSpeed)
}

// Start typing animation
typeText()

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  })
})

// Enhanced Navbar background change on scroll
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar")
  const currentTheme = body.getAttribute("data-theme")

  if (window.scrollY > 100) {
    if (currentTheme === "dark") {
      navbar.style.background = "rgba(15, 23, 42, 0.98)"
    } else {
      navbar.style.background = "rgba(255, 255, 255, 0.98)"
    }
    navbar.style.boxShadow = "0 2px 20px rgba(0, 0, 0, 0.1)"
  } else {
    if (currentTheme === "dark") {
      navbar.style.background = "rgba(15, 23, 42, 0.95)"
    } else {
      navbar.style.background = "rgba(255, 255, 255, 0.95)"
    }
    navbar.style.boxShadow = "none"
  }
})

// Intersection Observer for animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible")

      // Animate skill bars
      if (entry.target.classList.contains("skills")) {
        animateSkillBars()
      }
    }
  })
}, observerOptions)

// Add animation classes and observe elements
document.addEventListener("DOMContentLoaded", () => {
  // Add fade-in animation to sections
  const sections = document.querySelectorAll("section")
  sections.forEach((section, index) => {
    if (index > 0) {
      // Skip hero section
      section.classList.add("fade-in")
      observer.observe(section)
    }
  })

  // Add slide animations to specific elements
  const leftElements = document.querySelectorAll(".about-text, .contact-info")
  leftElements.forEach((el) => {
    el.classList.add("slide-in-left")
    observer.observe(el)
  })

  const rightElements = document.querySelectorAll(".about-info, .contact-form")
  rightElements.forEach((el) => {
    el.classList.add("slide-in-right")
    observer.observe(el)
  })
})

// Animate skill bars
function animateSkillBars() {
  const skillBars = document.querySelectorAll(".skill-progress")
  skillBars.forEach((bar) => {
    const width = bar.getAttribute("data-width")
    setTimeout(() => {
      bar.style.width = width
    }, 200)
  })
}

// Contact form handling
const contactForm = document.querySelector(".contact-form")
contactForm.addEventListener("submit", (e) => {
  e.preventDefault()

  // Get form data
  const formData = new FormData(contactForm)
  const name = formData.get("name")
  const email = formData.get("email")
  const subject = formData.get("subject")
  const message = formData.get("message")

  // Simple validation
  if (!name || !email || !subject || !message) {
    alert("Please fill in all fields.")
    return
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    alert("Please enter a valid email address.")
    return
  }

  // Simulate form submission
  const submitBtn = contactForm.querySelector('button[type="submit"]')
  const originalText = submitBtn.textContent
  submitBtn.textContent = "Sending..."
  submitBtn.disabled = true

  setTimeout(() => {
    alert("Thank you for your message! I'll get back to you soon.")
    contactForm.reset()
    submitBtn.textContent = originalText
    submitBtn.disabled = false
  }, 2000)
})

// Add hover effects to project cards
document.querySelectorAll(".project-card").forEach((card) => {
  card.addEventListener("mouseenter", () => {
    card.style.transform = "translateY(-10px) scale(1.02)"
  })

  card.addEventListener("mouseleave", () => {
    card.style.transform = "translateY(0) scale(1)"
  })
})

// Add click effects to buttons
document.querySelectorAll(".btn").forEach((btn) => {
  btn.addEventListener("click", function (e) {
    // Create ripple effect
    const ripple = document.createElement("span")
    const rect = this.getBoundingClientRect()
    const size = Math.max(rect.width, rect.height)
    const x = e.clientX - rect.left - size / 2
    const y = e.clientY - rect.top - size / 2

    ripple.style.width = ripple.style.height = size + "px"
    ripple.style.left = x + "px"
    ripple.style.top = y + "px"
    ripple.classList.add("ripple")

    this.appendChild(ripple)

    setTimeout(() => {
      ripple.remove()
    }, 600)
  })
})

// Add ripple effect CSS
const style = document.createElement("style")
style.textContent = `
    .btn {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`
document.head.appendChild(style)

// Parallax effect for hero section
window.addEventListener("scroll", () => {
  const scrolled = window.pageYOffset
  const hero = document.querySelector(".hero")
  const rate = scrolled * -0.5

  if (hero) {
    hero.style.transform = `translateY(${rate}px)`
  }
})

// Add loading animation
window.addEventListener("load", () => {
  document.body.classList.add("loaded")
})

// Add smooth reveal animation for timeline items
const timelineObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1"
        entry.target.style.transform = "translateY(0)"
      }
    })
  },
  { threshold: 0.1 },
)

document.querySelectorAll(".timeline-item").forEach((item, index) => {
  item.style.opacity = "0"
  item.style.transform = "translateY(50px)"
  item.style.transition = `all 0.6s ease ${index * 0.2}s`
  timelineObserver.observe(item)
})

// Add counter animation for stats
function animateCounters() {
  const counters = document.querySelectorAll(".stat h3")
  counters.forEach((counter) => {
    const target = counter.textContent
    const isPercentage = target.includes("%")
    const numericValue = Number.parseInt(target.replace(/\D/g, ""))

    let current = 0
    const increment = numericValue / 50
    const timer = setInterval(() => {
      current += increment
      if (current >= numericValue) {
        current = numericValue
        clearInterval(timer)
      }

      if (isPercentage) {
        counter.textContent = Math.floor(current) + "%"
      } else if (target.includes("rd")) {
        counter.textContent = Math.floor(current) + "rd"
      } else if (target.includes("+")) {
        counter.textContent = Math.floor(current) + "+"
      } else {
        counter.textContent = Math.floor(current)
      }
    }, 50)
  })
}

// Trigger counter animation when about section is visible
const aboutObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounters()
        aboutObserver.unobserve(entry.target)
      }
    })
  },
  { threshold: 0.5 },
)

const aboutSection = document.querySelector(".about")
if (aboutSection) {
  aboutObserver.observe(aboutSection)
}

// Enhanced responsive behavior
function handleResize() {
  const width = window.innerWidth

  // Close mobile menu on resize to desktop
  if (width > 768 && navMenu.classList.contains("active")) {
    navMenu.classList.remove("active")
    const bars = navToggle.querySelectorAll(".bar")
    bars.forEach((bar) => {
      bar.style.transform = "none"
      bar.style.opacity = "1"
    })
  }
}

window.addEventListener("resize", handleResize)

// Smooth theme transition
function smoothThemeTransition() {
  document.documentElement.style.setProperty("--transition-speed", "0.3s")
}

// Initialize smooth transitions
smoothThemeTransition()
