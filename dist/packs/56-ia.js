/* Pack 56 — Intelligence artificielle */
(function (FX) {
  'use strict';
  var U = FX.util;

  // Une réponse d'assistant qui s'écrit au fil de l'eau
  FX.register('chat-stream', {
    setup: function (el) {
      el._fxQ = el.dataset.fxQuestion || 'Comment garder mon basilic en forme ?';
      el._fxA = el.dataset.fxAnswer || 'Placez-le au soleil, arrosez dès que la terre sèche en surface, et pincez les fleurs dès qu\'elles apparaissent : il gardera ses feuilles tendres plus longtemps.';
      el.innerHTML = '<p class="fx-cst-q">' + el._fxQ + '</p><p class="fx-cst-a" aria-live="off"></p><button type="button">Arrêter</button><small>Réponse d\'exemple, rédigée à l\'avance</small>';
      el.querySelector('button').addEventListener('click', function () { el._fxStop = true; });
      el._fxRun = function () {
        var a = el.querySelector('.fx-cst-a'), b = el.querySelector('button'), W = el._fxA.split(/(\s+)/), i = 0, id = (el._fxId || 0) + 1; el._fxId = id; el._fxStop = false; a.textContent = ''; a.classList.add('fx-typing'); b.hidden = false;
        (function next() { if (id !== el._fxId) return; if (el._fxStop || i >= W.length) { a.classList.remove('fx-typing'); b.hidden = true; a.setAttribute('aria-live', 'polite'); a.textContent = a.textContent + (el._fxStop && i < W.length ? ' […]' : ''); return; } a.textContent += W.slice(i, i += Math.ceil(U.rand(1, 4))).join(''); setTimeout(next, U.reduced ? 0 : U.rand(40, 140)); })();
      };
      el._fxRun();
    },
    trigger: function (el) { el._fxRun(); }
  });

  // Reformuler un message selon le ton voulu
  FX.register('tone-rewrite', {
    setup: function (el) {
      var T = JSON.parse(el.dataset.fxData || '{"Original":"Le dossier n\'est toujours pas arrivé, c\'est pénible.","Courtois":"Je me permets de revenir vers vous : le dossier ne nous est pas encore parvenu.","Direct":"Le dossier n\'est pas arrivé. Pouvez-vous l\'envoyer aujourd\'hui ?","Chaleureux":"Petit coucou ! Le dossier ne semble pas encore arrivé, tout va bien de votre côté ?"}');
      el.innerHTML = '<div role="radiogroup" aria-label="Ton"></div><p aria-live="polite"></p><small>Versions d\'exemple, rédigées à l\'avance</small>';
      var g = el.querySelector('[role=radiogroup]'), p = el.querySelector('p');
      Object.keys(T).forEach(function (k, i) { var b = U.make('button', '', g); b.type = 'button'; b.setAttribute('role', 'radio'); b.textContent = k; b.addEventListener('click', function () { g.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-checked', x === b); }); p.innerHTML = T[k] + ' <em>' + T[k].split(/\s+/).length + ' mots</em>'; p.classList.remove('fx-go'); void p.offsetWidth; p.classList.add('fx-go'); }); if (!i) b.click(); });
    }
  });

  // Ce que le modèle pense voir, avec ses probabilités
  FX.register('class-confidence', {
    entrance: true,
    setup: function (el) {
      var C = (el.dataset.fxItems || 'Chat:0.62|Renard:0.27|Chien:0.08|Lapin:0.03').split('|').map(function (r) { var p = r.split(':'); return [p[0], +p[1]]; }).sort(function (a, b) { return b[1] - a[1]; }), doubt = C[0][1] < .7;
      el.innerHTML = '<ul>' + C.map(function (c, i) { return '<li style="--fx-q:' + c[1] + ';--fx-i:' + i + '" class="' + (i ? '' : 'fx-top') + '"><span>' + c[0] + '</span><i></i><b>' + Math.round(c[1] * 100) + ' %</b></li>'; }).join('') + '</ul><p>' + (doubt ? '⚠ Confiance modérée : une vérification humaine est conseillée.' : 'Résultat net.') + '</p><small>Résultat d\'exemple</small>';
    }
  });

  // Estimer la longueur d'une consigne
  FX.register('token-counter', {
    setup: function (el) {
      var L = U.num(el, 'fxLimit', 200);
      el.innerHTML = '<textarea aria-label="Consigne">Résume ce compte rendu de réunion en cinq points, en gardant les décisions et les dates.</textarea><div class="fx-tkc"><i></i></div><p aria-live="polite"></p><small>Estimation approximative : environ 4 caractères par unité.</small>';
      var t = el.querySelector('textarea'), p = el.querySelector('p');
      var run = function () { var n = Math.ceil(t.value.length / 4), q = n / L; el.style.setProperty('--fx-q', Math.min(1, q)); el.dataset.fxState = q > 1 ? 'over' : q > .8 ? 'warn' : 'ok'; p.textContent = '≈ ' + n + ' / ' + L + ' unités' + (q > 1 ? ' · trop long' : ''); };
      t.addEventListener('input', run);
      run();
    }
  });

  // Le réglage de « température », expliqué par l'exemple
  FX.register('temperature-demo', {
    setup: function (el) {
      var V = [['Le chat dort.', 'Le chat dort.', 'Le chat dort.'], ['Le chat dort.', 'Le chat somnole.', 'Le chat se repose.'], ['Le chat rêve de sardines.', 'Le chat ronronne au soleil.', 'Le chat médite sur le canapé.'], ['Le chat compose une symphonie de ronrons.', 'Le chat négocie avec la lune.', 'Le chat, philosophe, ignore le lundi.']];
      el.innerHTML = '<p>Complétez : « Le chat… »</p><label>Température <input type="range" min="0" max="3" value="1" aria-valuetext="modérée"></label><ol aria-live="polite"></ol><small>Exemples rédigés pour illustrer</small>';
      var r = el.querySelector('input'), ol = el.querySelector('ol'), N = ['très basse', 'modérée', 'élevée', 'très élevée'];
      var run = function () { var k = +r.value; r.setAttribute('aria-valuetext', N[k]); el.style.setProperty('--fx-t', k / 3); ol.innerHTML = V[k].map(function (v, i) { return '<li style="--fx-i:' + i + '">' + v + '</li>'; }).join(''); };
      r.addEventListener('input', run);
      run();
    }
  });

  // Dire clairement ce que l'IA a fait dans un contenu
  FX.register('ai-disclosure', {
    setup: function (el) {
      var L = { aide: ['Aidé par une IA', 'Relecture et suggestions de formulation. Texte écrit et vérifié par l\'équipe.', '#2eaf63'], mixte: ['Coécrit avec une IA', 'Premier jet généré, puis réécrit et vérifié par l\'équipe.', '#e8930c'], genere: ['Généré par une IA', 'Contenu produit automatiquement, relu avant publication.', '#6b4fa0'] }, k = L[el.dataset.fxLevel] || L.aide, id = 'fxaid' + Math.floor(U.rand(1e5, 1e6));
      el.style.setProperty('--fx-c', k[2]);
      el.innerHTML = '<button type="button" aria-expanded="false" aria-controls="' + id + '"><i aria-hidden="true">✦</i>' + k[0] + '</button><p id="' + id + '" hidden>' + k[1] + '</p>';
      var b = el.querySelector('button'), p = el.querySelector('p');
      b.addEventListener('click', function () { var o = p.hidden; p.hidden = !o; b.setAttribute('aria-expanded', o); });
    }
  });

  // Une réponse dont chaque phrase renvoie à sa source
  FX.register('answer-citations', {
    setup: function (el) {
      var S = (el.dataset.fxItems || 'Guide du jardinier (fictif)|Fiche horticole régionale (fictive)').split('|');
      el.innerHTML = '<p>Le basilic aime la chaleur <sup><button type="button" data-s="0">1</button></sup> et craint le gel dès 5 °C <sup><button type="button" data-s="1">2</button></sup>. Pincer les fleurs prolonge la récolte <sup><button type="button" data-s="0">1</button></sup>.</p><ol>' + S.map(function (s, i) { return '<li data-s="' + i + '" tabindex="-1"><a href="#">' + s + '</a></li>'; }).join('') + '</ol>';
      var L = el.querySelectorAll('ol li');
      el.querySelectorAll('sup button').forEach(function (b) { var on = function (v) { L[+b.dataset.s].classList.toggle('fx-on', v); b.classList.toggle('fx-on', v); }; b.addEventListener('mouseenter', function () { on(true); }); b.addEventListener('mouseleave', function () { on(false); }); b.addEventListener('focus', function () { on(true); }); b.addEventListener('blur', function () { on(false); }); b.addEventListener('click', function () { L[+b.dataset.s].focus(); }); });
    }
  });

  // Une image qui émerge du bruit, étape par étape
  FX.register('denoise-reveal', {
    entrance: true,
    setup: function (el) {
      var N = U.num(el, 'fxSteps', 20);
      el.insertAdjacentHTML('beforeend', '<svg class="fx-dnr-n" aria-hidden="true"><filter id="fxdn' + (el._id = Math.floor(U.rand(1e5, 1e6))) + '"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2"/></filter><rect width="100%" height="100%" filter="url(#fxdn' + el._id + ')"/></svg><output aria-live="off"></output>');
      el._fxN = N;
    },
    enter: function (el) {
      var o = el.querySelector('output'), N = el._fxN, run = (el._fxRun || 0) + 1; el._fxRun = run;
      U.tween(el, U.reduced ? 1 : 2200, function (p) { if (run !== el._fxRun) return; var k = Math.round(p * N); el.style.setProperty('--fx-p', p); o.textContent = k < N ? 'Étape ' + k + ' / ' + N : 'Terminé'; });
    }
  });
})(window.FX);
