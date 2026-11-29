import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Icon from './Icon';
import '../../styles/lightbox.css';

const SWIPE_THRESHOLD = 60;
const TAP_SLOP = 6;
const ZOOM = 2.4;
const CLOSE_MS = 180;
const FOCUSABLE = 'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])';

/**
 * Fullscreen image viewer: keyboard (←/→/Esc), swipe, tap/double-tap zoom with pan,
 * thumbnail rail, focus trap, scroll lock and focus restoration. No external dependency.
 */
export default function Lightbox({ images, index, onIndexChange, onClose }) {
  const [closing, setClosing] = useState(false);
  const [direction, setDirection] = useState(0);
  const [zoom, setZoom] = useState({ on: false, x: 0, y: 0 });
  const [dragX, setDragX] = useState(0);

  const rootRef = useRef(null);
  const imgRef = useRef(null);
  const railRef = useRef(null);
  const pointer = useRef(null);
  const count = images.length;
  const current = images[index];

  const close = useCallback(() => {
    setClosing(true);
    window.setTimeout(onClose, CLOSE_MS);
  }, [onClose]);

  const go = useCallback(
    (step) => {
      if (count < 2) return;
      setDirection(step);
      setZoom({ on: false, x: 0, y: 0 });
      onIndexChange((index + step + count) % count);
    },
    [count, index, onIndexChange]
  );

  // Scroll lock without layout jump, and focus restoration on close.
  useLayoutEffect(() => {
    const previouslyFocused = document.activeElement;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    const { overflow, paddingRight } = document.body.style;
    document.body.style.overflow = 'hidden';
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;
    rootRef.current?.querySelector('[data-autofocus]')?.focus();
    return () => {
      document.body.style.overflow = overflow;
      document.body.style.paddingRight = paddingRight;
      previouslyFocused?.focus?.();
    };
  }, []);

  // Keyboard: arrows, escape, and a Tab focus trap.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'ArrowLeft') go(-1);
      else if (e.key === 'Tab') {
        const nodes = rootRef.current?.querySelectorAll(FOCUSABLE);
        if (!nodes?.length) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [close, go]);

  // Preload neighbours so navigation feels instant; keep the active thumbnail in view.
  useEffect(() => {
    [index + 1, index - 1].forEach((i) => {
      const img = images[(i + count) % count];
      if (img) new Image().src = img.full;
    });
    railRef.current?.querySelector('[aria-current="true"]')?.scrollIntoView({ block: 'nearest', inline: 'center' });
  }, [index, images, count]);

  const clampPan = (x, y) => {
    const rect = imgRef.current?.getBoundingClientRect();
    if (!rect) return { x, y };
    const maxX = (rect.width / (zoom.on ? ZOOM : 1)) * ((ZOOM - 1) / 2);
    const maxY = (rect.height / (zoom.on ? ZOOM : 1)) * ((ZOOM - 1) / 2);
    return { x: Math.max(-maxX, Math.min(maxX, x)), y: Math.max(-maxY, Math.min(maxY, y)) };
  };

  const toggleZoom = (clientX, clientY) => {
    if (zoom.on) return setZoom({ on: false, x: 0, y: 0 });
    const rect = imgRef.current.getBoundingClientRect();
    const px = clientX - (rect.left + rect.width / 2);
    const py = clientY - (rect.top + rect.height / 2);
    const next = clampPan(-px * (ZOOM - 1), -py * (ZOOM - 1));
    return setZoom({ on: true, ...next });
  };

  const onPointerDown = (e) => {
    if (e.target.closest('button')) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    pointer.current = { x: e.clientX, y: e.clientY, startX: e.clientX, startY: e.clientY, moved: false, pan: zoom, onImage: e.target === imgRef.current };
  };

  const onPointerMove = (e) => {
    const p = pointer.current;
    if (!p) return;
    const dx = e.clientX - p.startX;
    const dy = e.clientY - p.startY;
    if (Math.abs(dx) > TAP_SLOP || Math.abs(dy) > TAP_SLOP) p.moved = true;
    if (!p.moved) return;
    if (zoom.on) setZoom({ on: true, ...clampPan(p.pan.x + dx, p.pan.y + dy) });
    else setDragX(dx);
  };

  const onPointerUp = (e) => {
    const p = pointer.current;
    pointer.current = null;
    if (!p) return;
    const dx = e.clientX - p.startX;
    setDragX(0);
    if (p.moved) {
      if (!zoom.on && Math.abs(dx) > SWIPE_THRESHOLD) go(dx < 0 ? 1 : -1);
      return;
    }
    // A tap: zoom when on the photo, dismiss when on the backdrop.
    if (p.onImage) toggleZoom(e.clientX, e.clientY);
    else close();
  };

  if (!current) return null;

  return createPortal(
    <div
      ref={rootRef}
      className={`lb ${closing ? 'is-closing' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Bildergalerie"
      aria-roledescription="Karussell"
    >
      <div className="lb__bar">
        <p className="lb__count" aria-live="polite">
          {index + 1} / {count}
        </p>
        <div className="lb__tools">
          <button
            type="button"
            className="lb__btn"
            onClick={() => (zoom.on ? setZoom({ on: false, x: 0, y: 0 }) : toggleZoom(window.innerWidth / 2, window.innerHeight / 2))}
            aria-label={zoom.on ? 'Verkleinern' : 'Vergrößern'}
          >
            <Icon name={zoom.on ? 'zoom-out' : 'zoom-in'} size={22} />
          </button>
          <button type="button" className="lb__btn" onClick={close} aria-label="Schließen" data-autofocus>
            <Icon name="x" size={24} />
          </button>
        </div>
      </div>

      <div
        className={`lb__stage ${zoom.on ? 'is-zoomed' : ''}`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={() => {
          pointer.current = null;
          setDragX(0);
        }}
      >
        <figure
          key={current.slug}
          className={`lb__figure ${direction > 0 ? 'from-next' : direction < 0 ? 'from-prev' : ''}`}
          style={{ transform: dragX ? `translateX(${dragX}px)` : undefined, transition: dragX ? 'none' : undefined }}
        >
          <img
            ref={imgRef}
            src={current.full}
            srcSet={current.srcSet}
            sizes="100vw"
            alt={current.alt}
            width={current.width}
            height={current.height}
            draggable="false"
            style={{
              transform: `translate(${zoom.x}px, ${zoom.y}px) scale(${zoom.on ? ZOOM : 1})`,
              transition: pointer.current?.moved ? 'none' : undefined,
            }}
          />
        </figure>
      </div>

      {count > 1 && (
        <>
          <button type="button" className="lb__nav lb__nav--prev" onClick={() => go(-1)} aria-label="Vorheriges Bild">
            <Icon name="chevron-left" size={28} />
          </button>
          <button type="button" className="lb__nav lb__nav--next" onClick={() => go(1)} aria-label="Nächstes Bild">
            <Icon name="chevron-right" size={28} />
          </button>
        </>
      )}

      <div className="lb__foot">
        <p className="lb__caption">{current.alt}</p>
        {count > 1 && (
          <ul className="lb__rail" ref={railRef}>
            {images.map((img, i) => (
              <li key={img.slug}>
                <button
                  type="button"
                  className="lb__thumb"
                  onClick={() => {
                    setDirection(i > index ? 1 : -1);
                    setZoom({ on: false, x: 0, y: 0 });
                    onIndexChange(i);
                  }}
                  aria-label={`Bild ${i + 1} anzeigen`}
                  aria-current={i === index ? 'true' : undefined}
                >
                  <img src={img.srcSet.split(' ')[0]} alt="" width="72" height="72" loading="lazy" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>,
    document.body
  );
}
