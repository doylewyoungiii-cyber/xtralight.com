/* Home page: hangar opening, photo reveals and catalog search. */
(function () {
  'use strict';
  const film = document.querySelector('.film');
  const stage = film.querySelector('.stage');
  const opening = film.querySelector('.opening');
  const reveals = [...document.querySelectorAll('.reveal')];
  const still = window.matchMedia('(prefers-reduced-motion: reduce)');
  const stacked = window.matchMedia('(max-width: 820px)');
  const clamp = (value) => Math.max(0, Math.min(1, value));
  const ease = (value) => value * value * (3 - 2 * value);

  function draw() {
    const height = stage.offsetHeight;
    const box = film.getBoundingClientRect();
    // The header sits above the film at the top of the page, so the first view is shorter.
    const start = box.top + window.scrollY;
    stage.style.setProperty('--view', height - (still.matches ? start : Math.max(0, box.top)) + 'px');
    stage.style.setProperty('--copy', opening.offsetHeight + 'px');
    if (still.matches) {
      ['--grow', '--lit'].forEach((name) => stage.style.removeProperty(name));
      reveals.forEach((reveal) => reveal.firstElementChild.style.removeProperty('--p'));
      opening.inert = false;
      return;
    }
    const done = clamp(-box.top / (box.height - height));
    const grow = ease(clamp((done - 0.08) / 0.55));
    stage.style.setProperty('--grow', grow.toFixed(4));
    stage.style.setProperty('--lit', (48 + clamp((window.scrollY / (start + box.height - height)) / 0.65) * 130).toFixed(1));
    opening.inert = grow > 0.9;
    reveals.forEach((reveal) => {
      const place = reveal.getBoundingClientRect();
      const open = stacked.matches ? 0 : ease(clamp((-place.top - height * 0.15) / (place.height - height * 1.35)));
      reveal.firstElementChild.style.setProperty('--p', open.toFixed(4));
    });
  }

  let waiting = false;
  function queue() {
    if (waiting) return;
    waiting = true;
    requestAnimationFrame(() => { waiting = false; draw(); });
  }
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);
  still.addEventListener('change', queue);
  // Tabbing to a link behind a photo opens that photo.
  reveals.forEach((reveal) => reveal.querySelector('.reveal-panel').addEventListener('focusin', () => {
    const open = reveal.firstElementChild.style.getPropertyValue('--p');
    if (open !== '' && Number(open) < 0.9 && !stacked.matches) {
      window.scrollTo(0, reveal.offsetTop + reveal.offsetHeight - stage.offsetHeight);
    }
  }));
  if (document.fonts) document.fonts.ready.then(queue);
  draw();

  // Series code at the start of a catalog number, and its page. Anything else goes to the product list.
  const PAGES = {
    OBL: 'products/opti-bay.html',
    VNFL: 'products/viento-flood-large.html',
    VVRT: 'products/vigor-vandal-resistant-troffer.html'
  };
  document.getElementById('lookup-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const query = document.getElementById('lookup').value.trim();
    const series = query.toUpperCase().split(/[^A-Z]/)[0];
    const isCode = /^[A-Z]+(-|$)/.test(query.toUpperCase());
    window.location.href = isCode && Object.hasOwn(PAGES, series)
      ? PAGES[series]
      : 'products/index.html?q=' + encodeURIComponent(query);
  });
})();

/* Plant video: load the Vimeo player only when someone chooses to watch. Without scripts, the link opens Vimeo. */
(function () {
  'use strict';
  const link = document.querySelector('.video-link');
  if (!link) return;
  link.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    const player = document.createElement('iframe');
    player.src = 'https://player.vimeo.com/video/' + link.dataset.video + '?badge=0&autoplay=1&autopause=0&player_id=0&app_id=58479';
    player.title = 'Video: inside the XtraLight plant in Houston';
    player.allow = 'autoplay; fullscreen; picture-in-picture';
    player.allowFullscreen = true;
    link.replaceWith(player);
    player.focus();
  });
})();
