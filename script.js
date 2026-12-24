const menu = document.querySelector('.menu');
const nav = document.getElementById('nav');
menu?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(isOpen));
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && nav?.classList.contains('open')) {
    nav.classList.remove('open');
    menu?.setAttribute('aria-expanded', 'false');
    menu?.focus();
  }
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
  const subject = encodeURIComponent(`طلب عرض سعر مخصص — ${data.get('service')}`);
  const body = encodeURIComponent(`مرحباً KHM — خليك مبسوط للخدمات الرقمية،

الاسم: ${data.get('name')}
البريد الإلكتروني: ${data.get('email')}
الشركة: ${data.get('company') || 'غير محدد'}
الخدمة المطلوبة: ${data.get('service')}

تفاصيل المشروع:
${data.get('message')}

المتطلبات المهمة: ${data.get('requirements') || 'غير محدد'}
الإطار الزمني: ${data.get('timeline') || 'غير محدد'}

بانتظار مراجعتكم وارسال عرض السعر المناسب. شكراً لكم.`);
  const companyEmail = 'Farahaldeinishag@gmail.com';
  window.location.href = `mailto:${companyEmail}?subject=${subject}&body=${body}`;
});