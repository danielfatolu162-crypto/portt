// Premium effects: loader, theme toggle, typing text, mobile menu, scroll reveal.
// Your app.js (EmailJS contact form) keeps working as before.

// Loader
window.addEventListener('load', () => {
  setTimeout(() => document.getElementById('loader').classList.add('done'), 600);
});

// Dark / light theme (remembered between visits)
const root = document.documentElement;
const themeBtn = document.getElementById('themeToggle');
function setTheme(t) {
  root.dataset.theme = t;
  themeBtn.innerHTML = t === 'dark' ? '<i class="fa-solid fa-moon"></i>' : '<i class="fa-solid fa-sun"></i>';
  try { localStorage.setItem('theme', t); } catch (e) {}
}
let saved = 'dark';
try { saved = localStorage.getItem('theme') || 'dark'; } catch (e) {}
setTheme(saved);
themeBtn.addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));

// Typing text: edit the words here
const words = ['AI-powered apps.', 'modern websites.', 'real solutions.'];
const el = document.getElementById('typing');
let w = 0, c = 0, deleting = false;
function type() {
  const word = words[w];
  el.textContent = word.slice(0, c);
  if (!deleting && c === word.length) { deleting = true; return setTimeout(type, 1400); }
  if (deleting && c === 0) { deleting = false; w = (w + 1) % words.length; }
  c += deleting ? -1 : 1;
  setTimeout(type, deleting ? 40 : 80);
}
type();

// Mobile menu
const menu = document.getElementById('navLinks');
document.getElementById('menuToggle').addEventListener('click', () => menu.classList.toggle('open'));
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menu.classList.remove('open')));

// Reveal sections as you scroll
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.section').forEach(s => { s.classList.add('reveal'); io.observe(s); });

// VeriSight progress gallery: edit this list with your own images and captions
const shots = [
  { src: 'verisight image view 2.png', caption: 'verisight landing page dark view' },
  { src: 'verisight image view.png', caption: 'verisight landing page light view' },
  { src: 'signin.png', caption: 'verisight sign in page' }
];
const gallery = document.getElementById('gallery');
const galleryImg = document.getElementById('galleryImg');
let current = 0;
function showShot(i) {
  current = (i + shots.length) % shots.length;
  galleryImg.src = shots[current].src;
  galleryImg.alt = shots[current].caption;
  document.getElementById('galleryCaption').textContent = shots[current].caption;
  document.getElementById('galleryCount').textContent = (current + 1) + ' / ' + shots.length;
}
function openGallery() { showShot(0); gallery.classList.add('open'); gallery.setAttribute('aria-hidden', 'false'); }
function closeGallery() { gallery.classList.remove('open'); gallery.setAttribute('aria-hidden', 'true'); }
const vCard = document.getElementById('verisight-card');
vCard.addEventListener('click', openGallery);
vCard.addEventListener('keydown', e => { if (e.key === 'Enter') openGallery(); });
document.getElementById('galleryClose').addEventListener('click', closeGallery);
document.getElementById('galleryPrev').addEventListener('click', () => showShot(current - 1));
document.getElementById('galleryNext').addEventListener('click', () => showShot(current + 1));
gallery.addEventListener('click', e => { if (e.target === gallery) closeGallery(); });
document.addEventListener('keydown', e => {
  if (!gallery.classList.contains('open')) return;
  if (e.key === 'Escape') closeGallery();
  if (e.key === 'ArrowLeft') showShot(current - 1);
  if (e.key === 'ArrowRight') showShot(current + 1);
});
/* ==========================================
   EMAILJS CONTACT FORM
========================================== */

// Initialize EmailJS
emailjs.init({
    publicKey: "McSCZPxdjgM0ztV7M"
});

const contactForm = document.getElementById("contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const btn = this.querySelector("button[type='submit']");

        const originalText = btn.innerHTML;

        btn.innerHTML = "Sending...";
        btn.disabled = true;

        emailjs.sendForm(
            "service_oo5yoid",
            "template_vciom2o",
            this
        )

        .then(() => {

            btn.innerHTML = "Message Sent ✅";

            this.reset();

            setTimeout(() => {

                btn.innerHTML = originalText;
                btn.disabled = false;

            }, 2500);

        })

        .catch((error) => {

            console.error("EmailJS Error:", error);

            alert("Failed to send message.\n\nCheck the browser console (F12) for the exact error.");

            btn.innerHTML = originalText;
            btn.disabled = false;

        });

    });

}