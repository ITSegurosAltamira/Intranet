import { Building2, BadgeCheck, UserRoundCheck, Trophy, Sparkles } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export interface TimelineHito {
  key: string;
  year: string;
  icon: LucideIcon;
  text: string;
}

export const TIMELINE_HITOS: TimelineHito[] = [
  {
    key: '1992',
    year: '1992',
    icon: Building2,
    text: 'Nace Seguros Altamira, con la visión de desarrollar todos los ramos para los que está autorizada y posicionarse como referente del mercado asegurador venezolano.',
  },
  {
    key: '1993',
    year: '1993',
    icon: BadgeCheck,
    text: 'En enero recibe la autorización de la Superintendencia de Seguros para operar en los ramos generales y de vida, quedando inscrita en el Registro de Empresas de Seguros bajo el número 107.',
  },
  {
    key: '2007',
    year: '2007',
    icon: UserRoundCheck,
    text: 'El Ingeniero Domingo Amaro es nombrado presidente de la Junta Directiva, cargo que mantiene ininterrumpidamente hasta la fecha como único accionista fundador que preside una aseguradora en Venezuela.',
  },
  {
    key: '2014',
    year: '2014',
    icon: Trophy,
    text: 'Seguros Altamira alcanza el tercer lugar en el ranking nacional de primas cobradas en los ramos generales y de fianzas, según la Superintendencia de la Actividad Aseguradora.',
  },
  {
    key: 'hoy',
    year: 'Hoy',
    icon: Sparkles,
    text: 'Más de 30 años ininterrumpidos en el mercado, diez sucursales a nivel nacional y oficina principal en Caracas: una compañía sólida, solvente y con un servicio al cliente de excelencia.',
  },
];
