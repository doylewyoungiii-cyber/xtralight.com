/* Catalog number builder and light distribution plot for the product pages made from data.
   Needs product.js. The plot also needs the product's file in light-data/. */
(function () {
  'use strict';

  const { format, keepOne, cordCode, showCord, initSchedule } = window.XtraLight;
  const byId = (id) => document.getElementById(id);

  function initBuilder(form) {
    const fieldsets = [...form.querySelectorAll('fieldset')];
    const limits = JSON.parse(form.dataset.limits);
    const oneOf = JSON.parse(form.dataset.oneOf);
    const needs = JSON.parse(form.dataset.needs);
    const hasCord = form.querySelector('[data-cord]') !== null;

    const chosen = (name) => new FormData(form).getAll(name);

    // Each limit is [group, codes, other group, codes that are then unavailable].
    function applyLimits() {
      for (const { name, elements } of fieldsets) {
        const blocked = limits
          .filter(([group, codes, target]) => target === name && chosen(group).some((code) => codes.includes(code)))
          .flatMap(([, , , unavailable]) => unavailable);
        const inputs = [...elements];
        for (const input of inputs) {
          input.disabled = blocked.includes(input.value);
          if (input.disabled && input.type === 'checkbox') input.checked = false;
        }
        if (inputs[0].type === 'radio' && !inputs.some((input) => input.checked && !input.disabled)) {
          inputs.find((input) => !input.disabled).checked = true;
        }
      }
    }

    // Each need is [group, codes, other group, code that has to be ordered with them].
    function applyNeeds() {
      for (const [group, codes, target, code] of needs) {
        if (chosen(group).some((value) => codes.includes(value))) {
          form.querySelector('input[name="' + target + '"][value="' + code + '"]').checked = true;
        }
      }
    }

    function catalogNumber() {
      return fieldsets.reduce((number, { name, dataset }) => number +
        chosen(name).filter(Boolean).map((code) => dataset.joiner + (/^C?XX$/.test(code) ? cordCode(form, code) : code)).join(''), form.dataset.series);
    }

    function update() {
      applyNeeds();
      applyLimits();
      if (hasCord) showCord(form);
      byId('catalog-number').textContent = catalogNumber();
    }

    // Controls are one per luminaire. Other options that cannot be combined are in data-one-of.
    const sets = [...oneOf, ...fieldsets.filter((group) => 'one' in group.dataset)
      .map((group) => [...group.elements].map((input) => input.value))];

    // Shows the plot for the published file closest to the catalog number: same series and size,
    // then lumen package, then as many of the other codes as match.
    function matchPlot() {
      const picker = byId('plot-picker');
      if (!picker) return;
      const want = catalogNumber().split('-');
      let best = -1;
      let bestScore = 0;
      [...picker.options].forEach((option, index) => {
        const have = option.text.split('-');
        if (have[0] !== want[0]) return;
        const score = 1 + (have[1] === want[1] ? 10 : 0) + have.slice(2).filter((code) => want.includes(code)).length;
        if (score > bestScore) { best = index; bestScore = score; }
      });
      if (best >= 0 && bestScore > 10 && picker.selectedIndex !== best) {
        picker.selectedIndex = best;
        picker.dispatchEvent(new Event('change'));
      }
    }

    form.addEventListener('change', (event) => { keepOne(form, sets, event); update(); matchPlot(); });
    if (hasCord) form.querySelector('[data-cord]').addEventListener('input', update);
    initSchedule(form, catalogNumber);
    update();
    matchPlot();
  }

  // Rounds up to a clean number for the plot's outer ring.
  function outerRing(peak) {
    const unit = 10 ** Math.floor(Math.log10(peak));
    return [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].map((step) => step * unit).find((value) => value >= peak);
  }

  function initPlot(picker, plots) {
    const DOWN = { x: 280, y: 24, radius: 210 };
    const FULL = { x: 280, y: 160, radius: 140 };

    // Joins two half planes into one closed curve. Values run every 5 degrees from straight down.
    function curve(right, left, axis, { x, y, radius }) {
      const point = (side) => (candela, index) => {
        const angle = index * 5 * Math.PI / 180;
        const length = candela / axis * radius;
        return (x + side * length * Math.sin(angle)).toFixed(1) + ' ' + (y + length * Math.cos(angle)).toFixed(1);
      };
      return 'M' + right.map(point(1)).reverse().concat(left.map(point(-1)).slice(1)).join('L') + 'Z';
    }

    function basis(plot) {
      if (plot.report) return 'Test report ' + plot.report;
      return plot.extrapolated ? 'Scaled from a tested model' : 'Not stated in the file';
    }

    function show() {
      const plot = plots[picker.value];
      const [at0, at180, at90, at270] = plot.curves;
      const uplight = at0.length > 19;
      const frame = uplight ? FULL : DOWN;
      const axis = outerRing(plot.peak);
      // Roadway optics peak between the two standard planes, so the plane through the peak is drawn too.
      const peakPlane = plot.peakCurves ? plot.peakCurves : null;
      const offPlane = Math.max(...plot.curves.flat()) < plot.peak * 0.95;
      byId('plane-peak').setAttribute('d', peakPlane ? curve(peakPlane[0], peakPlane[1], axis, frame) : '');
      byId('polar-plot').classList.toggle('has-peak-plane', peakPlane !== null);
      byId('legend-peak').hidden = peakPlane === null;
      if (peakPlane) byId('legend-peak').textContent = format(plot.peakPlane) + '° to ' + format(plot.peakPlane + 180) + '° plane, through the peak';
      byId('grid-down').toggleAttribute('hidden', uplight);
      byId('grid-full').toggleAttribute('hidden', !uplight);
      byId('plane-0').setAttribute('d', curve(at0, at180, axis, frame));
      byId('plane-90').setAttribute('d', curve(at90, at270, axis, frame));
      byId('axis-label').textContent = format(axis) + ' cd';
      byId('plot-lumens').textContent = format(plot.lumens) + ' lm';
      byId('plot-watts').textContent = plot.watts ? format(plot.watts) + ' W' : 'Ask your rep';
      byId('plot-peak').textContent = format(plot.peak) + ' cd at ' + format(plot.peakAngle) + '° from straight down' +
        (peakPlane ? ', in the ' + format(plot.peakPlane) + '° plane' : offPlane ? ', between the two planes drawn' : '');
      byId('plot-basis').textContent = basis(plot);
      byId('plot-file').href = plot.file.startsWith('http') ? plot.file : 'https://www.xtralight.com/wp-content/uploads/' + plot.file;
      byId('plot-file').textContent = plot.file.toLowerCase().endsWith('.zip') ? 'Download all IES files (ZIP)' : 'Download this IES file';
    }

    picker.append(...plots.map((plot, index) => new Option(plot.name, index)));
    picker.addEventListener('change', show);
    show();
  }

  if (byId('plot-picker')) initPlot(byId('plot-picker'), window.XtraLightPlots);
  if (byId('configurator')) initBuilder(byId('configurator'));
})();
