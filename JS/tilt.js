/* js/tilt.js
   Adds a real-time 3D tilt effect to menu cards.
   
   HOW IT WORKS:
   - Listen to mousemove inside each card
   - Calculate how far the mouse is from center (x, y)
   - Apply rotateX and rotateY CSS transforms
   - On mouse leave, reset to flat
   
   This uses CSS transform-style:preserve-3d
   which is already set in menu.css
*/

document.querySelectorAll('.menu-card').forEach(card => {

  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();

    // Normalize to -0.5 → +0.5 range
    const x = (e.clientX - rect.left)  / rect.width  - 0.5;
    const y = (e.clientY - rect.top)   / rect.height - 0.5;

    // Apply tilt: max 8 degrees in each direction
    card.style.transform = `
      translateY(-6px)
      rotateX(${-y * 8}deg)
      rotateY(${x  * 8}deg)
    `;
  });

  card.addEventListener('mouseleave', () => {
    // Smoothly return to flat
    card.style.transform = '';
  });
});
