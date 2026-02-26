/* js/form.js
   Handles the reservation form.
   
   Currently shows a success toast on submit.
   To connect to EmailJS (send real emails):
   
   1. Sign up at https://emailjs.com (free)
   2. Add your Gmail as a service
   3. Create an email template using these variables:
      {{from_name}}, {{phone}}, {{date}}, {{time}},
      {{guests}}, {{occasion}}, {{message}}
   4. Add EmailJS SDK to index.html <head>:
      <script src="https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js"></script>
   5. Replace the CONFIG values below and uncomment the emailjs.send() call
*/

// ---- EmailJS Config (fill in when ready) ----
const EMAILJS_CONFIG = {
  publicKey:  'YOUR_PUBLIC_KEY',
  serviceId:  'YOUR_SERVICE_ID',
  templateId: 'YOUR_TEMPLATE_ID',
};
// emailjs.init(EMAILJS_CONFIG.publicKey); // uncomment when ready


// ---- Form Submission ----
const resForm   = document.getElementById('resForm');
const submitBtn = document.getElementById('submitBtn');

resForm?.addEventListener('submit', async e => {
  e.preventDefault(); // prevent page reload

  // Loading state
  submitBtn.textContent = 'Sending... 🔥';
  submitBtn.disabled    = true;

  // Collect form values
  const name     = document.getElementById('name').value;
  const phone    = document.getElementById('phone').value;
  const date     = document.getElementById('date').value;
  const time     = document.getElementById('time').value;
  const guests   = document.getElementById('guests').value;
  const occasion = document.getElementById('occasion').value;
  const message  = document.getElementById('message').value;

  const templateParams = { from_name:name, phone, date, time, guests, occasion, message };

  try {
    // ---- Option A: EmailJS (uncomment when configured) ----
    // await emailjs.send(EMAILJS_CONFIG.serviceId, EMAILJS_CONFIG.templateId, templateParams);

    // ---- Option B: Simulate success (remove when using EmailJS) ----
    await new Promise(r => setTimeout(r, 1200));

    showToast(
      'success',
      `🎉 Table Reserved, ${name}!`,
      `${guests} guests · ${date} at ${time}. We'll call +91${phone.replace('+91','')} to confirm!`
    );

    resForm.reset();

  } catch (err) {
    console.error('Submission error:', err);
    showToast('error', '❌ Something went wrong', 'Please call us directly at +91 99XXX XXXXX');
  } finally {
    submitBtn.textContent = '🔥 Confirm Reservation';
    submitBtn.disabled    = false;
  }
});
