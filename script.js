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

// KHM public website: publishable key only. Row Level Security protects lead records.
const SUPABASE_URL = 'https://tzxsjkcdyiknwdijaiqr.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_QtFdFgAZcnzXzC5vk0lVSg_ED32chcf';
const supabaseClient = window.supabase?.createClient
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY)
  : null;

const form = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
form?.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (!supabaseClient) {
    if (formStatus) formStatus.textContent = 'تعذر الاتصال بخدمة الطلبات حالياً. يرجى المحاولة لاحقاً أو التواصل عبر البريد الإلكتروني.';
    return;
  }

  const data = new FormData(form);
  const submitButton = form.querySelector('button[type="submit"]');
  const originalButtonText = submitButton?.textContent;
  if (submitButton) {
    submitButton.disabled = true;
    submitButton.textContent = 'جارٍ إرسال طلبك...';
  }
  if (formStatus) formStatus.textContent = 'جارٍ إرسال طلبك بشكل آمن...';

  const lead = {
    name: String(data.get('name') || '').trim(),
    email: String(data.get('email') || '').trim(),
    company: String(data.get('company') || '').trim() || null,
    service: String(data.get('service') || ''),
    message: String(data.get('message') || '').trim(),
    requirements: String(data.get('requirements') || '').trim() || null,
    timeline: String(data.get('timeline') || '').trim() || null
  };

  try {
    const { error } = await supabaseClient.from('leads').insert([lead]);
    if (error) throw error;
    form.reset();
    if (formStatus) {
      formStatus.textContent = 'تم استلام طلبك وحفظه بنجاح. لإرسال نسخة من التفاصيل إلى فريق KHM عبر واتساب، اضغط الزر أدناه.';
      const whatsappMessage = [
        'طلب خدمة جديد من موقع KHM',
        '',
        'الاسم: ' + lead.name,
        'البريد الإلكتروني: ' + lead.email,
        'الشركة: ' + (lead.company || 'غير محدد'),
        'الخدمة: ' + lead.service,
        'تفاصيل المشروع: ' + lead.message,
        'المتطلبات: ' + (lead.requirements || 'غير محددة'),
        'الإطار الزمني: ' + (lead.timeline || 'غير محدد')
      ].join('\n');
      const whatsappLink = document.createElement('a');
      whatsappLink.className = 'btn';
      whatsappLink.href = 'https://wa.me/256758698544?text=' + encodeURIComponent(whatsappMessage);
      whatsappLink.target = '_blank';
      whatsappLink.rel = 'noopener noreferrer';
      whatsappLink.textContent = 'فتح واتساب لإرسال التفاصيل ↗';
      whatsappLink.style.marginTop = '12px';
      formStatus.appendChild(document.createElement('br'));
      formStatus.appendChild(whatsappLink);
    }
  } catch (error) {
    console.error('KHM lead submission failed:', error);
    if (formStatus) formStatus.textContent = 'لم نتمكن من حفظ الطلب الآن. لم يتم تسجيله؛ يرجى المحاولة مرة أخرى أو التواصل معنا عبر البريد الإلكتروني.';
  } finally {
    if (submitButton) {
      submitButton.disabled = false;
      submitButton.textContent = originalButtonText || 'إرسال طلب الخدمة ↗';
    }
  }
});
