const themeToggle = document.querySelector('#theme-toggle');
const menuToggle = document.querySelector('.menu-toggle');
const primaryNavigation = document.querySelector('#primary-navigation');
const currentYear = document.querySelector('#current-year');

if (currentYear) currentYear.textContent = new Date().getFullYear();

const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)');

function updateThemeIcon() {
  const isDark = document.documentElement.dataset.theme
    ? document.documentElement.dataset.theme === 'dark'
    : systemPrefersDark.matches;

  themeToggle.setAttribute('aria-label', `Current theme: ${isDark ? 'dark' : 'light'}`);
  themeToggle.querySelector('span').textContent = isDark ? '☾' : '☀';
}

if (themeToggle) {
  updateThemeIcon();

  systemPrefersDark.addEventListener('change', () => {
    if (!document.documentElement.dataset.theme) updateThemeIcon();
  });

  themeToggle.addEventListener('click', (event) => {
    event.preventDefault();
    const currentTheme = document.documentElement.dataset.theme
      || (systemPrefersDark.matches ? 'dark' : 'light');
    document.documentElement.dataset.theme = currentTheme === 'dark' ? 'light' : 'dark';
    themeToggle.setAttribute('aria-pressed', 'true');
    updateThemeIcon();
  });
}

if (menuToggle && primaryNavigation) {
  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Menu openen' : 'Menu sluiten');
    primaryNavigation.classList.toggle('is-open', !isOpen);
  });

  primaryNavigation.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Menu openen');
      primaryNavigation.classList.remove('is-open');
    }
  });
}
