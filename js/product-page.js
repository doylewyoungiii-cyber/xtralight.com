/* Catalog number builder and light distribution plot for the product pages made from data.
   Needs product.js. The plot also needs the product's file in light-data/. */
(function () {
  'use strict';

  const { format, initSchedule } = window.XtraLight;
  const byId = (id) => document.getElementById(id);

  function initBuilder(form) {
    const fieldsets = [...form.querySelectorAll('fieldset')];
    const limits = JSON.parse(form.dataset.limits);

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

    function catalogNumber() {
      return fieldsets.reduce((number, { name, dataset }) => number +
        chosen(name).filter(Boolean).map((code) => dataset.joiner + code).join(''), form.dataset.series);
    }

    function update() {
      applyLimits();
      byId('catalog-number').textContent = catalogNumber();
    }

    form.addEventListener('change', update);
    initSchedule(form, catalogNumber);
    update();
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
      byId('grid-down').toggleAttribute('hidden', uplight);
      byId('grid-full').toggleAttribute('hidden', !uplight);
      byId('plane-0').setAttribute('d', curve(at0, at180, axis, frame));
      byId('plane-90').setAttribute('d', curve(at90, at270, axis, frame));
      byId('axis-label').textContent = format(axis) + ' cd';
      byId('plot-lumens').textContent = format(plot.lumens) + ' lm';
      byId('plot-watts').textContent = plot.watts ? format(plot.watts) + ' W' : 'Ask your rep';
      byId('plot-peak').textContent = format(plot.peak) + ' cd at ' + format(plot.peakAngle) + '°';
      byId('plot-basis').textContent = basis(plot);
      byId('plot-file').href = plot.file.startsWith('http') ? plot.file : 'https://www.xtralight.com/wp-content/uploads/' + plot.file;
      byId('plot-file').textContent = plot.file.toLowerCase().endsWith('.zip') ? 'Download all IES files (ZIP)' : 'Download this IES file';
    }

    picker.append(...plots.map((plot, index) => new Option(plot.name, index)));
    picker.addEventListener('change', show);
    show();
  }

  if (byId('configurator')) initBuilder(byId('configurator'));
  if (byId('plot-picker')) initPlot(byId('plot-picker'), window.XtraLightPlots);
})();
