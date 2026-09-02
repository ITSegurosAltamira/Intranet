/**
 * Funciones puras para detectar cumpleaños y aniversarios laborales.
 * Compartidas entre el HomeNuevo y el Home legacy (src/routes/Home/components/Carrusel.tsx)
 * para no mantener dos copias de la misma lógica.
 */

/** Primer nombre con solo la primera letra en mayúscula, el resto en minúscula. */
export function getPrimerNombre(nombres: string | null): string {
  if (!nombres) return '';
  const primerNombre = nombres.trim().split(' ')[0];
  return primerNombre.charAt(0).toUpperCase() + primerNombre.slice(1).toLowerCase();
}

export function parseDateOnly(dateStr: string | null): { year: number; month: number; day: number } | null {
  if (!dateStr) return null;
  const datePart = dateStr.split('T')[0];
  const parts = datePart.split('-');
  if (parts.length !== 3) return null;
  return {
    year: parseInt(parts[0], 10),
    month: parseInt(parts[1], 10) - 1,
    day: parseInt(parts[2], 10),
  };
}

export function esCumpleanos(fecha_nac: string | null): boolean {
  const parts = parseDateOnly(fecha_nac);
  if (!parts) return false;
  const hoy = new Date();
  return hoy.getMonth() === parts.month && hoy.getDate() === parts.day;
}

export function esAniversarioEmpresa(fecha_ing: string | null): boolean {
  const parts = parseDateOnly(fecha_ing);
  if (!parts) return false;
  const hoy = new Date();
  // Solo celebrar si lleva al menos 1 año en la empresa
  return (
    hoy.getMonth() === parts.month &&
    hoy.getDate() === parts.day &&
    hoy.getFullYear() > parts.year
  );
}

export function calcularAnosEnEmpresa(fecha_ing: string | null): number {
  const parts = parseDateOnly(fecha_ing);
  if (!parts) return 0;
  return new Date().getFullYear() - parts.year;
}
