import { LessonGuide } from "../types";

export const LESSON_GUIDES_PART_1: Record<string, LessonGuide> = {
  // ================= A1 =================
  "a1-fonetica-abecedario": {
    accent: "blue",
    readTimeMinutes: 16,
    lead:
      "Alfabetul spaniol (el abecedario) are 27 de litere oficiale — exact alfabetul latin plus litera emblematică Ñ. Odată ce înveți cum se numește și cum se pronunță fiecare literă în parte, poți citi, scrie și pronunța pe litere (deletrear) corect orice cuvânt din spaniolă.",
    chapters: [
      {
        heading: "1. Alfabetul spaniol: 27 de litere oficiale și 5 vocale clare",
        paragraphs: [
          "Conform Academiei Regale Spaniole (RAE), alfabetul spaniol oficial cuprinde 27 de litere: A, B, C, D, E, F, G, H, I, J, K, L, M, N, Ñ, O, P, Q, R, S, T, U, V, W, X, Y, Z. Grupurile CH și LL nu mai sunt considerate litere separate din 2010, ci digrafe (combinații de două litere care redau un singur sunet), alături de RR, QU și GU.",
          "Vestea excelentă pentru vorbitorii de română este că toate cele 5 vocale spaniole (A, E, I, O, U) se pronunță mereu scurt, clar și identic — niciodată nu se închid ca 'ă' sau 'î' din română și nu își schimbă sunetul ca în engleză.",
        ],
        highlights: [
          { label: "Litere cu nume special", text: "B = be, V = uve, W = uve doble, Y = ye (sau i griega), Z = zeta, Ñ = eñe, J = jota, H = hache." },
          { label: "Cum ceri pe litere", text: "Folosește întrebarea: '¿Cómo se escribe tu nombre? ¿Me lo puedes deletrear?' (Cum se scrie numele tău? Mi-l poți dicta pe litere?)." },
        ],
      },
      {
        heading: "2. De ce spaniola din Spania sună diferit (La Distinción)",
        paragraphs: [
          "În Spania peninsulară standard (Madrid, Zaragoza, Salamanca, Valladolid), literele C (când este urmată de E sau I) și Z (indiferent de vocală) se pronunță /θ/ — cu vârful limbii ușor între dinți, ca 'th' din cuvintele englezești 'think' sau 'thank you'. Litera S rămâne întotdeauna un /s/ limpede, ca în limba română.",
          "În schimb, înainte de A, O sau U, litera C se pronunță dur (/k/), la fel ca în română: 'casa' (ca-sa), 'coche' (co-ce), 'cuchara' (cu-cia-ra). Pentru sunetul /k/ înainte de E sau I, spaniola folosește obligatoriu grupul QU: 'queso' (che-so), 'aquí' (a-chi).",
        ],
        highlights: [
          { label: "Regulă rapidă", text: "CE, CI, ZA, ZO, ZU → limba între dinți (/θ/). S + orice vocală → /s/ curat ca în română." },
          { label: "Atenție la C și Q", text: "CA/CO/CU = ca/co/cu · QUE/QUI = che/chi (U este mut)." },
        ],
      },
      {
        heading: "3. Consoanele speciale: J, G, H, Ñ, LL, R și B/V",
        paragraphs: [
          "Litera H este întotdeauna mută: 'hola' se citește 'o-la', 'hotel' se citește 'o-tel', 'ahora' se citește 'a-o-ra'. Litera J și litera G (înainte de E sau I) produc sunetul 'jota' (/x/), mai aspru și mai adânc decât 'h'-ul românesc: 'jamón' (ha-mon), 'gente' (hen-te). Înainte de E/I, sunetul românesc 'ghe/ghi' se scrie GUE/GUI cu U mut ('guerra', 'guitarra'), iar dacă U trebuie rostit primește două puncte: GÜE/GÜI ('pingüino' = pin-gui-no).",
          "Literele B și V se pronunță practic identic în spaniolă: /b/ la început de cuvânt sau după m/n, și un /β/ moale între vocale. Ñ (eñe) se citește ca un 'ni' moale ('niño', 'España'), LL se pronunță de obicei ca un 'i' moale ('calle', 'lluvia'), iar un singur R între vocale este scurt ('pero'), spre deosebire de RR sau R inițial care vibrează puternic ('perro', 'río').",
        ],
      },
      {
        heading: "4. Regula de aur a accentului (Tilde)",
        paragraphs: [
          "Spre deosebire de română, spaniola are reguli matematice pentru accent. Dacă un cuvânt se termină în vocală, N sau S, accentul cade natural pe penultima silabă (CA-sa, HA-blan). Dacă se termină în altă consoană (L, R, D, Z), accentul cade pe ultima silabă (ho-TEL, ma-DRID, ciu-DAD). Ori de câte ori un cuvânt încalcă această regulă, primește obligatoriu accent grafic (á, é, í, ó, ú).",
        ],
      },
    ],
    formulas: [
      {
        title: "Formula sunetului interdental (Castellano)",
        parts: [
          { text: "C (+ e, i)", label: "cerveza / cine", tone: "blue" },
          { text: "+", tone: "slate" },
          { text: "Z (+ a, o, u)", label: "zapato / zumo", tone: "emerald" },
          { text: "→", tone: "slate" },
          { text: "/θ/ (limba între dinți)", label: "distincție", tone: "violet" },
        ],
        exampleEs: "Cinco cervezas y un zumo de zanahoria.",
        exampleRo: "Cinci beri și un suc de morcovi.",
      },
      {
        title: "Formula accentului natural vs tilde",
        parts: [
          { text: "Sfârșit în vocală / N / S", label: "accent penultima", tone: "teal" },
          { text: "|", tone: "slate" },
          { text: "Alte consoane", label: "accent ultima", tone: "amber" },
          { text: "→", tone: "slate" },
          { text: "Excepție = tilde (´)", label: "café, música", tone: "rose" },
        ],
        exampleEs: "Mi amigo tomó café y escuchó música española.",
        exampleRo: "Prietenul meu a băut cafea și a ascultat muzică spaniolă.",
      },
    ],
    tables: [
      {
        title: "Alfabetul spaniol complet (toate cele 27 de litere, A–Z + Ñ)",
        caption: "Numele oficial al fiecărei litere și modul exact în care se pronunță în interiorul cuvintelor.",
        accent: "blue",
        headers: ["Literă", "Nume în ES", "Pronunție (explicată în RO)", "Exemplu ES (ghid)", "Traducere RO"],
        rows: [
          ["A a", "a", "'a' clar, mereu deschis", "amigo (a-mi-go)", "prieten"],
          ["B b", "be", "'b' ferm inițial; moale între vocale", "barco (bar-co)", "barcă"],
          ["C c", "ce", "ca/co/cu = /k/; ce/ci = /θ/ (th eng.)", "casa · cielo (ca-sa · thie-lo)", "casă · cer"],
          ["D d", "de", "'d' clar; între vocale foarte moale", "día · nada (di-a · na-da)", "zi · nimic"],
          ["E e", "e", "'e' clar și scurt, fără diftong", "escuela (es-cue-la)", "școală"],
          ["F f", "efe", "'f' identic cu limba română", "flor (flor)", "floare"],
          ["G g", "ge", "ga/go/gu = g; ge/gi = 'h' gutural (/x/)", "gato · gente (ga-to · hen-te)", "pisică · oameni"],
          ["H h", "hache", "MUT — nu se pronunță niciodată", "hola · ahora (o-la · a-o-ra)", "salut · acum"],
          ["I i", "i", "'i' clar, mereu deplin", "isla (is-la)", "insulă"],
          ["J j", "jota", "'h' gutural puternic (/x/), din gât", "jamón (ha-mon)", "șuncă"],
          ["K k", "ka", "'c' dur (/k/), rar (cuvinte străine)", "kilo (chi-lo)", "kilogram"],
          ["L l", "ele", "'l' identic cu limba română", "luna (lu-na)", "lună"],
          ["M m", "eme", "'m' identic cu limba română", "mesa (me-sa)", "masă"],
          ["N n", "ene", "'n' identic cu limba română", "nube (nu-be)", "nor"],
          ["Ñ ñ", "eñe", "'ni' moale (ca în 'mânie' / 'onion')", "niño · España (ni-nio)", "copil · Spania"],
          ["O o", "o", "'o' clar, rotund, nu se închide", "ojo (o-ho)", "ochi"],
          ["P p", "pe", "'p' clar, neaspirat", "pan (pan)", "pâine"],
          ["Q q", "cu", "mereu în QU + e/i = /k/ ('che/chi', U mut)", "queso (che-so)", "brânză"],
          ["R r", "erre", "simplu între vocale; vibrat puternic inițial", "pero · río (pe-ro · rri-o)", "dar · râu"],
          ["S s", "ese", "'s' clar și curat ca în română", "sol (sol)", "soare"],
          ["T t", "te", "'t' clar, identic cu româna", "taza (ta-tha)", "ceașcă"],
          ["U u", "u", "'u' clar (mut în gue, gui, que, qui)", "uva (u-va)", "strugure"],
          ["V v", "uve", "identic cu B (/b/ ferm sau blând)", "vino (bi-no)", "vin"],
          ["W w", "uve doble", "ca 'u' (eng. w) sau 'b' în cuvinte străine", "web · wifi (ueb · ui-fi)", "web · wi-fi"],
          ["X x", "equis", "'cs'/'gs' (între vocale); 'h' în 'México'", "examen · taxi (ec-sa-men)", "examen · taxi"],
          ["Y y", "ye (i griega)", "'i' la final/singur; 'y' moale înainte de vocală", "hoy · yo (oi · io)", "azi · eu"],
          ["Z z", "zeta", "/θ/ (limba între dinți, ca 'th' din 'think')", "zapato · azul (tha-pa-to)", "pantof · albastru"],
        ],
      },
      {
        title: "Digrafele și grupurile speciale din spaniolă",
        caption: "Combinații de litere care formează un sunet unic — obligatorii pentru citire fluentă.",
        accent: "teal",
        headers: ["Grup", "Cum se pronunță (RO)", "Exemplu ES", "Ghid citire", "Traducere RO"],
        rows: [
          ["CH", "exact ca 'ce / ci' românesc", "chocolate, chico", "cio-co-la-te, ci-co", "ciocolată, băiat"],
          ["LL", "'i' moale / 'y' (yeísmo)", "calle, lluvia", "ca-ie, iu-via", "stradă, ploaie"],
          ["RR", "'r' lung, vibrat puternic", "perro, arroz", "pe-rro, a-rroth", "câine, orez"],
          ["QU + e, i", "'che / chi' dur (/k/), U mut", "queso, quince", "che-so, chin-the", "brânză, cincisprezece"],
          ["GU + e, i", "'ghe / ghi' (/g/), U mut", "guerra, guitarra", "ghe-rra, ghi-ta-rra", "război, chitară"],
          ["GÜ + e, i", "'gue / gui' (U se pronunță!)", "pingüino, bilingüe", "pin-gui-no", "pinguin, bilingv"],
        ],
      },
      {
        title: "Perechi de cuvinte pe care le distingi doar prin pronunție",
        accent: "indigo",
        headers: ["Cuvânt A", "Pronunție & Sens", "Cuvânt B", "Pronunție & Sens"],
        rows: [
          ["casa", "/kasa/ · casă", "caza", "/kaθa/ · vânătoare"],
          ["pero", "/peɾo/ · dar, însă", "perro", "/pero/ · câine"],
          ["caro", "/kaɾo/ · scump", "carro", "/karo/ · căruță / mașină (LatAm)"],
          ["cocer", "/koθeɾ/ · a fierbe", "coser", "/koseɾ/ · a coase"],
          ["papa", "/papa/ · papă / cartof (LatAm)", "papá", "/papaˈ/ · tată"],
        ],
      },
    ],
    dialogue: {
      title: "La o cafenea din centrul Madridului — dictare pe litere",
      context: "Observă cum se leagă cuvintele, unde cad sunetele /θ/ și /x/ și cum se dictează un nume.",
      lines: [
        { speaker: "Lucía", es: "¡Hola! ¿Quieres una cerveza fría o un zumo de naranja?", ro: "Salut! Vrei o bere rece sau un suc de portocale?" },
        { speaker: "Andrei", es: "Un zumo, por favor. Y una ración de jamón y queso.", ro: "Un suc, te rog. Și o porție de șuncă și brânză." },
        { speaker: "Lucía", es: "¿Cómo te llamas para el pedido?", ro: "Cum te numești pentru comandă?" },
        { speaker: "Andrei", es: "Iñaki: I, eñe, a, ca, i. ¡Gracias!", ro: "Iñaki: I, eñe, a, ca, i. Mulțumesc!" },
      ],
    },
    memoryTip:
      "Încearcă un exercițiu zilnic de 30 de secunde: spune alfabetul cu voce tare (a, be, ce, de, e, efe, ge, hache, i, jota, ka, ele, eme, ene, eñe, o, pe, cu, erre, ese, te, u, uve, uve doble, equis, ye, zeta) și apoi citește 'Cinco ciudadanos de Zaragoza cenan cerveza y arroz'!",
    spainVsLatam: [
      { spain: "Distinción (/θ/ vs /s/)", latam: "Seseo (totul /s/)", explanation: "În Spania centrală și de nord C/Z sună diferit de S; în America Latină și părți din Andaluzia toate se pronunță /s/." },
      { spain: "Jota guturală puternică (/x/)", latam: "H mai moale (/h/)", explanation: "În Madrid și nord, 'jamón' și 'gente' sunt mai răgușite decât în Mexic sau Columbia." },
      { spain: "Y numită 'ye' · V numită 'uve'", latam: "'i griega' · 've corta'", explanation: "În Spania se folosește frecvent 'uve' pentru V și 'ye' pentru Y când dictezi pe litere." },
    ],
  },

  "a1-acentos-tildes": {
    accent: "amber",
    readTimeMinutes: 14,
    lead:
      "Un singur semn diagonal (´) poate schimba complet cine vorbește, când se întâmplă acțiunea sau ce înseamnă un cuvânt. În spaniolă nu trebuie să ghicești unde se pune accentul: cu 4 reguli clare și o privire pe sfârșitul cuvântului, poți scrie corect fiecare tilde (á, é, í, ó, ú).",
    chapters: [
      {
        heading: "1. Silaba tonică și cele 4 tipuri de cuvinte (regula SEGA)",
        paragraphs: [
          "Orice cuvânt spaniol cu mai mult de o silabă are o silabă pronunțată mai puternic (silaba tonică). Pentru a ști dacă trebuie să scriem accentul grafic (la tilde), numărăm silabele mereu de la sfârșit spre început și folosim metoda SEGA: Sobresdrújula (a 4-a+), Esdrújula (a 3-a), Grave/Llana (a 2-a) și Aguda (ultima).",
          "Regula este perfect simetrică: cuvintele Agudas primesc tilde DOAR când se termină în vocală, -N sau -S (ca-FÉ, can-CIÓN, au-to-BÚS). Cuvintele Llanas (Graves) fac exact invers: primesc tilde când NU se termină în vocală, -N sau -S (ÁR-bol, LÁ-piz, a-ZÚ-car). Iar cuvintele Esdrújulas și Sobresdrújulas sunt cele mai simple: primesc tilde ÎNTOTDEAUNA, fără nicio excepție (MÚ-si-ca, te-LÉ-fo-no, RÁ-pi-do, DÍ-ga-me-lo).",
        ],
        highlights: [
          { label: "Atenție la singular vs plural", text: "'examen' și 'joven' nu au tilde la singular (llanas terminate în -n), dar primesc la plural: 'exámenes', 'jóvenes' (pentru că devin esdrújulas!)." },
          { label: "Un singur accent", text: "Spaniola folosește doar accentul ascuțit (á, é, í, ó, ú) și nu are accente grave (`) sau circumflexe (^)." },
        ],
      },
      {
        heading: "2. Tilda diacritică: aceleași sunete, sensuri complet diferite",
        paragraphs: [
          "De regulă, cuvintele formate dintr-o singură silabă (monosilabe) NU poartă tilde: 'fue', 'vi', 'di', 'pan', 'sol', 'mes'. Excepția este tilda diacritică — folosită exclusiv pentru a deosebi două cuvinte identice la auz, dar cu rol gramatical și sens diferit.",
          "Cele mai importante perechi pe care le vei întâlni zilnic sunt: 'tú' (tu) vs 'tu' (tău/ta), 'él' (el) vs 'el' (articolul 'un/cel'), 'mí' (pe mine/mie) vs 'mi' (meu/mea), 'sí' (da) vs 'si' (dacă), 'té' (ceai) vs 'te' (îți/te), 'dé' (să dea) vs 'de' (de), 'sé' (știu / fii) vs 'se' (se), și 'más' (mai mult) vs 'mas' (dar, livresc).",
        ],
      },
      {
        heading: "3. Cuvintele interogative și exclamative",
        paragraphs: [
          "Ori de câte ori pui o întrebare (directă sau indirectă) ori faci o exclamație, cuvântul-cheie primește obligatoriu tilde: ¿Qué?, ¿Quién?, ¿Cuál?, ¿Cómo?, ¿Cuándo?, ¿Dónde?, ¿Cuánto? și ¿Por qué?. Când aceleași cuvinte sunt folosite în propoziții obiective fără nuanță de întrebare (ca elemente de legătură), pierd accentul.",
          "Exemplu de contrast clar: '¿Dónde vives?' (Unde locuiești? — cu tilde) față de 'La ciudad donde vivo es tranquila.' (Orașul unde locuiesc este liniștit — fără tilde). La fel, 'No sé cuándo llega.' păstrează tildea pentru că ascunde o întrebare indirectă.",
        ],
        highlights: [
          { label: "Truc de verificare", text: "Dacă poți imagina un semn al întrebării sau al exclamației în minte, pune tilde: ¿Qué? ¡Qué bien! No sé qué decir." },
          { label: "Ñ și tilde", text: "Linia ondulată de pe 'ñ' se numește virgulilla (nu tilde de accent) și face parte din literă." },
        ],
      },
      {
        heading: "4. Hiatul vs Diftongul: când vocala închisă 'rupe' regula",
        paragraphs: [
          "În spaniolă, vocalele se împart în deschise/tari (a, e, o) și închise/slabe (i, u). Când o vocală închisă stă lângă una deschisă și accentul cade chiar pe vocala închisă (i sau u), ea primește ÎNTOTDEAUNA tilde ca să rupă diftongul în două silabe separate (hiat): dí-a, rí-o, frí-o, pa-ís, ca-fe-te-rí-a, ba-úl, o-í-do.",
          "Această regulă bate regula generală SEGA! De aceea 'día' și 'río' au tilde chiar dacă sunt llanas terminate în vocală, iar 'país' are tilde deși nu ar trebui altfel la citire.",
        ],
      },
    ],
    formulas: [
      {
        title: "Formula rapidă Agudas vs Llanas",
        parts: [
          { text: "Aguda (ultima silabă)", label: "ca-fé / can-ción", tone: "blue" },
          { text: "→", tone: "slate" },
          { text: "tilde dacă -vocală / -n / -s", label: "N, S, Vocală", tone: "emerald" },
          { text: "|", tone: "slate" },
          { text: "Llana (penultima)", label: "ár-bol / lá-piz", tone: "amber" },
          { text: "→", tone: "slate" },
          { text: "tilde dacă NU -v / -n / -s", label: "regula inversă", tone: "rose" },
        ],
        exampleEs: "Tomé café en el jardín y compré un lápiz fácil de usar.",
        exampleRo: "Am băut cafea în grădină și am cumpărat un creion ușor de folosit.",
      },
      {
        title: "Formula Esdrújulas & Hiat",
        parts: [
          { text: "Esdrújula (a 3-a silabă)", label: "mú-si-ca", tone: "violet" },
          { text: "=", tone: "slate" },
          { text: "MEREU tilde", label: "100% fără excepții", tone: "teal" },
          { text: "|", tone: "slate" },
          { text: "í / ú tonic + a/e/o", label: "dí-a, rí-o, pa-ís", tone: "indigo" },
          { text: "=", tone: "slate" },
          { text: "MEREU tilde", label: "hiat", tone: "rose" },
        ],
        exampleEs: "Escucho música rápida todos los días en mi país.",
        exampleRo: "Ascult muzică rapidă în fiecare zi în țara mea.",
      },
    ],
    tables: [
      {
        title: "Tabelul complet al regulii SEGA (plasarea tildei)",
        caption: "Citește tabelul de la dreapta la stânga (de la ultima silabă spre începutul cuvântului).",
        accent: "amber",
        headers: ["Tip de cuvânt", "Silaba accentuată", "Când primește tilde?", "Cu tilde", "Fără tilde"],
        rows: [
          ["Aguda", "Ultima silabă", "Se termină în vocală, -n sau -s", "café, sofá, canción, inglés", "hotel, reloj, Madrid, comer"],
          ["Llana (Grave)", "Penultima silabă", "NU se termină în vocală, -n sau -s", "árbol, lápiz, azúcar, fácil", "casa, mesa, hablan, lunes"],
          ["Esdrújula", "Antepenultima (a 3-a)", "ÎNTOTDEAUNA", "música, rápido, teléfono, sábado", "— (nu există fără tilde)"],
          ["Sobresdrújula", "A 4-a sau mai devreme", "ÎNTOTDEAUNA", "dígamelo, cómpraselo, fácilmente", "— (nu există fără tilde)"],
        ],
      },
      {
        title: "Top 8 perechi cu tilde diacritică (obligatorii la A1)",
        caption: "Se pronunță identic, dar tildea arată clar sensul și funcția în propoziție.",
        accent: "blue",
        headers: ["Cu tilde (sens)", "Exemplu ES", "Fără tilde (sens)", "Exemplu ES"],
        rows: [
          ["tú (tu — pronume)", "Tú hablas español.", "tu (tău / ta — posesiv)", "Tu casa es bonita."],
          ["él (el — pronume)", "Él trabaja en Madrid.", "el (articol hotărât)", "El libro está aquí."],
          ["mí (mine / mie)", "Este café es para mí.", "mi (meu / mea — posesiv)", "Mi perro es negro."],
          ["sí (da / sine)", "Sí, quiero ir contigo.", "si (dacă / nota si)", "Si llueve, no salgo."],
          ["té (ceai — băutură)", "¿Quieres un té verde?", "te (îți / te — pronume)", "Te llamo mañana."],
          ["dé (să dea — vb. dar)", "Espero que te dé tiempo.", "de (de / din — prepoziție)", "Vengo de Barcelona."],
          ["sé (știu / fii!)", "No sé dónde está.", "se (se — pronume)", "Él se levanta pronto."],
          ["más (mai mult)", "Quiero más agua, por favor.", "mas (dar — formal)", "Estudió, mas no aprobó."],
        ],
      },
      {
        title: "Cvartetul celebru: por qué / porque / porqué / por que",
        caption: "Una dintre cele mai utile distincții pentru a scrie impecabil în spaniolă.",
        accent: "indigo",
        headers: ["Formă", "Traducere RO", "Când o folosești", "Exemplu ES"],
        rows: [
          ["por qué", "de ce?", "Întrebări directe și indirecte", "¿Por qué estudias español?"],
          ["porque", "pentru că / fiindcă", "Răspuns sau explicație", "Estudio porque me encanta."],
          ["el porqué", "motivul / cauza", "Substantiv (cu articol 'el/los')", "No entiendo el porqué."],
          ["por que", "pentru care / pe care", "Prepoziție 'por' + 'que'", "La razón por que vine."],
        ],
      },
    ],
    dialogue: {
      title: "Mesaj rapid între prieteni înainte de cafenea",
      context: "Observă cum tildele din text separă clar întrebările ('dónde', 'qué', 'cuándo') de răspunsurile scurte ('sí', 'tú', 'mí', 'té').",
      lines: [
        { speaker: "Sofía", es: "¡Hola! ¿Dónde quedamos hoy? ¿En la cafetería del parque?", ro: "Salut! Unde ne întâlnim azi? La cafeneaua din parc?" },
        { speaker: "Radu", es: "Sí, pero para mí mejor a las cinco. ¿Tú qué vas a tomar?", ro: "Da, dar pentru mine mai bine la cinci. Tu ce o să iei?" },
        { speaker: "Sofía", es: "Un té con limón y música tranquila. ¡Nos vemos allí!", ro: "Un ceai cu lămâie și muzică liniștită. Ne vedem acolo!" },
        { speaker: "Radu", es: "¡Genial! Yo traigo mi cámara y el libro de español.", ro: "Grozav! Eu aduc aparatul meu și cartea de spaniolă." },
      ],
    },
    memoryTip:
      "Ține minte acronimul SEGA: Sobresdrújula (mereu tilde), Esdrújula (mereu tilde), Grave/Llana (tilde când NU se termină în Vocală/N/S) și Aguda (tilde când SE termină în Vocală/N/S). Iar când auzi o întrebare (qué, dónde, cuándo, cómo, por qué), pune automat tildea!",
    spainVsLatam: [
      { spain: "Același sistem RAE", latam: "Același sistem RAE", explanation: "Regulile accentului grafic și ale tildei diacritice sunt 100% identice în Spania și în toată America Latină." },
      { spain: "Ortografie actualizată (2010)", latam: "Ortografie actualizată (2010)", explanation: "Cuvântul 'solo' (doar) și pronumele 'este/ese/aquel' nu mai necesită tilde în norma modernă RAE decât în cazuri rare de ambiguitate." },
    ],
  },

  "a1-saludos-cortesia": {
    accent: "emerald",
    readTimeMinutes: 10,
    lead:
      "În Spania, conversația începe aproape întotdeauna cu energie și căldură. Oamenii se salută simplu, folosesc frecvent 'tú' chiar și cu străini de vârsta lor și punctează dialogul cu expresii scurte precum '¡Vale!' sau '¡Qué bien!'.",
    chapters: [
      {
        heading: "1. Ritmul zilei în saluturile spaniole",
        paragraphs: [
          "În Spania orele mesei sunt decalate față de România, iar acest lucru se reflectă și în saluturi. 'Buenos días' se folosește dimineața până pe la ora 14:00 (când spaniolii iau prânzul). Abia după ora 14:00 începe 'Buenas tardes', care durează până se lasă întunericul (uneori 21:00 vara), urmat de 'Buenas noches'.",
          "Un truc foarte folosit de nativi este varianta scurtă '¡Buenas!' — merge în orice moment al zilei când intri într-un magazin, lift, farmacie sau cafenea.",
        ],
      },
      {
        heading: "2. Tuteo vs Usted: când ești informal și când ești politicos",
        paragraphs: [
          "Spre deosebire de limba română, unde folosim des 'dumneavoastră' cu orice necunoscut adult, societatea spaniolă este mult mai informală. Cu colegii, vecinii, ospătarii de vârsta ta, vânzătorii și cunoștințele noi se folosește natural 'tú'.",
          "Forma 'usted' (și la plural 'ustedes') se rezervă persoanelor foarte în vârstă, interviurilor extrem de formale, medicilor mai vârstnici sau corespondenței oficiale.",
        ],
        highlights: [
          { label: "În cafenea", text: "Natural în Spania: '¿Me pones un café con leche, por favor?' (la persoana a II-a singular)." },
          { label: "Semn de apropiere", text: "Cuvântul 'vale' înseamnă OK / de acord / am înțeles și este cel mai des rostit cuvânt în Spania." },
        ],
      },
      {
        heading: "3. Cum răspunzi natural la '¿Qué tal?'",
        paragraphs: [
          "Când cineva îți spune '¿Qué tal?' nu așteaptă neapărat un discurs lung, ci o reacție caldă urmată de o întrebare înapoi. Cele mai firești răspunsuri sunt: '¡Muy bien, gracias! ¿Y tú?', 'Todo bien', 'Tirando' (așa și așa / merge) sau colocvialul 'Aquí estamos' (uite pe aici).",
        ],
      },
    ],
    formulas: [
      {
        title: "Formula de comandă firească într-un bar din Spania",
        parts: [
          { text: "Buenas,", label: "salut scurt", tone: "emerald" },
          { text: "+", tone: "slate" },
          { text: "¿me pones", label: "îmi pui (tú)", tone: "blue" },
          { text: "+", tone: "slate" },
          { text: "[produs]", label: "un café / una caña", tone: "amber" },
          { text: "+", tone: "slate" },
          { text: "por favor?", label: "politețe", tone: "violet" },
        ],
        exampleEs: "Buenas, ¿me pones un cortado y una tostada con tomate, por favor?",
        exampleRo: "Bună, îmi pui un espresso cu un strop de lapte și o pâine prăjită cu roșii, te rog?",
      },
      {
        title: "Structura întrebării politicoase pentru numele cuiva",
        parts: [
          { text: "¿Cómo te llamas?", label: "informal (tú)", tone: "blue" },
          { text: "vs", tone: "slate" },
          { text: "¿Cómo se llama usted?", label: "formal (usted)", tone: "slate" },
        ],
        exampleEs: "Me llamo Elena, encantada. — ¡Igualmente!",
        exampleRo: "Mă numesc Elena, încântată. — La fel!",
      },
    ],
    tables: [
      {
        title: "Saluturi, prezentări și despărțiri esențiale",
        accent: "emerald",
        headers: ["Situație", "Spaniolă (ES)", "Română (RO)", "Notă culturală"],
        rows: [
          ["Dimineața (până la ~14:00)", "Buenos días", "Bună dimineața / Bună ziua", "La plural, mereu cu -s"],
          ["După-amiaza (14:00–21:00)", "Buenas tardes", "Bună ziua / Bună seara", "Începe după prânz"],
          ["Seara / Noaptea", "Buenas noches", "Bună seara / Noapte bună", "Salut de sosire și de plecare"],
          ["Oricând (relaxat)", "¡Buenas!", "Salutare!", "Perfect în magazine și lift"],
          ["Despărțire uzuală", "Hasta luego", "Pe mai târziu / La revedere", "Mai folosit decât 'Adiós'"],
          ["Despărțire rapidă", "Nos vemos", "Ne vedem", "Între prieteni și colegi"],
          ["Acord universal", "¡Vale!", "OK / Bine / De acord", "Esențial în toată Spania"],
          ["Scuză ușoară", "Perdona / Perdón", "Scuză-mă / Pardon", "Înainte să treci sau să întrebi"],
          ["Cu plăcere", "De nada / No hay de qué", "Cu plăcere / N-ai pentru ce", "Răspunsul la 'Gracias'"],
          ["Încântat(ă)", "Encantado / Encantada", "Încântat / Încântată", "Se acordă cu genul tău"],
        ],
      },
    ],
    dialogue: {
      title: "Întâlnire pe stradă în Sevilla",
      context: "Un dialog scurt cu expresii 100% autentice de zi cu zi.",
      lines: [
        { speaker: "Marta", es: "¡Hombre, Lucas! ¡Cuánto tiempo! ¿Qué tal?", ro: "Ei, Lucas! Cât timp a trecut! Ce mai faci?" },
        { speaker: "Lucas", es: "¡Buenas, Marta! Muy bien, la verdad. ¿Y tú cómo estás?", ro: "Salut, Marta! Foarte bine, sincer. Și tu ce faci?" },
        { speaker: "Marta", es: "Fenomenal. ¿Quedamos esta tarde para tomar algo?", ro: "Grozaav. Ne vedem după-amiază să bem ceva?" },
        { speaker: "Lucas", es: "¡Vale, perfecto! Te escribo luego. ¡Hasta luego!", ro: "De acord, perfect! Îți scriu mai târziu. Pe curând!" },
      ],
    },
    memoryTip:
      "Ține minte acordul la plural: 'Buenos días' (pentru că 'día' e masculin!), 'Buenas tardes' și 'Buenas noches' (pentru că 'tarde' și 'noche' sunt feminine).",
  },

  "a1-pronombres-vosotros": {
    accent: "indigo",
    readTimeMinutes: 11,
    lead:
      "Dacă vrei să vorbești spaniolă autentică de Spania, un singur cuvânt face diferența instantaneu: 'vosotros'. El este pluralul prietenos al lui 'tú' și îți permite să te adresezi natural unui grup de prieteni, colegi sau rude.",
    chapters: [
      {
        heading: "1. De ce pronumele subiect se omit adesea",
        paragraphs: [
          "Exact ca în limba română, spaniola are terminații verbale distincte pentru fiecare persoană. De aceea, nu trebuie să spui mereu 'yo hablo, tú hablas, nosotros hablamos'. Este mult mai natural să spui simplu 'hablo español', '¿tienes tiempo?' sau 'vamos al cine'.",
          "Pronumele personale (yo, tú, él, nosotros, vosotros, ellos) se spun explicit doar când vrei să scoți în evidență contrastul sau să eviți o ambiguitate (de exemplu între 'él', 'ella' și 'usted', care folosesc aceeași formă de verb).",
        ],
      },
      {
        heading: "2. Puterea lui 'Vosotros' și 'Vosotras' în Spania",
        paragraphs: [
          "Dacă te adresezi unui grup format exclusiv din femei, folosești 'vosotras' (la fel și 'nosotras', 'ellas'). Dacă există cel puțin un bărbat în grup sau este un grup mixt, se folosește forma masculină generală 'vosotros' (la fel 'nosotros', 'ellos').",
          "În Spania, forma 'ustedes' se folosește cu adevărat rar: doar în fața unui public formal, la o conferință oficială sau către un grup de persoane foarte în vârstă cu care nu ai nicio relație personală.",
        ],
      },
    ],
    formulas: [
      {
        title: "Cum recunoști persoana a II-a plural (Vosotros)",
        parts: [
          { text: "Vosotros / Vosotras", label: "voi (prieteni)", tone: "indigo" },
          { text: "+", tone: "slate" },
          { text: "-áis / -éis / -ís", label: "accent grafic!", tone: "amber" },
          { text: "|", tone: "slate" },
          { text: "Pronume obiect: OS", label: "vă / vouă", tone: "emerald" },
        ],
        exampleEs: "¿Vosotros vivís cerca? Os mando la dirección.",
        exampleRo: "Voi locuiți aproape? Vă trimit adresa.",
      },
    ],
    tables: [
      {
        title: "Tabelul complet al pronumelor personale în Spania",
        accent: "indigo",
        headers: ["Persoană", "Subiect ES", "Pronume obiect (me/te/os)", "Posesiv (al meu/tău)", "Traducere RO"],
        rows: [
          ["1 sg.", "yo", "me", "mi / mis", "eu"],
          ["2 sg. informal", "tú", "te", "tu / tus", "tu"],
          ["3 sg. m/f", "él / ella", "le / lo / la", "su / sus", "el / ea"],
          ["2 sg. formal", "usted", "le / lo / la", "su / sus", "dumneavoastră"],
          ["1 pl.", "nosotros / nosotras", "nos", "nuestro / nuestra", "noi"],
          ["2 pl. informal (ES)", "vosotros / vosotras", "os", "vuestro / vuestra", "voi"],
          ["3 pl. m/f", "ellos / ellas", "les / los / las", "su / sus", "ei / ele"],
          ["2 pl. formal", "ustedes", "les / los / las", "su / sus", "dumneavoastră (pl.)"],
        ],
      },
    ],
    memoryTip:
      "Asociază mereu 'tú → te → tu' (pentru o persoană) și 'vosotros → os → vuestro' (pentru mai mulți prieteni). În română 'os' seamănă chiar cu finalul din 'vos-otros'!",
    spainVsLatam: [
      { spain: "¿Vosotros qué vais a pedir?", latam: "¿Ustedes qué van a pedir?", explanation: "În Spania 'vosotros' e regula între prieteni și familie." },
      { spain: "Os quiero mucho, chicos.", latam: "Los quiero mucho, chicos.", explanation: "Pronumele obiect 'os' este exclusiv spaniol." },
    ],
  },

  "a1-presente-indicativo": {
    accent: "teal",
    readTimeMinutes: 14,
    lead:
      "Prezentul indicativ este motorul întregii conversații. În spaniolă, toate verbele se împart în doar trei familii după terminația infinitivului: -AR, -ER și -IR. Odată ce înveți aceste trei modele, poți conjuga sute de verbe.",
    chapters: [
      {
        heading: "1. Logica simplă a celor trei conjugări (-AR, -ER, -IR)",
        paragraphs: [
          "Pentru a conjuga un verb regulat la prezent, tai terminația (-ar, -er sau -ir) ca să obții rădăcina (habl-, com-, viv-) și adaugi sufixul potrivit persoanei. Vei observa imediat că persoana I singular (yo) se termină mereu în -O, persoana a II-a (tú) în -S, persoana I plural (nosotros) în -MOS, iar persoana a III-a plural (ellos) în -N.",
          "Grupele -ER și -IR sunt aproape identice: diferă doar la 'nosotros' (comemos vs vivimos) și 'vosotros' (coméis vs vivís).",
        ],
      },
      {
        heading: "2. Verbele 'ghetou' (schimbare vocalică în gheată)",
        paragraphs: [
          "Multe verbe uzuale suferă o schimbare a vocalei din rădăcină la toate persoanele cu excepția lui 'nosotros' și 'vosotros' (dacă desenezi un contur în jurul celulelor afectate în tabel, apare forma unei ghete!). Cele mai întâlnite tipare sunt E→IE (querer → quiero, empezar → empiezo), O→UE (poder → puedo, dormir → duermo) și E→I (pedir → pido).",
        ],
      },
      {
        heading: "3. Când folosești prezentul dincolo de 'acum'",
        paragraphs: [
          "Spaniolii folosesc prezentul și pentru planuri apropiate sigure ('Mañana salgo a las ocho' — Mâine plec la opt), pentru adevăruri generale ('El agua hierve a cien grados') și pentru obiceiuri ('Todos los viernes vamos de tapas').",
        ],
      },
    ],
    formulas: [
      {
        title: "Formula de conjugare la Prezent Indicativ",
        parts: [
          { text: "Infinitiv", label: "habl-ar", tone: "slate" },
          { text: "− (-ar/-er/-ir)", label: "tai terminația", tone: "rose" },
          { text: "→", tone: "slate" },
          { text: "Rădăcină", label: "habl-", tone: "teal" },
          { text: "+", tone: "slate" },
          { text: "Sufix personal", label: "-o / -as / -a / -amos / -áis / -an", tone: "blue" },
        ],
        exampleEs: "Hablo español todos los días con mis amigos de Valencia.",
        exampleRo: "Vorbesc spaniolă în fiecare zi cu prietenii mei din Valencia.",
      },
      {
        title: "Tiparul verbelor cu schimbare vocalică (Regula Ghetei)",
        parts: [
          { text: "E → IE / O → UE / E → I", label: "yo, tú, él, ellos", tone: "amber" },
          { text: "|", tone: "slate" },
          { text: "Fără schimbare", label: "nosotros, vosotros", tone: "emerald" },
        ],
        exampleEs: "Yo quiero un café, pero nosotros queremos té.",
        exampleRo: "Eu vreau o cafea, dar noi vrem ceai.",
      },
    ],
    tables: [
      {
        title: "Terminațiile verbelor regulate la Prezent Indicativ",
        accent: "teal",
        headers: ["Persoană", "-AR (Hablar)", "-ER (Comer)", "-IR (Vivir)"],
        rows: [
          ["yo", "hablo", "como", "vivo"],
          ["tú", "hablas", "comes", "vives"],
          ["él / ella / usted", "habla", "come", "vive"],
          ["nosotros / -as", "hablamos", "comemos", "vivimos"],
          ["vosotros / -as", "habláis", "coméis", "vivís"],
          ["ellos / ellas / ustedes", "hablan", "comen", "viven"],
        ],
      },
      {
        title: "Cele mai importante 6 verbe neregulate de început",
        accent: "blue",
        headers: ["Verb", "yo", "tú", "él/ella", "nosotros", "vosotros", "ellos"],
        rows: [
          ["ser (a fi)", "soy", "eres", "es", "somos", "sois", "son"],
          ["estar (a fi/a se afla)", "estoy", "estás", "está", "estamos", "estáis", "están"],
          ["ir (a merge)", "voy", "vas", "va", "vamos", "vais", "van"],
          ["tener (a avea)", "tengo", "tienes", "tiene", "tenemos", "tenéis", "tienen"],
          ["hacer (a face)", "hago", "haces", "hace", "hacemos", "hacéis", "hacen"],
          ["poder (a putea)", "puedo", "puedes", "puede", "podemos", "podéis", "pueden"],
        ],
      },
    ],
    memoryTip:
      "Când înveți un verb nou cu schimbare vocalică, repetă mereu perechea 'yo — nosotros' (quiero/queremos, puedo/podemos, duermo/dormimos). Așa fixezi automat și excepția!",
  },

  "a1-ser-vs-estar": {
    accent: "rose",
    readTimeMinutes: 13,
    lead:
      "Nicio altă lecție nu te ajută să suni atât de corect atât de repede precum înțelegerea clară a celor două verbe 'a fi': SER și ESTAR. În loc să le memorezi haotic, folosește cele două acronime clasice DOCTOR și PLACE.",
    chapters: [
      {
        heading: "1. SER: Cine și ce este ceva în esență (DOCTOR)",
        paragraphs: [
          "SER descrie identitatea și trăsăturile definitorii — lucrurile care nu depind de o clipă trecătoare: profesia (soy médico), naționalitatea (somos rumanos), materialul (es de cristal), ora și data (son las cinco, hoy es lunes), precum și locul unde are loc un eveniment (el concierto es en el teatro).",
        ],
        highlights: [
          { label: "D · O · C · T · O · R", text: "Description, Occupation, Characteristic, Time/Date, Origin, Relationship." },
        ],
      },
      {
        heading: "2. ESTAR: Unde se află și în ce stare e acum (PLACE)",
        paragraphs: [
          "ESTAR fotografiază momentul prezent: poziția fizică în spațiu (Madrid está en el centro de España — chiar dacă orașul nu se mișcă!), stările de spirit (estoy cansado), stările fizice temporare (la sopa está fría) și acțiunile în curs de desfășurare cu gerunziu (estamos estudiando).",
        ],
        highlights: [
          { label: "P · L · A · C · E", text: "Position, Location, Action (gerunziu), Condition, Emotion." },
        ],
      },
    ],
    formulas: [
      {
        title: "Diferența esențială de poziție (Obiect vs Eveniment)",
        parts: [
          { text: "Obiect / Persoană / Oraș", label: "unde se află", tone: "emerald" },
          { text: "→", tone: "slate" },
          { text: "ESTAR en", label: "El museo está en...", tone: "emerald" },
          { text: "|", tone: "slate" },
          { text: "Eveniment / Petrecere", label: "are loc la", tone: "blue" },
          { text: "→", tone: "slate" },
          { text: "SER en", label: "La fiesta es en...", tone: "blue" },
        ],
        exampleEs: "El teatro está en Gran Vía y la obra es a las ocho.",
        exampleRo: "Teatrul se află pe Gran Vía, iar piesa are loc la ora opt.",
      },
    ],
    tables: [
      {
        title: "Adjective care își schimbă complet sensul cu SER vs ESTAR",
        accent: "rose",
        headers: ["Adjectiv", "Cu SER (trăsătură)", "Cu ESTAR (stare / rezultat)"],
        rows: [
          ["listo / lista", "ser listo = a fi inteligent", "estar listo = a fi pregătit, gata"],
          ["rico / rica", "ser rico = a fi bogat", "estar rico = a fi gustos (mâncare)"],
          ["aburrido / -a", "ser aburrido = a fi plictisitor", "estar aburrido = a se plictisi"],
          ["malo / -a", "ser malo = a fi rău (caracter)", "estar malo = a fi bolnav / stricat"],
          ["bueno / -a", "ser bueno = a fi bun la suflet / de calitate", "estar bueno = a fi delicios / atrăgător"],
          ["verde", "ser verde = a avea culoarea verde", "estar verde = a fi necopt"],
          ["vivo / viva", "ser vivo = a fi isteț / ager", "estar vivo = a fi în viață"],
          ["seguro / -a", "ser seguro = a fi de încredere / în siguranță", "estar seguro = a fi convins / sigur"],
        ],
      },
    ],
    dialogue: {
      title: "Cină la o terasă din Valencia",
      context: "Urmărește trecerea firească între SER și ESTAR în aceeași frază.",
      lines: [
        { speaker: "Sofía", es: "Este restaurante es muy antiguo, pero está siempre lleno.", ro: "Restaurantul acesta este foarte vechi, dar este mereu plin." },
        { speaker: "Radu", es: "¡Qué rica está la paella! ¿El camarero es de aquí?", ro: "Ce delicioasă e paella! Ospătarul este de aici?" },
        { speaker: "Sofía", es: "Sí, es valenciano y hoy está muy contento porque es viernes.", ro: "Da, este valencian și azi e foarte fericit pentru că e vineri." },
      ],
    },
    memoryTip:
      "Întrebarea rapidă: 'Vorbesc despre CE ESTE lucrul în general sau CUM / UNDE se află acum?' — dacă e cum/unde acum, alege ESTAR.",
  },

  "a1-demostrativos-completos": {
    accent: "violet",
    readTimeMinutes: 10,
    lead:
      "Spre deosebire de română, unde avem doar două distanțe (acest / acel), spaniola are un sistem elegant în trei trepte — aproape de mine, aproape de tine și departe de amândoi — plus trei forme neutre foarte utile.",
    chapters: [
      {
        heading: "1. Cele 3 distanțe spațiale și temporale",
        paragraphs: [
          "Gândește-te la un triunghi: zona 1 este lângă tine (aquí → este/esta/estos/estas), zona 2 este lângă persoana cu care vorbești (ahí → ese/esa/esos/esas), iar zona 3 este departe de amândoi (allí → aquel/aquella/aquellos/aquellas). Aceeași logică se aplică în timp: 'esta semana' (săptămâna aceasta), 'ese día' (ziua aceea de care vorbești) și 'aquellos años' (anii aceia îndepărtați).",
        ],
      },
      {
        heading: "2. Formele neutre: esto, eso, aquello",
        paragraphs: [
          "Când nu știi ce obiect este sau vorbești despre o idee, o propoziție întreagă ori o situație, folosești neutrul: '¿Qué es esto?', 'Eso es increíble', 'Aquello pasó hace mucho'. Formele neutre NU au plural și NU stau niciodată lângă un substantiv!",
        ],
      },
    ],
    formulas: [
      {
        title: "Regula absolută pentru pluralul masculin",
        parts: [
          { text: "este → ESTOS", label: "nu 'estes'", tone: "violet" },
          { text: "|", tone: "slate" },
          { text: "ese → ESOS", label: "nu 'eses'", tone: "blue" },
          { text: "|", tone: "slate" },
          { text: "aquel → AQUELLOS", label: "departe", tone: "teal" },
        ],
        exampleEs: "Estos libros son míos, esos tuyos y aquellos de Ana.",
        exampleRo: "Cărțile acestea sunt ale mele, acelea de lângă tine ale tale și cele din depărtare ale Anei.",
      },
    ],
    tables: [
      {
        title: "Harta completă a demonstrativelor",
        accent: "violet",
        headers: ["Distanță", "Adverb", "Masc. Sg.", "Fem. Sg.", "Masc. Pl.", "Fem. Pl.", "Neutru"],
        rows: [
          ["Aproape de mine", "aquí", "este", "esta", "estos", "estas", "esto"],
          ["Lângă tine / mediu", "ahí", "ese", "esa", "esos", "esas", "eso"],
          ["Departe de amândoi", "allí", "aquel", "aquella", "aquellos", "aquellas", "aquello"],
        ],
      },
    ],
    dialogue: {
      title: "Într-o librărie din Madrid",
      context: "Urmărește diferența dintre aquí (este), ahí (ese) și allí (aquel).",
      lines: [
        { speaker: "Elena", es: "¿Cuánto cuesta este cuaderno de aquí?", ro: "Cât costă caietul acesta de aici?" },
        { speaker: "Vendedor", es: "Este cuesta cuatro euros. Ese que tienes al lado es de tapas duras y vale seis.", ro: "Acesta costă patru euro. Acela de lângă tine are copertă tare și e șase." },
        { speaker: "Elena", es: "Perfecto, y ¿aquellos diccionarios del fondo?", ro: "Perfect, și dicționarele acelea din fund?" },
        { speaker: "Vendedor", es: "Aquellos son bilingües. Eso es justo lo que necesitas para empezar.", ro: "Acelea sunt bilingve. Asta este exact ce îți trebuie ca să începi." },
      ],
    },
    memoryTip:
      "Un mic rima-ajutător: 'This and these have T's → esTe, esTa, esTos, esTas'. Iar la masculin plural se termină întotdeauna în -OS (estos, esos, aquellos).",
  },

  "a1-genero-articulos-lo": {
    accent: "amber",
    readTimeMinutes: 10,
    lead:
      "Articolele și genul substantivelor dau ritm propozițiilor spaniole. În spaniolă, pe lângă articolele masculine și feminine, există și articolul neutru LO — o bijuterie gramaticală care transformă orice adjectiv într-o idee abstractă.",
    chapters: [
      {
        heading: "1. Excepțiile care te feresc de greșeli frecvente",
        paragraphs: [
          "Pe lângă regula clasică (-o masculin, -a feminin), reține două mici grupuri celebre: cuvintele de origine greacă terminate în -ma / -pa / -ta care sunt masculine (el problema, el tema, el sistema, el mapa, el planeta, plus el día) și cuvintele scurte feminine terminate în -o (la mano, la foto, la moto, la radio).",
          "De asemenea, cuvintele feminine care încep cu vocala accentuată A- sau HA- (agua, águila, alma, hambre) iau articolul 'el' sau 'un' la singular doar pentru fluiditate sonoră, dar rămân 100% feminine la adjectiv și la plural ('el agua fría', 'las aguas frías').",
        ],
      },
      {
        heading: "2. Magia articolului neutru LO",
        paragraphs: [
          "În română traducem 'lo bueno' prin 'ceea ce este bun' sau 'partea bună'. 'Lo' nu poate sta niciodată lângă un substantiv, ci numai lângă adjective, adverbe sau 'que': 'lo mejor', 'lo importante', 'lo que necesito'.",
        ],
      },
    ],
    formulas: [
      {
        title: "Formula articolului neutru LO",
        parts: [
          { text: "LO", label: "neutru invariabil", tone: "amber" },
          { text: "+", tone: "slate" },
          { text: "adjectiv (masc. sg.)", label: "bueno / importante / raro", tone: "blue" },
          { text: "=", tone: "slate" },
          { text: "concept abstract", label: "ceea ce este...", tone: "emerald" },
        ],
        exampleEs: "Lo mejor de vivir aquí es el buen clima.",
        exampleRo: "Cel mai bun lucru la a locui aici este vremea bună.",
      },
    ],
    tables: [
      {
        title: "Articolele hotărâte, nehotărâte și neutrul",
        accent: "amber",
        headers: ["Tip", "Masc. Sg.", "Fem. Sg.", "Masc. Pl.", "Fem. Pl.", "Neutru"],
        rows: [
          ["Hotărât", "el", "la", "los", "las", "lo"],
          ["Nehotărât", "un", "una", "unos", "unas", "—"],
          ["Contracție cu a", "al", "a la", "a los", "a las", "a lo"],
          ["Contracție cu de", "del", "de la", "de los", "de las", "de lo"],
        ],
      },
      {
        title: "Top 10 substantive-capcană (gen invers)",
        accent: "rose",
        headers: ["Substantiv", "Gen", "Exemplu corect", "Sens RO"],
        rows: [
          ["el día", "Masculin", "un buen día", "zi"],
          ["el problema", "Masculin", "el problema grave", "problemă"],
          ["el mapa", "Masculin", "el mapa de España", "hartă"],
          ["el idioma", "Masculin", "un idioma bonito", "limbă"],
          ["el sofá", "Masculin", "el sofá cómodo", "canapea"],
          ["la mano", "Feminin", "la mano izquierda", "mână"],
          ["la foto", "Feminin", "una foto antigua", "fotografie"],
          ["la moto", "Feminin", "la moto roja", "motocicletă"],
          ["el agua", "Feminin (cu 'el')", "el agua muy fría", "apă"],
          ["la radio", "Feminin", "escucho la radio", "radio"],
        ],
      },
    ],
    memoryTip:
      "Grupul grecesc 'MA-PA-TA' (el problema, el mapa, el planeta, el sistema, el clima, el programa) este aproape întotdeauna masculin!",
  },

  "a1-posesivos": {
    accent: "blue",
    readTimeMinutes: 9,
    lead:
      "În spaniolă, posesivele se acordă întotdeauna cu obiectul posedat, nu cu persoana care îl deține. În plus, vei observa diferența elegantă dintre formele scurte (înainte de substantiv) și cele accentuate (după substantiv sau singure).",
    chapters: [
      {
        heading: "1. Posesivele scurte (atone) și acordul lor",
        paragraphs: [
          "Formele mi, tu, su se schimbă doar la plural (mis, tus, sus). În schimb, nuestro și vuestro (care corespunde lui vosotros în Spania!) se acordă atât în număr cât și în gen: nuestro coche, nuestra casa, vuestros amigos, vuestras llaves.",
        ],
      },
      {
        heading: "2. Când spaniolii NU folosesc posesive",
        paragraphs: [
          "Un secret care te face să suni imediat nativ: pentru părțile corpului și hainele proprii nu se pune posesiv, ci articol hotărât! Se spune 'me lavo las manos' (nu 'mis manos'), 'me duele la cabeza' (nu 'mi cabeza') și 'me quito el abrigo'.",
        ],
      },
    ],
    formulas: [
      {
        title: "Două moduri de a exprima posesia",
        parts: [
          { text: "mi / tu / su + subst.", label: "înainte", tone: "blue" },
          { text: "vs", tone: "slate" },
          { text: "el/la + subst. + mío / tuyo / suyo", label: "emfază după", tone: "indigo" },
        ],
        exampleEs: "Es mi teléfono. / Este teléfono es mío.",
        exampleRo: "Este telefonul meu. / Acest telefon este al meu.",
      },
    ],
    tables: [
      {
        title: "Seriile de posesive (scurt vs lung)",
        accent: "blue",
        headers: ["Posesor", "Formă scurtă (înainte)", "Formă lungă (după / pronume)", "Exemplu"],
        rows: [
          ["yo", "mi / mis", "mío / mía / míos / mías", "mis llaves · son mías"],
          ["tú", "tu / tus", "tuyo / tuya / tuyos / tuyas", "tu casa · es tuya"],
          ["él / ella / usted", "su / sus", "suyo / suya / suyos / suyas", "su libro · es suyo"],
          ["nosotros / -as", "nuestro/-a/-os/-as", "nuestro/-a/-os/-as", "nuestra ciudad"],
          ["vosotros / -as", "vuestro/-a/-os/-as", "vuestro/-a/-os/-as", "vuestro coche"],
          ["ellos / ustedes", "su / sus", "suyo / suya / suyos / suyas", "sus hijos"],
        ],
      },
    ],
    dialogue: {
      title: "Înainte de plecarea la aeroport",
      context: "Observă acordul lui nuestro/vuestro și omiterea posesivului la părți ale corpului.",
      lines: [
        { speaker: "Clara", es: "¿Tenéis ya vuestras maletas listas?", ro: "Aveți deja valizele voastre pregătite?" },
        { speaker: "Matei", es: "Sí, esta es mi maleta y aquella azul es tuya. ¿Dónde están mis gafas?", ro: "Da, aceasta este valiza mea și aceea albastră e a ta. Unde sunt ochelarii mei?" },
        { speaker: "Clara", es: "¡Las llevas en la mano!", ro: "Îi ții în mână!" },
      ],
    },
    memoryTip:
      "Nu uita niciodată accentul: 'tú' cu accent = pronumele 'tu' (tú hablas), 'tu' fără accent = posesivul 'tău/ta' (tu libro).",
  },

  "a1-verbos-reflexivos-rutina": {
    accent: "teal",
    readTimeMinutes: 10,
    lead:
      "De la momentul în care te trezești (despertarse) până când adormi (dormirse), rutina zilnică în spaniolă este construită pe verbe reflexive. Bonus: multe verbe își schimbă nuanța când devin reflexive!",
    chapters: [
      {
        heading: "1. Unde așezi pronumele reflexiv",
        paragraphs: [
          "Pronumele reflexiv (me, te, se, nos, os, se) stă întotdeauna lipit mental înaintea verbului conjugat: 'me levanto', 'te duchas', 'nos vestimos', 'os acostáis'. Dacă ai două verbe (de exemplu cu 'voy a' sau 'quiero'), ai libertate: poți pune pronumele înainte ('me voy a duchar') sau lipit la infinitiv ('voy a ducharme').",
        ],
      },
      {
        heading: "2. Verbe care își schimbă sensul cu '-SE'",
        paragraphs: [
          "Adăugarea lui '-se' poate modifica complet sensul: 'ir' înseamnă 'a merge spre', dar 'irse' înseamnă 'a pleca de unde ești'; 'dormir' înseamnă 'a dormi', dar 'dormirse' înseamnă 'a adormi'; 'llevar' = a duce, 'llevarse' = a se înțelege bine cu cineva ('me llevo bien con Ana').",
        ],
      },
    ],
    formulas: [
      {
        title: "Structura verbelor reflexive",
        parts: [
          { text: "me / te / se / nos / os / se", label: "pronume reflexiv", tone: "teal" },
          { text: "+", tone: "slate" },
          { text: "verb conjugat", label: "acordat cu subiectul", tone: "blue" },
        ],
        exampleEs: "Por la mañana me despierto a las siete y me ducho rápido.",
        exampleRo: "Dimineața mă trezesc la șapte și fac duș repede.",
      },
    ],
    tables: [
      {
        title: "Compararea perechilor nerelative vs reflexive",
        accent: "teal",
        headers: ["Fără -se", "Sens RO", "Cu -se (reflexiv)", "Sens nou RO"],
        rows: [
          ["ir", "a merge (spre)", "irse", "a pleca (de aici)"],
          ["dormir", "a dormi", "dormirse", "a adormi"],
          ["llamar", "a suna / chema", "llamarse", "a se numi"],
          ["poner", "a pune", "ponerse", "a se îmbrăca / a deveni"],
          ["quedar", "a stabili o întâlnire", "quedarse", "a rămâne într-un loc"],
          ["llevar", "a duce / purta", "llevarse", "a se înțelege (bien/mal)"],
        ],
      },
    ],
    dialogue: {
      title: "Dimineața înainte de muncă",
      context: "Urmărește lanțul firesc de verbe reflexive și poziția pronumelor.",
      lines: [
        { speaker: "Sara", es: "Yo me despierto a las siete, pero me quedo cinco minutos en la cama.", ro: "Eu mă trezesc la șapte, dar mai rămân cinci minute în pat." },
        { speaker: "Alex", es: "Yo me levanto enseguida, me ducho con agua fría y me visto rápido.", ro: "Eu mă ridic imediat, fac duș cu apă rece și mă îmbrac repede." },
        { speaker: "Sara", es: "¿A qué hora te acuestas normalmente? Yo hoy voy a dormirme temprano.", ro: "La ce oră te culci de obicei? Eu azi o să adorm devreme." },
      ],
    },
    memoryTip:
      "La 'vosotros', pronumele reflexiv este mereu 'os': '¿A qué hora os levantáis?' (La ce oră vă treziți?).",
  },

  // ================= A2 =================
  "a2-preterito-perfecto-compuesto": {
    accent: "indigo",
    readTimeMinutes: 12,
    lead:
      "Dacă vorbești cu cineva din Madrid, Valencia sau Bilbao despre ce a făcut 'astăzi', 'în această dimineață' sau 'săptămâna aceasta', vei auzi aproape exclusiv Pretérito Perfecto Compuesto: he comido, has visto, hemos estado.",
    chapters: [
      {
        heading: "1. Regula intervalului deschis (în Spania)",
        paragraphs: [
          "Pentru a decide între Perfectul Compus (he comido) și Indefinit (comí), pune o singură întrebare: 'Perioada de timp încă mai continuă?'. 'Hoy' nu s-a terminat încă. 'Esta semana', 'este mes' și 'este año' încă nu s-au încheiat. De aceea, în Spania se spune obligatoriu 'Esta mañana he tomado café' și 'Este verano he ido a Málaga'.",
          "Mai mult, ori de câte ori vorbești despre experiențe de viață fără o dată exactă ('alguna vez', 'nunca', 'ya', 'todavía no'), alegerea naturală este tot Perfectul Compus.",
        ],
      },
      {
        heading: "2. Participiul nu se acordă și nu se desparte!",
        paragraphs: [
          "Două reguli simple și fixe: auxiliarul 'haber' și participiul stau mereu lipite (nu spui 'he bien dormido', ci 'he dormido bien'), iar participiul rămâne invariabil la masculin singular indiferent cine face acțiunea ('ellas han salido', nu 'han salidas').",
        ],
      },
    ],
    formulas: [
      {
        title: "Formula Pretérito Perfecto Compuesto",
        parts: [
          { text: "he / has / ha / hemos / habéis / han", label: "haber prezent", tone: "indigo" },
          { text: "+", tone: "slate" },
          { text: "participiu (-ado / -ido)", label: "invariabil", tone: "emerald" },
        ],
        exampleEs: "Hoy hemos hablado con el profesor y ya hemos terminado la tarea.",
        exampleRo: "Astăzi am vorbit cu profesorul și deja am terminat tema.",
      },
    ],
    tables: [
      {
        title: "Participii neregulate indispensabile",
        accent: "indigo",
        headers: ["Infinitiv", "Participiu neregulat", "Exemplu ES", "Sens RO"],
        rows: [
          ["abrir", "abierto", "He abierto la ventana.", "Am deschis fereastra."],
          ["decir", "dicho", "¿Qué has dicho?", "Ce ai spus?"],
          ["escribir", "escrito", "Hemos escrito un correo.", "Am scris un e-mail."],
          ["hacer", "hecho", "¿Habéis hecho el ejercicio?", "Ați făcut exercițiul?"],
          ["morir", "muerto", "La planta ha muerto.", "Planta s-a uscat / a murit."],
          ["poner", "puesto", "He puesto la mesa.", "Am pus masa."],
          ["romper", "roto", "Se ha roto el vaso.", "S-a spart paharul."],
          ["ver", "visto", "¿Has visto esa película?", "Ai văzut filmul acela?"],
          ["volver", "vuelto", "Ya ha vuelto de viaje.", "Deja s-a întors din călătorie."],
          ["descubrir", "descubierto", "Han descubierto un café genial.", "Au descoperit o cafenea grozavă."],
        ],
      },
    ],
    memoryTip:
      "Markerii cheie pentru Perfectul Compus în Spania încep cu 'este/esta' (esta mañana, esta semana, este año) sau exprimă o legătură cu acum (hoy, ya, todavía no, alguna vez).",
  },

  "a2-indefinido-vs-imperfecto": {
    accent: "blue",
    readTimeMinutes: 14,
    lead:
      "Imaginația cinematografică îți rezolvă definitiv dilema trecutului: Imperfectul este camera care filmează decorul, atmosfera și acțiunile de fundal; Indefinitul este fotografia instantanee a unui eveniment clar care începe și se termină.",
    chapters: [
      {
        heading: "1. Când alegi Pretérito Indefinido (filmul cu acțiuni)",
        paragraphs: [
          "Indefinitul împinge povestea înainte: 'Ieri am ajuns la Madrid, am lăsat bagajul, am ieșit la cină și m-am culcat târziu'. Fiecare acțiune s-a petrecut o singură dată într-un moment deja închis (ayer, anoche, el lunes pasado, en 2019, hace dos días).",
        ],
      },
      {
        heading: "2. Când alegi Pretérito Imperfecto (decorul și obiceiurile)",
        paragraphs: [
          "Imperfectul pictează fundalul: cum era vremea ('hacía sol'), câți ani aveai ('tenía diez años'), ce făceai de obicei copil fiind ('jugaba en la calle') și ce acțiune era în plină desfășurare când a intervenit altceva ('caminaba por la playa cuando empezó a llover').",
        ],
      },
    ],
    formulas: [
      {
        title: "Tiparul clasic de povestire (Întreruperea)",
        parts: [
          { text: "Acțiune în desfășurare", label: "IMPERFECTO", tone: "teal" },
          { text: "+ cuando / y de repente +", tone: "slate" },
          { text: "Acțiune bruscă", label: "INDEFINIDO", tone: "rose" },
        ],
        exampleEs: "Dormía profundamente cuando sonó el despertador.",
        exampleRo: "Dormeam adânc când a sunat ceasul deșteptător.",
      },
    ],
    tables: [
      {
        title: "Comparație directă: Indefinido vs Imperfecto",
        accent: "blue",
        headers: ["Criteriu", "Indefinido (Punctual)", "Imperfecto (Descriere / Obicei)"],
        rows: [
          ["Rol în poveste", "Acțiunea principală (ce s-a întâmplat)", "Decorul și atmosfera (cum era)"],
          ["Cuvinte cheie", "ayer, anoche, en 2022, de repente", "siempre, antes, de niño, mientras"],
          ["Model -AR (hablar)", "hablé, hablaste, habló, hablamos, hablasteis, hablaron", "hablaba, hablabas, hablaba, hablábamos, hablabais, hablaban"],
          ["Model -ER/-IR (comer)", "comí, comiste, comió, comimos, comisteis, comieron", "comía, comías, comía, comíamos, comíais, comían"],
          ["Exemplu concret", "Ayer vi a Carlos.", "Cuando era joven, veía a Carlos cada día."],
        ],
      },
    ],
    memoryTip:
      "La Imperfecto există doar trei verbe neregulate în toată limba spaniolă: SER (era, eras...), IR (iba, ibas...) și VER (veía, veías...). Toate celelalte sunt 100% regulate!",
  },

  "a2-vocabulario-peninsular": {
    accent: "emerald",
    readTimeMinutes: 10,
    lead:
      "Deși vorbitorii din Spania și America Latină se înțeleg perfect, vocabularul de zi cu zi are zeci de cuvinte complet diferite. Această lecție îți oferă termenii autentic spanioli ca să comanzi și să conversezi natural.",
    chapters: [
      {
        heading: "1. Cuvinte esențiale în Spania de care te lovești zilnic",
        paragraphs: [
          "Din momentul în care aterizezi în Spania, vei lua 'el metro' sau 'un coche', vei locui într-un 'piso', vei plăti cu 'el móvil' și vei comanda dimineața 'un zumo de naranja'. Termeni precum 'carro', 'celular' sau 'computadora' sunt înțeleși, dar te dau imediat de gol că folosești varianta latinoamericană.",
        ],
      },
      {
        heading: "2. Limbaj colocvial autentic pe străzile din Spania",
        paragraphs: [
          "Cuvinte prietenoase precum 'majo/maja' (simpatic, de treabă), 'guay' (super tare), 'liado/liada' (foarte ocupat) sau 'quedar con alguien' (a se întâlni cu cineva) îți colorează instant conversația fără să pară forțate.",
        ],
      },
    ],
    formulas: [
      {
        title: "Cum propui o ieșire în Spania",
        parts: [
          { text: "¿Quedamos", label: "ne vedem?", tone: "emerald" },
          { text: "+", tone: "slate" },
          { text: "para ir de tapas / tomar algo?", label: "activitate", tone: "blue" },
        ],
        exampleEs: "¿Quedamos el viernes para ir de tapas por el centro?",
        exampleRo: "Ne vedem vineri să mergem la tapas prin centru?",
      },
    ],
    tables: [
      {
        title: "Dicționar rapid: Spania vs America Latină",
        accent: "emerald",
        headers: ["Română", "Spania (Castellano)", "America Latină"],
        rows: [
          ["Mașină", "el coche", "el carro / el auto"],
          ["Apartament", "el piso", "el departamento"],
          ["Telefon mobil", "el móvil", "el celular"],
          ["Calculator", "el ordenador", "la computadora"],
          ["Suc de fructe", "el zumo", "el jugo"],
          ["A parca", "aparcar", "estacionar"],
          ["A conduce", "conducir", "manejar"],
          ["Cartof", "la patata", "la papa"],
          ["Ochelari", "las gafas", "los lentes / anteojos"],
          ["Stilou / pix", "el bolígrafo (boli)", "la pluma / lapicera"],
        ],
      },
    ],
    memoryTip:
      "În Spania, verbul 'coger' este total neutru și înseamnă 'a lua' sau 'a prinde un mijloc de transport': 'Voy a coger el autobús'.",
  },

  "a2-pronombres-objeto-se-lo": {
    accent: "violet",
    readTimeMinutes: 12,
    lead:
      "Îmbinarea pronumelor (îl, i-o, le-o dau) îi sperie pe mulți cursanți, dar urmează o regulă simplă în doi pași: persoana vine mereu prima, iar combinația interzisă 'le lo' se transformă întotdeauna în 'se lo'.",
    chapters: [
      {
        heading: "1. Ordinea de aur: Persoana înaintea obiectului",
        paragraphs: [
          "Când ai în aceeași propoziție un complement indirect (cui? → me, te, le, nos, os, les) și un complement direct (ce? → lo, la, los, las), cel indirect stă întotdeauna primul: 'Me lo das' (mi-l dai), 'Te la presto' (ți-o împrumut).",
        ],
      },
      {
        heading: "2. Transformarea lui LE / LES în SE",
        paragraphs: [
          "Spaniola evită repetarea sunetului 'L' în două silabe scurte una după alta. De aceea, 'le lo', 'le la', 'les los', 'les las' devin automat 'se lo', 'se la', 'se los', 'se las'.",
        ],
      },
    ],
    formulas: [
      {
        title: "Regula de aur a pronumelor duble",
        parts: [
          { text: "COI (le / les)", label: "cui?", tone: "violet" },
          { text: "+", tone: "slate" },
          { text: "COD (lo / la / los / las)", label: "ce?", tone: "blue" },
          { text: "→", tone: "slate" },
          { text: "SE lo / SE la / SE los / SE las", label: "obligatoriu!", tone: "rose" },
        ],
        exampleEs: "¿Le enviaste el correo a Marta? — Sí, se lo envié ayer.",
        exampleRo: "I-ai trimis e-mailul Martei? — Da, i l-am trimis ieri.",
      },
    ],
    tables: [
      {
        title: "Rezumat COD vs COI",
        accent: "violet",
        headers: ["Persoană", "COI (cui?)", "COD (ce / pe cine?)", "Cu 'lo' (masc. sg.)"],
        rows: [
          ["yo", "me", "me", "me lo"],
          ["tú", "te", "te", "te lo"],
          ["él / ella / usted", "le → SE", "lo / la", "se lo"],
          ["nosotros", "nos", "nos", "nos lo"],
          ["vosotros", "os", "os", "os lo"],
          ["ellos / ustedes", "les → SE", "los / las", "se lo"],
        ],
      },
    ],
    memoryTip:
      "Dacă vreodată te surprinzi spunând 'le lo' sau 'le la', oprește-te pe loc și înlocuiește primul 'l' cu 's': 'se lo', 'se la'.",
  },

  "a2-verbo-gustar": {
    accent: "rose",
    readTimeMinutes: 10,
    lead:
      "Vestea bună pentru vorbitorii de română este că verbul 'gustar' funcționează exact ca 'a-i plăcea' din română! Nu spui 'eu plac cafeaua', ci 'mie îmi place cafeaua' — me gusta el café.",
    chapters: [
      {
        heading: "1. Verbul se acordă cu lucrul care place",
        paragraphs: [
          "Dacă subiectul care îți place este un substantiv la singular sau un verb la infinitiv, folosești 'gusta' ('Me gusta la música', 'Me gusta bailar'). Dacă sunt mai multe lucruri (plural), folosești 'gustan' ('Me gustan los perros').",
        ],
      },
      {
        heading: "2. Familia verbelor de tip GUSTAR",
        paragraphs: [
          "Același mecanism îl urmează zeci de verbe super utile în conversațiile de zi cu zi: encantar (a adora), doler (a durea), apetecer (a avea chef de — extrem de frecvent în Spania!), parecer (a i se părea), importar (a conta) și molar (a fi tare/mișto).",
        ],
      },
    ],
    formulas: [
      {
        title: "Structura completă GUSTAR",
        parts: [
          { text: "(A mí / A ti...)", label: "opțional emfază", tone: "slate" },
          { text: "+", tone: "slate" },
          { text: "me / te / le / nos / os / les", label: "pronume", tone: "rose" },
          { text: "+", tone: "slate" },
          { text: "gusta / gustan", label: "sg./inf. vs plural", tone: "blue" },
        ],
        exampleEs: "A nosotros nos encantan las playas del norte de España.",
        exampleRo: "Nouă ne plac la nebunie plajele din nordul Spaniei.",
      },
    ],
    tables: [
      {
        title: "Alte verbe utile din familia lui GUSTAR",
        accent: "rose",
        headers: ["Verb", "Sens RO", "Exemplu autentic ES"],
        rows: [
          ["encantar", "a adora / a încânta", "Me encanta el clima de Andalucía."],
          ["apetecer", "a avea chef / poftă de", "¿Te apetece un helado ahora?"],
          ["doler", "a durea", "Me duele la cabeza / Me duelen los pies."],
          ["interesar", "a interesa", "Nos interesa la arquitectura."],
          ["importar", "a conta / a deranja", "¿Te importa cerrar la ventana?"],
          ["molar (ES)", "a fi super mișto", "¡Esa canción mola un montón!"],
        ],
      },
    ],
    memoryTip:
      "Când folosești două sau mai multe verbe la infinitiv ('Me gusta leer y viajar'), verbul rămâne mereu la singular: GUSTA!",
  },

  "a2-preposiciones-a-personal": {
    accent: "amber",
    readTimeMinutes: 10,
    lead:
      "Prepozițiile scurte schimbă eleganța frazelor tale. Două reguli mici dar esențiale în spaniolă sunt contracțiile obligatorii AL/DEL și folosirea lui 'A personal' înaintea persoanelor.",
    chapters: [
      {
        heading: "1. Când apare misteriosul 'A personal'",
        paragraphs: [
          "În română spunem 'Îl văd pe Carlos' (cu 'pe'). În spaniolă există aceeași logică: ori de câte ori acțiunea verbului se îndreaptă direct către o persoană cunoscută (sau un animal de companie iubit), pui prepoziția 'a': 'Veo a Carlos', 'Conozco a tu madre', 'Busco a mi perro'. Pentru lucruri sau locuri nu se pune niciodată: 'Veo el mar', 'Busco un piso'.",
        ],
      },
      {
        heading: "2. Doar două contracții în toată limba",
        paragraphs: [
          "Vestea excelentă: spaniola are doar două contracții obligatorii: 'a + el = al' și 'de + el = del'. Cu 'la', 'los' și 'las' nu se contractă niciodată.",
        ],
      },
    ],
    formulas: [
      {
        title: "Contracțiile obligatorii",
        parts: [
          { text: "a + el → AL", label: "Vamos al cine", tone: "amber" },
          { text: "|", tone: "slate" },
          { text: "de + el → DEL", label: "Vengo del centro", tone: "blue" },
        ],
        exampleEs: "Salimos del hotel y vamos al parque a ver a Lucía.",
        exampleRo: "Ieșim din hotel și mergem în parc ca să o vedem pe Lucía.",
      },
    ],
    tables: [
      {
        title: "Prepoziții uzuale de spațiu și timp",
        accent: "amber",
        headers: ["Prepoziție", "Sens RO", "Exemplu ES"],
        rows: [
          ["en", "în, pe (loc/mijloc)", "Vivo en Sevilla. Vamos en tren."],
          ["a", "la, către (mișcare)", "Voy a la playa. Llego a las ocho."],
          ["de", "de, din, al (posesie)", "Soy de Bucarest. La casa de Juan."],
          ["con / sin", "cu / fără", "Café con leche, sin azúcar."],
          ["desde... hasta", "de la... până la", "Trabajo desde las nueve hasta las cinco."],
          ["hacia", "spre, în direcția", "Camina hacia la estación."],
          ["entre", "între", "El banco está entre el cine y el bar."],
          ["sobre", "despre, deasupra", "Un libro sobre historia de España."],
        ],
      },
    ],
    memoryTip:
      "Compară cu româna! Acolo unde româna spune 'pe + nume de persoană' (o chem pe Ana), spaniola pune aproape mereu 'a' (llamo a Ana).",
  },

  "a2-futuro-proximo-y-simple": {
    accent: "teal",
    readTimeMinutes: 11,
    lead:
      "Pentru planurile de mâine și de weekend, spaniolii folosesc cel mai des construcția 'ir a + infinitiv'. Futuro Simple intervine pentru promisiuni, predicții și — un detaliu fermecător — pentru a presupune ce se întâmplă chiar acum!",
    chapters: [
      {
        heading: "1. Futuro Próximo vs Futuro Simple",
        paragraphs: [
          "Diferența seamănă cu cea din engleză (going to vs will): 'Este sábado voy a visitar Toledo' sună concret și firesc. 'Algún día viviré cerca del mar' sună ca o dorință sau o predicție mai amplă.",
        ],
      },
      {
        heading: "2. Viitorul folosit ca presupunere în prezent",
        paragraphs: [
          "În Spania vei auzi zilnic viitorul folosit pentru probabilități în clipa de față: '¿Qué hora es? — Serán las tres' (O fi ora trei), 'No contesta — Estará ocupado' (O fi ocupat).",
        ],
      },
    ],
    formulas: [
      {
        title: "Cele două formule ale viitorului",
        parts: [
          { text: "voy/vas/va/vamos/vais/van + a + infinitiv", label: "plan apropiat", tone: "emerald" },
          { text: "|", tone: "slate" },
          { text: "infinitiv + -é/-ás/-á/-emos/-éis/-án", label: "viitor simplu", tone: "teal" },
        ],
        exampleEs: "Esta noche voy a cocinar y mañana comeremos juntos.",
        exampleRo: "Diseară o să gătesc, iar mâine vom mânca împreună.",
      },
    ],
    tables: [
      {
        title: "Rădăcinile neregulate la Futuro Simple",
        accent: "teal",
        headers: ["Infinitiv", "Rădăcină viitor", "Forma 'yo'", "Traducere"],
        rows: [
          ["tener", "tendr-", "tendré", "voi avea"],
          ["hacer", "har-", "haré", "voi face"],
          ["decir", "dir-", "diré", "voi spune"],
          ["poder", "podr-", "podré", "voi putea"],
          ["poner", "pondr-", "pondré", "voi pune"],
          ["salir", "saldr-", "saldré", "voi ieși"],
          ["venir", "vendr-", "vendré", "voi veni"],
          ["saber", "sabr-", "sabré", "voi ști"],
          ["querer", "querr-", "querré", "voi vrea"],
          ["haber", "habr-", "habrá (impers.)", "va fi / vor exista"],
        ],
      },
    ],
    memoryTip:
      "La Futuro Simple, toate cele trei grupe (-ar, -er, -ir) au EXACT aceleași terminații (-é, -ás, -á, -emos, -éis, -án) adăugate direct la infinitiv!",
  },

  "a2-comparativos-superlativos": {
    accent: "indigo",
    readTimeMinutes: 10,
    lead:
      "Spaniolii adoră să exagereze cu căldură și entuziasm atunci când ceva le place. În afară de comparațiile clasice (más... que, menos... que, tan... como), vei folosi zilnic superlativul absolut în '-ísimo'.",
    chapters: [
      {
        heading: "1. Comparații de egalitate: tan vs tanto",
        paragraphs: [
          "Regula e limpede: înainte de un adjectiv sau adverb pui invariabilul 'tan' ('tan alto como', 'tan rápido como'). Înainte de un substantiv pui 'tanto/tanta/tantos/tantas', acordat în gen și număr ('tanto tiempo', 'tantas personas').",
        ],
      },
      {
        heading: "2. Sufixul superlativ '-ísimo' și micile schimbări ortografice",
        paragraphs: [
          "Când adjectivul se termină în vocală, tai vocala și adaugi '-ísimo/a'. Câteva consoane se adaptează ca să păstreze sunetul: rico → riquísimo (c→qu), largo → larguísimo (g→gu), feliz → felicísimo (z→c).",
        ],
      },
    ],
    formulas: [
      {
        title: "Structura gradelor de comparație",
        parts: [
          { text: "más / menos + adj. + QUE", label: "superioritate / inferioritate", tone: "indigo" },
          { text: "|", tone: "slate" },
          { text: "tan + adj. + COMO", label: "egalitate", tone: "emerald" },
        ],
        exampleEs: "Granada es más pequeña que Madrid, pero tan bonita como Sevilla.",
        exampleRo: "Granada este mai mică decât Madrid, dar la fel de frumoasă ca Sevilla.",
      },
    ],
    tables: [
      {
        title: "Comparative neregulate și superlative frecvente",
        accent: "indigo",
        headers: ["Formă de bază", "Comparativ neregulat", "Superlativ '-ísimo'", "Atenție"],
        rows: [
          ["bueno (bun)", "mejor", "buenísimo", "nu spune 'más mejor'"],
          ["malo (rău)", "peor", "malísimo", "nu spune 'más peor'"],
          ["grande (vârstă)", "mayor", "grandísimo", "pentru mărime: más grande"],
          ["pequeño (vârstă)", "menor", "pequeñísimo", "pentru mărime: más pequeño"],
          ["rico (gustos)", "más rico", "riquísimo", "c se transformă în qu"],
          ["fácil (ușor)", "más fácil", "facilísimo", "accentul cade pe í"],
        ],
      },
    ],
    memoryTip:
      "Când mănânci ceva gustos în Spania, '¡Está riquísimo!' sau '¡Buenísimo!' sună mult mai entuziast decât 'muy bueno'.",
  },
};
