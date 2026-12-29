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

  // Series codes of a product, lower case. "RHB HL" gives rhb, and "EMX0003, EMX0002" gives both.
  const codes = (product) => product.code.toLowerCase().split(', ').map((code) => code.split(' ')[0]).filter(Boolean);

  // A catalog number such as VTE4-5000L-50K-DIM-RFA starts with its series code, often followed
  // by a size. Returns the longest series code that starts the search, so VNTW wins over VNT.
  function seriesOf(search) {
    const start = search.split(/[\s-]/)[0];
    return PRODUCTS.flatMap(codes).filter((code) => start.startsWith(code))
      .sort((a, b) => b.length - a.length)[0] || '';
  }

  function matches(product, filters) {
    const text = (product.name + ' ' + product.code + ' ' + product.type).toLowerCase();
    const found = filters.search.split(/\s+/).every((word) => text.includes(word)) ||
      (filters.series !== '' && codes(product).includes(filters.series));
    return found &&
      (!filters.type || product.type === filters.type) &&
      (!filters.mounting || product.mounting.includes(filters.mounting)) &&
      (!filters.application || product.applications.includes(filters.application)) &&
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

  function picture(product) {
    const image = element('img');
    image.width = 480;
    image.height = 360;
    image.alt = '';
    image.loading = 'lazy';
    image.src = '../images/thumbs/' + product.slug + '.webp';
    return image;
  }

  function fileLinks(product, tag) {
    const list = element(tag, '', 'file-links');
    list.append(link('Spec sheet', SPEC_FOLDER + product.spec));
    if (product.ies) list.append(link('IES', '../resources.html?kind=ies&product=' + product.slug));
    if (product.revit) list.append(link('Revit', '../resources.html?kind=revit&product=' + product.slug));
    return list;
  }

  const outputOf = (product) => (product.lumens ? product.lumens.map(format).join(' to ') + ' lm' : product.outputNote);

  // The same card as product_cards() in finish.py, which writes the page for readers without scripts.
  function card(product) {
    const node = element('li');
    const name = link('', product.page);
    name.className = 'card-name';
    name.append(picture(product), product.name);
    node.append(
      name,
      element('p', [product.code, product.type].filter(Boolean).join(', '), 'caption'),
      element('p', outputOf(product) || 'Output: see spec sheet'),
      element('p', product.ratings.join(', ') || 'Ratings: see spec sheet'),
      fileLinks(product, 'p')
    );
    return node;
  }

  function row(product) {
    const node = document.createElement('tr');
    const head = document.createElement('th');
    head.scope = 'row';
    const name = link('', product.page);
    const image = picture(product);
    image.className = 'product-thumb';
    name.append(image, product.name);
    head.append(name, element('span', [product.code, product.type].filter(Boolean).join(', '), 'caption'));

    const cells = [
      ['Output', outputOf(product) || NOT_STATED],
      ['Voltage', product.voltage ? product.voltage.join(', ').replaceAll('-', '\u2011') : NOT_STATED],
      ['Ambient', product.ambient ? product.ambient.map(temperature).join(' to ') + (product.ambientNote ? '. ' + product.ambientNote : '') : NOT_STATED],
      ['Ratings', product.ratings.join(', ') || NOT_STATED],
      ['Buy American', [product.baa && 'BAA', product.baba && 'BABA'].filter(Boolean).join(', ') || (product.type === 'Exit and emergency' ? 'Not claimed' : NOT_STATED)]
    ].map(([label, value]) => {
      const cell = element('td', value, value === NOT_STATED ? 'not-stated' : '');
      cell.dataset.label = label;
      return cell;
    });

    const files = document.createElement('td');
    files.dataset.label = 'Files';
    files.append(fileLinks(product, 'span'));

    node.append(head, ...cells, files);
    return node;
  }

  const fitsOutput = (product, lumens) => !lumens ||
    Boolean(product.lumens && product.lumens[0] <= lumens && lumens <= product.lumens[1]);

  // Each product type shows how many products it would leave, given the other filters.
  function countTypes(filters, lumens) {
    const others = PRODUCTS.filter((product) => matches(product, { ...filters, type: '' }) && fitsOutput(product, lumens));
    for (const choice of form.elements.type) {
      const count = others.filter((product) => !choice.value || product.type === choice.value).length;
      choice.parentElement.querySelector('.type-count').textContent = count === 1 ? '1 product' : count + ' products';
      choice.disabled = Boolean(choice.value) && count === 0 && !choice.checked;
    }
  }

  // Mounting and application options do the same.
  function countOptions(name, field, filters, lumens) {
    const others = PRODUCTS.filter((product) => matches(product, { ...filters, [name]: '' }) && fitsOutput(product, lumens));
    for (const option of byId(name).options) {
      if (!option.value) continue;
      const count = others.filter((product) => product[field].includes(option.value)).length;
      option.textContent = option.value + ' (' + count + ')';
      option.disabled = count === 0 && !option.selected;
    }
  }

  function update() {
    const data = new FormData(form);
    const lumens = parseInt(String(data.get('lumens')).replace(/\D/g, ''), 10) || 0;
    const filters = {
      search: String(data.get('q')).trim().toLowerCase(),
      series: seriesOf(String(data.get('q')).trim().toLowerCase()),
      type: data.get('type'),
      mounting: data.get('mounting'),
      application: data.get('application'),
      needs: data.getAll('need')
    };
    const candidates = PRODUCTS.filter((product) => matches(product, filters));
    const results = candidates.filter((product) => fitsOutput(product, lumens));
    const unknown = lumens ? candidates.filter((product) => !product.lumens).length : 0;

    countTypes(filters, lumens);
    countOptions('mounting', 'mounting', filters, lumens);
    countOptions('application', 'applications', filters, lumens);
    byId('result-count').textContent = results.length === 1 ? '1 product' : results.length + ' products';
    byId('unknown-output').hidden = unknown === 0;
    byId('unknown-output').textContent = unknown + (unknown === 1 ? ' more matches but its page gives' : ' more match but their pages give') + ' no output range, so check the spec sheet.';
    byId('no-results').hidden = results.length > 0;
    byId('results').hidden = view !== 'photos';
    byId('table-view').hidden = view !== 'table' || results.length === 0;
    byId('results').replaceChildren(...(view === 'photos' ? results.map(card) : []));
    byId('table-rows').replaceChildren(...(view === 'table' ? results.map(row) : []));
  }

  for (const [name, field] of [['mounting', 'mounting'], ['application', 'applications']]) {
    const values = [...new Set(PRODUCTS.flatMap((product) => product[field]))].sort();
    byId(name).append(...values.map((value) => new Option(value, value)));
  }

  // Links can open this page with ?q=, ?type=, ?mounting= or ?application= already set.
  const asked = new URLSearchParams(window.location.search);
  byId('q').value = asked.get('q') || '';
  const askedType = [...form.elements.type].find((choice) => choice.value === asked.get('type'));
  if (askedType) askedType.checked = true;
  for (const name of ['mounting', 'application']) {
    const option = [...byId(name).options].find((choice) => choice.value === asked.get(name));
    if (option) option.selected = true;
  }

  let view = 'photos';
  const viewButtons = [...byId('view-switch').querySelectorAll('button')];
  function show(name) {
    view = name;
    for (const button of viewButtons) button.setAttribute('aria-pressed', String(button.dataset.view === name));
  }
  if (asked.get('view') === 'table') show('table');
  for (const button of viewButtons) {
    button.addEventListener('click', () => {
      show(button.dataset.view);
      update();
    });
  }
  byId('view-switch').hidden = false;

  form.addEventListener('input', update);
  form.addEventListener('submit', (event) => event.preventDefault());
  // The fields clear after the reset event, so wait for that.
  form.addEventListener('reset', () => setTimeout(() => {
    byId('q').value = '';
    update();
  }));
  update();
})();
