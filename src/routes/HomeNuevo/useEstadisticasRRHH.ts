import { useEffect, useRef, useState } from 'react';
import axios from 'axios';

const apiUrl = import.meta.env.VITE_API_URL;

const CACHE_KEY = 'stats_rrhh_data';
const CACHE_TIME_KEY = 'stats_rrhh_timestamp';
const CACHE_DURATION = 15 * 60 * 1000; // 15 minutos

interface EstadisticasRRHH {
  ref: React.RefObject<HTMLDivElement>;
  vacaciones: number;
  permisos: number;
  loaded: boolean;
}

export function useEstadisticasRRHH(): EstadisticasRRHH {
  const [vacaciones, setVacaciones] = useState(0);
  const [permisos, setPermisos] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let observer: IntersectionObserver | null = null;
    if (ref.current && !loaded) {
      observer = new window.IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            const fetchCounts = async () => {
              const cachedData = sessionStorage.getItem(CACHE_KEY);
              const cachedTime = sessionStorage.getItem(CACHE_TIME_KEY);
              const now = new Date().getTime();

              if (cachedData && cachedTime && now - parseInt(cachedTime) < CACHE_DURATION) {
                const parsed = JSON.parse(cachedData);
                setVacaciones(parsed.totalVacaciones);
                setPermisos(parsed.totalPermisos);
                setLoaded(true);
                return;
              }

              try {
                const res = await axios.get(`${apiUrl}/estadisticas/TotalVacacionesYPermisos`);
                setVacaciones(res.data.totalVacaciones);
                setPermisos(res.data.totalPermisos);
                setLoaded(true);
                sessionStorage.setItem(CACHE_KEY, JSON.stringify(res.data));
                sessionStorage.setItem(CACHE_TIME_KEY, now.toString());
              } catch (error) {
                console.error('Error fetching counts:', error);
              }
            };
            fetchCounts();
            observer?.disconnect();
          }
        },
        { threshold: 0.2 }
      );
      observer.observe(ref.current);
    }
    return () => observer?.disconnect();
  }, [loaded]);

  return { ref, vacaciones, permisos, loaded };
}
