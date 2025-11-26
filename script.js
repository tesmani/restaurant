// Vanilla JS: AOS init, flatpickr init, GSAP small animations, modal/form behavior, mobile nav, floating button
document.addEventListener('DOMContentLoaded', () => {
  // AOS
  if (window.AOS) AOS.init({duration:700, once:true, easing:'ease-out-cubic'});

  // GSAP micro animation for floating button entrance
  if (window.gsap) {
    gsap.from(".float-reserve", {y: 40, opacity:0, duration:0.8, ease:"power3.out", delay:0.6});
  }

  // DOM refs
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');
  const mobileReserve = document.getElementById('mobileReserve');
  const headerReserve = document.getElementById('reserveBtn');
  const heroReserve = document.getElementById('heroReserve');
  const ctaReserve = document.getElementById('ctaReserve');
  const floatReserve = document.getElementById('floatReserve');
  const reserveModal = document.getElementById('reserveModal');
  const modalClose = document.getElementById('modalClose');
  const modalCancel = document.getElementById('modalCancel');
  const reserveForm = document.getElementById('reserveForm');
  const reserveMsg = document.getElementById('reserveMsg');
  const yearSpan = document.getElementById('year');

  if (yearSpan) yearSpan.textContent = new Date().getFullYear();

  // mobile nav toggle
  hamburger?.addEventListener('click', () => {
    const open = mobileNav.classList.toggle('open');
    hamburger.classList.toggle('active', open);
    hamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
    mobileNav.setAttribute('aria-hidden', open ? 'false' : 'true');
    document.documentElement.style.overflow = open ? 'hidden' : '';
  });

  // open modal helper
  const openModal = () => {
    reserveModal.classList.add('open');
    reserveModal.setAttribute('aria-hidden','false');
    document.documentElement.style.overflow = 'hidden';
    // animate modal
    if (window.gsap) gsap.from(".modal-inner", {y: 20, opacity:0, duration:0.45, ease:"power3.out"});
  };
  const closeModal = () => {
    reserveModal.classList.remove('open');
    reserveModal.setAttribute('aria-hidden','true');
    document.documentElement.style.overflow = '';
    reserveMsg.textContent = '';
    reserveForm.reset();
  };

  [mobileReserve, headerReserve, heroReserve, ctaReserve, floatReserve].forEach(btn=>{
    btn?.addEventListener('click', (e)=>{
      e.preventDefault();
      openModal();
    });
  });

  modalClose?.addEventListener('click', closeModal);
  modalCancel?.addEventListener('click', closeModal);
  // close modal on overlay click
  reserveModal?.addEventListener('click', (ev)=> { if (ev.target === reserveModal) closeModal(); });
  // close on ESC
  document.addEventListener('keydown', (ev)=> { if (ev.key === 'Escape') { closeModal(); mobileNav.classList.remove('open'); hamburger?.classList.remove('active'); } });

  // flatpickr init: date + time
  if (window.flatpickr) {
    flatpickr("#datePicker", {
      minDate: "today",
      dateFormat: "Y-m-d",
      altInput: true,
      altFormat: "F j, Y",
      allowInput: false,
    });
    flatpickr("#timePicker", {
      enableTime: true,
      noCalendar: true,
      dateFormat: "H:i",
      time_24hr: false,
      altInput: true,
      altFormat: "h:i K",
      allowInput: false,
    });
  }

  // reservation form validation + UX
  reserveForm?.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    reserveMsg.textContent = '';

    const form = new FormData(reserveForm);
    const name = form.get('name')?.toString().trim();
    const email = form.get('email')?.toString().trim();
    const date = form.get('date')?.toString().trim();
    const time = form.get('time')?.toString().trim();
    const party = form.get('party')?.toString().trim();

    if (!name || !email || !date || !time || !party) {
      reserveMsg.textContent = 'Please fill all required fields.';
      return;
    }
    // simple email check
    const emailOK = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailOK) { reserveMsg.textContent = 'Please provide a valid email.'; return; }

    // date/time validity: ensure chosen datetime is in future
    const dt = new Date(date + ' ' + time);
    if (isNaN(dt.getTime()) || dt <= new Date()) {
      reserveMsg.textContent = 'Please choose a future date and time.';
      return;
    }

    // fake submit (replace with real POST)
    reserveMsg.textContent = 'Booking...';
    await new Promise(r => setTimeout(r, 900));
    reserveMsg.textContent = 'Reservation confirmed — we look forward to seeing you!';
    // micro animation for success
    if (window.gsap) gsap.fromTo(reserveMsg, {scale:0.96, opacity:0}, {scale:1, opacity:1, duration:0.35});
    reserveForm.reset();
    setTimeout(closeModal, 2200);
  });

  // contact form simple UX
  const contactForm = document.getElementById('contactForm');
  const contactMsg = document.getElementById('formMsg');
  contactForm?.addEventListener('submit', (ev) => {
    ev.preventDefault();
    contactMsg.textContent = 'Thanks — we received your message.';
    contactForm.reset();
    setTimeout(()=> contactMsg.textContent = '', 4000);
  });

  // small GSAP menu hover micro-interactions (desktop)
  if (window.gsap) {
    document.querySelectorAll('.nav-list a').forEach(link=>{
      link.addEventListener('mouseenter', ()=> gsap.to(link, {y:-3, duration:0.18}));
      link.addEventListener('mouseleave', ()=> gsap.to(link, {y:0, duration:0.18}));
    });
  }
});
