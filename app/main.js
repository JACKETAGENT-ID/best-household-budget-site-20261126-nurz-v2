// Titik masuk situs: state, pemulihan/persistensi lokal, dan semua aksi pengguna.

import { CURRENT_MONTH } from './data.js';
import { renderAll } from './router.js';

const STORE_KEY = 'anggaran-keluarga-v1';

function freshState() {
  return {
    month: CURRENT_MONTH,
    shifts: new Array(12).fill(0),
    added: [],
    fundExtra: { darurat: 0, liburan: 0, pendidikan: 0 },
    paidSeasonal: [],
    reportSort: 'diff',
  };
}

function loadState() {
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    if (!raw) return freshState();
    const parsed = JSON.parse(raw);
    const base = freshState();
    return {
      month: typeof parsed.month === 'number' ? parsed.month : base.month,
      shifts: Array.isArray(parsed.shifts) && parsed.shifts.length === 12 ? parsed.shifts : base.shifts,
      added: Array.isArray(parsed.added) ? parsed.added : base.added,
      fundExtra: { ...base.fundExtra, ...(parsed.fundExtra || {}) },
      paidSeasonal: Array.isArray(parsed.paidSeasonal) ? parsed.paidSeasonal : base.paidSeasonal,
      reportSort: parsed.reportSort === 'name' ? 'name' : 'diff',
    };
  } catch {
    return freshState();
  }
}

function saveState(state) {
  try { window.localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch { /* penyimpanan tidak tersedia */ }
}

const state = loadState();

function rerender() {
  saveState(state);
  renderAll(state);
}

document.addEventListener('click', (event) => {
  const el = event.target.closest('[data-action]');
  if (!el) return;
  const action = el.dataset.action;
  if (action === 'pick-month') {
    state.month = Number(el.dataset.month);
  } else if (action === 'shift') {
    const from = Number(el.dataset.from);
    const dir = Number(el.dataset.dir);
    const to = from + dir;
    if (to < 0 || to > 11) return;
    state.shifts[from] -= 250000;
    state.shifts[to] += 250000;
  } else if (action === 'topup-fund') {
    const id = el.dataset.id;
    state.fundExtra[id] = (state.fundExtra[id] || 0) + 500000;
  } else if (action === 'pay-seasonal') {
    const name = el.dataset.name;
    if (!state.paidSeasonal.includes(name)) state.paidSeasonal.push(name);
  } else if (action === 'sort-report') {
    state.reportSort = el.dataset.sort;
  } else {
    return;
  }
  rerender();
});

document.addEventListener('submit', (event) => {
  if (event.target.id !== 'add-expense') return;
  event.preventDefault();
  const form = event.target;
  const amount = Math.round(Number(form.amount.value));
  const note = form.note.value.trim();
  if (!amount || amount <= 0 || !note) return;
  state.added.unshift({
    date: '24 Nov 2026',
    category: form.category.value,
    note,
    amount,
  });
  rerender();
});

window.addEventListener('hashchange', () => renderAll(state));
renderAll(state);
