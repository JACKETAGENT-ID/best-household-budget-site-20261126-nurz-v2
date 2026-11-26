// Data contoh rumah tangga: keluarga 4 orang, penghasilan Rp20.000.000/bulan.
// Semua angka dalam Rupiah. Realisasi tercatat Jan–Nov 2026 (bulan berjalan: November).

export const YEAR = 2026;
export const CURRENT_MONTH = 10; // indeks 0 = Januari; 10 = November
export const MONTHS = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];
export const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

export const MONTHLY_INCOME = 20000000;

export const CATEGORIES = [
  {
    id: 'belanja', name: 'Belanja Harian', icon: '🛒', color: '#2e7d4f',
    monthlyBudget: 5000000,
    actual: [4820000, 5150000, 5420000, 4950000, 5080000, 5310000, 5640000, 5120000, 4980000, 5260000, 5450000],
    lastYear: 58400000,
    tip: 'Belanja mingguan di pasar pagi, hemat ±8% dibanding supermarket.',
  },
  {
    id: 'hunian', name: 'Hunian', icon: '🏠', color: '#7c5a2e',
    monthlyBudget: 3000000,
    actual: [3000000, 3000000, 3000000, 3000000, 3000000, 3450000, 3000000, 3000000, 3000000, 3000000, 3000000],
    lastYear: 36000000,
    tip: 'Juni: servis AC + ganti keran dapur, Rp450.000 di luar cicilan.',
  },
  {
    id: 'transport', name: 'Transport & BBM', icon: '🛵', color: '#1f6f8b',
    monthlyBudget: 2000000,
    actual: [1850000, 1920000, 2240000, 1980000, 2050000, 2180000, 2610000, 2020000, 1940000, 2110000, 2030000],
    lastYear: 22800000,
    tip: 'Juli naik karena mudik liburan sekolah; sisanya stabil di bawah anggaran.',
  },
  {
    id: 'tagihan', name: 'Tagihan & Utilitas', icon: '💡', color: '#8a6d1b',
    monthlyBudget: 1500000,
    actual: [1420000, 1480000, 1510000, 1460000, 1530000, 1620000, 1580000, 1540000, 1470000, 1490000, 1520000],
    lastYear: 17100000,
    tip: 'Listrik, air, internet, dan iuran RT — Juni tertinggi karena musim panas.',
  },
  {
    id: 'pendidikan', name: 'Pendidikan Anak', icon: '🎒', color: '#5b4a8a',
    monthlyBudget: 2500000,
    actual: [2500000, 2500000, 2500000, 2500000, 2500000, 2500000, 2500000, 2500000, 2500000, 2500000, 2500000],
    lastYear: 27600000,
    tip: 'SPP dua anak + les matematika; biaya masuk sekolah dicatat di Musiman.',
  },
  {
    id: 'kesehatan', name: 'Kesehatan', icon: '🩺', color: '#b03a4b',
    monthlyBudget: 1000000,
    actual: [850000, 920000, 1050000, 980000, 1120000, 890000, 1310000, 940000, 1020000, 880000, 1150000],
    lastYear: 10900000,
    tip: 'Juli: periksa gigi anak + vaksin flu keluarga.',
  },
  {
    id: 'hiburan', name: 'Hiburan & Makan Luar', icon: '🍜', color: '#c2540a',
    monthlyBudget: 1500000,
    actual: [1200000, 1350000, 1480000, 1620000, 1410000, 1730000, 2450000, 1590000, 1380000, 1520000, 1610000],
    lastYear: 16400000,
    tip: 'Juli: makan besar saat liburan. Di luar Juli, selalu di bawah anggaran.',
  },
  {
    id: 'tabungan', name: 'Tabungan & Investasi', icon: '💰', color: '#14532d',
    monthlyBudget: 3500000,
    actual: [3500000, 3500000, 3500000, 3500000, 3500000, 3500000, 3500000, 3500000, 3500000, 3500000, 3500000],
    lastYear: 38500000,
    tip: 'Auto-debit tanggal 1 setiap bulan — dibayar dulu sebelum belanja.',
  },
];

// Pengeluaran terbaru (November 2026), bisa ditambah lewat formulir di dasbor.
export const RECENT_EXPENSES = [
  { date: '24 Nov 2026', category: 'belanja', note: 'Belanja mingguan — pasar pagi', amount: 486000 },
  { date: '23 Nov 2026', category: 'transport', note: 'BBM motor + mobil', amount: 312000 },
  { date: '22 Nov 2026', category: 'hiburan', note: 'Makan malam keluarga', amount: 428000 },
  { date: '21 Nov 2026', category: 'kesehatan', note: 'Obat flu + vitamin anak', amount: 176000 },
  { date: '20 Nov 2026', category: 'belanja', note: 'Beras 10 kg + minyak goreng', amount: 214000 },
  { date: '19 Nov 2026', category: 'tagihan', note: 'Token listrik', amount: 300000 },
];

// Pengeluaran musiman / tak rutin: dibayar sekali atau beberapa kali setahun.
export const SEASONAL = [
  { name: 'Asuransi Kesehatan Keluarga', amount: 9600000, due: '15 Jan 2026', status: 'lunas', note: 'Premi tahunan, dibayar di muka.' },
  { name: 'Pajak Kendaraan (STNK mobil)', amount: 2850000, due: '12 Mar 2026', status: 'lunas', note: 'Sudah termasuk SWDKLLJ.' },
  { name: 'Asuransi Kendaraan', amount: 3750000, due: '02 Apr 2026', status: 'lunas', note: 'All-risk mobil keluarga.' },
  { name: 'Biaya Masuk Sekolah Anak', amount: 8500000, due: '01 Jul 2026', status: 'lunas', note: 'Tahun ajaran baru 2026/2027.' },
  { name: 'Liburan Keluarga — Bali', amount: 15000000, due: 'Jul 2026', status: 'lunas', note: 'Tiket + hotel 4 malam, dari Dana Liburan.' },
  { name: 'Pajak Bumi & Bangunan (PBB)', amount: 1240000, due: '31 Agu 2026', status: 'lunas', note: 'Dibayar sebelum jatuh tempo.' },
  { name: 'Perpanjang Paspor (2 orang)', amount: 1400000, due: '20 Nov 2026', status: 'segera', note: 'Jatuh tempo minggu ini — siapkan berkas.' },
  { name: 'Pajak Kendaraan (STNK motor)', amount: 650000, due: '05 Des 2026', status: 'mendatang', note: 'Bisa dibayar lewat aplikasi Samsat.' },
  { name: 'Tabungan Lebaran 2027', amount: 6000000, due: 'Mar 2027', status: 'mendatang', note: 'THR untuk orang tua + keponakan.' },
];

// Dana tujuan: target, terkumpul, setoran bulanan.
export const FUNDS = [
  {
    id: 'darurat', name: 'Dana Darurat', icon: '🛟', target: 60000000, saved: 47500000,
    monthly: 3500000, projection: 'Penuh Maret 2027',
    note: 'Target 3× pengeluaran bulanan. Dipakai hanya untuk keadaan darurat.',
  },
  {
    id: 'liburan', name: 'Dana Liburan 2027', icon: '✈️', target: 18000000, saved: 6250000,
    monthly: 1250000, projection: 'Penuh Juni 2027',
    note: 'Rencana: Yogyakarta 5 hari. Setoran naik Rp250.000 mulai Januari.',
  },
  {
    id: 'pendidikan', name: 'Dana Pendidikan Anak', icon: '🎓', target: 120000000, saved: 22400000,
    monthly: 2000000, projection: 'Penuh 2031',
    note: 'Untuk kuliah anak pertama. Disimpan terpisah di deposito.',
  },
];

export function annualBudget(cat) { return cat.monthlyBudget * 12; }
export function ytdActual(cat) {
  return cat.actual.slice(0, CURRENT_MONTH + 1).reduce((a, b) => a + b, 0);
}
export function ytdBudget(cat) { return cat.monthlyBudget * (CURRENT_MONTH + 1); }
export function totalAnnualBudget() {
  return CATEGORIES.reduce((s, c) => s + annualBudget(c), 0);
}
export function totalYtdActual() {
  return CATEGORIES.reduce((s, c) => s + ytdActual(c), 0);
}
export function totalYtdBudget() {
  return CATEGORIES.reduce((s, c) => s + ytdBudget(c), 0);
}
