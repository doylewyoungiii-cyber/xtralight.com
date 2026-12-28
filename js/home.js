/* Home page lookup and rep forms. */
(function () {
  'use strict';

  // Series code at the start of a catalog number, and its page.
  // Anything else goes to the product list.
  const PAGES = {
    OBL: 'products/opti-bay.html',
    VNFL: 'products/viento-flood-large.html',
    VVRT: 'products/vigor-vandal-resistant-troffer.html'
  };

  document.getElementById('lookup-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const query = document.getElementById('lookup').value.trim();
    const series = query.toUpperCase().split(/[^A-Z]/)[0];
    // A full catalog number or a bare series code opens its page. Words search the list.
    const isCode = /^[A-Z]+(-|$)/.test(query.toUpperCase());
    window.location.href = isCode && Object.hasOwn(PAGES, series)
      ? PAGES[series]
      : 'products/index.html?q=' + encodeURIComponent(query);
  });

  // TODO: connect to the rep locator.
  document.getElementById('rep-form').addEventListener('submit', (event) => {
    event.preventDefault();
    document.getElementById('rep-result').textContent = 'The rep finder is not connected yet. Call 713-943-9927.';
  });
})();
