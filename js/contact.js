/* Request form: shows the fields each request needs and fills in the saved project schedule. */
(function () {
  'use strict';

  const form = document.getElementById('request-form');
  const status = document.getElementById('request-status');
  const params = new URLSearchParams(window.location.search);

  function showFields() {
    const type = form.elements.type.value;
    for (const part of form.querySelectorAll('[data-for]')) {
      part.hidden = part.dataset.for !== type;
      // Hidden fields are left out of the request.
      for (const input of part.querySelectorAll('input, textarea')) input.disabled = part.hidden;
    }
  }

  // Product pages save the project schedule in this browser. See product.js.
  function savedSchedule() {
    try {
      const saved = JSON.parse(localStorage.getItem('xtralight-schedule'));
      return Array.isArray(saved) ? saved.filter((item) => typeof item === 'string') : [];
    } catch (error) {
      return [];
    }
  }

  const asked = [...form.elements.type].find((input) => input.value === params.get('type'));
  if (asked) asked.checked = true;
  if (!form.elements.catalog.value) form.elements.catalog.value = savedSchedule().join('\n');

  form.addEventListener('change', showFields);
  form.addEventListener('submit', (event) => {
    // TODO: vendor to send the form, then replace this message with a confirmation.
    event.preventDefault();
    status.hidden = false;
    status.textContent = 'This form is not connected yet, so nothing was sent. Email engineering@xlm.com or call 713-943-9927.';
  });
  showFields();
})();
