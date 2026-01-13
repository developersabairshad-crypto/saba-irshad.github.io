// Basic UI interactions: menu toggle, smooth scroll, modal, contact form
document.addEventListener('DOMContentLoaded', ()=> {
  // Year in footer
  document.getElementById('year').textContent = new Date().getFullYear();

  // Mobile menu
  const menuBtn = document.getElementById('menuBtn');
  const nav = document.getElementById('nav');
  menuBtn.addEventListener('click', ()=> {
    nav.classList.toggle('open');
  });

  // Smooth scroll for nav links
  document.querySelectorAll('.nav-link').forEach(link=>{
    link.addEventListener('click', (e)=>{
      e.preventDefault();
      const target = document.querySelector(link.getAttribute('href'));
      if(target) target.scrollIntoView({behavior:'smooth', block:'start'});
      // close menu on mobile
      nav.classList.remove('open');
    });
  });

  // Projects modal
  const modal = document.getElementById('projModal');
  const modalImg = document.getElementById('modalImg');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalClose = document.getElementById('modalClose');

  document.querySelectorAll('.project .view-btn').forEach((btn, idx)=>{
    btn.addEventListener('click', (e)=>{
      const card = btn.closest('.project');
      modalImg.src = card.dataset.img || 'https://via.placeholder.com/900x550';
      modalTitle.textContent = card.dataset.title || 'Project';
      modalDesc.textContent = card.dataset.desc || '';
      modal.classList.add('show');
      modal.setAttribute('aria-hidden','false');
    });
  });

  modalClose.addEventListener('click', ()=> {
    modal.classList.remove('show');
    modal.setAttribute('aria-hidden','true');
  });
  modal.addEventListener('click', (ev) => {
    if(ev.target === modal) {
      modal.classList.remove('show');
      modal.setAttribute('aria-hidden','true');
    }
  });

  // Contact form (dummy)
  const contactForm = document.getElementById('contactForm');
  const formMsg = document.getElementById('formMsg');
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    formMsg.textContent = 'Thanks — your message is ready to be sent (demo).';
    contactForm.reset();
    setTimeout(()=> formMsg.textContent = '', 5000);
  });

});
