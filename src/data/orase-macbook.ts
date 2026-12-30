// Orașe pentru MacBook prin curier. Reguli: atelier doar în București; clientul plătește trimiterea,
// noi plătim returul după reparație; dacă refuză prețul, returul îl plătește clientul. Text propriu pe oraș.
export interface OrasMac {
  slug: string; nume: string; din: string; judet: string; desc: string; lead: string;
  sectiuni: { h: string; p: string[]; lista?: string[] }[];
  zona: string; faq: { q: string; a: string }[]; cta: string;
}
export const ORASE_MAC: OrasMac[] = [
  { slug: 'cluj-napoca', nume: 'Cluj-Napoca', din: 'din Cluj', judet: 'Cluj',
    desc: 'Service MacBook pentru Cluj-Napoca, prin curier: placă, ecran, baterie. Factură pe firmă, retur gratuit după reparație, diagnosticare gratuită.',
    lead: 'MacBook-ul de serviciu a cedat, iar pe el sunt proiecte neterminate? Îl trimiteți din Cluj, îl reparăm la nivel de componentă și returul îl plătim noi.',
    sectiuni: [
      { h: 'Pentru cine lucrează pe MacBook', p: [
        'La un laptop de programare sau design, aparatul costă, dar datele costă mai mult. La modelele din 2018 încoace, stocarea e criptată și legată de placă. Dacă primiți o ofertă de „placă nouă”, întrebați ce se întâmplă cu fișierele: de regulă, se pierd.',
        'Noi <a href="/reparatii-placa-de-baza-macbook/">reparăm placa existentă</a>, ca laptopul să pornească la fel cum l-ați lăsat. Spuneți-ne din primul telefon dacă aveți ceva nesalvat pe el.' ] },
      { h: 'Dacă laptopul e al firmei', p: ['Câteva lucruri de lămurit înainte de expediere:'], lista: [
        'Anunțați departamentul IT. Unele MacBook-uri sunt administrate de la distanță și trebuie să știe că aparatul pleacă.',
        'Trimiteți datele firmei odată cu descrierea defectului, ca factura să iasă corect.',
        'Pentru mai multe laptopuri, faceți o listă cu seria și problema fiecăruia.' ] } ],
    zona: 'Curierul preia din tot orașul, din Florești, Apahida sau Baciu și din județ: Turda, Dej, Gherla, Câmpia Turzii, Huedin.',
    faq: [
      { q: 'Emiteți factură pe firmă pentru un MacBook din Cluj?', a: 'Da, pentru piesă și manoperă. Se poate plăti și cu cardul.' },
      { q: 'Aveți punct de lucru în Cluj-Napoca?', a: 'Nu avem. Reparația se face numai în atelierul din București, iar laptopul călătorește prin curier.' },
      { q: 'Trebuie să vă dau parola?', a: 'Nu o puneți în colet. La multe reparații nu e nevoie de ea. Dacă pentru un test e necesar să intrăm în sistem, vă sunăm.' } ],
    cta: 'Spuneți-ne modelul și cât de urgent e. Stabilim la telefon ce se poate face și în cât timp.' },
  { slug: 'timisoara', nume: 'Timișoara', din: 'din Timișoara', judet: 'Timiș',
    desc: 'Ecran de MacBook negru, cu dungi sau spart, în Timișoara? Aflați ce are înainte să-l trimiteți. Display de la 780 lei, retur gratuit după reparație.',
    lead: 'Ecranul e cea mai scumpă piesă dintr-un MacBook, așa că merită să știți sigur că el e vinovat. Vă arătăm trei teste, apoi îl trimiteți din Timișoara, dacă mai e cazul.',
    sectiuni: [
      { h: 'Trei teste pentru un ecran care nu arată nimic', p: ['Durează cinci minute și vă pot scuti de câteva sute sau mii de lei.'], lista: [
        'Luminați ecranul din lateral cu telefonul. Dacă se ghicește imaginea, panoul merge și lipsește doar iluminarea.',
        'Conectați un televizor sau un monitor. Imaginea de acolo arată că placa funcționează.',
        'Mișcați ușor capacul. Dacă imaginea apare și dispare după unghi, bănuim <a href="/flexgate-macbook-pro/">cablul de display</a>.' ] },
      { h: 'Cât costă, în funcție de model', p: [
        'Un ecran pornește de la 780 de lei la MacBook Air 2013–2017, ajunge la 1.460 la Air M1 și la 2.800 la un Pro de 14 inch cu M1 Pro. La reparația iluminării sau a cablului nu plătiți un ecran nou, iar prețul vi-l spunem după diagnosticare.',
        'La un model Intel vechi, comparați suma cu valoarea laptopului. Vă spunem deschis când nu merită.' ] } ],
    zona: 'Se poate expedia din orice cartier, din Dumbrăvița, Giroc, Moșnița și din județ: Lugoj, Jimbolia, Sânnicolau Mare, Făget, Deta.',
    faq: [
      { q: 'Schimbați doar geamul spart de la MacBook?', a: 'De regulă nu. La modelele Retina, sticla, panoul și capacul vin ca un singur ansamblu, care se înlocuiește complet.' },
      { q: 'Se poate sparge și mai rău pe drum?', a: 'Da, dacă nu e protejat. Puneți o foaie de carton subțire între ecran și tastatură doar dacă are loc fără să forțați capacul, apoi folie cu bule în jurul laptopului închis.' },
      { q: 'Pot lăsa laptopul undeva în Timișoara?', a: 'Nu avem punct de predare. Curierul ales de dumneavoastră îl ridică de acasă sau de la birou.' } ],
    cta: 'Faceți testele, apoi trimiteți-ne pe WhatsApp o poză și codul modelului.' },
  { slug: 'iasi', nume: 'Iași', din: 'din Iași', judet: 'Iași',
    desc: 'Baterie de MacBook terminată sau umflată, în Iași? Preț pe model, de la 350 lei, prin curier la București. Retur gratuit după reparație, garanție 6 luni.',
    lead: 'MacBook-ul se închide la 30% sau ține o oră de curs? Bateria se schimbă cu 350–900 de lei, în funcție de model, iar drumul de întoarcere la Iași îl plătim noi.',
    sectiuni: [
      { h: 'Aflați singur starea bateriei', p: ['Totul se vede din sistem, fără să desfaceți nimic:'], lista: [
        'Țineți apăsată tasta Option și deschideți meniul Apple, apoi Informații sistem.',
        'La Alimentare, căutați numărul de cicluri. La modelele din ultimul deceniu, limita proiectată e de 1.000.',
        'Uitați-vă și la capacitatea maximă. Sub 80%, macOS recomandă de obicei service.' ] },
      { h: 'Când bateria nu mai pleacă prin poștă', p: [
        'Dacă trackpadul s-a ridicat, capacul nu se mai închide sau laptopul se clatină pe masă, bateria s-a umflat. <strong>Nu îl expediați și nu îl mai încărcați.</strong> Sunați-ne și căutăm o soluție locală sigură pentru scoaterea ei.',
        'Dacă e doar obosită, expediați laptopul liniștit, cu încărcarea pe la jumătate. Ce schimbăm și cum calibrăm găsiți la <a href="/inlocuire-baterie-macbook/">înlocuire baterie MacBook</a>.' ] },
      { h: 'Un MacBook vechi, pentru facultate', p: [
        'Un Air din 2017 cu baterie nouă de 350 de lei scrie referate și ține cursuri online fără probleme. În schimb, dacă pe lângă baterie are și ecranul crăpat, banii se duc mai bine pe altul. Întrebați-ne înainte.' ] } ],
    zona: 'Colete din Copou, Tătărași, Nicolina, Podu Roș, Păcurari și din județ, inclusiv Pașcani, Târgu Frumos, Hârlău și Podu Iloaiei.',
    faq: [
      { q: 'Cât costă o baterie la MacBook Air M1?', a: '500 de lei, cu montaj și garanție de 6 luni. La Air M2 și M3 de 13 inch costă 780 de lei.' },
      { q: 'Merită curierul doar pentru baterie?', a: 'Plătiți doar trimiterea, returul e al nostru. Comparați totuși cu o ofertă din Iași: la o baterie, un service local bun e o variantă corectă.' },
      { q: 'Se pierd datele când schimbați bateria?', a: 'Nu, nu umblăm la stocare. O copie de siguranță înainte de orice drum rămâne o idee bună.' } ],
    cta: 'Dați-ne codul modelului și numărul de cicluri. Vă spunem prețul pe loc.' },
  { slug: 'constanta', nume: 'Constanța', din: 'din Constanța', judet: 'Constanța',
    desc: 'Lichid vărsat pe MacBook, în Constanța? Ce faceți imediat și cum ajunge repede la București. Curățare placă de la 500 lei, retur gratuit după reparație.',
    lead: 'Cafea, apă de mare sau pahar răsturnat la terasă? Opriți MacBook-ul acum, apoi citiți ce urmează. Din Constanța poate ajunge la noi chiar mâine.',
    sectiuni: [
      { h: 'Ce faceți în primele zece minute', p: ['Apa cu sare conduce curentul și atacă metalul mult mai repede decât apa de la robinet. Regulile sunt aceleași, doar graba e alta.'], lista: [
        'Țineți apăsat butonul de pornire până se stinge. Nu mai verificați dacă merge.',
        'Deconectați încărcătorul și tot ce e legat la el.',
        'Întoarceți-l ca un cort, cu tastatura în jos, pe un prosop.',
        'Sunați-ne înainte să-l împachetați. Un laptop ud nu se închide într-un colet.' ] },
      { h: 'Curier sau drum cu mașina?', p: [
        'La lichid, fiecare zi contează. Dacă aveți drum la București, aduceți-l personal, cu un telefon înainte. Dacă nu, alegeți un serviciu cu livrare a doua zi.',
        'Curățarea plăcii pornește de la 500 de lei la modelele Intel și de la 600–1.000 de lei la cele cu procesor Apple. Pe larg, la <a href="/macbook-lichid-varsat/">lichid vărsat pe MacBook</a>.' ] } ],
    zona: 'Primim aparate din Constanța, Mamaia, Năvodari, Ovidiu, Medgidia, Mangalia, Eforie, Cernavodă și din restul județului.',
    faq: [
      { q: 'MacBook-ul a fost udat acum o lună și merge. Îl mai trimit?', a: 'Vă recomandăm o verificare. Urmele rămase pe placă pot coroda în continuare, iar defectul apare mai târziu.' },
      { q: 'Nisipul din tastatură se poate curăța?', a: 'De multe ori da. Nu apăsați tastele blocate și nu suflați cu spray, fiindcă îl împingeți sub mecanism.' },
      { q: 'Cât costă returul la Constanța?', a: 'După reparație, nimic, îl plătim noi. Dacă nu acceptați prețul, returul rămâne în sarcina dumneavoastră.' } ],
    cta: 'S-a udat azi? Nu trimiteți mesaj, sunați direct.' },
  { slug: 'brasov', nume: 'Brașov', din: 'din Brașov', judet: 'Brașov',
    desc: 'MacBook care nu se mai încarcă, în Brașov? Teste cu încărcătorul și cablul, apoi reparație port de la 250 lei, prin curier. Retur gratuit după reparație.',
    lead: 'Lucrați de la distanță, iar MacBook-ul nu se mai încarcă? Aflați în câteva minute dacă e cablul, portul sau placa. Dacă trebuie reparat, din Brașov plătiți doar trimiterea.',
    sectiuni: [
      { h: 'Eliminați pe rând: priză, cablu, port', p: ['Încărcătorul și cablul cedează mai des decât laptopul.'], lista: [
        'Alt cablu USB-C, capabil de încărcare, nu cel subțire de la un accesoriu.',
        'Celălalt port, dacă modelul are mai multe.',
        'La modelele cu MagSafe, încercați pe rând MagSafe și USB-C.',
        'O lanternă în port: scamele presate la fund opresc mufa să intre complet. Nu le scoateți cu ceva metalic.' ] },
      { h: 'Ce înseamnă rezultatul', p: [
        'Dacă merge pe un port și pe altul nu, portul se înlocuiește separat, cu 250–550 de lei. Dacă nu se încarcă pe niciunul și nici nu mai pornește, defectul e de obicei în circuitul de încărcare de pe <a href="/reparatii-placa-de-baza-macbook/">placa de bază</a>.',
        'La telefon ne ajută un singur detaliu: ce se întâmplă pe fiecare port, cu fiecare cablu.' ] },
      { h: 'Pe ger, fără grabă', p: ['Un laptop venit iarna cu mașina curierului trebuie lăsat câteva ore la căldură, închis în cutie. Pornit imediat, poate avea condens pe placă.' ] } ],
    zona: 'Coletele se pot ridica din Brașov, Ghimbav, Săcele, Codlea, Râșnov, Zărnești, Făgăraș, Predeal și Rupea.',
    faq: [
      { q: 'Trimit și încărcătorul?', a: 'Da, dacă problema e la încărcare. De multe ori vinovat e chiar el, iar atunci aflați fără să plătiți o reparație.' },
      { q: 'Cât stau fără laptop?', a: 'Un port se face de regulă în 24–48 de ore de la primire, o placă în 2–5 zile lucrătoare. Adăugați drumul coletului.' },
      { q: 'Aveți atelier de MacBook în Brașov?', a: 'Nu. Lucrăm doar în București, în Militari. Puteți veni și personal, cu programare.' } ],
    cta: 'Spuneți-ne ce a mers și ce nu la teste. De acolo pornim.' },
  { slug: 'craiova', nume: 'Craiova', din: 'din Craiova', judet: 'Dolj',
    desc: 'Ați primit la Craiova deviz de placă nouă pentru MacBook? A doua părere e gratuită. Reparație la microscop de la 720 lei, retur gratuit după reparație.',
    lead: '„Trebuie placă nouă” e un verdict scump. Înainte să-l acceptați, trimiteți MacBook-ul din Craiova la o verificare gratuită. Poate fi o singură componentă.',
    sectiuni: [
      { h: 'Cum comparați două devize', p: ['Cereți celuilalt service trei răspunsuri și puneți-le lângă ale noastre:'], lista: [
        'Ce anume e defect? „Placa” nu e un răspuns, „circuitul de încărcare” este.',
        'Placa se repară sau se înlocuiește? În al doilea caz, întrebați ce se întâmplă cu datele.',
        'Piesa e nouă, compatibilă sau recuperată? Și ce garanție are, în scris?' ] },
      { h: 'Ce facem noi diferit', p: [
        'Măsurăm placa și căutăm componenta defectă. Reparația pornește de la 720 de lei la Air-ul vechi, de la 1.000–1.400 la majoritatea modelelor Intel și de la 1.400–1.800 la cele cu procesor Apple.',
        'Uneori ajungem la aceeași concluzie ca primul service. Atunci v-o spunem, iar dumneavoastră știți că ați întrebat de două ori. Sfaturi de ales un atelier, inclusiv altul decât al nostru, găsiți la <a href="/cum-alegi-service-macbook/">cum alegeți un service MacBook</a>.' ] } ],
    zona: 'Expediați din oraș sau din județ: Băilești, Calafat, Filiași, Segarcea, Dăbuleni, Bechet, Podari.',
    faq: [
      { q: 'Primiți un MacBook deja desfăcut de alt service?', a: 'Da, dacă e întreg. Puneți șuruburile și piesele rămase într-o punguță și spuneți-ne ce s-a încercat.' },
      { q: 'Cât mă costă dacă nu se poate repara?', a: 'Diagnosticarea e gratuită. Plătiți transportul în ambele sensuri, fiindcă returul gratuit e valabil doar după o reparație.' },
      { q: 'Unde se face reparația pentru clienții din Craiova?', a: 'În atelierul nostru din București, Sector 6. În Craiova nu avem sediu.' } ],
    cta: 'Citiți-ne devizul primit. Vă spunem la telefon dacă sună rezonabil.' },
  { slug: 'sibiu', nume: 'Sibiu', din: 'din Sibiu', judet: 'Sibiu',
    desc: 'Taste blocate sau dublate la MacBook, în Sibiu? Curățare sau tastatură nouă, de la 300 lei, prin curier la București. Retur gratuit după reparație.',
    lead: 'O tastă care scrie de două ori sau nu mai răspunde nu înseamnă mereu tastatură nouă. Trimiteți MacBook-ul din Sibiu și vedem întâi dacă se poate curăța.',
    sectiuni: [
      { h: 'Ce tastatură aveți', p: ['Anul spune aproape tot:'], lista: [
        '<strong>2016–2019, cursă foarte scurtă:</strong> Butterfly, sensibilă la praf. O parte dintre taste se recuperează prin curățare.',
        '<strong>Din 2019–2020 încoace:</strong> Magic Keyboard, mult mai rezistentă. Când cedează, de obicei a fost lichid.',
        '<strong>Air 2013–2017:</strong> tastatura clasică, cea mai ieftină de înlocuit, 300 de lei.' ] },
      { h: 'De ce costă atât o tastatură', p: [
        'La MacBook, tastatura e fixată în carcasa superioară cu zeci de nituri sau șuruburi mici. Ca să ajungem la ea, scoatem placa, bateria și difuzoarele. De aici prețul de 680–710 lei la majoritatea modelelor. Etapele lucrării sunt la <a href="/inlocuire-tastatura-macbook/">înlocuire tastatură MacBook</a>.',
        'Până ajunge la noi, o tastatură USB obișnuită vă scoate din încurcătură. Dacă o tastă apasă singură, legați-o și testați: dacă problema dispare cu tastatura internă dezactivată, vinovata e clară.' ] } ],
    zona: 'Ridicarea se face din Sibiu, Șelimbăr, Cisnădie și din județ: Mediaș, Avrig, Agnita, Tălmaciu, Copșa Mică.',
    faq: [
      { q: 'Se poate schimba o singură tastă?', a: 'Uneori, dacă s-a rupt doar capacul sau clema și găsim piesa potrivită. Dacă nu mai face contact dedesubt, se înlocuiește tastatura.' },
      { q: 'Primesc aceeași așezare a tastelor?', a: 'Spuneți-ne ce aveți acum, US sau internațională, și o căutăm pe aceea. Dacă nu se găsește, vă întrebăm înainte.' },
      { q: 'Reparați MacBook-uri direct în Sibiu?', a: 'Nu, doar la București. Din Sibiu ajung prin curier, iar după reparație returul e plătit de noi.' } ],
    cta: 'Trimiteți-ne anul modelului și tastele cu probleme. Vă spunem dacă are șanse la curățare.' },
];
