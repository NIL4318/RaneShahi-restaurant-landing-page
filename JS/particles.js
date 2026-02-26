/* js/particles.js
   Creates floating spice/food emoji particles that
   drift upward in the background like rising steam.
   Each particle is a random emoji at random position,
   size, speed and delay.
*/

const SPICE_EMOJIS = ['🌶','🧄','🫚','🥥','🍃','✨','🌿','⭐','🔥'];
const canvas = document.getElementById('spiceCanvas');

function createParticle() {
  const el = document.createElement('div');
  el.className = 'spice-particle';

  // Random emoji
  el.textContent = SPICE_EMOJIS[Math.floor(Math.random() * SPICE_EMOJIS.length)];

  // Random horizontal position
  el.style.left = Math.random() * 100 + 'vw';

  // Random size
  const size = 0.6 + Math.random() * 0.9;
  el.style.fontSize = size + 'rem';

  // Random speed & delay
  const duration = 12 + Math.random() * 16;
  const delay    = Math.random() * 8;
  el.style.animationDuration = duration + 's';
  el.style.animationDelay    = delay + 's';

  // Inline styles for the float animation
  el.style.cssText += `
    position: absolute;
    opacity: 0;
    animation-name: floatUp;
    animation-timing-function: linear;
    animation-iteration-count: 1;
    user-select: none;
    pointer-events: none;
  `;

  canvas.appendChild(el);

  // Remove after animation ends to keep DOM clean
  setTimeout(() => el.remove(), (duration + delay) * 1000);
}

// Inject the keyframe animation into the page
const style = document.createElement('style');
style.textContent = `
  @keyframes floatUp {
    0%   { transform: translateY(110vh) rotate(0deg);   opacity: 0; }
    8%   { opacity: 0.12; }
    92%  { opacity: 0.06; }
    100% { transform: translateY(-10vh) rotate(360deg); opacity: 0; }
  }
`;
document.head.appendChild(style);

// Create particles on an interval
setInterval(createParticle, 1800);

// Seed a few immediately on page load
for (let i = 0; i < 6; i++) {
  setTimeout(createParticle, i * 500);
}
