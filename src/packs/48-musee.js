/* Pack 48 — Musées */
(function (FX) {
  'use strict';
  var U = FX.util;

  // Un cartel d'œuvre, avec son commentaire
  FX.register('artwork-label', {
    entrance: true,
    setup: function (el) {
      var d = JSON.parse(el.dataset.fxData || '{"titre":"Marée basse au couchant","auteur":"Atelier fictif","date":"vers 1890","tech":"Huile sur toile","dim":"54 × 73 cm","inv":"Inv. 0000.1","com":"Le peintre a laissé la toile apparaître par endroits, pour faire vibrer la lumière sur le sable mouillé."}'), id = 'fxal' + Math.floor(U.rand(1e5, 1e6));
      el.innerHTML = '<b>' + d.auteur + '</b><i>' + d.titre + '</i><span>' + d.date + '</span><span>' + d.tech + ' · ' + d.dim + '</span><small>' + d.inv + ' · notice fictive</small><button type="button" aria-expanded="false" aria-controls="' + id + '">Lire le commentaire</button><p id="' + id + '" hidden>' + d.com + '</p>';
      var b = el.querySelector('button'), p = el.querySelector('p');
      b.addEventListener('click', function () { var o = p.hidden; p.hidden = !o; b.setAttribute('aria-expanded', o); });
    }
  });

  // Un mur d'exposition : on s'approche d'un tableau
  FX.register('gallery-wall', {
    setup: function (el) {
      var A = [['Marée basse', 'radial-gradient(circle at 70% 30%, #f4d58d 0 14%, transparent 15%), linear-gradient(#e9a86b, #c86b52 55%, #4d6a7a 56%, #2c4656)', 10, 14, 30, 22], ['Forêt d\'hiver', 'repeating-linear-gradient(90deg, #3c3a36 0 3px, transparent 3px 11px), linear-gradient(#dfe7ee, #b9c6cf)', 46, 8, 20, 30], ['Le port', 'linear-gradient(transparent 60%, #2f5d7c 60%), radial-gradient(ellipse at 50% 60%, #f6e3b4, #d9a85a)', 72, 16, 22, 18], ['Bouquet', 'radial-gradient(circle at 40% 40%, #d1495b 0 12%, transparent 13%), radial-gradient(circle at 60% 50%, #edae49 0 10%, transparent 11%), radial-gradient(circle at 50% 70%, #00798c 0 9%, transparent 10%), #f2ead8', 14, 46, 18, 22]];
      el.innerHTML = '<div class="fx-glw"></div><div class="fx-glw-c"><output aria-live="polite">Choisissez un tableau</output><button type="button" hidden>Revenir au mur</button></div>';
      var w = el.querySelector('.fx-glw'), o = el.querySelector('output'), back = el.querySelector('.fx-glw-c button');
      A.forEach(function (a) {
        var b = U.make('button', '', w);
        b.type = 'button'; b.setAttribute('aria-label', 'S\'approcher de « ' + a[0] + ' »');
        b.style.cssText = 'left:' + a[2] + '%;top:' + a[3] + '%;width:' + a[4] + '%;height:' + a[5] + '%;background:' + a[1];
        b.addEventListener('click', function () { var s = Math.min(80 / a[4], 70 / a[5]), cx = a[2] + a[4] / 2, cy = a[3] + a[5] / 2; w.style.transform = 'scale(' + s + ') translate(' + (50 - cx) + '%,' + (50 - cy) + '%)'; o.innerHTML = '<i>' + a[0] + '</i> · œuvre fictive'; back.hidden = false; back.focus(); });
      });
      back.addEventListener('click', function () { w.style.transform = ''; o.textContent = 'Choisissez un tableau'; back.hidden = true; });
      el.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !back.hidden) back.click(); });
    }
  });

  // Un audioguide : on tape le numéro affiché près de l'œuvre
  FX.register('audio-guide', {
    setup: function (el) {
      var S = JSON.parse(el.dataset.fxData || '{"12":"Marée basse au couchant. Regardez comme le ciel se reflète dans le sable mouillé.","27":"Le port. Le peintre a ajouté les bateaux en dernier, en quelques touches.","35":"Bouquet. Les fleurs sont peintes sans dessin préalable, directement au pinceau."}'), v = '', ok = !!window.speechSynthesis;
      el.innerHTML = '<div class="fx-adg-d" aria-live="polite"><b>– –</b></div><div class="fx-adg-k">' + '123456789C0▶'.split('').map(function (k) { return '<button type="button" data-k="' + k + '"' + (k === 'C' ? ' aria-label="Effacer"' : k === '▶' ? ' aria-label="Écouter"' : '') + '>' + k + '</button>'; }).join('') + '</div><p aria-live="polite">Tapez le numéro affiché près de l\'œuvre (12, 27 ou 35)</p>';
      var d = el.querySelector('.fx-adg-d b'), p = el.querySelector('p');
      el.querySelector('.fx-adg-k').addEventListener('click', function (e) {
        var k = e.target.dataset.k; if (!k) return;
        if (k === 'C') v = ''; else if (k === '▶') { var t = S[v]; if (!t) { p.textContent = 'Numéro ' + (v || '?') + ' inconnu.'; el.classList.remove('fx-ko'); void el.offsetWidth; el.classList.add('fx-ko'); } else { p.textContent = t; el.classList.add('fx-play'); if (ok) { var u = new SpeechSynthesisUtterance(t); u.lang = 'fr-FR'; u.onend = function () { el.classList.remove('fx-play'); }; speechSynthesis.cancel(); speechSynthesis.speak(u); } else setTimeout(function () { el.classList.remove('fx-play'); }, 3000); } }
        else if (v.length < 3) v += k;
        d.textContent = v || '– –';
      });
    }
  });

  // Une lentille qui révèle le dessin caché sous la peinture
  FX.register('underdrawing-lens', {
    setup: function (el) {
      el.innerHTML = '<div class="fx-udl-p"></div><svg class="fx-udl-u" viewBox="0 0 100 70" preserveAspectRatio="none" aria-hidden="true"><path d="M0 44 Q25 38 50 44 T100 42 M8 44 L14 20 L22 44 M14 20 L28 30 M60 22 a10 10 0 1 0 0.1 0 M40 60 Q55 52 70 60 M5 10 L95 10 M30 50 l6 -4 l6 4"/><path d="M62 30 L74 44 M58 34 L48 44" stroke-dasharray="2 2"/></svg>';
      el.setAttribute('role', 'img'); el.setAttribute('aria-label', 'Paysage fictif. Une lentille révèle le dessin préparatoire caché sous la peinture.');
      el.tabIndex = 0;
      var x = 50, y = 50, put = function () { el.style.setProperty('--fx-x', x + '%'); el.style.setProperty('--fx-y', y + '%'); };
      el.addEventListener('pointermove', function (e) { var R = el.getBoundingClientRect(); x = (e.clientX - R.left) / R.width * 100; y = (e.clientY - R.top) / R.height * 100; put(); });
      el.addEventListener('keydown', function (e) { var d = { ArrowLeft: [-5, 0], ArrowRight: [5, 0], ArrowUp: [0, -5], ArrowDown: [0, 5] }[e.key]; if (d) { e.preventDefault(); x = U.clamp(x + d[0], 0, 100); y = U.clamp(y + d[1], 0, 100); put(); } });
      put();
    }
  });

  // Une frise des grandes périodes historiques
  FX.register('era-timeline', {
    setup: function (el) {
      var E = (el.dataset.fxItems || 'Antiquité:vers −3000 à 476:#c9a227|Moyen Âge:476 à 1492:#8c2f39|Temps modernes:1492 à 1789:#2c5d63|Époque contemporaine:1789 à nos jours:#3b3f6b').split('|').map(function (r) { return r.split(':'); });
      el.innerHTML = '<div class="fx-ert" role="tablist" aria-label="Périodes"></div><p aria-live="polite"></p>';
      var bar = el.querySelector('.fx-ert'), p = el.querySelector('p');
      E.forEach(function (e, i) {
        var b = U.make('button', '', bar);
        b.type = 'button'; b.setAttribute('role', 'tab'); b.style.setProperty('--fx-c', e[2]); b.style.setProperty('--fx-i', i); b.textContent = e[0];
        b.addEventListener('click', function () { bar.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-selected', x === b); }); p.innerHTML = '<b>' + e[0] + '</b> : ' + e[1]; p.style.borderColor = e[2]; p.classList.remove('fx-go'); void p.offsetWidth; p.classList.add('fx-go'); });
        if (!i) b.click();
      });
      U.make('small', '', el).textContent = 'Découpage conventionnel, en usage en France.';
    }
  });

  // Le plan d'un musée, salle par salle
  FX.register('museum-map', {
    setup: function (el) {
      var R = [[2, 2, 30, 26, 'Peinture'], [34, 2, 30, 26, 'Peinture'], [66, 2, 32, 40, 'Sculpture'], [2, 30, 30, 36, 'Arts décoratifs'], [34, 30, 30, 18, 'Accueil'], [34, 50, 30, 16, 'Photographie'], [66, 44, 32, 22, 'Sculpture']], C = ['Peinture', 'Sculpture', 'Arts décoratifs', 'Photographie'];
      el.innerHTML = '<svg viewBox="0 0 100 68" aria-hidden="true">' + R.map(function (r, i) { return '<rect x="' + r[0] + '" y="' + r[1] + '" width="' + r[2] + '" height="' + r[3] + '" rx="1.5" data-c="' + r[4] + '"/><text x="' + (r[0] + r[2] / 2) + '" y="' + (r[1] + r[3] / 2 + 1.5) + '">' + (r[4] === 'Accueil' ? 'Accueil' : 'Salle ' + (i + 1)) + '</text>'; }).join('') + '<circle cx="49" cy="44" r="2.2" class="fx-mmp-me"/></svg><div class="fx-mmp" role="group" aria-label="Collections"></div><p aria-live="polite">Vous êtes à l\'accueil.</p>';
      var g = el.querySelector('.fx-mmp'), p = el.querySelector('p');
      C.forEach(function (c) {
        var b = U.make('button', '', g); b.type = 'button'; b.textContent = c;
        b.addEventListener('click', function () {
          g.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
          var n = [];
          el.querySelectorAll('rect').forEach(function (r, i) { var on = r.dataset.c === c; r.classList.toggle('fx-on', on); if (on) n.push(i + 1); });
          p.textContent = c + ' : salle' + (n.length > 1 ? 's ' : ' ') + n.join(' et ') + '.';
        });
      });
    }
  });

  // Choisir son créneau de visite, places restantes à l'appui
  FX.register('ticket-slot', {
    setup: function (el) {
      var S = (el.dataset.fxItems || '10:00:12|11:00:0|12:00:28|14:00:5|15:00:40|16:00:18').split('|').map(function (r) { var p = r.split(':'); return [p[0] + ':' + p[1], +p[2]]; }), cap = U.num(el, 'fxCapacity', 40);
      el.innerHTML = '<div class="fx-tks" role="radiogroup" aria-label="Créneau"></div><p aria-live="polite">Choisissez un créneau · places fictives</p>';
      var g = el.querySelector('.fx-tks'), p = el.querySelector('p');
      S.forEach(function (s) {
        var b = U.make('button', '', g), full = !s[1];
        b.type = 'button'; b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', 'false'); b.disabled = full;
        b.style.setProperty('--fx-f', 1 - s[1] / cap);
        b.innerHTML = '<b>' + s[0].replace(':', ' h ') + '</b><small>' + (full ? 'Complet' : s[1] + ' place' + (s[1] > 1 ? 's' : '')) + '</small><i></i>';
        if (s[1] && s[1] <= 5) b.classList.add('fx-few');
        b.addEventListener('click', function () { g.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-checked', x === b); }); p.innerHTML = 'Créneau de <b>' + s[0].replace(':', ' h ') + '</b> retenu' + (s[1] <= 5 ? ', dépêchez-vous' : '') + '.'; });
      });
    }
  });

  // L'affluence habituelle, heure par heure
  FX.register('crowd-level', {
    entrance: true,
    setup: function (el) {
      var V = (el.dataset.fxItems || '20|35|60|85|70|55|75|90|50').split('|').map(Number), h0 = U.num(el, 'fxOpen', 10), now = el.dataset.fxNow ? +el.dataset.fxNow : new Date().getHours(), best = V.indexOf(Math.min.apply(null, V.slice(1)));
      el.innerHTML = '<div class="fx-cwl">' + V.map(function (v, i) { var h = h0 + i; return '<div class="' + (h === now ? 'fx-now' : '') + '" style="--fx-v:' + v / 100 + ';--fx-i:' + i + '" title="' + h + ' h : ' + (v < 40 ? 'calme' : v < 70 ? 'modéré' : 'chargé') + '"><i></i><span>' + h + '</span></div>'; }).join('') + '</div><p>Moment le plus calme : <b>' + (h0 + best) + ' h</b></p><small>Affluence habituelle, données fictives</small>';
    }
  });

  // Zoomer dans une œuvre et s'y promener
  FX.register('zoom-detail', {
    setup: function (el) {
      var v = U.make('div', 'fx-zmd-v', el), img = el.querySelector('img') || U.make('div', 'fx-zmd-a', el), r = document.createElement('input'), z = 1, x = 0, y = 0, drag = null;
      v.appendChild(img); v.tabIndex = 0; v.setAttribute('aria-label', 'Vue agrandissable, flèches pour se déplacer');
      r.type = 'range'; r.min = 1; r.max = 4; r.step = .1; r.value = 1; r.setAttribute('aria-label', 'Zoom');
      el.appendChild(r);
      var put = function () { var m = (z - 1) / (2 * z) * 100; x = U.clamp(x, -m, m); y = U.clamp(y, -m, m); img.style.transform = 'scale(' + z + ') translate(' + x + '%,' + y + '%)'; v.style.cursor = z > 1 ? 'grab' : 'zoom-in'; };
      r.addEventListener('input', function () { z = +r.value; put(); });
      v.addEventListener('wheel', function (e) { e.preventDefault(); z = U.clamp(z - e.deltaY * .002, 1, 4); r.value = z; put(); }, { passive: false });
      v.addEventListener('pointerdown', function (e) { drag = [e.clientX, e.clientY, x, y]; v.setPointerCapture(e.pointerId); });
      v.addEventListener('pointermove', function (e) { if (!drag) return; var R = v.getBoundingClientRect(); x = drag[2] + (e.clientX - drag[0]) / R.width * 100 / z; y = drag[3] + (e.clientY - drag[1]) / R.height * 100 / z; put(); });
      v.addEventListener('pointerup', function () { drag = null; });
      v.addEventListener('keydown', function (e) { var d = { ArrowLeft: [5, 0], ArrowRight: [-5, 0], ArrowUp: [0, 5], ArrowDown: [0, -5] }[e.key]; if (d) { e.preventDefault(); x += d[0] / z; y += d[1] / z; put(); } });
      put();
    }
  });

  // Un cadre doré qui se dessine autour d'une œuvre
  FX.register('gilded-frame', {
    entrance: true,
    setup: function (el) {
      var c = el.innerHTML;
      el.innerHTML = '<div class="fx-gdf-i">' + c + '</div>' + [0, 1, 2, 3].map(function (i) { return '<i class="fx-gdf-o" style="--fx-i:' + i + '" aria-hidden="true"></i>'; }).join('');
    }
  });

  // La provenance d'une œuvre, avec ses lacunes assumées
  FX.register('provenance-trail', {
    entrance: true,
    setup: function (el) {
      var P = (el.dataset.fxItems || '1890:Atelier de l\'artiste|1902:Collection privée, Lyon|?:Lacune documentaire|1951:Vente publique, Paris|1978:Acquisition par le musée').split('|').map(function (r) { var i = r.indexOf(':'); return [r.slice(0, i), r.slice(i + 1)]; });
      el.innerHTML = '<ol>' + P.map(function (p, i) { return '<li class="' + (p[0] === '?' ? 'fx-gap' : '') + '" style="--fx-i:' + i + '"><time>' + (p[0] === '?' ? '?' : p[0]) + '</time><span>' + p[1] + '</span></li>'; }).join('') + '</ol><small>Historique fictif</small>';
    }
  });

  // La palette d'une œuvre, couleur par couleur
  FX.register('palette-extract', {
    entrance: true,
    setup: function (el) {
      var C = (el.dataset.fxItems || '#2c4656|#4d6a7a|#c86b52|#e9a86b|#f4d58d').split('|');
      el.innerHTML = '<div class="fx-plx-a" role="img" aria-label="Composition fictive de couchant sur la mer"></div><div class="fx-plx">' + C.map(function (c, i) { return '<button type="button" style="--fx-c:' + c + ';--fx-i:' + i + '" aria-label="Copier ' + c + '"><span>' + c + '</span></button>'; }).join('') + '</div><output aria-live="polite"></output>';
      var o = el.querySelector('output');
      el.querySelectorAll('.fx-plx button').forEach(function (b, i) { b.addEventListener('click', function () { if (navigator.clipboard) navigator.clipboard.writeText(C[i]).catch(function () {}); o.textContent = C[i] + ' copié'; b.classList.remove('fx-go'); void b.offsetWidth; b.classList.add('fx-go'); }); });
    }
  });

  // Un vase qui tourne sur son socle, à la main ou tout seul
  FX.register('vase-turntable', {
    setup: function (el) {
      var off = 0, drag = null;
      el.innerHTML = '<svg viewBox="0 0 100 130" role="img" aria-label="Vase fictif à décor de vagues, en rotation"><defs><clipPath id="fxvt-c"><path d="M38 8h24v8c0 6 18 14 18 40s-10 44-16 54H36C30 100 20 82 20 56S38 22 38 16Z"/></clipPath><linearGradient id="fxvt-s"><stop offset="0" stop-color="#000" stop-opacity=".55"/><stop offset=".35" stop-color="#fff" stop-opacity=".25"/><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></linearGradient><pattern id="fxvt-p" width="40" height="130" patternUnits="userSpaceOnUse"><rect width="40" height="130" fill="#1f4e79"/><path d="M0 60q10-12 20 0t20 0" fill="none" stroke="#f3e9d2" stroke-width="3"/><circle cx="20" cy="88" r="5" fill="#c9a227"/><path d="M0 30h40M0 108h40" stroke="#f3e9d2" stroke-width="1.5"/></pattern></defs><g clip-path="url(#fxvt-c)"><rect class="fx-vtt" x="-40" width="180" height="130" fill="url(#fxvt-p)"/><rect width="100" height="130" fill="url(#fxvt-s)"/></g><ellipse cx="50" cy="122" rx="20" ry="3" fill="#0003"/></svg><small>Glissez pour faire tourner</small>';
      var svg = el.querySelector('svg'), r = el.querySelector('.fx-vtt');
      var put = function () { r.setAttribute('x', -40 + ((off % 40) + 40) % 40); };
      svg.addEventListener('pointerdown', function (e) { drag = [e.clientX, off]; svg.setPointerCapture(e.pointerId); });
      svg.addEventListener('pointermove', function (e) { if (drag) { off = drag[1] + (e.clientX - drag[0]) * .5; put(); } });
      svg.addEventListener('pointerup', function () { drag = null; });
      el._fxTurn = function (dt) { if (!drag && !U.reduced) { off += dt * .012; put(); } };
    },
    tick: function (el, dt) { if (el._fxTurn) el._fxTurn(dt); }
  });

  // Une exposition temporaire : où en est-on, combien de jours reste-t-il ?
  FX.register('exhibit-dates', {
    entrance: true,
    setup: function (el) {
      var now = Date.now(), a = el.dataset.fxStart ? new Date(el.dataset.fxStart) : new Date(now - 60 * 864e5), b = el.dataset.fxEnd ? new Date(el.dataset.fxEnd) : new Date(now + 12 * 864e5), q = U.clamp((now - a) / (b - a), 0, 1), left = Math.ceil((b - now) / 864e5), f = function (d) { return d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' }); };
      el.dataset.fxState = now < a ? 'soon' : left < 0 ? 'over' : left <= 14 ? 'last' : 'on';
      el.style.setProperty('--fx-q', q);
      el.innerHTML = '<b>' + (el.dataset.fxTitle || 'Lumières du littoral') + '</b><div class="fx-exd"><i></i></div><div class="fx-exd-l"><span>' + f(a) + '</span><span>' + f(b) + '</span></div><p>' + (now < a ? 'Ouverture dans ' + Math.ceil((a - now) / 864e5) + ' jours' : left < 0 ? 'Exposition terminée' : left <= 14 ? 'Derniers jours : plus que ' + left + ' jour' + (left > 1 ? 's' : '') : 'Encore ' + left + ' jours') + '</p>';
    }
  });

  // Un livre d'or en papillons collés au mur
  FX.register('guestbook-wall', {
    setup: function (el) {
      var N = (el.dataset.fxItems || 'Magnifique !|Les vagues m\'ont émue.|À refaire en famille').split('|'), C = ['#fff3a8', '#ffd1dc', '#c8f0d8', '#cfe4ff'];
      el.innerHTML = '<div class="fx-gbw" aria-live="polite"></div><form><input maxlength="40" aria-label="Votre mot" placeholder="Votre mot (40 signes)"><button>Coller</button></form>';
      var w = el.querySelector('.fx-gbw'), f = el.querySelector('form'), i = f.querySelector('input');
      var add = function (t) { var n = U.make('p', '', w); n.textContent = t; n.style.background = C[w.children.length % C.length]; n.style.setProperty('--fx-r', U.rand(-6, 6).toFixed(1) + 'deg'); while (w.children.length > 6) w.firstChild.remove(); };
      N.forEach(add);
      f.addEventListener('submit', function (e) { e.preventDefault(); var t = i.value.trim(); if (!t) return; add(t); i.value = ''; });
    }
  });

  // Une pièce ancienne que l'on retourne
  FX.register('coin-inspect', {
    setup: function (el) {
      var F = [['Avers', 'Profil d\'une figure couronnée de laurier, légende circulaire.'], ['Revers', 'Navire à voile sur les flots, date effacée.']], k = 0;
      el.innerHTML = '<button type="button" class="fx-cni" aria-label="Retourner la pièce"><span class="fx-cni-a"><svg viewBox="0 0 60 60" aria-hidden="true"><path d="M24 44c-4-6-4-16 2-22 5-4 12-3 14 2 1 4-2 6-1 9s4 4 2 7c-2 2-5 1-7 3-3 3-7 5-10 1Z"/><path d="M22 24c3-4 8-6 12-5M20 30c2-3 6-5 10-4" stroke-dasharray="2 2"/></svg></span><span class="fx-cni-b"><svg viewBox="0 0 60 60" aria-hidden="true"><path d="M14 38h32l-5 6H19Z"/><path d="M30 14v24M30 16l11 18H30M30 20l-9 14h9"/><path d="M10 48q5-3 10 0t10 0 10 0 10 0"/></svg></span></button><p aria-live="polite"></p><small>Monnaie fictive</small>';
      var b = el.querySelector('.fx-cni'), p = el.querySelector('p');
      var show = function () { p.innerHTML = '<b>' + F[k][0] + '</b> : ' + F[k][1]; };
      el._fxFlip = function () { k = 1 - k; b.classList.toggle('fx-turn', !!k); show(); };
      b.addEventListener('click', el._fxFlip);
      show();
    },
    trigger: function (el) { el._fxFlip(); }
  });

  // La taille réelle d'une œuvre, à côté d'une personne
  FX.register('scale-compare', {
    setup: function (el) {
      var A = (el.dataset.fxItems || 'Miniature:0.12:0.09|Portrait:0.73:0.54|Grand paysage:2.1:3.4|Tapisserie:3.5:5.2').split('|').map(function (r) { var p = r.split(':'); return [p[0], +p[1], +p[2]]; });
      el.innerHTML = '<div class="fx-scc"><svg class="fx-scc-h" viewBox="0 0 20 60" aria-hidden="true"><circle cx="10" cy="6" r="5"/><path d="M4 14h12l2 22h-4l-1 24h-6l-1-24H2Z"/></svg><i class="fx-scc-a"></i></div><div class="fx-scc-b" role="group" aria-label="Œuvre"></div><p aria-live="polite"></p>';
      var stage = el.querySelector('.fx-scc'), h = el.querySelector('.fx-scc-h'), a = el.querySelector('.fx-scc-a'), g = el.querySelector('.fx-scc-b'), p = el.querySelector('p');
      A.forEach(function (x, i) {
        var b = U.make('button', '', g); b.type = 'button'; b.textContent = x[0];
        b.addEventListener('click', function () {
          g.querySelectorAll('button').forEach(function (y) { y.setAttribute('aria-pressed', y === b); });
          var m = Math.max(1.9, x[1] * 1.05), px = 100 / m;
          h.style.height = 1.7 * px + 'px'; a.style.height = x[1] * px + 'px'; a.style.width = Math.min(160, x[2] * px) + 'px';
          p.textContent = x[0] + ' : ' + String(x[1]).replace('.', ',') + ' × ' + String(x[2]).replace('.', ',') + ' m, à côté d\'une personne de 1,70 m';
        });
        if (i === 1) setTimeout(function () { b.click(); });
      });
    }
  });

  // Une mosaïque qui s'assemble tesselle par tesselle
  FX.register('mosaic-assemble', {
    entrance: true,
    setup: function (el) {
      var W = 14, H = 9, P = ['#e8dcc0', '#c9a227', '#8c2f39', '#2c5d63', '#3b3f6b'], h = '';
      for (var y = 0; y < H; y++) for (var x = 0; x < W; x++) {
        var dx = x - 6.5, dy = y - 4, d = Math.hypot(dx * .8, dy), c = d < 1.6 ? 1 : d < 3 ? 2 : d < 3.6 ? 1 : (x + y) % 4 === 0 && (y === 0 || y === H - 1 || x === 0 || x === W - 1) ? 3 : (y === 0 || y === H - 1 || x === 0 || x === W - 1) ? 4 : 0;
        h += '<i style="background:' + P[c] + ';--fx-x:' + U.rand(-80, 80).toFixed(0) + 'px;--fx-y:' + U.rand(-60, 60).toFixed(0) + 'px;--fx-r:' + U.rand(-90, 90).toFixed(0) + 'deg;--fx-d:' + U.rand(0, 600).toFixed(0) + 'ms"></i>';
      }
      el.setAttribute('role', 'img'); el.setAttribute('aria-label', el.dataset.fxLabel || 'Mosaïque fictive : une rosace au centre d\'un cadre');
      el.innerHTML = '<div class="fx-msa" style="--fx-w2:' + W + '">' + h + '</div>';
    }
  });

  // Un vitrail que traverse la lumière
  FX.register('stained-glass', {
    setup: function (el) {
      var C = ['#1f4e9a', '#b5202a', '#e8b100', '#2a8a4a', '#6b2d8a'], h = '<svg viewBox="0 0 100 140" role="img" aria-label="Vitrail fictif en ogive, aux verres colorés"><defs><clipPath id="fxsg-c"><path d="M0 140V50Q0 0 50 0Q100 0 100 50V140Z"/></clipPath></defs><g clip-path="url(#fxsg-c)">', k = 0;
      for (var y = 0; y < 140; y += 20) for (var x = 0; x < 100; x += 20) { var o = (y / 20) % 2 ? 10 : 0; h += '<polygon points="' + [x + o, y, x + o + 20, y, x + o + 10, y + 20].join(' ') + '" fill="' + C[k++ % 5] + '"/><polygon points="' + [x + o - 10, y + 20, x + o + 10, y + 20, x + o, y] .join(' ') + '" fill="' + C[(k + 2) % 5] + '"/>'; }
      h += '<circle cx="50" cy="50" r="22" fill="#e8b100" stroke="#222" stroke-width="2"/><circle cx="50" cy="50" r="12" fill="#b5202a" stroke="#222" stroke-width="2"/><rect class="fx-sgl" x="-60" y="0" width="40" height="140"/></g><path d="M0 140V50Q0 0 50 0Q100 0 100 50V140Z" fill="none" stroke="#3a3a3a" stroke-width="4"/></svg>';
      el.innerHTML = h;
    }
  });

  // Un parcours-jeu : trouver les détails cachés dans les salles
  FX.register('kids-trail', {
    setup: function (el) {
      var T = (el.dataset.fxItems || '🐚 un coquillage|⛵ un bateau|🐦 un oiseau|🌙 une lune').split('|'), n = 0;
      el.innerHTML = '<p>Trouve dans les salles :</p><ul></ul><div class="fx-kdt" aria-live="polite"></div>';
      var ul = el.querySelector('ul'), r = el.querySelector('.fx-kdt');
      T.forEach(function (t) {
        var li = U.make('li', '', ul), b = U.make('button', '', li);
        b.type = 'button'; b.setAttribute('aria-pressed', 'false'); b.innerHTML = '<span>' + t + '</span><i aria-hidden="true">Trouvé !</i>';
        b.addEventListener('click', function () { var on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); n += on ? 1 : -1; r.innerHTML = n === T.length ? '<b>🏅 Bravo, explorateur ou exploratrice !</b>' : n + ' / ' + T.length + ' trouvés'; r.classList.toggle('fx-win', n === T.length); });
      });
      r.textContent = '0 / ' + T.length + ' trouvés';
    }
  });

  // Un cartel en plusieurs langues
  FX.register('label-languages', {
    setup: function (el) {
      var L = JSON.parse(el.dataset.fxData || '{"fr":["Français","Le peintre a laissé la toile nue par endroits, pour faire vibrer la lumière."],"en":["English","The painter left the canvas bare in places, to make the light vibrate."],"es":["Español","El pintor dejó el lienzo desnudo en algunas partes, para hacer vibrar la luz."]}');
      el.innerHTML = '<div class="fx-lbl" role="group" aria-label="Langue"></div><p></p>';
      var g = el.querySelector('.fx-lbl'), p = el.querySelector('p');
      Object.keys(L).forEach(function (k, i) {
        var b = U.make('button', '', g); b.type = 'button'; b.textContent = k.toUpperCase(); b.lang = k; b.setAttribute('aria-label', L[k][0]);
        b.addEventListener('click', function () { g.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); p.lang = k; p.textContent = L[k][1]; p.classList.remove('fx-go'); void p.offsetWidth; p.classList.add('fx-go'); });
        if (!i) b.click();
      });
    }
  });

  // Les services d'accessibilité d'un lieu, détaillés
  FX.register('access-icons', {
    setup: function (el) {
      var A = JSON.parse(el.dataset.fxData || '[["♿","Mobilité réduite","Tout le parcours est de plain-pied ; ascenseur vers l\'étage."],["🦻","Boucle magnétique","À l\'accueil et dans l\'auditorium."],["👐","Langue des signes","Visites guidées en LSF le premier samedi du mois."],["🎧","Audiodescription","Parcours audiodécrit disponible à l\'accueil."]]');
      el.innerHTML = A.map(function (a, i) { return '<div class="fx-aci"><button type="button" aria-expanded="false" aria-controls="fxac' + i + '"><span aria-hidden="true">' + a[0] + '</span>' + a[1] + '</button><p id="fxac' + i + '" hidden>' + a[2] + '</p></div>'; }).join('') + '<small>Informations fictives</small>';
      el.querySelectorAll('.fx-aci button').forEach(function (b) { b.addEventListener('click', function () { var p = b.nextElementSibling, o = p.hidden; p.hidden = !o; b.setAttribute('aria-expanded', o); }); });
    }
  });

  // Une campagne de mécénat pour restaurer une œuvre
  FX.register('patron-goal', {
    entrance: true,
    setup: function (el) {
      var g = U.num(el, 'fxGoal', 25000), s = U.num(el, 'fxRaised', 17350), d = U.num(el, 'fxDonors', 412), f = function (v) { return v.toLocaleString('fr-FR') + ' €'; };
      el.innerHTML = '<b>' + (el.dataset.fxTitle || 'Restaurer « Marée basse »') + '</b><div class="fx-ptn"><i></i></div><p aria-live="polite"></p><button type="button">Simuler un don de 20 €</button><small>Simulation, aucun paiement</small>';
      var p = el.querySelector('p'), i = el.querySelector('.fx-ptn i');
      var upd = function () { var q = Math.min(1, s / g); el.style.setProperty('--fx-q', q); p.innerHTML = '<strong>' + f(s) + '</strong> sur ' + f(g) + ' · ' + d + ' donateurs' + (q >= 1 ? ' · objectif atteint !' : ''); el.classList.toggle('fx-full', q >= 1); };
      el.querySelector('button').addEventListener('click', function () { s += 20; d++; upd(); i.classList.remove('fx-go'); void i.offsetWidth; i.classList.add('fx-go'); });
      upd();
    }
  });

  // Les pigments des peintres, carte par carte
  FX.register('pigment-cards', {
    setup: function (el) {
      var P = JSON.parse(el.dataset.fxData || '[["Ocre","#c27c2c","Terre riche en oxyde de fer.","Utilisée dès la préhistoire."],["Lapis-lazuli","#1f3f9a","Pierre broyée pour obtenir l\'outremer.","Longtemps l\'un des pigments les plus coûteux."],["Vermillon","#d23a1f","Sulfure de mercure.","Toxique : manipulé avec précaution."],["Vert-de-gris","#3f9a85","Acétate de cuivre.","Peut brunir avec le temps."]]');
      el.innerHTML = P.map(function (p, i) { return '<button type="button" class="fx-pgc" style="--fx-c:' + p[1] + ';--fx-i:' + i + '" aria-label="' + p[0] + ' : ' + p[2] + ' Retourner pour une anecdote"><span class="fx-pgc-f"><i></i><b>' + p[0] + '</b><small>' + p[2] + '</small></span><span class="fx-pgc-b">' + p[3] + '</span></button>'; }).join('');
      el.querySelectorAll('.fx-pgc').forEach(function (b, i) { b.addEventListener('click', function () { var t = b.classList.toggle('fx-turn'); b.setAttribute('aria-label', t ? P[i][0] + ' : ' + P[i][3] : P[i][0] + ' : ' + P[i][2] + ' Retourner pour une anecdote'); }); });
    }
  });
})(window.FX);
