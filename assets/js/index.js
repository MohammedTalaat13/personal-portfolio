var root = document.documentElement;
var navLinks = document.querySelectorAll(".nav-links a[href^='#']");
var themeButton = document.getElementById("theme-toggle-button");
var topButton = document.getElementById("scroll-to-top");
var settingsButton = document.getElementById("settings-toggle");
var settingsPanel = document.getElementById("settings-sidebar");


var savedFont = localStorage.getItem("portfolio-font") || "tajawal";
var savedColor = localStorage.getItem("portfolio-color") || "Indigo";


function setTheme(isDark) {
  if (isDark) {
    root.classList.add("dark");
  } else {
    root.classList.remove("dark");
  }

  if (themeButton) {
    themeButton.setAttribute("aria-pressed", isDark);
  }

  localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
}

var savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme === "light") {
  setTheme(false);
} else {
  setTheme(true);
}

if (themeButton) {
  themeButton.addEventListener("click", function () {
    setTheme(!root.classList.contains("dark"));
  });
}


function changeActiveLink() {
  var currentSection = null;

  for (var i = 0; i < navLinks.length; i++) {
    var sectionId = navLinks[i].getAttribute("href");
    var section = document.querySelector(sectionId);

    if (section && section.offsetTop <= window.scrollY + 220) {
      currentSection = section;
    }

    navLinks[i].classList.remove("active");
  }

  if (currentSection) {
    for (var j = 0; j < navLinks.length; j++) {
      if (navLinks[j].getAttribute("href") === "#" + currentSection.id) {
        navLinks[j].classList.add("active");
      }
    }
  }

  if (topButton) {
    if (window.scrollY > 400) {
      topButton.classList.remove("opacity-0", "invisible");
      topButton.classList.add("opacity-100", "visible");
    } else {
      topButton.classList.add("opacity-0", "invisible");
      topButton.classList.remove("opacity-100", "visible");
    }
  }
}

window.addEventListener("scroll", changeActiveLink);
changeActiveLink();


if (topButton) {
  topButton.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}


var filterBox = document.getElementById("portfolio-filters");
var projectCards = document.querySelectorAll("#portfolio-grid [data-category]");

if (filterBox) {
  filterBox.addEventListener("click", function (event) {
    var clickedButton = event.target.closest("button[data-filter]");
    if (!clickedButton) return;

    var selectedCategory = clickedButton.getAttribute("data-filter");
    var filterButtons = filterBox.querySelectorAll("button[data-filter]");

    for (var i = 0; i < filterButtons.length; i++) {
      var isSelected = filterButtons[i] === clickedButton;
      filterButtons[i].setAttribute("aria-pressed", isSelected);
      filterButtons[i].classList.toggle("active", isSelected);

      if (isSelected) {
        filterButtons[i].classList.add("bg-linear-to-r", "from-primary", "to-secondary", "text-white");
        filterButtons[i].classList.remove("bg-white", "dark:bg-slate-800", "text-slate-600", "dark:text-slate-300");
      } else {
        filterButtons[i].classList.remove("bg-linear-to-r", "from-primary", "to-secondary", "text-white");
        filterButtons[i].classList.add("bg-white", "dark:bg-slate-800", "text-slate-600", "dark:text-slate-300");
      }
    }

    for (var j = 0; j < projectCards.length; j++) {
      if (selectedCategory === "all" || projectCards[j].dataset.category === selectedCategory) {
        projectCards[j].hidden = false;
      } else {
        projectCards[j].hidden = true;
      }
    }
  });
}


var carousel = document.getElementById("testimonials-carousel");
var testimonialCards = document.querySelectorAll("#testimonials-carousel .testimonial-card");
var indicatorBox = document.querySelector('[aria-label="مؤشرات التوصيات"]');
var carouselIndex = 0;

function getVisibleCards() {
  if (window.innerWidth >= 1024) return 3;
  if (window.innerWidth >= 640) return 2;
  return 1;
}

function drawCarousel() {
  if (!carousel || testimonialCards.length === 0) return;

  var maxIndex = testimonialCards.length - getVisibleCards();
  if (maxIndex < 0) maxIndex = 0;
  if (carouselIndex > maxIndex) carouselIndex = maxIndex;

  var cardWidth = testimonialCards[0].getBoundingClientRect().width;
 
  carousel.style.transform = "translateX(" + (carouselIndex * cardWidth) + "px)";

  if (indicatorBox) {
    var indicatorCount = maxIndex + 1;
    var oldIndicators = indicatorBox.querySelectorAll(".carousel-indicator");

    if (oldIndicators.length !== indicatorCount) {
      indicatorBox.innerHTML = "";

      for (var i = 0; i < indicatorCount; i++) {
        var newButton = document.createElement("button");
        newButton.type = "button";
        newButton.className = "carousel-indicator w-3 h-3 rounded-full bg-slate-400 dark:bg-slate-600 transition-all duration-300 hover:scale-125 cursor-pointer";
        newButton.setAttribute("data-index", i);
        newButton.setAttribute("aria-label", "التوصية " + (i + 1));
        newButton.setAttribute("aria-selected", "false");
        indicatorBox.appendChild(newButton);
      }
    }

    var indicators = indicatorBox.querySelectorAll(".carousel-indicator");
    for (var j = 0; j < indicators.length; j++) {
      var isActive = j === carouselIndex;
      indicators[j].setAttribute("aria-selected", isActive);
      indicators[j].classList.toggle("bg-accent", isActive);
      indicators[j].classList.toggle("bg-slate-400", !isActive);
      indicators[j].classList.toggle("scale-125", isActive);
    }
  }
}

function moveCarousel(newIndex) {
  var maxIndex = testimonialCards.length - getVisibleCards();
  if (maxIndex < 0) maxIndex = 0;

  if (newIndex > maxIndex) newIndex = 0;
  if (newIndex < 0) newIndex = maxIndex;

  carouselIndex = newIndex;
  drawCarousel();
}

var nextButton = document.getElementById("next-testimonial");
var previousButton = document.getElementById("prev-testimonial");

if (nextButton) {
  nextButton.addEventListener("click", function () {
    moveCarousel(carouselIndex + 1);
  });
}

if (previousButton) {
  previousButton.addEventListener("click", function () {
    moveCarousel(carouselIndex - 1);
  });
}

if (indicatorBox) {
  indicatorBox.addEventListener("click", function (event) {
    var clickedIndicator = event.target.closest(".carousel-indicator");
    if (clickedIndicator) {
      moveCarousel(Number(clickedIndicator.getAttribute("data-index")));
    }
  });
}

window.addEventListener("resize", drawCarousel);
drawCarousel();


function showSettings(show) {
  if (!settingsPanel) return;

  if (show) {
    settingsPanel.classList.remove("translate-x-full");
    settingsPanel.classList.add("translate-x-0");
    settingsPanel.setAttribute("aria-hidden", "false");
  } else {
    settingsPanel.classList.add("translate-x-full");
    settingsPanel.classList.remove("translate-x-0");
    settingsPanel.setAttribute("aria-hidden", "true");
  }
}

if (settingsButton) {
  settingsButton.addEventListener("click", function () {
    var panelIsClosed = settingsPanel.getAttribute("aria-hidden") === "true";
    showSettings(panelIsClosed);
  });
}

var closeSettingsButton = document.getElementById("close-settings");
if (closeSettingsButton) {
  closeSettingsButton.addEventListener("click", function () {
    showSettings(false);
  });
}

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") showSettings(false);
});

var fontButtons = document.querySelectorAll(".font-option");

function setFont(fontName) {
  document.body.classList.remove("font-tajawal", "font-alexandria", "font-cairo");
  document.body.classList.add("font-" + fontName);

  for (var i = 0; i < fontButtons.length; i++) {
    var isChosen = fontButtons[i].dataset.font === fontName;
    fontButtons[i].classList.toggle("active", isChosen);
    fontButtons[i].setAttribute("aria-checked", isChosen);
  }
}

for (var i = 0; i < fontButtons.length; i++) {
  fontButtons[i].addEventListener("click", function () {
    var fontName = this.dataset.font;
    setFont(fontName);
    localStorage.setItem("portfolio-font", fontName);
  });
}

var themeColors = [
  { name: "Indigo", primary: "#6366f1", secondary: "#8b5cf6", accent: "#ec4899" },
  { name: "Ocean", primary: "#0ea5e9", secondary: "#06b6d4", accent: "#14b8a6" },
  { name: "Emerald", primary: "#10b981", secondary: "#22c55e", accent: "#84cc16" },
  { name: "Sunset", primary: "#f97316", secondary: "#ef4444", accent: "#ec4899" },
  { name: "Rose", primary: "#f43f5e", secondary: "#ec4899", accent: "#a855f7" },
  { name: "Violet", primary: "#8b5cf6", secondary: "#a855f7", accent: "#6366f1" },
  { name: "Blue", primary: "#3b82f6", secondary: "#6366f1", accent: "#06b6d4" },
  { name: "Gold", primary: "#d97706", secondary: "#f59e0b", accent: "#ea580c" }
];

var colorGrid = document.getElementById("theme-colors-grid");

function setColor(colorName) {
  var chosenColor = themeColors[0];

  for (var i = 0; i < themeColors.length; i++) {
    if (themeColors[i].name === colorName) chosenColor = themeColors[i];
  }

  root.style.setProperty("--color-primary", chosenColor.primary);
  root.style.setProperty("--color-secondary", chosenColor.secondary);
  root.style.setProperty("--color-accent", chosenColor.accent);

  if (colorGrid) {
    var colorButtons = colorGrid.querySelectorAll("button");
    for (var j = 0; j < colorButtons.length; j++) {
      var isChosen = colorButtons[j].dataset.color === chosenColor.name;
      colorButtons[j].setAttribute("aria-pressed", isChosen);
      colorButtons[j].classList.toggle("ring-2", isChosen);
      colorButtons[j].classList.toggle("ring-offset-2", isChosen);
      colorButtons[j].classList.toggle("ring-primary", isChosen);
    }
  }
}

if (colorGrid) {
  for (var i = 0; i < themeColors.length; i++) {
    var color = themeColors[i];
    var colorButton = document.createElement("button");
    colorButton.type = "button";
    colorButton.className = "h-10 w-10 rounded-full border-2 border-white shadow-md transition-transform hover:scale-110";
    colorButton.dataset.color = color.name;
    colorButton.setAttribute("aria-label", "لون " + color.name);
    colorButton.style.background = "linear-gradient(135deg, " + color.primary + ", " + color.accent + ")";

    colorButton.addEventListener("click", function () {
      var colorName = this.dataset.color;
      setColor(colorName);
      localStorage.setItem("portfolio-color", colorName);
    });

    colorGrid.appendChild(colorButton);
  }
}


setFont(savedFont);
setColor(savedColor);

var resetButton = document.getElementById("reset-settings");
if (resetButton) {
  resetButton.addEventListener("click", function () {
    localStorage.removeItem("portfolio-font");
    localStorage.removeItem("portfolio-color");
    localStorage.removeItem("portfolio-theme");
    setFont("tajawal");
    setColor("Indigo");
    setTheme(true);
  });
}
