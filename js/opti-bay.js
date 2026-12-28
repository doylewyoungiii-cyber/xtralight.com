/* Opti-Bay (OBL) configurator, photometric plot and performance table.
   Lumens, watts, efficacy and UGR come from the OBL spec sheet, Rev. 030426.
   Candela values come from the published OBL IES files. */
(function () {
  'use strict';

  const CCTS = ['30K', '35K', '40K', '50K'];

  // Keyed by lumen package, then shade (W = white, B = black).
  // lumens and efficacy follow the order of CCTS.
  const PERFORMANCE = {
    '13000L': {
      W: { watts: 89, ugr: 15, lumens: [12498, 12628, 13019, 13149], efficacy: [140, 142, 146, 148] },
      B: { watts: 89, ugr: 9, lumens: [10564, 10674, 11004, 11114], efficacy: [119, 120, 124, 125] }
    },
    '27000L': {
      W: { watts: 185, ugr: 16, lumens: [26112, 26384, 27200, 27472], efficacy: [141, 143, 147, 148] },
      B: { watts: 185, ugr: 11, lumens: [22071, 22300, 22990, 23220], efficacy: [119, 121, 124, 126] }
    },
    '38000L': {
      W: { watts: 264, ugr: 13, lumens: [36885, 37269, 38422, 38806], efficacy: [140, 141, 146, 147] },
      B: { watts: 264, ugr: 12, lumens: [31176, 31501, 32475, 32800], efficacy: [118, 119, 123, 124] }
    },
    '50000L': {
      W: { watts: 362, ugr: 14, lumens: [48329, 48833, 50343, 50846], efficacy: [134, 135, 139, 140] },
      B: { watts: 362, ugr: 13, lumens: [40849, 41275, 42551, 42977], efficacy: [113, 114, 118, 119] }
    }
  };

  // Candela every 5 degrees from straight down (0) to horizontal (90), at 4000K.
  // peak is the highest value in any measured plane. axis is the plot's outer ring.
  const TESTED = 'ATA Labs test';
  const RATED = 'ATA Labs test, scaled to rated output';
  const SCALED = 'Scaled from a tested model';
  const PHOTOMETRY = {
    '13000LW': {
      peak: 10019, axis: 10500, basis: TESTED,
      plane0: [9957, 9819, 9694, 9473, 9175, 8755, 8149, 6502, 3702, 691, 349, 294, 252, 208, 151, 95, 50, 20, 1],
      plane90: [9957, 9980, 9826, 9574, 9206, 8709, 7942, 4876, 1587, 395, 324, 272, 220, 159, 102, 59, 30, 10, 2]
    },
    '13000LB': {
      peak: 8775, axis: 10500, basis: SCALED,
      plane0: [8769, 8725, 8600, 8398, 8113, 7771, 7282, 5648, 3067, 205, 29, 12, 8, 6, 4, 3, 0, 0, 0],
      plane90: [8769, 8738, 8604, 8385, 8089, 7708, 7088, 4700, 1951, 63, 28, 17, 13, 9, 6, 5, 0, 0, 0]
    },
    '27000LW': {
      peak: 20624, axis: 21000, basis: RATED,
      plane0: [20621, 20471, 20184, 19712, 19046, 18154, 16882, 13155, 7443, 1138, 751, 637, 549, 452, 329, 206, 0, 0, 0],
      plane90: [20621, 20515, 20180, 19680, 18964, 17989, 16420, 10951, 4604, 873, 711, 605, 504, 372, 248, 145, 0, 0, 0]
    },
    '27000LB': {
      peak: 18333, axis: 21000, basis: RATED,
      plane0: [18322, 18229, 17968, 17546, 16951, 16235, 15214, 11800, 6409, 428, 60, 25, 18, 14, 9, 6, 0, 0, 0],
      plane90: [18322, 18255, 17975, 17517, 16899, 16103, 14809, 9819, 4075, 132, 57, 36, 28, 19, 14, 11, 0, 0, 0]
    },
    '38000LW': {
      peak: 29344, axis: 30000, basis: TESTED,
      plane0: [29301, 29039, 28673, 28050, 27129, 25991, 24226, 19394, 10933, 2397, 844, 681, 547, 408, 228, 47, 0, 0, 0],
      plane90: [29301, 29246, 28846, 28144, 27172, 25766, 23728, 15733, 6953, 989, 762, 600, 455, 259, 66, 0, 0, 0, 0]
    },
    '38000LB': {
      peak: 25897, axis: 30000, basis: SCALED,
      plane0: [25881, 25750, 25382, 24786, 23945, 22934, 21492, 16669, 9053, 604, 85, 36, 25, 19, 13, 8, 0, 0, 0],
      plane90: [25881, 25787, 25392, 24745, 23872, 22747, 20919, 13871, 5757, 186, 81, 51, 39, 26, 19, 16, 0, 0, 0]
    },
    '50000LW': {
      peak: 39757, axis: 40500, basis: TESTED,
      plane0: [39720, 39604, 38938, 37934, 36377, 34344, 30983, 21761, 10777, 1617, 1157, 913, 736, 515, 281, 55, 0, 0, 0],
      plane90: [39720, 39447, 38800, 37822, 36386, 34512, 31434, 23122, 11058, 1763, 1163, 938, 759, 557, 300, 94, 0, 0, 0]
    },
    '50000LB': {
      peak: 33931, axis: 40500, basis: SCALED,
      plane0: [33911, 33739, 33257, 32476, 31374, 30049, 28160, 21841, 11862, 792, 111, 47, 33, 25, 17, 11, 0, 0, 0],
      plane90: [33911, 33787, 33269, 32423, 31279, 29805, 27409, 18175, 7543, 244, 106, 67, 52, 34, 25, 20, 0, 0, 0]
    }
  };

  const form = document.getElementById('configurator');
  const byId = (id) => document.getElementById(id);
  const format = (value) => value.toLocaleString('en-US');
  const schedule = [];

  function selection() {
    const data = new FormData(form);
    return {
      lumens: data.get('package'),
      shade: data.get('shade'),
      cct: data.get('cct'),
      voltage: data.get('voltage'),
      finish: data.get('finish'),
      options: data.getAll('option')
    };
  }

  function catalogNumber(s) {
    return ['OBL', s.lumens, s.cct, s.voltage, '90' + s.shade, s.finish, ...s.options].join('-');
  }

  // Mirrors one plane of candela values into a closed polar curve.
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

  function update() {
    const s = selection();
    const perf = PERFORMANCE[s.lumens][s.shade];
    const photo = PHOTOMETRY[s.lumens + s.shade];
    const cct = CCTS.indexOf(s.cct);
    const shadeName = s.shade === 'B' ? 'black' : 'white';
    const photoText = 'Opti-Bay with ' + shadeName + ' glare shades';

    byId('lumens').textContent = format(perf.lumens[cct]);
    byId('watts').textContent = perf.watts + ' W';
    byId('efficacy').textContent = perf.efficacy[cct];
    byId('ugr').textContent = perf.ugr;
    byId('catalog-number').textContent = catalogNumber(s);
    byId('ies-name').textContent = 'OBL-' + s.lumens + '-40K-DIM-90' + s.shade + '.ies';

    byId('product-photo').src = '../images/opti-bay-' + shadeName + '.jpg';
    byId('product-photo').alt = photoText;
    byId('photo-caption').textContent = photoText;

    byId('plane-0').setAttribute('d', polarPath(photo.plane0, photo.axis));
    byId('plane-90').setAttribute('d', polarPath(photo.plane90, photo.axis));
    byId('axis-label').textContent = format(photo.axis) + ' cd';
    byId('peak').textContent = format(photo.peak) + ' cd';
    byId('at-45').textContent = format(photo.plane0[9]) + ' cd';
    byId('basis').textContent = photo.basis;
    byId('plot-shows').textContent = format(parseInt(s.lumens, 10)) + ' lm with ' + shadeName + ' shade';
  }

  function renderSchedule() {
    const list = byId('schedule-list');
    byId('schedule').hidden = schedule.length === 0;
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
      remove.addEventListener('click', () => { schedule.splice(index, 1); renderSchedule(); });
      item.append(label, text, remove);
      return item;
    }));
  }

  function renderTable() {
    const rows = [];
    for (const [name, shades] of Object.entries(PERFORMANCE)) {
      for (const [shade, p] of Object.entries(shades)) {
        const row = document.createElement('tr');
        const head = document.createElement('th');
        head.scope = 'row';
        head.textContent = format(parseInt(name, 10)) + ' lm';
        row.append(head);
        for (const value of [shade === 'W' ? 'White' : 'Black', p.watts, ...p.lumens.map(format), p.efficacy[2], p.ugr]) {
          row.insertCell().textContent = value;
        }
        rows.push(row);
      }
    }
    byId('performance-rows').replaceChildren(...rows);
  }

  form.addEventListener('change', update);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const number = catalogNumber(selection());
    // Types run A to Z, and a duplicate would be the same luminaire.
    if (schedule.length < 26 && !schedule.includes(number)) schedule.push(number);
    renderSchedule();
  });

  renderTable();
  update();
})();
