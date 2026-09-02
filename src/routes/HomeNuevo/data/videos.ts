export interface VideoItem {
  key: string;
  title: string;
  /** URL o import de asset local. `null` mientras no haya video disponible. */
  src: string | null;
  poster?: string;
  /** Enlace directo al reel/publicación en Instagram. Si falta, no se muestra el icono. */
  instagramUrl?: string;
}

/**
 * Lista de videos de "Momentos Altamira". Mientras no haya archivos reales,
 * los ítems con `src: null` muestran el placeholder "Próximamente" en el
 * carrusel, igual que antes. Para publicar un video: agregar el asset o la
 * URL en `src` y, si viene de un reel, su enlace en `instagramUrl`.
 */
export const VIDEOS: VideoItem[] = [
  { key: 'video-1', title: 'Próximamente', src: null },
  { key: 'video-2', title: 'Próximamente', src: null },
  { key: 'video-3', title: 'Próximamente', src: null },
  { key: 'video-4', title: 'Próximamente', src: null },
  { key: 'video-5', title: 'Próximamente', src: null },
];
