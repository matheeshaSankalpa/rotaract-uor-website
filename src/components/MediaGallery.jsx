import { useRef, useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, X, Expand } from 'lucide-react';
import { Image } from './ui';
function Lightbox({ items, initial, onClose }) {
  const dialog = useRef(null);
  const [index, setIndex] = useState(initial);
  const close = useRef(onClose);
  close.current = onClose;
  useEffect(() => {
    const el = dialog.current;
    const previous = document.activeElement;
    el.showModal();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      el.close();
      document.body.style.overflow = overflow;
      previous?.focus();
    };
  }, []);
  const next = (delta) => setIndex((i) => (i + delta + items.length) % items.length);
  const item = items[index];
  return (
    <dialog
      ref={dialog}
      className="lightbox"
      aria-label="Project image viewer"
      onCancel={(e) => {
        e.preventDefault();
        close.current();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close.current();
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          next(1);
        }
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          next(-1);
        }
      }}
    >
      <button
        className="lightbox-close"
        aria-label="Close image viewer"
        onClick={() => close.current()}
      >
        <X />
      </button>
      <div className="lightbox-content">
        <Image eager src={item.src} alt={item.alt} />
        <div className="lightbox-caption" aria-live="polite">
          <p>{item.alt}</p>
          <span>
            {index + 1} / {items.length}
          </span>
        </div>
      </div>
      {items.length > 1 && (
        <>
          <button className="lightbox-prev" onClick={() => next(-1)} aria-label="Previous image">
            <ChevronLeft />
          </button>
          <button className="lightbox-next" onClick={() => next(1)} aria-label="Next image">
            <ChevronRight />
          </button>
        </>
      )}
    </dialog>
  );
}
export default function MediaGallery({ items }) {
  const [selected, setSelected] = useState(null);
  return (
    <>
      <div className="media-gallery">
        {items.map((item, i) => (
          <button
            className="gallery-image"
            key={item.id || item.src}
            onClick={() => setSelected(i)}
            aria-label={`Open image: ${item.alt}`}
          >
            <Image src={item.thumbnail || item.src} alt={item.alt} />
            <span>
              <Expand size={20} />
            </span>
          </button>
        ))}
      </div>
      {selected !== null && (
        <Lightbox items={items} initial={selected} onClose={() => setSelected(null)} />
      )}
    </>
  );
}
