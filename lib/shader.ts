/**
 * Moteur du visuel génératif (WebGL 1, sans dépendance).
 * Kaléidoscope de bruit fractal en « tunnel », palette encre / kraft / ivoire.
 * Partagé par le hero et le panneau Contact.
 */

export const vertexSource = `
attribute vec2 p;
void main() { gl_Position = vec4(p, 0.0, 1.0); }
`

export const fragmentSource = `
precision highp float;
uniform vec2 r;      // résolution
uniform float t;     // temps
uniform vec2 m;      // souris lissée, -1..1
uniform float s;     // progression du défilement, 0..1
uniform float k;     // ordre de symétrie
uniform float seed;  // variante du motif
uniform vec2 c;      // décalage du centre
uniform float zoom;
uniform float dark;  // assombrissement du centre (lisibilité du texte), 0..1
uniform float tone;  // éclaircit la palette, 0..1

float h(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h(i), h(i + vec2(1.0, 0.0)), f.x), mix(h(i + vec2(0.0, 1.0)), h(i + 1.0), f.x), f.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) { v += a * n(p); p = p * 2.03 + vec2(1.7, 9.2); a *= 0.5; }
  return v;
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * r) / r.y;
  // Parallaxe douce : le centre suit légèrement la souris (lissée côté JS).
  uv -= c + m * 0.04;
  uv /= zoom;
  float d = length(uv);
  float a = atan(uv.y, uv.x);

  float seg = 6.2831853 / k;
  a = mod(a, seg);
  a = abs(a - seg * 0.5);

  float z = log(d + 0.02) * 1.4 - t * 0.06 - s * 0.7;
  vec2 p = vec2(z, a * 2.2) + seed * vec2(3.1, 1.7);

  vec2 q = vec2(fbm(p * 1.6 + vec2(0.0, t * 0.02)), fbm(p * 1.6 + vec2(5.2, 1.3)));
  float f = fbm(p * 2.0 + 2.6 * q) + tone * 0.1;

  vec2 sc = vec2(z * 14.0, a * 34.0);
  vec2 cell = fract(sc) - 0.5;
  float scale = smoothstep(0.5, 0.12, length(cell * vec2(1.0, 1.25)) + 0.25 * n(floor(sc)));
  // Anti-scintillement : près du centre les points deviennent plus petits qu'un
  // pixel ; on les fond dans leur valeur moyenne avant qu'ils ne crépitent.
  float cellsPerPx = 34.0 / (max(d, 1e-4) * r.y * zoom);
  scale = mix(0.35, scale, 1.0 - smoothstep(0.18, 0.45, cellsPerPx));

  vec3 ink = vec3(0.075, 0.072, 0.068);
  vec3 umber = vec3(0.30, 0.20, 0.13);
  vec3 kraftDark = vec3(0.56, 0.37, 0.23);
  vec3 kraft = vec3(0.83, 0.635, 0.50);
  vec3 ivory = vec3(0.98, 0.965, 0.93);

  vec3 col = mix(ink, umber, smoothstep(0.25, 0.5, f));
  col = mix(col, kraftDark, smoothstep(0.45, 0.65, f));
  col = mix(col, kraft, smoothstep(0.6, 0.78, f + 0.12 * q.x));
  col = mix(col, ivory, smoothstep(0.78, 0.95, f + 0.1 * q.y) * 0.55);
  col *= 0.78 + 0.32 * scale;
  // Cœur du tunnel : le bruit y devient trop fin pour l'écran, on l'adoucit.
  col = mix(ink * 1.4, col, smoothstep(0.015, 0.16, d));

  col *= mix(mix(1.0, 0.32, dark), 1.0, smoothstep(0.08, 0.85, d));
  col *= 1.0 - 0.25 * smoothstep(0.9, 1.6, d);
  col *= 1.0 - 0.35 * s;

  gl_FragColor = vec4(col, 1.0);
}
`

export type ShaderParams = {
  k?: number
  seed?: number
  center?: [number, number]
  zoom?: number
  dark?: number
  tone?: number
}

export type ShaderProgram = {
  gl: WebGLRenderingContext
  /** true si le navigateur rend WebGL sur le CPU (pas de GPU). */
  software: boolean
  set: (params: ShaderParams) => void
  draw: (frame: { w: number; h: number; t: number; m?: [number, number]; s?: number }) => void
}

/** Compile le shader sur un canvas. null si WebGL est indisponible. */
export function createShaderProgram(
  canvas: HTMLCanvasElement,
  options: WebGLContextAttributes = {}
): ShaderProgram | null {
  const gl = canvas.getContext("webgl", { antialias: false, alpha: false, ...options })
  if (!gl) return null

  const compile = (type: number, src: string) => {
    const shader = gl.createShader(type)!
    gl.shaderSource(shader, src)
    gl.compileShader(shader)
    return shader
  }
  const prog = gl.createProgram()!
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, vertexSource))
  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, fragmentSource))
  gl.linkProgram(prog)
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null
  gl.useProgram(prog)

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  const loc = gl.getAttribLocation(prog, "p")
  gl.enableVertexAttribArray(loc)
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)

  const u = (name: string) => gl.getUniformLocation(prog, name)
  const uR = u("r")
  const uT = u("t")
  const uM = u("m")
  const uS = u("s")

  const dbg = gl.getExtension("WEBGL_debug_renderer_info")
  const renderer = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)) : ""

  const set = ({ k = 6, seed = 0, center = [0, 0], zoom = 1, dark = 1, tone = 0 }: ShaderParams) => {
    gl.uniform1f(u("k"), k)
    gl.uniform1f(u("seed"), seed)
    gl.uniform2f(u("c"), center[0], center[1])
    gl.uniform1f(u("zoom"), zoom)
    gl.uniform1f(u("dark"), dark)
    gl.uniform1f(u("tone"), tone)
  }
  set({})

  return {
    gl,
    software: /swiftshader|llvmpipe|software/i.test(renderer),
    set,
    draw: ({ w, h, t, m = [0, 0], s = 0 }) => {
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
      }
      gl.viewport(0, 0, w, h)
      gl.uniform2f(uR, w, h)
      gl.uniform1f(uT, t)
      gl.uniform2f(uM, m[0], m[1])
      gl.uniform1f(uS, s)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    },
  }
}
