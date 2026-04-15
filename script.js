const yearSpan = document.getElementById("year");
const contactBtn = document.getElementById("contactBtn");
const helloMessage = document.getElementById("helloMessage");
const typingText = document.getElementById("typingText");
const revealItems = document.querySelectorAll(".reveal");
const filterButtons = document.querySelectorAll(".filter-btn");
const projects = document.querySelectorAll(".project");
const scrollProgress = document.getElementById("scrollProgress");
const themeToggle = document.getElementById("themeToggle");
const counters = document.querySelectorAll(".counter");

yearSpan.textContent = new Date().getFullYear();

contactBtn.addEventListener("click", () => {
  helloMessage.textContent =
    "Thanks for visiting my portfolio. Let's connect and build something great!";
});

const savedTheme = localStorage.getItem("theme");
if (savedTheme === "light") {
  document.body.classList.add("light");
  themeToggle.textContent = "Dark Mode";
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light");
  const isLight = document.body.classList.contains("light");
  localStorage.setItem("theme", isLight ? "light" : "dark");
  themeToggle.textContent = isLight ? "Dark Mode" : "Light Mode";
});

const typingWords = [
  "I train AI models.",
  "I design useful interfaces.",
  "I turn data into insights.",
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function runTypingEffect() {
  const currentWord = typingWords[wordIndex];
  if (!deleting) {
    typingText.textContent = currentWord.slice(0, charIndex + 1);
    charIndex += 1;
    if (charIndex === currentWord.length) {
      deleting = true;
      setTimeout(runTypingEffect, 1200);
      return;
    }
  } else {
    typingText.textContent = currentWord.slice(0, charIndex - 1);
    charIndex -= 1;
    if (charIndex === 0) {
      deleting = false;
      wordIndex = (wordIndex + 1) % typingWords.length;
    }
  }
  setTimeout(runTypingEffect, deleting ? 50 : 95);
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  { threshold: 0.2 }
);

revealItems.forEach((item) => observer.observe(item));

function animateCounter(counter) {
  const target = Number(counter.dataset.target);
  const step = Math.max(1, Math.floor(target / 50));
  let current = 0;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      counter.textContent = target;
      clearInterval(timer);
      return;
    }
    counter.textContent = current;
  }, 28);
}

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !entry.target.dataset.started) {
        entry.target.dataset.started = "true";
        animateCounter(entry.target);
      }
    });
  },
  { threshold: 0.4 }
);

counters.forEach((counter) => counterObserver.observe(counter));

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selected = button.dataset.filter;

    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    projects.forEach((project) => {
      const category = project.dataset.category;
      const show = selected === "all" || category === selected;
      project.classList.toggle("hidden", !show);
    });
  });
});

runTypingEffect();

window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
  const percent = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
  scrollProgress.style.width = `${percent}%`;
});
