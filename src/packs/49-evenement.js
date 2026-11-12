/* Pack 49 — Événements */
(function (FX) {
  'use strict';
  var U = FX.util;

  // Le compte à rebours avant l'ouverture des portes
  FX.register('doors-open', {
    setup: function (el) {
      var at = el.dataset.fxDate ? new Date(el.dataset.fxDate) : new Date(Date.now() + U.num(el, 'fxSeconds', 5400) * 1000), prev = '';
      el.innerHTML = '<small>Ouverture des portes</small><div class="fx-dop" role="timer" aria-live="off"></div><p></p>';
      var d = el.querySelector('.fx-dop'), p = el.querySelector('p');
      var go = function () {
        var l = Math.max(0, Math.ceil((at - Date.now()) / 1000));
        if (!l) { clearInterval(iv); el.classList.add('fx-open'); d.innerHTML = '<b>Portes ouvertes</b>'; p.textContent = 'Bienvenue !'; return; }
        var s = [Math.floor(l / 3600), Math.floor(l / 60) % 60, l % 60].map(function (n) { return String(n).padStart(2, '0'); });
        d.innerHTML = s.map(function (x, i) { return '<span' + (prev && prev[i] !== x ? ' class="fx-tk"' : '') + '>' + x + '</span>'; }).join('<i>:</i>');
        prev = s;
        p.textContent = 'à ' + at.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
        d.setAttribute('aria-label', 'Ouverture dans ' + s[0] + ' h ' + s[1] + ' min');
      };
      var iv = setInterval(go, 1000);
      go();
    }
  });

  // Choisir sa zone sur le plan de la salle
  FX.register('arena-zones', {
    setup: function (el) {
      var Z = [['Fosse', 'M30 22h40v24H30Z', 45, true], ['Gradin gauche', 'M6 14h20v44H6Z', 38, true], ['Gradin droit', 'M74 14h20v44H74Z', 38, false], ['Balcon', 'M10 62h80v10H10Z', 25, true]];
      el.innerHTML = '<svg viewBox="0 0 100 76" aria-hidden="true"><rect x="28" y="2" width="44" height="12" rx="2" class="fx-azn-s"/><text x="50" y="10">Scène</text>' + Z.map(function (z, i) { return '<path d="' + z[1] + '" data-i="' + i + '" class="' + (z[3] ? '' : 'fx-off') + '"/>'; }).join('') + '</svg><div class="fx-azn" role="radiogroup" aria-label="Zone"></div><p aria-live="polite">Choisissez une zone · tarifs fictifs</p>';
      var g = el.querySelector('.fx-azn'), p = el.querySelector('p'), P = el.querySelectorAll('svg path');
      Z.forEach(function (z, i) {
        var b = U.make('button', '', g); b.type = 'button'; b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', 'false'); b.disabled = !z[3];
        b.innerHTML = z[0] + ' <b>' + (z[3] ? z[2] + ' €' : 'Complet') + '</b>';
        var pick = function () { if (!z[3]) return; g.querySelectorAll('button').forEach(function (x, j) { x.setAttribute('aria-checked', j === i); }); P.forEach(function (x, j) { x.classList.toggle('fx-on', j === i); }); p.innerHTML = '<b>' + z[0] + '</b> · ' + z[2] + ' € la place'; };
        b.addEventListener('click', pick); P[i].addEventListener('click', pick);
      });
    }
  });

  // Composer son badge de participant
  FX.register('attendee-badge', {
    setup: function (el) {
      var R = { 'Participant': '#2d6fd2', 'Intervenant': '#ff6a3d', 'Organisation': '#2eaf63', 'Presse': '#6b4fa0' };
      el.innerHTML = '<div class="fx-atb"><i></i><div class="fx-atb-c"><small>' + (el.dataset.fxEvent || 'Rencontres du Littoral 2027') + '</small><b>Votre nom</b><span></span><em aria-hidden="true"></em></div></div><div class="fx-atb-f"><input aria-label="Nom" placeholder="Votre nom" maxlength="24"><select aria-label="Rôle">' + Object.keys(R).map(function (k) { return '<option>' + k + '</option>'; }).join('') + '</select></div>';
      var c = el.querySelector('.fx-atb-c'), b = c.querySelector('b'), s = c.querySelector('span'), i = el.querySelector('input'), sel = el.querySelector('select'), em = c.querySelector('em');
      var pat = ''; for (var k = 0; k < 25; k++) pat += '<u style="opacity:' + (Math.random() > .5 ? 1 : .15) + '"></u>'; em.innerHTML = pat;
      var upd = function () { b.textContent = i.value || 'Votre nom'; s.textContent = sel.value; c.style.setProperty('--fx-c', R[sel.value]); };
      i.addEventListener('input', upd);
      sel.addEventListener('change', function () { upd(); el.classList.remove('fx-go'); void el.offsetWidth; el.classList.add('fx-go'); });
      upd();
    }
  });

  // Le programme de deux salles en parallèle, avec ses favoris
  FX.register('agenda-tracks', {
    setup: function (el) {
      var S = JSON.parse(el.dataset.fxData || '[[0,9,10,"Ouverture"],[0,10,11.5,"Littoral et climat"],[0,11.5,12.5,"Table ronde"],[1,9.5,10.5,"Atelier données"],[1,10.5,12,"Cartographie"],[1,12,12.5,"Démo"]]'), T = ['Salle A', 'Salle B'], a = 9, b = 13, now = U.num(el, 'fxNow', 11), H = 34;
      var h = '<div class="fx-agt"><div class="fx-agt-h">' + T.map(function (t) { return '<b>' + t + '</b>'; }).join('') + '</div><div class="fx-agt-g" style="height:' + (b - a) * H + 'px">';
      for (var t = a; t < b; t++) h += '<span style="top:' + (t - a) * H + 'px">' + t + ' h</span>';
      S.forEach(function (s, i) { h += '<button type="button" aria-pressed="false" style="left:calc(28px + ' + s[0] + ' * (100% - 28px) / 2);top:' + (s[1] - a) * H + 'px;height:' + ((s[2] - s[1]) * H - 2) + 'px;--fx-i:' + i + '"' + (now >= s[1] && now < s[2] ? ' class="fx-live"' : '') + '>' + s[3] + '</button>'; });
      el.innerHTML = h + '<i style="top:' + (now - a) * H + 'px" aria-hidden="true"></i></div></div><small>Touchez une session pour l\'ajouter à vos favoris · programme fictif</small>';
      el.querySelectorAll('.fx-agt-g button').forEach(function (x) { x.addEventListener('click', function () { x.setAttribute('aria-pressed', x.getAttribute('aria-pressed') !== 'true'); }); });
    }
  });

  // La grille des intervenants, bio au survol
  FX.register('speaker-grid', {
    setup: function (el) {
      var S = (el.dataset.fxItems || 'Inès Faure:Climat côtier:Suit le recul des dunes depuis dix ans.|Noé Variel:Données ouvertes:Cartographe des marées.|Lou Berthe:Design:Dessine des outils pour les élus.|Sacha Ivel:Énergie:Ingénieure en éolien en mer.').split('|').map(function (r) { return r.split(':'); }), C = ['#ff6a3d', '#2d6fd2', '#2eaf63', '#6b4fa0'];
      el.innerHTML = S.map(function (s, i) { var ini = s[0].split(' ').map(function (w) { return w[0]; }).join(''); return '<div class="fx-spg" tabindex="0" style="--fx-c:' + C[i % 4] + ';--fx-i:' + i + '"><i aria-hidden="true">' + ini + '</i><b>' + s[0] + '</b><small>' + s[1] + '</small><p>' + s[2] + '</p></div>'; }).join('') + '<em>Intervenants fictifs</em>';
    }
  });

  // Répondre à une invitation : oui, peut-être, non
  FX.register('rsvp-toggle', {
    setup: function (el) {
      var C = { 'Oui': U.num(el, 'fxYes', 23), 'Peut-être': U.num(el, 'fxMaybe', 8), 'Non': U.num(el, 'fxNo', 4) }, me = null;
      el.innerHTML = '<p>' + (el.dataset.fxQuestion || 'Serez-vous là samedi ?') + '</p><div class="fx-rsv" role="radiogroup" aria-label="Votre réponse"></div><div class="fx-rsv-s" aria-hidden="true"></div><small aria-live="polite"></small>';
      var g = el.querySelector('.fx-rsv'), st = el.querySelector('.fx-rsv-s'), s = el.querySelector('small');
      var draw = function () { g.querySelectorAll('button').forEach(function (b) { var k = b.dataset.k; b.setAttribute('aria-checked', k === me); b.querySelector('b').textContent = C[k]; }); var n = Math.min(6, C['Oui']); st.innerHTML = ''; for (var i = 0; i < n; i++) { var a = U.make('i', i === n - 1 && me === 'Oui' ? 'fx-me' : '', st); a.textContent = i === n - 1 && me === 'Oui' ? 'Moi' : ''; a.style.setProperty('--fx-h', i * 50); } s.textContent = me ? 'Réponse enregistrée : ' + me.toLowerCase() : 'Les autres réponses sont fictives.'; };
      Object.keys(C).forEach(function (k) { var b = U.make('button', '', g); b.type = 'button'; b.setAttribute('role', 'radio'); b.dataset.k = k; b.innerHTML = k + ' <b></b>'; b.addEventListener('click', function () { if (me) C[me]--; me = me === k ? null : k; if (me) C[me]++; draw(); }); });
      draw();
    }
  });

  // Une affiche de festival qui se compose ligne par ligne
  FX.register('lineup-poster', {
    entrance: true,
    setup: function (el) {
      var L = (el.dataset.fxItems || 'Les Marées Hautes|Nova Sel · Ébène Club|Clara Brume · Les Phares · Halo').split('|');
      el.innerHTML = '<small>' + (el.dataset.fxDates || '18 · 19 · 20 juin') + '</small><b class="fx-lnp-t">' + (el.dataset.fxTitle || 'Festival du Port') + '</b>' + L.map(function (l, i) { return '<p style="--fx-i:' + i + ';--fx-s:' + (18 - i * 3.5) + 'px">' + l + '</p>'; }).join('') + '<small>Programmation fictive</small>';
    }
  });

  // Scanner un bracelet à l'entrée
  FX.register('wristband-scan', {
    setup: function (el) {
      var used = false;
      el.innerHTML = '<div class="fx-wbs"><i class="fx-wbs-l"></i><span>' + (el.dataset.fxCode || 'PASS 3 JOURS · N° 00000') + '</span></div><button type="button">Scanner</button><p role="status"></p>';
      var b = el.querySelector('button'), p = el.querySelector('p');
      el._fxScan = function () {
        el.classList.remove('fx-ok', 'fx-ko'); el.classList.add('fx-scan'); b.disabled = true; p.textContent = 'Lecture…';
        setTimeout(function () { el.classList.remove('fx-scan'); el.classList.add(used ? 'fx-ko' : 'fx-ok'); p.textContent = used ? 'Déjà scanné à ' + used : 'Accès autorisé, bon festival !'; if (!used) used = new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }); b.disabled = false; b.textContent = 'Scanner à nouveau'; }, U.reduced ? 100 : 900);
      };
      b.addEventListener('click', el._fxScan);
    },
    trigger: function (el) { el._fxScan(); }
  });

  // Des projecteurs qui balaient la scène
  FX.register('stage-lights', {
    setup: function (el) {
      var C = (el.dataset.fxColors || '#ff3d7f|#3dc8ff|#ffd23d').split('|'), t = el.innerHTML;
      el.innerHTML = C.map(function (c, i) { return '<i style="--fx-c:' + c + ';--fx-i:' + i + ';left:' + (20 + i * 30) + '%" aria-hidden="true"></i>'; }).join('') + '<div class="fx-stl">' + t + '</div><b aria-hidden="true"></b>';
    }
  });

  // Sa place sur la liste d'attente, qui avance
  FX.register('waitlist-position', {
    setup: function (el) {
      var n = U.num(el, 'fxPosition', 14), start = n, rate = U.num(el, 'fxEvery', 2500);
      el.innerHTML = '<small>Liste d\'attente</small><b aria-live="polite"></b><div class="fx-wlp"><i></i></div><p></p>';
      var b = el.querySelector('b'), p = el.querySelector('p');
      var draw = function () { b.textContent = n ? n + 'e' : 'Place obtenue !'; el.style.setProperty('--fx-q', 1 - n / start); p.textContent = n ? (n <= 5 ? 'Très bonnes chances' : n <= 15 ? 'Chances raisonnables' : 'Chances faibles') + ' · simulation' : 'Un e-mail de confirmation vous attend.'; el.classList.toggle('fx-won', !n); b.classList.remove('fx-go'); void b.offsetWidth; b.classList.add('fx-go'); };
      var iv = setInterval(function () { if (U.reduced) return; if (n > 0) { n--; draw(); } else clearInterval(iv); }, rate);
      draw();
    }
  });

  // Donner son avis sur une session, en un toucher
  FX.register('session-feedback', {
    setup: function (el) {
      var F = [['😞', 'Décevant'], ['😐', 'Moyen'], ['🙂', 'Bien'], ['😃', 'Très bien'], ['🤩', 'Excellent']];
      el.innerHTML = '<p>' + (el.dataset.fxQuestion || 'Qu\'avez-vous pensé de cette session ?') + '</p><div class="fx-ssf" role="radiogroup" aria-label="Note">' + F.map(function (f, i) { return '<button type="button" role="radio" aria-checked="false" aria-label="' + f[1] + '" style="--fx-i:' + i + '">' + f[0] + '</button>'; }).join('') + '</div><form hidden><input aria-label="Commentaire facultatif" placeholder="Un mot ? (facultatif)"><button>Envoyer</button></form><output aria-live="polite"></output>';
      var B = el.querySelectorAll('[role=radio]'), f = el.querySelector('form'), o = el.querySelector('output'), k = -1;
      B.forEach(function (b, i) { b.addEventListener('click', function () { k = i; B.forEach(function (x, j) { x.setAttribute('aria-checked', j === i); }); f.hidden = false; o.textContent = F[i][1] + ', merci !'; }); });
      f.addEventListener('submit', function (e) { e.preventDefault(); el.dispatchEvent(new CustomEvent('fx:feedback', { bubbles: true, detail: { note: k + 1, comment: f.querySelector('input').value } })); f.hidden = true; o.textContent = 'Avis envoyé, merci pour votre retour.'; el.classList.add('fx-sent'); });
    }
  });

  // Un applaudimètre : chaque clic fait monter l'ambiance
  FX.register('applause-meter', {
    setup: function (el) {
      var v = 0, best = 0;
      el.innerHTML = '<div class="fx-apm"><i></i><b></b></div><button type="button">👏 Applaudir</button><small aria-live="polite">Record : 0 %</small>';
      var i = el.querySelector('.fx-apm i'), rec = el.querySelector('.fx-apm b'), s = el.querySelector('small'), btn = el.querySelector('button');
      btn.addEventListener('click', function () { v = Math.min(100, v + 9); if (v > best) { best = Math.round(v); s.textContent = 'Record : ' + best + ' %'; } btn.classList.remove('fx-go'); void btn.offsetWidth; btn.classList.add('fx-go'); });
      el._fxDecay = function (dt) { v = Math.max(0, v - dt * .012); i.style.height = v + '%'; i.style.filter = 'hue-rotate(' + (-v * 1.2) + 'deg)'; rec.style.bottom = best + '%'; };
    },
    tick: function (el, dt) { if (el._fxDecay) el._fxDecay(dt); }
  });

  // Un photomaton : 3, 2, 1, flash !
  FX.register('photo-booth', {
    setup: function (el) {
      el.innerHTML = '<div class="fx-phb"><div class="fx-phb-s" aria-hidden="true"><i></i><i></i></div><b aria-live="assertive"></b><span class="fx-phb-f"></span></div><button type="button">📸 Photo</button><div class="fx-phb-p" aria-live="polite"></div>';
      var c = el.querySelector('.fx-phb b'), f = el.querySelector('.fx-phb-f'), btn = el.querySelector('button'), out = el.querySelector('.fx-phb-p');
      btn.addEventListener('click', function () {
        btn.disabled = true; var n = 3;
        var step = function () {
          if (n) { c.textContent = n--; c.classList.remove('fx-go'); void c.offsetWidth; c.classList.add('fx-go'); setTimeout(step, U.reduced ? 200 : 700); return; }
          c.textContent = ''; f.classList.remove('fx-go'); void f.offsetWidth; f.classList.add('fx-go');
          out.innerHTML = '<figure><div></div><figcaption>' + (el.dataset.fxCaption || 'Soirée du port') + ' · ' + new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }) + '</figcaption></figure>';
          btn.disabled = false;
        };
        step();
      });
    }
  });

  // Trouver un exposant sur le plan du salon
  FX.register('stand-finder', {
    setup: function (el) {
      var E = (el.dataset.fxItems || 'A1:Atelier Bois Clair|A2:Café Torréfié|A3:Studio Vélo|B1:Énergie Vent|B2:Bois et Fer|B3:Jardins Secs|C1:Céramique Bleue|C2:Vélos Cargo|C3:Thé du Port').split('|').map(function (r) { return r.split(':'); });
      el.innerHTML = '<input type="search" aria-label="Chercher un exposant" placeholder="Chercher un exposant…"><div class="fx-stf">' + E.map(function (e) { return '<span data-n="' + e[1].toLowerCase() + '" title="' + e[1] + '">' + e[0] + '</span>'; }).join('') + '</div><ul aria-live="polite"></ul>';
      var i = el.querySelector('input'), S = el.querySelectorAll('.fx-stf span'), ul = el.querySelector('ul');
      var norm = function (s) { return s.normalize('NFD').replace(/[̀-ͯ]/g, ''); };
      var run = function () { var q = norm(i.value.trim().toLowerCase()), n = []; S.forEach(function (s, k) { var on = q.length > 1 && norm(s.dataset.n).indexOf(q) >= 0; s.classList.toggle('fx-on', on); s.classList.toggle('fx-dim', q.length > 1 && !on); if (on) n.push(E[k]); }); ul.innerHTML = q.length > 1 ? (n.length ? n.map(function (e) { return '<li><b>' + e[0] + '</b> ' + e[1] + '</li>'; }).join('') : '<li>Aucun exposant</li>') : ''; };
      i.addEventListener('input', run);
    }
  });

  // Les questions du public, classées par votes
  FX.register('qna-upvote', {
    setup: function (el) {
      var Q = (el.dataset.fxItems || 'Comment mesurez-vous le recul des dunes ?:12|Les données sont-elles ouvertes ?:9|Quel coût pour une commune ?:5').split('|').map(function (r) { var i = r.lastIndexOf(':'); return { t: r.slice(0, i), v: +r.slice(i + 1), me: false }; });
      el.innerHTML = '<ol></ol><form><input aria-label="Votre question" placeholder="Posez une question…"><button>Envoyer</button></form>';
      var ol = el.querySelector('ol'), f = el.querySelector('form');
      var draw = function () {
        var first = {}; ol.querySelectorAll('li').forEach(function (li) { first[li.dataset.t] = li.getBoundingClientRect().top; });
        Q.sort(function (a, b) { return b.v - a.v; });
        ol.innerHTML = Q.map(function (q) { return '<li data-t="' + q.t.replace(/"/g, '&quot;') + '"><button type="button" aria-pressed="' + q.me + '" aria-label="Voter pour : ' + q.t.replace(/"/g, '&quot;') + '">▲<b>' + q.v + '</b></button><span>' + q.t + '</span></li>'; }).join('');
        ol.querySelectorAll('li').forEach(function (li, i) { var y = first[li.dataset.t]; if (y !== undefined && !U.reduced) { var d = y - li.getBoundingClientRect().top; if (d) li.animate([{ transform: 'translateY(' + d + 'px)' }, { transform: 'none' }], { duration: 400, easing: 'cubic-bezier(.2,.8,.2,1)' }); } li.querySelector('button').addEventListener('click', function () { var q = Q.filter(function (x) { return x.t === li.dataset.t; })[0]; q.me = !q.me; q.v += q.me ? 1 : -1; draw(); }); });
      };
      f.addEventListener('submit', function (e) { e.preventDefault(); var t = f.querySelector('input').value.trim(); if (!t) return; Q.push({ t: t, v: 0, me: false }); f.reset(); draw(); });
      draw();
    }
  });

  // Choisir son tarif et le nombre de billets
  FX.register('ticket-tiers', {
    setup: function (el) {
      var T = (el.dataset.fxItems || 'Lève-tôt:19:0|Normal:29:120|Soutien:45:30').split('|').map(function (r) { var p = r.split(':'); return [p[0], +p[1], +p[2]]; }), k = 1, q = 1;
      el.innerHTML = '<div class="fx-tkt" role="radiogroup" aria-label="Tarif"></div><div class="fx-tkt-q"><button type="button" aria-label="Un billet de moins">−</button><span aria-live="polite"></span><button type="button" aria-label="Un billet de plus">+</button></div><p aria-live="polite"></p>';
      var g = el.querySelector('.fx-tkt'), Bq = el.querySelectorAll('.fx-tkt-q button'), sq = el.querySelector('.fx-tkt-q span'), p = el.querySelector('p');
      var draw = function () { g.querySelectorAll('button').forEach(function (b, i) { b.setAttribute('aria-checked', i === k); }); q = Math.min(q, T[k][2], 8); sq.textContent = q + ' billet' + (q > 1 ? 's' : ''); p.innerHTML = 'Total : <b>' + (q * T[k][1]).toLocaleString('fr-FR') + ' €</b> <small>frais inclus, tarifs fictifs</small>'; p.classList.remove('fx-go'); void p.offsetWidth; p.classList.add('fx-go'); };
      T.forEach(function (t, i) { var b = U.make('button', '', g); b.type = 'button'; b.setAttribute('role', 'radio'); b.disabled = !t[2]; b.innerHTML = '<span>' + t[0] + '</span><b>' + t[1] + ' €</b><small>' + (t[2] ? (t[2] < 40 ? 'Plus que ' + t[2] : 'Disponible') : 'Épuisé') + '</small>'; b.addEventListener('click', function () { k = i; draw(); }); });
      Bq[0].addEventListener('click', function () { q = Math.max(1, q - 1); draw(); });
      Bq[1].addEventListener('click', function () { q = Math.min(8, q + 1); draw(); });
      draw();
    }
  });

  // Une carte « réservez la date », avec ajout à l'agenda
  FX.register('save-the-date', {
    setup: function (el) {
      var t = el.dataset.fxTitle || 'Fête du Port', d = el.dataset.fxDate ? new Date(el.dataset.fxDate) : new Date(Date.now() + 45 * 864e5), place = el.dataset.fxPlace || 'Quai des Pêcheurs';
      el.innerHTML = '<small>Réservez la date</small><div class="fx-std"><b>' + d.getDate() + '</b><span>' + d.toLocaleDateString('fr-FR', { month: 'long' }) + '</span></div><strong>' + t + '</strong><em>' + place + ' · événement fictif</em><button type="button">📅 Ajouter à mon agenda</button>';
      el.querySelector('button').addEventListener('click', function () {
        var f = function (x) { return x.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z'; }, e = new Date(+d + 3 * 36e5);
        var ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Ideotheque//save-the-date//FR', 'BEGIN:VEVENT', 'UID:' + Date.now() + '@ideotheque', 'DTSTAMP:' + f(new Date()), 'DTSTART:' + f(d), 'DTEND:' + f(e), 'SUMMARY:' + t, 'LOCATION:' + place, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
        var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' })); a.download = t.replace(/\W+/g, '-').toLowerCase() + '.ics'; a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
      });
    }
  });

  // Trouver des participants qui partagent ses centres d'intérêt
  FX.register('interest-match', {
    setup: function (el) {
      var I = ['Climat', 'Données', 'Design', 'Énergie', 'Mer'], P = [], C = ['#ff6a3d', '#2d6fd2', '#2eaf63', '#6b4fa0', '#e8930c'];
      for (var i = 0; i < 40; i++) P.push(I.filter(function () { return Math.random() < .35; }));
      el.innerHTML = '<div class="fx-itm" role="group" aria-label="Vos intérêts"></div><div class="fx-itm-p" aria-hidden="true"></div><p aria-live="polite"></p>';
      var g = el.querySelector('.fx-itm'), box = el.querySelector('.fx-itm-p'), p = el.querySelector('p');
      var run = function () {
        var S = [].slice.call(g.querySelectorAll('[aria-pressed="true"]')).map(function (b) { return b.textContent; }), M = S.length ? P.filter(function (x) { return S.every(function (s) { return x.indexOf(s) >= 0; }); }) : [];
        box.innerHTML = M.slice(0, 12).map(function (m, i) { return '<i style="background:' + C[i % 5] + ';--fx-i:' + i + '"></i>'; }).join('');
        p.textContent = S.length ? M.length + ' participant' + (M.length > 1 ? 's' : '') + ' partage' + (M.length > 1 ? 'nt' : '') + ' ' + (S.length > 1 ? 'tous ces intérêts' : 'cet intérêt') + ' (simulation)' : 'Choisissez un ou plusieurs intérêts';
      };
      I.forEach(function (x) { var b = U.make('button', '', g); b.type = 'button'; b.textContent = x; b.setAttribute('aria-pressed', 'false'); b.addEventListener('click', function () { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); run(); }); });
      run();
    }
  });

  // Les prochaines navettes, minute par minute
  FX.register('shuttle-times', {
    setup: function (el) {
      var D = (el.dataset.fxItems || 'Gare:1|Parking Nord:6|Centre-ville:12|Gare:21').split('|').map(function (r) { var p = r.split(':'); return [p[0], Date.now() + +p[1] * 6e4]; });
      el.innerHTML = '<b>Prochaines navettes</b><ul></ul><small>Horaires simulés</small>';
      var ul = el.querySelector('ul');
      var draw = function () { ul.innerHTML = D.map(function (d) { var m = Math.ceil((d[1] - Date.now()) / 6e4); return '<li class="' + (m <= 1 ? 'fx-now' : '') + '"><span>🚌 ' + d[0] + '</span><b>' + (m <= 0 ? 'Parti' : m <= 1 ? 'À quai' : m + ' min') + '</b></li>'; }).join(''); };
      setInterval(draw, 15000);
      draw();
    }
  });

  // Le planning des bénévoles : on choisit son créneau
  FX.register('volunteer-shifts', {
    setup: function (el) {
      var S = (el.dataset.fxItems || 'Accueil 9 h-12 h:4:3|Bar 12 h-15 h:5:5|Billetterie 15 h-18 h:3:1|Rangement 22 h-1 h:6:2').split('|').map(function (r) { var p = r.split(':'); return { n: p[0], cap: +p[1], f: +p[2], me: false }; });
      el.innerHTML = '<ul></ul><small aria-live="polite">Places fictives</small>';
      var ul = el.querySelector('ul'), s = el.querySelector('small');
      S.forEach(function (x) {
        var li = U.make('li', '', ul);
        li.innerHTML = '<div><b>' + x.n + '</b><span class="fx-vls"></span></div><button type="button" aria-pressed="false"></button>';
        var dots = li.querySelector('.fx-vls'), b = li.querySelector('button');
        var draw = function () { var f = x.f + (x.me ? 1 : 0), full = f >= x.cap; dots.innerHTML = ''; for (var i = 0; i < x.cap; i++) U.make('i', i < f ? (x.me && i === f - 1 ? 'fx-me' : 'fx-on') : '', dots); b.textContent = x.me ? 'Inscrit·e ✓' : full ? 'Complet' : 'Je m\'inscris'; b.disabled = full && !x.me; b.setAttribute('aria-pressed', x.me); b.setAttribute('aria-label', (x.me ? 'Se désinscrire de ' : 'S\'inscrire à ') + x.n + ', ' + (x.cap - f) + ' places restantes'); };
        b.addEventListener('click', function () { x.me = !x.me; draw(); s.textContent = x.me ? 'Inscription à « ' + x.n + ' » enregistrée' : 'Inscription annulée'; });
        draw();
      });
    }
  });

  // Repérer les sessions qui se chevauchent dans son programme
  FX.register('session-clash', {
    setup: function (el) {
      var S = (el.dataset.fxItems || 'Ouverture:9:10|Littoral et climat:10:11.5|Atelier données:10.5:11.5|Table ronde:11.5:12.5|Cartographie:12:13').split('|').map(function (r) { var p = r.split(':'); return [p[0], +p[1], +p[2]]; });
      var hm = function (h) { return Math.floor(h) + ' h' + (h % 1 ? ' ' + Math.round(h % 1 * 60) : ''); };
      el.innerHTML = '<ul>' + S.map(function (s, i) { return '<li><label><input type="checkbox"' + (i < 3 ? ' checked' : '') + '><span><b>' + s[0] + '</b><small>' + hm(s[1]) + ' – ' + hm(s[2]) + '</small></span></label></li>'; }).join('') + '</ul><p aria-live="polite"></p>';
      var L = el.querySelectorAll('li'), p = el.querySelector('p');
      var run = function () {
        var on = [], c = {}; L.forEach(function (li, i) { if (li.querySelector('input').checked) on.push(i); });
        on.forEach(function (a) { on.forEach(function (b) { if (a < b && S[a][1] < S[b][2] && S[b][1] < S[a][2]) { c[a] = c[b] = 1; } }); });
        L.forEach(function (li, i) { li.classList.toggle('fx-clash', !!c[i]); });
        var n = Object.keys(c).length;
        p.textContent = n ? '⚠ ' + n + ' sessions se chevauchent' : on.length ? '✓ Aucun chevauchement' : 'Cochez vos sessions';
        el.classList.toggle('fx-bad', !!n);
      };
      el.querySelectorAll('input').forEach(function (i) { i.addEventListener('change', run); });
      run();
    }
  });

  // Une pastille de direct, avec sa durée et son audience
  FX.register('livestream-badge', {
    setup: function (el) {
      var t0 = Date.now() - U.num(el, 'fxElapsed', 1325) * 1000, v = U.num(el, 'fxViewers', 1240);
      el.innerHTML = '<b><i aria-hidden="true"></i>En direct</b><span class="fx-lsb-t"></span><span class="fx-lsb-v"></span>';
      var t = el.querySelector('.fx-lsb-t'), w = el.querySelector('.fx-lsb-v');
      var draw = function () { var s = Math.floor((Date.now() - t0) / 1000), h = Math.floor(s / 3600); t.textContent = (h ? h + ':' : '') + String(Math.floor(s / 60) % 60).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); if (!U.reduced) v = Math.max(0, Math.round(v + U.rand(-12, 14))); w.textContent = '👁 ' + v.toLocaleString('fr-FR'); w.setAttribute('aria-label', v + ' spectateurs (simulation)'); };
      setInterval(draw, 1000);
      draw();
    }
  });

  // L'horloge de l'intervenant : vert, orange, rouge
  FX.register('stage-clock', {
    setup: function (el) {
      var tot = U.num(el, 'fxMinutes', 10) * 60, left = tot, run = false, last = 0;
      el.innerHTML = '<div class="fx-stc" role="timer"></div><div class="fx-stc-b"><button type="button">▶ Démarrer</button><button type="button">↺</button></div>';
      var d = el.querySelector('.fx-stc'), B = el.querySelectorAll('.fx-stc-b button');
      var draw = function () { var s = Math.abs(Math.ceil(left)); d.textContent = (left < 0 ? '+' : '') + Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); el.dataset.fxState = left < 0 ? 'over' : left <= 60 ? 'red' : left <= 300 && tot > 300 || left <= tot / 3 ? 'orange' : 'green'; d.setAttribute('aria-label', left < 0 ? 'Temps dépassé' : 'Temps restant ' + d.textContent); };
      B[0].addEventListener('click', function () { run = !run; last = performance.now(); B[0].textContent = run ? '❚❚ Pause' : '▶ Reprendre'; });
      B[1].addEventListener('click', function () { left = tot; run = false; B[0].textContent = '▶ Démarrer'; draw(); });
      (function loop(n) { if (run) { left -= (n - last) / 1000; draw(); } last = n; requestAnimationFrame(loop); })(performance.now());
      draw();
    }
  });

  // Les partenaires d'un événement, par niveau
  FX.register('sponsor-tiers', {
    entrance: true,
    setup: function (el) {
      var T = JSON.parse(el.dataset.fxData || '[["Partenaires or",["Marée Énergie","Port Numérique"]],["Partenaires argent",["Atelier Sel","Vélos du Quai","Ondes FM"]],["Soutiens",["Café Brume","Librairie Écume","Club Voile","Imprimerie Nord"]]]'), S = ['◆', '●', '▲', '■'], k = 0;
      el.innerHTML = T.map(function (t, i) { return '<section class="fx-spt-' + i + '"><h4>' + t[0] + '</h4><div>' + t[1].map(function (n, j) { return '<span style="--fx-i:' + (k++) + '"><i aria-hidden="true">' + S[(i + j) % 4] + '</i>' + n + '</span>'; }).join('') + '</div></section>'; }).join('') + '<small>Partenaires fictifs</small>';
    }
  });
})(window.FX);
