import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Route as RouteIcon } from 'lucide-react';

import HomeNavbar from './components/HomeNavbar';
import HeroCarousel from './components/HeroCarousel';
import { CardCarousel } from './components/CardCarousel';
import VideosCarousel from './components/VideosCarousel';
import LineaCronologica from './components/LineaCronologica';
import BentoConozcamonos from './components/BentoConozcamonos';
import { useAuth } from '@/auth/AuthProvider';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import CountUp from '@/components/react-bits/CountUp';
import EventoCard from '@/routes/Home/components/EventoCard';
import ConozcamonosModal from '@/routes/Home/components/ConozcamonosModal';
import Footer from '@/components/layout/Footer';
import { useEstadisticasRRHH } from './useEstadisticasRRHH';
import { buildAccesos } from './data/accesos';

import styles from './styles/HomeNuevo.module.css';

function HomeNuevo() {
  const { RRHH, canApproveVacations, canApprovePermits, isAdmin } = useAuth();
  const [showConozcamonosModal, setShowConozcamonosModal] = useState(false);

  const { ref: statsRef, vacaciones, permisos } = useEstadisticasRRHH();
  const galeriaFolderId = import.meta.env.VITE_GALERIA_ID as string;

  const accesos = useMemo(
    () => buildAccesos({ RRHH, canApproveVacations, canApprovePermits, isAdmin }),
    [RRHH, canApproveVacations, canApprovePermits, isAdmin]
  );

  return (
    <div className="min-h-screen bg-white font-display">
      <HomeNavbar />

      <HeroCarousel onOpenConozcamonos={() => setShowConozcamonosModal(true)} />

      {/* ───────────────────────── Accesos directos ───────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {/* Estadísticas RRHH */}
          <Card
            ref={statsRef}
            className="flex flex-col justify-center gap-4 bg-brand-900 p-6 text-white"
          >
            <Badge variant="accent" className="w-fit">Estadísticas</Badge>
            <div className="flex gap-10">
              <div>
                <p className="text-4xl font-extrabold sm:text-5xl">
                  <CountUp to={vacaciones} duration={2} separator="." />
                </p>
                <p className="mt-1 text-sm text-white/80">Vacaciones procesadas</p>
              </div>
              <div>
                <p className="text-4xl font-extrabold sm:text-5xl">
                  <CountUp to={permisos} duration={2} separator="." />
                </p>
                <p className="mt-1 text-sm text-white/80">Permisos procesados</p>
              </div>
            </div>
          </Card>

          {/* Galería de eventos real */}
          <div className="overflow-hidden rounded-2xl">
            <EventoCard parentFolderId={galeriaFolderId} />
          </div>
        </div>

        <div className="mb-4 flex flex-col gap-2">
          <Badge variant="brand" className="w-fit">Accesos rápidos</Badge>
          <h2 className="text-2xl font-semibold tracking-tight text-brand-900 sm:text-3xl">
            Todo lo que necesitas, a un clic
          </h2>
        </div>

        <CardCarousel items={accesos} />
      </section>

      <VideosCarousel />

      <LineaCronologica />

      {/* ───────────────────────── CTA ───────────────────────── */}
      <section className="mx-auto w-full ">
        <div className={`${styles.ctaBlock} flex flex-col justify-center gap-4  p-10 text-white sm:p-14`}>
          <RouteIcon className="h-10 w-10 text-accent-100" />
          <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Actualiza tu rutograma y tu expediente personal
          </h3>
          <p className="max-w-lg text-white/85">
            Mantén tu información al día para que RRHH pueda ayudarte más rápido y con mayor precisión.
          </p>
          <div className="mt-2 flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="accent" size="lg">
              <Link to="/expediente/rutograma">Actualizar Rutograma</Link>
            </Button>
            <Button
              asChild
              size="lg"
              className="border-2 border-white bg-transparent text-white hover:bg-white/10"
            >
              <Link to="/expediente/datos">Actualizar Expediente</Link>
            </Button>
          </div>
        </div>
      </section>

      <BentoConozcamonos onOpenConozcamonos={() => setShowConozcamonosModal(true)} />

      <Footer />

      <ConozcamonosModal show={showConozcamonosModal} onHide={() => setShowConozcamonosModal(false)} />
    </div>
  );
}

export default HomeNuevo;
