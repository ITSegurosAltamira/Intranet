import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, type LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import styles from '../styles/HomeNuevo.module.css';

export interface CardCarouselItem {
  key: string;
  label: string;
  to: string;
  /** El usuario la agrega luego; sin ella se muestra un fondo degradado + icono. */
  image?: string;
  description?: string;
  icon?: LucideIcon;
}

interface CardCarouselProps {
  items: CardCarouselItem[];
  className?: string;
  /** Cantidad de tarjetas visibles por página en desktop. */
  itemsPerPage?: number;
  /** Intervalo de autoplay en milisegundos. */
  autoPlayMs?: number;
}

function chunk<T>(arr: T[], size: number): T[][] {
  const result: T[][] = [];
  for (let i = 0; i < arr.length; i += size) result.push(arr.slice(i, i + size));
  return result;
}

function CardContent({ item }: { item: CardCarouselItem }) {
  const Icon = item.icon;
  return (
    <>
      <div
        className={styles.cardCarouselImage}
        style={item.image ? { backgroundImage: `url(${item.image})` } : undefined}
      >
        {!item.image && Icon ? <Icon className="h-10 w-10 text-white/85" /> : null}
      </div>
      <div className={styles.cardCarouselOverlay} />
      <div className={styles.cardCarouselCaption}>
        <p className={styles.cardCarouselLabel}>{item.label}</p>
        {item.description ? <p className={styles.cardCarouselDescription}>{item.description}</p> : null}
      </div>
    </>
  );
}

/**
 * Carrusel de tarjetas. En escritorio pagina de N en N con autoplay y
 * barritas de progreso. En móvil muestra una tarjeta a la vez con un
 * asomo ("peek") de la siguiente y pestañitas para navegar, al estilo
 * de un carrusel deslizable táctil.
 */
export function CardCarousel({ items, className, itemsPerPage = 4, autoPlayMs = 10000 }: CardCarouselProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);
  const [paused, setPaused] = useState(false);
  const [pageWidth, setPageWidth] = useState(0);
  const pages = useMemo(() => chunk(items, itemsPerPage), [items, itemsPerPage]);

  // Medimos el ancho real del viewport en píxeles: usar el mismo número para el
  // ancho de cada página y para el desplazamiento evita que el redondeo de
  // porcentajes deje asomar una esquina de la página siguiente.
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const update = () => setPageWidth(el.clientWidth);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    setPage((prev) => (prev < pages.length ? prev : 0));
  }, [pages.length]);

  useEffect(() => {
    if (paused || pages.length <= 1) return;
    const id = setInterval(() => {
      setPage((prev) => (prev + 1) % pages.length);
    }, autoPlayMs);
    return () => clearInterval(id);
  }, [paused, pages.length, autoPlayMs, page]);

  // ── Móvil: una tarjeta a la vez, con scroll-snap táctil y pestañitas ──
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const [mobileActive, setMobileActive] = useState(0);

  const handleMobileScroll = () => {
    const track = mobileTrackRef.current;
    if (!track || !track.children.length) return;
    const firstCard = track.children[0] as HTMLElement;
    const gap = 12;
    const cardWidth = firstCard.offsetWidth + gap;
    const index = Math.round(track.scrollLeft / cardWidth);
    setMobileActive(Math.max(0, Math.min(index, items.length - 1)));
  };

  const scrollMobileToIndex = (index: number) => {
    const track = mobileTrackRef.current;
    const card = track?.children[index] as HTMLElement | undefined;
    if (!track || !card) return;
    track.scrollTo({ left: card.offsetLeft - track.offsetLeft, behavior: 'smooth' });
  };

  if (items.length === 0) return null;

  return (
    <div className={cn('w-full', className)}>
      {/* Móvil */}
      <div className="sm:hidden">
        <div ref={mobileTrackRef} onScroll={handleMobileScroll} className={styles.mobileTrack}>
          {items.map((item) => (
            <Link key={item.key} to={item.to} className={`${styles.cardCarouselItem} ${styles.mobileItem}`}>
              <CardContent item={item} />
            </Link>
          ))}
        </div>

        {items.length > 1 && (
          <div className={styles.mobileDots}>
            {items.map((item, i) => (
              <button
                key={item.key}
                type="button"
                aria-label={`Ir a ${item.label}`}
                onClick={() => scrollMobileToIndex(i)}
                className={cn(styles.mobileDot, i === mobileActive && styles.mobileDotActive)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Escritorio */}
      <div
        className="hidden sm:block"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className={styles.cardCarouselViewportWrap}>
          {pages.length > 1 && (
            <button
              type="button"
              aria-label="Página anterior"
              onClick={() => setPage((p) => (p - 1 + pages.length) % pages.length)}
              className={cn(styles.cardCarouselArrow, styles.cardCarouselArrowLeft)}
            >
              <ChevronLeft className="h-6 w-6" strokeWidth={2} scale={25} />
            </button>
          )}

          <div className={styles.cardCarouselViewport} ref={viewportRef}>
            <div className={styles.cardCarouselTrack} style={{ transform: `translateX(-${page * pageWidth}px)` }}>
              {pages.map((pageItems, pageIndex) => (
                <div className={styles.cardCarouselPage} style={{ width: pageWidth || '100%' }} key={pageIndex}>
                  {pageItems.map((item) => (
                    <Link key={item.key} to={item.to} className={styles.cardCarouselItem}>
                      <CardContent item={item} />
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {pages.length > 1 && (
            <button
              type="button"
              aria-label="Página siguiente"
              onClick={() => setPage((p) => (p + 1) % pages.length)}
              className={cn(styles.cardCarouselArrow, styles.cardCarouselArrowRight)}
            >
              <ChevronRight className="h-6 w-6" strokeWidth={2} size={24} />
            </button>
          )}
        </div>

        {pages.length > 1 && (
          <div className={styles.cardCarouselBars}>
            {pages.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Ir a la página ${i + 1}`}
                onClick={() => setPage(i)}
                className={styles.cardCarouselBar}
              >
                <span
                  key={`${i}-${page}`}
                  className={cn(
                    styles.cardCarouselBarFill,
                    i < page && styles.cardCarouselBarFillDone,
                    i === page && styles.cardCarouselBarFillActive
                  )}
                  style={
                    i === page
                      ? { animationDuration: `${autoPlayMs}ms`, animationPlayState: paused ? 'paused' : 'running' }
                      : undefined
                  }
                />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
