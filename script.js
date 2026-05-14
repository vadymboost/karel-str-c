/* ══════════════════════════════════════
   Karel Strýc – Montáže kuchyní
   script.js
══════════════════════════════════════ */

/* ── SCROLL REVEAL ── */
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('visible'), i * 80);
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
revealEls.forEach(el => io.observe(el));

/* ── NAVBAR SHRINK ON SCROLL ── */
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  nav.style.padding = window.scrollY > 60 ? '.7rem 3rem' : '1rem 3rem';
});

/* ── GALLERY TOGGLE ── */
function showGallery() {
  document.getElementById('main-site').style.display = 'none';
  document.getElementById('galerie-page').classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showMain() {
  document.getElementById('main-site').style.display = '';
  document.getElementById('galerie-page').classList.remove('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}