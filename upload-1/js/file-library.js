/* Search and filters for the file library. Needs file-data.js. */
(function () {
  'use strict';

  const PRODUCTS = window.XtraLightFiles;
  const FOLDER = 'https://www.xtralight.com/wp-content/uploads/';
  const KINDS = [
    ['spec', 'Spec sheet'],
    ['instructions', 'Installation'],
    ['revit', 'Revit'],
    ['accessory', 'Accessories'],
    ['literature', 'Literature'],
    ['ies', 'IES']
  ];
  const OPEN_LIMIT = 8; // longer IES lists start closed

  const form = document.getElementById('filters');
  const byId = (id) => document.getElementById(id);
  const format = (value) => value.toLocaleString('en-US');
  const plural = (count, one, many) => format(count) + ' ' + (count === 1 ? one : many);
  const params = new URLSearchParams(window.location.search);
  // Product pages link here with ?product=, which shows one product until a filter changes.
  let onlyProduct = PRODUCTS.find((product) => product.slug === params.get('product'));

  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function fileLink([, label, path]) {
    const node = element('a', label);
    node.href = path.startsWith('https://') ? path : FOLDER + path;
    return node;
  }

  // Series codes of a product, lower case. "RHB HL" gives rhb, and "EMX0003, EMX0002" gives both.
  const codes = (product) => product.code.toLowerCase().split(', ').map((code) => code.split(' ')[0]).filter(Boolean);

  // A catalog number such as VTE4-5000L-50K-DIM-RFA starts with its series code, often followed
  // by a size. Returns the longest series code that starts the search, so VNTW wins over VNT.
  function seriesOf(search) {
    const start = search.split(/[\s-]/)[0];
    return PRODUCTS.flatMap(codes).filter((code) => start.startsWith(code))
      .sort((a, b) => b.length - a.length)[0] || '';
  }

  // Returns the product's files that fit the search words and file type.
  function findFiles(product, words, kind) {
    const about = (product.name + ' ' + product.code + ' ' + product.type).toLowerCase();
    const left = words.filter((word) => !about.includes(word));
    return product.files.filter((file) =>
      (!kind || file[0] === kind) &&
      left.every((word) => (file[1] + ' ' + (file[5] || '')).toLowerCase().includes(word)));
  }

  // For a full catalog number with no exact file: same series and lumen package.
  function findClosest(product, query, kind) {
    const parts = query.split('-');
    const series = seriesOf(query);
    if (series === '' || !codes(product).includes(series)) return [];
    const output = parts.find((part) => /^\d{4,6}l$/.test(part));
    return product.files.filter((file) => (!kind || file[0] === kind) &&
      (file[0] !== 'ies' || !output || file[1].toLowerCase().includes(output)));
  }

  // IES files with what each one contains. Entries without figures, such as a ZIP, show a dash.
  function iesTable(files) {
    const table = element('table', '', 'ies-table');
    const head = table.createTHead().insertRow();
    for (const name of ['File', 'Lumens', 'Watts', 'lm/W', 'Color']) {
      const cell = element('th', name);
      cell.scope = 'col';
      head.append(cell);
    }
    const body = table.createTBody();
    for (const file of files) {
      const [, , , lumens, watts, color] = file;
      const row = body.insertRow();
      const name = element('th');
      name.scope = 'row';
      name.append(fileLink(file));
      row.append(name, ...[
        lumens && format(lumens), watts, lumens && watts && Math.round(lumens / watts), color
      ].map((value) => element('td', String(value || '\u2013'))));
    }
    return table;
  }

  function card(product, files, open) {
    const node = element('article', '', 'library-item');
    const title = element('div');
    const heading = element('h3');
    const pageLink = element('a', product.name);
    pageLink.href = product.page.startsWith('https://') ? product.page : 'products/' + product.page;
    heading.append(pageLink);
    title.append(heading, element('p', [product.code, product.type].filter(Boolean).join(', '), 'caption'));

    const list = element('dl', '', 'specs');
    for (const [kind, name] of KINDS) {
      const matching = files.filter((file) => file[0] === kind);
      if (matching.length === 0) continue;
      const line = element('div');
      const value = element('dd');
      const links = element('ul', '', 'library-links');
      links.append(...matching.map((file) => {
        const item = element('li');
        item.append(fileLink(file));
        return item;
      }));
      const content = kind === 'ies' && matching.some((file) => file[3]) ? iesTable(matching) : links;
      if (kind === 'ies' && matching.length > OPEN_LIMIT) {
        const details = element('details');
        details.open = open;
        details.append(element('summary', plural(matching.length, 'file', 'files')), content);
        value.append(details);
      } else {
        value.append(content);
      }
      line.append(element('dt', name), value);
      list.append(line);
    }
    node.append(title, list);
    return node;
  }

  function update() {
    const data = new FormData(form);
    const query = String(data.get('q')).trim().toLowerCase().replace(/\.(ies|pdf|rfa)$/, '');
    const words = query.split(/\s+/).filter(Boolean);
    const kind = data.get('kind');
    const pool = onlyProduct ? [onlyProduct] : PRODUCTS.filter((product) => !data.get('type') || product.type === data.get('type'));

    const search = (find) => pool.map((product) => [product, find(product)]).filter(([, files]) => files.length > 0);
    let results = search((product) => findFiles(product, words, kind));
    const closest = results.length === 0 && seriesOf(query) !== '';
    if (closest) results = search((product) => findClosest(product, query, kind));

    const total = results.reduce((sum, [, files]) => sum + files.length, 0);
    byId('result-count').textContent = results.length === 0 ? 'No files found'
      : plural(total, 'file', 'files') + ' for ' + plural(results.length, 'product', 'products');
    byId('closest-note').hidden = !closest || results.length === 0;
    byId('no-results').hidden = results.length > 0;
    byId('results').replaceChildren(...results.map(([product, files]) => card(product, files, results.length === 1)));
  }

  const types = [...new Set(PRODUCTS.map((product) => product.type))].sort();
  byId('type').append(...types.map((type) => new Option(type, type)));
  byId('q').value = params.get('q') || '';
  const kindInput = [...form.elements.kind].find((input) => input.value === params.get('kind'));
  if (kindInput) kindInput.checked = true;

  form.addEventListener('input', (event) => {
    // Changing the file type keeps the single product. Any other change searches everything.
    if (event.target.name !== 'kind') onlyProduct = undefined;
    update();
  });
  form.addEventListener('submit', (event) => event.preventDefault());
  // The fields clear after the reset event, so wait for that.
  form.addEventListener('reset', () => setTimeout(() => {
    onlyProduct = undefined;
    byId('q').value = '';
    form.elements.kind[0].checked = true;
    update();
  }));
  update();
})();
