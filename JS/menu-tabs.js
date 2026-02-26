/* js/menu-tabs.js
   Handles the Seafood / Chicken / Veg / Drinks tabs.
   
   HOW IT WORKS:
   - Each tab button has data-panel="seafood" etc.
   - Clicking reads that attribute and shows the
     matching #panel-seafood div
   - The active tab gets .active class (CSS adds underline)
*/

const tabs   = document.querySelectorAll('.menu-tab');
const panels = document.querySelectorAll('.menu-panel');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const targetId = 'panel-' + tab.dataset.panel;

    // Remove active from all tabs and panels
    tabs.forEach(t   => t.classList.remove('active'));
    panels.forEach(p => p.classList.remove('active'));

    // Activate clicked tab and matching panel
    tab.classList.add('active');
    document.getElementById(targetId)?.classList.add('active');
  });
});
