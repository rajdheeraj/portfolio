// Typing Effect for Hero Section
const typedTextSpan = document.querySelector(".typed-text");
const cursorSpan = document.querySelector(".cursor");

const textArray = [
  "Software Engineer",
  "Web Developer",
  "Problem Solver",
  "Tech Enthusiast"
];
const typingDelay = 100;
const erasingDelay = 50;
const newTextDelay = 2000; // Delay between current and next text
let textArrayIndex = 0;
let charIndex = 0;

function type() {
  if (charIndex < textArray[textArrayIndex].length) {
    if (!cursorSpan.classList.contains("typing")) cursorSpan.classList.add("typing");
    typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
    charIndex++;
    setTimeout(type, typingDelay);
  } else {
    cursorSpan.classList.remove("typing");
    setTimeout(erase, newTextDelay);
  }
}

function erase() {
  if (charIndex > 0) {
    if (!cursorSpan.classList.contains("typing")) cursorSpan.classList.add("typing");
    typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
    charIndex--;
    setTimeout(erase, erasingDelay);
  } else {
    cursorSpan.classList.remove("typing");
    textArrayIndex++;
    if (textArrayIndex >= textArray.length) textArrayIndex = 0;
    setTimeout(type, typingDelay + 300);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  if (textArray.length) setTimeout(type, newTextDelay + 250);
});

// Animate skill bars when they are in viewport
const skillItems = document.querySelectorAll('.skill-item');
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const percentage = entry.target.getAttribute('data-skill');
      const progress = entry.target.querySelector('.skill-progress');
      progress.style.width = percentage + '%';
      skillObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.5
});

skillItems.forEach(item => {
  skillObserver.observe(item);
});

// Mobile Hamburger Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('show');
  //hamburger.classList.toggle('is-active');
});

document.addEventListener('click', (e) => {
  if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
    navMenu.classList.add('hidden');
    hamburger.classList.remove('is-active');
  }
});

// Ensure nav menu is visible on desktop resize
window.addEventListener('resize', () => {
  if (window.innerWidth > 768) {
    navMenu.classList.remove('hidden');
    hamburger.classList.remove('is-active');
  }
});

// Always show nav-menu on desktop when color scheme changes (fixes bug after toggling night mode)
const schemeObserver = new MutationObserver(() => {
  if (window.innerWidth > 768) {
    navMenu.classList.remove('hidden');
    hamburger.classList.remove('is-active');
  }
});
schemeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-color-scheme'] });

// Smooth scroll for anchor links
const links = document.querySelectorAll("a[href^='#']");
links.forEach(link => {
  link.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 60,
        behavior: 'smooth'
      });
    }
  });
});

// Contact Form Placeholder Submit
const contactForm = document.querySelector('.contact-form');
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Thank you! Your message has been sent.');
  contactForm.reset();
});