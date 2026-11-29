import { lazy, Suspense, useState } from 'react';
import Icon from './Icon';
import Reveal from './Reveal';
import '../../styles/gallery.css';

const Lightbox = lazy(() => import('./Lightbox'));

/** Masonry-style grid of project photos; every tile opens the shared fullscreen viewer. */
export default function Gallery({ images, label = 'Projektfotos' }) {
  const [active, setActive] = useState(null);

  return (
    <>
      <ul className="gallery" aria-label={label}>
        {images.map((img, i) => (
          <Reveal as="li" key={img.slug} className={`gallery__item ${img.height > img.width ? 'is-tall' : 'is-wide'}`} delay={(i % 3) * 70}>
            <button
              type="button"
              className="gallery__tile"
              onClick={() => setActive(i)}
              aria-label={`${img.alt} – Bild vergrößern`}
              aria-haspopup="dialog"
            >
              <img
                src={img.src}
                srcSet={img.srcSet}
                sizes="(min-width: 992px) 380px, (min-width: 576px) 50vw, 100vw"
                width={img.width}
                height={img.height}
                alt=""
                loading="lazy"
                decoding="async"
              />
              <span className="gallery__zoom" aria-hidden="true">
                <Icon name="expand" size={18} />
              </span>
            </button>
          </Reveal>
        ))}
      </ul>
      {active !== null && (
        <Suspense fallback={null}>
          <Lightbox images={images} index={active} onIndexChange={setActive} onClose={() => setActive(null)} />
        </Suspense>
      )}
    </>
  );
}
