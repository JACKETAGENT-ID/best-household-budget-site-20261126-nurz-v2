// Router hash sederhana: #/ → dasbor, #/rencana, #/musiman, #/dana, #/laporan.
// Menandai tautan nav yang aktif dan memanggil perender halaman yang sesuai.

import { renderDashboard, renderPlan, renderSeasonal, renderFunds, renderReport } from './views.js';

const PAGES = {
  '': renderDashboard,
  rencana: renderPlan,
  musiman: renderSeasonal,
  dana: renderFunds,
  laporan: renderReport,
};

export function currentRoute() {
  const hash = window.location.hash.replace(/^#\/?/, '');
  return Object.prototype.hasOwnProperty.call(PAGES, hash) ? hash : '';
}

export function renderAll(state) {
  const route = currentRoute();
  const view = document.getElementById('view');
  view.innerHTML = PAGES[route](state);
  document.querySelectorAll('.mainnav a').forEach((a) => {
    a.classList.toggle('active', (a.dataset.route || '') === route);
  });
  window.scrollTo(0, 0);
}
