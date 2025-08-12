// Reveal on scroll
const io = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      const delay = e.target.dataset.delay || 0;
      setTimeout(()=> e.target.classList.add('show'), +delay);
      io.unobserve(e.target);
    }
  });
}, {threshold: 0.15});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

// Navbar progress bar
const progress = document.getElementById('progress');
function setProgress() {
  const doc = document.documentElement;
  const scrolled = doc.scrollTop / (doc.scrollHeight - doc.clientHeight);
  progress.style.width = (scrolled * 100) + '%';
}
document.addEventListener('scroll', setProgress, { passive: true });
window.addEventListener('load', setProgress);
window.addEventListener('resize', setProgress);

// Smooth anchor scrolling with offset
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', e=>{
    const href = a.getAttribute('href');
    const target = document.querySelector(href);
    if(target){
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 70;
      window.scrollTo({ top, behavior:'smooth' });
      // Close mobile menu after navigating
      headerEl.classList.remove('open');
      menuBtn.setAttribute('aria-expanded','false');
    }
  });
});

// Year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Lightweight tilt effect (disable on touch/no-hover devices)
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const noHover = window.matchMedia('(hover: none)').matches;
if(!prefersReducedMotion && !noHover){
  const maxTilt = 8;
  document.querySelectorAll('.tilt').forEach(el=>{
    el.addEventListener('pointermove', (e)=>{
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left)/r.width;
      const y = (e.clientY - r.top)/r.height;
      const rx = (0.5 - y) * maxTilt;
      const ry = (x - 0.5) * maxTilt;
      el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(0)`;
    });
    el.addEventListener('pointerleave', ()=>{ el.style.transform = ''; });
  });
}

/* --------- Photo Zoom (tap-to-zoom lightbox) --------- */
const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lightbox-img');
const lbClose = document.getElementById('lightbox-close');

document.querySelectorAll('img[data-zoom]').forEach(img=>{
  img.style.cursor = 'zoom-in';
  img.addEventListener('click', ()=>{
    lbImg.src = img.currentSrc || img.src;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden','false');
  });
});

function closeLB(){
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden','true');
  setTimeout(()=>{ lbImg.src = ''; }, 200);
}
lbClose.addEventListener('click', closeLB);
lightbox.addEventListener('click', (e)=>{ if(e.target === lightbox) closeLB(); });
window.addEventListener('keydown', (e)=>{ if(e.key === 'Escape') closeLB(); });

/* --------- Mobile menu toggle --------- */
const menuBtn = document.querySelector('.menu-btn');
const headerEl = document.querySelector('header');
menuBtn.addEventListener('click', ()=>{
  const open = !headerEl.classList.contains('open');
  headerEl.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
});
