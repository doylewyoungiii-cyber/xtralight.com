/* Rep finder. Data is in rep-data.js. A link can open a region with ?region=Texas. */
(function () {
  const region = document.getElementById('region');
  const status = document.getElementById('rep-status');
  const results = document.getElementById('rep-results');

  function element(tag, text, className) {
    const node = document.createElement(tag);
    node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function link(text, href) {
    const node = element('a', text);
    node.href = href;
    return node;
  }

  function row(list, name, value) {
    const group = document.createElement('div');
    const detail = document.createElement('dd');
    detail.append(value);
    group.append(element('dt', name), detail);
    list.append(group);
  }

  function card(rep) {
    const node = document.createElement('article');
    const list = element('dl', '', 'specs');
    node.className = 'rep-card';
    node.append(element('h2', rep.company), element('p', rep.name), list);
    row(list, 'Covers', rep.area);
    row(list, 'Phone', link(rep.phone, 'tel:+1' + rep.phone.replace(/\D/g, '')));
    row(list, 'Email', link(rep.email, 'mailto:' + rep.email));
    row(list, 'Address', rep.address);
    return node;
  }

  function show() {
    results.replaceChildren();
    if (!region.value) {
      status.textContent = 'Choose a state or province to see who covers it.';
      return;
    }
    const reps = window.XtraLightReps.filter((rep) => rep.regions.includes(region.value));
    if (reps.length) {
      status.textContent = reps.length + (reps.length === 1 ? ' rep covers ' : ' reps cover ') + region.value + '.';
      results.append(...reps.map(card));
      return;
    }
    status.replaceChildren('[CONFIRM REP FOR ' + region.value.toUpperCase() + '] Until then, call XtraLight at ', link('713-943-9927', 'tel:+17139439927'), '.');
  }

  document.getElementById('rep-search').addEventListener('submit', (event) => event.preventDefault());
  region.addEventListener('change', show);
  const asked = new URLSearchParams(window.location.search).get('region');
  if (asked && [...region.options].some((option) => option.value === asked)) region.value = asked;
  show();
}());
