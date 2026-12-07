import { useEffect, useRef, useState } from 'react';
// A disposable browsing context contains vendor-owned WebGPU/WebGL resources and listeners.
export default function TubesCursorEffect({ targetRef }) {
  const frame = useRef(null);
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    const query = window.matchMedia(
      '(pointer: fine) and (min-width: 769px) and (prefers-reduced-motion: no-preference)',
    );
    const change = () => setEnabled(query.matches);
    change();
    query.addEventListener('change', change);
    return () => query.removeEventListener('change', change);
  }, []);
  useEffect(() => {
    if (!enabled) return;
    const target = targetRef.current;
    if (!target) return;
    let raf = 0;
    function move(e) {
      cancelAnimationFrame(raf);
      const rect = frame.current?.getBoundingClientRect() || target.getBoundingClientRect();
      raf = requestAnimationFrame(() =>
        frame.current?.contentWindow?.postMessage(
          { type: 'cursor-move', x: e.clientX - rect.left, y: e.clientY - rect.top },
          window.location.origin,
        ),
      );
    }
    function leave() {
      frame.current?.contentWindow?.postMessage({ type: 'cursor-leave' }, window.location.origin);
    }
    target.addEventListener('pointermove', move, { passive: true });
    target.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(raf);
      target.removeEventListener('pointermove', move);
      target.removeEventListener('pointerleave', leave);
    };
  }, [enabled, targetRef]);
  return enabled ? (
    <iframe
      className="tubes-cursor"
      ref={frame}
      src="/cursor.html"
      title="Decorative purple tubular cursor effect"
      aria-hidden="true"
      tabIndex={-1}
    />
  ) : null;
}
