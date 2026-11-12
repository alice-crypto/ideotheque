/* Pack 54 — Développeurs */
(function (FX) {
  'use strict';
  var U = FX.util;

  // Le même exemple de code dans plusieurs langages
  FX.register('code-tabs', {
    setup: function (el) {
      var C = { JavaScript: 'const r = await fetch("/api/meteo");\nconst data = await r.json();', Python: 'r = requests.get("/api/meteo")\ndata = r.json()', Shell: 'curl -s https://exemple.fr/api/meteo' }, key = 'fx-code-tabs';
      el.innerHTML = '<div role="tablist" aria-label="Langage"></div><pre tabindex="0"><code></code></pre>';
      var g = el.querySelector('[role=tablist]'), code = el.querySelector('code');
      var show = function (k, save) { g.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-selected', b.textContent === k); }); code.textContent = C[k]; code.parentNode.classList.remove('fx-go'); void code.offsetWidth; code.parentNode.classList.add('fx-go'); if (save) { try { localStorage.setItem(key, k); } catch (e) {} document.querySelectorAll('[data-fx="code-tabs"]').forEach(function (o) { if (o !== el && o._fxShow) o._fxShow(k); }); } };
      Object.keys(C).forEach(function (k) { var b = U.make('button', '', g); b.type = 'button'; b.setAttribute('role', 'tab'); b.textContent = k; b.addEventListener('click', function () { show(k, true); }); });
      el._fxShow = function (k) { if (C[k]) show(k); };
      var st = null; try { st = localStorage.getItem(key); } catch (e) {}
      show(C[st] ? st : 'JavaScript');
    }
  });

  // Copier un bloc de code d'un clic
  FX.register('snippet-copy', {
    setup: function (el) {
      var pre = el.querySelector('pre') || U.make('pre', '', el), b = document.createElement('button'), o = U.make('span', 'fx-snc-o', el);
      if (!pre.textContent.trim()) pre.textContent = '$ npm install ideotheque\n$ npx ideotheque init';
      b.type = 'button'; b.className = 'fx-snc'; b.innerHTML = '<span>Copier</span>'; b.setAttribute('aria-label', 'Copier le code');
      el.appendChild(b); o.setAttribute('aria-live', 'polite');
      U.ensurePositioned(el);
      b.addEventListener('click', function () {
        var t = pre.textContent.split('\n').map(function (l) { return l.replace(/^\$ /, ''); }).join('\n');
        var done = function (ok) { b.classList.remove('fx-go'); void b.offsetWidth; b.classList.add('fx-go'); b.querySelector('span').textContent = ok ? 'Copié ✓' : 'Sélectionnez'; o.textContent = ok ? 'Code copié' : 'Copie impossible'; setTimeout(function () { b.querySelector('span').textContent = 'Copier'; }, 1800); };
        if (navigator.clipboard) navigator.clipboard.writeText(t).then(function () { done(true); }, function () { done(false); }); else done(false);
      });
    }
  });
})(window.FX);
