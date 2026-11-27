(() => {
  const links = document.querySelectorAll('.menu_main .menu__link');

  for (const link of links) {
    const item = link.closest('.menu__item');
    const submenu = item.querySelector(':scope > .menu_sub');

    if (submenu) {
      link.setAttribute('aria-expanded', String(submenu.classList.contains('menu_active')));
    }

    link.addEventListener('click', (event) => {
      if (!submenu) {
        return;
      }

      event.preventDefault();
      const shouldOpen = !submenu.classList.contains('menu_active');
      const menu = item.closest('.menu_main');

      for (const openSubmenu of menu.querySelectorAll('.menu_sub.menu_active')) {
        openSubmenu.classList.remove('menu_active');
        openSubmenu.closest('.menu__item')
          .querySelector(':scope > .menu__link')
          .setAttribute('aria-expanded', 'false');
      }

      submenu.classList.toggle('menu_active', shouldOpen);
      link.setAttribute('aria-expanded', String(shouldOpen));
    });
  }
})();
