// Orașe din care primim console și controllere prin curier. Fiecare oraș are text propriu, cu alt unghi.
// Regulă: fără punct de lucru în oraș; clientul plătește curierul dus-întors; controllerul rămâne 150 lei.
export interface OrasConsole {
  slug: string; nume: string; din: string; judet: string; desc: string; lead: string;
  sectiuni: { h: string; p: string[]; lista?: string[] }[];
  zona: string; faq: { q: string; a: string }[]; cta: string; pret?: string[];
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
  {
    "slug": "oradea",
    "nume": "Oradea",
    "din": "din Oradea",
    "judet": "Bihor",
    "desc": "PS5 care nu citește discul, în Oradea? Îl primim prin curier și reparăm cititorul. Mufă HDMI 350–400 lei. Manete TMR 150 lei. Garanție 6 luni.",
    "lead": "Discul intră, consola bâzâie și apoi îl scuipă afară? Primim PS5-uri din Oradea cu cititorul defect, îl reparăm și verificăm că rulează jocurile de pe disc.",
    "sectiuni": [
      {
        "h": "Disc murdar sau cititor defect?",
        "p": [
          "Încercați trei discuri diferite, dintre care unul nou. Dacă doar unul nu merge, problema e pe disc. Dacă nu merge niciunul, iar consola afișează CE-100005-6, cititorul are nevoie de service.",
          "Alte semne: discul nu e tras înăuntru, se aude un scrâșnet sau PS5 îl scoate singur după câteva secunde."
        ]
      },
      {
        "h": "De ce trimiteți consola, nu doar cititorul",
        "p": [
          "La PS5 original, cititorul e asociat electronic cu placa. Unul luat din altă consolă nu citește jocurile, chiar dacă arată la fel. Avem nevoie de consola completă, cu cititorul ei.",
          "Până o trimiteți, jocurile cumpărate digital merg în continuare. Nu scoateți un disc blocat cu cleștele: rolele de cauciuc se rup ușor."
        ]
      }
    ],
    "zona": "Expediați din Rogerius, Nufărul, Ioșia, Velența sau din județ: Salonta, Marghita, Beiuș, Aleșd, Valea lui Mihai, Săcueni, Ștei.",
    "faq": [
      {
        "q": "Returul e gratuit și la console, ca la MacBook?",
        "a": "Nu. Returul gratuit pentru Oradea e valabil doar la MacBook, după reparație. La console și manete plătiți curierul în ambele sensuri."
      },
      {
        "q": "Pot trimite PS5-ul cu discul blocat în el?",
        "a": "Da, dar spuneți-ne la telefon și scrieți pe bilet. Nu porniți consola între timp, ca să nu se zgârie discul."
      },
      {
        "q": "Aveți punct de lucru în Oradea?",
        "a": "Nu. Toate consolele se repară în atelierul din București."
      }
    ],
    "cta": "Spuneți-ne ce face când introduceți discul. Vă dăm un preț orientativ pe loc.",
    "pret": [
      "Cititor de disc PS5",
      "de la 200 lei"
    ]
  },
  {
    "slug": "targu-mures",
    "nume": "Târgu Mureș",
    "din": "din Târgu Mureș",
    "judet": "Mureș",
    "desc": "Suc sau apă vărsată pe PS5, în Târgu Mureș? Ce faceți în primele minute și cum trimiteți consola prin curier. Curățare de la 200 lei, garanție 6 luni.",
    "lead": "S-a vărsat ceva pe PS5 sau pe manetă? Nu o porniți ca să vedeți dacă mai merge. Citiți pașii de mai jos, apoi ne sunați.",
    "sectiuni": [
      {
        "h": "Primele minute contează",
        "p": [
          "Lichidul singur strică puțin. Lichidul cu tensiune pe placă strică mult."
        ],
        "lista": [
          "Scoateți cablul din priză, chiar dacă ecranul încă merge.",
          "Ștergeți ce e la suprafață și lăsați consola cu fantele în jos, pe un prosop.",
          "Nu folosiți uscător de păr și nu o puneți în orez.",
          "Notați ce s-a vărsat. Sucul și berea lasă zahăr, care e mai greu de scos decât apa."
        ]
      },
      {
        "h": "Cât puteți aștepta",
        "p": [
          "Puțin. Coroziunea începe în câteva zile și continuă și după ce consola pare uscată. De aceea unele PS5-uri merg o săptămână, apoi mor. Expediați după ce s-a scurs bine, nu udă în cutie.",
          "La noi se desface complet, se curăță placa și se măsoară circuitele. Curățarea pornește de la 200 de lei prin curier. Dacă sunt componente de schimbat, aflați prețul înainte."
        ]
      }
    ],
    "zona": "Primim colete din Tudor, Dâmbu Pietros, Unirii și din județ: Reghin, Sighișoara, Târnăveni, Luduș, Sovata, Iernut.",
    "faq": [
      {
        "q": "O manetă udată se mai repară?",
        "a": "De multe ori da. Scoateți-o de la încărcat, nu apăsați butoanele și trimiteți-o cât mai repede. Prețul îl aflați după verificare."
      },
      {
        "q": "PS5-ul a fost udat, dar funcționează. Îl mai trimit?",
        "a": "Noi am recomanda o verificare. Urmele rămase sub componente pot face scurt mai târziu, când reparația e mai scumpă."
      },
      {
        "q": "Se poate repara direct în Târgu Mureș?",
        "a": "Nu avem atelier acolo. Dacă găsiți local un service care curăță placa în aceeași zi, la lichid e o variantă bună, fiindcă timpul contează."
      }
    ],
    "cta": "Spuneți-ne ce s-a vărsat și când. Vă ghidăm la telefon, gratuit.",
    "pret": [
      "Curățare după lichid vărsat",
      "de la 200 lei"
    ]
  },
  {
    "slug": "galati",
    "nume": "Galați",
    "din": "din Galați",
    "judet": "Galați",
    "desc": "PS5 blocat în Safe Mode, în Galați? Ce încercați acasă înainte să-l trimiteți prin curier la București. Manete TMR 150 lei, HDMI 350–400 lei.",
    "lead": "PS5-ul cere mereu actualizare sau se întoarce în Safe Mode? O parte dintre cazuri se rezolvă acasă, cu un stick USB. Pentru celelalte, trimiteți consola din Galați prin curier.",
    "sectiuni": [
      {
        "h": "Încercați întâi, în ordinea asta",
        "p": [
          "Safe Mode nu înseamnă consolă moartă. Dacă ajungeți în meniul lui, PS5-ul pornește."
        ],
        "lista": [
          "Legați maneta prin cablu USB. În Safe Mode nu merge fără fir.",
          "Alegeți repornirea normală, apoi actualizarea software-ului.",
          "Încercați opțiunea care golește memoria cache și reface baza de date. Nu șterge jocurile.",
          "Lăsați resetarea completă la urmă. Aceea șterge tot de pe consolă."
        ]
      },
      {
        "h": "Când nu mai e software",
        "p": [
          "Dacă actualizarea se oprește mereu la același procent sau consola nu își mai vede memoria internă, resetarea nu ajută. Problema e pe placă, iar acolo se măsoară, nu se reinstalează.",
          "Spuneți-ne la ce pas s-a blocat și ce cod a apărut. Din atât ne dăm seama de multe ori dacă merită trimisă."
        ]
      }
    ],
    "zona": "Coletul poate pleca din Țiglina, Mazepa, din restul orașului sau din Tecuci, Târgu Bujor și Berești.",
    "faq": [
      {
        "q": "Pot lăsa consola undeva în Galați?",
        "a": "Nu. La Galați lucrăm doar cu televizoare. Consolele și manetele ajung direct la București, prin curier."
      },
      {
        "q": "Pierd jocurile dacă resetați consola?",
        "a": "Resetarea completă șterge datele, așa că nu o facem fără acordul dumneavoastră. Jocurile digitale se descarcă din nou din cont."
      },
      {
        "q": "Cât costă repararea sistemului la PS5?",
        "a": "Lucrarea pornește de la 200 de lei, care e și manopera minimă pentru consolele venite prin curier."
      }
    ],
    "cta": "Citiți-ne codul de eroare de pe ecran. Vă spunem ce mai puteți încerca.",
    "pret": [
      "Refacere sistem PS5",
      "de la 200 lei"
    ]
  },
  {
    "slug": "sibiu",
    "nume": "Sibiu",
    "din": "din Sibiu",
    "judet": "Sibiu",
    "desc": "Service PS5 pentru Sibiu, prin curier: ce merită trimis și ce faceți singuri, cum e montarea unui SSD. Mufă HDMI 350–400 lei, manete TMR 150 lei.",
    "lead": "Nu orice problemă de PS5 merită un drum la București. Vă spunem ce puteți face singuri la Sibiu și ce e bine să ne trimiteți.",
    "sectiuni": [
      {
        "h": "Ce puteți face fără noi",
        "p": [
          "Dacă nu mai aveți loc de jocuri, nu trimiteți consola. PS5 are un locaș pentru un al doilea SSD, iar Sony permite montarea lui de către utilizator."
        ],
        "lista": [
          "Cumpărați un SSD M.2 NVMe, PCIe Gen4, cu radiator inclus.",
          "Scoateți capacul lateral, deschideți locașul, montați SSD-ul și șurubul.",
          "Porniți consola și acceptați formatarea."
        ]
      },
      {
        "h": "Ce merită trimis",
        "p": [
          "Tot ce cere lipire sau acces sub radiator: <a href=\"/reparatie-mufa-hdmi-ps5/\">mufa HDMI</a>, <a href=\"/joystick-tmr-ps5/\">joystick-urile</a>, sursa, metalul lichid. Acolo o greșeală costă mai mult decât reparația.",
          "Dacă după montarea SSD-ului consola nu mai pornește, scoateți-l și încercați din nou. Dacă tot nu pornește, sunați-ne."
        ]
      }
    ],
    "zona": "Ridicarea se face din Vasile Aaron, Hipodrom, Ștrand și din județ: Mediaș, Cisnădie, Avrig, Agnita, Tălmaciu, Dumbrăveni.",
    "faq": [
      {
        "q": "Montați voi SSD-ul, dacă trimit consola pentru altceva?",
        "a": "Da. Puneți SSD-ul în colet și spuneți-ne dinainte. Prețul îl stabilim la telefon, odată cu cealaltă reparație."
      },
      {
        "q": "Se strică garanția Sony dacă montez un SSD?",
        "a": "Montarea în locașul dedicat e prevăzută în instrucțiunile Sony. E altceva decât desfacerea consolei până la placă."
      },
      {
        "q": "Aveți colaboratori în Sibiu?",
        "a": "Nu pentru console. Le reparăm doar în atelierul din Militari, București."
      }
    ],
    "cta": "Spuneți-ne ce vă supără la consolă. Dacă se rezolvă acasă, vă explicăm cum."
  },
  {
    "slug": "ploiesti",
    "nume": "Ploiești",
    "din": "din Ploiești",
    "judet": "Prahova",
    "desc": "Manetă sau PS5 defect în Ploiești? Veniți la București cu programare sau trimiteți prin curier. Joystick TMR 150 lei și mufă HDMI, în 2–3 ore.",
    "lead": "De la Ploiești aveți două variante: curierul sau o vizită cu programare. Maneta și mufa HDMI durează 2–3 ore fiecare, deci se poate rezolva într-o singură zi, dacă avem loc.",
    "sectiuni": [
      {
        "h": "Curier sau mașină?",
        "p": [
          "Pentru o manetă, curierul e de obicei mai ieftin decât combustibilul. Pentru o consolă, depinde de cât vă grăbiți."
        ],
        "lista": [
          "<strong>Veniți personal</strong> dacă vreți consola înapoi în aceeași zi. Sunați înainte, ca să vă păstrăm interval.",
          "<strong>Trimiteți prin curier</strong> dacă nu aveți drum la București în perioada asta.",
          "<strong>Combinați</strong>: o aduceți dumneavoastră, iar noi o trimitem înapoi prin curier, pe cheltuiala dumneavoastră."
        ]
      },
      {
        "h": "Cum folosiți cele 2–3 ore",
        "p": [
          "Atelierul e în Militari, aproape de metrou Gorjului. Puteți pleca prin oraș și vă sunăm când e gata. Drumul și parcarea sunt descrise la <a href=\"/cum-ajungeti-la-atelier/\">cum ajungeți la atelier</a>.",
          "Dacă lucrați în București, lăsați aparatul înainte de serviciu și îl luați la plecare. La consolele aduse personal nu se aplică manopera minimă de la curier."
        ]
      }
    ],
    "zona": "Primim aparate din tot orașul și din județ: Câmpina, Băicoi, Mizil, Vălenii de Munte, Breaza, Comarnic, Sinaia, Bușteni, Urlați.",
    "faq": [
      {
        "q": "Pot veni din Ploiești fără programare?",
        "a": "Mai bine nu. Dacă suntem ocupați, așteptați degeaba. Un telefon înainte vă garantează că vă putem primi."
      },
      {
        "q": "Dacă aduc eu consola, se schimbă prețul?",
        "a": "Reparația costă la fel, dar nu plătiți curier și nu există manoperă minimă de 200 de lei."
      },
      {
        "q": "Veniți voi la Ploiești pentru PS5?",
        "a": "Nu. La domiciliu reparăm doar televizoare. Consolele se lucrează în atelier."
      }
    ],
    "cta": "Alegeți ziua și sunați-ne. Vă spunem la ce oră putem începe."
  },
  {
    "slug": "pitesti",
    "nume": "Pitești",
    "din": "din Pitești",
    "judet": "Argeș",
    "desc": "Ați cumpărat un PS5 la mâna a doua în Pitești? Ce verificați și ce reparăm la București, prin curier sau cu programare. Diagnosticare gratuită.",
    "lead": "Vă uitați la un PS5 second-hand sau tocmai ați luat unul cu probleme? Vă arătăm ce să verificați, iar dacă ceva e defect, îl reparăm la București.",
    "sectiuni": [
      {
        "h": "Verificarea unui PS5 second-hand, în zece minute",
        "p": [
          "Cereți vânzătorului să pornească el consola. Dacă refuză, e și ăsta un răspuns."
        ],
        "lista": [
          "Mișcați ușor cablul HDMI. Imaginea nu trebuie să clipească.",
          "Introduceți un disc, dacă modelul are cititor.",
          "Lăsați un joc pornit cinci minute și ascultați ventilatorul.",
          "Testați ambele stick-uri și încărcarea manetei.",
          "Intrați cu contul dumneavoastră în PlayStation Network, ca să vedeți că nu e blocată consola."
        ]
      },
      {
        "h": "Dacă ați descoperit prea târziu",
        "p": [
          "Trimiteți-o la o diagnosticare. E gratuită, iar rezultatul vă ajută să decideți: o reparați, o returnați sau negociați cu vânzătorul.",
          "Noi vă spunem ce e defect și cât costă reparația. Nu întocmim documente de constatare pentru asigurări sau litigii."
        ]
      }
    ],
    "zona": "Din Trivale, Găvana, Prundu și din județ, cu orice curier: Mioveni, Câmpulung, Curtea de Argeș, Topoloveni, Costești, Ștefănești.",
    "faq": [
      {
        "q": "Pot aduce consola din Pitești fără curier?",
        "a": "Da, cu programare. Autostrada A1 vă aduce chiar în vestul Bucureștiului, aproape de atelierul din Militari."
      },
      {
        "q": "Verificați un PS5 înainte să-l cumpăr?",
        "a": "Dacă vânzătorul acceptă să-l aduceți la noi, îl verificăm gratuit, cu programare."
      },
      {
        "q": "O consolă blocată de Sony se poate debloca?",
        "a": "Nu, și nu facem asta. Blocarea o decide Sony, nu se repară în service."
      }
    ],
    "cta": "Descrieți-ne ce ați observat la consolă. Vă spunem dacă e un defect ieftin sau unul serios."
  },
  {
    "slug": "arad",
    "nume": "Arad",
    "din": "din Arad",
    "judet": "Arad",
    "desc": "PS5 mort după furtună sau pană de curent, în Arad? Verificăm sursa și placa la București, prin curier. Reparație sursă de la 200 lei, garanție 6 luni.",
    "lead": "A picat curentul, a revenit cu un pocnet și PS5-ul nu mai dă niciun semn? De multe ori cedează doar sursa. Trimiteți consola din Arad și măsurăm înainte să tragem concluzii.",
    "sectiuni": [
      {
        "h": "Ce se strică la o supratensiune",
        "p": [
          "Șocul poate intra pe două căi. Prin priză, lovește întâi sursa, care uneori se sacrifică și salvează restul. Prin cablul HDMI, venind dinspre televizor, ajunge direct la circuitul video.",
          "De aceea contează ce era conectat atunci. Dacă a murit și televizorul, spuneți-ne."
        ]
      },
      {
        "h": "Înainte să o împachetați",
        "p": [
          "Verificați lucrurile simple:"
        ],
        "lista": [
          "altă priză, direct în perete, fără prelungitor;",
          "alt cablu de alimentare, de același tip;",
          "zece minute scoasă din priză, apoi o nouă încercare."
        ]
      },
      {
        "h": "Cât poate costa",
        "p": [
          "Prin curier, reparația sursei pornește de la 200 de lei. Dacă e atinsă și placa, vă spunem prețul după măsurători. Mai multe semne găsiți la <a href=\"/ps5-nu-porneste/\">PS5 nu pornește</a>."
        ]
      }
    ],
    "zona": "Expediați din Micălaca, Grădiște, Aurel Vlaicu sau din județ: Ineu, Lipova, Pecica, Sântana, Nădlac, Curtici, Chișineu-Criș.",
    "faq": [
      {
        "q": "Plătiți voi returul la Arad?",
        "a": "Doar la MacBook, după reparație. La PS5 și la manete, transportul îl plătiți dumneavoastră în ambele sensuri."
      },
      {
        "q": "Îmi dați o hârtie pentru asigurare?",
        "a": "Nu eliberăm documente de constatare pentru asigurători. Primiți factură și garanție pentru reparație."
      },
      {
        "q": "Cum evit să se repete?",
        "a": "Un prelungitor cu protecție la supratensiune ajută, dar pe furtună cel mai sigur e să scoateți din priză și consola, și televizorul."
      }
    ],
    "cta": "Spuneți-ne ce era în priză când s-a întâmplat. E primul lucru pe care îl vom întreba.",
    "pret": [
      "Sursă de alimentare PS5",
      "de la 200 lei"
    ]
  },
  {
    "slug": "bacau",
    "nume": "Bacău",
    "din": "din Bacău",
    "judet": "Bacău",
    "desc": "PS5 zgomotos în Bacău? Aflați după sunet dacă e praf, ventilator sau disc, apoi trimiteți-l prin curier. Mentenanță 200 lei, manete TMR 150 lei.",
    "lead": "Fiecare zgomot spune altceva. Ascultați consola un minut și vedeți mai jos dacă are nevoie de curățare, de un ventilator sau de nimic.",
    "sectiuni": [
      {
        "h": "Ce zgomot face PS5-ul?",
        "p": [
          "Apropiați urechea de spatele consolei, întâi în meniu, apoi într-un joc."
        ],
        "lista": [
          "<strong>Vâjâit puternic și în meniu:</strong> radiatorul e plin de praf. Se rezolvă la mentenanță.",
          "<strong>Țăcănit ritmic:</strong> ceva atinge paletele, de obicei un fir sau o etichetă desprinsă.",
          "<strong>Huruit care crește cu turația:</strong> rulmentul ventilatorului e uzat și se schimbă ventilatorul.",
          "<strong>Țiuit subțire, doar în jocuri grele:</strong> vibrația bobinelor. E enervant, dar nu e defect.",
          "<strong>Hârâit la pornire, cu disc înăuntru:</strong> vine de la cititor. Scoateți discul și ascultați din nou."
        ]
      },
      {
        "h": "Trimiteți-ne sunetul, nu consola",
        "p": [
          "Filmați 20 de secunde cu telefonul și trimiteți pe WhatsApp. Dacă e doar țiuitul bobinelor, vă scutim de drum. Dacă e praf, <a href=\"/mentenanta-console-ps4-ps5-xbox/\">mentenanța completă</a> costă 200 de lei."
        ]
      }
    ],
    "zona": "Primim console din Bacău și din tot județul: Onești, Moinești, Comănești, Buhuși, Dărmănești, Târgu Ocna, Slănic-Moldova.",
    "faq": [
      {
        "q": "Pot sufla eu praful cu un compresor?",
        "a": "Nu. Jetul puternic învârte ventilatorul peste turația normală și împinge praful mai adânc. Aspirați ușor fantele, cu consola scoasă din priză."
      },
      {
        "q": "Cât stă consola la voi pentru curățare?",
        "a": "De regulă 24–48 de ore, plus transportul. Dacă trebuie schimbat ventilatorul, vă spunem termenul la telefon."
      },
      {
        "q": "Aveți atelier în Bacău?",
        "a": "Nu avem. Consolele din județ ajung la București prin curier."
      }
    ],
    "cta": "Trimiteți filmarea pe WhatsApp și vă spunem ce auziți, de fapt."
  },
  {
    "slug": "braila",
    "nume": "Brăila",
    "din": "din Brăila",
    "judet": "Brăila",
    "desc": "Aveți pisică, câine sau fumați lângă PS5? Curățare completă pentru console din Brăila, prin curier: 200 lei. Manete TMR 150 lei, garanție 6 luni.",
    "lead": "Părul de animale și fumul de țigară înfundă un PS5 mult mai repede decât praful obișnuit. Îl trimiteți din Brăila și îl curățăm până la radiator.",
    "sectiuni": [
      {
        "h": "De ce contează cine mai stă în cameră",
        "p": [
          "Părul se încâlcește în ventilator și formează un filtru dens în fața radiatorului. Fumul lasă o peliculă lipicioasă, de care se prinde apoi tot praful. Cu un aspirator nu mai iese.",
          "Într-o casă cu animale, un an între curățări poate fi prea mult. Luați-vă după ventilator: când îl auziți din meniu, e momentul."
        ]
      },
      {
        "h": "Obiceiuri care chiar ajută",
        "p": [
          "Nu trebuie să alegeți între pisică și consolă."
        ],
        "lista": [
          "Ridicați PS5-ul de pe podea, la cel puțin o jumătate de metru. Părul se adună jos.",
          "Aspirați fantele la două-trei săptămâni, nu la două luni.",
          "Nu lăsați pisica să doarmă pe ea. E caldă, dar îi acoperă ieșirea aerului.",
          "Fumați în altă cameră decât cea cu consola."
        ]
      }
    ],
    "zona": "Coletele vin din Brăila și din Ianca, Însurăței, Făurei și din comunele județului.",
    "faq": [
      {
        "q": "Mirosul de țigară dispare după curățare?",
        "a": "Scade mult, dar nu promitem că dispare de tot. Plasticul îl reține."
      },
      {
        "q": "Refuzați console foarte murdare?",
        "a": "Nu. Spuneți-ne doar dacă au fost insecte în ea, ca s-o despachetăm separat."
      },
      {
        "q": "Curățați și manetele?",
        "a": "Da, le puteți pune în același colet. Prețul îl stabilim în funcție de ce au, iar joystick-urile noi TMR costă 150 de lei."
      }
    ],
    "cta": "Mentenanță completă PS5: 200 de lei. Sunați înainte să expediați."
  },
  {
    "slug": "baia-mare",
    "nume": "Baia Mare",
    "din": "din Baia Mare",
    "judet": "Maramureș",
    "desc": "Maneta PS5 nu se mai încarcă, în Baia Mare? Cablu, port sau baterie: cum aflați și cum o trimiteți prin curier. Joystick TMR 150 lei, garanție 6 luni.",
    "lead": "Maneta ține o oră sau nu se mai încarcă deloc? Aflați acasă dacă e cablul, portul sau bateria. Dacă nu e cablul, ne-o trimiteți din Baia Mare.",
    "sectiuni": [
      {
        "h": "Cablu, port sau baterie?",
        "p": [
          "Multe cabluri USB-C ieftine doar alimentează și nu transmit date. Începeți cu alt cablu."
        ],
        "lista": [
          "<strong>Se încarcă doar dacă țineți cablul înclinat:</strong> portul USB-C e slăbit.",
          "<strong>Se încarcă până la capăt, dar moare repede:</strong> bateria e îmbătrânită.",
          "<strong>Lumina portocalie nu apare cu niciun cablu:</strong> port sau circuit de încărcare.",
          "<strong>Merge prin cablu, dar nu fără fir:</strong> apăsați 5 secunde butonul mic de reset din spate, apoi conectați-o din nou."
        ]
      },
      {
        "h": "Un singur drum, mai multe reparații",
        "p": [
          "Dacă tot deschidem maneta pentru port sau baterie, gândiți-vă și la stick-uri. Când au început să scape, le schimbăm în aceeași lucrare cu <a href=\"/joystick-tmr-ps5/\">module TMR</a> și nu mai plătiți curierul a doua oară.",
          "Nu expediați o manetă cu bateria umflată, la care carcasa s-a desfăcut singură. Sunați-ne întâi."
        ]
      }
    ],
    "zona": "Primim din Baia Mare, Baia Sprie, Tăuții-Măgherăuș și din județ: Sighetu Marmației, Borșa, Vișeu de Sus, Târgu Lăpuș, Seini.",
    "faq": [
      {
        "q": "Schimbați doar portul de încărcare?",
        "a": "Da. Portul se lipește pe placă și se înlocuiește separat, fără să schimbați maneta. Prețul îl aflați la telefon, după ce ne spuneți simptomele."
      },
      {
        "q": "Reparați și manete PS4 sau Xbox din Baia Mare?",
        "a": "Da, prin același curier. Detaliile sunt la <a href=\"/reparatii-controllere-ps4-ps5-xbox/\">reparații controllere</a>."
      },
      {
        "q": "Câte zile rămân fără manetă?",
        "a": "Reparația în sine durează 2–3 ore, în funcție de disponibilitate. Cu drumul dus-întors, socotiți cam o săptămână."
      }
    ],
    "cta": "Încercați alt cablu, apoi sunați-ne cu rezultatul."
  },
  {
    "slug": "suceava",
    "nume": "Suceava",
    "din": "din Suceava",
    "judet": "Suceava",
    "desc": "Sală de jocuri, pensiune sau cafenea cu PS5 în Suceava? Reparăm loturi de console și manete prin curier, cu factură. Manetă TMR 150 lei.",
    "lead": "Aveți mai multe PS5-uri într-o sală de jocuri, o cafenea sau o pensiune? Le trimiteți în lot, cu listă, și primiți factură pe firmă. Primim la fel de bine și o singură consolă de acasă.",
    "sectiuni": [
      {
        "h": "Manetele din locuri publice se uzează altfel",
        "p": [
          "O manetă folosită zece ore pe zi, de zeci de mâini, face drift în câteva luni. Dacă puneți de fiecare dată același tip de joystick, plătiți aceeași reparație la nesfârșit. Aici <a href=\"/joystick-tmr-ps5/\">senzorii magnetici TMR</a> se justifică cel mai repede.",
          "Costul e de 150 de lei pe manetă, iar transportul unui lot se împarte la toate."
        ]
      },
      {
        "h": "Cum trimiteți un lot",
        "p": [
          "Ca să nu rămâneți fără console într-un weekend plin:"
        ],
        "lista": [
          "Numerotați aparatele și notați defectul fiecăruia.",
          "Trimiteți în două tranșe, nu tot deodată.",
          "Alegeți începutul săptămânii.",
          "Dați-ne datele firmei pentru factură."
        ]
      },
      {
        "h": "Mentenanță programată",
        "p": [
          "La o consolă care merge zilnic, 12 luni sunt limita, nu ținta. Programați <a href=\"/mentenanta-console-ps4-ps5-xbox/\">curățarea</a> în extrasezon, câte două-trei odată."
        ]
      }
    ],
    "zona": "Expediați din municipiu sau din Rădăuți, Fălticeni, Câmpulung Moldovenesc, Vatra Dornei, Gura Humorului, Siret.",
    "faq": [
      {
        "q": "Primesc factură pe firmă?",
        "a": "Da, pentru reparație și pentru piese. Se poate plăti și cu cardul."
      },
      {
        "q": "Oferiți reducere la mai multe manete?",
        "a": "Sunați-ne cu numărul lor și cu defectele. Discutăm prețul lotului înainte să expediați."
      },
      {
        "q": "Dacă am un singur PS5, acasă, mă primiți?",
        "a": "Sigur. Prețurile și garanția de 6 luni sunt aceleași pentru persoane fizice și pentru firme."
      }
    ],
    "cta": "Spuneți-ne câte console și manete aveți. Stabilim ordinea și termenele la telefon."
  },
  {
    "slug": "ramnicu-valcea",
    "nume": "Râmnicu Vâlcea",
    "din": "din Râmnicu Vâlcea",
    "judet": "Vâlcea",
    "desc": "PS5 cu monede, jucării sau bilete în fanta discului, în Râmnicu Vâlcea? Îl trimiteți prin curier, îl desfacem și îl verificăm. Garanție 6 luni.",
    "lead": "Cel mic a băgat o monedă în fanta discului? Se întâmplă mai des decât credeți. Nu scuturați consola: opriți-o și trimiteți-ne-o din Râmnicu Vâlcea.",
    "sectiuni": [
      {
        "h": "Ce faceți când a intrat ceva în consolă",
        "p": [
          "O monedă sau o agrafă care ajunge pe placă poate face scurtcircuit. Până la verificare:"
        ],
        "lista": [
          "Opriți consola și scoateți-o din priză.",
          "Nu o întoarceți și nu o scuturați.",
          "Nu căutați cu penseta. Împingeți obiectul mai adânc și zgâriați lentila.",
          "Aflați, dacă se poate, ce și câte au intrat. Ne ajută să știm când am scos tot."
        ]
      },
      {
        "h": "O consolă la îndemâna copiilor",
        "p": [
          "Un PS5 pus vertical pe marginea comodei cade la prima alergare prin casă. Culcat, pe un raft mai înalt, e mai ferit, iar cablul HDMI trebuie dus prin spate, nu peste zona de trecere.",
          "Învățați-i să oprească din meniu, nu din buton lung sau din priză. Restul regulilor sunt în <a href=\"/ghid-folosire-ps5/\">ghidul de folosire PS5</a>."
        ]
      }
    ],
    "zona": "Primim din oraș și din Drăgășani, Călimănești, Băbeni, Horezu, Brezoi, Băile Olănești, Bălcești.",
    "faq": [
      {
        "q": "Consola a căzut de pe mobilă, dar merge. O trimit?",
        "a": "Dacă nu face zgomote noi, citește discuri și imaginea e stabilă, nu e nevoie. Dacă apare ceva dintre astea, da."
      },
      {
        "q": "Cât costă să scoateți un obiect din PS5?",
        "a": "Manopera minimă la curier e de 200 de lei. Dacă nu s-a stricat nimic altceva, asta e și suma finală, plus transportul."
      },
      {
        "q": "Pot veni personal din Râmnicu Vâlcea?",
        "a": "Da, cu programare telefonică. Atelierul e în București, Sector 6."
      }
    ],
    "cta": "Spuneți-ne ce a intrat în consolă și dacă era pornită atunci."
  },
  {
    "slug": "buzau",
    "nume": "Buzău",
    "din": "din Buzău",
    "judet": "Buzău",
    "desc": "Maneta PS5 se deconectează sau consola pierde Wi-Fi-ul, în Buzău? Teste de făcut acasă și reparație la București, prin curier. Garanție 6 luni.",
    "lead": "Maneta se deconectează în mijlocul jocului sau PS5-ul nu mai vede rețeaua? Întâi excludem interferențele, apoi, dacă e cazul, trimiteți consola din Buzău.",
    "sectiuni": [
      {
        "h": "Interferență sau defect?",
        "p": [
          "Maneta comunică prin Bluetooth, iar multe routere emit în aceeași bandă de 2,4 GHz. Înainte să dați vina pe consolă:"
        ],
        "lista": [
          "Mutați routerul la un metru-doi de PS5.",
          "Scoateți stick-urile și hard diskurile USB, care pot perturba semnalul.",
          "Jucați o oră cu maneta legată prin cablu. Dacă nu se mai deconectează, problema e la legătura fără fir.",
          "Testați maneta pe altă consolă sau pe telefon. Așa aflați care dintre ele e vinovată."
        ]
      },
      {
        "h": "Ce trimiteți",
        "p": [
          "Dacă aceeași manetă cade și în altă parte, trimiteți doar maneta. Dacă toate manetele cad pe consola dumneavoastră, trimiteți consola: poate fi antena, conectorul ei sau modulul radio.",
          "Puneți în colet și maneta cu care se vede defectul. Fără ea, putem testa ore întregi fără să apară."
        ]
      }
    ],
    "zona": "Coletele pleacă din Buzău, Râmnicu Sărat, Nehoiu, Pătârlagele, Pogoanele și din restul județului.",
    "faq": [
      {
        "q": "Veniți în weekend la Buzău. Puteți lua și consola?",
        "a": "La Buzău venim doar pentru televizoare, cu programare. Consolele le primim prin curier sau aduse de dumneavoastră la București."
      },
      {
        "q": "PS5-ul merge prin cablu de rețea. Mai repar Wi-Fi-ul?",
        "a": "Dacă routerul e aproape, puteți rămâne pe cablu, e chiar mai stabil. Bluetooth-ul e însă necesar pentru manete."
      },
      {
        "q": "Cât costă repararea Wi-Fi-ului la PS5?",
        "a": "Depinde dacă e un conector desprins sau modulul. Diagnosticarea e gratuită, iar manopera minimă prin curier e de 200 de lei."
      }
    ],
    "cta": "Faceți testul cu cablul și spuneți-ne ce a ieșit."
  },
];
