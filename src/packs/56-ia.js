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

  // Une carte où les mots proches par le sens se regroupent
  FX.register('embedding-map', {
    entrance: true,
    setup: function (el) {
      var W = [['chat', 20, 25, 0], ['chien', 28, 18, 0], ['lapin', 15, 35, 0], ['pomme', 70, 22, 1], ['poire', 78, 30, 1], ['cerise', 66, 34, 1], ['voiture', 50, 78, 2], ['vélo', 60, 72, 2], ['train', 42, 84, 2]], C = ['#ff6a3d', '#2eaf63', '#2d6fd2'];
      el.innerHTML = '<div class="fx-emb"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"></svg>' + W.map(function (w, i) { return '<button type="button" style="left:' + w[1] + '%;top:' + w[2] + '%;--fx-c:' + C[w[3]] + ';--fx-i:' + i + '">' + w[0] + '</button>'; }).join('') + '</div><p aria-live="polite">Touchez un mot pour voir ses plus proches voisins · carte d\'exemple</p>';
      var svg = el.querySelector('svg'), p = el.querySelector('p');
      el.querySelectorAll('.fx-emb button').forEach(function (b, i) { b.addEventListener('click', function () { var d = W.map(function (w, j) { return [j, Math.hypot(w[1] - W[i][1], w[2] - W[i][2])]; }).filter(function (x) { return x[0] !== i; }).sort(function (a, c) { return a[1] - c[1]; }).slice(0, 2); svg.innerHTML = d.map(function (x) { return '<line x1="' + W[i][1] + '" y1="' + W[i][2] + '" x2="' + W[x[0]][1] + '" y2="' + W[x[0]][2] + '" pathLength="1"/>'; }).join(''); p.innerHTML = 'Voisins de <b>' + W[i][0] + '</b> : ' + d.map(function (x) { return W[x[0]][0]; }).join(', '); el.querySelectorAll('.fx-emb button').forEach(function (x, j) { x.classList.toggle('fx-on', j === i || d.some(function (y) { return y[0] === j; })); }); }); });
    }
  });

  // Sur quels mots le modèle s'appuie-t-il ?
  FX.register('attention-weights', {
    setup: function (el) {
      var W = 'Le chat a mangé la souris car elle était lente'.split(' '), A = { 7: [0, .05, .05, .1, .05, .6, .05, 0, .05, .05], 1: [.2, 0, .1, .4, 0, .2, 0, 0, 0, .1], 3: [0, .45, .05, 0, .05, .4, 0, .02, 0, .03] };
      el.innerHTML = '<p>' + W.map(function (w, i) { return '<button type="button" data-i="' + i + '"' + (A[i] ? '' : ' disabled') + '>' + w + '</button>'; }).join(' ') + '</p><output aria-live="polite">Touchez « chat », « mangé » ou « elle » · poids d\'exemple</output>';
      var B = el.querySelectorAll('p button'), o = el.querySelector('output');
      B.forEach(function (b) { if (b.disabled) return; b.addEventListener('click', function () { var a = A[b.dataset.i], top = a.indexOf(Math.max.apply(null, a)); B.forEach(function (x, j) { x.style.setProperty('--fx-w', a[j]); x.classList.toggle('fx-src', x === b); }); el.classList.add('fx-on'); o.innerHTML = '« <b>' + W[b.dataset.i] + '</b> » regarde surtout « <b>' + W[top] + '</b> »'; }); });
    }
  });

  // Dire si une réponse était utile
  FX.register('answer-feedback', {
    setup: function (el) {
      el.innerHTML = '<div class="fx-afb"><span>Cette réponse vous a-t-elle aidé ?</span><button type="button" aria-pressed="false" aria-label="Utile">👍</button><button type="button" aria-pressed="false" aria-label="Pas utile">👎</button></div><div class="fx-afb-r" hidden><span>Pourquoi ?</span>' + ['Inexact', 'Incomplet', 'Hors sujet', 'Trop long'].map(function (r) { return '<button type="button">' + r + '</button>'; }).join('') + '</div><output aria-live="polite"></output>';
      var B = el.querySelectorAll('.fx-afb button'), R = el.querySelector('.fx-afb-r'), o = el.querySelector('output');
      B.forEach(function (b, i) { b.addEventListener('click', function () { B.forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); b.classList.remove('fx-go'); void b.offsetWidth; b.classList.add('fx-go'); R.hidden = i === 0; o.textContent = i ? '' : 'Merci pour votre retour !'; }); });
      R.querySelectorAll('button').forEach(function (b) { b.addEventListener('click', function () { R.hidden = true; o.textContent = 'Merci : « ' + b.textContent.toLowerCase() + ' » est noté.'; el.dispatchEvent(new CustomEvent('fx:feedback', { bubbles: true, detail: b.textContent })); }); });
    }
  });

  // Plusieurs versions d'une réponse, à feuilleter
  FX.register('answer-versions', {
    setup: function (el) {
      var V = (el.dataset.fxItems || 'Arrosez le basilic dès que la terre est sèche en surface.|Le basilic aime une terre légèrement humide : arrosez peu, mais souvent.|Un arrosage par jour en été, deux par semaine le reste de l\'année, suffit généralement.').split('|'), k = V.length - 1;
      el.innerHTML = '<p aria-live="polite"></p><div class="fx-avr"><button type="button" aria-label="Version précédente">‹</button><span></span><button type="button" aria-label="Version suivante">›</button><button type="button" class="fx-avr-r">↻ Nouvelle version</button></div><small>Versions d\'exemple</small>';
      var p = el.querySelector('p'), s = el.querySelector('.fx-avr span'), B = el.querySelectorAll('.fx-avr button'), dir = 1;
      var show = function () { p.textContent = V[k]; p.style.setProperty('--fx-d', dir); p.classList.remove('fx-go'); void p.offsetWidth; p.classList.add('fx-go'); s.textContent = (k + 1) + ' / ' + V.length; B[0].disabled = !k; B[1].disabled = k === V.length - 1; };
      B[0].addEventListener('click', function () { dir = -1; k--; show(); }); B[1].addEventListener('click', function () { dir = 1; k++; show(); });
      B[2].addEventListener('click', function () { dir = 1; k = (k + 1) % V.length; show(); });
      show();
    }
  });

  // Une transcription qui s'écrit pendant qu'on parle
  FX.register('speech-transcript', {
    entrance: true,
    setup: function (el) {
      el._fxW = (el.dataset.fxText || 'Bonjour à tous, nous allons parler du port~porc de Saint-Malo et de ses marées.').split(' ');
      el.innerHTML = '<div class="fx-spt"><i aria-hidden="true"></i><span>Transcription en direct (simulée)</span></div><p aria-live="off"></p>';
    },
    enter: function (el) {
      var p = el.querySelector('p'), W = el._fxW, i = 0, run = (el._fxRun || 0) + 1; el._fxRun = run; p.innerHTML = '';
      (function next() {
        if (run !== el._fxRun) return;
        if (i >= W.length) { el.classList.add('fx-end'); p.setAttribute('aria-live', 'polite'); return; }
        var w = W[i++], s = document.createElement('span'), alt = w.split('~');
        if (alt.length > 1) { s.className = 'fx-tmp'; s.textContent = alt[1] + ' '; setTimeout(function () { s.className = 'fx-fix'; s.textContent = alt[0] + ' '; }, U.reduced ? 0 : 700); } else s.textContent = w + ' ';
        p.appendChild(s); setTimeout(next, U.reduced ? 0 : U.rand(160, 320));
      })();
    }
  });

  // Un résumé à la longueur voulue
  FX.register('summary-length', {
    setup: function (el) {
      var S = ['La mairie rénove le port.', 'La mairie rénove le port pour 4 M€ : quais refaits et nouveaux pontons d\'ici l\'été.', 'La mairie engage 4 M€ pour rénover le port. Les quais seront refaits, de nouveaux pontons accueilleront les voiliers d\'ici l\'été, et la circulation sera réduite pendant les travaux.'], full = 420;
      el.innerHTML = '<label>Longueur <input type="range" min="0" max="2" value="1" aria-valuetext="moyen"></label><p aria-live="polite"></p><small></small>';
      var r = el.querySelector('input'), p = el.querySelector('p'), s = el.querySelector('small'), N = ['très court', 'moyen', 'détaillé'];
      var run = function () { var k = +r.value, w = S[k].split(/\s+/).length; r.setAttribute('aria-valuetext', N[k]); p.textContent = S[k]; p.classList.remove('fx-go'); void p.offsetWidth; p.classList.add('fx-go'); s.textContent = w + ' mots au lieu de ' + full + ' · résumé d\'exemple'; };
      r.addEventListener('input', run);
      run();
    }
  });

  // Deviner la langue d'un texte
  FX.register('lang-detect', {
    setup: function (el) {
      var L = { 'Français': 'le la les des et est un une pour que dans pas', 'Anglais': 'the and is are of to in for not you that', 'Espagnol': 'el los las y es un una para que en por no', 'Allemand': 'der die das und ist ein eine nicht zu mit auf', 'Italien': 'il lo gli e è un una per che non della' };
      el.innerHTML = '<textarea aria-label="Texte à analyser">The tide is coming in and the boats are back in the harbour.</textarea><div class="fx-lgd" aria-live="polite"></div><small>Détection simple par mots courants</small>';
      var t = el.querySelector('textarea'), d = el.querySelector('.fx-lgd');
      var run = function () {
        var W = t.value.toLowerCase().match(/[\p{L}]+/gu) || [], S = Object.keys(L).map(function (k) { var set = L[k].split(' '); return [k, W.filter(function (w) { return set.indexOf(w) >= 0; }).length]; }).sort(function (a, b) { return b[1] - a[1]; }), tot = S.reduce(function (a, s) { return a + s[1]; }, 0);
        d.innerHTML = tot ? S.slice(0, 3).map(function (s, i) { var q = s[1] / tot; return '<div class="' + (i ? '' : 'fx-top') + '" style="--fx-q:' + q + '"><span>' + s[0] + '</span><i></i><b>' + Math.round(q * 100) + ' %</b></div>'; }).join('') : '<p>Écrivez quelques mots…</p>';
      };
      t.addEventListener('input', run);
      run();
    }
  });

  // Le ton d'un avis, mesuré mot à mot
  FX.register('sentiment-meter', {
    setup: function (el) {
      var P = 'super génial parfait excellent bon bien rapide aimable merci agréable propre délicieux top ravi'.split(' '), N = 'nul mauvais lent sale froid cher décevant horrible retard bruyant impoli cassé jamais déçu'.split(' ');
      el.innerHTML = '<textarea aria-label="Avis à analyser">Accueil aimable et plats délicieux, mais service un peu lent.</textarea><div class="fx-snm"><i></i></div><p aria-live="polite"></p>';
      var t = el.querySelector('textarea'), p = el.querySelector('p');
      var run = function () { var W = t.value.toLowerCase().match(/[\p{L}]+/gu) || [], pos = W.filter(function (w) { return P.indexOf(w) >= 0; }), neg = W.filter(function (w) { return N.indexOf(w) >= 0; }), s = pos.length + neg.length ? (pos.length - neg.length) / (pos.length + neg.length) : 0; el.style.setProperty('--fx-s', (s + 1) / 2); p.innerHTML = (s > .3 ? '😊 Plutôt positif' : s < -.3 ? '😞 Plutôt négatif' : '😐 Mitigé') + '<small>' + (pos.length ? '+ ' + pos.join(', ') : '') + (neg.length ? ' · − ' + neg.join(', ') : '') + '</small>'; };
      t.addEventListener('input', run);
      run();
    }
  });

  // Extraire le texte d'un ticket, zone par zone
  FX.register('ocr-scan', {
    entrance: true,
    setup: function (el) {
      var Z = (el.dataset.fxItems || 'BOULANGERIE DU PORT|Baguette 1,20|Croissant x2 2,40|TOTAL 3,60 €').split('|');
      el.innerHTML = '<div class="fx-ocr"><i class="fx-ocr-l" aria-hidden="true"></i>' + Z.map(function (z, i) { return '<span style="--fx-i:' + i + '">' + z + '</span>'; }).join('') + '</div><pre aria-live="off"></pre>';
      el._fxZ = Z;
    },
    enter: function (el) {
      var pre = el.querySelector('pre'), Z = el._fxZ, run = (el._fxRun || 0) + 1; el._fxRun = run; pre.textContent = '';
      Z.forEach(function (z, i) { setTimeout(function () { if (run === el._fxRun) pre.textContent += z + '\n'; if (i === Z.length - 1) pre.setAttribute('aria-live', 'polite'); }, U.reduced ? 0 : 500 + i * 450); });
    }
  });

  // Des réponses rapides suggérées
  FX.register('smart-replies', {
    setup: function (el) {
      var M = el.dataset.fxMessage || 'On se retrouve à 18 h au café du port ?', R = (el.dataset.fxItems || 'Parfait, à tout à l\'heure !|Je serai un peu en retard|On peut dire 18 h 30 ?').split('|');
      el.innerHTML = '<p class="fx-smr-m">' + M + '</p><div class="fx-smr">' + R.map(function (r, i) { return '<button type="button" style="--fx-i:' + i + '">' + r + '</button>'; }).join('') + '</div><form><input aria-label="Votre réponse" placeholder="Écrire un message"><button aria-label="Envoyer">➤</button></form>';
      var f = el.querySelector('form'), i = f.querySelector('input');
      el.querySelectorAll('.fx-smr button').forEach(function (b) { b.addEventListener('click', function () { i.value = b.textContent; i.focus(); i.classList.remove('fx-go'); void i.offsetWidth; i.classList.add('fx-go'); }); });
      f.addEventListener('submit', function (e) { e.preventDefault(); if (!i.value.trim()) return; var s = document.createElement('p'); s.className = 'fx-smr-s'; s.textContent = i.value; f.parentNode.insertBefore(s, f); i.value = ''; el.querySelector('.fx-smr').remove(); });
    }
  });

  // Un brouillon généré, relu et validé par une personne
  FX.register('human-review', {
    setup: function (el) {
      el.innerHTML = '<div class="fx-hrv"><small class="fx-hrv-s"></small><p contenteditable="true" aria-label="Brouillon à relire">Votre commande est arrivée et sera livrée demain entre 8 h et 12 h. N\'hésitez pas à nous contacter.</p></div><div class="fx-hrv-b"><button type="button" data-a="edit">✎ Corriger</button><button type="button" data-a="ok">✓ Valider</button></div><output aria-live="polite"></output>';
      var s = el.querySelector('.fx-hrv-s'), p = el.querySelector('p'), o = el.querySelector('output'), st = 'draft';
      var set = function (v) { st = v; el.dataset.fxState = v; s.textContent = { draft: 'Brouillon généré · à relire', edit: 'En cours de correction', ok: 'Validé par une personne' }[v]; p.contentEditable = v !== 'ok'; };
      p.addEventListener('input', function () { if (st !== 'edit') set('edit'); });
      el.querySelector('[data-a="edit"]').addEventListener('click', function () { set('edit'); p.focus(); });
      el.querySelector('[data-a="ok"]').addEventListener('click', function () { set('ok'); o.textContent = 'Message validé, prêt à être envoyé (démonstration).'; });
      set('draft');
    }
  });

  // La mémoire de la conversation, qui se remplit
  FX.register('context-gauge', {
    setup: function (el) {
      var max = U.num(el, 'fxMax', 100), used = U.num(el, 'fxUsed', 62), P = [['Consignes', 8, '#6b4fa0'], ['Documents', 30, '#2d6fd2'], ['Échanges', used - 38, '#ff6a3d']];
      el.innerHTML = '<div class="fx-ctx"></div><p aria-live="polite"></p><button type="button">Ajouter un message</button><small>Unités indicatives</small>';
      var box = el.querySelector('.fx-ctx'), p = el.querySelector('p');
      var draw = function () { var t = P.reduce(function (a, x) { return a + x[1]; }, 0); box.innerHTML = P.map(function (x) { return '<i style="flex:' + x[1] + ';background:' + x[2] + '" title="' + x[0] + ' : ' + x[1] + '"></i>'; }).join('') + '<i style="flex:' + Math.max(0, max - t) + '" class="fx-ctx-f"></i>'; var q = t / max; el.dataset.fxState = q >= 1 ? 'full' : q >= .85 ? 'warn' : 'ok'; p.textContent = Math.round(q * 100) + ' % utilisés' + (q >= 1 ? ' · les premiers échanges seront résumés' : q >= .85 ? ' · bientôt plein' : ''); };
      el.querySelector('button').addEventListener('click', function () { P[2][1] += 7; draw(); });
      draw();
    }
  });

  // Les étapes d'un assistant qui accomplit une tâche
  FX.register('agent-steps', {
    setup: function (el) {
      var S = JSON.parse(el.dataset.fxData || '[["🧭","Comprendre la demande","Trouver un créneau commun mardi"],["📅","Consulter les agendas","3 agendas lus"],["🔍","Chercher les créneaux libres","2 créneaux trouvés"],["✋","Demander confirmation","En attente de votre choix"]]');
      el.innerHTML = '<ol></ol><button type="button">Lancer la tâche</button><small>Déroulé simulé</small>';
      var ol = el.querySelector('ol'), b = el.querySelector('button');
      b.addEventListener('click', function () { b.disabled = true; ol.innerHTML = ''; var k = 0; (function next() { if (k >= S.length) { b.disabled = false; b.textContent = 'Relancer'; return; } var s = S[k++], li = U.make('li', 'fx-run', ol); li.innerHTML = '<i aria-hidden="true">' + s[0] + '</i><span><b>' + s[1] + '</b><small>…</small></span>'; setTimeout(function () { li.className = k === S.length ? 'fx-wait' : 'fx-done'; li.querySelector('small').textContent = s[2]; next(); }, U.reduced ? 50 : 800); })(); });
    }
  });

  // Les passages incertains d'une réponse, signalés
  FX.register('uncertain-spans', {
    setup: function (el) {
      el.innerHTML = '<p>Le phare de la pointe a été construit <button type="button" data-w="Date non retrouvée dans les sources consultées.">vers 1850</button> et mesure <button type="button" data-w="Deux sources donnent des hauteurs différentes.">32 mètres</button>. Il est ouvert à la visite l\'été.</p><label><input type="checkbox" checked> Afficher les incertitudes</label><output aria-live="polite"></output>';
      var o = el.querySelector('output');
      el.querySelectorAll('p button').forEach(function (b) { b.addEventListener('click', function () { o.innerHTML = '⚠ « ' + b.textContent + ' » : ' + b.dataset.w; }); });
      el.querySelector('input').addEventListener('change', function (e) { el.classList.toggle('fx-off', !e.target.checked); o.textContent = ''; });
    }
  });

  // Deux réponses à l'aveugle : laquelle préférez-vous ?
  FX.register('blind-compare', {
    setup: function (el) {
      var A = [['Réponse A', 'Arrosez le basilic dès que la terre sèche, sans le noyer.', 'Rédigée par une personne'], ['Réponse B', 'Un arrosage modéré, quand le sol est sec en surface, lui convient.', 'Générée par un outil']];
      el.innerHTML = '<p>Comment arroser son basilic ?</p><div class="fx-blc">' + A.map(function (a, i) { return '<button type="button" data-i="' + i + '"><b>' + a[0] + '</b><span>' + a[1] + '</span><em hidden>' + a[2] + '</em></button>'; }).join('') + '</div><output aria-live="polite">Votez, puis la source sera révélée · exemple fictif</output>';
      var B = el.querySelectorAll('.fx-blc button'), o = el.querySelector('output');
      B.forEach(function (b) { b.addEventListener('click', function () { B.forEach(function (x) { x.disabled = true; x.querySelector('em').hidden = false; x.classList.toggle('fx-pick', x === b); }); o.textContent = 'Vous avez préféré la ' + b.querySelector('b').textContent.toLowerCase() + ' : ' + b.querySelector('em').textContent.toLowerCase() + '.'; el.classList.add('fx-shown'); }); });
    }
  });

  // Annoter des exemples un par un
  FX.register('dataset-label', {
    setup: function (el) {
      var X = (el.dataset.fxItems || 'Livraison rapide, merci !|Le colis est arrivé abîmé.|Où en est ma commande ?|Produit conforme, rien à redire.').split('|'), L = [['Positif', '1'], ['Négatif', '2'], ['Question', '3']], k = 0, R = [];
      el.innerHTML = '<div class="fx-dsl-b"><i></i></div><blockquote aria-live="polite"></blockquote><div class="fx-dsl">' + L.map(function (l) { return '<button type="button"><kbd>' + l[1] + '</kbd> ' + l[0] + '</button>'; }).join('') + '</div><small></small>';
      var q = el.querySelector('blockquote'), s = el.querySelector('small'), B = el.querySelectorAll('.fx-dsl button');
      var show = function () { el.style.setProperty('--fx-q', k / X.length); if (k >= X.length) { q.textContent = '✓ Lot terminé : ' + R.join(', ') + '.'; B.forEach(function (b) { b.disabled = true; }); s.textContent = ''; return; } q.textContent = '« ' + X[k] + ' »'; q.classList.remove('fx-go'); void q.offsetWidth; q.classList.add('fx-go'); s.textContent = 'Exemple ' + (k + 1) + ' / ' + X.length + ' · touches 1, 2, 3'; };
      var pick = function (i) { if (k >= X.length) return; R.push(L[i][0].toLowerCase()); k++; show(); };
      B.forEach(function (b, i) { b.addEventListener('click', function () { pick(i); }); });
      el.tabIndex = 0;
      el.addEventListener('keydown', function (e) { var i = '123'.indexOf(e.key); if (i >= 0) pick(i); });
      show();
    }
  });

  // Un modèle de consigne à compléter
  FX.register('prompt-template', {
    setup: function (el) {
      var T = el.dataset.fxTemplate || 'Rédige un {format} de {longueur} pour annoncer {sujet} à {public}, sur un ton {ton}.', V = { format: 'courriel', longueur: '5 lignes', sujet: 'la fermeture estivale', public: 'nos clients', ton: 'chaleureux' };
      var keys = (T.match(/\{(\w+)\}/g) || []).map(function (k) { return k.slice(1, -1); });
      el.innerHTML = '<div class="fx-ptp">' + keys.map(function (k) { return '<label>' + k + ' <input data-k="' + k + '" value="' + (V[k] || '') + '"></label>'; }).join('') + '</div><pre aria-live="polite"></pre><button type="button">Copier</button>';
      var pre = el.querySelector('pre');
      var run = function () { pre.innerHTML = T.replace(/\{(\w+)\}/g, function (m, k) { var v = el.querySelector('[data-k="' + k + '"]').value.replace(/&/g, '&amp;').replace(/</g, '&lt;'); return '<mark>' + (v || '…') + '</mark>'; }); };
      el.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', run); });
      el.querySelector('button').addEventListener('click', function (e) { if (navigator.clipboard) navigator.clipboard.writeText(pre.textContent).catch(function () {}); e.target.textContent = 'Copié ✓'; setTimeout(function () { e.target.textContent = 'Copier'; }, 1500); });
      run();
    }
  });
})(window.FX);
