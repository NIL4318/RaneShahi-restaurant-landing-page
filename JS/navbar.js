/* js/navbar.js
   1. Adds .scrolled to navbar after 60px scroll
      (CSS changes the background/padding)
   2. Hamburger toggles mobile menu open/close
   3. Hero parallax — background moves on mouse move
*/

const navbar    = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
const heroBg    = document.querySelector('.hero-bg');

// ---- Scroll state ----
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// ---- Hamburger menu ----
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

// Close menu when any link is clicked
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// ---- Hero Parallax on mouse move ----
// Background shifts subtly giving a 3D depth illusion
document.addEventListener('mousemove', e => {
  if (!heroBg) return;
  const x = (e.clientX / window.innerWidth  - 0.5) * 12;
  const y = (e.clientY / window.innerHeight - 0.5) * 8;
  heroBg.style.transform = `scale(1.06) translate(${x}px, ${y}px)`;
});
