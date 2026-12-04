// Progressive enhancement: the navigation works without JS. This script turns the
// mobile menu into a modal dialog, following the WAI-ARIA APG modal dialog pattern:
// focus stays inside, Escape closes, and focus returns to the trigger.
(() => {
  const desktop = window.matchMedia('(min-width: 40em)');

  document.querySelectorAll('.site-header').forEach((header) => {
    const logo = header.querySelector('.site-header-logo');
    const toggle = header.querySelector('.site-header-toggle');
    const menu = header.querySelector('.site-header-menu');
    const closeButton = header.querySelector('.site-header-close');

    if (!logo || !toggle || !menu || !closeButton || typeof menu.showModal !== 'function') {
      return;
    }

    header.classList.add('is-enhanced');

    // Start closed on mobile. Do this before listening to close, so no focus moves at load.
    if (!desktop.matches) {
      menu.close();
    }

    toggle.addEventListener('click', () => menu.showModal());
    closeButton.addEventListener('click', () => menu.close());

    // Focus is restored natively in most browsers. This keeps it on screen when the
    // trigger is hidden (desktop) and covers any browser that does not restore it.
    menu.addEventListener('close', () => {
      if (!menu.contains(document.activeElement)) {
        return;
      }
      (desktop.matches ? logo : toggle).focus();
    });

    // Close on any breakpoint change. Mobile starts closed, and the desktop
    // layout never keeps an open modal.
    desktop.addEventListener('change', () => {
      if (menu.open) {
        menu.close();
      }
    });
  });
})();
