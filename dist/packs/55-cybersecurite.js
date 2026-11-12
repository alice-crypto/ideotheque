/* Pack 55 — Cybersécurité */
(function (FX) {
  'use strict';
  var U = FX.util;

  // Saisir un code de vérification à six chiffres
  FX.register('otp-input', {
    setup: function (el) {
      var n = U.num(el, 'fxLength', 6), good = el.dataset.fxCode || '123456';
      el.innerHTML = '<div class="fx-otp" role="group" aria-label="Code de vérification">' + Array.from({ length: n }, function (_, i) { return '<input inputmode="numeric" maxlength="1" autocomplete="' + (i ? 'off' : 'one-time-code') + '" aria-label="Chiffre ' + (i + 1) + ' sur ' + n + '">'; }).join('') + '</div><p aria-live="polite">Code de démonstration : ' + good + '</p>';
      var I = el.querySelectorAll('input'), p = el.querySelector('p');
      var check = function () { var v = [].map.call(I, function (x) { return x.value; }).join(''); if (v.length < n) return; var ok = v === good; el.classList.remove('fx-ok', 'fx-ko'); void el.offsetWidth; el.classList.add(ok ? 'fx-ok' : 'fx-ko'); p.textContent = ok ? 'Code vérifié ✓' : 'Code incorrect, réessayez.'; if (!ok) { I.forEach(function (x) { x.value = ''; }); I[0].focus(); } };
      I.forEach(function (x, i) {
        x.addEventListener('input', function () { x.value = x.value.replace(/\D/g, '').slice(-1); if (x.value && I[i + 1]) I[i + 1].focus(); check(); });
        x.addEventListener('keydown', function (e) { if (e.key === 'Backspace' && !x.value && I[i - 1]) { I[i - 1].focus(); I[i - 1].value = ''; } if (e.key === 'ArrowLeft' && I[i - 1]) I[i - 1].focus(); if (e.key === 'ArrowRight' && I[i + 1]) I[i + 1].focus(); });
        x.addEventListener('paste', function (e) { var t = (e.clipboardData.getData('text') || '').replace(/\D/g, ''); if (!t) return; e.preventDefault(); t.split('').slice(0, n - i).forEach(function (c, j) { I[i + j].value = c; }); I[Math.min(n - 1, i + t.length)].focus(); check(); });
      });
    }
  });
})(window.FX);
