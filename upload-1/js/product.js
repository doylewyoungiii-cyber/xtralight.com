/* Shared by the product pages: number format, polar candela plot and project schedule. */
window.XtraLight = (function () {
  'use strict';

  const STORAGE_KEY = 'xtralight-schedule';
  const MAX_TYPES = 26; // types run A to Z

  const format = (value) => value.toLocaleString('en-US');

  // Mirrors one plane of candela values, given every 5 degrees from 0 to 90,
  // into a closed polar curve. axis is the value of the plot's outer ring.
  function polarPath(candela, axis) {
    const point = (index, side) => {
      const angle = index * 5 * Math.PI / 180;
      const radius = candela[index] / axis * 210;
      return (280 + side * radius * Math.sin(angle)).toFixed(1) + ' ' + (24 + radius * Math.cos(angle)).toFixed(1);
    };
    const right = candela.map((_, i) => point(i, 1)).reverse();
    const left = candela.map((_, i) => point(i, -1)).slice(1);
    return 'M' + right.concat(left).join('L') + 'Z';
  }

  // Draws a full curve from -90 to 90 degrees, for beams that are not the same
  // on both sides. values are evenly spaced.
  function polarCurve(values, axis) {
    const step = 180 / (values.length - 1);
    return 'M' + values.map((value, index) => {
      const angle = (index * step - 90) * Math.PI / 180;
      const radius = value / axis * 210;
      return (280 + radius * Math.sin(angle)).toFixed(1) + ' ' + (24 + radius * Math.cos(angle)).toFixed(1);
    }).join('L') + 'Z';
  }

  // Disables the choices that do not apply, and moves the selection if needed.
  function limitChoices(form, name, allowed) {
    const inputs = [...form.querySelectorAll('input[name="' + name + '"]')];
    for (const input of inputs) {
      input.disabled = !allowed.includes(input.value);
      if (input.disabled && input.type === 'checkbox') input.checked = false;
    }
    if (inputs[0].type === 'radio' && !inputs.some((input) => input.checked && !input.disabled)) {
      inputs.find((input) => !input.disabled).checked = true;
    }
  }

  // Clears the other choices in a set when one is picked. Each set lists option codes that
  // cannot be combined, such as two emergency batteries.
  function keepOne(form, sets, { target }) {
    if (target.type !== 'checkbox' || !target.checked) return;
    const clashing = sets.filter((set) => set.includes(target.value)).flat();
    for (const other of form.querySelectorAll('input[type="checkbox"]')) {
      if (other !== target && clashing.includes(other.value)) other.checked = false;
    }
  }

  // Shows the length field while a cord is chosen, and puts the length where the spec sheet
  // writes XX. Until a length is typed, the number shows what is missing.
  function cordCode(form, code) {
    const field = form.querySelector('[data-cord]');
    const feet = parseInt(field.value, 10);
    return code.replace('XX', feet > 0 ? String(feet) : '[cord length]');
  }

  function showCord(form) {
    const chosen = [...form.elements].some((input) => input.checked && /^C?XX$/.test(input.value));
    form.querySelector('.cord-length').hidden = !chosen;
  }

  // The schedule is kept in this browser, so it carries across product pages.
  function load() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      return Array.isArray(saved) ? saved.filter((item) => typeof item === 'string').slice(0, MAX_TYPES) : [];
    } catch (error) {
      return [];
    }
  }

  function save(schedule) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(schedule));
    } catch (error) {
      // Storage can be blocked. The schedule then lasts until the page closes.
    }
  }

  // Connects the form's submit button to the schedule list.
  function initSchedule(form, catalogNumber) {
    const schedule = load();
    const panel = document.getElementById('schedule');
    const list = document.getElementById('schedule-list');

    function render() {
      panel.hidden = schedule.length === 0;
      list.replaceChildren(...schedule.map((number, index) => {
        const type = String.fromCharCode(65 + index);
        const item = document.createElement('li');
        const label = document.createElement('strong');
        const text = document.createElement('span');
        const remove = document.createElement('button');
        label.textContent = 'Type ' + type;
        text.textContent = number;
        remove.type = 'button';
        remove.textContent = 'Remove';
        remove.setAttribute('aria-label', 'Remove type ' + type);
        remove.addEventListener('click', () => {
          schedule.splice(index, 1);
          save(schedule);
          render();
        });
        item.append(label, text, remove);
        return item;
      }));
    }

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const number = catalogNumber();
      // A duplicate would be the same luminaire.
      if (schedule.length < MAX_TYPES && !schedule.includes(number)) {
        schedule.push(number);
        save(schedule);
      }
      render();
    });

    render();
  }

  // The IES table on a product page: shows the files that contain every word typed.
  const iesSearch = document.getElementById('ies-q');
  if (iesSearch) {
    const rows = [...document.querySelectorAll('#ies-table tbody tr')];
    const count = document.getElementById('ies-count');
    const plain = (text) => text.toLowerCase().replace(/,/g, '');
    const filter = () => {
      const words = plain(iesSearch.value).split(/\s+/).filter(Boolean);
      for (const row of rows) {
        const text = plain([...row.cells].map((cell) => cell.textContent).join(' '));
        row.hidden = !words.every((word) => text.includes(word));
      }
      const shown = rows.filter((row) => !row.hidden).length;
      count.textContent = shown + ' of ' + rows.length + ' files';
    };
    iesSearch.addEventListener('input', filter);
    iesSearch.closest('.ies-find').hidden = false;
    filter();
  }

  return { format, polarPath, polarCurve, limitChoices, keepOne, cordCode, showCord, initSchedule };
})();
