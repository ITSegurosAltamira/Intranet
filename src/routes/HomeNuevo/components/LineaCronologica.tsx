import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { TIMELINE_HITOS } from '../data/timeline';
import styles from '../styles/HomeNuevo.module.css';

/**
 * Línea cronológica de la historia de Seguros Altamira. Reemplaza la
 * sección de "Trámites" (ver plan de rediseño de HomeNuevo).
 */
function LineaCronologica() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollByPage = (dir: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const amount = track.clientWidth * 0.9 * dir;
    track.scrollBy({ left: amount, behavior: 'smooth' });
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-10 flex flex-col items-center gap-2 text-center">
        <h2 className="text-2xl font-semibold tracking-tight text-brand-900 sm:text-3xl">
          Nuestra línea cronológica
        </h2>
        <p className="max-w-2xl text-sm text-gray-600 sm:text-base">
          Más de 30 años protegiendo el patrimonio y la tranquilidad de miles de venezolanos. Estos son
          algunos de los hitos que marcan nuestra historia.
        </p>
      </div>

      <div ref={trackRef} className={styles.timelineTrack}>
        {TIMELINE_HITOS.map((hito) => {
          const Icon = hito.icon;
          return (
            <div key={hito.key} className={styles.timelineItem}>
              <div className={styles.timelineNode}>
                <div className={styles.timelineIcon}>
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </div>
                <div className={styles.timelineConnector} />
              </div>
              <p className={styles.timelineYear}>{hito.year}</p>
              <p className={styles.timelineText}>{hito.text}</p>
            </div>
          );
        })}
      </div>

      <div className={styles.timelineArrows}>
        <button type="button" aria-label="Anterior" onClick={() => scrollByPage(-1)} className={styles.timelineArrow}>
          <ChevronLeft className="h-4 w-4" />
        </button>
        <button type="button" aria-label="Siguiente" onClick={() => scrollByPage(1)} className={styles.timelineArrow}>
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}

export default LineaCronologica;
