/* Rep finder. Reps are in rep-data.js, county shapes in rep-map.js, roads, lakes and city names in rep-base.js,
   ZIP codes and cities in rep-places.js. Links can open an answer: ?region=Texas, ?county=48201 or ?zip=77002. */
(function () {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const SVG = 'http://www.w3.org/2000/svg';
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  const small = window.matchMedia('(max-width: 900px)');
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
  const plain = (text) => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f.'’]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();

  const SHORT = Object.fromEntries('al Alabama,ak Alaska,az Arizona,ar Arkansas,ca California,co Colorado,ct Connecticut,de Delaware,dc District of Columbia,fl Florida,ga Georgia,hi Hawaii,id Idaho,il Illinois,in Indiana,ia Iowa,ks Kansas,ky Kentucky,la Louisiana,me Maine,md Maryland,ma Massachusetts,mi Michigan,mn Minnesota,ms Mississippi,mo Missouri,mt Montana,ne Nebraska,nv Nevada,nh New Hampshire,nj New Jersey,nm New Mexico,ny New York,nc North Carolina,nd North Dakota,oh Ohio,ok Oklahoma,or Oregon,pa Pennsylvania,ri Rhode Island,sc South Carolina,sd South Dakota,tn Tennessee,tx Texas,ut Utah,vt Vermont,va Virginia,wa Washington,wv West Virginia,wi Wisconsin,wy Wyoming,on Ontario,qc Quebec,bc British Columbia,ab Alberta'
    .split(',').map((entry) => [entry.slice(0, 2), entry.slice(3)]));
  const CODES = Object.fromEntries(Object.entries(SHORT).map(([code, name]) => [name, code.toUpperCase()]));

  /* ---- Shapes ---- */
  const source = window.XtraLightMap;
  const arcs = source.arcs.map((arc) => {
    let x = 0, y = 0;
    return arc.map(([dx, dy]) => [
      +((x += dx) * source.transform.scale[0] + source.transform.translate[0]).toFixed(2),
      +((y += dy) * source.transform.scale[1] + source.transform.translate[1]).toFixed(2)]);
  });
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
    return { id, name, rings, arcs: polygons.flat(2).map((i) => i < 0 ? ~i : i), box: [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)] };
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

  /* ---- The map's Albers USA projection, with Alaska and Hawaii moved in ---- */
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

  /* ---- Paths, each with its box so the parts out of view are skipped ---- */
  function trace(lines, closed) {
    const path = new Path2D(), box = [Infinity, Infinity, -Infinity, -Infinity];
    lines.forEach((points) => points.forEach(([x, y], i) => {
      if (i) path.lineTo(x, y); else path.moveTo(x, y);
      if (closed && i === points.length - 1) path.closePath();
      box[0] = Math.min(box[0], x); box[1] = Math.min(box[1], y); box[2] = Math.max(box[2], x); box[3] = Math.max(box[3], y);
    }));
    return { path, box };
  }
  function edges(list, inside) { // arcs used once are the outline; arcs used twice are inside it
    const uses = new Map();
    list.forEach((a) => a.arcs.forEach((i) => uses.set(i, (uses.get(i) || 0) + 1)));
    return trace([...uses].filter(([, n]) => inside ? n > 1 : n === 1).map(([i]) => arcs[i]));
  }
  const base = window.XtraLightBase;
  const steps = (text) => { // "x y dx dy ..." in tenths
    const n = text.split(' ').map(Number), points = [];
    for (let i = 0, x = 0, y = 0; i < n.length; i += 2) points.push([(x += n[i]) / 10, (y += n[i + 1]) / 10]);
    return points;
  };
  function tiles(list) { // roads grouped by area
    const cells = new Map();
    list.map(steps).forEach((points) => {
      const key = points[0].map((v) => Math.floor(v / 90)).join();
      cells.set(key, [...(cells.get(key) || []), points]);
    });
    return [...cells.values()].map((lines) => trace(lines));
  }
  const land = base.land.map((text) => trace([steps(text)], true));
  const lakes = base.lakes.map((text) => trace([steps(text)], true));
  const highways = tiles(base.highways), roads = tiles(base.roads);
  const shields = base.shields.split('|').map((text) => { const [name, x, y] = text.split(' '); return { name, x: +x, y: +y }; });
  const cities = base.cities.split('|').map((text) => { const [name, x, y, from] = text.split('*'); return { name, x: x / 10, y: y / 10, from: +from }; });
  states.forEach((s) => {
    s.shape = trace(s.rings, true);
    s.lines = edges(countiesIn.get(s.id), true);
    const gaps = countiesIn.get(s.id).filter((c) => !byCounty.has(c.id));
    if (gaps.length) s.gaps = trace(gaps.flatMap((c) => c.rings), true);
  });
  const stateLines = edges([...states.values()], true), coast = edges([...states.values()]);
  reps.forEach((rep) => {
    rep.territory = rep.found.length ? { fill: trace(rep.found.flatMap((c) => c.rings), true).path, edge: edges(rep.found) } : null;
    if (rep.at) rep.point = project(rep.at[1], rep.at[0]);
  });
  const LABEL = { 12: [845, 520], 16: [225, 175], 22: [605, 492], 24: [838, 252], 26: [686, 178], '02': [100, 530], 15: [300, 575], '06': [85, 290], 21: [708, 322], 45: [806, 392], 54: [782, 278], 51: [832, 300], 27: [548, 122], 48: [430, 470], 36: [858, 150], 53: [120, 45], 37: [830, 345], 40: [497, 385] };
  const AT_HOME = new Set(['09', '10', '11', '24', '25', '33', '34', '44', '50']); // too small to name until closer
  const INSETS = [[-22, 478, 232, 612], [236, 520, 372, 612]]; // Alaska and Hawaii

  /* ---- View ---- */
  const frame = $('finder-map'), canvas = $('rep-map'), pen = canvas.getContext('2d');
  const HOME = [-6, 0, 966, 606], EDGE = [-60, -60, 1035, 670], CLOSEST = 26;
  let width = 0, height = 0, view = { x: 480, y: 300, k: 1 }, homeScale = 1;
  let lit = [], litState = null, spot = null, over = null, reach = Infinity, flight = 0, waiting = 0;

  const side = () => small.matches ? 0 : $('finder-panel').getBoundingClientRect().right - frame.getBoundingClientRect().left;
  const screen = (x, y) => [(x - view.x) * view.k + width / 2, (y - view.y) * view.k + height / 2];
  const ground = (px, py) => [(px - width / 2) / view.k + view.x, (py - height / 2) / view.k + view.y];
  function limit(v) {
    const k = Math.max(homeScale * .85, Math.min(CLOSEST, v.k));
    return { k, x: Math.max(EDGE[0], Math.min(EDGE[2], v.x)), y: Math.max(EDGE[1], Math.min(EDGE[3], v.y)) };
  }
  function fit(box, least) {
    const left = side(), pad = small.matches ? 18 : 48, w = Math.max(box[2] - box[0], least || 0), h = Math.max(box[3] - box[1], (least || 0) * .6);
    const k = Math.min(CLOSEST, (width - left - pad * 2) / w, (height - pad * 2) / h);
    return { k, x: (box[0] + box[2]) / 2 - left / 2 / k, y: (box[1] + box[3]) / 2 };
  }
  function paint() { if (!waiting) waiting = requestAnimationFrame(() => { waiting = 0; draw(); }); }
  function fly(to, glow) { // move to a view; glow is how far the territory's light travels on the way
    cancelAnimationFrame(flight);
    const from = view, began = performance.now(), end = limit(to);
    const at = (t) => {
      const e = t < .5 ? 4 * t * t * t : 1 - Math.pow(2 - 2 * t, 3) / 2;
      const k = from.k * Math.pow(end.k / from.k, e), s = Math.abs(end.k - from.k) < 1e-6 ? e : (1 / from.k - 1 / k) / (1 / from.k - 1 / end.k);
      view = { k, x: from.x + (end.x - from.x) * s, y: from.y + (end.y - from.y) * s };
      if (glow) reach = t < 1 ? glow * Math.max(0, t * 1.4 - .4) : Infinity;
      draw();
    };
    if (calm.matches || document.hidden) return at(1);
    const step = (now) => { const t = Math.min(1, Math.max(0, now - began) / (glow ? 1000 : 380)); at(t); if (t < 1) flight = requestAnimationFrame(step); };
    flight = requestAnimationFrame(step);
  }
  function zoom(by, px, py, now) { // keeps the point under the cursor still
    const [x, y] = ground(px, py), k = limit({ ...view, k: view.k * by }).k;
    const to = { k, x: x - (px - width / 2) / k, y: y - (py - height / 2) / k };
    if (now) { cancelAnimationFrame(flight); reach = Infinity; view = limit(to); paint(); } else fly(to);
  }
  const middle = () => [(width + side()) / 2, height / 2];

  /* ---- Drawing ---- */
  const COLOR = { water: '#c9dde8', abroad: '#e9eaeb', land: '#fbfbfb', gap: '#dcdee0', county: '#d6d8da', state: '#8d9093', road: '#dfe1e3', highway: '#bfc5ca', city: '#26282a' };
  const TINTS = [.3, .16, .42];
  function draw() {
    if (!width) return;
    const c = pen, k = view.k, dots = canvas.width / width, near = k / homeScale;
    const [x0, y0] = ground(0, 0), [x1, y1] = ground(width, height);
    const seen = ({ box }) => box[0] <= x1 && box[2] >= x0 && box[1] <= y1 && box[3] >= y0;
    const stroke = (list, color, size) => { c.strokeStyle = color; c.lineWidth = size / k; list.forEach((s) => { if (seen(s)) c.stroke(s.path); }); };
    const fill = (list, color) => { c.fillStyle = color; list.forEach((s) => { if (seen(s)) c.fill(s.path); }); };
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.fillStyle = COLOR.water;
    c.fillRect(0, 0, canvas.width, canvas.height);
    c.setTransform(dots * k, 0, 0, dots * k, dots * (width / 2 - view.x * k), dots * (height / 2 - view.y * k));
    c.lineJoin = c.lineCap = 'round';
    fill(land, COLOR.abroad);
    c.fillStyle = COLOR.water;
    INSETS.forEach(([a, b, e, d]) => c.fillRect(a, b, e - a, d - b));
    const all = [...states.values()];
    fill(all.map((s) => s.shape), COLOR.land);
    fill(all.filter((s) => s.gaps).map((s) => s.gaps), COLOR.gap);
    if (k > 2.6) stroke(all.map((s) => s.lines), COLOR.county, Math.min(1, k / 5));
    if (k > 2.6) stroke(roads, COLOR.road, Math.min(3, k * .35));
    stroke(highways, COLOR.highway, Math.min(4.5, .5 + k * .42));
    fill(lakes, COLOR.water);
    stroke([coast], '#a9bfcb', .8);
    stroke([stateLines], COLOR.state, Math.min(1.6, .5 + k * .3));

    if (lit.length) {
      c.save();
      const from = spot || litState && litState.middle || boxMiddle(boxOf(lit.flatMap((rep) => rep.found)));
      if (reach < Infinity) { c.beginPath(); c.arc(from[0], from[1], reach, 0, 7); c.clip(); }
      lit.forEach((rep, i) => { c.fillStyle = `rgba(0, 121, 193, ${TINTS[i % 3]})`; c.fill(rep.territory.fill); });
      c.strokeStyle = '#0079c1';
      c.lineWidth = 2.6 / k;
      lit.forEach((rep) => c.stroke(rep.territory.edge.path));
      c.restore();
    }
    if (over) {
      const s = over.county || over.state;
      s.shape = s.shape || trace(s.rings, true);
      c.fillStyle = 'rgba(0, 121, 193, .12)';
      c.fill(s.shape.path);
      stroke([s.shape], '#0079c1', 1.6);
    }
    c.strokeStyle = '#93a9b5';
    c.lineWidth = 1 / k;
    INSETS.forEach(([a, b, e, d]) => c.strokeRect(a, b, e - a, d - b));

    /* Names, most important first, skipping any that would overlap */
    c.setTransform(dots, 0, 0, dots, 0, 0);
    const taken = [];
    const room = (a, b, w, h) => {
      if (a + w < 0 || b + h < 0 || a > width || b > height || taken.some((t) => a < t[2] && a + w > t[0] && b < t[3] && b + h > t[1])) return false;
      taken.push([a - 3, b - 2, a + w + 3, b + h + 2]);
      return true;
    };
    const say = (text, x, y, color) => { c.strokeStyle = 'rgba(255, 255, 255, .9)'; c.lineWidth = 3; c.strokeText(text, x, y); c.fillStyle = color; c.fillText(text, x, y); };
    pins();
    reps.forEach((rep) => { if (rep.pin) { const [x, y] = screen(rep.point[0], rep.point[1]); taken.push([x - 11, y - 34, x + 11, y - 11]); } });
    c.textBaseline = 'middle';
    c.textAlign = 'center';
    if (near < 7) {
      const size = Math.min(17, 9 + near * 2.2) * (width < 600 ? .85 : 1);
      c.font = `600 ${size}px Montserrat, Arial, sans-serif`;
      all.forEach((s) => {
        if (AT_HOME.has(s.id) && k < 2.4) return;
        const at = LABEL[s.id] || boxMiddle(s.box), [x, y] = screen(at[0], at[1]);
        const name = k < 1.15 ? CODES[s.name] : s.name, w = c.measureText(name).width;
        if (room(x - w / 2, y - size / 2, w, size)) say(name, x, y, '#6b6e71');
      });
    }
    if (k > 3.2) {
      c.font = '600 10.5px Montserrat, Arial, sans-serif';
      shields.forEach(({ name, x, y }) => {
        const [a, b] = screen(x, y), w = c.measureText(name).width + 9;
        if (!room(a - w / 2, b - 8, w, 16)) return;
        c.fillStyle = '#fff'; c.strokeStyle = '#7f868c'; c.lineWidth = 1;
        c.beginPath(); c.rect(a - w / 2, b - 8, w, 16); c.fill(); c.stroke();
        c.fillStyle = '#4b4f53'; c.fillText(name, a, b + .5);
      });
    }
    c.textAlign = 'left';
    const level = 3.2 + Math.log2(Math.max(1, k)) * 1.55 - (width < 600 ? .6 : 0);
    cities.forEach(({ name, x, y, from }) => {
      if (from > level) return;
      const [a, b] = screen(x, y), size = from < 4.1 ? 13 : 12;
      c.font = `${from < 4.1 ? 700 : 500} ${size}px Montserrat, Arial, sans-serif`;
      const w = c.measureText(name).width;
      if (a + w + 9 > width || !room(a - 3, b - size / 2 - 1, w + 11, size + 2)) return;
      c.beginPath(); c.arc(a, b, 2.6, 0, 7); c.fillStyle = '#fff'; c.fill(); c.strokeStyle = COLOR.city; c.lineWidth = 1.6; c.stroke();
      say(name, a + 7, b + .5, COLOR.city);
    });
  }
  const boxMiddle = (b) => [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2];

  /* ---- Pins: one for each rep's office, and one for the project ---- */
  function pin(className) {
    const svg = document.createElementNS(SVG, 'svg'), path = document.createElementNS(SVG, 'path'), hole = document.createElementNS(SVG, 'circle');
    svg.setAttribute('viewBox', '0 0 28 38');
    path.setAttribute('d', 'M14 1C6.8 1 1 6.7 1 13.8 1 23 14 37 14 37s13-14 13-23.2C27 6.7 21.2 1 14 1Z');
    ['cx', 'cy', 'r'].forEach((name, i) => hole.setAttribute(name, [14, 14, 5][i]));
    svg.append(path, hole);
    const node = element('button', '', className);
    node.type = 'button';
    node.tabIndex = -1; // the list under the map has a button for every rep
    node.append(svg);
    $('map-pins').append(node);
    return node;
  }
  reps.filter((rep) => rep.point).forEach((rep) => {
    rep.pin = pin('map-pin');
    rep.pin.setAttribute('aria-label', rep.company + ' office');
    rep.pin.append(element('span', rep.company));
    rep.pin.addEventListener('click', () => { box.value = ''; showRep(rep); });
  });
  const projectPin = pin('map-pin map-project');
  projectPin.setAttribute('aria-label', 'Your project');
  function pins() {
    const put = (node, at) => {
      const [x, y] = screen(at[0], at[1]);
      node.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
    };
    reps.forEach((rep) => { if (rep.pin) put(rep.pin, rep.point); });
    projectPin.hidden = !spot;
    if (spot) put(projectPin, spot);
  }

  function light(chosen, state, county, point) {
    const list = [...new Set(chosen.flatMap((rep) => rep.found))];
    lit = chosen.filter((rep) => rep.territory);
    litState = state ? { id: state.id, middle: boxMiddle(state.box) } : null;
    spot = county ? point || boxMiddle(county.box) : null;
    over = null;
    tip.hidden = true;
    clear();
    reps.forEach((rep) => { if (rep.pin) { rep.pin.classList.toggle('on', chosen.includes(rep)); rep.pin.classList.toggle('off', !!chosen.length && !chosen.includes(rep)); } });
    $('map-back').hidden = !state && !list.length;
    if (!state && !list.length) return fly(fit(HOME));
    const all = list.length ? boxOf(list) : state.box, from = spot || (state ? litState.middle : boxMiddle(all));
    const glow = Math.max(...[[0, 1], [2, 1], [0, 3], [2, 3]].map(([x, y]) => Math.hypot(all[x] - from[0], all[y] - from[1]))) + 5;
    if (list.length && !calm.matches) reach = 0;
    fly(fit(state ? state.box : all, 40), glow);
  }

  /* ---- Drag, zoom, pinch and click ---- */
  const tip = $('map-tip'), fingers = new Map();
  let held = null, spread = 0, moved = false;
  const spotOf = (event) => { const b = frame.getBoundingClientRect(); return [event.clientX - b.left, event.clientY - b.top]; };
  function countyAtPoint(x, y) {
    return [...counties.values()].find((c) => x >= c.box[0] && x <= c.box[2] && y >= c.box[1] && y <= c.box[3] && c.rings.reduce((inside, r) => {
      for (let i = 0, j = r.length - 1; i < r.length; j = i++) if ((r[i][1] > y) !== (r[j][1] > y) && x < (r[j][0] - r[i][0]) * (y - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]) inside = !inside;
      return inside;
    }, false));
  }
  function under(event) { // a state from far away, a county once closer
    const [x, y] = ground(...spotOf(event)), county = countyAtPoint(x, y);
    if (!county) return null;
    const state = stateOf(county);
    return view.k / homeScale > 1.9 || litState && litState.id === state.id ? { county, point: [x, y] } : { state };
  }
  const pinch = () => { const [a, b] = [...fingers.values()]; return { gap: Math.hypot(a[0] - b[0], a[1] - b[1]), at: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2] }; };
  canvas.addEventListener('pointerdown', (event) => {
    if (event.button) return;
    canvas.setPointerCapture(event.pointerId);
    fingers.set(event.pointerId, spotOf(event));
    held = spotOf(event);
    if (fingers.size === 1) moved = false;
    else { moved = true; const p = pinch(); spread = p.gap; held = p.at; }
  });
  canvas.addEventListener('pointermove', (event) => {
    if (!fingers.has(event.pointerId)) return hover(event);
    fingers.set(event.pointerId, spotOf(event));
    const p = fingers.size > 1 ? pinch() : { at: spotOf(event) };
    if (!moved && Math.hypot(p.at[0] - held[0], p.at[1] - held[1]) < 5) return;
    if (!moved) { moved = true; hover(); frame.classList.add('dragging'); }
    cancelAnimationFrame(flight);
    reach = Infinity;
    view = limit({ k: view.k, x: view.x - (p.at[0] - held[0]) / view.k, y: view.y - (p.at[1] - held[1]) / view.k });
    held = p.at;
    if (p.gap) { zoom(p.gap / spread, p.at[0], p.at[1], true); spread = p.gap; }
    paint();
  });
  function release(event) {
    if (!fingers.delete(event.pointerId)) return;
    if (fingers.size) { held = [...fingers.values()][0]; return; }
    frame.classList.remove('dragging');
    if (moved || event.type === 'pointercancel') return;
    const on = under(event);
    if (!on) return;
    box.value = '';
    if (on.county) showCounty(on.county, '', null, on.point); else showRegion(on.state.name);
  }
  canvas.addEventListener('pointerup', release);
  canvas.addEventListener('pointercancel', release);
  function hover(event) {
    const on = event && event.pointerType === 'mouse' ? under(event) : null, was = over && (over.county || over.state), is = on && (on.county || on.state);
    over = on;
    if (was !== is) paint();
    tip.hidden = !on;
    if (!on) return;
    const who = on.county ? byCounty.get(on.county.id) || [] : repsIn(on.state.name);
    if (was !== is) tip.replaceChildren(on.county ? countyName(on.county) : on.state.name,
      element('span', !who.length ? 'No rep listed. Call XtraLight.' : who.length > 2 ? who.length + ' reps' : who.map((r) => r.company).join(' and ')));
    const [x, y] = spotOf(event);
    tip.style.transform = `translate(${Math.max(8, Math.min(x + 16, width - tip.offsetWidth - 8))}px, ${y + 24 + tip.offsetHeight > height ? y - tip.offsetHeight - 12 : y + 20}px)`;
  }
  canvas.addEventListener('pointerleave', () => hover());

  let scrolled = 0; // a wheel that is scrolling the page keeps scrolling it
  window.addEventListener('scroll', () => { scrolled = performance.now(); }, { passive: true });
  frame.addEventListener('wheel', (event) => {
    const out = event.deltaY > 0;
    if (!event.ctrlKey && (performance.now() - scrolled < 300 || out && view.k <= homeScale * 1.001)) return;
    event.preventDefault();
    const size = event.deltaY * (event.deltaMode === 1 ? 20 : 1);
    zoom(Math.max(.6, Math.min(1.7, Math.exp(-size * (event.ctrlKey ? .01 : .0022)))), ...spotOf(event), true);
    if (out && view.k < homeScale && !event.ctrlKey) { view = { ...view, k: homeScale }; paint(); }
    hover();
  }, { passive: false });
  $('zoom-in').addEventListener('click', () => zoom(1.8, ...middle()));
  $('zoom-out').addEventListener('click', () => zoom(1 / 1.8, ...middle()));
  frame.addEventListener('keydown', (event) => {
    if (event.target !== frame) return;
    const way = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[event.key];
    if (way) fly({ k: view.k, x: view.x + way[0] * 120 / view.k, y: view.y + way[1] * 120 / view.k });
    else if (event.key === '+' || event.key === '=') zoom(1.8, ...middle());
    else if (event.key === '-') zoom(1 / 1.8, ...middle());
    else return;
    event.preventDefault();
  });
  function size() {
    const before = width, was = homeScale;
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    const dots = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = width * dots;
    canvas.height = height * dots;
    homeScale = fit(HOME).k;
    if (!before) view = limit(fit(HOME));
    else if (width !== before) view = lit.length || litState ? limit(view) : fit(HOME);
    draw();
  }
  new ResizeObserver(size).observe(canvas);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(paint);

  /* ---- Answers ---- */
  const answer = $('rep-results'), status = $('rep-status'), region = $('region'), box = $('place');
  const ICON = {
    Call: 'M6.6 2.5 9.5 3l1.3 4-2 1.9a13 13 0 0 0 6.3 6.3l1.9-2 4 1.3.5 2.9c-.3 2.3-1.8 4.1-4 4.1C9.6 21.5 2.5 14.4 2.5 6.5c0-2.2 1.8-3.7 4.1-4Z',
    Email: 'M2.5 5h19v14h-19zM2.5 6l9.5 7.5L21.5 6',
    Directions: 'M12 1.8 22.2 12 12 22.2 1.8 12zM8.5 15v-4h6M12.2 8l3 3-3 3',
    Website: 'M12 2.5a9.5 9.5 0 1 0 0 19 9.5 9.5 0 0 0 0-19ZM2.5 12h19M12 2.5c5.5 6 5.5 13 0 19-5.5-6-5.5-13 0-19Z'
  };
  function action(name, href) {
    const node = link('', href, 'rep-action'), svg = document.createElementNS(SVG, 'svg'), path = document.createElementNS(SVG, 'path');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    path.setAttribute('d', ICON[name]);
    svg.append(path);
    node.append(svg, element('span', name));
    if (/^http/.test(href)) { node.target = '_blank'; node.rel = 'noopener'; }
    return node;
  }
  function row(list, name, ...value) {
    const group = element('div'), detail = element('dd');
    detail.append(...value);
    group.append(element('dt', name), detail);
    list.append(group);
  }
  const dial = (phone) => 'tel:+1' + phone.replace(/\D/g, '');
  function card(rep, place) {
    const node = element('article', '', 'rep-card'), buttons = element('div', '', 'rep-actions'), list = element('dl', '', 'specs');
    const mail = rep.email && 'mailto:' + rep.email + '?subject=' + encodeURIComponent('XtraLight project in ' + place);
    const visit = rep.address && !/^PO Box/i.test(rep.address);
    node.append(element('h3', rep.company));
    if (rep.name) node.append(element('p', rep.name));
    if (!rep.phone && !rep.email) node.append(element('p', 'XtraLight will put you in touch.'));
    buttons.append(action('Call', dial(rep.phone || MAIN_PHONE)));
    if (mail) buttons.append(action('Email', mail));
    if (visit) buttons.append(action('Directions', 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(rep.address)));
    if (rep.web) buttons.append(action('Website', 'https://' + rep.web));
    node.append(buttons);
    row(list, 'Covers', rep.area);
    row(list, 'Phone', link(rep.phone || MAIN_PHONE, dial(rep.phone || MAIN_PHONE)));
    if (mail) row(list, 'Email', link(rep.email, mail));
    if (rep.address) row(list, visit ? 'Office' : 'Mail', rep.address);
    node.append(list);
    return node;
  }
  function heading(place, message) {
    answer.replaceChildren(element('h2', place));
    $('finder-result').scrollTop = 0;
    status.textContent = place + '. ' + message;
    answer.append(element('p', message));
  }
  function nobody(place) {
    heading(place, 'No local rep is listed here yet. XtraLight will help you directly.');
    const node = element('div', '', 'rep-card'), buttons = element('div', '', 'button-row');
    buttons.append(link('Call ' + MAIN_PHONE, dial(MAIN_PHONE), 'button'), link('Send a message', 'contact.html', 'button button-outline'));
    node.append(element('h3', 'XtraLight, Houston'), buttons);
    answer.append(node);
  }
  function remember(query) {
    try { history.replaceState(null, '', query ? '?' + new URLSearchParams(query) : location.pathname); } catch (error) { /* opened from a file */ }
  }
  function intoView() { // on a phone, bring the map and the answer up under the search
    if (small.matches) frame.scrollIntoView({ block: 'start', behavior: calm.matches ? 'auto' : 'smooth' });
  }
  function showCounty(county, label, query, point) {
    const state = stateOf(county), who = byCounty.get(county.id) || [];
    const place = countyName(county) + (state.name === county.name ? '' : ', ' + state.name);
    region.value = state.name;
    if (who.length) {
      heading(label || place, (label ? place + '. ' : '') + (who.length === 1 ? 'This is your rep.' : who.length + ' reps are listed here.'));
      answer.append(...who.map((rep) => card(rep, place)));
    } else nobody(label ? label + ', ' + place : place);
    light(who, state, county, point);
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
    heading(rep.company, 'Their territory is on the map.');
    answer.append(card(rep, rep.area));
    answer.firstChild.remove();
    answer.firstChild.textContent = rep.territory ? 'Their territory is on the map.' : 'Their territory is not on this map.';
    region.value = '';
    light([rep]);
    remember();
    intoView();
  }
  function reset() {
    answer.replaceChildren();
    status.textContent = '';
    region.value = box.value = '';
    $('place-clear').hidden = true;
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
  function clear() { $('place-clear').hidden = !box.value; }
  function choose(choice) {
    box.value = choice.label;
    clear();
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
  $('place-clear').addEventListener('click', () => { reset(); help.textContent = ''; box.focus({ preventScroll: true }); });
  box.addEventListener('input', () => {
    clear();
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
  window.XtraLightCountyAt = (lon, lat) => (countyAtPoint(...project(lon, lat)) || {}).id; // used by the tests
  const locate = $('locate'), policy = document.permissionsPolicy || document.featurePolicy;
  if (navigator.geolocation && window.isSecureContext && !(policy && !policy.allowsFeature('geolocation'))) {
    locate.hidden = false;
    locate.addEventListener('click', () => {
      help.textContent = 'Finding your county…';
      navigator.geolocation.getCurrentPosition(({ coords }) => {
        const at = project(coords.longitude, coords.latitude), county = countyAtPoint(...at);
        help.textContent = county ? '' : 'That location is outside the map. Choose a state or province instead.';
        if (county) { box.value = ''; showCounty(county, '', null, at); }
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
  size();
  const asked = new URLSearchParams(window.location.search), zip = asked.get('zip');
  if (zip) { box.value = zip; ready(() => find(zip, true)); }
  else if (counties.has(asked.get('county'))) showCounty(counties.get(asked.get('county')));
  else if ([...region.options].some((o) => o.value && o.value === asked.get('region'))) showRegion(asked.get('region'));
}());
