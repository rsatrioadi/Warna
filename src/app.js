(function () {
  'use strict';

  var STEPS = [0.8, 0.6, 0.4, 0.2]; // top-to-bottom for black; reversed use for white
  var BLACK = [0, 0, 0];
  var WHITE = [255, 255, 255];
  var GRAY = [128, 128, 128];

  var grid = document.getElementById('grid');
  var picker = document.getElementById('picker');
  var toast = document.getElementById('toast');
  var toastTimer = null;

  function hexToRgb(hex) {
    return [
      parseInt(hex.slice(1, 3), 16),
      parseInt(hex.slice(3, 5), 16),
      parseInt(hex.slice(5, 7), 16)
    ];
  }

  function rgbToHex(rgb) {
    return '#' + rgb.map(function (c) {
      return Math.max(0, Math.min(255, Math.round(c))).toString(16).padStart(2, '0');
    }).join('');
  }

  // Column-1 colors, top row first: 80..20% black, picked color, 20..80% white.
  function columnColors(base) {
    var colors = STEPS.map(function (t) { return mixbox.lerp(base, BLACK, t); });
    colors.push(base.slice());
    STEPS.slice().reverse().forEach(function (t) {
      colors.push(mixbox.lerp(base, WHITE, t));
    });
    return colors;
  }

  function render(hex) {
    var base = hexToRgb(hex);
    grid.textContent = '';

    columnColors(base).forEach(function (rowBase, row) {
      for (var col = 0; col < 5; col++) {
        var rgb = col === 0 ? rowBase : mixbox.lerp(rowBase, GRAY, col * 0.2);
        var cellHex = rgbToHex(rgb);
        var cell = document.createElement('button');
        cell.type = 'button';
        cell.className = 'cell';
        cell.style.background = cellHex;
        cell.dataset.hex = cellHex;
        cell.title = cellHex;
        if (row === 4 && col === 0) {
          cell.classList.add('cell-x');
          cell.textContent = 'x';
          cell.style.color = luminance(rgb) > 0.5 ? '#000' : '#fff';
        }
        grid.appendChild(cell);
      }
    });
  }

  function luminance(rgb) {
    return (0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2]) / 255;
  }

  function copyFallback(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      return document.execCommand('copy') ? Promise.resolve() : Promise.reject(new Error('copy rejected'));
    } finally {
      ta.remove();
    }
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).catch(function () {
        return copyFallback(text);
      });
    }
    return copyFallback(text);
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('show'); }, 1400);
  }

  grid.addEventListener('click', function (e) {
    var cell = e.target.closest('.cell');
    if (!cell) return;
    copyText(cell.dataset.hex).then(function () {
      showToast(cell.dataset.hex + ' copied');
    }, function () {
      showToast('copy failed');
    });
  });

  picker.addEventListener('input', function () { render(picker.value); });
  render(picker.value);
})();
