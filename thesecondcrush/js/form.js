document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('catering-form');
  const statusElement = document.getElementById('form-status');
  const submitBtn = document.getElementById('submit-btn');

  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    submitBtn.disabled = true;
    statusElement.textContent = 'Submitting enquiry details...';
    statusElement.className = 'form-status';

    const formData = new FormData(form);

    // Extract form values for WhatsApp message creation
    const name = formData.get('name') || '';
    const phone = formData.get('phone') || '';
    const email = formData.get('email') || 'N/A';
    const city = formData.get('city') || '';
    const eventType = formData.get('event_type') || '';
    const date = formData.get('event_date') || '';
    const guests = formData.get('guest_count') || '';
    const foodPref = formData.get('food_pref') || '';
    const pkg = formData.get('package') || 'Not Specified';
    const specialReq = formData.get('special_req') || 'None';

    let submissionSuccess = false;

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        submissionSuccess = true;
        statusElement.textContent = '✓ Enquiry received! Opening WhatsApp to connect with our coordinator...';
        statusElement.className = 'form-status success';
        form.reset();
      } else {
        statusElement.textContent = 'Preparing WhatsApp message for direct connection...';
        statusElement.className = 'form-status';
      }
    } catch (error) {
      statusElement.textContent = 'Preparing WhatsApp message for direct connection...';
      statusElement.className = 'form-status';
    } finally {
      // Build WhatsApp pre-filled message text
      const waText = `Hello The Second Crush Catering, I would like to request a quote:%0A%0A` +
        `*Name:* ${encodeURIComponent(name)}%0A` +
        `*Phone:* ${encodeURIComponent(phone)}%0A` +
        `*Email:* ${encodeURIComponent(email)}%0A` +
        `*City:* ${encodeURIComponent(city)}%0A` +
        `*Event Type:* ${encodeURIComponent(eventType)}%0A` +
        `*Event Date:* ${encodeURIComponent(date)}%0A` +
        `*Guest Count:* ${encodeURIComponent(guests)}%0A` +
        `*Food Pref:* ${encodeURIComponent(foodPref)}%0A` +
        `*Package:* ${encodeURIComponent(pkg)}%0A` +
        `*Special Req:* ${encodeURIComponent(specialReq)}`;

      const targetWhatsAppNumber = '918421430738';
      const waUrl = `https://wa.me/${targetWhatsAppNumber}?text=${waText}`;

      setTimeout(() => {
        window.open(waUrl, '_blank');
        submitBtn.disabled = false;
      }, 1200);
    }
  });
});