// Preturile MacBook, pe model: un singur loc din care le iau tabelul de preturi,
// paginile de model si calculatorul de pe paginile de oras. Lei, piesa + manopera.
// La placa de baza suma este pretul de pornire.
import type { Mac } from './macbook';

type Pret = { baterie: number; tastatura: number; ecran: number; placa: number };

export const PRET_MAC: Record<string, Pret> = {
  A1466: { baterie: 350, tastatura: 300, ecran: 800, placa: 800 },
  A1932: { baterie: 500, tastatura: 700, ecran: 1250, placa: 800 },
  A2179: { baterie: 500, tastatura: 700, ecran: 1350, placa: 800 },
  A2337: { baterie: 500, tastatura: 700, ecran: 1450, placa: 1000 },
  A2681: { baterie: 800, tastatura: 700, ecran: 1800, placa: 1200 },
  A2941: { baterie: 850, tastatura: 700, ecran: 2200, placa: 1200 },
  A3113: { baterie: 800, tastatura: 700, ecran: 1800, placa: 1400 },
  A3114: { baterie: 850, tastatura: 700, ecran: 2200, placa: 1400 },
  A1706: { baterie: 500, tastatura: 700, ecran: 1350, placa: 900 },
  A1708: { baterie: 500, tastatura: 700, ecran: 1350, placa: 900 },
  A1989: { baterie: 500, tastatura: 700, ecran: 1350, placa: 900 },
  A2159: { baterie: 500, tastatura: 700, ecran: 1350, placa: 900 },
  A2251: { baterie: 500, tastatura: 700, ecran: 1350, placa: 900 },
  A2289: { baterie: 500, tastatura: 700, ecran: 1350, placa: 900 },
  A2338: { baterie: 500, tastatura: 700, ecran: 1550, placa: 1000 },
  A1707: { baterie: 500, tastatura: 700, ecran: 1500, placa: 900 },
  A1990: { baterie: 600, tastatura: 700, ecran: 1500, placa: 900 },
  A2141: { baterie: 600, tastatura: 700, ecran: 2000, placa: 900 },
  A2442: { baterie: 850, tastatura: 700, ecran: 2800, placa: 1500 },
  A2779: { baterie: 850, tastatura: 700, ecran: 2800, placa: 1600 },
  A2485: { baterie: 900, tastatura: 700, ecran: 3000, placa: 1500 },
  A2780: { baterie: 900, tastatura: 700, ecran: 3000, placa: 1600 },
};

export const lei = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

export function pret(m: Mac): Pret {
  const p = PRET_MAC[m.cod];
  if (!p) throw new Error('Lipseste pretul pentru ' + m.cod);
  return p;
}
