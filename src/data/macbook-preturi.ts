// Preturile MacBook, pe model: un singur loc din care le iau tabelul de preturi,
// paginile de model si calculatorul. Lei, piesa + manopera, la nivelul pietei (dec. 2026).
// La placa de baza si la lichid suma este pretul de pornire. null = piesa la cerere.
import type { Mac } from './macbook';

type Pret = { ecran: number; baterie: number | null; tastatura: number | null; trackpad: number | null; placa: number; lichid: number; curatare: number };

export const PRET_MAC: Record<string, Pret> = {
  A1466: { ecran: 780, baterie: 350, tastatura: 300, trackpad: 400, placa: 720, lichid: 500, curatare: 180 },
  A1932: { ecran: 1260, baterie: 500, tastatura: 710, trackpad: 480, placa: 1000, lichid: 500, curatare: 360 },
  A2179: { ecran: 1360, baterie: 500, tastatura: 710, trackpad: 480, placa: 1000, lichid: 500, curatare: 360 },
  A2337: { ecran: 1460, baterie: 500, tastatura: 710, trackpad: 580, placa: 1400, lichid: 600, curatare: 360 },
  A2681: { ecran: 1800, baterie: 780, tastatura: 710, trackpad: null, placa: 1400, lichid: 600, curatare: 360 },
  A2941: { ecran: 2200, baterie: 860, tastatura: 710, trackpad: null, placa: 1400, lichid: 600, curatare: 360 },
  A3113: { ecran: 1800, baterie: 780, tastatura: 710, trackpad: null, placa: 1400, lichid: 800, curatare: 360 },
  A3114: { ecran: 2200, baterie: 860, tastatura: 710, trackpad: null, placa: 1400, lichid: 800, curatare: 360 },
  A3240: { ecran: 2400, baterie: null, tastatura: 710, trackpad: null, placa: 1800, lichid: 800, curatare: 360 },
  A3241: { ecran: 2800, baterie: 860, tastatura: 710, trackpad: null, placa: 1800, lichid: 800, curatare: 360 },
  A3449: { ecran: 2400, baterie: null, tastatura: 710, trackpad: null, placa: 1800, lichid: 800, curatare: 360 },
  A3448: { ecran: 3000, baterie: null, tastatura: 710, trackpad: null, placa: 1800, lichid: 800, curatare: 360 },
  A3404: { ecran: 1360, baterie: null, tastatura: null, trackpad: null, placa: 1800, lichid: 800, curatare: 360 },
  A1706: { ecran: 1360, baterie: 500, tastatura: 680, trackpad: 480, placa: 1000, lichid: 500, curatare: 360 },
  A1708: { ecran: 1360, baterie: 500, tastatura: 680, trackpad: 480, placa: 1000, lichid: 500, curatare: 360 },
  A1989: { ecran: 1360, baterie: 500, tastatura: 680, trackpad: 480, placa: 1000, lichid: 500, curatare: 360 },
  A2159: { ecran: 1360, baterie: 500, tastatura: 680, trackpad: 480, placa: 1000, lichid: 500, curatare: 360 },
  A2251: { ecran: 1360, baterie: 500, tastatura: 680, trackpad: 480, placa: 1200, lichid: 500, curatare: 360 },
  A2289: { ecran: 1360, baterie: 500, tastatura: 680, trackpad: 480, placa: 1200, lichid: 500, curatare: 360 },
  A2338: { ecran: 1560, baterie: 500, tastatura: 710, trackpad: 480, placa: 1400, lichid: 600, curatare: 360 },
  A1707: { ecran: 1520, baterie: 500, tastatura: 680, trackpad: 300, placa: 1400, lichid: 500, curatare: 360 },
  A1990: { ecran: 1520, baterie: 600, tastatura: 680, trackpad: 300, placa: 1400, lichid: 500, curatare: 360 },
  A2141: { ecran: 2020, baterie: 600, tastatura: 710, trackpad: 400, placa: 1400, lichid: 600, curatare: 360 },
  A2442: { ecran: 2800, baterie: 860, tastatura: 710, trackpad: null, placa: 1800, lichid: 800, curatare: 360 },
  A2779: { ecran: 2800, baterie: 860, tastatura: 710, trackpad: null, placa: 1800, lichid: 800, curatare: 360 },
  A2918: { ecran: 2800, baterie: 860, tastatura: 710, trackpad: null, placa: 1800, lichid: 1000, curatare: 360 },
  A2992: { ecran: 2800, baterie: 860, tastatura: 710, trackpad: null, placa: 1800, lichid: 1000, curatare: 360 },
  A3112: { ecran: 3000, baterie: null, tastatura: 810, trackpad: null, placa: 1800, lichid: 1000, curatare: 360 },
  A3401: { ecran: 3000, baterie: null, tastatura: 810, trackpad: null, placa: 1800, lichid: 1000, curatare: 360 },
  A3434: { ecran: 3000, baterie: null, tastatura: 910, trackpad: null, placa: 1800, lichid: 1000, curatare: 360 },
  A3426: { ecran: 3000, baterie: null, tastatura: 910, trackpad: null, placa: 1800, lichid: 1000, curatare: 360 },
  A2485: { ecran: 3000, baterie: 900, tastatura: 710, trackpad: null, placa: 1800, lichid: 800, curatare: 360 },
  A2780: { ecran: 3000, baterie: 900, tastatura: 710, trackpad: null, placa: 1800, lichid: 800, curatare: 360 },
  A2991: { ecran: 3000, baterie: 900, tastatura: 810, trackpad: null, placa: 1800, lichid: 1000, curatare: 360 },
  A3403: { ecran: 3400, baterie: null, tastatura: 910, trackpad: null, placa: 1800, lichid: 1000, curatare: 360 },
  A3428: { ecran: 3400, baterie: null, tastatura: 1010, trackpad: null, placa: 1800, lichid: 1000, curatare: 360 },
};

export const lei = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
/** Pret afisat; piesele fara pret fix se ofera la cerere. */
export const leiSau = (n: number | null) => (n === null ? 'la cerere' : lei(n) + ' lei');

export function pret(m: Mac): Pret {
  const p = PRET_MAC[m.cod];
  if (!p) throw new Error('Lipseste pretul pentru ' + m.cod);
  return p;
}
