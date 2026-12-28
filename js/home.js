/* Home page lookup and rep forms. */
(function () {
  'use strict';

  // Series code at the start of a catalog number, and its page.
  // TODO: replace with the full product search.
  const PAGES = {
    OBL: 'products/opti-bay.html',
    RHB: 'products/round-high-bay-hazardous-location.html',
    VTH: 'products/hazardous-location.html',
    VTE: 'products/hazardous-location.html',
    VNFL: 'products/hazardous-location.html',
    VNFS: 'products/hazardous-location.html'
  };

  document.getElementById('lookup-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const series = document.getElementById('lookup').value.trim().toUpperCase().split(/[^A-Z]/)[0];
    if (Object.hasOwn(PAGES, series)) {
      window.location.href = PAGES[series];
    } else {
      document.getElementById('lookup-result').textContent = 'No match. Try a series code such as OBL or RHB.';
    }
  });

  // TODO: connect to the rep locator.
  document.getElementById('rep-form').addEventListener('submit', (event) => {
    event.preventDefault();
    document.getElementById('rep-result').textContent = 'The rep finder is not connected yet. Call 713-943-9927.';
  });
})();
