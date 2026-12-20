type Three = Pick<typeof import('three'),
  'WebGLRenderer' | 'Scene' | 'PerspectiveCamera' | 'Group' | 'BufferGeometry'
  | 'BufferAttribute' | 'DynamicDrawUsage' | 'LineBasicMaterial' | 'LineSegments'>;

let uninstall: (() => void) | undefined;
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

function mount() {
  uninstall?.();
  uninstall = undefined;
  if (reducedMotion.matches) return;

  const layer = document.querySelector<HTMLElement>('[data-telar-three]');
  const existingCanvas = layer?.querySelector('canvas');
  if (!layer || !existingCanvas) return;
  // A context explicitly released on preference change cannot be reused.
  const canvas = existingCanvas.dataset.telarContext
    ? existingCanvas.cloneNode(false) as HTMLCanvasElement
    : existingCanvas;
  if (canvas !== existingCanvas) {
    delete canvas.dataset.telarContext;
    existingCanvas.replaceWith(canvas);
  }

  let visible = false;
  let disposed = false;
  let attempted = false;
  let context: WebGL2RenderingContext | null = null;
  let scene: ReturnType<typeof createScene> | undefined;
  let frame: number | undefined;
  let previous = 0;
  let elapsed = 0;
  let pointerX = 0;
  let pointerY = 0;
  let x = 0;
  let y = 0;

  const host = layer.parentElement ?? layer;
  const listeners = new AbortController();
  const { signal } = listeners;
  const canPlay = () => !disposed && visible && !document.hidden;

  function render(now: number) {
    frame = undefined;
    if (!canPlay() || !scene) return;
    const dt = previous ? Math.min((now - previous) / 1000, .05) : 0;
    previous = now;
    elapsed += dt;
    const ease = 1 - Math.exp(-dt * 5);
    x += (pointerX - x) * ease;
    y += (pointerY - y) * ease;
    scene.render(elapsed, x, y, window.scrollY);
    frame = requestAnimationFrame(render);
  }

  function pause() {
    if (frame !== undefined) cancelAnimationFrame(frame);
    frame = undefined;
    previous = 0;
  }

  function sync() {
    if (!canPlay()) return pause();
    if (scene) {
      if (frame === undefined) frame = requestAnimationFrame(render);
      return;
    }
    if (attempted) return;
    attempted = true;

    // Check GPU availability before downloading the renderer.
    const gl = canvas.getContext('webgl2', { alpha: true, antialias: false });
    if (!gl) return;
    context = gl;
    canvas.dataset.telarContext = 'active';

    void import('three').then(({
      WebGLRenderer, Scene, PerspectiveCamera, Group, BufferGeometry, BufferAttribute,
      DynamicDrawUsage, LineBasicMaterial, LineSegments,
    }) => {
      if (disposed) return;
      scene = createScene({
        WebGLRenderer, Scene, PerspectiveCamera, Group, BufferGeometry, BufferAttribute,
        DynamicDrawUsage, LineBasicMaterial, LineSegments,
      }, canvas, gl);
      resize.observe(layer!);
      scene.resize();
      sync();
    }).catch(() => { /* The static textile background remains visible. */ });
  }

  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  const resize = new ResizeObserver(() => scene?.resize());
  intersection.observe(layer);
  document.addEventListener('visibilitychange', sync, { signal });
  host.addEventListener('pointermove', event => {
    if (!canPlay()) return;
    const rect = host.getBoundingClientRect();
    pointerX = ((event.clientX - rect.left) / rect.width - .5) * 2;
    pointerY = ((event.clientY - rect.top) / rect.height - .5) * 2;
  }, { passive: true, signal });
  const resetPointer = () => { pointerX = 0; pointerY = 0; };
  host.addEventListener('pointerleave', resetPointer, { signal });
  host.addEventListener('pointercancel', resetPointer, { signal });
  host.addEventListener('pointerup', resetPointer, { signal });
  canvas.addEventListener('webglcontextlost', teardown, { signal });

  function teardown() {
    if (disposed) return;
    disposed = true;
    pause();
    listeners.abort();
    intersection.disconnect();
    resize.disconnect();
    if (scene) scene.dispose();
    else if (context && !context.isContextLost()) context.getExtension('WEBGL_lose_context')?.loseContext();
    scene = undefined;
  }
  uninstall = teardown;
}

function createScene(THREE: Three, canvas: HTMLCanvasElement, context: WebGL2RenderingContext) {
  const compact = window.innerWidth < 768;
  const renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true, antialias: false });
  renderer.setClearColor(0, 0);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(39, 1, .1, 50);
  const weave = new THREE.Group();
  weave.rotation.set(-.3, -.15, -.2);
  scene.add(weave);

  const layers = [
    threadLayer(compact ? 16 : 30, compact ? 28 : 52, false, 0xc2185b, .46),
    threadLayer(compact ? 10 : 22, compact ? 22 : 40, true, 0x3d1030, .37),
    threadLayer(compact ? 5 : 9, compact ? 24 : 42, false, 0xc9822b, .55),
  ];

  function threadLayer(threads: number, steps: number, crosswise: boolean, color: number, opacity: number) {
    const points = new Float32Array(threads * steps * 6);
    let index = 0;
    for (let thread = 0; thread < threads; thread++) {
      const across = thread / (threads - 1) - .5;
      for (let step = 0; step < steps; step++) {
        for (let end = 0; end < 2; end++) {
          const along = (step + end) / steps - .5;
          points[index++] = (crosswise ? across : along) * 15;
          points[index++] = (crosswise ? along : across) * 8;
          points[index++] = 0;
        }
      }
    }
    const geometry = new THREE.BufferGeometry();
    const positions = new THREE.BufferAttribute(points, 3).setUsage(THREE.DynamicDrawUsage);
    geometry.setAttribute('position', positions);
    const material = new THREE.LineBasicMaterial({ color, opacity, transparent: true, depthWrite: false });
    const lines = new THREE.LineSegments(geometry, material);
    lines.frustumCulled = false;
    weave.add(lines);
    return { points, positions, geometry, material, crosswise };
  }

  return {
    resize() {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (!width || !height) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      if (renderer.getPixelRatio() !== ratio) renderer.setPixelRatio(ratio);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.position.z = 12;
      camera.updateProjectionMatrix();
    },
    render(time: number, x: number, y: number, scroll: number) {
      const drift = Math.min(scroll, 500) * .0015;
      weave.rotation.y = -.15 + x * .1;
      weave.rotation.x = -.3 + y * .1;
      weave.position.y = drift * .28;
      for (const { points, positions, crosswise } of layers) {
        for (let i = 0; i < points.length; i += 3) {
          const u = points[i];
          const v = points[i + 1];
          points[i + 2] = Math.sin(u * .7 + v * .65 + time * 1.15 + drift) * .34
            + Math.cos(v * 1.25 - time * .85 + x) * .18
            + (crosswise ? -.05 : .05);
        }
        positions.needsUpdate = true;
      }
      renderer.render(scene, camera);
    },
    dispose() {
      for (const { geometry, material } of layers) {
        geometry.dispose();
        material.dispose();
      }
      scene.clear();
      renderer.dispose();
      if (!context.isContextLost()) renderer.forceContextLoss();
    },
  };
}

document.addEventListener('astro:page-load', mount);
document.addEventListener('astro:before-swap', () => { uninstall?.(); uninstall = undefined; });
reducedMotion.addEventListener('change', mount);
