/* Pack 91 — Perle voyageuse */
(function (FX) {
  'use strict';
  var U = FX.util;

  // Une perle nacrée qui voyage dans la page et change de forme au fil des sections
  FX.register('pearl-journey', {
    setup: function (el) {
      var auto = el.dataset.fxAuto === 'true', cv = document.createElement('canvas'), gl = null;
      try { gl = cv.getContext('webgl2', { premultipliedAlpha: true, alpha: true, antialias: false }); } catch (e) {}
      el.classList.add(auto ? 'fx-pj-box' : 'fx-pj-page');
      if (!auto && el.dataset.fxLayer === 'front') el.classList.add('fx-pj-front');
      el.setAttribute('aria-hidden', 'true');
      var SH = { perle: 0, baroque: 1, goutte: 2, anneau: 3, flacon: 4 }, mobile = window.matchMedia('(max-width: 820px)');
      var parse = function (s) { var p = (s || '').trim().split(/\s+/); return { x: +p[0] || 0, y: +p[1] || 0, r: p[2] === undefined ? .25 : +p[2], s: SH[p[3]] !== undefined ? SH[p[3]] : (+p[3] || 0), g: +p[4] || 0 }; };
      var stops = [], ys = [];
      var measure = function () {
        if (auto) return;
        stops = [].slice.call(document.querySelectorAll('[data-fx-pearl]')).map(function (n) { return { n: n, at: n.dataset.fxPearlAt === undefined ? .5 : +n.dataset.fxPearlAt, d: parse(n.dataset.fxPearl), m: n.dataset.fxPearlMobile ? parse(n.dataset.fxPearlMobile) : null }; });
        var vh = window.innerHeight;
        ys = stops.map(function (k) { var r = k.n.getBoundingClientRect(), top = r.top + window.scrollY; return r.height > vh * 1.2 ? top + (r.height - vh) * k.at : top + r.height * k.at - vh / 2; });
        if (ys.length) ys[0] = Math.min(ys[0], 0);
      };
      var pick = function (k) { return mobile.matches && k.m ? k.m : k.d; };
      var sample = function (y) {
        var n = stops.length; if (!n) return { x: 0, y: 0, r: .25, s: 0, g: 0 };
        if (y <= ys[0]) return pick(stops[0]); if (y >= ys[n - 1]) return pick(stops[n - 1]);
        for (var i = 0; i < n - 1; i++) if (y < ys[i + 1]) { var t = (y - ys[i]) / Math.max(1, ys[i + 1] - ys[i]); t = t * t * (3 - 2 * t); var a = pick(stops[i]), b = pick(stops[i + 1]), o = {}; for (var c in a) o[c] = a[c] + (b[c] - a[c]) * t; return o; }
        return pick(stops[n - 1]);
      };
      var SEQ = [0, 1, 2, 3, 4, 3, 2, 1];
      var cycle = function (t) { var k = t / 2.6, i = Math.floor(k) % 8, f = Math.max(0, (k % 1 - .55) / .45); f = f * f * (3 - 2 * f); var s = SEQ[i] + (SEQ[(i + 1) % 8] - SEQ[i]) * f; return { x: 0, y: 0, r: .34, s: s, g: s > 3 ? (s - 3) * .75 : s > 1.5 && s < 2.5 ? .15 : 0 }; };
      var S = { t: U.reduced ? 4 : Math.random() * 20, x: 0, y: 0, r: .25, s: 0, g: 0, f: 0, dis: 0, disT: 0, mx: 0, my: 0, tmx: 0, tmy: 0 }, first = true;
      window.addEventListener('pointermove', function (e) { S.tmx = (e.clientX - window.innerWidth / 2) / window.innerHeight; S.tmy = (window.innerHeight / 2 - e.clientY) / window.innerHeight; }, { passive: true });
      el._fxRelease = function () { S.disT = S.disT ? 0 : 1; document.querySelectorAll('[data-fx-pearl-release]').forEach(function (b) { b.setAttribute('aria-pressed', S.disT ? 'true' : 'false'); }); };
      document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('[data-fx-pearl-release]')) el._fxRelease(); });

      var draw, box = function () { return auto ? [el.clientWidth, el.clientHeight] : [window.innerWidth, window.innerHeight]; };
      if (gl) {
        el.appendChild(cv);
        var VS = '#version 300 es\nout vec2 v;void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=p*2.-1.;gl_Position=vec4(v,0.,1.);}';
        var FS = ['#version 300 es', 'precision highp float;', 'in vec2 v;out vec4 o;',
          'uniform vec2 uRes,uC;uniform float uT,uR,uShape,uF,uGlass,uDis;uniform mat3 uRot;',
          'vec3 film(float c,float t){float d=2.*1.38*t*c;return .5+.5*cos(6.28318*d/vec3(640.,530.,450.));}',
          'float gyr(vec3 p){return dot(sin(p),cos(p.yzx));}',
          'float sdRound(vec3 p,vec3 b,float r){vec3 q=abs(p)-b;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}',
          'float smin(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}',
          'float shape(vec3 p,float id){',
          ' if(id<.5)return length(p)-1.;',
          ' if(id<1.5){float g=gyr(p*2.1+vec3(0.,uT*.12,0.))*.075+gyr(p*4.3-uT*.06)*.02;return (length(p*vec3(1.,.92,1.))-.98)+g;}',
          ' if(id<2.5){vec3 q=p+vec3(0.,.22,0.);return smin(length(q)-.78,length(p-vec3(0.,.62,0.))-.13,.62);}',
          ' if(id<3.5){float a=atan(p.z,p.x);vec2 q=vec2(length(p.xz)-.72,p.y);float tw=a*1.5+uT*.25;q=mat2(cos(tw),-sin(tw),sin(tw),cos(tw))*q;return sdRound(vec3(q,0.),vec3(.24,.1,0.),.1);}',
          ' float body=sdRound(p+vec3(0.,.24,0.),vec3(.5,.56,.2),.18);float neck=sdRound(p-vec3(0.,.54,0.),vec3(.1,.13,.1),.03);float cap=length(p-vec3(0.,.92,0.))-.24;return smin(min(body,cap),neck,.05);}',
          'float map(vec3 p){float f=fract(uShape),i=floor(uShape);f=f*f*(3.-2.*f);float a=shape(p,i);return f<.001?a:mix(a,shape(p,i+1.),f);}',
          'vec3 nrm(vec3 p){vec2 e=vec2(.0035,-.0035);return normalize(e.xyy*map(p+e.xyy)+e.yyx*map(p+e.yyx)+e.yxy*map(p+e.yxy)+e.xxx*map(p+e.xxx));}',
          'void main(){',
          ' vec2 p=(gl_FragCoord.xy-.5*uRes)/uRes.y;vec2 q=(p-uC)/max(uR,.0001);float dist=length(q);',
          ' float halo=exp(-max(dist-.92,0.)*(2.6+uGlass))*(1.-uDis)*step(.002,uR)*smoothstep(1.7,1.05,dist);',
          ' vec3 hc=mix(vec3(.62,.74,.9),film(.55,400.+sin(atan(q.y,q.x)*2.+uT*.3+uF)*110.+uF*60.),.4);',
          ' float ha=halo*.2;vec4 col=vec4(hc*ha,ha);',
          ' if(dist<1.6&&uR>.002){',
          '  vec3 ro=uRot*vec3(q,-3.4),rd=uRot*normalize(vec3(q*.1,1.));float t=1.2,hit=-1.;',
          '  for(int i=0;i<72;i++){float d=map(ro+rd*t);if(d<.0016){hit=t;break;}t+=d*.92;if(t>6.)break;}',
          '  if(hit>0.){',
          '   vec3 pos=ro+rd*hit,n=nrm(pos);float cs=clamp(dot(n,-rd),0.,1.),fr=pow(1.-cs,3.2);',
          '   float hole=gyr(pos*7.+2.)*.14+gyr(pos*16.)*.05+.5;',
          '   if(!(uDis>.01&&hole<uDis*1.3-.05)){',
          '    vec3 nv=transpose(uRot)*n,rv=transpose(uRot)*reflect(rd,n);',
          '    vec3 env=mix(vec3(.5,.56,.66),vec3(1.,.97,.92),smoothstep(-.3,1.,rv.y));',
          '    float win=pow(max(dot(rv,normalize(vec3(-.5,.62,-.6))),0.),9.),spot=pow(max(dot(rv,normalize(vec3(.42,.6,-.65))),0.),90.);',
          '    vec3 pf=pos+vec3(uF*.4);float th=390.+95.*gyr(pf*1.1)+40.*gyr(pf*2.6+uT*.05)+uF*40.;vec3 ir=film(cs*.7+.2,th);',
          '    vec3 tone=mix(vec3(1.,.8,.88),mix(vec3(.72,.96,.9),vec3(.78,.76,1.),ir.b),ir.g);',
          '    vec3 soft=mix(vec3(.99,.97,.97),tone,.62+.3*fr);',
          '    float wrap=smoothstep(-.55,1.,dot(nv,normalize(vec3(-.42,.72,-.55))));',
          '    vec3 pearl=mix(vec3(.44,.42,.56),vec3(1.,.97,.96),wrap)*soft+tone*fr*.3;',
          '    float bottle=smoothstep(.9,1.,uShape-3.);',
          '    float glassAmt=uGlass*(1.-bottle*smoothstep(.6,.66,pos.y));',
          '    vec3 mat=mix(pearl,soft*(.35+fr*.75),glassAmt);mat=mix(mat,env,fr*.35);',
          '    float a=mix(1.,.22+fr*.75,glassAmt);',
          '    float lv=pos.y,liquid=bottle*smoothstep(.235,.22,lv)*step(lv,.3);',
          '    vec3 amber=mix(vec3(.96,.52,.2),vec3(1.,.8,.46),smoothstep(-.8,.25,lv));',
          '    mat=mix(mat,amber*(.72+.28*cs),liquid*.86);a=mix(a,.95,liquid*.86);',
          '    mat+=win*(.34+.2*uGlass)*vec3(1.,.99,.97)+spot*1.1;a=min(1.,a+win*.3+spot);',
          '    a*=smoothstep(0.,.018,cs);',
          '    vec4 m=vec4(mat*a,a);col=m+col*(1.-m.a);',
          '   }',
          '  }',
          ' }',
          ' o=col;',
          '}'].join('\n');
        var sh = function (t, s) { var x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); return x; };
        var pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
        if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { gl = null; cv.remove(); }
        else {
          gl.useProgram(pr); gl.bindVertexArray(gl.createVertexArray());
          var L = {}; ['uRes', 'uC', 'uT', 'uR', 'uShape', 'uF', 'uGlass', 'uDis', 'uRot'].forEach(function (k) { L[k] = gl.getUniformLocation(pr, k); });
          draw = function (y) {
            var b = box(), d = Math.min(window.devicePixelRatio || 1, 1.5), w = Math.round(b[0] * d), h = Math.round(b[1] * d);
            if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
            gl.viewport(0, 0, w, h);
            var asp = w / Math.max(1, h), face = U.clamp(S.s - 3, 0, 1), turn = U.lerp(S.t * .11 + y * .0009, Math.sin(S.t * .35) * .22 + S.mx * .5, face), ax = S.my * -.5 * (1 - face * .5) + Math.sin(S.t * .17) * .08;
            var cy = Math.cos(turn), sy = Math.sin(turn), cx = Math.cos(ax), sx = Math.sin(ax);
            gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
            gl.uniform2f(L.uRes, w, h); gl.uniform2f(L.uC, S.x * asp * .5, S.y * .5);
            gl.uniform1f(L.uT, S.t); gl.uniform1f(L.uR, S.r); gl.uniform1f(L.uShape, S.s); gl.uniform1f(L.uF, S.f); gl.uniform1f(L.uGlass, S.g); gl.uniform1f(L.uDis, S.dis);
            gl.uniformMatrix3fv(L.uRot, false, [cy, 0, -sy, sx * sy, cx, sx * cy, cx * sy, -sx, cx * cy]);
            gl.drawArrays(gl.TRIANGLES, 0, 3);
          };
        }
      }
      if (!gl) {
        el.classList.add('fx-pj-css');
        var ball = U.make('i', 'fx-pj-ball', el);
        draw = function () { var b = box(), r = S.r * b[1]; ball.style.width = ball.style.height = (2 * r).toFixed(1) + 'px'; ball.style.transform = 'translate(' + (b[0] / 2 + S.x * b[0] / 2 - r).toFixed(1) + 'px,' + (b[1] / 2 - S.y * b[1] / 2 - r).toFixed(1) + 'px)'; ball.style.opacity = (1 - S.dis) * (1 - S.g * .45); ball.style.borderRadius = S.s > 2.5 && S.s < 3.5 ? '50%' : S.s > 3.5 ? '38% 38% 30% 30%' : '50%'; };
      }

      var on = true, last = performance.now();
      if (auto && 'IntersectionObserver' in window) new IntersectionObserver(function (E) { on = E[0].isIntersecting; }).observe(el);
      var frame = function (now) {
        var dt = Math.min(.05, (now - last) / 1000); last = now;
        if (on && !document.hidden) {
          var y = window.scrollY, tgt = auto ? cycle(S.t) : sample(y), soft = U.reduced || first ? 1 : 1 - Math.pow(.0012, dt);
          if (!U.reduced) S.t += dt;
          S.x += (tgt.x - S.x) * soft; S.y += (tgt.y - S.y) * soft; S.r += (tgt.r - S.r) * soft; S.s += (tgt.s - S.s) * soft; S.g += (tgt.g - S.g) * soft;
          S.f = S.s * 1.1 + y * .0004;
          var tr = U.reduced ? 1 : Math.min(1, dt * 5); S.mx += (S.tmx - S.mx) * tr; S.my += (S.tmy - S.my) * tr;
          S.dis += (S.disT - S.dis) * (U.reduced ? 1 : 1 - Math.pow(.11, dt));
          first = false;
          draw(y);
        }
        requestAnimationFrame(frame);
      };
      measure();
      U.onResize(measure);
      window.addEventListener('load', measure);
      requestAnimationFrame(frame);
    },
    trigger: function (el) { el._fxRelease(); }
  });
})(window.FX);
