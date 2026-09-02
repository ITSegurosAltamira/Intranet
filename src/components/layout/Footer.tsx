import { Phone, Mail, MapPin } from 'lucide-react';
import { FaLinkedin, FaInstagram, FaFacebook } from 'react-icons/fa';
import { TbWorld } from 'react-icons/tb';
import logo from '@/assets/logo-head.svg';
import styles from '@/css/Footer.module.css';

/**
 * Párrafo de presentación de la empresa. Editar aquí — es el único lugar
 * donde vive este texto.
 */
const DESCRIPCION =
  'Seguros Altamira C.A. es una empresa venezolana con más de 30 años de trayectoria, dedicada a la ' +
  'protección del patrimonio y la tranquilidad de nuestros asegurados en todos los ramos de seguros.';

/** Datos de contacto directo. Editar aquí — es el único lugar donde viven estos datos. */
const CONTACTOS = [
  { icon: Phone, label: '0800 SEGALTA (0800-734-25-82)' },
  { icon: Phone, label: 'Central: (0212) 705.92.40 / 42' },
  { icon: Mail, label: 'servicioalcliente@segurosaltamira.com' },
];

const REDES = [
  { icon: FaInstagram, href: 'https://www.instagram.com/segurosaltamira/', label: 'Instagram' },
  { icon: FaFacebook, href: 'https://www.facebook.com/SegurosAltamira', label: 'Facebook' },
  { icon: FaLinkedin, href: 'https://www.linkedin.com/company/seguros-altamira', label: 'LinkedIn' },
  { icon: TbWorld, href: 'https://www.segurosaltamira.com', label: 'Sitio web' },
];

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`mx-auto max-w-7xl px-4 pb-8 pt-12 sm:px-6 lg:px-8 ${styles.logoRow}`}>
        <img src={logo} alt="Seguros Altamira" className={styles.logo} />
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-10 sm:px-6 md:grid-cols-4 lg:px-8">
        <div className="md:col-span-2">
          <p className={styles.description}>{DESCRIPCION}</p>
          <p className={styles.meta}>RIF: J-30052236-9 · www.segurosaltamira.com</p>
          <p className={styles.meta}>Sucursales: Caracas · Maracaibo · Punto Fijo · Lechería · El Tigre</p>
        </div>

        <div>
          <p className={styles.heading}>Contacto directo</p>
          <ul className={styles.list}>
            {CONTACTOS.map((c) => (
              <li key={c.label} className={styles.listItem}>
                <c.icon size={16} />
                <span>{c.label}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className={styles.heading}>Sede corporativa</p>
          <ul className={styles.list}>
            <li className={styles.listItem}>
              <MapPin size={16} />
              <span>Av. Libertador con Calle Negrín, CC Av. Libertador, Urb. La Florida, Caracas.</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className={styles.socialRow}>
          {REDES.map((r) => (
            <a
              key={r.label}
              href={r.href}
              target="_blank"
              rel="noreferrer"
              aria-label={r.label}
              className={styles.socialIcon}
            >
              <r.icon size={16} />
            </a>
          ))}
        </div>
        <p className={styles.bottomBar}>
          © {new Date().getFullYear()} Seguros Altamira C.A. · Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
