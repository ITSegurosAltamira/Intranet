import { useState } from 'react';
import { Target, Eye, Sparkles } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import CountUp from '@/components/react-bits/CountUp';
import TextoLargoModal from './TextoLargoModal';
import styles from '../styles/HomeNuevo.module.css';

const ANO_FUNDACION = 1992;

const MISION_COMPLETA =
  'Proteger el patrimonio y la tranquilidad de nuestros clientes con soluciones de seguros confiables, ' +
  'cercanas e innovadoras, desarrollando todos los ramos para los que estamos autorizados —personas, vida, ' +
  'ramos generales, fianzas y fideicomisos— y consolidando nuestra presencia en las principales ciudades del ' +
  'país a través de nuestras diez sucursales y oficina principal en Caracas.';

const VISION_COMPLETA =
  'Ser la aseguradora de referencia en el mercado venezolano, reconocida por su solidez, solvencia y compromiso ' +
  'con las personas. Continuar la senda de modernización física y tecnológica iniciada bajo el liderazgo del ' +
  'Ingeniero Domingo Amaro, manteniendo un servicio al cliente de excelencia y una permanencia ininterrumpida ' +
  'en el mercado asegurador por más de 30 años.';

interface BentoConozcamonosProps {
  onOpenConozcamonos: () => void;
}

function BentoConozcamonos({ onOpenConozcamonos }: BentoConozcamonosProps) {
  const [modal, setModal] = useState<null | 'mision' | 'vision'>(null);
  const anosTrayectoria = new Date().getFullYear() - ANO_FUNDACION;

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-10 flex flex-col gap-2">
        <Badge variant="brand" className="w-fit">Nosotros</Badge>
        <h2 className="text-2xl font-semibold tracking-tight text-brand-900 sm:text-3xl">Conozcámonos</h2>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:auto-rows-[220px]">
        <Card className="flex flex-col justify-center gap-3 bg-brand-900 p-8 text-white md:col-span-2">
          <Target className="h-8 w-8 text-accent-100" />
          <h3 className="text-xl font-bold">Misión</h3>
          <p className="text-white/85">
            Proteger el patrimonio y la tranquilidad de nuestros clientes con soluciones confiables, cercanas
            e innovadoras.
          </p>
          <button
            type="button"
            onClick={() => setModal('mision')}
            className="w-fit text-sm font-semibold text-accent-100 underline underline-offset-2 hover:text-accent-400"
          >
            Leer más
          </button>
        </Card>

        <Card className="flex flex-col justify-center gap-3 bg-cream p-8 text-brand-900">
          <Eye className="h-8 w-8 text-accent-600" />
          <h3 className="text-xl font-bold">Visión</h3>
          <p className="text-brand-900/80">
            Ser la aseguradora de referencia en el mercado, reconocida por su servicio, solidez y compromiso
            con las personas.
          </p>
          <button
            type="button"
            onClick={() => setModal('vision')}
            className="w-fit text-sm font-semibold text-accent-600 underline underline-offset-2 hover:text-accent-500"
          >
            Leer más
          </button>
        </Card>

        <Card className="flex flex-col items-center justify-center gap-1 p-6 text-center">
          <p className="text-4xl font-extrabold text-brand-900 sm:text-5xl">
            <CountUp to={anosTrayectoria} duration={2} />
          </p>
          <p className="text-sm text-gray-600">años de trayectoria</p>
        </Card>

        <Card className="flex flex-col items-center justify-center gap-1 p-6 text-center">
          <p className="text-4xl font-extrabold text-brand-900 sm:text-5xl">
            <CountUp to={200} duration={2} />+
          </p>
          <p className="text-sm text-gray-600">colaboradores aprox.</p>
        </Card>

        <Card className="flex flex-col items-center justify-center gap-1 p-6 text-center">
          <p className="text-4xl font-extrabold text-brand-900 sm:text-5xl">
            <CountUp to={10} duration={2} />
          </p>
          <p className="text-sm text-gray-600">sucursales a nivel nacional</p>
        </Card>

        <button
          type="button"
          onClick={onOpenConozcamonos}
          className={`${styles.conozcamonosCard} md:col-span-3`}
        >
          <Sparkles className="h-8 w-8" />
          <span className="text-xl font-bold">Conozcámonos</span>
          <span className="text-sm text-white/85">Descubre al equipo detrás de Seguros Altamira</span>
        </button>
      </div>

      <TextoLargoModal
        show={modal === 'mision'}
        onHide={() => setModal(null)}
        titulo="Misión"
        cuerpo={MISION_COMPLETA}
      />
      <TextoLargoModal
        show={modal === 'vision'}
        onHide={() => setModal(null)}
        titulo="Visión"
        cuerpo={VISION_COMPLETA}
      />
    </section>
  );
}

export default BentoConozcamonos;
