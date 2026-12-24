const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
toggle?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(isOpen));
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle?.setAttribute('aria-expanded', 'false');
}));
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

const form = document.getElementById('contactForm');
form?.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const subject = encodeURIComponent(`New project enquiry — ${data.get('service')}`);
  const body = encodeURIComponent(`Hello NextGen Systems,

My name: ${data.get('name')}
Business email: ${data.get('email')}
Company: ${data.get('company') || 'Not provided'}
Service required: ${data.get('service')}

Project details:
${data.get('message')}

I look forward to hearing from you.`);
  const companyEmail = 'Farahaldeinishag@gmail.com';
  window.location.href = `mailto:${companyEmail}?subject=${subject}&body=${body}`;
});