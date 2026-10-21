/* NWIS mockup v3 – helpers for the later-phase simulations. Everything is simulated in the browser;
   state is kept per viewer in localStorage under "wis.sim.*" and can be reset from each screen. */
(function () {
  const $ = (q, r) => (r || document).querySelector(q);
  const $$ = (q, r) => Array.from((r || document).querySelectorAll(q));
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  function get(k, d) { try { const v = localStorage.getItem('wis.sim.' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function set(k, v) { try { localStorage.setItem('wis.sim.' + k, JSON.stringify(v)); } catch (e) { /* storage unavailable: state lives for this visit only */ } }
  function reset(keys) { try { keys.forEach((k) => localStorage.removeItem('wis.sim.' + k)); } catch (e) {} location.reload(); }
  function now() { const d = new Date(); return d.toISOString().slice(0, 10) + ' ' + d.toTimeString().slice(0, 8); }
  function log(el, msg, cls) {
    el.insertAdjacentHTML('beforeend', `<div><span class="c-t">${new Date().toTimeString().slice(0, 8)}</span> <span class="${cls || ''}">${esc(msg)}</span></div>`);
    el.scrollTop = el.scrollHeight;
  }
  function step(li, state, detail) {
    li.className = state;
    const ic = { run: '<i class="fas fa-circle-notch fa-spin"></i>', ok: '<i class="fas fa-check"></i>', warn: '<i class="fas fa-exclamation"></i>', err: '<i class="fas fa-times"></i>', '': '' }[state];
    $('.st-ic', li).innerHTML = ic || li.dataset.n;
    if (detail !== undefined) $('.st-d', li).innerHTML = detail;
  }
  function download(name, text, type) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([text], { type: type || 'text/plain' }));
    a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  function role() { return (window.WIS && WIS.role) || 'superadmin'; }
  function roleLabel() { const r = (window.WIS && WIS.ROLES || []).find((x) => x[0] === role()); return r ? r[1] : role(); }
  const toast = (m) => (window.wisToast ? wisToast(m) : alert(m));
  window.SIM = { $, $$, esc, sleep, get, set, reset, now, log, step, download, role, roleLabel, toast };
})();
