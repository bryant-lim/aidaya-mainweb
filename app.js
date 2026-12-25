{
const $ = i => document.getElementById(i), calm = matchMedia('(prefers-reduced-motion:reduce)');
const all = [...PROJECTS].sort((a, b) => b.updated.localeCompare(a.updated)), latest = all.slice(0, 3);
const el = (t, p = {}, ...k) => { const e = Object.assign(document.createElement(t), p); e.append(...k); return e; };
const lines = p => p.lines.map(l => el('span', { textContent: l }));
const day = s => new Date(s).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

/* Hero */
// The title fills its column, so long names never run over the photo.
function fitName() {
  const h = $('name'), small = innerWidth <= 760, room = small ? h.clientWidth : $('hero').clientWidth * .42 - h.getBoundingClientRect().left;
  h.style.fontSize = '100px'; const w = Math.max(...[...h.children].map(x => x.offsetWidth));
  h.style.fontSize = Math.min(100 * room / w, small ? 92 : 132) + 'px';
}
let cur = -1, gl = null;
function pick(i) {
  if (i === cur) return;
  const p = latest[i], from = cur; cur = i;
  document.documentElement.style.setProperty('--field', p.field); document.documentElement.style.setProperty('--ink', p.ink);
  $('kind').textContent = `${i ? 'Recent' : 'Latest'}: ${p.kind.toLowerCase().replace('3d', '3D')}`;
  $('name').setAttribute('aria-label', p.title); $('name').replaceChildren(...lines(p)); $('text').textContent = p.text;
  $('open').textContent = `${p.action} ${p.title}`; $('open').href = p.url;
  $('note').textContent = p.private ? 'Private link: it opens only for the owner for now.' : p.show;
  $('still').src = p.photo; $('still').alt = p.alt; $('still').style.objectPosition = p.focus * 100 + '% 50%';
  [...$('tabs').children].forEach((b, n) => b.setAttribute('aria-pressed', n === i));
  fitName(); gl?.go(from, i);
}
latest.forEach((p, i) => { const b = el('button', { type: 'button', textContent: p.title, onclick: () => pick(i) }); b.style.cssText = `--c:${p.field};--i:${p.ink}`; $('tabs').append(b); });

/* Directory */
let tag = 'All';
const cards = all.map(p => {
  const h = el('h3', {}, ...lines(p)); h.setAttribute('aria-label', p.title);
  const a = el('a', { className: 'poster', href: p.url }, el('img', { src: p.poster, alt: p.alt, width: 900, height: 1350 }), h);
  a.style.cssText = `--p:${p.paper};--t:${p.title_ink}`;
  const c = el('article', {}, a, el('a', { className: 'url', href: p.url, textContent: p.show }), el('p', { textContent: p.text }),
    el('p', { className: 'meta', textContent: `${p.kind}, updated ${day(p.updated)}${p.private ? '. Private link for now.' : ''}` }));
  c.style.viewTransitionName = 'p-' + p.id; return c;
});
$('grid').append(...cards);
// Each poster line is set to the full width of the sheet, like wood type.
const fit = () => document.querySelectorAll('.poster h3').forEach(h => {
  const w = h.clientWidth; if (!w) return;
  const s = [...h.children]; s.forEach(x => x.style.fontSize = '100px');
  const f = s.map(x => 100 * w / x.offsetWidth), room = h.parentNode.clientHeight * all[cards.indexOf(h.closest('article'))].room, sum = f.reduce((a, b) => a + b) , k = Math.min(1, room / sum);
  s.forEach((x, i) => x.style.fontSize = f[i] * k + 'px');
});
const tags = ['All', ...new Set(all.flatMap(p => p.cat))];
function filter(t) {
  tag = t; let n = 0;
  all.forEach((p, i) => { const on = t === 'All' || p.cat.includes(t); cards[i].hidden = !on; cards[i].style.display = on ? '' : 'none'; n += on; });
  [...$('filter').children].forEach(b => b.setAttribute('aria-pressed', b.textContent === t));
  $('count').textContent = t === 'All' ? `${n} projects, newest first` : `${n} ${n === 1 ? 'project' : 'projects'} where you can ${t === 'Cable car' ? 'ride a cable car' : t.toLowerCase()}`;
  fit();
}
const refit = () => { fit(); fitName(); };
tags.forEach(t => $('filter').append(el('button', { type: 'button', textContent: t, onclick: () => document.startViewTransition && !calm.matches ? document.startViewTransition(() => filter(t)) : filter(t) })));
filter('All'); document.fonts?.ready.then(refit); const wide = new ResizeObserver(refit); wide.observe($('grid'));

/* The hero photo, printed through a halftone screen. The pointer shows the two-ink print underneath. */
function press() {
  const cv = $('cv'), g = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true }); if (!g) return null;
  const sh = (t, s) => { const o = g.createShader(t); g.shaderSource(o, s); g.compileShader(o); if (!g.getShaderParameter(o, g.COMPILE_STATUS)) throw Error(g.getShaderInfoLog(o)); g.attachShader(pr, o); }, pr = g.createProgram();
  sh(g.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}');
  sh(g.FRAGMENT_SHADER, `precision highp float;
uniform sampler2D A,B;uniform vec2 R,sA,sB,M;uniform float fA,fB,p,cell,lens,tall;uniform vec3 iA,iB,qA,qB;
vec2 uv(vec2 c,vec2 s,float f){float r=R.x/R.y,q=s.x/s.y;vec2 k=r>q?vec2(1.,q/r):vec2(r/q,1.);return vec2(c.x*k.x+(1.-k.x)*f,c.y*k.y+(1.-k.y)*.5);}
float dots(vec2 x){vec2 r=vec2(x.x+x.y,x.x-x.y)*.7071*6.28318/cell;return (cos(r.x)+cos(r.y))*.25+.5;}
void main(){
 vec2 x=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y),c=x/R;float s=dots(x),aa=1.6/cell;
 float edge=tall>.5?1.-smoothstep(.60,.97,c.y):smoothstep(.20,.62,c.x+(c.y-.5)*.10);
 float t=clamp(p*1.7-distance(c,vec2(1.,.5))*.7,0.,1.);bool b=t>.5;
 float k=edge*(b?t*2.-1.:1.-t*2.);
 vec3 col=b?texture2D(B,uv(c,sB,fB)).rgb:texture2D(A,uv(c,sA,fA)).rgb;
 float l=lens*(1.-smoothstep(.55,1.,distance(x,M)/(cell*17.)));
 float lum=dot(col,vec3(.3,.59,.11));vec3 two=mix(b?iB:iA,b?qB:qA,smoothstep(-aa,aa,lum*1.25-s*.9));
 col=mix(col,two,step(s*.98+.01,l));
 float m=smoothstep(-aa,aa,k*1.04-.02-s);if(k>.995)m=1.;if(k<.005)m=0.;
 gl_FragColor=vec4(col*m,m);}`);
  g.linkProgram(pr); if (!g.getProgramParameter(pr, g.LINK_STATUS)) throw Error('link'); g.useProgram(pr);
  g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.vertexAttribPointer(g.getAttribLocation(pr, 'a'), 2, g.FLOAT, false, 0, 0);
  const u = n => g.getUniformLocation(pr, n), hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255), tex = [];
  const load = i => tex[i] ||= (async () => {
    const r = await fetch(latest[i].photo); if (!r.ok) throw Error('photo'); const bm = await createImageBitmap(await r.blob()), t = g.createTexture();
    g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, t); g.texImage2D(g.TEXTURE_2D, 0, g.RGB, g.RGB, g.UNSIGNED_BYTE, bm);
    for (const [k, v] of [[g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE], [g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR]]) g.texParameteri(g.TEXTURE_2D, k, v);
    return { t, w: bm.width, h: bm.height, p: latest[i] };
  })();
  let a, b, p = 1, t0 = 0, raf = 0, run = 0, lens = 0, want = 0, mx = 0, my = 0, tx = 0, ty = 0;
  const size = () => { const d = Math.min(devicePixelRatio || 1, 2); cv.width = Math.max(1, cv.clientWidth * d); cv.height = Math.max(1, cv.clientHeight * d); g.viewport(0, 0, cv.width, cv.height); kick(); };
  const kick = () => { if (!raf) raf = requestAnimationFrame(draw); };
  function draw(now) {
    raf = 0; if (!b) return; const d = cv.width / cv.clientWidth;
    if (p < 1) p = calm.matches ? 1 : Math.min(1, (now - t0) / 950);
    lens += (want - lens) * .14; mx += (tx - mx) * .2; my += (ty - my) * .2;
    [a || b, b].forEach((o, i) => { const s = 'AB'[i]; g.activeTexture(g.TEXTURE0 + i); g.bindTexture(g.TEXTURE_2D, o.t); g.uniform1i(u(s), i); g.uniform2f(u('s' + s), o.w, o.h); g.uniform1f(u('f' + s), innerWidth > 760 ? o.p.wide ?? o.p.focus : o.p.focus); g.uniform3fv(u('i' + s), hex(o.p.dot)); g.uniform3fv(u('q' + s), hex(o.p.paper)); });
    g.uniform2f(u('R'), cv.width, cv.height); g.uniform2f(u('M'), mx * d, my * d); g.uniform1f(u('p'), p); g.uniform1f(u('cell'), 11 * d); g.uniform1f(u('lens'), lens); g.uniform1f(u('tall'), innerWidth <= 760 ? 1 : 0);
    g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT); g.drawArrays(g.TRIANGLES, 0, 3); document.body.classList.add('gl');
    if (p < 1 || Math.abs(want - lens) > .004 || Math.hypot(tx - mx, ty - my) > .4) kick();
  }
  $('hero').addEventListener('pointermove', e => { if (e.pointerType === 'touch') return; const r = cv.getBoundingClientRect(); tx = e.clientX - r.left; ty = e.clientY - r.top; if (!want && lens < .02) { mx = tx; my = ty; } want = e.target.closest('button,a') ? 0 : 1; kick(); });
  $('hero').addEventListener('pointerleave', () => { want = 0; kick(); });
  const box = new ResizeObserver(size); box.observe(cv);
  const lost = () => { document.body.classList.remove('gl'); gl = null; }; cv.addEventListener('webglcontextlost', lost);
  return { async go(from, to) { const n = ++run; try { const nb = await load(to), na = from < 0 ? null : await load(from); if (n !== run) return; a = na; b = nb; p = na ? 0 : 1; t0 = performance.now(); kick(); if (from < 0) latest.forEach((_, i) => load(i).catch(() => {})); } catch { lost(); cv.remove(); } } };
}
try { gl = press(); } catch (e) { console.warn(e); $('cv').remove(); }
pick(0);
}
