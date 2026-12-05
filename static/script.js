// Mobile menu toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach(a =>
  a.addEventListener("click", () => navLinks.classList.remove("open"))
);

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Back-to-top button
const toTop = document.getElementById("toTop");
window.addEventListener("scroll", () => {
  toTop.classList.toggle("show", window.scrollY > 500);
});
toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// Scroll reveal animation
const revealEls = document.querySelectorAll(
  ".skill-card, .cert-card, .timeline li, .edu-card, .qcard"
);
revealEls.forEach(el => el.classList.add("reveal"));
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealEls.forEach(el => observer.observe(el));

// Contact form -> opens the user's email app (no backend needed)
document.getElementById("contactForm").addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const subject = encodeURIComponent("Portfolio Contact from " + name);
  const body = encodeURIComponent(message + "\n\nFrom: " + name + " (" + email + ")");
  window.location.href =
    "mailto:aswinsr.2026cyber@kitcbe.ac.in?subject=" + subject + "&body=" + body;
  document.getElementById("formStatus").textContent = "Opening your email app...";
});


// Tilt effect on profile photo
const photo = document.querySelector('.photo-wrap');
if (photo) {
  photo.addEventListener('mousemove', (e) => {
    const rect = photo.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    const maxTilt = 8; // degrees, increase for a stronger tilt
    photo.style.transform =
      `perspective(800px) rotateY(${x * maxTilt}deg) rotateX(${-y * maxTilt}deg) scale(1.03)`;
  });
  photo.addEventListener('mouseleave', () => {
    photo.style.transform = 'perspective(800px) rotateY(0) rotateX(0) scale(1)';
  });
}

// Typing effect in hero
const typedEl = document.getElementById('typed');
if (typedEl) {
  const words = ['Cybersecurity Student', 'Ethical Hacking Learner', 'Python Developer', 'Future Security Expert'];
  let w = 0, c = 0, deleting = false;
  function type() {
    const word = words[w];
    typedEl.textContent = deleting ? word.slice(0, --c) : word.slice(0, ++c);
    let delay = deleting ? 45 : 85;
    if (!deleting && c === word.length) { delay = 1500; deleting = true; }
    else if (deleting && c === 0) { deleting = false; w = (w + 1) % words.length; delay = 400; }
    setTimeout(type, delay);
  }
  type();
}