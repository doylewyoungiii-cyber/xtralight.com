/* Filters and results for the all-products list. Needs product-data.js. */
(function () {
  'use strict';

  const PRODUCTS = window.XtraLightProducts;
  const SPEC_FOLDER = 'https://www.xtralight.com/wp-content/uploads/';
  const NOT_STATED = 'See spec sheet';

  const form = document.getElementById('filters');
  const byId = (id) => document.getElementById(id);
  const format = (value) => value.toLocaleString('en-US');
  const temperature = (value) => (value > 0 ? '+' : '') + value + '°C';
  const has = (product, text) => product.ratings.some((rating) => rating.startsWith(text));

  // One test per checkbox value.
  const TESTS = {
    hazardous: (p) => has(p, 'Class I'),
    wet: (p) => has(p, 'Wet'),
    ip66: (p) => p.ratings.some((rating) => /^IP6[6-9]/.test(rating)),
    ik10: (p) => has(p, 'IK10'),
    nsf: (p) => has(p, 'NSF Listed'),
    wildlife: (p) => has(p, 'Wildlife'),
    highVoltage: (p) => Boolean(p.voltage && p.voltage.includes('347-480V')),
    hot: (p) => Boolean(p.ambient && p.ambient[1] >= 50),
    baa: (p) => p.baa === true,
    baba: (p) => p.baba === true,
    ies: (p) => p.ies,
    revit: (p) => p.revit
  };

  function matches(product, filters) {
    const text = (product.name + ' ' + product.code + ' ' + product.type).toLowerCase();
    // A full catalog number still finds its series, so try the part before the first hyphen too.
    const series = filters.search.split('-')[0];
    const found = filters.search.split(/\s+/).every((word) => text.includes(word)) ||
      (series !== filters.search && product.code.toLowerCase().split(' ')[0] === series);
    return found &&
      (!filters.type || product.type === filters.type) &&
      filters.needs.every((need) => TESTS[need](product));
  }

  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function link(text, href) {
    const node = element('a', text);
    node.href = href;
    return node;
  }

  function row(product) {
    const node = document.createElement('tr');
    const head = document.createElement('th');
    head.scope = 'row';
    head.append(link(product.name, product.page), element('span', [product.code, product.type].filter(Boolean).join(', '), 'caption'));

    const cells = [
      ['Output', product.lumens ? product.lumens.map(format).join(' to ') + ' lm' : product.outputNote || NOT_STATED],
      ['Voltage', product.voltage ? product.voltage.join(', ').replaceAll('-', '\u2011') : NOT_STATED],
      ['Ambient', product.ambient ? product.ambient.map(temperature).join(' to ') + (product.ambientNote ? '. ' + product.ambientNote : '') : NOT_STATED],
      ['Ratings', product.ratings.join(', ') || NOT_STATED],
      ['Buy American', [product.baa && 'BAA', product.baba && 'BABA'].filter(Boolean).join(', ') || NOT_STATED]
    ].map(([label, value]) => {
      const cell = element('td', value, value === NOT_STATED ? 'not-stated' : '');
      cell.dataset.label = label;
      return cell;
    });

    const files = document.createElement('td');
    files.dataset.label = 'Files';
    const list = element('span', '', 'file-links');
    list.append(link('Spec sheet', SPEC_FOLDER + product.spec));
    if (product.ies) list.append(link('IES', '../resources.html?kind=ies&product=' + product.slug));
    if (product.revit) list.append(link('Revit', '../resources.html?kind=revit&product=' + product.slug));
    files.append(list);

    node.append(head, ...cells, files);
    return node;
  }

  function update() {
    const data = new FormData(form);
    const lumens = parseInt(String(data.get('lumens')).replace(/\D/g, ''), 10) || 0;
    const filters = {
      search: String(data.get('q')).trim().toLowerCase(),
      type: data.get('type'),
      needs: data.getAll('need')
    };
    const candidates = PRODUCTS.filter((product) => matches(product, filters));
    const results = candidates.filter((product) => !lumens ||
      (product.lumens && product.lumens[0] <= lumens && lumens <= product.lumens[1]));
    const unknown = lumens ? candidates.filter((product) => !product.lumens).length : 0;

    byId('result-count').textContent = results.length === 1 ? '1 product' : results.length + ' products';
    byId('unknown-output').hidden = unknown === 0;
    byId('unknown-output').textContent = unknown + (unknown === 1 ? ' more matches but its page gives' : ' more match but their pages give') + ' no output range, so check the spec sheet.';
    byId('no-results').hidden = results.length > 0;
    byId('results-table').hidden = results.length === 0;
    byId('results').replaceChildren(...results.map(row));
  }

  const types = [...new Set(PRODUCTS.map((product) => product.type))].sort();
  byId('type').append(...types.map((type) => new Option(type, type)));

  // The home page opens this page with ?q= from its search, or ?type= from its product types.
  const asked = new URLSearchParams(window.location.search);
  byId('q').value = asked.get('q') || '';
  if (types.includes(asked.get('type'))) byId('type').value = asked.get('type');

  form.addEventListener('input', update);
  form.addEventListener('submit', (event) => event.preventDefault());
  // The fields clear after the reset event, so wait for that.
  form.addEventListener('reset', () => setTimeout(() => {
    byId('q').value = '';
    update();
  }));
  update();
})();
