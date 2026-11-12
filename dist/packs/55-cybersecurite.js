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

  // La solidité d'un mot de passe, critère par critère
  FX.register('password-meter', {
    setup: function (el) {
      el.innerHTML = '<div class="fx-pwm"><input type="password" aria-label="Mot de passe (démonstration, rien n\'est envoyé)" placeholder="Essayez une phrase de passe"><button type="button" aria-pressed="false" aria-label="Afficher le mot de passe">👁</button></div><div class="fx-pwm-b"><i></i></div><p aria-live="polite"></p><ul></ul>';
      var i = el.querySelector('input'), b = el.querySelector('button'), p = el.querySelector('p'), ul = el.querySelector('ul');
      var run = function () {
        var v = i.value, C = [[v.length >= 12, '12 caractères ou plus'], [/[a-z]/.test(v) && /[A-Z]/.test(v), 'Minuscules et majuscules'], [/\d/.test(v), 'Au moins un chiffre'], [/[^\w\s]|\s/.test(v), 'Un symbole ou une espace'], [v && !/(123|azerty|qwerty|motdepasse|password|(.)\2\2)/i.test(v), 'Pas de suite trop connue']];
        var s = C.filter(function (c) { return c[0]; }).length + (v.length >= 20 ? 1 : 0), L = ['Très faible', 'Très faible', 'Faible', 'Moyen', 'Bon', 'Solide', 'Excellent'][s];
        el.dataset.fxLevel = Math.min(s, 5); el.style.setProperty('--fx-q', v ? Math.min(1, s / 6) : 0);
        p.textContent = v ? 'Solidité : ' + L : 'Rien n\'est envoyé : tout reste dans la page.';
        ul.innerHTML = C.map(function (c) { return '<li class="' + (c[0] ? 'fx-ok' : '') + '">' + (c[0] ? '✓' : '○') + ' ' + c[1] + '</li>'; }).join('');
      };
      i.addEventListener('input', run);
      b.addEventListener('click', function () { var s = i.type === 'password'; i.type = s ? 'text' : 'password'; b.setAttribute('aria-pressed', s); });
      run();
    }
  });

  // Repérer les indices d'un courriel frauduleux
  FX.register('phishing-spot', {
    setup: function (el) {
      var C = { from: 'L\'expéditeur imite une banque avec un domaine étrange.', urgent: 'L\'urgence pousse à agir sans réfléchir.', link: 'Le lien affiché ne mène pas au vrai site.', ask: 'Aucune banque ne demande votre code par courriel.' };
      el.innerHTML = '<div class="fx-phs"><p><b>De :</b> <button type="button" data-k="from">service@banque-securite-alerte.example</button></p><p><b>Objet :</b> <button type="button" data-k="urgent">URGENT : compte bloqué sous 24 h</button></p><p>Bonjour, pour débloquer votre compte, cliquez ici : <button type="button" data-k="link">www.mabanque.example</button> et <button type="button" data-k="ask">saisissez votre code secret</button>.</p></div><output aria-live="polite">Trouvez les 4 indices · courriel fictif</output>';
      var o = el.querySelector('output'), n = 0;
      el.querySelectorAll('[data-k]').forEach(function (b) { b.addEventListener('click', function () { if (!b.classList.contains('fx-found')) { b.classList.add('fx-found'); n++; } o.innerHTML = '<b>' + n + ' / 4</b> · ' + C[b.dataset.k] + (n === 4 ? ' <strong>Bravo, tout est repéré !</strong>' : ''); }); });
    }
  });

  // Les appareils connectés à son compte
  FX.register('active-sessions', {
    setup: function (el) {
      var S = (el.dataset.fxItems || '💻:Ordinateur · Nantes:maintenant:1|📱:Téléphone · Nantes:il y a 2 h:0|🖥️:Ordinateur · ville inconnue:il y a 3 j:0').split('|').map(function (r) { return r.split(':'); });
      el.innerHTML = '<ul></ul><button type="button" class="fx-acs-all">Déconnecter les autres appareils</button><p aria-live="polite"></p>';
      var ul = el.querySelector('ul'), p = el.querySelector('p');
      var draw = function () { ul.innerHTML = S.map(function (s, i) { return '<li class="' + (/inconnue/.test(s[1]) ? 'fx-warn' : '') + '"><i aria-hidden="true">' + s[0] + '</i><span><b>' + s[1] + '</b><small>' + (s[3] === '1' ? 'Cet appareil' : 'Actif ' + s[2]) + '</small></span>' + (s[3] === '1' ? '' : '<button type="button" data-i="' + i + '">Déconnecter</button>') + '</li>'; }).join(''); };
      ul.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; var li = b.closest('li'), s = S[+b.dataset.i]; li.classList.add('fx-out'); setTimeout(function () { S.splice(S.indexOf(s), 1); draw(); p.textContent = s[1] + ' déconnecté.'; }, U.reduced ? 0 : 300); });
      el.querySelector('.fx-acs-all').addEventListener('click', function () { var n = S.length - 1; S = S.filter(function (s) { return s[3] === '1'; }); draw(); p.textContent = n + ' appareil(s) déconnecté(s) (démonstration).'; });
      draw();
    }
  });

  // Les autorisations d'une application, une à une
  FX.register('app-permissions', {
    setup: function (el) {
      var P = (el.dataset.fxItems || '📍:Position:1:Pour trouver les magasins proches|📷:Appareil photo:0:Pour scanner les tickets|🎙️:Micro:0:Non utilisé|👥:Contacts:1:Pour inviter des amis').split('|').map(function (r) { return r.split(':'); });
      el.innerHTML = '<ul>' + P.map(function (p) { return '<li><i aria-hidden="true">' + p[0] + '</i><span><b>' + p[1] + '</b><small>' + p[3] + '</small></span><button type="button" role="switch" aria-checked="' + (p[2] === '1') + '" aria-label="' + p[1] + '"></button></li>'; }).join('') + '</ul><p aria-live="polite"></p>';
      var p = el.querySelector('p');
      var count = function () { var n = el.querySelectorAll('[aria-checked="true"]').length; p.textContent = n + ' autorisation' + (n > 1 ? 's' : '') + ' accordée' + (n > 1 ? 's' : '') + ' · application fictive'; };
      el.querySelectorAll('[role=switch]').forEach(function (b) { b.addEventListener('click', function () { b.setAttribute('aria-checked', b.getAttribute('aria-checked') !== 'true'); count(); }); });
      count();
    }
  });

  // Chiffrer et déchiffrer un message, pour de vrai, dans le navigateur
  FX.register('encrypt-demo', {
    setup: function (el) {
      el.innerHTML = '<label>Message <input value="Rendez-vous au phare à 18 h"></label><label>Phrase secrète <input value="marée haute" type="password"></label><div class="fx-enc-b"><button type="button" data-a="e">🔒 Chiffrer</button><button type="button" data-a="d">🔓 Déchiffrer</button></div><code aria-live="polite"></code><small>Démonstration pédagogique : ne protégez pas de vrais secrets ainsi.</small>';
      var I = el.querySelectorAll('input'), out = el.querySelector('code'), ok = !!(window.crypto && crypto.subtle), last = null;
      if (!ok) { out.textContent = 'Chiffrement indisponible ici (page non sécurisée).'; return; }
      var key = function () { return crypto.subtle.importKey('raw', new TextEncoder().encode(I[1].value), 'PBKDF2', false, ['deriveKey']).then(function (k) { return crypto.subtle.deriveKey({ name: 'PBKDF2', salt: new TextEncoder().encode('ideotheque-demo'), iterations: 100000, hash: 'SHA-256' }, k, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']); }); };
      var b64 = function (u) { var s = ''; new Uint8Array(u).forEach(function (x) { s += String.fromCharCode(x); }); return btoa(s); };
      var anim = function (t) { out.classList.remove('fx-go'); void out.offsetWidth; out.classList.add('fx-go'); out.textContent = t; };
      el.querySelector('[data-a="e"]').addEventListener('click', function () { var iv = crypto.getRandomValues(new Uint8Array(12)); key().then(function (k) { return crypto.subtle.encrypt({ name: 'AES-GCM', iv: iv }, k, new TextEncoder().encode(I[0].value)); }).then(function (c) { last = [iv, c]; anim(b64(c)); }); });
      el.querySelector('[data-a="d"]').addEventListener('click', function () { if (!last) { anim('Chiffrez d\'abord un message.'); return; } key().then(function (k) { return crypto.subtle.decrypt({ name: 'AES-GCM', iv: last[0] }, k, last[1]); }).then(function (p) { anim('« ' + new TextDecoder().decode(p) + ' »'); }, function () { anim('Échec : la phrase secrète ne correspond pas.'); }); });
    }
  });

  // Le score de sécurité de son compte
  FX.register('security-score', {
    setup: function (el) {
      var M = (el.dataset.fxItems || 'Double authentification:35:1|Mot de passe unique:25:1|Adresse de secours:15:0|Codes de récupération:15:0|Alertes de connexion:10:0').split('|').map(function (r) { var p = r.split(':'); return [p[0], +p[1], p[2] === '1']; });
      el.innerHTML = '<div class="fx-scs"><svg viewBox="0 0 36 36" aria-hidden="true"><circle r="15" cx="18" cy="18"/><circle r="15" cx="18" cy="18" pathLength="100"/></svg><b aria-live="polite"></b></div><ul></ul><p aria-live="polite"></p>';
      var ul = el.querySelector('ul'), b = el.querySelector('.fx-scs b'), p = el.querySelector('p');
      M.forEach(function (m) { var li = U.make('li', '', ul); li.innerHTML = '<label><input type="checkbox"' + (m[2] ? ' checked' : '') + '> ' + m[0] + ' <small>+' + m[1] + '</small></label>'; li.querySelector('input').addEventListener('change', function (e) { m[2] = e.target.checked; run(); }); });
      var run = function () { var s = M.reduce(function (a, m) { return a + (m[2] ? m[1] : 0); }, 0), nx = M.filter(function (m) { return !m[2]; }).sort(function (a, c) { return c[1] - a[1]; })[0]; el.style.setProperty('--fx-q', s / 100); el.dataset.fxLevel = s >= 80 ? 'high' : s >= 50 ? 'mid' : 'low'; b.textContent = s; p.textContent = nx ? 'Prochaine étape : ' + nx[0].toLowerCase() + ' (+' + nx[1] + ')' : 'Votre compte est très bien protégé.'; };
      run();
    }
  });

  // Des paquets filtrés par un pare-feu
  FX.register('firewall-flow', {
    setup: function (el) {
      el.innerHTML = '<div class="fx-fwf"><span class="fx-fwf-w" aria-hidden="true">🛡️</span></div><p aria-live="off"><b class="fx-fwf-a">0</b> autorisés · <b class="fx-fwf-r">0</b> bloqués</p>';
      var box = el.querySelector('.fx-fwf'), A = el.querySelector('.fx-fwf-a'), R = el.querySelector('.fx-fwf-r'), a = 0, r = 0;
      el.setAttribute('role', 'img'); el.setAttribute('aria-label', 'Illustration : un pare-feu laisse passer certains paquets et en bloque d\'autres');
      var spawn = function () {
        if (U.reduced || !el.isConnected) return;
        var ok = Math.random() > .3, d = U.make('i', ok ? 'fx-pk-ok' : 'fx-pk-ko', box);
        d.style.top = U.rand(10, 80) + '%';
        d.addEventListener('animationend', function () { d.remove(); });
        setTimeout(function () { if (ok) A.textContent = ++a; else R.textContent = ++r; }, 900);
      };
      setInterval(spawn, 450);
    }
  });

  // Les connexions récentes, avec les alertes inhabituelles
  FX.register('login-alerts', {
    entrance: true,
    setup: function (el) {
      var L = (el.dataset.fxItems || 'Aujourd\'hui 09:12:Nantes:Ordinateur:0|Hier 21:40:Nantes:Téléphone:0|Hier 03:17:pays inhabituel:Navigateur inconnu:1').split('|').map(function (r) { return r.split(':').length > 5 ? r : r; }).map(function (r) { var p = r.split(':'); return [p[0] + ':' + p[1], p[2], p[3], p[4] === '1']; });
      el.innerHTML = '<ol>' + L.map(function (l, i) { return '<li class="' + (l[3] ? 'fx-alert' : '') + '" style="--fx-i:' + i + '"><time>' + l[0] + '</time><span>' + l[1] + ' · ' + l[2] + '</span>' + (l[3] ? '<div><b>Connexion inhabituelle</b><button type="button">Ce n\'était pas moi</button></div>' : '') + '</li>'; }).join('') + '</ol><p aria-live="polite"></p>';
      var p = el.querySelector('p'), b = el.querySelector('.fx-alert button');
      if (b) b.addEventListener('click', function () { b.disabled = true; p.textContent = 'Session fermée et mot de passe à changer (démonstration).'; el.querySelector('.fx-alert').classList.add('fx-done'); });
    }
  });

  // Un coffre qui se verrouille tout seul après inactivité
  FX.register('vault-lock', {
    setup: function (el) {
      var D = U.num(el, 'fxSeconds', 20), left = D;
      el.innerHTML = '<div class="fx-vlk"><span aria-hidden="true"></span><b></b></div><p aria-live="polite"></p><button type="button"></button>';
      var b = el.querySelector('button'), p = el.querySelector('p'), t = el.querySelector('.fx-vlk b');
      var draw = function () { var locked = left <= 0; el.classList.toggle('fx-locked', locked); el.style.setProperty('--fx-q', Math.max(0, left) / D); t.textContent = locked ? '' : left; b.textContent = locked ? 'Déverrouiller' : 'Verrouiller maintenant'; p.textContent = locked ? 'Coffre verrouillé.' : 'Verrouillage automatique dans ' + left + ' s'; };
      var reset = function () { if (left > 0) { left = D; draw(); } };
      b.addEventListener('click', function () { left = left <= 0 ? D : 0; draw(); });
      ['pointermove', 'keydown'].forEach(function (e) { el.addEventListener(e, reset); });
      setInterval(function () { if (left > 0) { left--; draw(); } }, 1000);
      draw();
    }
  });

  // Des codes de secours à garder précieusement
  FX.register('recovery-codes', {
    setup: function (el) {
      var gen = function () { var c = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ', a = new Uint8Array(8); crypto.getRandomValues(a); var s = [].map.call(a, function (x) { return c[x % c.length]; }).join(''); return s.slice(0, 4) + '-' + s.slice(4); }, C = [];
      el.innerHTML = '<ol></ol><div class="fx-rcc"><button type="button" data-a="dl">Télécharger</button><button type="button" data-a="new">Régénérer</button></div><label><input type="checkbox"> J\'ai mis ces codes en lieu sûr</label><button type="button" class="fx-rcc-ok" disabled>Continuer</button><small aria-live="polite">Codes de démonstration, sans valeur</small>';
      var ol = el.querySelector('ol'), cb = el.querySelector('label input'), go = el.querySelector('.fx-rcc-ok'), s = el.querySelector('small');
      var make = function () { C = Array.from({ length: 6 }, gen); ol.innerHTML = C.map(function (c, i) { return '<li style="--fx-i:' + i + '"><code>' + c + '</code></li>'; }).join(''); cb.checked = false; go.disabled = true; };
      el.querySelector('[data-a="dl"]').addEventListener('click', function () { var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['Codes de secours (démonstration)\n\n' + C.join('\n')], { type: 'text/plain' })); a.download = 'codes-de-secours-demo.txt'; a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000); s.textContent = 'Fichier téléchargé'; });
      el.querySelector('[data-a="new"]').addEventListener('click', function () { make(); s.textContent = 'Nouveaux codes : les anciens ne fonctionnent plus.'; });
      cb.addEventListener('change', function () { go.disabled = !cb.checked; });
      go.addEventListener('click', function () { s.textContent = '✓ Double authentification activée (démonstration).'; el.classList.add('fx-done'); });
      make();
    }
  });

  // La gravité d'une vulnérabilité, de 0 à 10
  FX.register('severity-badge', {
    entrance: true,
    setup: function (el) {
      var s = U.num(el, 'fxScore', 7.8), L = s >= 9 ? ['Critique', '#7a0f1a'] : s >= 7 ? ['Élevée', '#d0261c'] : s >= 4 ? ['Moyenne', '#e8930c'] : s > 0 ? ['Faible', '#c9b521'] : ['Aucune', '#8a8f98'];
      el.style.setProperty('--fx-c', L[1]); el.style.setProperty('--fx-q', s / 10);
      el.innerHTML = '<b>' + String(s).replace('.', ',') + '</b><span>' + L[0] + '</span><div class="fx-svb"><i></i></div><p>' + (el.dataset.fxTitle || 'Injection dans le formulaire de recherche') + '</p><small>' + (el.dataset.fxAction || 'Corrigé dans la version 2.4.8 : mettez à jour.') + ' Bulletin fictif.</small>';
    }
  });

  // La règle 3-2-1 des sauvegardes, vérifiée
  FX.register('backup-rule', {
    setup: function (el) {
      var B = [['Ordinateur', 'disque', 0, 1], ['Disque externe', 'externe', 0, 1], ['Nuage', 'nuage', 1, 0], ['Clé USB au bureau', 'clé', 1, 0]];
      el.innerHTML = '<ul>' + B.map(function (b, i) { return '<li><label><input type="checkbox"' + (b[3] ? ' checked' : '') + ' data-i="' + i + '"> ' + b[0] + '</label></li>'; }).join('') + '</ul><ol class="fx-bkr2"><li data-r="3"><b>3</b> copies</li><li data-r="2"><b>2</b> supports</li><li data-r="1"><b>1</b> hors site</li></ol><p aria-live="polite"></p>';
      var I = el.querySelectorAll('input'), R = el.querySelectorAll('.fx-bkr2 li'), p = el.querySelector('p');
      var run = function () { var on = [].filter.call(I, function (x) { return x.checked; }).map(function (x) { return B[+x.dataset.i]; }), ok = [on.length >= 3, on.map(function (b) { return b[1]; }).filter(function (v, i, a) { return a.indexOf(v) === i; }).length >= 2, on.some(function (b) { return b[2]; })]; R.forEach(function (r, i) { r.classList.toggle('fx-ok', ok[i]); }); var all = ok.every(Boolean); p.textContent = all ? '✓ Règle 3-2-1 respectée.' : 'Il manque : ' + ['trois copies', 'deux supports différents', 'une copie hors site'].filter(function (t, i) { return !ok[i]; }).join(', ') + '.'; el.classList.toggle('fx-all', all); };
      I.forEach(function (x) { x.addEventListener('change', run); });
      run();
    }
  });

  // Flouter les informations sensibles à l'écran
  FX.register('privacy-blur', {
    setup: function (el) {
      var D = (el.dataset.fxItems || 'IBAN:FR76 0000 0000 0000 0000 0000 000|Solde:2 418,30 €|Téléphone:06 00 00 00 00').split('|').map(function (r) { var i = r.indexOf(':'); return [r.slice(0, i), r.slice(i + 1)]; });
      el.innerHTML = '<button type="button" class="fx-pvb-all" aria-pressed="true">Mode discret activé</button><dl>' + D.map(function (d) { return '<div><dt>' + d[0] + '</dt><dd><button type="button" class="fx-pvb" aria-pressed="false" aria-label="Afficher ' + d[0] + '"><span aria-hidden="true">' + d[1] + '</span></button></dd></div>'; }).join('') + '</dl><small>Valeurs fictives</small>';
      var all = el.querySelector('.fx-pvb-all'), B = el.querySelectorAll('.fx-pvb');
      var set = function (b, on, i) { b.setAttribute('aria-pressed', on); b.querySelector('span').setAttribute('aria-hidden', !on); b.setAttribute('aria-label', (on ? 'Masquer ' : 'Afficher ') + D[i][0] + (on ? ' : ' + D[i][1] : '')); };
      B.forEach(function (b, i) { b.addEventListener('click', function () { set(b, b.getAttribute('aria-pressed') !== 'true', i); }); });
      all.addEventListener('click', function () { var on = all.getAttribute('aria-pressed') !== 'true'; all.setAttribute('aria-pressed', on); all.textContent = on ? 'Mode discret activé' : 'Mode discret désactivé'; B.forEach(function (b, i) { set(b, !on, i); }); });
    }
  });

  // Comparer deux empreintes de clé, groupe par groupe
  FX.register('key-fingerprint', {
    setup: function (el) {
      el.innerHTML = '<label>Votre clé <input value="cle-publique-de-demonstration-lou"></label><label>Clé reçue <input value="cle-publique-de-demonstration-lou"></label><div class="fx-kfp"></div><p aria-live="polite"></p>';
      var I = el.querySelectorAll('input'), box = el.querySelector('.fx-kfp'), p = el.querySelector('p');
      var hash = function (s) { return crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)).then(function (b) { return [].map.call(new Uint8Array(b).slice(0, 12), function (x) { return ('0' + x.toString(16)).slice(-2); }).join('').toUpperCase().match(/.{4}/g); }); };
      var run = function () { if (!(window.crypto && crypto.subtle)) { p.textContent = 'Calcul indisponible ici.'; return; } Promise.all([hash(I[0].value), hash(I[1].value)]).then(function (H) { var same = 0; box.innerHTML = H[0].map(function (g, i) { var ok = g === H[1][i]; if (ok) same++; return '<span class="' + (ok ? 'fx-ok' : 'fx-ko') + '" style="--fx-i:' + i + '"><b>' + g + '</b><b>' + H[1][i] + '</b></span>'; }).join(''); p.textContent = same === H[0].length ? '✓ Empreintes identiques : la clé est la bonne.' : '✕ ' + (H[0].length - same) + ' groupe(s) différent(s) : n\'utilisez pas cette clé.'; el.classList.toggle('fx-bad', same < H[0].length); }); };
      I.forEach(function (x) { x.addEventListener('input', run); });
      run();
    }
  });

  // Ce qui se cache derrière le cadenas
  FX.register('cert-details', {
    setup: function (el) {
      var host = el.dataset.fxHost || 'exemple.fr', exp = new Date(Date.now() + U.num(el, 'fxDays', 54) * 864e5), d = Math.ceil((exp - Date.now()) / 864e5);
      el.innerHTML = '<button type="button" aria-expanded="false"><span aria-hidden="true">🔒</span> ' + host + '</button><div class="fx-crt" hidden><b>Connexion sécurisée</b><dl><div><dt>Délivré à</dt><dd>' + host + '</dd></div><div><dt>Par</dt><dd>Autorité fictive</dd></div><div><dt>Expire le</dt><dd>' + exp.toLocaleDateString('fr-FR') + '</dd></div></dl><div class="fx-crt-b"><i></i></div><small>' + d + ' jours restants' + (d < 15 ? ' · à renouveler' : '') + '</small></div>';
      el.style.setProperty('--fx-q', Math.min(1, d / 90)); el.dataset.fxState = d < 15 ? 'soon' : 'ok';
      var b = el.querySelector('button'), c = el.querySelector('.fx-crt');
      b.addEventListener('click', function () { var o = c.hidden; c.hidden = !o; b.setAttribute('aria-expanded', o); });
    }
  });

  // Une lettre change, toute l'empreinte change
  FX.register('hash-avalanche', {
    setup: function (el) {
      el.innerHTML = '<input aria-label="Texte A" value="Bonjour"><code></code><input aria-label="Texte B" value="bonjour"><code></code><p aria-live="polite"></p>';
      var I = el.querySelectorAll('input'), C = el.querySelectorAll('code'), p = el.querySelector('p');
      var h = function (s) { return crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)).then(function (b) { return [].map.call(new Uint8Array(b), function (x) { return ('0' + x.toString(16)).slice(-2); }).join(''); }); };
      var run = function () { if (!(window.crypto && crypto.subtle)) { p.textContent = 'Calcul indisponible ici.'; return; } Promise.all([h(I[0].value), h(I[1].value)]).then(function (H) { var n = 0; C[0].textContent = H[0]; C[1].innerHTML = H[1].split('').map(function (c, i) { var d = c !== H[0][i]; if (d) n++; return d ? '<mark>' + c + '</mark>' : c; }).join(''); p.innerHTML = '<b>' + n + '</b> caractères sur 64 diffèrent' + (I[0].value === I[1].value ? ' : textes identiques' : ''); }); };
      I.forEach(function (x) { x.addEventListener('input', run); });
      run();
    }
  });

  // Le parc d'appareils : qui est à jour ?
  FX.register('patch-status', {
    setup: function (el) {
      var D = (el.dataset.fxItems || 'Poste accueil:1|Portable Lou:1|Portable Noé:0|Serveur fichiers:0|Tablette atelier:1|Poste compta:1').split('|').map(function (r) { var p = r.split(':'); return [p[0], p[1] === '1']; });
      el.innerHTML = '<div class="fx-pts"><b></b><span></span></div><ul></ul><button type="button">Mettre à jour les retardataires</button>';
      var b = el.querySelector('.fx-pts b'), s = el.querySelector('.fx-pts span'), ul = el.querySelector('ul'), btn = el.querySelector('button');
      var draw = function () { var n = D.filter(function (d) { return d[1]; }).length, q = n / D.length; b.textContent = Math.round(q * 100) + ' %'; s.textContent = n + ' / ' + D.length + ' appareils à jour'; el.style.setProperty('--fx-q', q); ul.innerHTML = D.map(function (d) { return '<li class="' + (d[1] ? 'fx-ok' : 'fx-late') + '">' + (d[1] ? '✓' : '⚠') + ' ' + d[0] + '</li>'; }).join(''); btn.disabled = n === D.length; };
      btn.addEventListener('click', function () { btn.disabled = true; D.forEach(function (d, i) { if (!d[1]) setTimeout(function () { d[1] = true; draw(); }, U.reduced ? 0 : 500 + i * 300); }); });
      draw();
    }
  });

  // La fiche réflexe en cas de piratage
  FX.register('incident-playbook', {
    setup: function (el) {
      var S = JSON.parse(el.dataset.fxData || '[["Isoler","Débrancher l\'appareil du réseau|Ne pas l\'éteindre"],["Prévenir","Appeler le référent informatique|Noter l\'heure et ce qui a été vu"],["Protéger","Changer les mots de passe depuis un autre appareil"],["Signaler","Déclarer l\'incident aux autorités compétentes si nécessaire"]]');
      el.innerHTML = '<ol>' + S.map(function (s, i) { return '<li><button type="button" aria-expanded="' + !i + '"><b>' + (i + 1) + '</b>' + s[0] + '<em></em></button><ul' + (i ? ' hidden' : '') + '>' + s[1].split('|').map(function (a) { return '<li><label><input type="checkbox"> ' + a + '</label></li>'; }).join('') + '</ul></li>'; }).join('') + '</ol>';
      el.querySelectorAll('ol > li').forEach(function (li) {
        var b = li.querySelector('button'), u = li.querySelector('ul'), C = u.querySelectorAll('input'), em = b.querySelector('em');
        var upd = function () { var n = [].filter.call(C, function (c) { return c.checked; }).length; em.textContent = n + '/' + C.length; li.classList.toggle('fx-done', n === C.length); if (n === C.length && li.nextElementSibling) { var nb = li.nextElementSibling.querySelector('button'); if (nb.getAttribute('aria-expanded') === 'false') nb.click(); } };
        b.addEventListener('click', function () { var o = u.hidden; u.hidden = !o; b.setAttribute('aria-expanded', o); });
        C.forEach(function (c) { c.addEventListener('change', upd); }); upd();
      });
    }
  });

  // À quelles heures se connecte-t-on ?
  FX.register('login-heatmap', {
    entrance: true,
    setup: function (el) {
      var J = ['L', 'M', 'M', 'J', 'V', 'S', 'D'], H = [0, 3, 6, 9, 12, 15, 18, 21], seed = 5, rnd = function () { seed = seed * 16807 % 2147483647; return seed / 2147483647; }, odd = [[2, 1]], h = '<span></span>' + H.map(function (x) { return '<span>' + x + 'h</span>'; }).join('');
      J.forEach(function (j, d) { h += '<span>' + j + '</span>'; H.forEach(function (x, k) { var w = d > 4 ? .3 : 1, v = x >= 9 && x <= 18 ? rnd() * w : rnd() * .1, o = odd.some(function (q) { return q[0] === d && q[1] === k; }); if (o) v = .5; h += '<i class="' + (o ? 'fx-odd' : '') + '" style="--fx-v:' + v.toFixed(2) + ';--fx-i:' + (d * 8 + k) + '" title="' + j + ' ' + x + ' h' + (o ? ' : connexion inhabituelle' : '') + '"></i>'; }); });
      el.innerHTML = '<div class="fx-lhm">' + h + '</div><p>⚠ Connexion inhabituelle mercredi vers 3 h · données fictives</p>';
    }
  });

  // Se connecter sans mot de passe, étape par étape
  FX.register('passkey-flow', {
    setup: function (el) {
      var S = [['🌐', 'Le site envoie un défi'], ['📱', 'Votre appareil vous reconnaît (empreinte, visage ou code)'], ['🔑', 'La clé privée signe le défi, sans jamais quitter l\'appareil'], ['✅', 'Le site vérifie avec la clé publique : vous êtes connecté']], k = -1;
      el.innerHTML = '<ol>' + S.map(function (s) { return '<li><i aria-hidden="true">' + s[0] + '</i><span>' + s[1] + '</span></li>'; }).join('') + '</ol><button type="button">Simuler une connexion</button>';
      var L = el.querySelectorAll('li'), b = el.querySelector('button');
      el._fxPlay = function () { b.disabled = true; L.forEach(function (l) { l.className = ''; }); k = 0; (function step() { L[k].className = 'fx-on'; if (k > 0) L[k - 1].className = 'fx-done'; if (++k < S.length) setTimeout(step, U.reduced ? 100 : 900); else setTimeout(function () { L[k - 1].className = 'fx-done'; b.disabled = false; }, 900); })(); };
      b.addEventListener('click', el._fxPlay);
    },
    trigger: function (el) { el._fxPlay(); }
  });

  // Un effacement sécurisé, passe après passe
  FX.register('secure-wipe', {
    setup: function (el) {
      var N = 48, P = U.num(el, 'fxPasses', 3);
      el.innerHTML = '<div class="fx-swp">' + Array.from({ length: N }, function () { return '<i></i>'; }).join('') + '</div><button type="button">Effacer définitivement</button><p role="status">Effacement simulé, aucun fichier n\'est touché.</p>';
      var B = el.querySelectorAll('.fx-swp i'), b = el.querySelector('button'), p = el.querySelector('p');
      B.forEach(function (x) { x.className = Math.random() > .5 ? 'fx-d1' : 'fx-d2'; });
      b.addEventListener('click', function () {
        if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Confirmer : action irréversible'; return; }
        b.disabled = true; var pass = 0;
        (function run() { pass++; p.textContent = 'Passe ' + pass + ' sur ' + P + '…'; B.forEach(function (x, i) { setTimeout(function () { x.className = pass < P ? (Math.random() > .5 ? 'fx-d1' : 'fx-d2') + ' fx-hit' : 'fx-zero'; }, U.reduced ? 0 : i * 15); }); setTimeout(function () { if (pass < P) run(); else { p.textContent = '✓ Données effacées (simulation).'; el.classList.add('fx-done'); } }, U.reduced ? 50 : N * 15 + 300); })();
      });
    }
  });

  // Arnaque ou pas ? Un quiz de sensibilisation
  FX.register('scam-quiz', {
    setup: function (el) {
      var Q = JSON.parse(el.dataset.fxData || '[["SMS : « Votre colis est bloqué, payez 1,99 € ici : lien-court.example »",1,"Les transporteurs ne réclament pas de frais par SMS avec un lien raccourci."],["Courriel de votre mutuelle vous invitant à vous connecter à votre espace habituel, sans lien.",0,"Pas de lien, pas d\'urgence, pas de demande de données : c\'est rassurant."],["Appel : « Ici votre banque, donnez-moi le code reçu par SMS pour annuler une fraude. »",1,"Votre banque ne vous demandera jamais un code reçu par SMS."]]'), k = 0, sc = 0;
      var show = function () { var q = Q[k]; el.innerHTML = '<small>' + (k + 1) + ' / ' + Q.length + ' · score ' + sc + '</small><blockquote>' + q[0] + '</blockquote><div class="fx-scq"><button type="button" data-v="1">🚩 Arnaque</button><button type="button" data-v="0">✅ Fiable</button></div><p aria-live="polite"></p>'; el.querySelectorAll('[data-v]').forEach(function (b) { b.addEventListener('click', function () { var ok = +b.dataset.v === q[1]; if (ok) sc++; el.querySelectorAll('[data-v]').forEach(function (x) { x.disabled = true; }); b.classList.add(ok ? 'fx-ok' : 'fx-ko'); var p = el.querySelector('p'); p.innerHTML = '<b>' + (ok ? 'Bien vu !' : 'Raté.') + '</b> ' + q[2] + ' <button type="button" class="fx-scq-n">' + (k < Q.length - 1 ? 'Suivant' : 'Recommencer') + '</button>'; p.querySelector('.fx-scq-n').addEventListener('click', function () { k = (k + 1) % Q.length; if (!k) sc = 0; show(); el.querySelector('[data-v]').focus(); }); }); }); };
      show();
    }
  });

  // Choisir sa méthode de double authentification
  FX.register('mfa-methods', {
    setup: function (el) {
      var M = [['🔑', 'Clé d\'accès', 5, 5, 'Résiste à l\'hameçonnage.'], ['📱', 'Application d\'authentification', 4, 4, 'Codes générés hors ligne.'], ['💬', 'SMS', 2, 5, 'Simple, mais détournable.'], ['📧', 'Courriel', 2, 4, 'Dépend de la sécurité de la boîte mail.']];
      el.innerHTML = '<div role="radiogroup" aria-label="Méthode">' + M.map(function (m, i) { return '<button type="button" role="radio" aria-checked="false" data-i="' + i + '"><i aria-hidden="true">' + m[0] + '</i>' + m[1] + '</button>'; }).join('') + '</div><dl aria-live="polite"></dl>';
      var dl = el.querySelector('dl');
      var dots = function (n) { return '<span aria-label="' + n + ' sur 5">' + '●'.repeat(n) + '<s>' + '●'.repeat(5 - n) + '</s></span>'; };
      el.querySelectorAll('[role=radio]').forEach(function (b, i) { b.addEventListener('click', function () { el.querySelectorAll('[role=radio]').forEach(function (x) { x.setAttribute('aria-checked', x === b); }); var m = M[i]; dl.innerHTML = '<div><dt>Sécurité</dt><dd>' + dots(m[2]) + '</dd></div><div><dt>Simplicité</dt><dd>' + dots(m[3]) + '</dd></div><p>' + m[4] + '</p>'; dl.classList.remove('fx-go'); void dl.offsetWidth; dl.classList.add('fx-go'); }); if (!i) b.click(); });
    }
  });
})(window.FX);
