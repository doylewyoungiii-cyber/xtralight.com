/* Round High Bay Hazardous Location (RHB HL) configurator, photometric plot
   and performance table. Needs product.js.
   Lumens, watts, weight and CCT multipliers come from the spec sheet, Rev. 050825.
   Candela values come from the published RHB IES files, at 5000K. */
(function () {
  'use strict';

  const { format, polarPath, initSchedule } = window.XtraLight;

  const CCT_MULTIPLIER = { '30K': 0.978, '35K': 0.983, '40K': 0.982, '50K': 1 };

  // lumens and efficacy are the delivered values at 5000K.
  // candela runs every 5 degrees from straight down (0) to horizontal (90).
  // The beam is round, so one plane describes it. axis is the plot's outer ring.
  const TESTED = 'ATA Labs test';
  const PACKAGES = {
    '12000L': {
      lumens: 11459, watts: 90, efficacy: 127, weight: 15.5, ambient: '+45°C', basis: 'Extrapolated from a tested model', axis: 4500,
      candela: [4257, 4238, 4180, 4103, 3986, 3822, 3631, 3403, 3142, 2837, 2517, 2159, 1758, 1336, 895, 480, 151, 12, 0]
    },
    '18000L': {
      lumens: 17559, watts: 126, efficacy: 140, weight: 16.5, ambient: '+40°C', basis: TESTED, axis: 7500,
      candela: [6523, 6494, 6405, 6287, 6108, 5856, 5564, 5215, 4815, 4347, 3857, 3308, 2694, 2047, 1371, 735, 231, 18, 0]
    },
    '24000L': {
      lumens: 24213, watts: 184, efficacy: 132, weight: 18, ambient: '+40°C', basis: TESTED, axis: 10500,
      candela: [9007, 8961, 8846, 8683, 8438, 8104, 7703, 7240, 6661, 5995, 5295, 4537, 3699, 2778, 1863, 1018, 309, 25, 0]
    },
    '30000L': {
      lumens: 29264, watts: 237, efficacy: 124, weight: 18, ambient: '+40°C', basis: TESTED, axis: 12000,
      candela: [10884, 10832, 10681, 10484, 10197, 9786, 9302, 8746, 8058, 7255, 6396, 5479, 4490, 3385, 2275, 1213, 365, 23, 0]
    }
  };
  const IES_FOLDER = 'https://www.xtralight.com/wp-content/uploads/2022/07/';

  const form = document.getElementById('configurator');
  const byId = (id) => document.getElementById(id);
  const lumensAt = (item, cct) => Math.round(item.lumens * CCT_MULTIPLIER[cct]);

  function selection() {
    const data = new FormData(form);
    return {
      lumens: data.get('package'),
      cct: data.get('cct'),
      voltage: data.get('voltage'),
      options: data.getAll('option')
    };
  }

  function catalogNumber(s) {
    return ['RHB', s.lumens, s.cct, s.voltage, 'HL', ...s.options].join('-');
  }

  function update() {
    const s = selection();
    const item = PACKAGES[s.lumens];
    const lumens = lumensAt(item, s.cct);
    const iesName = 'RHB-' + s.lumens + '-50K-DIM.ies';

    byId('lumens').textContent = format(lumens);
    byId('watts').textContent = item.watts + ' W';
    byId('efficacy').textContent = Math.round(item.efficacy * CCT_MULTIPLIER[s.cct]);
    byId('ambient').textContent = item.ambient;
    byId('catalog-number').textContent = catalogNumber(s);
    byId('ies-link').href = IES_FOLDER + iesName;
    byId('ies-name').textContent = iesName;

    byId('plane-0').setAttribute('d', polarPath(item.candela, item.axis));
    byId('axis-label').textContent = format(item.axis) + ' cd';
    byId('peak').textContent = format(item.candela[0]) + ' cd';
    byId('at-45').textContent = format(item.candela[9]) + ' cd';
    byId('basis').textContent = item.basis;
    byId('plot-shows').textContent = format(parseInt(s.lumens, 10)) + ' lm';
  }

  function renderTable() {
    byId('performance-rows').replaceChildren(...Object.entries(PACKAGES).map(([name, item]) => {
      const row = document.createElement('tr');
      const head = document.createElement('th');
      head.scope = 'row';
      head.textContent = format(parseInt(name, 10)) + ' lm';
      row.append(head);
      const output = Object.keys(CCT_MULTIPLIER).map((cct) => format(lumensAt(item, cct)));
      for (const value of [item.watts, ...output, item.efficacy, item.weight + ' lb', item.ambient]) {
        row.insertCell().textContent = value;
      }
      return row;
    }));
  }

  form.addEventListener('change', update);
  initSchedule(form, () => catalogNumber(selection()));
  renderTable();
  update();
})();
