// Format angka & tanggal untuk tampilan (id-ID, Rupiah).

export function rp(n) {
  const v = Math.round(n);
  return 'Rp' + v.toLocaleString('id-ID');
}

export function rpShort(n) {
  if (Math.abs(n) >= 1000000) {
    const jt = n / 1000000;
    return 'Rp' + (Number.isInteger(jt) ? jt : jt.toFixed(1).replace('.', ',')) + ' jt';
  }
  if (Math.abs(n) >= 1000) return 'Rp' + Math.round(n / 1000) + ' rb';
  return rp(n);
}

export function pct(part, whole) {
  if (!whole) return 0;
  return Math.round((part / whole) * 100);
}

export function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
