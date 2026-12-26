// A floor of 3D blocks: columns rise under the pointer, clicks send a wave (WebGL2, no library).

const VERT = `#version 300 es
in vec3 p; in vec3 nrm; in vec3 cell;       // unit cube, face normal, grid x/z + random
uniform mat4 vp; uniform float t, pull; uniform vec2 m; uniform vec3 waves[6]; // x, z, age
out vec3 vn; out vec3 vp3; out vec2 vuv; out float vtop, vheat, vrnd, vdist;
void main(){
  vec2 c = cell.xy;
  float swell = sin(c.x*.30 + t*.45)*.5 + sin(c.y*.42 - t*.36 + c.x*.16)*.5;
  float d = distance(c, m);
  float heat = exp(-d*d/9.)*pull;
  float h = swell*.75 + cell.z*.55 + heat*2.7;
  for (int i = 0; i < 6; i++) {
    float age = waves[i].z; if (age < 0.) continue;
    float r = distance(c, waves[i].xy) - age*8.5;
    float k = exp(-r*r/2.2)*exp(-age*.75);
    h += k*1.9; heat += k*.9;
  }
  vec3 w = vec3(c.x + p.x*.45, mix(-7., h, p.y), c.y + p.z*.45);
  vn = nrm; vp3 = w; vuv = nrm.y > .5 ? p.xz : vec2(nrm.x != 0. ? p.z : p.x, 0.);
  vtop = h; vheat = clamp(heat, 0., 1.); vrnd = cell.z; vdist = -c.y;
  gl_Position = vp*vec4(w, 1.);
}`
const FRAG = `#version 300 es
precision highp float;
in vec3 vn; in vec3 vp3; in vec2 vuv; in float vtop, vheat, vrnd, vdist;
uniform vec2 px; uniform float top, fade;
out vec4 o;
void main(){
  vec3 deep = vec3(.027,.082,.102), petrol = vec3(.09,.23,.27), ice = vec3(.62,.86,.89), copper = vec3(1.,.66,.47);
  float lift = smoothstep(-.6, 1.5, vtop - vheat*2.);
  vec3 cool = mix(petrol, ice, lift*lift*.5 + vrnd*vrnd*.12);
  vec3 base = mix(cool, copper, smoothstep(.05, .75, vheat));
  float edge = smoothstep(.84, .97, max(abs(vuv.x), abs(vuv.y)));
  vec3 col;
  if (vn.y > .5) col = base*(.72 + .55*edge);
  else {
    float down = max(0., vtop - vp3.y);                                   // light spills over the rim, then dies
    col = mix(deep*.5, base*(vn.z > .5 ? .5 : .28), exp(-down*.85)) + base*.5*exp(-down*22.);
  }
  float y = 1. - gl_FragCoord.y/px.y;
  float fog = smoothstep(8., 30., vdist);                        // far rows sink into the page
  float quiet = smoothstep(fade, fade + .3, y);                  // and the area behind the text stays calm
  col = mix(col, deep, max(max(fog, quiet*.97), (1. - smoothstep(-.001, top, y))*.9));
  o = vec4(col, 1.);
}`
type Vec3 = [number, number, number]
type Vec2 = [number, number]

/** Starts the animation on a canvas and returns a function that stops it. */
export function startBlockField(cv: HTMLCanvasElement, top: number, fade: number): () => void {
  const context = cv.getContext('webgl2', { antialias: true })
  if (!context) return () => {} // the page works without it
  const gl: WebGL2RenderingContext = context
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
  const prog = gl.createProgram()!
  for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
    const sh = gl.createShader(type)!; gl.shaderSource(sh, src); gl.compileShader(sh); gl.attachShader(prog, sh); gl.deleteShader(sh)
  }
  gl.linkProgram(prog)
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    console.error(gl.getProgramInfoLog(prog))
    return () => {}
  }
  gl.useProgram(prog)
  const U = Object.fromEntries(['vp', 't', 'pull', 'm', 'waves', 'px', 'top', 'fade'].map(k => [k, gl.getUniformLocation(prog, k)]))
  gl.uniform1f(U.top, top); gl.uniform1f(U.fade, fade - (innerWidth < 700 ? .14 : 0))

  // top, front, left, right: the camera never sees the back or the bottom
  const quad = (n: Vec3, a: Vec3, b: Vec3, c: Vec3, d: Vec3) => [a, b, c, a, c, d].flatMap(v => [...v, ...n])
  const cube = new Float32Array([
    quad([0, 1, 0], [-1, 1, 1], [1, 1, 1], [1, 1, -1], [-1, 1, -1]),
    quad([0, 0, 1], [-1, 0, 1], [1, 0, 1], [1, 1, 1], [-1, 1, 1]),
    quad([-1, 0, 0], [-1, 0, -1], [-1, 0, 1], [-1, 1, 1], [-1, 1, -1]),
    quad([1, 0, 0], [1, 0, 1], [1, 0, -1], [1, 1, -1], [1, 1, 1]),
  ].flat())
  const cells: number[] = []
  for (let z = 9; z > -31; z--) for (let x = -34; x <= 34; x++) cells.push(x, z, Math.abs(Math.sin(x * 127.1 + z * 311.7) * 43758.5453) % 1)
  const attr = (k: string, n: number, stride: number, off: number, div: number) => { const l = gl.getAttribLocation(prog, k); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, n, gl.FLOAT, false, stride, off); gl.vertexAttribDivisor(l, div) }
  const buffers: (WebGLBuffer | null)[] = []
  const fill = (d: Float32Array) => { const buf = gl.createBuffer(); buffers.push(buf); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW) }
  fill(cube); attr('p', 3, 24, 0, 0); attr('nrm', 3, 24, 12, 0)
  fill(new Float32Array(cells)); attr('cell', 3, 12, 0, 1)
  gl.enable(gl.DEPTH_TEST); gl.clearColor(.027, .082, .102, 1)

  // camera
  const norm = (v: Vec3) => { const l = Math.hypot(...v); return v.map(x => x / l) as Vec3 }
  const dot = (a: Vec3, b: Vec3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
  const cross = (a: Vec3, b: Vec3): Vec3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
  let eye: Vec3 = [0, 0, 0], F: Vec3 = [0, 0, -1], R: Vec3 = [1, 0, 0], Up: Vec3 = [0, 1, 0], asp = 1, sway = 0
  const tan = Math.tan(.42)
  function camera() {
    eye = [6 + sway * 1.6, 10.5, 11] // off-axis, so no gap runs straight down the middle
    F = norm([-1 - sway * .5 - eye[0], -4.6 - eye[1], -4 - eye[2]]); R = norm(cross(F, [0, 1, 0])); Up = cross(R, F)
    const f = 1 / tan, n = .5, r = 90, A = (r + n) / (n - r), B = 2 * r * n / (n - r)
    const V = [R, Up, F.map(v => -v) as Vec3], T = V.map(v => -dot(v, eye)), M = new Float32Array(16)
    for (let c = 0; c < 4; c++) {
      const q = (i: number) => c < 3 ? V[i][c] : T[i]
      M[c * 4] = f / asp * q(0); M[c * 4 + 1] = f * q(1); M[c * 4 + 2] = A * q(2) + (c === 3 ? B : 0); M[c * 4 + 3] = -q(2)
    }
    gl.uniformMatrix4fv(U.vp, false, M)
  }
  // where a screen point meets the field
  function ground(e: PointerEvent): Vec2 | null {
    const b = cv.getBoundingClientRect(), x = ((e.clientX - b.left) / b.width * 2 - 1) * tan * asp, y = (1 - (e.clientY - b.top) / b.height * 2) * tan
    const d = F.map((v, i) => v + R[i] * x + Up[i] * y)
    if (d[1] > -.02) return null
    const k = (.6 - eye[1]) / d[1]
    return [eye[0] + d[0] * k, Math.max(-30, eye[2] + d[2] * k)]
  }
  const waves: Vec3[] = Array.from({ length: 6 }, () => [0, 0, -1e9]), flat = new Float32Array(18)
  let next = 0, now = 0, idle = 0, m: Vec2 = [0, -6], to = m, pull = 0, over = false, want = 0, run = false, raf = 0
  const wave = (q: Vec2) => { waves[next++ % 6] = [...q, now] }
  function size() {
    const d = Math.min(devicePixelRatio, 1.75)
    cv.width = cv.clientWidth * d; cv.height = cv.clientHeight * d; asp = cv.width / cv.height
    gl.viewport(0, 0, cv.width, cv.height); gl.uniform2f(U.px, cv.width, cv.height)
  }
  function draw(ms: number) {
    now = ms / 1000
    m = m.map((v, i) => v + (to[i] - v) * .1) as Vec2; pull += ((over ? 1 : 0) - pull) * .06; sway += (want - sway) * .04
    if (now > idle) { if (idle) wave([(Math.random() - .5) * 18, -4 - Math.random() * 10]); idle = now + 4.5 } // keeps it alive on touch screens
    camera()
    waves.forEach((w, i) => { const age = now - w[2]; flat.set([w[0], w[1], age > 7 ? -1 : age], i * 3) })
    gl.uniform3fv(U.waves, flat); gl.uniform1f(U.t, now); gl.uniform1f(U.pull, pull); gl.uniform2f(U.m, ...m)
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.drawArraysInstanced(gl.TRIANGLES, 0, 24, cells.length / 3)
    if (run) raf = requestAnimationFrame(draw)
  }
  const off = new AbortController(), on = { signal: off.signal }
  const stop = () => {
    run = false; cancelAnimationFrame(raf); off.abort(); seen?.disconnect()
    buffers.forEach(b => gl.deleteBuffer(b)); gl.deleteProgram(prog)
  }
  let seen: IntersectionObserver | undefined
  size()
  if (calm) {
    idle = Infinity; draw(9000)
    addEventListener('resize', () => { size(); draw(9000) }, on)
    return stop
  }
  addEventListener('resize', size, on)
  const box = cv.parentElement!
  box.addEventListener('pointermove', e => {
    want = e.clientX / innerWidth * 2 - 1
    const q = ground(e)
    if (q) { if (pull < .02) m = q; to = q; over = true }
  }, on)
  box.addEventListener('pointerleave', () => { over = false; want = 0 }, on)
  box.addEventListener('pointerdown', e => { const q = ground(e); if (q) { wave(q); idle = now + 6 } }, on)
  seen = new IntersectionObserver(([e]) => { cancelAnimationFrame(raf); run = e.isIntersecting; if (run) raf = requestAnimationFrame(draw) })
  seen.observe(cv)
  return stop
}
