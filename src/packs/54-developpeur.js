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

  // Tester une expression régulière en direct
  FX.register('regex-tester', {
    setup: function (el) {
      el.innerHTML = '<label>/<input aria-label="Expression régulière" value="' + (el.dataset.fxPattern || '\\b\\d{5}\\b') + '" spellcheck="false">/<input class="fx-rgx-f" aria-label="Options" value="g" maxlength="4" spellcheck="false"></label><textarea aria-label="Texte de test" spellcheck="false">' + (el.dataset.fxText || '44000 Nantes, 69001 Lyon, tél. 0240000000') + '</textarea><div class="fx-rgx-o" aria-live="polite"></div>';
      var I = el.querySelectorAll('input'), t = el.querySelector('textarea'), o = el.querySelector('.fx-rgx-o');
      var esc = function (s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;'); };
      var run = function () {
        var re; try { re = new RegExp(I[0].value, I[1].value.indexOf('g') < 0 ? I[1].value + 'g' : I[1].value); } catch (e) { o.innerHTML = '<span class="fx-rgx-e">Expression invalide : ' + esc(e.message) + '</span>'; el.classList.add('fx-bad'); return; }
        el.classList.remove('fx-bad');
        var s = t.value, h = '', last = 0, n = 0, m;
        if (!I[0].value) { o.textContent = 'Saisissez une expression'; return; }
        while ((m = re.exec(s)) && n < 200) { if (!m[0].length) { re.lastIndex++; continue; } h += esc(s.slice(last, m.index)) + '<mark>' + esc(m[0]) + '</mark>'; last = m.index + m[0].length; n++; }
        o.innerHTML = '<p>' + h + esc(s.slice(last)) + '</p><small>' + n + ' correspondance' + (n > 1 ? 's' : '') + '</small>';
      };
      I.forEach(function (x) { x.addEventListener('input', run); }); t.addEventListener('input', run);
      run();
    }
  });

  // Un graphe de branches : on crée une branche, puis on fusionne
  FX.register('git-graph', {
    entrance: true,
    setup: function (el) {
      var C = [[0, 0, 'Init'], [1, 0, 'Page d\'accueil'], [2, 1, 'Formulaire'], [3, 1, 'Validation'], [4, 0, 'Correctif'], [5, 0, 'Fusion']], X = function (i) { return 12 + i * 34; }, Y = function (b) { return b ? 52 : 18; }, h = '<svg viewBox="0 0 200 70" aria-hidden="true"><path class="fx-ggr-m" d="M' + X(0) + ' 18H' + X(5) + '" pathLength="1"/><path class="fx-ggr-b" d="M' + X(1) + ' 18C' + X(2) + ' 18 ' + X(1) + ' 52 ' + X(2) + ' 52H' + X(3) + 'C' + X(5) + ' 52 ' + X(4) + ' 18 ' + X(5) + ' 18" pathLength="1"/>';
      C.forEach(function (c, i) { h += '<circle cx="' + X(c[0]) + '" cy="' + Y(c[1]) + '" r="' + (i === 5 ? 6 : 4.5) + '" class="fx-ggr-' + (c[1] ? 'f' : 'p') + '" style="--fx-i:' + i + '"><title>' + c[2] + '</title></circle>'; });
      el.innerHTML = h + '<text x="' + X(0) + '" y="8">main</text><text x="' + X(2) + '" y="66">fonction/formulaire</text></svg><ol>' + C.map(function (c) { return '<li>' + c[2] + (c[1] ? ' <small>(branche)</small>' : '') + '</li>'; }).join('') + '</ol>';
    }
  });

  // Traduire une expression de planification en français
  FX.register('cron-explain', {
    setup: function (el) {
      var J = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'], M = ['', 'janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
      el.innerHTML = '<input aria-label="Expression de planification" value="' + (el.dataset.fxValue || '30 7 * * 1-5') + '" spellcheck="false"><div class="fx-crn">' + ['minute', 'heure', 'jour', 'mois', 'jour sem.'].map(function (f) { return '<span>' + f + '</span>'; }).join('') + '</div><p aria-live="polite"></p><div class="fx-crn-x">' + ['0 * * * *', '*/15 * * * *', '0 9 1 * *', '30 7 * * 1-5'].map(function (x) { return '<button type="button">' + x + '</button>'; }).join('') + '</div>';
      var i = el.querySelector('input'), p = el.querySelector('p');
      var list = function (v, f) { return v.split(',').map(function (x) { var r = x.split('-'); return r.length === 2 ? 'de ' + f(r[0]) + ' à ' + f(r[1]) : f(x); }).join(', '); };
      var run = function () {
        var F = i.value.trim().split(/\s+/);
        if (F.length !== 5 || !F.every(function (f) { return /^(\*|\*\/\d+|\d+(-\d+)?(,\d+(-\d+)?)*)$/.test(f); })) { p.textContent = 'Il faut cinq champs : minute, heure, jour, mois, jour de la semaine.'; el.classList.add('fx-bad'); return; }
        el.classList.remove('fx-bad');
        var mi = F[0], h = F[1], s;
        if (/^\*\/\d+$/.test(mi) && h === '*') s = 'Toutes les ' + mi.slice(2) + ' minutes';
        else if (mi === '*' && h === '*') s = 'Chaque minute';
        else if (h === '*') s = 'À la minute ' + list(mi, Number) + ' de chaque heure';
        else if (/^\d+$/.test(mi) && /^\d+$/.test(h)) s = 'À ' + h + ' h ' + String(mi).padStart(2, '0');
        else s = 'À la minute ' + list(mi, Number) + ', heure ' + list(h, Number);
        if (F[2] !== '*') s += ', le ' + list(F[2], function (x) { return x === '1' ? '1er' : x; }) + ' du mois';
        if (F[3] !== '*') s += ', en ' + list(F[3], function (x) { return M[+x] || x; });
        if (F[4] !== '*') s += ', ' + list(F[4], function (x) { return J[+x % 7] || x; });
        p.textContent = s + '.';
        p.classList.remove('fx-go'); void p.offsetWidth; p.classList.add('fx-go');
      };
      i.addEventListener('input', run);
      el.querySelectorAll('.fx-crn-x button').forEach(function (b) { b.addEventListener('click', function () { i.value = b.textContent; run(); }); });
      run();
    }
  });

  // Le contraste entre deux couleurs, et les seuils d'accessibilité
  FX.register('contrast-check', {
    setup: function (el) {
      el.innerHTML = '<div class="fx-cnc-i"><label>Texte <input type="color" value="' + (el.dataset.fxFg || '#5a6b7c') + '"></label><label>Fond <input type="color" value="' + (el.dataset.fxBg || '#ffffff') + '"></label></div><div class="fx-cnc-p"><b>Aa</b><span>Un texte d\'exemple</span></div><p aria-live="polite"></p><ul></ul>';
      var I = el.querySelectorAll('input'), pv = el.querySelector('.fx-cnc-p'), p = el.querySelector('p'), ul = el.querySelector('ul');
      var lum = function (h) { return [1, 3, 5].map(function (i) { var c = parseInt(h.substr(i, 2), 16) / 255; return c <= .03928 ? c / 12.92 : Math.pow((c + .055) / 1.055, 2.4); }).reduce(function (a, c, i) { return a + c * [.2126, .7152, .0722][i]; }, 0); };
      var run = function () {
        var a = lum(I[0].value), b = lum(I[1].value), r = (Math.max(a, b) + .05) / (Math.min(a, b) + .05);
        pv.style.color = I[0].value; pv.style.background = I[1].value;
        p.innerHTML = 'Contraste <b>' + r.toFixed(2).replace('.', ',') + ' : 1</b>';
        ul.innerHTML = [['AA texte courant', 4.5], ['AA grand texte', 3], ['AAA texte courant', 7]].map(function (t) { var ok = r >= t[1]; return '<li class="fx-' + (ok ? 'ok' : 'ko') + '">' + (ok ? '✓' : '✕') + ' ' + t[0] + ' (≥ ' + String(t[1]).replace('.', ',') + ')</li>'; }).join('');
      };
      I.forEach(function (x) { x.addEventListener('input', run); });
      run();
    }
  });

  // Que veut dire ce code de réponse HTTP ?
  FX.register('http-status', {
    setup: function (el) {
      var C = { 200: 'OK : la requête a réussi.', 201: 'Créé : la ressource a été créée.', 204: 'Pas de contenu : succès, sans corps de réponse.', 301: 'Déplacé définitivement.', 304: 'Non modifié : utilisez la version en cache.', 400: 'Requête incorrecte.', 401: 'Non authentifié.', 403: 'Interdit : authentifié, mais pas autorisé.', 404: 'Introuvable.', 409: 'Conflit avec l\'état actuel.', 429: 'Trop de requêtes : ralentissez.', 500: 'Erreur interne du serveur.', 502: 'Mauvaise passerelle.', 503: 'Service indisponible.' }, F = { 2: ['Succès', '#2eaf63'], 3: ['Redirection', '#2d6fd2'], 4: ['Erreur du client', '#e8930c'], 5: ['Erreur du serveur', '#d0261c'] };
      el.innerHTML = '<input type="number" min="100" max="599" value="' + U.num(el, 'fxCode', 404) + '" aria-label="Code HTTP"><div class="fx-hts" aria-live="polite"></div><div class="fx-hts-q">' + [200, 301, 401, 403, 429, 503].map(function (c) { return '<button type="button">' + c + '</button>'; }).join('') + '</div>';
      var i = el.querySelector('input'), d = el.querySelector('.fx-hts');
      var run = function () { var c = +i.value, f = F[Math.floor(c / 100)]; d.style.setProperty('--fx-c', f ? f[1] : '#8a8f98'); d.innerHTML = f ? '<small>' + f[0] + '</small><b>' + c + '</b><p>' + (C[c] || 'Code peu courant de la famille ' + Math.floor(c / 100) + 'xx.') + '</p>' : '<b>' + c + '</b><p>Code hors des familles standard.</p>'; d.classList.remove('fx-go'); void d.offsetWidth; d.classList.add('fx-go'); };
      i.addEventListener('input', run);
      el.querySelectorAll('.fx-hts-q button').forEach(function (b) { b.addEventListener('click', function () { i.value = b.textContent; run(); }); });
      run();
    }
  });

  // Quelle version suivante, selon le changement ?
  FX.register('semver-bump', {
    setup: function (el) {
      var v = (el.dataset.fxVersion || '2.4.7').split('.').map(Number), T = [['Majeure', 'Changement qui casse la compatibilité'], ['Mineure', 'Nouvelle fonction compatible'], ['Correctif', 'Correction sans nouveauté']];
      el.innerHTML = '<div class="fx-smv" aria-live="polite"></div><div class="fx-smv-b">' + T.map(function (t, i) { return '<button type="button" data-i="' + i + '"><b>' + t[0] + '</b><small>' + t[1] + '</small></button>'; }).join('') + '</div>';
      var d = el.querySelector('.fx-smv');
      var draw = function (ch) { d.innerHTML = v.map(function (n, i) { return '<span class="' + (ch !== undefined && i >= ch ? 'fx-ch' : '') + '">' + n + '</span>'; }).join('<i>.</i>'); };
      el.querySelectorAll('.fx-smv-b button').forEach(function (b) { b.addEventListener('click', function () { var i = +b.dataset.i; v[i]++; for (var j = i + 1; j < 3; j++) v[j] = 0; draw(i); }); });
      draw();
    }
  });

  // Encoder ou décoder en base 64
  FX.register('base64-convert', {
    setup: function (el) {
      el.innerHTML = '<textarea aria-label="Texte" spellcheck="false">Élan, café, été ☀</textarea><div class="fx-b64"><button type="button" data-d="e">Encoder ↓</button><button type="button" data-d="d">↑ Décoder</button></div><textarea aria-label="Base 64" spellcheck="false"></textarea><small aria-live="polite"></small>';
      var T = el.querySelectorAll('textarea'), s = el.querySelector('small');
      var enc = function () { var b = new TextEncoder().encode(T[0].value), bin = ''; b.forEach(function (x) { bin += String.fromCharCode(x); }); T[1].value = btoa(bin); s.textContent = b.length + ' octets encodés'; T[1].classList.remove('fx-go'); void T[1].offsetWidth; T[1].classList.add('fx-go'); };
      var dec = function () { try { var bin = atob(T[1].value.trim()), b = Uint8Array.from(bin, function (c) { return c.charCodeAt(0); }); T[0].value = new TextDecoder('utf-8', { fatal: true }).decode(b); s.textContent = 'Décodé'; T[0].classList.remove('fx-go'); void T[0].offsetWidth; T[0].classList.add('fx-go'); } catch (e) { s.textContent = 'Base 64 invalide'; } };
      el.querySelector('[data-d="e"]').addEventListener('click', enc); el.querySelector('[data-d="d"]').addEventListener('click', dec);
      enc();
    }
  });

  // Des tests qui s'exécutent un à un
  FX.register('test-runner', {
    setup: function (el) {
      var T = (el.dataset.fxItems || 'calcule le total du panier:1|applique la remise:1|refuse un code expiré:0|arrondit au centime:1|vide le panier:1').split('|').map(function (r) { var p = r.split(':'); return [p[0], p[1] === '1']; });
      el.innerHTML = '<button type="button">▶ Lancer les tests</button><ul></ul><p role="status"></p>';
      var b = el.querySelector('button'), ul = el.querySelector('ul'), p = el.querySelector('p');
      b.addEventListener('click', function () {
        b.disabled = true; ul.innerHTML = ''; p.textContent = ''; var k = 0, ok = 0, ms = 0;
        (function next() {
          if (k >= T.length) { p.innerHTML = '<b class="' + (ok === T.length ? 'fx-ok' : 'fx-ko') + '">' + ok + ' réussis, ' + (T.length - ok) + ' en échec</b> · ' + ms + ' ms'; b.disabled = false; return; }
          var t = T[k++], li = U.make('li', 'fx-run', ul), d = Math.round(U.rand(4, 60)); li.innerHTML = '<i></i>' + t[0]; ms += d;
          setTimeout(function () { li.className = t[1] ? 'fx-ok' : 'fx-ko'; li.querySelector('i').textContent = t[1] ? '✓' : '✕'; if (t[1]) ok++; else li.insertAdjacentHTML('beforeend', '<small>attendu : erreur, reçu : 0 €</small>'); next(); }, U.reduced ? 30 : 220 + d * 4);
        })();
      });
    }
  });

  // Expliquer un code, étape par étape, en éclairant les lignes concernées
  FX.register('code-highlight', {
    setup: function (el) {
      var C = (el.dataset.fxCode || 'const btn = document.querySelector("button");\nbtn.addEventListener("click", () => {\n  const n = Number(btn.dataset.n) + 1;\n  btn.dataset.n = n;\n  btn.textContent = n + " clics";\n});').split('\n'), S = JSON.parse(el.dataset.fxData || '[[[1],"On récupère le bouton."],[[2,6],"On écoute le clic."],[[3,4],"On incrémente le compteur."],[[5],"On met à jour le texte."]]'), k = 0;
      el.innerHTML = '<pre>' + C.map(function (l, i) { return '<span><i>' + (i + 1) + '</i>' + l.replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</span>'; }).join('') + '</pre><div class="fx-cdh"><button type="button" aria-label="Étape précédente">‹</button><p aria-live="polite"></p><button type="button" aria-label="Étape suivante">›</button></div>';
      var L = el.querySelectorAll('pre span'), p = el.querySelector('.fx-cdh p'), B = el.querySelectorAll('.fx-cdh button');
      var go = function (i) { k = (i + S.length) % S.length; var r = S[k][0], a = r[0], b = r[1] || r[0]; L.forEach(function (l, j) { l.classList.toggle('fx-on', j + 1 >= a && j + 1 <= b); }); el.classList.add('fx-focus'); p.innerHTML = '<b>' + (k + 1) + '/' + S.length + '</b> ' + S[k][1]; };
      B[0].addEventListener('click', function () { go(k - 1); }); B[1].addEventListener('click', function () { go(k + 1); });
      el._fxNext = function () { go(k + 1); };
      go(0);
    },
    trigger: function (el) { el._fxNext(); }
  });

  // Le poids des dépendances, brut ou compressé
  FX.register('bundle-size', {
    setup: function (el) {
      var D = (el.dataset.fxItems || 'graphiques:212:68|dates:72:18|utilitaires:24:8|icônes:180:41').split('|').map(function (r) { var p = r.split(':'); return [p[0], +p[1], +p[2]]; }), z = true;
      el.innerHTML = '<label><input type="checkbox" checked> Compressé (gzip)</label><ul></ul><p aria-live="polite"></p><small>Poids fictifs</small>';
      var ul = el.querySelector('ul'), p = el.querySelector('p');
      var draw = function () { var k = z ? 2 : 1, M = Math.max.apply(null, D.map(function (d) { return d[1]; })), tot = D.reduce(function (a, d) { return a + d[k]; }, 0); ul.innerHTML = D.slice().sort(function (a, b) { return b[k] - a[k]; }).map(function (d, i) { return '<li style="--fx-q:' + d[k] / M + ';--fx-i:' + i + '"><span>' + d[0] + '</span><i></i><b>' + d[k] + ' Ko</b></li>'; }).join(''); p.innerHTML = 'Total : <b>' + tot + ' Ko</b> · ≈ ' + (tot * 8 / 1600).toFixed(1).replace('.', ',') + ' s en connexion lente (1,6 Mbit/s)'; };
      el.querySelector('input').addEventListener('change', function (e) { z = e.target.checked; draw(); });
      draw();
    }
  });

  // L'arbre des dépendances d'un projet
  FX.register('dep-tree', {
    setup: function (el) {
      var T = JSON.parse(el.dataset.fxData || '{"mon-site@1.0.0":{"routeur@4.2.0":{"chemins@2.1.0":{}},"graphiques@3.0.1":{"couleurs@1.4.0":{},"formes@0.9.2":{"maths@2.0.0":{}}},"dates@2.30.1":{}}}'), n = 0;
      var node = function (o, top) { return '<ul' + (top ? ' role="tree" aria-label="Dépendances"' : ' role="group"') + '>' + Object.keys(o).map(function (k) { n++; var kids = Object.keys(o[k]).length, p = k.lastIndexOf('@'); return '<li role="treeitem"' + (kids ? ' aria-expanded="' + !!top + '"' : '') + '><span tabindex="-1">' + (kids ? '<i aria-hidden="true">▸</i>' : '<i aria-hidden="true">·</i>') + k.slice(0, p) + '<em>' + k.slice(p) + '</em></span>' + (kids ? node(o[k]) : '') + '</li>'; }).join('') + '</ul>'; };
      el.innerHTML = node(T, true) + '<small>' + (n - 1) + ' dépendances (fictives)</small>';
      var items = el.querySelectorAll('[aria-expanded]');
      items.forEach(function (li) { li.querySelector('span').addEventListener('click', function () { li.setAttribute('aria-expanded', li.getAttribute('aria-expanded') !== 'true'); }); });
      var all = function () { return [].filter.call(el.querySelectorAll('[role=treeitem] > span'), function (s) { return s.offsetParent; }); };
      var first = all()[0]; if (first) first.tabIndex = 0;
      el.addEventListener('keydown', function (e) { var A = all(), i = A.indexOf(document.activeElement); if (i < 0) return; var li = A[i].parentNode, mv = function (j) { if (A[j]) { A[i].tabIndex = -1; A[j].tabIndex = 0; A[j].focus(); } }; if (e.key === 'ArrowDown') { e.preventDefault(); mv(i + 1); } if (e.key === 'ArrowUp') { e.preventDefault(); mv(i - 1); } if (e.key === 'ArrowRight' && li.hasAttribute('aria-expanded')) li.setAttribute('aria-expanded', 'true'); if (e.key === 'ArrowLeft' && li.hasAttribute('aria-expanded')) li.setAttribute('aria-expanded', 'false'); });
    }
  });

  // Convertir un horodatage Unix en date, et l'inverse
  FX.register('timestamp-convert', {
    setup: function (el) {
      el.innerHTML = '<label>Horodatage (s) <input type="number" value="' + Math.floor(Date.now() / 1000) + '"></label><label>Date locale <input type="datetime-local" step="1"></label><p aria-live="polite"></p><button type="button">Maintenant</button>';
      var I = el.querySelectorAll('input'), p = el.querySelector('p');
      var fromTs = function () { var d = new Date(+I[0].value * 1000); if (isNaN(d)) return; var off = d.getTimezoneOffset() * 6e4; I[1].value = new Date(d - off).toISOString().slice(0, 19); show(d); };
      var fromDate = function () { var d = new Date(I[1].value); if (isNaN(d)) return; I[0].value = Math.floor(d / 1000); show(d); };
      var show = function (d) { var s = Math.round((d - Date.now()) / 1000), a = Math.abs(s), r = a < 60 ? a + ' s' : a < 3600 ? Math.round(a / 60) + ' min' : a < 86400 ? Math.round(a / 3600) + ' h' : Math.round(a / 86400) + ' j'; p.innerHTML = '<code>' + d.toISOString() + '</code><span>' + (Math.abs(s) < 2 ? 'maintenant' : s < 0 ? 'il y a ' + r : 'dans ' + r) + '</span>'; };
      I[0].addEventListener('input', fromTs); I[1].addEventListener('input', fromDate);
      el.querySelector('button').addEventListener('click', function () { I[0].value = Math.floor(Date.now() / 1000); fromTs(); });
      fromTs();
    }
  });

  // Générer des identifiants uniques
  FX.register('uuid-gen', {
    setup: function (el) {
      var gen = function () { if (window.crypto && crypto.randomUUID) return crypto.randomUUID(); var b = new Uint8Array(16); crypto.getRandomValues(b); b[6] = b[6] & 15 | 64; b[8] = b[8] & 63 | 128; var h = [].map.call(b, function (x) { return ('0' + x.toString(16)).slice(-2); }).join(''); return h.slice(0, 8) + '-' + h.slice(8, 12) + '-' + h.slice(12, 16) + '-' + h.slice(16, 20) + '-' + h.slice(20); };
      el.innerHTML = '<ol aria-live="polite"></ol><div><button type="button" class="fx-uid-g">Générer</button><label><input type="number" min="1" max="5" value="3"> identifiants</label></div><small></small>';
      var ol = el.querySelector('ol'), n = el.querySelector('input'), s = el.querySelector('small');
      var run = function () { ol.innerHTML = ''; for (var i = 0; i < Math.min(5, +n.value || 1); i++) { var li = U.make('li', '', ol), v = gen(); li.style.setProperty('--fx-i', i); li.innerHTML = '<code>' + v + '</code><button type="button" aria-label="Copier ' + v + '">⧉</button>'; } };
      ol.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; var v = b.previousSibling.textContent; if (navigator.clipboard) navigator.clipboard.writeText(v).catch(function () {}); s.textContent = 'Copié : ' + v.slice(0, 8) + '…'; b.textContent = '✓'; setTimeout(function () { b.textContent = '⧉'; }, 1200); });
      el.querySelector('.fx-uid-g').addEventListener('click', run);
      run();
    }
  });

  // Dessiner sa courbe d'accélération à la main
  FX.register('easing-editor', {
    setup: function (el) {
      var P = [.25, .1, .25, 1], drag = -1;
      el.innerHTML = '<svg viewBox="-10 -40 120 160" aria-hidden="true"><rect x="0" y="0" width="100" height="100" class="fx-ese-g"/><path class="fx-ese-c"/><line class="fx-ese-l1"/><line class="fx-ese-l2"/><circle r="5" data-p="0"/><circle r="5" data-p="1"/></svg><div class="fx-ese-r"><i></i></div><code aria-live="polite"></code><button type="button">Rejouer</button>';
      var svg = el.querySelector('svg'), C = el.querySelectorAll('circle'), path = el.querySelector('.fx-ese-c'), L1 = el.querySelector('.fx-ese-l1'), L2 = el.querySelector('.fx-ese-l2'), code = el.querySelector('code'), ball = el.querySelector('.fx-ese-r i');
      var draw = function () { var x1 = P[0] * 100, y1 = 100 - P[1] * 100, x2 = P[2] * 100, y2 = 100 - P[3] * 100; path.setAttribute('d', 'M0 100C' + x1 + ' ' + y1 + ' ' + x2 + ' ' + y2 + ' 100 0'); C[0].setAttribute('cx', x1); C[0].setAttribute('cy', y1); C[1].setAttribute('cx', x2); C[1].setAttribute('cy', y2); L1.setAttribute('x1', 0); L1.setAttribute('y1', 100); L1.setAttribute('x2', x1); L1.setAttribute('y2', y1); L2.setAttribute('x1', 100); L2.setAttribute('y1', 0); L2.setAttribute('x2', x2); L2.setAttribute('y2', y2); code.textContent = 'cubic-bezier(' + P.map(function (v) { return +v.toFixed(2); }).join(', ') + ')'; };
      var play = function () { ball.style.transition = 'none'; ball.style.left = '0'; void ball.offsetWidth; ball.style.transition = 'left 1s ' + code.textContent; ball.style.left = 'calc(100% - 14px)'; };
      C.forEach(function (c) { c.addEventListener('pointerdown', function (e) { drag = +c.dataset.p; svg.setPointerCapture(e.pointerId); }); });
      svg.addEventListener('pointermove', function (e) { if (drag < 0) return; var pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; var q = pt.matrixTransform(svg.getScreenCTM().inverse()); P[drag * 2] = U.clamp(q.x / 100, 0, 1); P[drag * 2 + 1] = U.clamp((100 - q.y) / 100, -.4, 1.4); draw(); });
      svg.addEventListener('pointerup', function () { if (drag >= 0) play(); drag = -1; });
      el.querySelector('button').addEventListener('click', play);
      draw(); play();
    }
  });

  // Un journal en direct, filtrable par niveau
  FX.register('log-tail', {
    setup: function (el) {
      var M = [['INFO', 'Requête GET /accueil 200 en 42 ms'], ['INFO', 'Utilisateur connecté'], ['WARN', 'Réponse lente de la base : 870 ms'], ['INFO', 'Requête POST /panier 201'], ['ERROR', 'Échec d\'envoi du courriel, nouvelle tentative'], ['DEBUG', 'Cache réchauffé : 120 entrées']], on = { INFO: 1, WARN: 1, ERROR: 1, DEBUG: 0 }, run = true;
      el.innerHTML = '<div class="fx-lgt-f">' + Object.keys(on).map(function (k) { return '<button type="button" aria-pressed="' + !!on[k] + '" class="fx-lv-' + k + '">' + k + '</button>'; }).join('') + '<button type="button" class="fx-lgt-p" aria-pressed="false">❚❚</button></div><ol></ol><small>Journal simulé</small>';
      var ol = el.querySelector('ol');
      el.querySelectorAll('.fx-lgt-f [class^="fx-lv"]').forEach(function (b) { b.addEventListener('click', function () { on[b.textContent] = !on[b.textContent]; b.setAttribute('aria-pressed', !!on[b.textContent]); el.classList.toggle('fx-hide-' + b.textContent, !on[b.textContent]); }); });
      var pb = el.querySelector('.fx-lgt-p'); pb.setAttribute('aria-label', 'Mettre en pause'); pb.addEventListener('click', function () { run = !run; pb.setAttribute('aria-pressed', !run); pb.textContent = run ? '❚❚' : '▶'; pb.setAttribute('aria-label', run ? 'Mettre en pause' : 'Reprendre'); });
      el.classList.add('fx-hide-DEBUG');
      var add = function () { if (!run || U.reduced) return; var m = M[Math.floor(Math.random() * M.length)], li = document.createElement('li'); li.className = 'fx-lv-' + m[0]; li.innerHTML = '<time>' + new Date().toLocaleTimeString('fr-FR') + '</time> <b>' + m[0] + '</b> ' + m[1]; ol.appendChild(li); while (ol.children.length > 30) ol.firstChild.remove(); ol.scrollTop = ol.scrollHeight; };
      for (var i = 0; i < 4; i++) { var r = run; add(); }
      setInterval(add, 1100);
    }
  });

  // Construire un filtre condition par condition
  FX.register('query-builder', {
    setup: function (el) {
      var F = ['ville', 'âge', 'abonné'], O = ['=', '≠', '>', '<'];
      el.innerHTML = '<div class="fx-qbd"></div><div class="fx-qbd-a"><button type="button">+ Condition</button><select aria-label="Liaison"><option>ET</option><option>OU</option></select></div><pre aria-live="polite"></pre>';
      var box = el.querySelector('.fx-qbd'), pre = el.querySelector('pre'), j = el.querySelector('.fx-qbd-a select');
      var out = function () { var R = [].map.call(box.children, function (r) { var s = r.querySelectorAll('select'), v = r.querySelector('input').value || '…'; return s[0].value + ' ' + s[1].value + ' ' + (isNaN(v) || v === '…' ? '"' + v + '"' : v); }); pre.textContent = R.length ? 'OÙ ' + R.join('\n  ' + j.value + ' ') : '(aucun filtre)'; };
      var add = function (f, o, v) { var r = U.make('div', 'fx-qbd-r', box); r.innerHTML = '<select aria-label="Champ">' + F.map(function (x) { return '<option' + (x === f ? ' selected' : '') + '>' + x + '</option>'; }).join('') + '</select><select aria-label="Opérateur">' + O.map(function (x) { return '<option' + (x === o ? ' selected' : '') + '>' + x + '</option>'; }).join('') + '</select><input aria-label="Valeur" value="' + (v || '') + '"><button type="button" aria-label="Retirer la condition">×</button>'; r.addEventListener('input', out); r.addEventListener('change', out); r.querySelector('button').addEventListener('click', function () { r.remove(); out(); }); out(); };
      el.querySelector('.fx-qbd-a button').addEventListener('click', function () { add('ville', '=', ''); box.lastChild.querySelector('input').focus(); });
      j.addEventListener('change', out);
      add('ville', '=', 'Nantes'); add('âge', '>', '30');
    }
  });

  // Voir une mise en page s'adapter à la largeur d'écran
  FX.register('breakpoint-preview', {
    setup: function (el) {
      var B = [[0, 'Mobile', 1], [600, 'Tablette', 2], [1000, 'Bureau', 3]];
      el.innerHTML = '<input type="range" min="320" max="1400" step="10" value="' + U.num(el, 'fxWidth', 760) + '" aria-label="Largeur simulée"><div class="fx-bpv"><div class="fx-bpv-g">' + Array.from({ length: 6 }, function (_, i) { return '<i>' + (i + 1) + '</i>'; }).join('') + '</div></div><p aria-live="polite"></p>';
      var r = el.querySelector('input'), box = el.querySelector('.fx-bpv'), g = el.querySelector('.fx-bpv-g'), p = el.querySelector('p');
      var run = function () { var w = +r.value, k = 0; B.forEach(function (b, i) { if (w >= b[0]) k = i; }); box.style.width = (40 + (w - 320) / 1080 * 60) + '%'; g.style.gridTemplateColumns = 'repeat(' + B[k][2] + ', 1fr)'; p.innerHTML = '<b>' + w + ' px</b> · ' + B[k][1] + ' · ' + B[k][2] + ' colonne' + (B[k][2] > 1 ? 's' : ''); if (el._k !== k) { g.classList.remove('fx-go'); void g.offsetWidth; g.classList.add('fx-go'); el._k = k; } };
      r.addEventListener('input', run);
      run();
    }
  });

  // Écrire en Markdown et voir le résultat en direct
  FX.register('markdown-preview', {
    setup: function (el) {
      el.innerHTML = '<textarea aria-label="Texte en Markdown" spellcheck="false"># Titre\nDu texte en **gras**, en *italique* et du `code`.\n\n- un point\n- un autre\n\n[Un lien](https://exemple.fr)</textarea><div class="fx-mdp" aria-live="polite"></div>';
      var t = el.querySelector('textarea'), o = el.querySelector('.fx-mdp');
      var inline = function (s) { return s.replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/\*([^*]+)\*/g, '<em>$1</em>').replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" rel="noopener">$1</a>'); };
      var run = function () {
        var L = t.value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').split('\n'), h = '', inList = false;
        L.forEach(function (l) { var m; if ((m = l.match(/^- (.*)/))) { if (!inList) { h += '<ul>'; inList = true; } h += '<li>' + inline(m[1]) + '</li>'; return; } if (inList) { h += '</ul>'; inList = false; } if ((m = l.match(/^(#{1,3}) (.*)/))) h += '<h' + (m[1].length + 3) + '>' + inline(m[2]) + '</h' + (m[1].length + 3) + '>'; else if (l.trim()) h += '<p>' + inline(l) + '</p>'; });
        if (inList) h += '</ul>';
        o.innerHTML = h;
      };
      t.addEventListener('input', run);
      run();
    }
  });

  // Deux approches qui font la course
  FX.register('perf-race', {
    entrance: true,
    setup: function (el) {
      var A = [el.dataset.fxA || 'Boucle naïve', U.num(el, 'fxAms', 840)], B = [el.dataset.fxB || 'Avec index', U.num(el, 'fxBms', 95)], M = Math.max(A[1], B[1]);
      el.innerHTML = [A, B].map(function (x, i) { return '<div style="--fx-d:' + x[1] / M * 2 + 's"><span>' + x[0] + '</span><i></i><b>' + x[1] + ' ms</b></div>'; }).join('') + '<p>' + (A[1] > B[1] ? B[0] : A[0]) + ' est <b>' + (Math.max(A[1], B[1]) / Math.min(A[1], B[1])).toFixed(1).replace('.', ',') + ' fois plus rapide</b> · mesures fictives</p>';
    }
  });

  // Des variables d'environnement, secrets masqués
  FX.register('env-vars', {
    setup: function (el) {
      var V = [['NODE_ENV', 'production', false], ['API_URL', 'https://api.exemple.fr', false], ['API_KEY', 'demo_k3y_fictive_123', true]];
      el.innerHTML = '<ul></ul><div class="fx-env-a"><button type="button" data-a="add">+ Variable</button><button type="button" data-a="exp">Voir le fichier</button></div><pre hidden></pre>';
      var ul = el.querySelector('ul'), pre = el.querySelector('pre');
      var draw = function () { ul.innerHTML = V.map(function (v, i) { return '<li><input aria-label="Nom" value="' + v[0] + '" data-i="' + i + '" data-k="0"><input aria-label="Valeur de ' + v[0] + '" type="' + (v[2] ? 'password' : 'text') + '" value="' + v[1] + '" data-i="' + i + '" data-k="1"><button type="button" data-i="' + i + '" aria-pressed="' + v[2] + '" aria-label="Secret">🔒</button></li>'; }).join(''); exp(); };
      var exp = function () { pre.textContent = V.map(function (v) { return v[0] + '=' + (v[2] ? '••••••••' : v[1]); }).join('\n'); };
      ul.addEventListener('input', function (e) { var t = e.target; V[+t.dataset.i][+t.dataset.k] = t.dataset.k === '0' ? t.value.toUpperCase().replace(/[^A-Z0-9_]/g, '_') : t.value; if (t.dataset.k === '0') t.value = V[+t.dataset.i][0]; exp(); });
      ul.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; V[+b.dataset.i][2] = !V[+b.dataset.i][2]; draw(); });
      el.querySelector('[data-a="add"]').addEventListener('click', function () { V.push(['NOUVELLE_VARIABLE', '', false]); draw(); ul.lastChild.querySelector('input').focus(); });
      el.querySelector('[data-a="exp"]').addEventListener('click', function (e) { pre.hidden = !pre.hidden; e.target.textContent = pre.hidden ? 'Voir le fichier' : 'Masquer le fichier'; });
      draw();
    }
  });
})(window.FX);
