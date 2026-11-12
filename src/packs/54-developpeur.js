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

  // Une session de terminal qui se joue toute seule
  FX.register('terminal-session', {
    entrance: true,
    setup: function (el) {
      el._fxS = JSON.parse(el.dataset.fxData || '[["npx creer-projet mon-site","✔ Projet créé dans ./mon-site"],["cd mon-site && npm run dev","Serveur prêt sur http://localhost:3000"]]');
      el.innerHTML = '<div class="fx-tms-h"><i></i><i></i><i></i></div><pre aria-live="off"></pre>';
      el.setAttribute('role', 'img'); el.setAttribute('aria-label', 'Session de terminal : ' + el._fxS.map(function (s) { return s[0] + ', puis ' + s[1]; }).join(' ; '));
    },
    enter: function (el) {
      var pre = el.querySelector('pre'), S = el._fxS, k = 0, run = (el._fxRun || 0) + 1; el._fxRun = run; pre.innerHTML = '';
      var next = function () {
        if (run !== el._fxRun || k >= S.length) { if (k >= S.length) pre.insertAdjacentHTML('beforeend', '<span class="fx-tms-p">$ </span><b class="fx-tms-c"></b>'); return; }
        var s = S[k++], line = document.createElement('div'), i = 0; line.innerHTML = '<span class="fx-tms-p">$ </span><span></span><b class="fx-tms-c"></b>'; pre.appendChild(line);
        var t = line.children[1];
        (function type() { if (run !== el._fxRun) return; if (i < s[0].length) { t.textContent += s[0][i++]; setTimeout(type, U.reduced ? 0 : U.rand(25, 70)); } else { line.querySelector('.fx-tms-c').remove(); setTimeout(function () { var o = document.createElement('div'); o.className = 'fx-tms-o'; o.textContent = s[1]; pre.appendChild(o); setTimeout(next, 400); }, 300); } })();
      };
      next();
    }
  });

  // Un correctif, ligne à ligne
  FX.register('diff-lines', {
    entrance: true,
    setup: function (el) {
      var L = (el.dataset.fxText || ' function total(panier) {\n-  let t = 0;\n-  for (const p of panier) t += p.prix;\n-  return t;\n+  return panier.reduce((t, p) => t + p.prix, 0);\n }').split('\n'), a = 0, r = 0;
      el.innerHTML = '<p></p><pre>' + L.map(function (l, i) { var c = l[0] === '+' ? 'add' : l[0] === '-' ? 'del' : 'ctx'; if (c === 'add') a++; if (c === 'del') r++; return '<span class="fx-dfl-' + c + '" style="--fx-i:' + i + '"><i>' + (c === 'add' ? '+' : c === 'del' ? '−' : ' ') + '</i>' + l.slice(1).replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</span>'; }).join('') + '</pre>';
      el.querySelector('p').innerHTML = '<b class="fx-dfl-a">+' + a + '</b> <b class="fx-dfl-r">−' + r + '</b> lignes';
    }
  });

  // Explorer une réponse JSON en arbre
  FX.register('json-tree', {
    setup: function (el) {
      var D = JSON.parse(el.dataset.fxData || '{"ville":"Nantes","temperature":14.5,"pluie":false,"previsions":[{"jour":"lun","max":16},{"jour":"mar","max":13}],"station":{"id":"N-07","altitude":26}}');
      var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); };
      var node = function (k, v, open) {
        if (v && typeof v === 'object') { var arr = Array.isArray(v), keys = Object.keys(v); return '<details' + (open ? ' open' : '') + '><summary><span class="fx-jst-k">' + esc(k) + '</span> <em>' + (arr ? '[' + keys.length + ']' : '{' + keys.length + '}') + '</em></summary><div>' + keys.map(function (c) { return node(c, v[c], false); }).join('') + '</div></details>'; }
        var t = v === null ? 'null' : typeof v; return '<p><span class="fx-jst-k">' + esc(k) + '</span> : <span class="fx-jst-' + t + '">' + (t === 'string' ? '"' + esc(v) + '"' : esc(v)) + '</span></p>';
      };
      el.innerHTML = node('réponse', D, true);
    }
  });
})(window.FX);
