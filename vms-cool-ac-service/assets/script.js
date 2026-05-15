// Mobile nav + footer year + WhatsApp message generator

(function(){
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = String(new Date().getFullYear());

  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.getElementById('navMenu');
  if(navToggle && navMenu){
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    document.addEventListener('click', (e) => {
      if(!navMenu.classList.contains('open')) return;
      if(navMenu.contains(e.target) || navToggle.contains(e.target)) return;
      navMenu.classList.remove('open');
      navToggle.setAttribute('aria-expanded','false');
    });
  }

  const WA_PHONE = '9940934790';

  function buildWhatsAppMessage(data){
    const lines = [];
    lines.push(`Hi VMS Cool, I would like to get help with: ${data.appliance}`);
    lines.push(`Name: ${data.name}`);
    lines.push(`Phone: ${data.phone}`);
    if(data.model) lines.push(`Brand/Model: ${data.model}`);
    lines.push(`Issue/Requirement: ${data.issue}`);
    lines.push(`Area: ${data.area}`);
    if(data.time) lines.push(`Preferred time: ${data.time}`);
    lines.push(`\nSent from your website`);
    return lines.join('\n');
  }

  const form = document.getElementById('contactForm');
  const whatsAppLink = document.getElementById('whatsAppLink');

  if(whatsAppLink){
    const msg = encodeURIComponent('Hi VMS Cool, I want to book a service/enquire.');
    whatsAppLink.href = `https://wa.me/${WA_PHONE}?text=${msg}`;
  }

  if(form){
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const data = {
        name: form.name.value.trim(),
        phone: form.phone.value.trim(),
        appliance: form.appliance.value,
        model: (form.model.value || '').trim(),
        issue: form.issue.value.trim(),
        area: form.area.value.trim(),
        time: (form.time.value || '').trim()
      };

      const message = buildWhatsAppMessage(data);
      const url = `https://wa.me/${WA_PHONE}?text=${encodeURIComponent(message)}`;

      if(whatsAppLink){
        whatsAppLink.href = url;
        whatsAppLink.textContent = 'Open WhatsApp (Message Ready)';
      }

      window.open(url, '_blank', 'noopener');
    });
  }
})();

