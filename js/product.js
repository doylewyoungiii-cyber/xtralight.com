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

  return { format, polarPath, initSchedule };
})();
