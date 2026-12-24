const menu = document.querySelector('.menu');
const nav = document.getElementById('nav');
menu?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(isOpen));
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menu?.setAttribute('aria-expanded', 'false');
}));
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

const form = document.getElementById('contactForm');
form?.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const subject = encodeURIComponent(`طلب مشروع جديد — ${data.get('service')}`);
  const body = encodeURIComponent(`مرحباً KHM — خليك مبسوط للخدمات الرقمية،

الاسم: ${data.get('name')}
البريد الإلكتروني: ${data.get('email')}
الشركة: ${data.get('company') || 'غير محدد'}
الخدمة المطلوبة: ${data.get('service')}

تفاصيل المشروع:
${data.get('message')}

بانتظار تواصلكم، وشكراً لكم.`);
  const companyEmail = 'Farahaldeinishag@gmail.com';
  window.location.href = `mailto:${companyEmail}?subject=${subject}&body=${body}`;
});