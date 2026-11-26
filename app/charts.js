// Pembangun grafik SVG murni (tanpa pustaka): grafik area, batang, dan donat.

import { rpShort } from './format.js';

// Grafik area: realisasi kumulatif vs anggaran kumulatif per bulan.
export function areaChart(labels, budgetLine, actualLine, width, height) {
  const padL = 44, padR = 10, padT = 12, padB = 24;
  const w = width - padL - padR, h = height - padT - padB;
  const max = Math.max(...budgetLine, ...actualLine) * 1.05;
  const x = (i) => padL + (i / (labels.length - 1)) * w;
  const y = (v) => padT + h - (v / max) * h;
  const line = (pts) => pts.map((v, i) => (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(v).toFixed(1)).join(' ');
  const area = line(actualLine) + ' L' + x(actualLine.length - 1).toFixed(1) + ' ' + (padT + h) + ' L' + x(0).toFixed(1) + ' ' + (padT + h) + ' Z';
  const grid = [0.25, 0.5, 0.75, 1].map((f) => {
    const gy = padT + h - f * h;
    return '<line x1="' + padL + '" y1="' + gy.toFixed(1) + '" x2="' + (padL + w) + '" y2="' + gy.toFixed(1) + '" stroke="#e5ddcf" stroke-width="1"/>'
      + '<text x="' + (padL - 6) + '" y="' + (gy + 4).toFixed(1) + '" font-size="10" fill="#8a7f6a" text-anchor="end">' + rpShort(max * f) + '</text>';
  }).join('');
  const dots = actualLine.map((v, i) =>
    '<circle cx="' + x(i).toFixed(1) + '" cy="' + y(v).toFixed(1) + '" r="3" fill="#14532d"/>').join('');
  const xlabels = labels.map((l, i) =>
    '<text x="' + x(i).toFixed(1) + '" y="' + (height - 6) + '" font-size="10" fill="#8a7f6a" text-anchor="middle">' + l + '</text>').join('');
  return '<svg viewBox="0 0 ' + width + ' ' + height + '" width="100%" role="img" aria-label="Grafik realisasi kumulatif terhadap anggaran">'
    + grid
    + '<path d="' + area + '" fill="#2e7d4f" fill-opacity="0.14"/>'
    + '<path d="' + line(budgetLine) + '" fill="none" stroke="#c2540a" stroke-width="2" stroke-dasharray="6 4"/>'
    + '<path d="' + line(actualLine) + '" fill="none" stroke="#14532d" stroke-width="2.5"/>'
    + dots + xlabels + '</svg>';
}

// Grafik batang berdampingan: tahun ini vs tahun lalu per kategori.
export function pairedBars(rows, width, height) {
  const padL = 96, padR = 12, padT = 8, padB = 8;
  const rowH = (height - padT - padB) / rows.length;
  const barH = Math.min(13, rowH * 0.32);
  const max = Math.max(...rows.flatMap((r) => [r.a, r.b])) * 1.05;
  const x = (v) => padL + (v / max) * (width - padL - padR);
  let out = '<svg viewBox="0 0 ' + width + ' ' + height + '" width="100%" role="img" aria-label="Perbandingan belanja tahun ini dan tahun lalu">';
  rows.forEach((r, i) => {
    const cy = padT + i * rowH + rowH / 2;
    out += '<text x="' + (padL - 8) + '" y="' + (cy + 4).toFixed(1) + '" font-size="11" fill="#3d3428" text-anchor="end">' + r.label + '</text>';
    out += '<rect x="' + padL + '" y="' + (cy - barH - 2).toFixed(1) + '" width="' + (x(r.a) - padL).toFixed(1) + '" height="' + barH + '" rx="3" fill="#14532d"/>';
    out += '<rect x="' + padL + '" y="' + (cy + 2).toFixed(1) + '" width="' + (x(r.b) - padL).toFixed(1) + '" height="' + barH + '" rx="3" fill="#c9a86a"/>';
    const labelInside = x(r.a) > width - 70;
    out += labelInside
      ? '<text x="' + (x(r.a) - 6).toFixed(1) + '" y="' + (cy - barH / 2 + 4).toFixed(1) + '" font-size="10" fill="#ffffff" text-anchor="end">' + rpShort(r.a) + '</text>'
      : '<text x="' + (x(r.a) + 5).toFixed(1) + '" y="' + (cy - barH / 2 + 4).toFixed(1) + '" font-size="10" fill="#14532d">' + rpShort(r.a) + '</text>';
  });
  return out + '</svg>';
}

// Donat alokasi anggaran tahunan per kategori.
export function donut(parts, size) {
  const cx = size / 2, cy = size / 2, r = size / 2 - 14, ir = r - 26;
  const total = parts.reduce((s, p) => s + p.value, 0);
  let a0 = -Math.PI / 2, out = '';
  for (const p of parts) {
    const a1 = a0 + (p.value / total) * Math.PI * 2;
    const large = a1 - a0 > Math.PI ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const xi1 = cx + ir * Math.cos(a1), yi1 = cy + ir * Math.sin(a1);
    const xi0 = cx + ir * Math.cos(a0), yi0 = cy + ir * Math.sin(a0);
    out += '<path d="M' + x0.toFixed(1) + ' ' + y0.toFixed(1) + ' A' + r + ' ' + r + ' 0 ' + large + ' 1 ' + x1.toFixed(1) + ' ' + y1.toFixed(1)
      + ' L' + xi1.toFixed(1) + ' ' + yi1.toFixed(1) + ' A' + ir + ' ' + ir + ' 0 ' + large + ' 0 ' + xi0.toFixed(1) + ' ' + yi0.toFixed(1) + ' Z" fill="' + p.color + '"/>';
    a0 = a1;
  }
  return '<svg viewBox="0 0 ' + size + ' ' + size + '" width="' + size + '" height="' + size + '" role="img" aria-label="Donat alokasi anggaran">'
    + out
    + '<text x="' + cx + '" y="' + (cy - 4) + '" font-size="15" font-weight="700" fill="#2b2419" text-anchor="middle">Rp240 jt</text>'
    + '<text x="' + cx + '" y="' + (cy + 14) + '" font-size="10" fill="#8a7f6a" text-anchor="middle">anggaran / tahun</text></svg>';
}
