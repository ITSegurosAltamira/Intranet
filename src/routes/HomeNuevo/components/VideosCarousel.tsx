import { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Play, Maximize2 } from 'lucide-react';
import { FaInstagram } from 'react-icons/fa';
import { VIDEOS } from '../data/videos';
import styles from '../styles/HomeNuevo.module.css';

const SWIPE_THRESHOLD = 50;

/**
 * Carrusel de videos "Momentos Altamira" en formato stack (perspectiva).
 * La card activa reproduce el video real (si existe) y muestra dos botones
 * flotantes: pantalla completa y enlace a la publicación de Instagram.
 */
function VideosCarousel() {
  const [activeVideo, setActiveVideo] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const touchStartX = useRef<number | null>(null);

  const goToVideo = (i: number) => setActiveVideo(((i % VIDEOS.length) + VIDEOS.length) % VIDEOS.length);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < SWIPE_THRESHOLD) return;
    if (delta > 0) goToVideo(activeVideo - 1);
    else goToVideo(activeVideo + 1);
  };

  const handleFullscreen = (e: React.MouseEvent) => {
    e.stopPropagation();
    const video = videoRef.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
    if (!video) return;
    if (video.requestFullscreen) video.requestFullscreen();
    else if (video.webkitEnterFullscreen) video.webkitEnterFullscreen();
  };

  return (
    <section className="bg-brand-50 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-2">
          <span className="w-fit rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-800">Videos</span>
          <h2 className="text-2xl font-semibold tracking-tight text-brand-900 sm:text-3xl">Momentos Altamira</h2>
        </div>

        <div className={styles.videoCarousel} onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
          <button
            type="button"
            aria-label="Video anterior"
            onClick={() => goToVideo(activeVideo - 1)}
            className={`${styles.videoCarouselArrow} ${styles.videoCarouselArrowLeft}`}
          >
            <ChevronLeft className="h-10 w-10 sm:h-14 sm:w-14" strokeWidth={1.5} />
          </button>

          <div className={styles.videoCarouselStack}>
            {VIDEOS.map((video, i) => {
              const count = VIDEOS.length;
              let distance = i - activeVideo;
              if (distance > count / 2) distance -= count;
              if (distance < -count / 2) distance += count;
              const abs = Math.abs(distance);
              const isActive = abs === 0;
              return (
                <motion.button
                  key={video.key}
                  type="button"
                  onClick={() => goToVideo(i)}
                  className={styles.videoCarouselCard}
                  style={{ pointerEvents: isActive ? 'none' : 'auto' }}
                  animate={{
                    x: distance * 155,
                    scale: abs === 0 ? 1 : abs === 1 ? 0.82 : 0.68,
                    opacity: abs > 2 ? 0 : abs === 0 ? 1 : abs === 1 ? 0.75 : 0.45,
                    filter: abs === 0 ? 'blur(0px)' : abs === 1 ? 'blur(2px)' : 'blur(4px)',
                    zIndex: 10 - abs,
                  }}
                  transition={{ type: 'spring', stiffness: 220, damping: 26 }}
                >
                  {video.src ? (
                    <div className={styles.videoCarouselCardMedia} style={{ pointerEvents: isActive ? 'auto' : 'none' }}>
                      {isActive && (
                        <video
                          ref={videoRef}
                          className={styles.videoCarouselVideoTag}
                          src={video.src}
                          poster={video.poster}
                          muted
                          loop
                          autoPlay
                          playsInline
                        />
                      )}
                      {isActive && (
                        <button
                          type="button"
                          aria-label="Ver en pantalla completa"
                          onClick={handleFullscreen}
                          className={`${styles.videoCarouselOverlayBtn} ${styles.videoCarouselFullscreenBtn}`}
                        >
                          <Maximize2 className="h-4 w-4" />
                        </button>
                      )}
                      {isActive && video.instagramUrl && (
                        <a
                          href={video.instagramUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label="Ver publicación en Instagram"
                          onClick={(e) => e.stopPropagation()}
                          className={`${styles.videoCarouselOverlayBtn} ${styles.videoCarouselInstagramBtn}`}
                        >
                          <FaInstagram className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  ) : (
                    <div className={styles.videoCarouselCardInner}>
                      <Play className="h-8 w-8" />
                      <span>{video.title}</span>
                    </div>
                  )}
                </motion.button>
              );
            })}
          </div>

          <button
            type="button"
            aria-label="Video siguiente"
            onClick={() => goToVideo(activeVideo + 1)}
            className={`${styles.videoCarouselArrow} ${styles.videoCarouselArrowRight}`}
          >
            <ChevronRight className="h-10 w-10 sm:h-14 sm:w-14" strokeWidth={1.5} />
          </button>
        </div>

        <div className={styles.videoCarouselDots}>
          {VIDEOS.map((video, i) => (
            <button
              key={video.key}
              type="button"
              aria-label={`Ir al video ${i + 1}`}
              onClick={() => goToVideo(i)}
              className={`${styles.videoCarouselDot} ${i === activeVideo ? styles.videoCarouselDotActive : ''}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default VideosCarousel;
