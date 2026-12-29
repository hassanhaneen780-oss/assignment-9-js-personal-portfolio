
var scrollToTopBtn = document.getElementById("scroll-to-top");

window.addEventListener("scroll", function () {
  if (window.scrollY > 300) {
    scrollToTopBtn.classList.remove("opacity-0", "invisible");
    scrollToTopBtn.classList.add("opacity-100", "visible");
  } else {
    scrollToTopBtn.classList.remove("opacity-100", "visible");
    scrollToTopBtn.classList.add("opacity-0", "invisible");
  }
});


scrollToTopBtn.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});


var themeToggleBtn = document.getElementById("theme-toggle-button");
var htmlElement = document.documentElement; 


var savedTheme = localStorage.getItem("theme");
var isDark = savedTheme != "light";
htmlElement.classList.toggle("dark", isDark);
themeToggleBtn.setAttribute("aria-pressed", isDark);

themeToggleBtn.addEventListener("click", function () {
  var isDarkNow = htmlElement.classList.toggle("dark");
  themeToggleBtn.setAttribute("aria-pressed", isDarkNow);
  localStorage.setItem("theme", isDarkNow ? "dark" : "light");
});

var navLinks = document.querySelectorAll(".nav-links a");
var navbar = document.getElementById("header");

function updateActiveLink() {
  var offset = navbar.offsetHeight + 50;
  var currentId = "";

  for (var i = 0; i < navLinks.length; i++) {
    var sectionId = navLinks[i].getAttribute("href"); 
    var section = document.querySelector(sectionId);

    if (window.scrollY >= section.offsetTop - offset) {
      currentId = sectionId;
    }
  }

  for (var j = 0; j < navLinks.length; j++) {
    var isActive = navLinks[j].getAttribute("href") == currentId;
    navLinks[j].classList.toggle("active", isActive);
  }
}

window.addEventListener("scroll", updateActiveLink);
updateActiveLink();


var filterButtons = document.querySelectorAll(".portfolio-filter");
var portfolioItems = document.querySelectorAll(".portfolio-item");

var baseClasses =
  "portfolio-filter px-8 py-3 rounded-xl font-bold transition-all duration-300";

var activeClasses =
  "active bg-linear-to-r from-primary to-secondary text-white hover:shadow-lg hover:shadow-primary/50";

var inactiveClasses =
  "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-700";

function filterProjects(category) {

  for (var i = 0; i < portfolioItems.length; i++) {
    var show =
      category == "all" || portfolioItems[i].dataset.category == category;
    portfolioItems[i].classList.toggle("hidden", !show);
  }


  for (var j = 0; j < filterButtons.length; j++) {
    var isActive = filterButtons[j].dataset.filter == category;
    filterButtons[j].className =
      baseClasses + " " + (isActive ? activeClasses : inactiveClasses);
    filterButtons[j].setAttribute("aria-pressed", isActive);
  }
}


for (var k = 0; k < filterButtons.length; k++) {
  filterButtons[k].addEventListener("click", function () {
    filterProjects(this.dataset.filter);
  });
}



var carousel = document.getElementById("testimonials-carousel");
var testimonialCards = document.querySelectorAll(".testimonial-card");
var nextBtn = document.getElementById("next-testimonial");
var prevBtn = document.getElementById("prev-testimonial");
var indicators = document.querySelectorAll(".carousel-indicator");

var currentIndex = 0;
var autoPlayTimer;


var indicatorBase =
  "carousel-indicator w-3 h-3 rounded-full transition-all duration-300 hover:scale-125 cursor-pointer";
var indicatorActive = "bg-accent";
var indicatorInactive = "bg-slate-400 dark:bg-slate-600";


function getCardsPerView() {
  if (window.innerWidth >= 1024) {
    return 3;
  } else if (window.innerWidth >= 640) {
    return 2;
  } else {
    return 1;
  }
}


function getMaxIndex() {
  return testimonialCards.length - getCardsPerView();
}

function showSlide(index) {
  currentIndex = index;

  var cardWidth = testimonialCards[0].offsetWidth;
  carousel.style.transform = "translateX(" + currentIndex * cardWidth + "px)";


  var activeDot = Math.min(currentIndex, indicators.length - 1);
  for (var i = 0; i < indicators.length; i++) {
    var isActive = i == activeDot;
    indicators[i].className =
      indicatorBase + " " + (isActive ? indicatorActive : indicatorInactive);
    indicators[i].setAttribute("aria-selected", isActive);
  }
}

function nextSlide() {
  if (currentIndex >= getMaxIndex()) {
    showSlide(0); 
  } else {
    showSlide(currentIndex + 1);
  }
}

function prevSlide() {
  if (currentIndex <= 0) {
    showSlide(getMaxIndex()); 
  } else {
    showSlide(currentIndex - 1);
  }
}


function startAutoPlay() {
  stopAutoPlay();
  autoPlayTimer = setInterval(nextSlide, 4000);
}
function stopAutoPlay() {
  clearInterval(autoPlayTimer);
}


nextBtn.addEventListener("click", function () {
  nextSlide();
  startAutoPlay(); 
});
prevBtn.addEventListener("click", function () {
  prevSlide();
  startAutoPlay();
});


for (var d = 0; d < indicators.length; d++) {
  indicators[d].addEventListener("click", function () {
    showSlide(Number(this.dataset.index));
    startAutoPlay();
  });
}

carousel.parentElement.addEventListener("mouseenter", stopAutoPlay);
carousel.parentElement.addEventListener("mouseleave", startAutoPlay);


window.addEventListener("resize", function () {
  if (currentIndex > getMaxIndex()) {
    currentIndex = getMaxIndex();
  }
  showSlide(currentIndex);
});

showSlide(0);
startAutoPlay();

var settingsToggle = document.getElementById("settings-toggle");
var settingsSidebar = document.getElementById("settings-sidebar");
var closeSettingsBtn = document.getElementById("close-settings");
var resetSettingsBtn = document.getElementById("reset-settings");
var fontOptions = document.querySelectorAll(".font-option");
var colorsGrid = document.getElementById("theme-colors-grid");
var rootElement = document.documentElement; 


var palettes = [
  { name: "بنفسجي", primary: "#6366f1", secondary: "#8b5cf6", accent: "#a855f7" },
  { name: "أزرق", primary: "#3b82f6", secondary: "#0ea5e9", accent: "#6366f1" },
  { name: "أخضر", primary: "#10b981", secondary: "#14b8a6", accent: "#84cc16" },
  { name: "وردي", primary: "#f43f5e", secondary: "#ec4899", accent: "#f97316" },
  { name: "برتقالي", primary: "#f97316", secondary: "#f59e0b", accent: "#ef4444" },
  { name: "أرجواني", primary: "#9333ea", secondary: "#c026d3", accent: "#ec4899" },
  { name: "تركواز", primary: "#14b8a6", secondary: "#06b6d4", accent: "#22c55e" },
  { name: "أحمر", primary: "#ef4444", secondary: "#f97316", accent: "#ec4899" },
];
var currentColor = 0;


function openSettings() {
  settingsSidebar.classList.remove("translate-x-full");
  settingsSidebar.setAttribute("aria-hidden", "false");
  settingsToggle.setAttribute("aria-expanded", "true");
  settingsToggle.style.right = "20rem"; 
}

function closeSettings() {
  settingsSidebar.classList.add("translate-x-full");
  settingsSidebar.setAttribute("aria-hidden", "true");
  settingsToggle.setAttribute("aria-expanded", "false");
  settingsToggle.style.right = "0px";
}

settingsToggle.addEventListener("click", function () {
  if (settingsSidebar.classList.contains("translate-x-full")) {
    openSettings();
  } else {
    closeSettings();
  }
});
closeSettingsBtn.addEventListener("click", closeSettings);


document.addEventListener("keydown", function (e) {
  if (e.key == "Escape") {
    closeSettings();
  }
});


function applyFont(fontName) {
  document.body.classList.remove("font-alexandria", "font-tajawal", "font-cairo");
  document.body.classList.add("font-" + fontName);

  for (var i = 0; i < fontOptions.length; i++) {
    var isActive = fontOptions[i].dataset.font == fontName;
    fontOptions[i].classList.toggle("active", isActive);
    fontOptions[i].setAttribute("aria-checked", isActive);
  }
  localStorage.setItem("themeFont", fontName);
}

for (var f = 0; f < fontOptions.length; f++) {
  fontOptions[f].addEventListener("click", function () {
    applyFont(this.dataset.font);
  });
}


function renderColors() {
  var cartona = "";

  for (var i = 0; i < palettes.length; i++) {
   
    var ring =
      i == currentColor
        ? "ring-2 ring-primary ring-offset-2 ring-offset-white dark:ring-offset-slate-900"
        : "";

    cartona += `
      <button
        type="button"
        class="theme-color w-12 h-12 rounded-xl transition-all duration-300 hover:scale-110 ${ring}"
        style="background: linear-gradient(135deg, ${palettes[i].primary}, ${palettes[i].secondary})"
        data-index="${i}"
        title="${palettes[i].name}"
        aria-label="${palettes[i].name}"
      ></button>
    `;
  }

  colorsGrid.innerHTML = cartona;

 
  var swatches = colorsGrid.querySelectorAll(".theme-color");
  for (var j = 0; j < swatches.length; j++) {
    swatches[j].addEventListener("click", function () {
      applyColor(Number(this.dataset.index));
    });
  }
}

function applyColor(index) {
  currentColor = index;
  rootElement.style.setProperty("--color-primary", palettes[index].primary);
  rootElement.style.setProperty("--color-secondary", palettes[index].secondary);
  rootElement.style.setProperty("--color-accent", palettes[index].accent);
  localStorage.setItem("themeColor", index);
  renderColors();
}


resetSettingsBtn.addEventListener("click", function () {

  rootElement.style.removeProperty("--color-primary");
  rootElement.style.removeProperty("--color-secondary");
  rootElement.style.removeProperty("--color-accent");
  currentColor = 0;
  renderColors();

  applyFont("tajawal");

  localStorage.removeItem("themeFont");
  localStorage.removeItem("themeColor");
});


applyFont(localStorage.getItem("themeFont") || "tajawal");

var savedColor = localStorage.getItem("themeColor");
if (savedColor != null) {
  applyColor(Number(savedColor));
} else {
  renderColors();
}