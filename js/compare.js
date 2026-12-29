/* Custom retrofits page: turns the before and after photos into one picture with a slider.
   Without this script the two photos show side by side. */
(function () {
  'use strict';
  const box = document.getElementById('compare');
  if (!box) return;
  const slider = box.querySelector('input');
  const show = () => box.style.setProperty('--split', slider.value + '%');
  box.classList.add('compare-on');
  slider.hidden = false;
  slider.addEventListener('input', show);
  show();
})();
