/* js/stats-counter.js
   When the stats strip scrolls into view, numbers
   count up from 0 to their target value.
   
   HOW IT WORKS:
   Each .stat-number has data-target="15" (the final value).
   We use setInterval to increment the displayed number
   until it reaches the target.
*/

const statsObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;

    // Animate each number in the strip
    entry.target.querySelectorAll('.stat-number').forEach(el => {
      const target   = parseFloat(el.dataset.target);
      const isFloat  = !Number.isInteger(target);
      const duration = 1600; // ms
      const steps    = 50;
      const interval = duration / steps;
      let   current  = 0;

      const timer = setInterval(() => {
        current += target / steps;
        if (current >= target) {
          // Show final value precisely
          el.textContent = isFloat ? target.toFixed(1) : Math.ceil(target);
          clearInterval(timer);
        } else {
          el.textContent = isFloat
            ? current.toFixed(1)
            : Math.floor(current);
        }
      }, interval);
    });

    statsObs.unobserve(entry.target);
  });
}, { threshold: 0.5 }); // trigger when 50% visible

const statsStrip = document.querySelector('.stats-strip');
if (statsStrip) statsObs.observe(statsStrip);
