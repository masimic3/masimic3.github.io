'use strict';
const button = document.querySelector('#open');
const menu = document.querySelector('#primary');
function expand(open) {
  button.setAttribute('aria-expanded', String(open));
  button.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  menu.classList.toggle('expanded', open);
}
button.addEventListener('click', () => expand(!menu.classList.contains('expanded')));
document.addEventListener('click', event => { if (!button.contains(event.target)) expand(false); });
document.addEventListener('focusin', event => { if (!event.target.closest('header')) expand(false); });
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('expanded')) {
    expand(false);
    button.focus();
  }
});
function highlight() {
  const school = location.hash === '#school';
  menu.querySelectorAll('a').forEach(a => {
    if (a.hash === (school ? '#school' : '#home')) a.setAttribute('aria-current', school ? 'location' : 'page');
    else a.removeAttribute('aria-current');
  });
}
window.addEventListener('hashchange', highlight);
highlight();
// Keep previous bookmarks to sections of the original Hop Lagoon home page.
if (['#skins','#island','#gameplay'].includes(location.hash)) {
  location.replace('hop-lagoon/index.html' + location.hash);
}
