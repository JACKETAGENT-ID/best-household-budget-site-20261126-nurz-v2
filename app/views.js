// Perender lima halaman: Dasbor, Rencana, Musiman, Dana, Laporan.
// Semua angka dihitung dari data.js + state (pilihan bulan, geseran dana,
// pengeluaran tambahan, setoran dana, item musiman yang ditandai lunas).

import {
  YEAR, CURRENT_MONTH, MONTHS, MONTHS_SHORT, MONTHLY_INCOME,
  CATEGORIES, RECENT_EXPENSES, SEASONAL, FUNDS,
  annualBudget, ytdActual, ytdBudget, totalAnnualBudget,
  totalYtdActual, totalYtdBudget,
} from './data.js';
import { rp, rpShort, pct, esc } from './format.js';
import { areaChart, pairedBars, donut } from './charts.js';

const MONTHLY_PLAN = CATEGORIES.reduce((s, c) => s + c.monthlyBudget, 0);

export function addedTotal(state, catId) {
  return state.added
    .filter((e) => !catId || e.category === catId)
    .reduce((s, e) => s + e.amount, 0);
}

function monthActual(m) {
  return CATEGORIES.reduce((s, c) => s + (c.actual[m] || 0), 0);
}

function plannedMonth(state, m) {
  return MONTHLY_PLAN + (state.shifts[m] || 0);
}

function catRow(c, state) {
  const budget = annualBudget(c);
  const actual = ytdActual(c) + addedTotal(state, c.id);
  const p = pct(actual, ytdBudget(c));
  const over = actual > ytdBudget(c);
  const diff = ytdBudget(c) - actual;
  return '<div class="cat-row"><div class="cat-top"><span class="name">' + c.icon + ' ' + c.name
    + '</span><span class="vals"><b>' + rp(actual) + '</b> dari ' + rp(ytdBudget(c))
    + ' (' + p + '%)</span></div>'
    + '<div class="bar"><i class="' + (over ? 'over' : '') + '" style="width:' + Math.min(100, p) + '%"></i></div>'
    + '<div class="cat-meta"><span>' + (over ? 'Lewat ' + rp(-diff) : 'Sisa ' + rp(diff))
    + ' · anggaran tahunan ' + rp(budget) + '</span>'
    + '<span class="tag' + (over ? ' over' : '') + '">' + (over ? 'LEWAT ANGGARAN' : 'AMAN') + '</span></div>'
    + '<div class="tip">' + c.tip + '</div></div>';
}

export function renderDashboard(state) {
  const ytd = totalYtdActual() + addedTotal(state);
  const ytdB = totalYtdBudget();
  const left = ytdB - ytd;
  const labels = MONTHS_SHORT.slice(0, CURRENT_MONTH + 1);
  const cumBudget = labels.map((_, i) => MONTHLY_PLAN * (i + 1));
  const cumActual = labels.map((_, i) => {
    let s = 0;
    for (let m = 0; m <= i; m++) s += monthActual(m);
    return s + (i === CURRENT_MONTH ? addedTotal(state) : 0);
  });
  const m = state.month;
  const monthRows = CATEGORIES.map((c) => {
    const a = (c.actual[m] || 0) + (m === CURRENT_MONTH ? addedTotal(state, c.id) : 0);
    const d = c.monthlyBudget - a;
    return '<tr><td>' + c.icon + ' ' + c.name + '</td><td class="num">' + rp(c.monthlyBudget)
      + '</td><td class="num">' + rp(a) + '</td><td class="num ' + (d < 0 ? 'over-txt' : 'under-txt') + '">'
      + (d < 0 ? '−' + rp(-d) : '+' + rp(d)) + '</td></tr>';
  }).join('');
  const expenses = [...state.added.map((e) => ({ ...e, fresh: true })), ...RECENT_EXPENSES]
    .slice(0, 8)
    .map((e) => {
      const cat = CATEGORIES.find((c) => c.id === e.category);
      return '<li><span>' + (cat ? cat.icon + ' ' : '') + esc(e.note)
        + '<br><span class="meta">' + e.date + (e.fresh ? ' · baru ditambahkan' : '') + '</span></span><b>' + rp(e.amount) + '</b></li>';
    }).join('');
  const dueSoon = SEASONAL.filter((s) => s.status !== 'lunas' && !state.paidSeasonal.includes(s.name));
  return '<div class="page-head"><h1>Dasbor Tahun ' + YEAR + '</h1>'
    + '<p class="lede">Anggaran tahunan keluarga: Rp240.000.000 setahun, Rp20.000.000 sebulan. '
    + 'Realisasi Januari–November sudah ' + rp(ytd) + ' — ' + (left >= 0 ? 'masih hemat ' + rp(left) : 'lewat ' + rp(-left))
    + ' dari anggaran berjalan.</p></div>'
    + '<div class="cards">'
    + '<div class="card"><div class="label">Pendapatan / tahun</div><div class="num">' + rp(MONTHLY_INCOME * 12) + '</div><div class="sub">Rp20 jt × 12 bulan</div></div>'
    + '<div class="card"><div class="label">Anggaran / tahun</div><div class="num">' + rp(totalAnnualBudget()) + '</div><div class="sub">8 kategori, semua teralokasi</div></div>'
    + '<div class="card' + (left < 0 ? ' warn' : ' good') + '"><div class="label">Realisasi Jan–Nov</div><div class="num">' + rp(ytd) + '</div><div class="sub">dari anggaran berjalan ' + rp(ytdB) + '</div></div>'
    + '<div class="card' + (left < 0 ? ' warn' : ' good') + '"><div class="label">Sisa anggaran berjalan</div><div class="num">' + rp(left) + '</div><div class="sub">' + (left < 0 ? Math.abs(pct(left, ytdB)) + '% lewat anggaran berjalan' : pct(left, ytdB) + '% belum terpakai') + '</div></div>'
    + '</div>'
    + '<div class="grid-2"><section class="panel"><h2>Realisasi kumulatif vs anggaran</h2>'
    + '<p class="hint">Garis hijau: pengeluaran kumulatif. Garis putus-putus: anggaran kumulatif. Keluarga ini hemat sampai Mei, lalu melewati anggaran tipis sejak Juni (liburan &amp; biaya sekolah).</p>'
    + areaChart(labels, cumBudget, cumActual, 640, 260)
    + '<p class="legend"><span><i class="l-actual"></i>Realisasi</span><span><i class="l-budget"></i>Anggaran</span></p></section>'
    + '<section class="panel"><h2>Bulan ini: ' + MONTHS[m] + '</h2>'
    + '<p class="hint">Pilih bulan untuk melihat rincian anggaran vs realisasi bulan itu.</p>'
    + '<div class="month-pick">' + MONTHS_SHORT.map((s, i) =>
      '<button type="button" data-action="pick-month" data-month="' + i + '" class="' + (i === m ? 'on' : '') + '"' + (i > CURRENT_MONTH ? ' disabled' : '') + '>' + s + '</button>').join('') + '</div>'
    + '<table><thead><tr><th>Kategori</th><th>Anggaran</th><th>Realisasi</th><th>Selisih</th></tr></thead><tbody>'
    + monthRows + '</tbody></table></section></div>'
    + '<section class="panel"><h2>Anggaran tahunan per kategori</h2>'
    + '<p class="hint">Batang menunjukkan realisasi Januari–November terhadap anggaran berjalan kategori itu.</p>'
    + CATEGORIES.map((c) => catRow(c, state)).join('') + '</section>'
    + '<section class="panel"><h2>Tambah pengeluaran</h2>'
    + '<p class="hint">Catat pengeluaran baru — langsung masuk ke realisasi November dan daftar di bawah.</p>'
    + '<form class="add-expense" id="add-expense"><select name="category" aria-label="Kategori">'
    + CATEGORIES.map((c) => '<option value="' + c.id + '">' + c.icon + ' ' + c.name + '</option>').join('')
    + '</select><input name="amount" type="number" min="1000" step="1000" placeholder="Jumlah (Rp)" required aria-label="Jumlah rupiah">'
    + '<input name="note" type="text" maxlength="80" placeholder="Keterangan, mis. Belanja sayur" required aria-label="Keterangan">'
    + '<button type="submit">Tambah</button></form>'
    + '<p class="form-note">Pengeluaran tersimpan di perangkat Anda dan ikut menghitung total dasbor.</p>'
    + '<h2 style="margin-top:18px">Pengeluaran terbaru</h2><ul class="plain">' + expenses + '</ul>'
    + (dueSoon.length ? '<p class="hint" style="margin-top:14px">⏰ Jatuh tempo dekat: <a href="#/musiman">' + dueSoon.map((s) => esc(s.name) + ' — ' + rp(s.amount)).join('; ') + '</a></p>' : '')
    + '</section>';
}

export function renderPlan(state) {
  const rows = MONTHS.map((name, i) => {
    const planned = plannedMonth(state, i);
    const actual = i <= CURRENT_MONTH ? monthActual(i) + (i === CURRENT_MONTH ? addedTotal(state) : 0) : null;
    const diff = actual === null ? null : planned - actual;
    const shift = state.shifts[i] || 0;
    return '<tr><td><b>' + name + '</b>' + (shift ? '<br><span class="meta">geseran ' + (shift > 0 ? '+' : '') + rpShort(shift) + '</span>' : '') + '</td>'
      + '<td class="num">' + rp(planned) + '</td>'
      + '<td class="num">' + (actual === null ? '—' : rp(actual)) + '</td>'
      + '<td class="num ' + (diff === null ? '' : diff < 0 ? 'over-txt' : 'under-txt') + '">' + (diff === null ? '—' : (diff < 0 ? '−' : '+') + rp(Math.abs(diff))) + '</td>'
      + '<td><button type="button" class="small ghost" data-action="shift" data-from="' + i + '" data-dir="-1" ' + (i === 0 ? 'disabled' : '') + '>← Rp250rb</button> '
      + '<button type="button" class="small ghost" data-action="shift" data-from="' + i + '" data-dir="1" ' + (i === 11 ? 'disabled' : '') + '>Rp250rb →</button></td></tr>';
  }).join('');
  return '<div class="page-head"><h1>Rencana 12 Bulan ' + YEAR + '</h1>'
    + '<p class="lede">Satu tahun, dua belas amplop. Geser Rp250.000 antar bulan saat ada bulan berat — '
    + 'total tahun tetap ' + rp(totalAnnualBudget()) + ', tidak ada uang yang hilang.</p></div>'
    + '<div class="grid-2"><section class="panel"><h2>Alokasi per bulan</h2>'
    + '<p class="hint">Tombol ← memindahkan Rp250.000 dari bulan ini ke bulan sebelumnya; → ke bulan berikutnya. '
    + 'Desember belum berjalan, jadi kolom realisasi masih kosong.</p>'
    + '<table><thead><tr><th>Bulan</th><th>Rencana</th><th>Realisasi</th><th>Selisih</th><th>Geser dana</th></tr></thead><tbody>'
    + rows
    + '<tr class="total"><td>Total tahun</td><td class="num">' + rp(totalAnnualBudget()) + '</td><td class="num">' + rp(totalYtdActual() + addedTotal(state)) + '</td><td class="num under-txt">+' + rp(totalYtdBudget() - totalYtdActual() - addedTotal(state)) + '</td><td></td></tr>'
    + '</tbody></table></section>'
    + '<section class="panel"><h2>Ke mana uang tahun ini pergi</h2>'
    + '<p class="hint">Alokasi anggaran tahunan per kategori. Tabungan dipotong di awal — 17,5% penghasilan.</p>'
    + '<div class="donut-wrap">' + donut(CATEGORIES.map((c) => ({ value: annualBudget(c), color: c.color })), 190)
    + '<ul class="donut-legend">' + CATEGORIES.map((c) =>
      '<li><span class="sw" style="background:' + c.color + '"></span>' + c.name + ' <span class="v">· ' + rpShort(annualBudget(c)) + ' (' + pct(annualBudget(c), totalAnnualBudget()) + '%)</span></li>').join('') + '</ul></div>'
    + '<p class="tip" style="margin-top:14px">Aturan keluarga: tabungan auto-debit tanggal 1, belanja harian dibatasi Rp5 jt/bulan, '
    + 'dan setiap bulan yang hemat Rp500.000 atau lebih langsung dipindah ke Dana Darurat.</p></section></div>';
}

export function renderSeasonal(state) {
  const isPaid = (s) => s.status === 'lunas' || state.paidSeasonal.includes(s.name);
  const total = SEASONAL.reduce((s, x) => s + x.amount, 0);
  const paid = SEASONAL.filter(isPaid).reduce((s, x) => s + x.amount, 0);
  const waiting = total - paid;
  const soon = SEASONAL.filter((s) => !isPaid(s));
  const done = SEASONAL.filter(isPaid);
  const item = (s) => '<div class="season"><span class="s-name">' + esc(s.name) + '</span>'
    + '<span class="s-amount">' + rp(s.amount) + '</span>'
    + '<span class="s-note">' + esc(s.note) + '</span>'
    + '<span class="s-due">Jatuh tempo ' + esc(s.due) + ' · <span class="tag' + (isPaid(s) ? '' : s.status === 'segera' ? ' soon' : ' over') + '">'
    + (isPaid(s) ? 'LUNAS' : s.status === 'segera' ? 'SEGERA' : 'MENDATANG') + '</span></span>'
    + (isPaid(s) ? '' : '<span class="s-actions"><button type="button" class="small" data-action="pay-seasonal" data-name="' + esc(s.name) + '">Tandai lunas</button></span>')
    + '</div>';
  return '<div class="page-head"><h1>Pengeluaran Musiman &amp; Tak Rutin</h1>'
    + '<p class="lede">Biaya yang datang sekali setahun sering mengejutkan anggaran bulanan. '
    + 'Di sini semuanya tercatat dengan tanggal jatuh tempo — total ' + rp(total) + ' setahun.</p></div>'
    + '<div class="cards">'
    + '<div class="card"><div class="label">Total musiman 2026</div><div class="num">' + rp(total) + '</div><div class="sub">9 item tak rutin</div></div>'
    + '<div class="card good"><div class="label">Sudah lunas</div><div class="num">' + rp(paid) + '</div><div class="sub">' + done.length + ' dari 9 item</div></div>'
    + '<div class="card warn"><div class="label">Masih menunggu</div><div class="num">' + rp(waiting) + '</div><div class="sub">' + soon.length + ' item · jatuh tempo terdekat 20 Nov</div></div>'
    + '<div class="card"><div class="label">Tabungan musiman / bln</div><div class="num">' + rp(Math.round(total / 12)) + '</div><div class="sub">disisihkan tiap bulan agar tak kaget</div></div>'
    + '</div>'
    + '<section class="panel"><h2>Menunggu dibayar</h2><p class="hint">Tandai lunas setelah dibayar — ringkasan di atas ikut berubah.</p>'
    + (soon.length ? soon.map(item).join('') : '<p>Semua pengeluaran musiman sudah lunas. 🎉</p>') + '</section>'
    + '<section class="panel"><h2>Sudah lunas</h2>' + done.map(item).join('') + '</section>';
}

export function renderFunds(state) {
  const blocks = FUNDS.map((f) => {
    const saved = f.saved + (state.fundExtra[f.id] || 0);
    const p = pct(saved, f.target);
    const left = f.target - saved;
    const monthsLeft = Math.ceil(left / f.monthly);
    return '<div class="fund"><div class="fund-head"><span class="name">' + f.icon + ' ' + f.name + '</span>'
      + '<span><b>' + rp(saved) + '</b> / ' + rp(f.target) + ' · ' + p + '%</span></div>'
      + '<div class="progress"><i style="width:' + Math.min(100, p) + '%"></i></div>'
      + '<div class="fund-meta"><span>Sisa ' + rp(left) + ' · setoran ' + rp(f.monthly) + '/bulan · ±' + monthsLeft + ' bulan lagi</span>'
      + '<span>Proyeksi: ' + f.projection + '</span></div>'
      + '<p class="tip">' + f.note + '</p>'
      + '<button type="button" class="small" data-action="topup-fund" data-id="' + f.id + '">Setor Rp500.000</button></div>';
  }).join('');
  const totalSaved = FUNDS.reduce((s, f) => s + f.saved + (state.fundExtra[f.id] || 0), 0);
  const totalTarget = FUNDS.reduce((s, f) => s + f.target, 0);
  return '<div class="page-head"><h1>Dana Liburan &amp; Darurat</h1>'
    + '<p class="lede">Tiga celengan tujuan: ' + rp(totalSaved) + ' sudah terkumpul dari target ' + rp(totalTarget)
    + ' (' + pct(totalSaved, totalTarget) + '%). Setoran berjalan otomatis tiap tanggal 1.</p></div>'
    + '<section class="panel"><h2>Progres dana tujuan</h2>'
    + '<p class="hint">Tombol “Setor Rp500.000” menambah setoran ekstra dan memperbarui progres serta proyeksi bulan penuh.</p>'
    + blocks + '</section>'
    + '<section class="panel"><h2>Kenapa tiga dana, bukan satu?</h2>'
    + '<p>Dana darurat tidak boleh dipakai untuk liburan — begitu dicampur, keduanya gagal. '
    + 'Dana liburan membuat liburan Juli lalu lunas tanpa utang kartu kredit. Dana pendidikan adalah janji jangka panjang: '
    + 'Rp2.000.000/bulan sejak 2024, dan akan terus berjalan sampai anak pertama kuliah.</p></section>';
}

export function renderReport(state) {
  const rows = CATEGORIES.map((c) => {
    const proj = Math.round((ytdActual(c) / (CURRENT_MONTH + 1)) * 12);
    return { label: c.name, icon: c.icon, last: c.lastYear, proj, diff: proj - c.lastYear };
  });
  const sorted = [...rows].sort((a, b) => state.reportSort === 'name' ? a.label.localeCompare(b.label, 'id') : b.diff - a.diff);
  const totalLast = rows.reduce((s, r) => s + r.last, 0);
  const totalProj = rows.reduce((s, r) => s + r.proj, 0);
  const table = sorted.map((r) => '<tr><td>' + r.icon + ' ' + r.label + '</td><td class="num">' + rp(r.last)
    + '</td><td class="num">' + rp(r.proj) + '</td><td class="num ' + (r.diff > 0 ? 'over-txt' : 'under-txt') + '">'
    + (r.diff > 0 ? '+' : '−') + rp(Math.abs(r.diff)) + '</td></tr>').join('');
  return '<div class="page-head"><h1>Laporan Tahunan: 2026 vs 2025</h1>'
    + '<p class="lede">Proyeksi 2026 (realisasi Jan–Nov disetahunkan): ' + rp(totalProj) + ' vs ' + rp(totalLast)
    + ' tahun lalu — ' + (totalProj > totalLast ? 'naik ' + rp(totalProj - totalLast) : 'turun ' + rp(totalLast - totalProj))
    + ' (' + pct(Math.abs(totalProj - totalLast), totalLast) + '%). Kenaikan terbesar ada di belanja harian dan tabungan.</p></div>'
    + '<div class="cards">'
    + '<div class="card"><div class="label">Total belanja 2025</div><div class="num">' + rp(totalLast) + '</div><div class="sub">12 bulan penuh</div></div>'
    + '<div class="card"><div class="label">Proyeksi 2026</div><div class="num">' + rp(totalProj) + '</div><div class="sub">Jan–Nov disetahunkan</div></div>'
    + '<div class="card"><div class="label">Tabungan 2026 (proyeksi)</div><div class="num">' + rp(42000000) + '</div><div class="sub">naik dari Rp38,5 jt di 2025</div></div>'
    + '<div class="card good"><div class="label">Tingkat tabungan</div><div class="num">17,5%</div><div class="sub">dari penghasilan — target 20% di 2027</div></div>'
    + '</div>'
    + '<section class="panel"><h2>Per kategori: 2025 vs proyeksi 2026</h2>'
    + '<p class="hint">Batang hijau: proyeksi 2026. Batang emas: realisasi 2025.</p>'
    + pairedBars(rows.map((r) => ({ label: r.label, a: r.proj, b: r.last })), 640, 300)
    + '<p class="legend"><span><i class="l-actual"></i>Proyeksi 2026</span><span><i style="background:#c9a86a"></i>Realisasi 2025</span></p></section>'
    + '<section class="panel"><h2>Rincian per kategori</h2>'
    + '<div class="filter-row"><button type="button" data-action="sort-report" data-sort="diff" class="' + (state.reportSort === 'diff' ? 'on' : 'ghost') + '">Selisih terbesar dulu</button>'
    + '<button type="button" data-action="sort-report" data-sort="name" class="' + (state.reportSort === 'name' ? 'on' : 'ghost') + '">Urut nama</button></div>'
    + '<table><thead><tr><th>Kategori</th><th>2025</th><th>Proyeksi 2026</th><th>Selisih</th></tr></thead><tbody>'
    + table
    + '<tr class="total"><td>Total</td><td class="num">' + rp(totalLast) + '</td><td class="num">' + rp(totalProj) + '</td><td class="num ' + (totalProj > totalLast ? 'over-txt' : 'under-txt') + '">'
    + (totalProj > totalLast ? '+' : '−') + rp(Math.abs(totalProj - totalLast)) + '</td></tr>'
    + '</tbody></table>'
    + '<p class="tip" style="margin-top:12px">Kesimpulan: keluarga ini membelanjakan Rp' + rpShort(totalProj - totalLast)
    + ' lebih banyak dari 2025, terutama karena liburan dan biaya kesehatan — tetapi tabungan justru naik, karena penghasilan '
    + 'naik lebih cepat dari belanja. Target 2027: tahan hiburan di Rp1,5 jt/bulan dan naikkan tabungan ke 20%.</p></section>';
}
