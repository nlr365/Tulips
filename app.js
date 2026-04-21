// ═══════════════════
// NAV / UI
// ═══════════════════
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 60);
});

function toggleMenu() {
  document.getElementById('mobileMenu').classList.toggle('open');
}

function closeMobileMenu() {
  document.getElementById('mobileMenu').classList.remove('open');
}

// Fade up observer
const faders = document.querySelectorAll('.fade-up');
const obs = new IntersectionObserver(entries => entries.forEach(e => { 
  if(e.isIntersecting) e.target.classList.add('visible'); 
}), { threshold: 0.08 });
faders.forEach(f => obs.observe(f));

// Paste your IndexedDB, Admin Login, and Service Worker code here...
