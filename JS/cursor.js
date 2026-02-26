/* js/cursor.js
   Custom saffron cursor that replaces the default browser cursor.
   - Small dot follows mouse instantly
   - Ring follows with a smooth lag (lerp interpolation)
   - Scales up when hovering interactive elements
*/

const cursor     = document.getElementById('cursor');
const cursorRing = document.getElementById('cursorRing');

// Current mouse position
let mx = 0, my = 0;
// Ring's interpolated position (starts at 0,0)
let rx = 0, ry = 0;

// Track mouse position
document.addEventListener('mousemove', e => {
  mx = e.clientX;
  my = e.clientY;
  // Dot follows instantly
  cursor.style.left = (mx - 6) + 'px';
  cursor.style.top  = (my - 6) + 'px';
});

// Ring uses requestAnimationFrame for smooth lag
// lerp = linear interpolation: moves 12% toward target each frame
function animateRing() {
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  cursorRing.style.left = (rx - 18) + 'px';
  cursorRing.style.top  = (ry - 18) + 'px';
  requestAnimationFrame(animateRing);
}
animateRing();

// Scale cursor on hover over interactive elements
const interactiveEls = 'a, button, .menu-card, .g-item, .ambiance-card, .stat-item';

document.querySelectorAll(interactiveEls).forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.transform     = 'scale(2.5)';
    cursorRing.style.transform = 'scale(1.5)';
    cursorRing.style.opacity   = '0.3';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.transform     = 'scale(1)';
    cursorRing.style.transform = 'scale(1)';
    cursorRing.style.opacity   = '0.6';
  });
});
