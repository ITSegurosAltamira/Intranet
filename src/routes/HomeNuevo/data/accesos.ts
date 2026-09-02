import {
  Receipt,
  FileText,
  Award,
  Users,
  FolderKanban,
  Shield,
  ClipboardCheck,
  CalendarCheck,
  CalendarClock,
} from 'lucide-react';
import type { CardCarouselItem } from '../components/CardCarousel';

/**
 * Imágenes de fondo de los accesos rápidos.
 * El card ya soporta funcionar sin imagen (degradado azul + icono), así que
 * mientras no existan los archivos reales aquí, el carrusel sigue funcionando
 * igual. Cuando se agreguen los .webp definitivos a esta carpeta, basta con
 * descomentar el import correspondiente y asignarlo en `image`.
 */
// import imgVacaciones from '@/assets/accesos/vacaciones.webp';
// import imgPermisos from '@/assets/accesos/permisos.webp';
// import imgRecibo from '@/assets/accesos/recibo.webp';
// import imgExpediente from '@/assets/accesos/expediente.webp';
// import imgPrestaciones from '@/assets/accesos/prestaciones.webp';
// import imgConstancia from '@/assets/accesos/constancia.webp';
// import imgArc from '@/assets/accesos/arc.webp';
// import imgDirectorio from '@/assets/accesos/directorio.webp';

interface BuildAccesosParams {
  RRHH: number | null | undefined;
  canApproveVacations: boolean | null | undefined;
  canApprovePermits: boolean | null | undefined;
  isAdmin: boolean | null | undefined;
}

export function buildAccesos({
  RRHH,
  canApproveVacations,
  canApprovePermits,
  isAdmin,
}: BuildAccesosParams): CardCarouselItem[] {
  const base: CardCarouselItem[] = [
    { key: 'vacaciones', label: 'Solicitar Vacaciones', to: '/SolicitarVacaciones', icon: CalendarClock /*, image: imgVacaciones */ },
    { key: 'permisos', label: 'Solicitar Permisos', to: '/SolicitarPermisos', icon: CalendarCheck /*, image: imgPermisos */ },
    { key: 'recibo', label: 'Recibo de Pago', to: '/RecibodePago', icon: Receipt /*, image: imgRecibo */ },
    { key: 'expediente', label: 'Mi Expediente', to: '/expediente/datos', icon: FolderKanban /*, image: imgExpediente */ },
    { key: 'prestaciones', label: 'Prestaciones', to: '/Prestaciones', icon: Award /*, image: imgPrestaciones */ },
    { key: 'constancia', label: 'Constancia de Trabajo', to: '/ConstanciaDeTrabajo', icon: FileText /*, image: imgConstancia */ },
    { key: 'arc', label: 'ARC', to: '/ARC', icon: ClipboardCheck /*, image: imgArc */ },
    { key: 'directorio', label: 'Directorio', to: '/DirectorioEmpleados', icon: Users /*, image: imgDirectorio */ },
  ];

  if (RRHH === 1) {
    base.push(
      { key: 'procesar-vacaciones', label: 'Procesar Vacaciones', to: '/ProcesarVacaciones', icon: CalendarClock },
      { key: 'procesar-permisos', label: 'Procesar Permisos', to: '/ProcesarPermisos', icon: CalendarCheck },
      { key: 'gestion-expediente', label: 'Gestión de Expedientes', to: '/GestionExpediente', icon: FolderKanban },
      { key: 'control-supervision', label: 'Control de Supervisión', to: '/ControlSupervision', icon: Shield }
    );
  }
  if (canApproveVacations) {
    base.push({ key: 'aprobar-vacaciones', label: 'Aprobar Vacaciones', to: '/AprobarVacaciones', icon: CalendarClock });
  }
  if (canApprovePermits) {
    base.push({ key: 'aprobar-permisos', label: 'Aprobar Permisos', to: '/AprobarPermisos', icon: CalendarCheck });
  }
  if (isAdmin) {
    base.push({ key: 'admin', label: 'Panel Admin', to: '/Admin', icon: Shield });
  }
  return base;
}
