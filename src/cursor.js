import TubesCursor from 'threejs-components/build/cursors/tubes1.min.js';
let app;
const palette = ['#330072', '#440099', '#522398', '#9B26AF'];
async function init() {
  try {
    // The vendor renderer initializes asynchronously. Check GPU availability before
    // constructing it, and await initialization so failures reach this boundary.
    const adapter = navigator.gpu ? await navigator.gpu.requestAdapter().catch(() => null) : null;
    if (!adapter) {
      const probe = document.createElement('canvas');
      const context = probe.getContext('webgl2');
      if (!context) {
        document.documentElement.dataset.effect = 'unavailable';
        parent.postMessage({ type: 'cursor-fallback' }, location.origin);
        return;
      }
      context.getExtension('WEBGL_lose_context')?.loseContext();
    }
    app = TubesCursor(document.getElementById('tubes'), {
      bloom: { threshold: 0.1, strength: 0.8, radius: 0.4 },
      sleepRadiusX: 90,
      sleepRadiusY: 70,
      tubes: {
        count: 12,
        minRadius: 0.015,
        maxRadius: 0.05,
        material: { metalness: 0.8, roughness: 0.25 },
        colors: palette,
        lights: { intensity: 150, colors: ['#FFFFFF', '#C5A6FF', '#9B26AF', '#522398'] },
      },
    });
    await app.three.renderer.init();
    window.__tubes = app;
    document.documentElement.dataset.effect = 'ready';
  } catch {
    try {
      app?.dispose();
    } catch {
      /* A partially initialized renderer may not dispose. */
    }
    app = null;
    document.documentElement.dataset.effect = 'unavailable';
    parent.postMessage({ type: 'cursor-fallback' }, location.origin);
  }
}
function receive(e) {
  if (e.origin !== location.origin || e.source !== parent) return;
  if (e.data?.type === 'cursor-move')
    document.body.dispatchEvent(
      new PointerEvent('pointermove', { clientX: e.data.x, clientY: e.data.y, bubbles: true }),
    );
  if (e.data?.type === 'cursor-leave')
    document.body.dispatchEvent(new PointerEvent('pointerleave'));
}
window.addEventListener('message', receive);
window.addEventListener(
  'pagehide',
  () => {
    window.removeEventListener('message', receive);
    app?.dispose();
  },
  { once: true },
);
init();
