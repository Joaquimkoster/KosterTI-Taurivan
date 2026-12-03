const menuButton = document.querySelector('#hamb');
const navigation = document.querySelector('#mobile');
const backdrop = document.querySelector('#backdrop');
const header = document.querySelector('.topbar');

function closeMenu({ restoreFocus = false } = {}) {
  navigation.classList.remove('open');
  navigation.hidden = true;
  navigation.inert = true;
  backdrop.classList.remove('show');
  backdrop.hidden = true;
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Abrir menu');
  if (restoreFocus) menuButton.focus();
}

menuButton.addEventListener('click', () => {
  if (!navigation.hidden) {
    closeMenu();
    return;
  }
  navigation.hidden = false;
  navigation.inert = false;
  backdrop.hidden = false;
  navigation.classList.add('open');
  backdrop.classList.add('show');
  menuButton.setAttribute('aria-expanded', 'true');
  menuButton.setAttribute('aria-label', 'Fechar menu');
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => closeMenu()));
backdrop.addEventListener('click', () => closeMenu({ restoreFocus: true }));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !navigation.hidden) closeMenu({ restoreFocus: true });
});
window.matchMedia('(min-width: 768px)').addEventListener('change', event => {
  if (event.matches) closeMenu();
});

// Keep anchors and the mobile panel aligned with the real, 110px header.
function updateHeaderHeight() {
  document.documentElement.style.setProperty('--topbar-height', `${header.offsetHeight}px`);
}
new ResizeObserver(updateHeaderHeight).observe(header);
updateHeaderHeight();

const carousel = document.querySelector('#hero-carousel');
if (carousel) {
  const track = carousel.querySelector('.hero-slides');
  const slides = [...carousel.querySelectorAll('.hero-slide')];
  const dots = [...carousel.querySelectorAll('[data-slide]')];
  let currentSlide = 0;

  function showSlide(index) {
    currentSlide = (index + slides.length) % slides.length;
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
    slides.forEach((slide, i) => {
      const active = i === currentSlide;
      slide.inert = !active;
      slide.setAttribute('aria-hidden', String(!active));
    });
    dots.forEach((dot, i) => {
      const active = i === currentSlide;
      dot.classList.toggle('active', active);
      dot.setAttribute('aria-pressed', String(active));
    });
    document.querySelector('#carousel-status').textContent = `Slide ${currentSlide + 1} de ${slides.length}`;
  }

  dots.forEach((dot, index) => dot.addEventListener('click', () => showSlide(index)));
  carousel.querySelector('.carousel-prev').addEventListener('click', () => showSlide(currentSlide - 1));
  carousel.querySelector('.carousel-next').addEventListener('click', () => showSlide(currentSlide + 1));
  carousel.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    showSlide(currentSlide + (event.key === 'ArrowRight' ? 1 : -1));
  });
  let touchStart = null;
  carousel.addEventListener('touchstart', event => {
    const touch = event.changedTouches[0];
    touchStart = { x: touch.clientX, y: touch.clientY };
  }, { passive: true });
  carousel.addEventListener('touchend', event => {
    if (!touchStart) return;
    const touch = event.changedTouches[0];
    const deltaX = touchStart.x - touch.clientX;
    const deltaY = touchStart.y - touch.clientY;
    if (Math.abs(deltaX) > 50 && Math.abs(deltaX) > Math.abs(deltaY)) {
      showSlide(currentSlide + (deltaX > 0 ? 1 : -1));
    }
    touchStart = null;
  }, { passive: true });
  carousel.addEventListener('touchcancel', () => { touchStart = null; }, { passive: true });

}

const contactForm = document.querySelector('#contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', async event => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const draft = `Assunto: Interesse no Taurivan\n\n${String(data.get('message')).trim()}\n\nNome: ${String(data.get('name')).trim()}\nE-mail: ${String(data.get('email')).trim()}`;
    const status = document.querySelector('#form-status');
    const output = document.querySelector('#draft-output');
    output.textContent = draft;
    output.hidden = false;
    try {
      await navigator.clipboard.writeText(draft);
      status.textContent = 'Mensagem copiada!';
    } catch {
      status.textContent = 'Selecione e copie o texto abaixo.';
      output.focus();
      const range = document.createRange();
      range.selectNodeContents(output);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
    }
  });
}

document.querySelector('#year').textContent = new Date().getFullYear();
