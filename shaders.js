/* ==========================================================================
   WebGL Shader Backgrounds & Interactive Frontend Lab
   Inspired by real-time shader pipelines with lazy IntersectionObserver loops
   ========================================================================== */

(function (global) {
  'use strict';

  const VERT_SRC = `
  attribute vec2 a_pos;
  void main() {
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }
`;

function createProgram(gl, fragSrc) {
  function compile(type, src) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, src);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      console.warn('WebGL shader compile warning:', gl.getShaderInfoLog(shader));
      return null;
    }
    return shader;
  }

  const vs = compile(gl.VERTEX_SHADER, VERT_SRC);
  const fs = compile(gl.FRAGMENT_SHADER, fragSrc);
  if (!vs || !fs) return null;

  const prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    console.warn('WebGL program link warning:', gl.getProgramInfoLog(prog));
    return null;
  }
  return prog;
}

function attachFullscreenQuad(gl, prog) {
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
    gl.STATIC_DRAW
  );
  const pos = gl.getAttribLocation(prog, 'a_pos');
  gl.enableVertexAttribArray(pos);
  gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);
}

/* --------------------------------------------------------------------------
   1. Hero Ambient WebGL Shader (#shader-bg)
   -------------------------------------------------------------------------- */
function initHeroShader() {
  const canvas = document.getElementById('shader-bg');
  if (!canvas) return;
  const gl = canvas.getContext('webgl');
  if (!gl) return;

  const fragSrc = `
    precision mediump float;
    uniform vec2 u_resolution;
    uniform float u_time;
    uniform vec2 u_mouse;

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
    }

    float noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      return mix(
        mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
        mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
        f.y
      );
    }

    float fbm(vec2 p) {
      float v = 0.0;
      float a = 0.5;
      mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
      for (int i = 0; i < 4; i++) {
        v += a * noise(p);
        p = rot * p * 2.02;
        a *= 0.5;
      }
      return v;
    }

    void main() {
      vec2 uv = gl_FragCoord.xy / u_resolution.xy;
      vec2 p = (2.0 * gl_FragCoord.xy - u_resolution.xy) / min(u_resolution.x, u_resolution.y);
      vec2 m = (u_mouse / max(u_resolution, vec2(1.0))) * 2.0 - 1.0;

      float t = u_time * 0.16;
      vec2 q = vec2(fbm(p * 1.15 + vec2(t, -t * 0.6)), fbm(p * 1.15 + vec2(3.2 - t * 0.4, 1.7)));
      vec2 r = vec2(
        fbm(p * 1.3 + 2.2 * q + m * 0.45 + vec2(1.7, 9.2) + t * 0.35),
        fbm(p * 1.3 + 2.2 * q - m * 0.35 + vec2(8.3, 2.8) - t * 0.25)
      );

      float f = fbm(p + 1.8 * r);
      float ribbon = smoothstep(0.25, 0.88, f);

      vec3 colDark   = vec3(0.03, 0.03, 0.05);
      vec3 colViolet = vec3(0.46, 0.18, 0.78);
      vec3 colPink   = vec3(0.75, 0.22, 0.55);
      vec3 colBlue   = vec3(0.16, 0.38, 0.85);

      vec3 col = mix(colDark, colViolet, ribbon);
      col = mix(col, colPink, smoothstep(0.45, 0.95, length(q)));
      col = mix(col, colBlue, smoothstep(0.35, 0.85, r.x) * 0.55);

      float vignette = 1.0 - smoothstep(0.35, 1.45, length(p * vec2(0.75, 0.95)));
      gl_FragColor = vec4(col * (0.45 + 0.65 * vignette), 1.0);
    }
  `;

  const prog = createProgram(gl, fragSrc);
  if (!prog) return;
  gl.useProgram(prog);
  attachFullscreenQuad(gl, prog);

  const uRes = gl.getUniformLocation(prog, 'u_resolution');
  const uTime = gl.getUniformLocation(prog, 'u_time');
  const uMouse = gl.getUniformLocation(prog, 'u_mouse');

  let cur = { x: 0, y: 0 };
  let target = { x: 0, y: 0 };
  let frozen = { x: 0, y: 0 };
  let heroVisible = true;
  let opacity = 0;

  const MAX_OPACITY = 0.38;
  const MIN_OPACITY = 0.015;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
    if (target.x === 0 && target.y === 0) {
      target.x = canvas.width * 0.5;
      target.y = canvas.height * 0.5;
      cur.x = target.x;
      cur.y = target.y;
    }
  }

  const aboutEl = document.getElementById('about');
  if (aboutEl) {
    new IntersectionObserver(
      ([entry]) => {
        heroVisible = entry.isIntersecting;
        if (!heroVisible) {
          frozen.x = cur.x;
          frozen.y = cur.y;
        }
      },
      { threshold: 0.15 }
    ).observe(aboutEl);
  }

  window.addEventListener('mousemove', (e) => {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    target.x = e.clientX * dpr;
    target.y = (window.innerHeight - e.clientY) * dpr;
  });

  window.addEventListener('resize', resize);
  resize();

  const start = performance.now();
  let rafId = 0;

  function frame() {
    opacity += ((heroVisible ? MAX_OPACITY : MIN_OPACITY) - opacity) * 0.045;
    canvas.style.opacity = String(opacity);

    const ease = heroVisible ? 0.05 : 0.012;
    const tx = heroVisible ? target.x : frozen.x;
    const ty = heroVisible ? target.y : frozen.y;
    cur.x += (tx - cur.x) * ease;
    cur.y += (ty - cur.y) * ease;

    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform1f(uTime, (performance.now() - start) / 1000);
    gl.uniform2f(uMouse, cur.x, cur.y);
    gl.drawArrays(gl.TRIANGLES, 0, 6);

    rafId = requestAnimationFrame(frame);
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      cancelAnimationFrame(rafId);
    } else {
      frame();
    }
  });

  frame();
}

/* --------------------------------------------------------------------------
   2. Section Ambient Emerald fBm Shader (#sc-ui)
   -------------------------------------------------------------------------- */
function initSectionShader(canvasId, colorRGB = [0.04, 0.52, 0.24], maxOpacity = 0.26) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const gl = canvas.getContext('webgl');
  if (!gl) return;

  const fragSrc = `
    precision mediump float;
    uniform vec2 u_resolution;
    uniform float u_time;

    float rand(vec2 p) {
      return fract(sin(dot(p, vec2(200.99, 78.233))) * 56758.5453);
    }

    float noise(vec2 p) {
      vec2 f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      vec2 i = floor(p);
      return mix(
        mix(rand(i), rand(i + vec2(1.0, 0.0)), f.x),
        mix(rand(i + vec2(0.0, 1.0)), rand(i + vec2(1.0, 1.0)), f.x),
        f.y
      );
    }

    float fbm(vec2 p) {
      float v = 0.0;
      float a = 1.0;
      for (int i = 0; i < 4; i++) {
        p = 1.8 * p + 15.0;
        a *= 0.5;
        v += a * noise(p);
      }
      return v;
    }

    void main() {
      vec2 uv = gl_FragCoord.xy / max(u_resolution, vec2(1.0));
      vec2 p = 2.0 * uv;
      vec2 r1 = vec2(fbm(p + 0.012 * u_time), fbm(p + 0.006 * u_time));
      vec2 r2 = vec2(fbm(p + 0.045 * u_time + 9.0 * r1), fbm(p + 0.1 * u_time + 11.0 * r1));
      float n = 1.75 * pow(fbm(p + r2), 2.0) + 0.02;
      gl_FragColor = vec4(n * vec3(${colorRGB[0]}, ${colorRGB[1]}, ${colorRGB[2]}), 1.0);
    }
  `;

  const prog = createProgram(gl, fragSrc);
  if (!prog) return;
  gl.useProgram(prog);
  attachFullscreenQuad(gl, prog);

  const uRes = gl.getUniformLocation(prog, 'u_resolution');
  const uTime = gl.getUniformLocation(prog, 'u_time');

  function resize() {
    canvas.width = Math.max(1, Math.floor(canvas.offsetWidth * 0.75));
    canvas.height = Math.max(1, Math.floor(canvas.offsetHeight * 0.75));
    gl.viewport(0, 0, canvas.width, canvas.height);
  }

  new ResizeObserver(resize).observe(canvas);
  resize();

  let visible = false;
  let opacity = 0;
  let raf = 0;
  const section = canvas.parentElement;

  new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !raf) frame();
    },
    { threshold: 0.05 }
  ).observe(section);

  const start = performance.now();

  function frame() {
    raf = 0;
    opacity += ((visible ? maxOpacity : 0) - opacity) * 0.06;
    canvas.style.opacity = String(opacity);

    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform1f(uTime, (performance.now() - start) / 1000);
    gl.drawArrays(gl.TRIANGLES, 0, 6);

    if (visible || opacity > 0.002) {
      raf = requestAnimationFrame(frame);
    }
  }

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && visible && !raf) frame();
  });
}

/* --------------------------------------------------------------------------
   3. Interactive Frontend Lab Canvas (#ic-demo)
   -------------------------------------------------------------------------- */
function initInteractiveDemo() {
  const canvas = document.getElementById('ic-demo');
  if (!canvas) return;
  const gl = canvas.getContext('webgl');
  if (!gl) return;

  const fragSrc = `
    precision highp float;
    uniform vec2 u_resolution;
    uniform float u_time;
    uniform vec2 u_mouse;
    uniform float u_mode;

    vec3 palette(float t, vec3 a, vec3 b, vec3 c, vec3 d) {
      return a + b * cos(6.28318 * (c * t + d));
    }

    float hSum(float a, float b) {
      float t = 2.8;
      return (a + b) / (1.0 + (a * b) / (t * t));
    }

    vec2 hSum2(vec2 a, vec2 b) {
      return vec2(hSum(a.x, b.x), hSum(a.y, b.y));
    }

    void main() {
      vec2 uv = (2.0 * gl_FragCoord.xy - u_resolution.xy) / min(u_resolution.x, u_resolution.y);
      vec2 m = (2.0 * u_mouse - u_resolution.xy) / min(u_resolution.x, u_resolution.y);

      vec3 col = vec3(0.0);

      if (u_mode < 0.5) {
        // Mode 0: Aurora Fluid Mesh
        vec2 p = uv;
        float distM = length(p - m);
        p += (p - m) * 0.25 * exp(-distM * 2.2);

        for (float i = 1.0; i < 5.0; i++) {
          p.x += 0.35 / i * sin(i * 2.5 * p.y + u_time * 0.65 + m.x * 1.5);
          p.y += 0.35 / i * cos(i * 2.5 * p.x + u_time * 0.55 + m.y * 1.5);
        }

        float wave = 0.5 + 0.5 * sin(p.x * 2.4 + p.y * 2.1);
        col = palette(
          wave + u_time * 0.05,
          vec3(0.16, 0.08, 0.22),
          vec3(0.45, 0.22, 0.45),
          vec3(1.0, 0.9, 1.0),
          vec3(0.85, 0.2, 0.55)
        );
        float glow = exp(-distM * 2.6) * 0.48;
        col += vec3(0.95, 0.3, 0.62) * glow;
      } else if (u_mode < 1.5) {
        // Mode 1: Hyperbolic Complex Basin
        vec2 z = uv * 0.68;
        vec2 c = m * 0.55;
        float iter = 0.0;
        for (int i = 0; i < 14; i++) {
          vec2 z1 = hSum2(z, c);
          vec2 zSq = vec2(z1.x * z1.x - z1.y * z1.y, 2.0 * z1.x * z1.y);
          z = hSum2(zSq, vec2(sin(u_time * 0.35) * 0.22, cos(u_time * 0.28) * 0.22) + c * 0.5);
          iter = float(i);
          if (dot(z, z) > 18.0) break;
        }
        float f = iter / 14.0;
        col = palette(
          f * 1.2 + length(z) * 0.08,
          vec3(0.08, 0.04, 0.14),
          vec3(0.55, 0.24, 0.48),
          vec3(1.0, 0.8, 0.9),
          vec3(0.05, 0.35, 0.72)
        ) * (0.28 + 0.95 * f);
      } else {
        // Mode 2: Neon Interference Grid
        vec2 p = uv;
        float d1 = length(p - m);
        float d2 = length(p + m * 0.45);
        float r1 = sin(d1 * 18.0 - u_time * 3.0);
        float r2 = sin(d2 * 14.0 - u_time * 2.2);
        float field = 0.5 + 0.5 * sin((r1 + r2) * 2.2);

        vec2 grid = abs(fract(p * 6.0 - 0.5) - 0.5) / 0.045;
        float line = 1.0 - min(min(grid.x, grid.y), 1.0);

        vec3 base = mix(vec3(0.07, 0.05, 0.12), vec3(0.92, 0.28, 0.6), field * 0.72);
        col = base + vec3(0.42, 0.72, 1.0) * line * 0.28;
        col += vec3(0.96, 0.4, 0.68) * exp(-d1 * 3.2) * 0.42;
      }

      gl_FragColor = vec4(col, 1.0);
    }
  `;

  const prog = createProgram(gl, fragSrc);
  if (!prog) return;
  gl.useProgram(prog);
  attachFullscreenQuad(gl, prog);

  const uRes = gl.getUniformLocation(prog, 'u_resolution');
  const uTime = gl.getUniformLocation(prog, 'u_time');
  const uMouse = gl.getUniformLocation(prog, 'u_mouse');
  const uMode = gl.getUniformLocation(prog, 'u_mode');

  let mode = 0;
  let mx = 0;
  let my = 0;
  let tmx = 0;
  let tmy = 0;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.max(1, Math.floor(canvas.offsetWidth * dpr));
    canvas.height = Math.max(1, Math.floor(canvas.offsetHeight * dpr));
    gl.viewport(0, 0, canvas.width, canvas.height);
    if (tmx === 0 && tmy === 0) {
      tmx = canvas.width * 0.55;
      tmy = canvas.height * 0.5;
      mx = tmx;
      my = tmy;
    }
  }

  new ResizeObserver(resize).observe(canvas);
  resize();

  const coordsHud = document.getElementById('demo-coords');

  function updatePointer(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const localX = clientX - rect.left;
    const localY = clientY - rect.top;
    tmx = localX * dpr;
    tmy = (rect.height - localY) * dpr;
    if (coordsHud && rect.width > 0 && rect.height > 0) {
      const nx = Math.max(0, Math.min(1, localX / rect.width)).toFixed(2);
      const ny = Math.max(0, Math.min(1, localY / rect.height)).toFixed(2);
      coordsHud.textContent = `CURSOR ${nx}, ${ny}`;
    }
  }

  canvas.addEventListener('mousemove', (e) => updatePointer(e.clientX, e.clientY));
  canvas.addEventListener(
    'touchmove',
    (e) => {
      if (e.touches[0]) updatePointer(e.touches[0].clientX, e.touches[0].clientY);
    },
    { passive: true }
  );

  // Mode buttons
  document.querySelectorAll('.demo-mode-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      mode = Number(btn.dataset.mode || 0);
      document.querySelectorAll('.demo-mode-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  const start = performance.now();
  let raf = 0;
  let visible = false;

  new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !raf) frame();
    },
    { threshold: 0.05 }
  ).observe(canvas.parentElement);

  function frame() {
    raf = 0;
    mx += (tmx - mx) * 0.07;
    my += (tmy - my) * 0.07;

    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform1f(uTime, (performance.now() - start) / 1000);
    gl.uniform2f(uMouse, mx, my);
    gl.uniform1f(uMode, mode);
    gl.drawArrays(gl.TRIANGLES, 0, 6);

    if (visible) raf = requestAnimationFrame(frame);
  }

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && visible && !raf) frame();
  });
}

  global.PortfolioShaders = {
    initHeroShader,
    initSectionShader,
    initInteractiveDemo
  };
})(window);
