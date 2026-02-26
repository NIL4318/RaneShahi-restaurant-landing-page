/* js/animations.js
   IntersectionObserver watches .reveal elements.
   When 10% visible → adds .up → CSS plays transition.
   Also sets minimum date on the booking date input.
*/

// ---- Scroll Reveal ----
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('up');
      revealObs.unobserve(entry.target); // only animate once
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
  revealObs.observe(el);
});

// ---- Date Picker ----
// Prevent guests from selecting past dates
const dateInput = document.getElementById('date');
if (dateInput) {
  dateInput.min = new Date().toISOString().split('T')[0];
}
