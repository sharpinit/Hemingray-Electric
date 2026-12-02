/* ─── Mobile Menu ─────────────────────────────────────────── */
const btn    = document.getElementById('hamburgerBtn');
const drawer = document.getElementById('mobileDrawer');

function openDrawer() {
  drawer.classList.add('open');
  drawer.setAttribute('aria-hidden', 'false');
  btn.setAttribute('aria-expanded', 'true');
  btn.setAttribute('aria-label', 'Close navigation menu');
  document.body.style.overflow = 'hidden';
  const firstLink = drawer.querySelector('a');
  if (firstLink) firstLink.focus();
}

function closeDrawer(returnFocus = true) {
  drawer.classList.remove('open');
  drawer.setAttribute('aria-hidden', 'true');
  btn.setAttribute('aria-expanded', 'false');
  btn.setAttribute('aria-label', 'Open navigation menu');
  document.body.style.overflow = '';
  if (returnFocus) btn.focus();
}

if (btn && drawer) {
  btn.addEventListener('click', () => {
    drawer.classList.contains('open') ? closeDrawer() : openDrawer();
  });

  drawer.querySelectorAll('a').forEach(link => {
    /* Following a link: let the browser move focus to the target section */
    link.addEventListener('click', () => closeDrawer(false));
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && drawer.classList.contains('open')) closeDrawer();
  });

  drawer.addEventListener('keydown', e => {
    if (e.key !== 'Tab') return;
    const focusable = [...drawer.querySelectorAll('a, button, [tabindex]:not([tabindex="-1"])')];
    const first = focusable[0];
    const last  = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault(); last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault(); first.focus();
    }
  });
}
