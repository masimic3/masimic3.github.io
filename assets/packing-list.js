'use strict';
const sample = document.querySelector('#sample');
const items = Array.from(sample.querySelectorAll('input[type="checkbox"]'));
const status = sample.querySelector('output');
function updateCount() {
  const packed = items.filter(item => item.checked).length;
  status.textContent = packed === items.length
    ? 'All packed for Tuesday!'
    : packed + ' of ' + items.length + ' packed';
  status.hidden = false;
}
sample.addEventListener('change', updateCount);
updateCount();
