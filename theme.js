// Theme Management
const themeBtn = document.getElementById("themeBtn")
const themeMenu = document.getElementById("themeMenu")
const themeOptions = document.querySelectorAll(".theme-option")

// Get saved theme or default to 'light'
let currentTheme = localStorage.getItem("theme") || "light"
applyTheme(currentTheme)

// Toggle theme menu
themeBtn.addEventListener("click", (e) => {
  e.stopPropagation()
  themeMenu.classList.toggle("hidden")
})

// Close menu when clicking outside
document.addEventListener("click", () => {
  themeMenu.classList.add("hidden")
})

// Theme selection
themeOptions.forEach((option) => {
  option.addEventListener("click", (e) => {
    e.stopPropagation()
    const theme = option.dataset.theme
    applyTheme(theme)
    localStorage.setItem("theme", theme)
    themeMenu.classList.add("hidden")
  })
})

function applyTheme(theme) {
  // Remove all theme classes
  document.body.classList.remove("light", "dark", "gaming", "glassy")

  // Add selected theme class (light is default, no class needed)
  if (theme !== "light") {
    document.body.classList.add(theme)
  }

  currentTheme = theme
}
