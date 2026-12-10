(() => {
if (window.TaurivanViewport?.isShell) return;

const menuButton = document.querySelector('#hamb');
const navigation = document.querySelector('#mobile');
const backdrop = document.querySelector('#backdrop');
const header = document.querySelector('.topbar');
const { translate, message: localizedMessage } = window.TaurivanI18n;

function closeMenu({ restoreFocus = false } = {}) {
  navigation.classList.remove('open');
  navigation.hidden = true;
  navigation.inert = true;
  backdrop.classList.remove('show');
  backdrop.hidden = true;
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', translate('Open menu'));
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
  menuButton.setAttribute('aria-label', translate('Close menu'));
});
document.addEventListener('taurivan:languagechange', () => {
  menuButton.setAttribute('aria-label', translate(navigation.hidden ? 'Open menu' : 'Close menu'));
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => closeMenu()));
backdrop.addEventListener('click', () => closeMenu({ restoreFocus: true }));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !navigation.hidden) closeMenu({ restoreFocus: true });
});
window.matchMedia('(min-width: 1280px)').addEventListener('change', event => {
  if (event.matches) closeMenu();
});

// Keep anchors and the mobile panel aligned with the real, 110px header.
function updateHeaderHeight() {
  document.documentElement.style.setProperty('--topbar-height', `${header.offsetHeight}px`);
}
new ResizeObserver(updateHeaderHeight).observe(header);
updateHeaderHeight();

const presentationVideo = document.querySelector('#presentation-video');
if (presentationVideo) {
  const placeholder = document.querySelector('#video-placeholder');
  const status = document.querySelector('#video-status');

  function showPresentationVideo() {
    placeholder.hidden = true;
    presentationVideo.hidden = false;
  }

  presentationVideo.addEventListener('loadedmetadata', showPresentationVideo);
  presentationVideo.addEventListener('error', () => {
    presentationVideo.hidden = true;
    placeholder.hidden = false;
    localizedMessage(status, 'The video is temporarily unavailable. Please try again later.');
  });

  if (presentationVideo.getAttribute('src')) showPresentationVideo();
}

const contactForm = document.querySelector('#contact-form');
if (contactForm) {
  const submitButton = contactForm.querySelector('button[type="submit"]');
  const formStatus = document.querySelector('#form-status');
  let submitting = false;

  contactForm.addEventListener('submit', async event => {
    event.preventDefault();
    if (submitting || !contactForm.reportValidity()) return;
    if (contactForm.elements.botcheck.checked) return;

    const formData = new FormData(contactForm);
    // Keep the visitor on this page when JavaScript handles the submission.
    formData.delete('redirect');
    submitting = true;
    submitButton.disabled = true;
    contactForm.setAttribute('aria-busy', 'true');
    localizedMessage(formStatus, 'Submitting your inquiry…');

    try {
      const response = await fetch(contactForm.action, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: formData
      });
      const result = await response.json();
      if (!response.ok || result.success !== true) throw new Error('Submission failed');

      contactForm.reset();
      localizedMessage(formStatus, 'Thank you. Your inquiry has been submitted successfully.');
    } catch {
      localizedMessage(formStatus, 'Your inquiry could not be submitted. Please try again or contact contact@kosterti.com.');
    } finally {
      submitting = false;
      submitButton.disabled = false;
      contactForm.removeAttribute('aria-busy');
    }
  });
}

document.querySelector('#year').textContent = new Date().getFullYear();

})();
