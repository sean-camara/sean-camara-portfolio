// Blender export layout: uint32 vertex count, 10-byte vertex records, uint16 triangles.
// Each record has normalized XYZ (shorts), a smooth normal (bytes), and a band ID.
const vertex = `#version 300 es
precision highp float;
layout(location=0) in vec3 point;
layout(location=1) in vec3 direction;
layout(location=2) in float band;
uniform vec4 motion; // pointer x, pointer y, scroll, entrance
out vec3 normal;
out vec3 position;
out float finish;

mat2 turn(float a) {
  float s = sin(a), c = cos(a);
  return mat2(c, s, -s, c);
}

void main() {
  vec3 p = point;
  vec3 N = direction;
  float weight = band == 0. ? .12 : .8 + .16 * band;
  mat2 pitch = turn((motion.y * .25 + motion.w * .33) * weight);
  mat2 yaw = turn((motion.x * .32 + motion.z * .32 - motion.w * .45) * weight);
  mat2 spin = turn((motion.w * 1.65 + motion.z * .88 + motion.x * .12) * weight);
  p.yz = pitch * p.yz;
  N.yz = pitch * N.yz;
  p.xz = yaw * p.xz;
  N.xz = yaw * N.xz;
  p.xy = spin * p.xy;
  N.xy = spin * N.xy;
  position = p;
  normal = N;
  finish = band == 2. ? .48 : .96;
  gl_Position = vec4(p.xy, -p.z, 1. - p.z / 6.6);
}`;

const fragment = `#version 300 es
precision highp float;
in vec3 normal;
in vec3 position;
in float finish;
out vec4 color;

void main() {
  vec3 N = normalize(normal);
  vec3 V = normalize(vec3(0.,0.,6.6) - position);
  vec3 R = reflect(-V, N);
  // Gold's linear reflectance, under a warm strip, overhead key and narrow rim.
  float rough = .22 - .1 * finish;
  float key = dot(R, normalize(vec3(-.65, .75, .57)));
  float rim = dot(R, normalize(vec3(.92, -.28, -.15)));
  float cards = 2.3 * smoothstep(1. - rough, 1., key)
              + 1.6 * smoothstep(.9, 1., rim)
              + .75 * smoothstep(.71, .83, R.y)
              + .36 * smoothstep(.77, .91, -R.x)
              + .65 * smoothstep(.96, 1., -R.y);
  float bounce = .5 + .5 * sin(4. * atan(position.y, position.x) + position.z * 6.);
  vec3 gold = vec3(1., .67, .26);
  vec3 fresnel = mix(gold, vec3(1.), pow(1. - abs(dot(N, V)), 5.));
  vec3 light = fresnel * (.017 + .21 * bounce * bounce + cards) * finish;
  color = vec4(pow(light / (light + .62), vec3(.455)), 1.);
}`;

// Only a single indexed draw is needed, including both ribbon pairs and the bezel.
function createRenderer(gl: WebGL2RenderingContext, data: ArrayBuffer) {
  const program = gl.createProgram();
  if (!program) return;
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) {
      gl.deleteProgram(program);
      return;
    }
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return;
  }
  const vertexBytes = new DataView(data).getUint32(0, true) * 10;
  const indices = new Uint16Array(data, 4 + vertexBytes);
  const positions = gl.createBuffer();
  const triangles = gl.createBuffer();
  if (!positions || !triangles) {
    gl.deleteBuffer(positions);
    gl.deleteBuffer(triangles);
    gl.deleteProgram(program);
    return;
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, positions);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Uint8Array(data, 4, vertexBytes),
    gl.STATIC_DRAW,
  );
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 3, gl.SHORT, true, 10, 0);
  gl.enableVertexAttribArray(1);
  gl.vertexAttribPointer(1, 3, gl.BYTE, true, 10, 6);
  gl.enableVertexAttribArray(2);
  gl.vertexAttribPointer(2, 1, gl.UNSIGNED_BYTE, false, 10, 9);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, triangles);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);
  // biome-ignore lint/correctness/useHookAtTopLevel: WebGL binds the compiled shader program here.
  gl.useProgram(program);
  gl.enable(gl.DEPTH_TEST);
  const motion = gl.getUniformLocation(program, "motion");
  return {
    draw(x: number, y: number, scroll: number, entrance: number) {
      gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform4f(motion, x, y, scroll, entrance);
      gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0);
    },
    dispose() {
      gl.deleteBuffer(positions);
      gl.deleteBuffer(triangles);
      // biome-ignore lint/correctness/useHookAtTopLevel: WebGL unbinds the program before deletion.
      gl.useProgram(null);
      gl.deleteProgram(program);
    },
  };
}

export function mountFrame(canvas: HTMLCanvasElement, data: ArrayBuffer) {
  const gl = canvas.getContext("webgl2", {
    alpha: true,
    antialias: true,
    powerPreference: "low-power",
  });
  const hero = canvas.closest("section");
  if (
    !gl ||
    !hero ||
    !("ResizeObserver" in window) ||
    !("IntersectionObserver" in window)
  )
    return;
  let renderer = createRenderer(gl, data);
  if (!renderer) return;

  // Request frames only for the opening, interaction and settling.
  let visible = false;
  let raf = 0;
  let start = 0;
  let last = 0;
  let x = 0,
    y = 0,
    scroll = 0;
  let targetX = 0,
    targetY = 0;
  let extent = 1;
  function schedule() {
    if (!raf && visible && !document.hidden && renderer)
      raf = requestAnimationFrame(render);
  }
  function render(now: number) {
    raf = 0;
    if (!visible || document.hidden || !renderer) return;
    if (!start) start = now;
    const delta = Math.min(64, now - last);
    last = now;
    const damping = 1 - Math.exp(-delta / 145);
    const progress = Math.min(1, Math.max(0, window.scrollY / extent));
    x += (targetX - x) * damping;
    y += (targetY - y) * damping;
    scroll += (progress - scroll) * damping;
    const entrance = (1 - Math.min(1, (now - start) / 2850)) ** 3;
    renderer.draw(x, y, scroll, entrance);
    if (!canvas.dataset.rendered) canvas.dataset.rendered = "true";
    if (
      entrance ||
      Math.abs(targetX - x) +
        Math.abs(targetY - y) +
        Math.abs(progress - scroll) >
        0.001
    )
      schedule();
  }
  const resize = () => {
    const size = Math.round(
      Math.min(
        1440,
        canvas.clientWidth *
          Math.min(2, Math.max(1.5, window.devicePixelRatio)),
      ),
    );
    if (canvas.width !== size || canvas.height !== size) {
      canvas.width = size;
      canvas.height = size;
    }
    extent = hero.offsetHeight;
    schedule();
  };
  const move = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    targetX = (event.clientX / window.innerWidth) * 2 - 1;
    targetY = (event.clientY / window.innerHeight) * 2 - 1;
    schedule();
  };
  const rest = () => {
    targetX = targetY = 0;
    schedule();
  };
  const lost = (event: Event) => {
    event.preventDefault();
    delete canvas.dataset.rendered;
    renderer = undefined;
  };
  const restore = () => {
    renderer = createRenderer(gl, data);
    schedule();
  };
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) schedule();
  });
  const sizes = new ResizeObserver(resize);
  resize();
  sizes.observe(canvas);
  observer.observe(canvas);
  hero.addEventListener("pointermove", move);
  hero.addEventListener("pointerleave", rest);
  window.addEventListener("blur", rest);
  window.addEventListener("scroll", schedule, { passive: true });
  document.addEventListener("visibilitychange", rest);
  canvas.addEventListener("webglcontextlost", lost);
  canvas.addEventListener("webglcontextrestored", restore);
  return () => {
    cancelAnimationFrame(raf);
    sizes.disconnect();
    observer.disconnect();
    hero.removeEventListener("pointermove", move);
    hero.removeEventListener("pointerleave", rest);
    window.removeEventListener("blur", rest);
    window.removeEventListener("scroll", schedule);
    document.removeEventListener("visibilitychange", rest);
    canvas.removeEventListener("webglcontextlost", lost);
    canvas.removeEventListener("webglcontextrestored", restore);
    renderer?.dispose();
    delete canvas.dataset.rendered;
  };
}
