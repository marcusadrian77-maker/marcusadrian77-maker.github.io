// Orașe din care primim console și controllere prin curier. Fiecare oraș are text propriu, cu alt unghi.
// Regulă: fără punct de lucru în oraș; clientul plătește curierul dus-întors; controllerul rămâne 150 lei.
export interface OrasConsole {
  slug: string; nume: string; din: string; judet: string; desc: string; lead: string;
  sectiuni: { h: string; p: string[]; lista?: string[] }[];
  zona: string; faq: { q: string; a: string }[]; cta: string;
}
export const ORASE_CONSOLE: OrasConsole[] = [
  {
    slug: 'cluj-napoca', nume: 'Cluj-Napoca', din: 'din Cluj', judet: 'Cluj',
    desc: 'PS5 sau manete defecte în Cluj-Napoca? Le trimiteți prin curier la atelierul din București: joystick TMR 150 lei, mufă HDMI 350–400 lei. Garanție 6 luni.',
    lead: 'Aveți două-trei manete cu drift prin casă sau un PS5 fără imagine? Le puneți într-un singur colet și le reparăm pe toate odată, în atelierul nostru din București.',
    sectiuni: [
      { h: 'Un colet, mai multe manete', p: [
        'La controllere, transportul e partea care schimbă socoteala. Reparația costă 150 de lei bucata, cu ambele joystick-uri <a href="/joystick-tmr-ps5/">TMR</a>, dar curierul îl plătiți o dată, fie că trimiteți una, fie că trimiteți patru.',
        'De aceea merită să întrebați colegii de apartament sau prietenii cu care jucați. Lipiți pe fiecare manetă o etichetă cu numele și cu defectul: stick stânga, buton X, nu se încarcă. Le verificăm separat și vă dăm prețul pentru fiecare.' ] },
      { h: 'Când să căutați întâi în Cluj', p: [
        'Dacă aveți nevoie de manetă chiar în seara asta, curierul nu e soluția. La fel pentru un simplu buton lipit, pe care îl rezolvă orice atelier bun din oraș.',
        'Are sens să trimiteți când vreți joystick magnetic în loc de unul obișnuit, când drift-ul a revenit după o reparație sau când vi s-a spus că placa consolei nu se mai poate repara.' ] },
    ],
    zona: 'Curierul ridică din Mănăștur, Mărăști, Gheorgheni, Zorilor și din restul orașului, din Florești și din județ: Turda, Câmpia Turzii, Dej, Gherla, Huedin.',
    faq: [
      { q: 'Aveți atelier în Cluj-Napoca?', a: 'Nu. Singurul nostru atelier pentru console este în București, Sector 6. Din Cluj primim aparatele numai prin curier.' },
      { q: 'Pot trimite mai multe manete în același colet?', a: 'Da. Plătiți transportul o singură dată, iar reparația costă 150 de lei pentru fiecare controller. Etichetați-le, ca să știm ce are fiecare.' },
      { q: 'Pot pune și consola în același colet cu manetele?', a: 'Da, dacă fiecare e învelită separat în folie cu bule. Manetele nu trebuie să se poată lovi de consolă.' } ],
    cta: 'Spuneți-ne câte manete aveți și ce face fiecare. Vă dăm totalul la telefon, înainte să chemați curierul.',
  },
  {
    slug: 'timisoara', nume: 'Timișoara', din: 'din Timișoara', judet: 'Timiș',
    desc: 'PS5 fără imagine în Timișoara? Înlocuim mufa HDMI cu 350–400 lei, prin curier la București. Verificări de făcut înainte de trimitere și garanție 6 luni.',
    lead: 'PS5-ul pornește, dar televizorul rămâne negru? De la Timișoara la București e drum lung, așa că întâi vă ajutăm să aflați, la telefon, dacă merită trimis.',
    sectiuni: [
      { h: 'Întâi excludem ce se rezolvă acasă', p: [
        'Un PS5 plimbat prin toată țara pentru un cablu defect e bani aruncați. Înainte de colet, faceți testele astea și spuneți-ne rezultatul:' ], lista: [
        'Consola legată la televizorul unui prieten, cu alt cablu HDMI. Apare imagine?',
        'O poză clară a mufei, făcută cu blițul și trimisă pe WhatsApp. Pinii îndoiți se văd de obicei din prima.',
        'Ce culoare are ledul după un minut de la pornire.' ] },
      { h: 'Dacă e mufa, cum decurge', p: [
        'Înlocuirea <a href="/reparatie-mufa-hdmi-ps5/">mufei HDMI la PS5</a> durează 2–3 ore pe masa de lucru, iar consola se curăță în aceeași lucrare. Restul timpului e drumul coletului, de regulă câte una-două zile lucrătoare pe sens.',
        'Dacă la verificare găsim că e afectat și circuitul video de pe placă, vă sunăm cu noul preț. Decideți atunci dacă mergem mai departe, iar diagnosticarea rămâne gratuită.' ] },
    ],
    zona: 'Expediați din orice cartier, din Dumbrăvița, Giroc sau Ghiroda și din restul județului: Lugoj, Jimbolia, Sânnicolau Mare, Buziaș, Deta, Făget, Recaș.',
    faq: [
      { q: 'Cât durează cu totul reparația unui PS5 trimis din Timișoara?', a: 'Socotiți aproximativ o săptămână: drumul în ambele sensuri, plus lucrarea. Schimbarea mufei HDMI ia 2–3 ore, dar consola intră în lucru în funcție de disponibilitate.' },
      { q: 'Există un service al vostru în Timișoara?', a: 'Nu, lucrăm într-un singur atelier, în București. Din Timișoara consola ajunge la noi prin curier.' },
      { q: 'Ce plătesc dacă nu accept reparația?', a: 'Doar transportul, dus și întors. Verificarea consolei este gratuită.' } ],
    cta: 'Trimiteți pe WhatsApp o poză cu mufa. De multe ori vedem din ea dacă trebuie schimbată.',
  },
  {
    slug: 'iasi', nume: 'Iași', din: 'din Iași', judet: 'Iași',
    desc: 'Manetă PS5 cu drift în Iași? O trimiteți prin curier și montăm joystick TMR la 150 lei. Primim și console PS5: mufă HDMI, curățare. Garanție 6 luni.',
    lead: 'Trimiteți doar maneta, consola rămâne acasă. Montăm joystick-uri TMR cu 150 de lei și v-o trimitem înapoi, gata calibrată.',
    sectiuni: [
      { h: 'Merită să trimiteți o singură manetă?', p: [
        'Faceți socoteala simplu: 150 de lei reparația, plus curierul la dus și la întors. Comparați suma cu prețul unui DualSense nou, din magazinul din care ați cumpăra.',
        'Diferența nu e doar în bani. O manetă nouă vine cu același tip de joystick, care se uzează la fel. După reparație aveți <a href="/joystick-tmr-ps5/">senzori magnetici TMR</a>, fără uzură prin contact. Dacă însă maneta are și bateria terminată, și carcasa spartă, vă spunem cinstit să o înlocuiți.' ] },
      { h: 'Cum împachetați un controller', p: [
        'Nu aveți nevoie de cutia originală. O cutie de pantofi e chiar prea mare.' ], lista: [
        'Înfășurați maneta în două straturi de folie cu bule, cu grijă la stick-uri.',
        'Puneți-o într-o cutie mică, umplută cu hârtie, ca să nu se miște.',
        'Adăugați un bilet: nume, telefon și ce stick are problema.',
        'Cablul e necesar doar dacă maneta nu se încarcă.' ] },
    ],
    zona: 'Primim colete din Tătărași, Copou, Nicolina, Păcurari, Podu Roș și din județ: Pașcani, Târgu Frumos, Hârlău, Podu Iloaiei.',
    faq: [
      { q: 'Se aplică manopera minimă de 200 de lei și la manete?', a: 'Nu. Controllerele sunt excepția: reparația costă 150 de lei și când vin prin curier. Minimul de 200 de lei, fără piese, e pentru console.' },
      { q: 'Trebuie să trimit și consola, ca să testați maneta?', a: 'Nu. Testăm și calibrăm controllerul în atelier, fără consola dumneavoastră.' },
      { q: 'Aveți punct de predare în Iași?', a: 'Nu avem. Coletul pleacă direct spre atelierul din București, cu firma de curierat pe care o alegeți.' } ],
    cta: 'Spuneți-ne modelul și care stick o ia razna. Vă dăm adresa și expediați azi.',
  },
  {
    slug: 'constanta', nume: 'Constanța', din: 'din Constanța', judet: 'Constanța',
    desc: 'Service PS5 pentru Constanța, prin curier: oxid pe contacte, mufă HDMI 350–400 lei, mentenanță 200 lei, manete cu joystick TMR 150 lei. Garanție 6 luni.',
    lead: 'Aerul umed și sărat de la mare nu e prieten cu electronica. Primim PS5-uri și manete din Constanța prin curier, le desfacem și curățăm oxidul înainte să facă rău.',
    sectiuni: [
      { h: 'Ce poate face umezeala unui PS5', p: [
        'Ventilatorul trage prin consolă aerul din cameră, cu tot ce e în el. Lângă mare, asta înseamnă și umezeală cu sare, care grăbește oxidarea contactelor metalice. Nu pățește orice consolă, dar riscul crește dacă stă lângă o fereastră deschisă sau într-o casă de vacanță neîncălzită iarna.',
        'Semnele apar pe rând: porturi USB care merg când și când, imagine care dispare, manetă care nu se mai încarcă. Prins devreme, oxidul se curăță. Lăsat, ajunge sub componente.' ] },
      { h: 'Când e bine să o vedem', p: [
        'Recomandăm <a href="/mentenanta-console-ps4-ps5-xbox/">mentenanța PS5</a> o dată la 12 luni, cu 200 de lei. Dacă stați aproape de plajă, nu depășiți intervalul ăsta. Când o desfacem, verificăm și mufele, nu doar praful.' ], lista: [
        'Consola udată cu apă de mare nu se mai pornește deloc. Scoateți-o din priză și sunați imediat.',
        'Dacă o închideți în casa de vacanță peste iarnă, mai bine o luați cu dumneavoastră.' ] },
    ],
    zona: 'Expediați din oraș, din Mamaia și din tot județul: Năvodari, Ovidiu, Medgidia, Mangalia, Cernavodă, Eforie, Techirghiol, Murfatlar, Hârșova.',
    faq: [
      { q: 'Se poate repara un PS5 cu oxid pe placă?', a: 'De multe ori da, dacă oxidul nu a ajuns sub circuitele mari. Îl curățăm, măsurăm și vă spunem prețul înainte să continuăm.' },
      { q: 'Pot aduce consola personal din Constanța?', a: 'Da, cu programare. Atelierul e în București, în Militari, Sector 6. Dacă drumul nu vă convine, folosiți curierul.' },
      { q: 'O manetă scăpată în nisip se mai repară?', a: 'De obicei da. Nu apăsați forțat butoanele și nu suflați în ea. Nisipul se scoate cu maneta desfăcută, iar joystick-urile zgâriate se înlocuiesc.' } ],
    cta: 'Povestiți-ne unde a stat consola și ce face acum. Vă spunem dacă trebuie grăbit.',
  },
  {
    slug: 'brasov', nume: 'Brașov', din: 'din Brașov', judet: 'Brașov',
    desc: 'PS5 zgomotos sau manetă cu drift în Brașov? Trimiteți prin curier la București: mentenanță 200 lei, joystick TMR 150 lei, mufă HDMI. Garanție 6 luni.',
    lead: 'PS5-ul sună ca un uscător de păr? Ni-l trimiteți din Brașov, îl desfacem, îl curățăm și îl testăm la cald, cu 200 de lei.',
    sectiuni: [
      { h: 'Iarna, coletul are nevoie de răbdare', p: [
        'O consolă care a stat o noapte în mașina curierului, la minus zece grade, face condens când intră în casă. Dacă o porniți imediat, apa ajunge pe placă sub tensiune.',
        'De aceea, când primiți coletul înapoi pe ger, lăsați-l închis câteva ore, apoi despachetați și porniți.' ] },
      { h: 'Ce primiți la mentenanță', p: [
        'Praful din radiator nu iese cu aspiratorul, de aceea consola se desface complet. Curățăm ventilatorul și lamelele, controlăm metalul lichid și îl refacem numai dacă s-a deplasat. La final o ținem în sarcină și urmărim temperatura.',
        'Dacă trimiteți consola pentru altă reparație, de exemplu un cititor de disc, curățarea e inclusă. Între timp, <a href="/ghid-folosire-ps5/">ghidul de folosire a PS5</a> vă arată ce puteți face singuri.' ] },
    ],
    zona: 'Ridicarea se face din Astra, Răcădău, Tractorul, Bartolomeu, dar și din Săcele, Codlea, Râșnov, Ghimbav, Zărnești, Predeal, Făgăraș, Victoria sau Rupea.',
    faq: [
      { q: 'Poate consola să înghețe pe drum?', a: 'Frigul în sine nu o strică, dacă e oprită. Problema e condensul de la încălzirea bruscă, așa că nu o porniți în primele ore după ce ajunge în casă.' },
      { q: 'Cât costă mentenanța unui PS5 trimis din Brașov?', a: '200 de lei, cât la atelier. Se adaugă transportul în ambele sensuri, pe care îl plătiți direct curierului.' },
      { q: 'Aveți service de console în Brașov?', a: 'Nu, atelierul este doar în București. Îl puteți vizita cu programare sau ne trimiteți consola prin curier.' } ],
    cta: 'Mentenanță PS5 cu 200 de lei. Sunați ca să stabilim când trimiteți coletul.',
  },
  {
    slug: 'craiova', nume: 'Craiova', din: 'din Craiova', judet: 'Dolj',
    desc: 'PS5 care nu pornește sau a fost deja desfăcut, în Craiova? Diagnosticare gratuită la București, prin curier. Placă de la 200 lei, manete 150 lei.',
    lead: 'Vi s-a spus că placa nu se mai repară? Trimiteți-ne consola din Craiova pentru o a doua părere. Diagnosticarea e gratuită.',
    sectiuni: [
      { h: 'A doua părere, pentru console refuzate', p: [
        'Un PS5 mort nu înseamnă automat placă de aruncat. Uneori e sursa, alteori o singură componentă în scurt. Diferența se vede cu aparatul de măsură, pe consola întreagă, nu din descriere.',
        'Reparația plăcii pornește de la 200 de lei, sursa costă 100–300 de lei, iar manopera minimă pentru consolele venite prin curier este de 200 de lei, fără piese. Pentru testele pe care le puteți face singuri, citiți <a href="/ps5-nu-porneste/">PS5 nu pornește</a>.' ] },
      { h: 'Dacă a mai umblat cineva la ea', p: [
        'Spuneți-ne din start. Nu refuzăm consola pentru asta, dar ne ajută să știm unde ne uităm.' ], lista: [
        'Puneți în colet, într-o punguță, toate șuruburile și piesele rămase.',
        'Nu trimiteți doar placa. Fără sursă, radiator și carcasă nu o putem testa.',
        'Dacă ați văzut picături argintii în jurul procesorului, e metal lichid. Nu o mai puneți în priză.',
        'Scrieți pe bilet ce s-a încercat și ce s-a schimbat după.' ] },
    ],
    zona: 'Coletele pot pleca din Craiovița Nouă, Rovine, Brazda lui Novac, Valea Roșie sau din județ: Băilești, Calafat, Filiași, Segarcea, Dăbuleni, Bechet.',
    faq: [
      { q: 'Ce se întâmplă dacă PS5-ul chiar nu se poate repara?', a: 'Vă spunem de ce și vi-l trimitem înapoi. Nu plătiți diagnosticarea, doar transportul.' },
      { q: 'Se pot recupera jocurile de pe un PS5 care nu mai pornește?', a: 'Dacă reparăm placa originală, datele rămân de regulă pe consolă. Memoria internă e lipită pe placă, așa că nu se poate muta pur și simplu în alt PS5.' },
      { q: 'Lucrați cu cineva din Craiova?', a: 'Nu avem punct de lucru sau partener pentru console în Craiova. Vorbiți direct cu atelierul din București.' } ],
    cta: 'Spuneți-ne ce vi s-a zis la celălalt service. Aflați la telefon dacă merită o a doua verificare.',
  },
];
