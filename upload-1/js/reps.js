/* Rep finder. Reps are in rep-data.js, shapes in rep-map.js, ZIP codes and cities in rep-places.js.
   Links can open an answer: ?region=Texas, ?county=48201 or ?zip=77002. */
(function () {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const SVG = 'http://www.w3.org/2000/svg';
  const HOME = [-12, -4, 999, 618];
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  const reps = window.XtraLightReps;
  const MAIN_PHONE = '713-943-9927';

  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  }
  function link(text, href, className) {
    const node = element('a', text, className);
    node.href = href;
    return node;
  }
  function shape(d, parent, className) {
    const node = document.createElementNS(SVG, 'path');
    node.setAttribute('d', d);
    if (className) node.setAttribute('class', className);
    parent.append(node);
    return node;
  }
  const plain = (text) => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f.'’]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();

  /* ---- Shapes ---- */
  const source = window.XtraLightMap;
  const arcs = source.arcs.map((arc) => {
    let x = 0, y = 0;
    return arc.map(([dx, dy]) => [
      +((x += dx) * source.transform.scale[0] + source.transform.translate[0]).toFixed(2),
      +((y += dy) * source.transform.scale[1] + source.transform.translate[1]).toFixed(2)]);
  });
  const line = (points) => 'M' + points.map((p) => p.join(' ')).join('L');
  function ring(indexes) {
    const points = [];
    indexes.forEach((i) => {
      const arc = i < 0 ? arcs[~i].slice().reverse() : arcs[i];
      points.push(...(points.length ? arc.slice(1) : arc));
    });
    return points;
  }
  function area([id, name, polygons]) {
    const rings = polygons.flat().map(ring);
    const xs = rings.flat().map((p) => p[0]), ys = rings.flat().map((p) => p[1]);
    return { id, name, rings, arcs: polygons.flat(2).map((i) => i < 0 ? ~i : i), d: rings.map((r) => line(r) + 'Z').join(''), box: [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)] };
  }
  const states = new Map(source.states.map((s) => [s[0], area(s)]));
  const stateByName = new Map([...states.values()].map((s) => [s.name, s]));
  const counties = new Map(source.counties.map((c) => [c[0], area(c)]));
  const countiesIn = new Map([...states.keys()].map((id) => [id, []]));
  counties.forEach((c) => countiesIn.get(c.id.slice(0, 2)).push(c));
  const stateOf = (county) => states.get(county.id.slice(0, 2));
  const kind = { 22: ' Parish', '02': '', 11: '' };
  function countyName(county) {
    const state = county.id.slice(0, 2);
    if (state === '51' && +county.id.slice(2) >= 510) return / City$/.test(county.name) ? county.name : county.name + ' (city)';
    if (/ City$/.test(county.name) || ['24510', '29510'].includes(county.id)) return county.name === 'Carson City' ? county.name : county.name + ' (city)';
    return county.name + (kind[state] ?? ' County');
  }
  const boxOf = (list) => [0, 1, 2, 3].map((i) => (i < 2 ? Math.min : Math.max)(...list.map((a) => a.box[i])));

  /* ---- Who covers what ---- */
  const byCounty = new Map();
  reps.forEach((rep) => {
    rep.found = [];
    Object.entries(rep.covers).forEach(([name, rule]) => {
      const state = stateByName.get(name);
      if (!state) return; // Canada is not on the map
      const names = Array.isArray(rule) ? rule : rule.except || [];
      countiesIn.get(state.id).forEach((county) => {
        const named = names.includes(county.name) || names.includes(county.id);
        if (rule === 'all' || (Array.isArray(rule) ? named : !named)) rep.found.push(county);
      });
    });
    rep.found.forEach((c) => byCounty.set(c.id, [...(byCounty.get(c.id) || []), rep]));
  });
  const repsIn = (region) => reps.filter((rep) => region in rep.covers);

  /* ---- Map ---- */
  const svg = $('rep-map');
  const layer = (id) => svg.querySelector(id);
  states.forEach((s) => { shape(s.d, layer('.map-states')).dataset.state = s.id; });
  reps.forEach((rep) => shape(rep.found.map((c) => c.d).join(''), layer('.map-covered')));

  function edges(list, inside) { // arcs used once are the outline; arcs used twice are inside it
    const uses = new Map();
    list.forEach((a) => a.arcs.forEach((i) => uses.set(i, (uses.get(i) || 0) + 1)));
    return [...uses].filter(([, n]) => inside ? n > 1 : n === 1).map(([i]) => line(arcs[i])).join('');
  }
  layer('.map-lines').setAttribute('d', edges([...states.values()], true) + reps.map((rep) => edges(rep.found)).join(''));

  let view = HOME.slice(), frame = 0;
  function fit(box, least) {
    const w = Math.max(box[2] - box[0], least), h = Math.max(box[3] - box[1], least * .62);
    return [(box[0] + box[2] - w) / 2 - w * .1, (box[1] + box[3] - h) / 2 - h * .12, w * 1.2, h * 1.24];
  }
  function move(target, reach) {
    cancelAnimationFrame(frame);
    const from = view, lamp = $('lamp-reach'), began = performance.now();
    const draw = (t) => {
      const ease = 1 - Math.pow(1 - t, 3);
      view = target.map((v, i) => from[i] + (v - from[i]) * ease);
      svg.setAttribute('viewBox', view.join(' '));
      const k = view[2] / svg.clientWidth || 1;
      layer('.map-pin').setAttribute('r', 7 * Math.max(k, view[3] / svg.clientHeight || 0));
      lamp.setAttribute('r', reach * Math.max(0, t * 1.5 - .5));
    };
    if (calm.matches || document.hidden) return draw(1);
    const step = (now) => { const t = Math.min(1, Math.max(0, now - began) / 1100); draw(t); if (t < 1) frame = requestAnimationFrame(step); };
    frame = requestAnimationFrame(step);
  }

  function light(chosen, state, county) {
    const lit = layer('.map-lit'), pick = layer('.map-counties'), pin = layer('.map-pin');
    const list = [...new Set(chosen.flatMap((rep) => rep.found))];
    lit.replaceChildren();
    pick.replaceChildren();
    pin.setAttribute('visibility', 'hidden');
    hover();
    $('map-back').hidden = !state && !list.length;
    $('map-note').hidden = !$('map-back').hidden;
    if (state) countiesIn.get(state.id).forEach((c) => { shape(c.d, pick).dataset.county = c.id; });
    const whole = county ? [county] : state ? [state] : list;
    if (!whole.length) return move(HOME, 0);
    const box = boxOf(whole), middle = [(box[0] + box[2]) / 2, (box[1] + box[3]) / 2];
    if (list.length) {
      const all = boxOf(list);
      const reach = Math.max(...[[0, 1], [2, 1], [0, 3], [2, 3]].map(([x, y]) => Math.hypot(all[x] - middle[0], all[y] - middle[1])));
      shape(list.map((c) => c.d).join(''), lit);
      shape(chosen.map((rep) => edges(rep.found)).join(''), lit, 'edge');
      ['lamp', 'lamp-reach'].forEach((id) => { $(id).setAttribute('cx', middle[0]); $(id).setAttribute('cy', middle[1]); });
      $('lamp').setAttribute('r', Math.min(reach, 260));
      if (county) {
        pin.setAttribute('cx', middle[0]);
        pin.setAttribute('cy', middle[1]);
        pin.setAttribute('visibility', 'visible');
      }
      move(fit(state ? state.box : all, 110), reach + 5);
    } else move(fit(state.box, 110), 0);
  }

  const tip = $('map-tip');
  function target(event) {
    const data = event.target.dataset || {};
    if (data.county) return { county: counties.get(data.county) };
    return data.state ? { state: states.get(data.state) } : null;
  }
  function hover(event) {
    const on = event && event.pointerType !== 'touch' && target(event);
    layer('.map-hover').setAttribute('d', on ? (on.county || on.state).d : '');
    tip.hidden = !on;
    if (!on) return;
    const who = on.county ? byCounty.get(on.county.id) || [] : repsIn(on.state.name);
    tip.replaceChildren(on.county ? countyName(on.county) : on.state.name,
      element('span', !who.length ? 'No rep listed. Call XtraLight.' : who.length > 2 ? who.length + ' reps' : who.map((r) => r.company).join(' and ')));
    const map = svg.getBoundingClientRect();
    const x = event.clientX - map.left, y = event.clientY - map.top;
    tip.style.transform = `translate(${Math.max(8, Math.min(x + 16, map.width - tip.offsetWidth - 8))}px, ${y + 24 + tip.offsetHeight > map.height ? y - tip.offsetHeight - 12 : y + 20}px)`;
  }
  svg.addEventListener('pointermove', hover);
  svg.addEventListener('pointerleave', () => hover());
  svg.addEventListener('click', (event) => {
    const on = target(event);
    if (on && on.county) showCounty(on.county);
    else if (on) showRegion(on.state.name);
  });

  /* ---- Answers ---- */
  const answer = $('rep-results'), status = $('rep-status'), region = $('region'), box = $('place');
  function row(list, name, ...value) {
    const group = element('div'), detail = element('dd');
    detail.append(...value);
    group.append(element('dt', name), detail);
    list.append(group);
  }
  function card(rep, place) {
    const node = element('article', '', 'rep-card'), buttons = element('div', '', 'button-row'), list = element('dl', '', 'specs');
    node.append(element('h3', rep.company));
    if (rep.name) node.append(element('p', rep.name));
    if (rep.phone) buttons.append(link('Call ' + rep.phone, 'tel:+1' + rep.phone.replace(/\D/g, ''), 'button'));
    if (rep.email) buttons.append(link('Email', 'mailto:' + rep.email + '?subject=' + encodeURIComponent('XtraLight project in ' + place), 'button button-outline'));
    if (buttons.children.length) node.append(buttons);
    if (!rep.phone && !rep.email) {
      node.append(element('p', 'XtraLight will put you in touch.'));
      buttons.append(link('Call ' + MAIN_PHONE, 'tel:+1' + MAIN_PHONE.replace(/\D/g, ''), 'button'));
      node.append(buttons);
    }
    row(list, 'Covers', rep.area);
    if (rep.email) row(list, 'Email', link(rep.email, 'mailto:' + rep.email));
    if (rep.address) row(list, 'Office', link(rep.address, 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(rep.company + ', ' + rep.address)));
    if (rep.web) row(list, 'Website', link(rep.web, 'https://' + rep.web));
    node.append(list);
    return node;
  }
  function heading(place, message) {
    answer.replaceChildren(element('h2', place));
    status.textContent = place + '. ' + message;
    answer.append(element('p', message));
  }
  function nobody(place) {
    heading(place, 'No local rep is listed here yet. XtraLight will help you directly.');
    const node = element('div', '', 'rep-card'), buttons = element('div', '', 'button-row');
    buttons.append(link('Call ' + MAIN_PHONE, 'tel:+1' + MAIN_PHONE.replace(/\D/g, ''), 'button'), link('Send a message', 'contact.html', 'button button-outline'));
    node.append(element('h3', 'XtraLight, Houston'), buttons);
    answer.append(node);
  }
  function remember(query) {
    try { history.replaceState(null, '', query ? '?' + new URLSearchParams(query) : location.pathname); } catch (error) { /* opened from a file */ }
  }
  function intoView() { // on a phone, bring the map and the answer up under the search
    if (window.matchMedia('(max-width: 900px)').matches) $('finder-map').scrollIntoView({ block: 'start', behavior: calm.matches ? 'auto' : 'smooth' });
  }
  function showCounty(county, label, query) {
    const state = stateOf(county), who = byCounty.get(county.id) || [];
    const place = countyName(county) + (state.name === county.name ? '' : ', ' + state.name);
    region.value = state.name;
    if (who.length) {
      heading(label || place, (label ? place + '. ' : '') + (who.length === 1 ? 'This is your rep.' : who.length + ' reps are listed here.'));
      answer.append(...who.map((rep) => card(rep, place)));
    } else nobody(label ? label + ', ' + place : place);
    light(who, state, county);
    remember(query || { county: county.id });
    intoView();
  }
  function showRegion(name) {
    const state = stateByName.get(name), who = repsIn(name);
    region.value = name;
    if (!who.length) nobody(name);
    else {
      const gaps = state && countiesIn.get(state.id).some((c) => !byCounty.has(c.id));
      const split = state && countiesIn.get(state.id).length > 1 && (who.length > 1 || gaps);
      heading(name, who.length > 1 ? who.length + ' reps share ' + name + '. Pick your county for the right one.' : gaps ? 'This rep covers part of ' + name + '. Pick your county to check.' : !state ? 'This rep covers ' + who[0].area + '.' : 'One rep covers all of ' + name + '.');
      if (split) {
        const pick = element('div', '', 'county-pick'), label = element('label', 'County'), select = element('select');
        label.htmlFor = select.id = 'county';
        select.append(new Option('Choose one', ''), ...countiesIn.get(state.id).slice().sort((a, b) => countyName(a).localeCompare(countyName(b))).map((c) => new Option(countyName(c), c.id)));
        select.addEventListener('change', () => { if (select.value) { showCounty(counties.get(select.value)); answer.focus(); } });
        pick.append(label, select);
        answer.append(pick);
      }
      answer.append(...who.map((rep) => card(rep, name)));
    }
    light(who, state);
    remember({ region: name });
    intoView();
  }
  function showRep(rep) {
    heading(rep.company, 'Their territory is lit on the map.');
    answer.append(card(rep, rep.area));
    region.value = '';
    light([rep]);
    remember();
  }
  function reset() {
    answer.replaceChildren();
    status.textContent = '';
    region.value = box.value = '';
    light([]);
    remember();
  }
  $('map-back').addEventListener('click', () => { reset(); box.focus({ preventScroll: true }); });

  /* ---- Search ---- */
  const PROVINCE = { T: 'Alberta', V: 'British Columbia', R: 'Manitoba', E: 'New Brunswick', A: 'Newfoundland and Labrador', B: 'Nova Scotia', K: 'Ontario', L: 'Ontario', M: 'Ontario', N: 'Ontario', P: 'Ontario', C: 'Prince Edward Island', G: 'Quebec', H: 'Quebec', J: 'Quebec', S: 'Saskatchewan' };
  const zips = new Map();
  const choices = [...region.options].filter((o) => o.value).map((o) => ({ label: o.value, type: o.parentNode.label === 'Canada' ? 'Province' : 'State', size: 900, go: () => showRegion(o.value) }))
    .concat([...counties.values()].map((c) => ({ label: countyName(c) + ', ' + stateOf(c).name, type: 'County', size: 1.5, go: () => showCounty(c) })));
  choices.forEach((c) => { c.key = plain(c.label); });
  let places;
  function loadPlaces() {
    places = places || new Promise((done, fail) => {
      const script = document.createElement('script');
      script.src = 'js/rep-places.js';
      script.onerror = () => { places = null; fail(new Error('Places did not load')); };
      script.onload = () => {
        window.XtraLightPlaces.trim().split('\n').forEach((entry) => {
          const [id, codes, cities] = entry.split('|'), county = counties.get(id);
          codes.split(' ').forEach((group) => { for (let i = 3; i < group.length; i += 2) zips.set(group.slice(0, 3) + group.slice(i, i + 2), county); });
          cities.split(',').filter(Boolean).forEach((city) => {
            const [name, size] = city.split('*'), label = name + ', ' + stateOf(county).name;
            choices.push({ label, key: plain(label), type: 'City', size: +size || 1, go: () => showCounty(county, label) });
          });
        });
        done();
      };
      document.head.append(script);
    });
    return places;
  }

  const menu = $('place-list'), help = $('place-help');
  let shown = [], active = -1;
  const SHORT = Object.fromEntries('al Alabama,ak Alaska,az Arizona,ar Arkansas,ca California,co Colorado,ct Connecticut,de Delaware,dc District of Columbia,fl Florida,ga Georgia,hi Hawaii,id Idaho,il Illinois,in Indiana,ia Iowa,ks Kansas,ky Kentucky,la Louisiana,me Maine,md Maryland,ma Massachusetts,mi Michigan,mn Minnesota,ms Mississippi,mo Missouri,mt Montana,ne Nebraska,nv Nevada,nh New Hampshire,nj New Jersey,nm New Mexico,ny New York,nc North Carolina,nd North Dakota,oh Ohio,ok Oklahoma,or Oregon,pa Pennsylvania,ri Rhode Island,sc South Carolina,sd South Dakota,tn Tennessee,tx Texas,ut Utah,vt Vermont,va Virginia,wa Washington,wv West Virginia,wi Wisconsin,wy Wyoming,on Ontario,qc Quebec,bc British Columbia,ab Alberta'
    .split(',').map((entry) => [entry.slice(0, 2), entry.slice(3)]));
  function matches(text) {
    let key = plain(text);
    const code = key.match(/^(.+) ([a-z]{2})$/); // "houston tx"
    if (code && SHORT[code[2]]) key = code[1] + ' ' + plain(SHORT[code[2]]);
    if (SHORT[key]) key = plain(SHORT[key]);
    if (key.length < 2) return [];
    return choices.filter((c) => c.key.startsWith(key)).sort((a, b) => b.size - a.size || a.label.localeCompare(b.label)).slice(0, 7);
  }
  function close() {
    menu.hidden = true;
    active = -1;
    box.setAttribute('aria-expanded', 'false');
    box.removeAttribute('aria-activedescendant');
  }
  function mark(index) {
    active = index;
    [...menu.children].forEach((item, i) => item.setAttribute('aria-selected', String(i === index)));
    if (index < 0) box.removeAttribute('aria-activedescendant');
    else box.setAttribute('aria-activedescendant', 'place-' + index);
  }
  function choose(choice) {
    box.value = choice.label;
    help.textContent = '';
    close();
    choice.go();
  }
  function suggest() {
    shown = /\d/.test(box.value) ? [] : matches(box.value);
    menu.replaceChildren(...shown.map((choice, i) => {
      const item = element('li', choice.label);
      item.id = 'place-' + i;
      item.setAttribute('role', 'option');
      item.setAttribute('aria-selected', 'false');
      item.append(element('span', choice.type));
      item.addEventListener('pointerdown', (event) => event.preventDefault());
      item.addEventListener('click', () => choose(choice));
      return item;
    }));
    active = -1;
    menu.hidden = !shown.length;
    box.setAttribute('aria-expanded', String(!!shown.length));
    box.removeAttribute('aria-activedescendant');
  }
  function find(text, strict) {
    const zip = text.trim().match(/^(\d{5})(-?\d{4})?$/), post = text.trim().toUpperCase().match(/^([A-Z])\d[A-Z]( ?\d[A-Z]\d)?$/);
    help.textContent = '';
    if (zip) {
      const county = zips.get(zip[1]);
      if (county) showCounty(county, 'ZIP code ' + zip[1], { zip: zip[1] });
      else help.textContent = 'ZIP code ' + zip[1] + ' isn’t in our list. Try the city or county.';
    } else if (post && PROVINCE[post[1]]) showRegion(PROVINCE[post[1]]);
    else if (strict) {
      const first = matches(text)[0];
      if (first) choose(first);
      else help.textContent = text.trim() ? 'We couldn’t find “' + text.trim() + '”. Try a ZIP code, county, city or state.' : 'Enter a ZIP code, county, city or state.';
    }
  }
  const ready = (then) => loadPlaces().then(then, () => { help.textContent = 'ZIP codes and cities didn’t load. Choose a state instead.'; });
  box.addEventListener('focus', () => { ready(() => {}); });
  box.addEventListener('input', () => {
    help.textContent = '';
    suggest();
    const asked = box.value;
    ready(() => {
      if (box.value !== asked) return;
      if (/^\d{5}$/.test(asked.trim())) { close(); find(asked); } else suggest();
    });
  });
  box.addEventListener('blur', close);
  box.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') close();
    if (!['ArrowDown', 'ArrowUp'].includes(event.key) || menu.hidden) return;
    event.preventDefault();
    const n = shown.length + 1;
    mark((active + 1 + (event.key === 'ArrowDown' ? 1 : n - 1)) % n - 1);
  });
  $('rep-search').addEventListener('submit', (event) => {
    event.preventDefault();
    if (active >= 0) return choose(shown[active]);
    const asked = box.value;
    close();
    ready(() => find(asked, true));
  });
  region.addEventListener('change', () => { box.value = ''; if (region.value) showRegion(region.value); else reset(); });

  /* ---- Use my location. The position is matched to a county here and is not sent anywhere. ---- */
  function project(lon, lat) { // the map's Albers USA projection
    const rad = Math.PI / 180;
    const cone = (turn, center, south, north, scale, x0, y0) => {
      const n = (Math.sin(south * rad) + Math.sin(north * rad)) / 2, c = 1 + Math.sin(south * rad) * (2 * n - Math.sin(south * rad)), r0 = Math.sqrt(c) / n;
      const raw = (a, b) => { const r = Math.sqrt(c - 2 * n * Math.sin(b)) / n; return [r * Math.sin(a * n), r0 - r * Math.cos(a * n)]; };
      let turned = lon + turn;
      if (turned < -180) turned += 360;
      if (turned > 180) turned -= 360;
      const p = raw(turned * rad, lat * rad), o = raw(center[0] * rad, center[1] * rad);
      return [x0 + (p[0] - o[0]) * scale, y0 - (p[1] - o[1]) * scale];
    };
    if (lat > 50) return cone(154, [-2, 58.5], 55, 65, 455, 487.5 - .307 * 1300, 305 + .201 * 1300);
    if (lon < -140 && lat < 25) return cone(157, [-3, 19.9], 8, 18, 1300, 487.5 - .205 * 1300, 305 + .212 * 1300);
    return cone(96, [-.6, 38.7], 29.5, 45.5, 1300, 487.5, 305);
  }
  function countyAt(lon, lat) {
    const [x, y] = project(lon, lat);
    return [...counties.values()].find((c) => x >= c.box[0] && x <= c.box[2] && y >= c.box[1] && y <= c.box[3] && c.rings.reduce((inside, r) => {
      for (let i = 0, j = r.length - 1; i < r.length; j = i++) if ((r[i][1] > y) !== (r[j][1] > y) && x < (r[j][0] - r[i][0]) * (y - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]) inside = !inside;
      return inside;
    }, false));
  }
  window.XtraLightCountyAt = (lon, lat) => (countyAt(lon, lat) || {}).id; // used by the tests
  const locate = $('locate'), policy = document.permissionsPolicy || document.featurePolicy;
  if (navigator.geolocation && window.isSecureContext && !(policy && !policy.allowsFeature('geolocation'))) {
    locate.hidden = false;
    locate.addEventListener('click', () => {
      help.textContent = 'Finding your county…';
      navigator.geolocation.getCurrentPosition(({ coords }) => {
        const county = countyAt(coords.longitude, coords.latitude);
        help.textContent = county ? '' : 'That location is outside the map. Choose a state or province instead.';
        if (county) { box.value = ''; showCounty(county); }
      }, () => { help.textContent = 'Your location isn’t available. Enter a ZIP code instead.'; }, { timeout: 10000 });
    });
  }

  document.querySelectorAll('[data-rep]').forEach((button) => {
    button.hidden = false;
    button.addEventListener('click', () => {
      showRep(reps.find((rep) => rep.id === button.dataset.rep));
      box.value = '';
      $('finder').scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth' });
      answer.focus({ preventScroll: true });
    });
  });

  /* ---- Links that open an answer ---- */
  light([]);
  const asked = new URLSearchParams(window.location.search), zip = asked.get('zip');
  if (zip) { box.value = zip; ready(() => find(zip, true)); }
  else if (counties.has(asked.get('county'))) showCounty(counties.get(asked.get('county')));
  else if ([...region.options].some((o) => o.value && o.value === asked.get('region'))) showRegion(asked.get('region'));
}());
