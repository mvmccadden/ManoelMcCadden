const navBar = document.getElementById('navBar');
const menuButton = document.getElementById('menuButton');
const nav = document.querySelector('nav');
const navLinks = document.querySelectorAll('nav ul li a');

function setMenu(open) {
  if (!navBar || !menuButton) return;

  navBar.classList.toggle('menu-open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  document.body.classList.toggle('menu-open', open);

  if (open) {
    window.setTimeout(() => {
      if (menuButton.getAttribute('aria-expanded') === 'true') {
        nav?.querySelector('#primary-navigation a')?.focus();
      }
    }, 240);
  }
}

if (menuButton) {
  menuButton.addEventListener('click', () => {
    setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => setMenu(false));
  });

  document.addEventListener('click', (event) => {
    if (menuButton.getAttribute('aria-expanded') !== 'true') return;
    if (event.target instanceof Node && !nav?.contains(event.target)) {
      setMenu(false);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      menuButton.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 1300) setMenu(false);
  });
}

if (nav) {
  window.addEventListener(
    'scroll',
    () => {
      nav.classList.toggle('scroll', window.scrollY > 100);
    },
    { passive: true }
  );
}

const titleElement = document.querySelector('#changingTitle');
const textWrapper = document.querySelector('#changingText');
const textElement = textWrapper?.querySelector('span');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (titleElement && textWrapper && textElement && !reducedMotion) {
  const titles = JSON.parse(titleElement.dataset.titles || '[]');
  const descriptions = JSON.parse(textWrapper.dataset.descriptions || '[]');
  const count = Math.min(titles.length, descriptions.length);

  if (count > 0) {
    let index = 0;

    setInterval(() => {
      titleElement.style.transform = 'translateY(-10px)';
      titleElement.style.opacity = '0';

      textElement.style.transform = 'translateY(10px)';
      textElement.style.opacity = '0';

      setTimeout(() => {
        index = (index + 1) % count;
        titleElement.innerText = titles[index];
        textElement.innerText = descriptions[index];

        titleElement.style.transform = 'translateY(0)';
        titleElement.style.opacity = '1';

        textElement.style.transform = 'translateY(0)';
        textElement.style.opacity = '1';
      }, 500);
    }, 2000);
  }
}
