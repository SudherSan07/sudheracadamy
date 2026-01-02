// Active navigation link highlighting
const currentPage = window.location.pathname.split("/").pop() || "index.html"
const navLinks = document.querySelectorAll(".nav-link")

navLinks.forEach((link) => {
  const href = link.getAttribute("href")
  if (href === currentPage || (currentPage === "" && href === "index.html")) {
    link.classList.add("active")
  } else {
    link.classList.remove("active")
  }
})

// Smooth scroll for anchor links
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

// Mobile Menu Toggle and Form Handling
// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById("mobileMenuBtn")
const nav = document.querySelector(".nav")

if (mobileMenuBtn && nav) {
  mobileMenuBtn.addEventListener("click", () => {
    nav.classList.toggle("open")
  })

  // Close mobile menu when clicking on a link
  const navLinks = nav.querySelectorAll(".nav-link")
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open")
    })
  })

  // Close mobile menu when clicking outside
  document.addEventListener("click", (e) => {
    if (!nav.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
      nav.classList.remove("open")
    }
  })
}

// Form Validation and Handling
const contactForm = document.getElementById("contactForm")
const loginForm = document.getElementById("loginForm")

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault()

    const name = document.getElementById("name").value
    const email = document.getElementById("email").value
    const message = document.getElementById("message").value

    if (name && email && message) {
      alert("Thank you for your message! We will get back to you soon.")
      contactForm.reset()
    } else {
      alert("Please fill in all fields.")
    }
  })
}

if (loginForm) {
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault()

    const email = document.getElementById("email").value
    const password = document.getElementById("password").value

    if (email && password) {
      alert("Login functionality will be implemented soon. Please contact us to enroll.")
      loginForm.reset()
    } else {
      alert("Please fill in all fields.")
    }
  })
}

// Scroll animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("animate-fade-in")
      observer.unobserve(entry.target)
    }
  })
}, observerOptions)

// Observe all cards for animation
document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".topic-card, .component-card, .project-card")
  cards.forEach((card) => {
    observer.observe(card)
  })

  const animatedCards = document.querySelectorAll(".topic-card, .component-card, .project-card")
  animatedCards.forEach((card, index) => {
    card.style.opacity = "0"
    card.style.transform = "translateY(30px)"
    setTimeout(() => {
      card.style.transition = "all 0.6s cubic-bezier(0.4, 0, 0.2, 1)"
      card.style.opacity = "1"
      card.style.transform = "translateY(0)"
    }, index * 100)
  })
})

// Add ripple effect to all buttons
document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".btn, .topic-card, .project-card, .component-card, .topic-nav-link")
  buttons.forEach((button) => {
    button.addEventListener("click", createRipple)
  })
})

function createRipple(event) {
  const button = event.currentTarget
  const ripple = document.createElement("span")
  const rect = button.getBoundingClientRect()

  const size = Math.max(rect.width, rect.height)
  const x = event.clientX - rect.left - size / 2
  const y = event.clientY - rect.top - size / 2

  ripple.className = "ripple"
  ripple.style.width = ripple.style.height = size + "px"
  ripple.style.left = x + "px"
  ripple.style.top = y + "px"

  button.appendChild(ripple)

  setTimeout(() => {
    ripple.remove()
  }, 600)
}

// Back to top button
const backToTopBtn = document.createElement("button")
backToTopBtn.innerHTML = "↑"
backToTopBtn.className = "back-to-top"
backToTopBtn.style.cssText = `
  position: fixed;
  bottom: 2rem;
  right: 2rem;
  width: 3rem;
  height: 3rem;
  border-radius: 50%;
  background-color: var(--primary);
  color: var(--primary-foreground);
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  opacity: 0;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  z-index: 1000;
  display: none;
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.4);
`

document.body.appendChild(backToTopBtn)

window.addEventListener("scroll", () => {
  if (window.pageYOffset > 300) {
    backToTopBtn.style.display = "block"
    setTimeout(() => {
      backToTopBtn.style.opacity = "1"
    }, 10)
  } else {
    backToTopBtn.style.opacity = "0"
    setTimeout(() => {
      backToTopBtn.style.display = "none"
    }, 300)
  }
})

backToTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  })
})
