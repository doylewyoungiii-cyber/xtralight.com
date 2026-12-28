/* VIGOR Vandal Resistant Troffer (VVRT) configurator, photometric plot and
   performance table. Needs product.js.
   Lumens, watts and efficacy come from the spec sheet, Rev. 091026, at 4000K.
   Candela values come from the published VFT IES files. */
(function () {
  'use strict';

  const { format, polarPath, limitChoices, initSchedule } = window.XtraLight;

  const SIZES = { '14': '1×4', '22': '2×2', '24': '2×4' };
  const LENSES = { CN: 'Convex', CD: 'Cloud', FL: 'Flat' };

  // Keyed by size, then lumen package.
  const FORMED = ['CN', 'CD'];
  const PERFORMANCE = {
    '14': {
      '2000L': { lumens: 2194, watts: 17.9, efficacy: 123, lenses: FORMED },
      '3000L': { lumens: 2938, watts: 23.9, efficacy: 123, lenses: FORMED }
    },
    '22': {
      '2000L': { lumens: 2194, watts: 17.9, efficacy: 123, lenses: FORMED },
      '3000L': { lumens: 2938, watts: 23.9, efficacy: 123, lenses: FORMED }
    },
    '24': {
      '3000L': { lumens: 3408, watts: 25.9, efficacy: 132, lenses: FORMED },
      '4000L': { lumens: 4260, watts: 32.3, efficacy: 132, lenses: FORMED },
      '5000L': { lumens: 4742, watts: 35.8, efficacy: 132, lenses: FORMED },
      '7000L': { lumens: 6837, watts: 51.6, efficacy: 132, lenses: FORMED },
      '10000L': { lumens: 10949, watts: 90.4, efficacy: 121, lenses: ['FL'] },
      '14000L': { lumens: 13441, watts: 113, efficacy: 119, lenses: ['FL'] }
    }
  };

  // Candela every 5 degrees from straight down (0) to horizontal (90).
  // axis is the value of the plot's outer ring.
  const PHOTOMETRY = {
    '22-2000L': {
      ies: 'VFT22-2000L-40K-DIM.ies', axis: 800,
      plane0: [757, 751, 736, 713, 683, 647, 607, 564, 517, 469, 419, 367, 315, 259, 207, 154, 103, 62, 39],
      plane90: [757, 752, 738, 717, 688, 654, 615, 574, 528, 480, 429, 378, 325, 269, 216, 160, 108, 64, 40]
    },
    '22-3000L': {
      ies: 'VFT22-3000L-40K-DIM.ies', axis: 1050,
      plane0: [1015, 1008, 987, 957, 916, 869, 815, 755, 693, 629, 562, 493, 422, 350, 277, 206, 138, 82, 53],
      plane90: [1015, 1009, 990, 962, 923, 878, 826, 769, 708, 644, 576, 506, 434, 360, 287, 214, 144, 85, 54]
    },
    '24-3000L': {
      ies: 'VFT24-3000L-4000K-DIM.ies', axis: 1250,
      plane0: [1218, 1205, 1181, 1144, 1095, 1037, 970, 895, 817, 735, 652, 565, 476, 388, 298, 211, 128, 62, 31],
      plane90: [1218, 1211, 1188, 1152, 1105, 1049, 985, 914, 841, 763, 682, 598, 512, 424, 336, 249, 167, 100, 66]
    },
    '24-4000L': {
      ies: 'VFT24-4000L-4000K-DIM.ies', axis: 1600,
      plane0: [1521, 1505, 1476, 1430, 1369, 1296, 1213, 1122, 1022, 920, 814, 706, 595, 484, 375, 265, 162, 78, 39],
      plane90: [1521, 1513, 1484, 1440, 1381, 1310, 1231, 1146, 1052, 954, 852, 746, 638, 530, 419, 310, 211, 126, 83]
    },
    '24-5000L': {
      ies: 'VFT24-5000L-4000K-DIM.ies', axis: 1750,
      plane0: [1694, 1675, 1643, 1591, 1524, 1443, 1352, 1248, 1140, 1024, 905, 785, 663, 539, 415, 292, 178, 87, 43],
      plane90: [1694, 1685, 1652, 1602, 1538, 1460, 1370, 1273, 1169, 1059, 947, 830, 710, 589, 466, 345, 232, 139, 93]
    },
    '24-7000L': {
      ies: 'VFT24-7000L-4000K-DIM.ies', axis: 2500,
      plane0: [2445, 2419, 2373, 2300, 2205, 2089, 1955, 1804, 1645, 1476, 1309, 1129, 949, 765, 584, 411, 255, 134, 52],
      plane90: [2445, 2432, 2386, 2313, 2222, 2114, 1989, 1852, 1708, 1553, 1390, 1222, 1052, 872, 689, 505, 330, 189, 121]
    }
  };
  const IES_FOLDER = 'https://www.xtralight.com/wp-content/uploads/2020/06/';
  const LIBRARY_PAGE = '../resources.html?product=vigor-vandal-resistant-troffer';

  const form = document.getElementById('configurator');
  const byId = (id) => document.getElementById(id);

  function selection() {
    const data = new FormData(form);
    return {
      size: data.get('size'),
      lumens: data.get('package'),
      lens: data.get('lens'),
      cct: data.get('cct'),
      options: data.getAll('option')
    };
  }

  function catalogNumber(s) {
    return ['VVRT', s.size, s.lumens, s.cct, 'DIM', s.lens, 'WH', ...s.options].join('-');
  }

  function update() {
    limitChoices(form, 'package', Object.keys(PERFORMANCE[selection().size]));
    limitChoices(form, 'lens', PERFORMANCE[selection().size][selection().lumens].lenses);

    const s = selection();
    const item = PERFORMANCE[s.size][s.lumens];
    byId('lumens').textContent = format(item.lumens);
    byId('watts').textContent = Math.round(item.watts) + ' W';
    byId('efficacy').textContent = item.efficacy;
    byId('impact').textContent = s.lens === 'FL' ? 'IK10' : 'Not rated';
    byId('catalog-number').textContent = catalogNumber(s);
    byId('plot-shows').textContent = SIZES[s.size] + ', ' + format(parseInt(s.lumens, 10)) + ' lm';

    const photo = PHOTOMETRY[s.size + '-' + s.lumens];
    byId('plot').hidden = !photo;
    byId('no-plot').hidden = Boolean(photo);
    byId('ies-link').href = photo ? IES_FOLDER + photo.ies : LIBRARY_PAGE;
    byId('ies-name').textContent = photo ? photo.ies : 'None published for this selection';
    byId('peak').textContent = photo ? format(photo.plane0[0]) + ' cd' : 'Not published';
    byId('at-45').textContent = photo ? format(photo.plane0[9]) + ' cd' : 'Not published';
    byId('basis').textContent = photo ? 'Extrapolated from an ATA Labs test' : 'Not published';
    if (photo) {
      byId('plane-0').setAttribute('d', polarPath(photo.plane0, photo.axis));
      byId('plane-90').setAttribute('d', polarPath(photo.plane90, photo.axis));
      byId('axis-label').textContent = format(photo.axis) + ' cd';
    }
  }

  function renderTable() {
    const rows = [];
    for (const [size, packages] of Object.entries(PERFORMANCE)) {
      for (const [name, item] of Object.entries(packages)) {
        const row = document.createElement('tr');
        const head = document.createElement('th');
        head.scope = 'row';
        head.textContent = SIZES[size];
        row.append(head);
        const lenses = item.lenses.map((lens) => LENSES[lens]).join(' or ').replace(/ or (.)/, (_, letter) => ' or ' + letter.toLowerCase());
        const impact = item.lenses.includes('FL') ? 'IK10' : 'Not rated';
        for (const value of [format(parseInt(name, 10)) + ' lm', lenses, format(item.lumens), item.watts.toFixed(1), item.efficacy, impact]) {
          row.insertCell().textContent = value;
        }
        rows.push(row);
      }
    }
    byId('performance-rows').replaceChildren(...rows);
  }

  form.addEventListener('change', update);
  initSchedule(form, () => catalogNumber(selection()));
  renderTable();
  update();
})();
