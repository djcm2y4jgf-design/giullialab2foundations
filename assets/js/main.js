const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#primary-nav');
const mobile = window.matchMedia('(max-width: 50rem)');

function setMenu(open) {
  menuButton.setAttribute('aria-expanded', String(open));
  navigation.hidden = mobile.matches && !open;
}

function resetMenu() {
  const focusIsInNav = navigation.contains(document.activeElement);
  const focusIsOnToggle = document.activeElement === menuButton;
  menuButton.hidden = !mobile.matches;
  setMenu(false);
  if (mobile.matches && focusIsInNav) menuButton.focus();
  if (!mobile.matches && focusIsOnToggle) navigation.querySelector('a').focus();
}

menuButton.addEventListener('click', () => {
  setMenu(menuButton.getAttribute('aria-expanded') === 'false');
});

document.querySelector('.site-header').addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menuButton.focus();
  }
});

mobile.addEventListener('change', resetMenu);
resetMenu();
