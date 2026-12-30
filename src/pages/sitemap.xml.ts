import type { APIRoute } from 'astro';
import { SECTOARE, BRANDURI } from '../data/sectoare';
import { MACURI } from '../data/macbook';
import { ORASE_MAC } from '../data/orase-macbook';

const statice = ['', 'despre-noi/', 'servicii/', 'preturi/', 'contact/', 'intrebari-frecvente-faq-2/',
 'reparatii-televizoare/', 'reparatii-laptopuri-bucuresti/', 'reparatii-macbook/', 'reparatii-boxe-active/',
 'reparatii-monitoare-lcd/', 'reparatii-cuptoare-cu-microunde/',
 'reparatii-controllere-ps4-ps5-xbox/', 'mentenanta-console-ps4-ps5-xbox/', 
 'reparatii-laptop-sector-6/', 'reparatii-macbook-sector-6/', 'reparatii-console-gaming-sector-6/',
 'reparatii-boxe-active-amplificatoare/', 'reparatii-monitoare-sector-6/', 'reparatii-tv-sectoare/',
 'presa/',
 'termeni-si-conditii/', 'politica-de-confidentialitate/', 'gdpr/',
 'televizor-samsung-nu-porneste/', 'ps5-se-opreste-singur/', 'macbook-ecran-negru/', 'curatare-laptop-praf/',
 'televizor-lg-nu-porneste/', 'televizor-blocat-la-sigla/', 'resoftare-smart-tv/', 'ecran-televizor-spart/', 'televizor-sony-nu-porneste/', 'televizor-philips-nu-porneste/', 'recuperare-netflix-dupa-emmc/', 'laptop-se-incalzeste/',
 'inlocuire-ecran-laptop/', 'inlocuire-baterie-laptop/',
 'reparatii-monitoare-gaming/', 'reparatii-ps5-bucuresti/', 'reparatii-ps4-bucuresti/', 'reparatii-xbox-bucuresti/', 'ps5-nu-porneste/', 'reparatie-mufa-hdmi-ps5/', 'joystick-tmr-ps5/', 'ghid-folosire-ps5/', 'reparatii-macbook-prin-curier/', 'reparatii-console-prin-curier/', 'reparatii-ps5-cluj-napoca/', 'reparatii-ps5-timisoara/', 'reparatii-ps5-iasi/', 'reparatii-ps5-constanta/', 'reparatii-ps5-brasov/', 'reparatii-ps5-craiova/', 'reparatii-ps5-oradea/', 'reparatii-ps5-targu-mures/', 'reparatii-ps5-galati/', 'reparatii-ps5-sibiu/', 'reparatii-ps5-ploiesti/', 'reparatii-ps5-pitesti/', 'reparatii-ps5-arad/', 'reparatii-ps5-bacau/', 'reparatii-ps5-braila/', 'reparatii-ps5-baia-mare/', 'reparatii-ps5-suceava/', 'reparatii-ps5-ramnicu-valcea/', 'reparatii-ps5-buzau/', 'ps4-nu-da-imagine/', 'ps4-face-zgomot/', 'xbox-nu-porneste/', 'televizorul-nu-porneste/',
 'laptop-nu-porneste/', 'laptop-nu-se-incarca/', 'inlocuire-tastatura-laptop/', 'laptop-lichid-varsat/',
 'reparatii-laptop-sector-1/', 'reparatii-laptop-sector-2/', 'reparatii-laptop-sector-3/', 'reparatii-laptop-sector-4/', 'reparatii-laptop-sector-5/',
 'reparatii-tv-hisense/', 'reparatii-tv-led-bucuresti/',
 'reparatii-boxe-portabile-bluetooth/', 'reparatii-boxe-jbl/', 'reparatii-subwoofer/',
 'dungi-pe-ecranul-televizorului/', 'televizor-fara-sunet/', 'televizor-se-restarteaza-singur/', 'reparatii-tv-buzau/',
 'televizorul-se-aude-dar-nu-se-vede/', 'televizor-trasnit/', 'inlocuire-leduri-tv/',
 'imagine-albastra-televizor/',
 'cat-costa-o-reparatie/',
 'reparatii-tv-langa-bucuresti/', 'reparatii-tv-ilfov/', 'reparatii-tv-giurgiu/', 'reparatii-tv-dambovita/', 'reparatii-tv-prahova/', 'reparatii-tv-ialomita/', 'reparatii-tv-calarasi/', 'reparatii-tv-teleorman/',
 'reparatii-soundbar/', 'reparatii-prin-curier/', 'cum-ajungeti-la-atelier/',
 'macbook-nu-porneste/', 'macbook-lichid-varsat/', 'inlocuire-baterie-macbook/',
 'inlocuire-display-macbook/', 'inlocuire-tastatura-macbook/', 'reparatii-placa-de-baza-macbook/', 'cum-alegi-service-macbook/',
 'preturi-macbook/', 'reparatii-macbook-oradea/', 'reparatii-macbook-arad/', 'recuperare-date-macbook/', 'rescriere-efi-macbook/', 'difuzoare-microfon-macbook/', 'flexgate-macbook-pro/',

 'greseli-service-tv/', 'mituri-reparatii-televizoare/', 'din-atelier-sony-kd-55xe8096-emmc/'];

export const GET: APIRoute = ({ site }) => {
  const base = (site ?? 'https://www.reparatiielectronice.ro').toString().replace(/\/$/, '');
  const urls = [
    ...statice.map(p => base + '/' + p),
    ...SECTOARE.map(s => base + '/reparatii-tv-sector-' + s.nr + '/'),
    ...BRANDURI.map(b => base + '/reparatii-tv-' + b.slug + '/'),
    ...ORASE_MAC.map(o => base + '/reparatii-macbook-' + o.slug + '/'),
    ...MACURI.map(m => base + '/reparatii-macbook/' + m.slug + '/'),
  ];
  const azi = new Date().toISOString().slice(0, 10);
  const xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls.map(u => '  <url><loc>' + u + '</loc><lastmod>' + azi + '</lastmod></url>').join('\n') + '\n</urlset>';
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
};
