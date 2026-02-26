/* js/toast.js
   Creates a slide-in toast notification.
   Called from form.js after form submit.
   
   USAGE from other files:
   showToast('success', '🎉 Title', 'Your message')
   showToast('error',   '❌ Title', 'Error message')
*/

function showToast(type, title, message) {
  const container = document.getElementById('toast-container');

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <div class="toast-title">${title}</div>
    <div class="toast-msg">${message}</div>
  `;

  container.appendChild(toast);

  // Auto-remove after 5 seconds
  setTimeout(() => {
    toast.style.opacity   = '0';
    toast.style.transform = 'translateX(110%)';
    toast.style.transition = 'all 0.4s ease';
    setTimeout(() => toast.remove(), 400);
  }, 5000);
}
