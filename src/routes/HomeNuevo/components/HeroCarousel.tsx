import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import { useAuth } from '@/auth/AuthProvider';
import { Button } from '@/components/ui/button';
import { Confetti, Sparkles, BurstOverlay } from '@/routes/Home/components/Celebration';
import { esCumpleanos, esAniversarioEmpresa, calcularAnosEnEmpresa, getPrimerNombre } from '../utils/celebraciones';

import rutas from '@/assets/webp/rutas.webp';
import manos from '@/assets/webp/manos.webp';
import podio from '@/assets/webp/podio.webp';
import torta from '@/assets/webp/imagen-torta.webp';
import trofeo from '@/assets/webp/trofeo.webp';

import styles from '../styles/HomeNuevo.module.css';

interface HeroSlide {
  id: string;
  image: string;
  badge: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaTo: string | null;
  celebration?: 'cumpleanos' | 'aniversario';
}

const BASE_SLIDES: HeroSlide[] = [
  {
    id: 'bienvenida',
    image: podio,
    badge: 'Bienvenido',
    title: 'Tu intranet, un solo lugar',
    subtitle: 'Consulta, solicita y gestiona todo lo relacionado a tu vida laboral en Seguros Altamira.',
    ctaLabel: 'Ir a mi expediente',
    ctaTo: '/expediente/datos',
  },
  {
    id: 'rutograma',
    image: rutas,
    badge: 'Rutograma',
    title: 'Actualiza tu ruta casa–oficina',
    subtitle: 'Ayúdanos a mantener tu información de transporte al día para planes de movilidad y seguridad.',
    ctaLabel: 'Actualizar rutograma',
    ctaTo: '/expediente/rutograma',
  },
  {
    id: 'equipo',
    image: manos,
    badge: 'Nosotros',
    title: 'Un equipo, un mismo propósito',
    subtitle: 'Conoce a las personas y valores que hacen posible Seguros Altamira todos los días.',
    ctaLabel: 'Conocer al equipo',
    ctaTo: null,
  },
];

const HERO_INTERVAL_MS = 6000;
const SWIPE_THRESHOLD = 50;

interface HeroCarouselProps {
  onOpenConozcamonos: () => void;
}

function HeroCarousel({ onOpenConozcamonos }: HeroCarouselProps) {
  const { nombres, fecha_nac, fecha_ing } = useAuth();
  const [heroIndex, setHeroIndex] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);
  const [burstKey, setBurstKey] = useState(0);

  const primerNombre = getPrimerNombre(nombres);

  // La prioridad es cumpleaños sobre aniversario laboral: si coinciden ambos
  // en el mismo día, se muestra la felicitación de cumpleaños.
  const cumpleanos = esCumpleanos(fecha_nac);
  const aniversario = !cumpleanos && esAniversarioEmpresa(fecha_ing);
  const anos = calcularAnosEnEmpresa(fecha_ing);

  const slides = useMemo<HeroSlide[]>(() => {
    if (cumpleanos) {
      return [
        {
          id: 'cumpleanos',
          image: torta,
          badge: '¡Es tu día!',
          title: `¡Feliz cumpleaños, ${primerNombre || 'compañero'}!`,
          subtitle: aniversario
            ? `Todo el equipo de Seguros Altamira te desea un día muy especial. ¡Y también felices ${anos} años con nosotros!`
            : 'Todo el equipo de Seguros Altamira te desea un día muy especial.',
          ctaLabel: 'Ir a mi expediente',
          ctaTo: '/expediente/datos',
          celebration: 'cumpleanos',
        },
        ...BASE_SLIDES,
      ];
    }
    if (aniversario) {
      return [
        {
          id: 'aniversario',
          image: trofeo,
          badge: 'Aniversario laboral',
          title: `¡${anos !== 1 ? `Felices ${anos} años` : 'Feliz primer año'} con nosotros, ${primerNombre || 'compañero'}!`,
          subtitle: 'Gracias por tu dedicación y compromiso con Seguros Altamira.',
          ctaLabel: 'Ir a mi expediente',
          ctaTo: '/expediente/datos',
          celebration: 'aniversario',
        },
        ...BASE_SLIDES,
      ];
    }
    return BASE_SLIDES;
  }, [cumpleanos, aniversario, anos, primerNombre]);

  useEffect(() => {
    if (cumpleanos || aniversario) setBurstKey((k) => k + 1);
  }, [cumpleanos, aniversario]);

  useEffect(() => {
    setHeroIndex(0);
  }, [slides.length]);

  useEffect(() => {
    if (heroPaused) return;
    const id = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % slides.length);
    }, HERO_INTERVAL_MS);
    return () => clearInterval(id);
  }, [heroPaused, slides.length]);

  const goToHero = (i: number) => setHeroIndex((i + slides.length) % slides.length);
  const slide = slides[heroIndex];

  const heroTouchStartX = useRef<number | null>(null);
  const handleHeroTouchStart = (e: React.TouchEvent) => {
    heroTouchStartX.current = e.touches[0].clientX;
  };
  const handleHeroTouchEnd = (e: React.TouchEvent) => {
    if (heroTouchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - heroTouchStartX.current;
    heroTouchStartX.current = null;
    if (Math.abs(delta) < SWIPE_THRESHOLD) return;
    if (delta > 0) goToHero(heroIndex - 1);
    else goToHero(heroIndex + 1);
  };

  return (
    <section
      className="relative flex min-h-[100svh] w-full items-end overflow-hidden text-white"
      onMouseEnter={() => setHeroPaused(true)}
      onMouseLeave={() => setHeroPaused(false)}
      onTouchStart={handleHeroTouchStart}
      onTouchEnd={handleHeroTouchEnd}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.id}
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${slide.image})` }}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: 'easeInOut' }}
        />
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-t from-brand-900/90 via-brand-900/40 to-brand-900/10" />

      {slide.celebration && (
        <>
          <Sparkles count={20} />
          <Confetti count={80} speedMul={1} />
          <BurstOverlay trigger={burstKey} />
        </>
      )}

      <div className="relative z-10 w-full px-6  pt-32 sm:px-10 pb-5 sm:pb-28 lg:px-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl"
          >
            <h1
              className={`${styles.heroTitle} mt-4 text-3xl sm:text-5xl lg:text-6xl`}
            >
              {slide.celebration ? slide.title : nombres ? `Hola, ${primerNombre}` : slide.title}
            </h1>
            {!slide.celebration && (
              <p className={`${styles.heroTitle} mt-1 text-xl sm:text-2xl lg:text-3xl`}>{slide.title}</p>
            )}
            <p className={`${styles.heroSubtitle} mt-3 max-w-xl`}>{slide.subtitle}</p>
            {slide.ctaTo ? (
              <Button asChild variant="accent" size="lg" className="mt-6">
                <Link to={slide.ctaTo}>{slide.ctaLabel}</Link>
              </Button>
            ) : (
              <Button variant="accent" size="lg" className="mt-6" onClick={onOpenConozcamonos}>
                {slide.ctaLabel}
              </Button>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="mt-10 flex max-w-lg items-center gap-3">
          <div className="flex flex-1 items-center gap-2">
            {slides.map((s, i) => (
              <button
                key={s.id}
                type="button"
                aria-label={`Ir al slide ${i + 1}`}
                onClick={() => goToHero(i)}
                className={styles.heroBar}
              >
                <span
                  key={`${i}-${heroIndex}`}
                  className={`${styles.heroBarFill} ${i < heroIndex ? styles.heroBarFillDone : ''} ${
                    i === heroIndex ? styles.heroBarFillActive : ''
                  }`}
                  style={
                    i === heroIndex
                      ? { animationDuration: `${HERO_INTERVAL_MS}ms`, animationPlayState: heroPaused ? 'paused' : 'running' }
                      : undefined
                  }
                />
              </button>
            ))}
          </div>
          <button
            type="button"
            aria-label="Anterior"
            onClick={() => goToHero(heroIndex - 1)}
            className="hidden shrink-0 items-center justify-center border-0 bg-transparent p-1 text-white/70 transition hover:text-white sm:flex"
          >
            <ChevronLeft className="h-8 w-8" strokeWidth={1.5} />
          </button>
          <button
            type="button"
            aria-label="Siguiente"
            onClick={() => goToHero(heroIndex + 1)}
            className="hidden shrink-0 items-center justify-center border-0 bg-transparent p-1 text-white/70 transition hover:text-white sm:flex"
          >
            <ChevronRight className="h-8 w-8" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      {/* En móvil las flechas quedan centradas en la pantalla, no junto a las barritas */}
      <button
        type="button"
        aria-label="Anterior"
        onClick={() => goToHero(heroIndex - 1)}
        className="absolute left-2 top-1/2 z-10 flex -translate-y-1/2 items-center justify-center border-0 bg-transparent p-2 text-white/70 transition hover:text-white sm:hidden"
      >
        <ChevronLeft className="h-10 w-10" strokeWidth={1.5} />
      </button>
      <button
        type="button"
        aria-label="Siguiente"
        onClick={() => goToHero(heroIndex + 1)}
        className="absolute right-2 top-1/2 z-10 flex -translate-y-1/2 items-center justify-center border-0 bg-transparent p-2 text-white/70 transition hover:text-white sm:hidden"
      >
        <ChevronRight className="h-10 w-10" strokeWidth={1.5} />
      </button>
    </section>
  );
}

export default HeroCarousel;
