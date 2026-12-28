/* Viento Flood Large (VNFL) configurator, beam plot and performance table.
   Needs product.js.
   Lumens, watts and efficacy come from the spec sheet, Rev. 050725, at 4000K.
   Beam shapes come from the published VNFL IES files. */
(function () {
  'use strict';

  const { format, polarCurve, limitChoices, initSchedule } = window.XtraLight;

  // Keyed by model, then optic: lumens, watts, lumens per watt.
  // N models are normal output. H models are high output.
  const PERFORMANCE = {
    '100N': { '15': [14286, 105.6, 135.3], '30': [14158, 105.5, 134.1], 'AS': [13191, 105.4, 125.2] },
    '150N': { '15': [19358, 139.8, 138.5], '30': [18630, 139.6, 133.5], 'AS': [17642, 139.8, 126.2] },
    '200N': { '15': [26940, 201.8, 133.5], '30': [26656, 201.8, 132.1], 'AS': [24469, 201.8, 121.3] },
    '240N': { '15': [30225, 235.4, 128.4], '30': [29906, 235.4, 127.0], 'AS': [27452, 235.4, 116.6] },
    '300N': { '15': [35375, 286.2, 123.6], '30': [35002, 285.8, 122.5], 'AS': [32130, 286.3, 112.2] },
    '100H': { 'NO': [14511, 102.9, 141.0] },
    '150H': { 'NO': [18754, 135.8, 138.1], '60': [19777, 135.8, 145.6], '90': [19886, 135.8, 146.4] },
    '200H': { 'NO': [25228, 191.3, 131.8], '60': [26550, 191.3, 138.8], '90': [27174, 191.3, 142.0] },
    '240H': { 'NO': [31357, 252.9, 124.0], '60': [33000, 252.9, 130.5], '90': [33775, 252.9, 133.5] },
    '300H': { 'NO': [34506, 281.2, 122.7], '60': [36314, 281.8, 128.9], '90': [37267, 281.8, 132.2] }
  };

  // Intensity every 2.5 degrees, in thousandths of the peak. vertical runs from
  // -90 to 90. horizontal runs from 0 to 90 and is the same on both sides.
  // Beam and field angles are horizontal x vertical, at 50% and 10% of the peak.
  const OPTICS = {
    '15': {
      name: '15° optic', beam: '15° × 15°', field: '37° × 37°', nema: '3 × 3',
      ies: 'ATAL025650VNFL-300N-50K-DIM-BZ-15-N.ies',
      vertical: [0, 0, 0, 1, 1, 1, 2, 2, 3, 4, 4, 5, 5, 6, 6, 6, 6, 7, 8, 9, 11, 13, 13, 13, 14, 16, 21, 31, 60, 105, 159, 225, 321, 453, 641, 879, 1000, 920, 731, 517, 355, 246, 176, 125, 78, 41, 24, 18, 14, 13, 13, 13, 11, 10, 8, 7, 7, 6, 6, 6, 5, 5, 5, 4, 3, 2, 2, 1, 1, 0, 0, 0, 0],
      horizontal: [1000, 909, 694, 486, 338, 241, 171, 119, 74, 38, 24, 17, 14, 13, 13, 13, 11, 10, 8, 7, 6, 6, 6, 6, 6, 5, 5, 5, 4, 3, 2, 2, 1, 1, 0, 0, 0]
    },
    '30': {
      name: '30° optic', beam: '25° × 24°', field: '50° × 50°', nema: '4 × 4',
      ies: 'ATAL025660VNFL-300N-50K-DIM-BZ-30-N.ies',
      vertical: [0, 0, 0, 1, 2, 3, 4, 4, 5, 6, 7, 8, 8, 9, 10, 11, 12, 13, 14, 16, 19, 22, 29, 38, 51, 68, 91, 120, 161, 215, 291, 404, 546, 699, 839, 938, 991, 993, 948, 845, 704, 548, 401, 288, 205, 145, 106, 78, 56, 41, 31, 23, 20, 16, 15, 13, 12, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 2, 1, 0, 0, 0],
      horizontal: [991, 966, 898, 781, 634, 484, 352, 258, 191, 137, 100, 73, 53, 39, 30, 23, 20, 16, 14, 13, 12, 11, 10, 9, 8, 8, 7, 6, 5, 5, 4, 3, 2, 1, 0, 0, 0]
    },
    '60': {
      name: '60° optic', beam: '53° × 51°', field: '91° × 92°', nema: '5 × 5',
      ies: 'ATAL028482VNFL-300H-40K-DIM-BZ-60-N.ies',
      vertical: [0, 1, 1, 4, 7, 9, 12, 16, 21, 25, 29, 39, 48, 57, 66, 76, 85, 95, 112, 130, 162, 194, 253, 315, 392, 458, 523, 619, 682, 742, 799, 855, 906, 947, 978, 995, 1000, 987, 963, 924, 878, 824, 767, 714, 653, 584, 504, 423, 346, 275, 219, 168, 141, 113, 100, 86, 78, 70, 62, 53, 45, 37, 29, 24, 18, 12, 7, 5, 4, 2, 0, 0, 0],
      horizontal: [1000, 993, 974, 942, 901, 852, 799, 744, 685, 612, 537, 460, 382, 304, 241, 183, 152, 121, 105, 88, 79, 70, 61, 54, 47, 40, 33, 28, 22, 17, 12, 9, 6, 3, 0, 0, 0]
    },
    '90': {
      name: '90° optic', beam: '87° × 87°', field: '124° × 125°', nema: '6 × 6',
      ies: 'ATAL028481VNFL-300H-40K-DIM-BZ-90-N.ies',
      vertical: [0, 1, 3, 8, 13, 19, 24, 35, 46, 56, 67, 98, 129, 160, 190, 250, 310, 370, 457, 544, 627, 710, 770, 827, 872, 912, 948, 974, 989, 997, 998, 994, 988, 981, 976, 973, 972, 973, 977, 982, 988, 994, 998, 998, 992, 978, 954, 919, 881, 843, 786, 724, 630, 536, 448, 359, 302, 245, 188, 158, 128, 98, 67, 56, 44, 32, 21, 16, 11, 6, 1, 0, 0],
      horizontal: [972, 973, 976, 980, 984, 988, 989, 993, 988, 960, 934, 899, 859, 814, 756, 695, 613, 532, 445, 358, 300, 241, 182, 153, 124, 95, 66, 56, 45, 34, 23, 18, 13, 7, 2, 1, 0]
    },
    'AS': {
      name: 'Asymmetric optic', beam: '26° × 105°', field: '83° × 142°', nema: '5 × 7',
      ies: 'ATAL025658VNFL-300N-50K-DIM-BZ-AS-N.ies',
      vertical: [0, 1, 2, 8, 14, 20, 26, 70, 114, 158, 202, 262, 322, 382, 441, 494, 546, 598, 657, 716, 771, 826, 876, 924, 964, 989, 998, 991, 983, 977, 976, 974, 975, 976, 977, 978, 976, 976, 975, 974, 973, 974, 974, 975, 980, 985, 987, 981, 960, 921, 873, 822, 772, 721, 665, 609, 558, 508, 458, 401, 344, 287, 230, 179, 129, 78, 27, 20, 14, 7, 1, 0, 0],
      horizontal: [976, 951, 884, 778, 649, 514, 392, 305, 241, 192, 161, 141, 127, 118, 114, 112, 104, 96, 87, 77, 71, 65, 59, 54, 49, 44, 39, 34, 29, 25, 20, 15, 11, 6, 2, 1, 0]
    },
    'NO': {
      name: 'No optic', beam: '109° × 112°', field: '153° × 151°', nema: '7 × 7',
      ies: 'ATAL028695VNFL-240N-40K-DIM-BZ-NO-N.ies',
      vertical: [0, 4, 7, 36, 65, 94, 123, 168, 213, 259, 304, 356, 407, 459, 510, 547, 584, 621, 651, 680, 707, 734, 761, 791, 831, 869, 903, 926, 943, 956, 965, 973, 980, 986, 990, 996, 999, 1000, 999, 996, 990, 981, 971, 959, 946, 933, 918, 899, 873, 837, 794, 748, 720, 691, 660, 629, 593, 557, 521, 470, 418, 367, 316, 258, 200, 141, 83, 63, 42, 22, 2, 1, 0],
      horizontal: [999, 998, 996, 992, 987, 981, 973, 967, 959, 935, 910, 870, 824, 774, 739, 709, 682, 656, 625, 595, 560, 525, 490, 436, 382, 329, 275, 235, 194, 154, 114, 87, 60, 33, 6, 3, 0]
    }
  };
  const IES_FOLDER = 'https://www.xtralight.com/wp-content/uploads/2019/01/';

  const form = document.getElementById('configurator');
  const byId = (id) => document.getElementById(id);

  function selection() {
    const data = new FormData(form);
    const optic = data.get('optic');
    const size = data.get('size');
    // Each optic has published data in one output series only.
    const series = PERFORMANCE['300N'][optic] ? 'N' : 'H';
    return {
      model: size + series,
      optic,
      cct: data.get('cct'),
      voltage: data.get('voltage'),
      finish: data.get('finish'),
      control: data.get('control'),
      mounting: data.get('mounting'),
      options: data.getAll('option')
    };
  }

  function catalogNumber(s) {
    return ['VNFL', s.model, s.cct, s.voltage, s.finish, s.optic, s.control, s.mounting, ...s.options].join('-');
  }

  function update() {
    const optic = new FormData(form).get('optic');
    limitChoices(form, 'size', ['100', '150', '200', '240', '300'].filter((size) =>
      PERFORMANCE[size + 'N'][optic] || PERFORMANCE[size + 'H'][optic]));
    // The terminal block is not available with the photocell receptacle.
    limitChoices(form, 'option', new FormData(form).get('control') === 'N' ? ['TB', '10Y'] : ['10Y']);

    const s = selection();
    const [lumens, watts, efficacy] = PERFORMANCE[s.model][s.optic];
    const beam = OPTICS[s.optic];
    byId('lumens').textContent = format(lumens);
    byId('watts').textContent = Math.round(watts) + ' W';
    byId('efficacy').textContent = Math.round(efficacy);
    byId('nema-type').textContent = beam.nema;
    byId('catalog-number').textContent = catalogNumber(s);
    byId('ies-link').href = IES_FOLDER + beam.ies;
    byId('ies-name').textContent = beam.ies.replace(/^ATAL\d+/, '');

    const mirrored = beam.horizontal.slice(1).reverse().concat(beam.horizontal);
    byId('plane-0').setAttribute('d', polarCurve(mirrored, 1050));
    byId('plane-90').setAttribute('d', polarCurve(beam.vertical, 1050));
    byId('beam').textContent = beam.beam;
    byId('field').textContent = beam.field;
    byId('nema-detail').textContent = beam.nema;
    byId('plot-shows').textContent = beam.name;
  }

  function renderTable() {
    const rows = [];
    for (const [model, optics] of Object.entries(PERFORMANCE)) {
      for (const [code, [lumens, watts, efficacy]] of Object.entries(optics)) {
        const row = document.createElement('tr');
        const head = document.createElement('th');
        head.scope = 'row';
        head.textContent = model;
        row.append(head);
        for (const value of [OPTICS[code].name, format(lumens), watts.toFixed(1), efficacy.toFixed(1), OPTICS[code].nema]) {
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
