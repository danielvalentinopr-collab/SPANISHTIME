import { Lesson } from "../types";

export const CURRICULUM_EXTRA: Lesson[] = [
  // ================= A1 (+4) =================
  {
    id: "a1-numeros-hora-fechas",
    level: "A1",
    title: "Numeralele (Cardinale & Ordinale), Ora, Părțile Zilei și Datele",
    subtitle: "Toate numerele 0–1 miliard, ordinalele 1.º–10.º, ceasul complet, echivalentul AM/PM, zilele, lunile și anotimpurile",
    category: "Vocabular",
    estimatedMinutes: 18,
    overview:
      "Această lecție îți oferă TOT ce ai nevoie despre numere și timp în spaniolă, verificat după normele Academiei Regale Spaniole (RAE): toate numeralele cardinale (de la cero până la mil millones), numeralele ordinale (primero–décimo și regula apocopei), citirea completă a ceasului (inclusiv formatul 24h), părțile zilei care înlocuiesc AM/PM în Spania, cele 7 zile ale săptămânii, cele 12 luni, cele 4 anotimpuri și datele calendaristice.",
    keyRules: [
      {
        rule: "Numeralele cardinale 0–100 (cum se numesc toate)",
        description:
          "0–15 au nume unice: 0 cero, 1 uno, 2 dos, 3 tres, 4 cuatro, 5 cinco, 6 seis, 7 siete, 8 ocho, 9 nueve, 10 diez, 11 once, 12 doce, 13 trece, 14 catorce, 15 quince. 16–19 se scriu legate cu 'dieci-': 16 dieciséis, 17 diecisiete, 18 dieciocho, 19 diecinueve. 20 = veinte. 21–29 se scriu legate într-un singur cuvânt: 21 veintiuno, 22 veintidós, 23 veintitrés, 24 veinticuatro, 25 veinticinco, 26 veintiséis, 27 veintisiete, 28 veintiocho, 29 veintinueve. Zecile 30–90 se leagă de unități cu 'y' (cuvinte separate): 30 treinta, 40 cuarenta, 50 cincuenta, 60 sesenta, 70 setenta, 80 ochenta, 90 noventa (ex: 31 treinta y uno, 45 cuarenta y cinco, 99 noventa y nueve).",
        examples: [
          { es: "dieciséis, veintidós, veintitrés, veintiséis", ro: "16, 22, 23, 26", note: "Acestea primesc obligatoriu accent grafic (tilde)" },
          { es: "uno -> un euro | veintiuno -> veintiún años", ro: "1 euro | 21 de ani", note: "Apocopa: -o cade înainte de substantiv masculin singular" },
          { es: "una casa | veintiuna páginas | treinta y una personas", ro: "1 casă | 21 de pagini | 31 de persoane", note: "La feminin se acordă cu -a" },
        ],
      },
      {
        rule: "Sutele (100–900), miile și milioanele",
        description:
          "100 fix = cien (cien años, cien mil). 101–199 = ciento (ciento uno, ciento veinte). Sutele 200–900 se acordă obligatoriu cu genul substantivului: 200 doscientos/as, 300 trescientos/as, 400 cuatrocientos/as, 500 quinientos/as, 600 seiscientos/as, 700 setecientos/as, 800 ochocientos/as, 900 novecientos/as. 1.000 = mil (NU 'un mil'!). 1.000.000 = un millón (urmat obligatoriu de 'de' înainte de substantiv: un millón de euros). 1.000.000.000 = mil millones (nu 'un billón', care în spaniolă înseamnă 1 trilion!).",
        examples: [
          { es: "quinientos euros / quinientas personas", ro: "500 de euro / 500 de persoane", note: "Acord de gen la sutele 200–900" },
          { es: "dos mil veintiséis (2026)", ro: "2026", note: "În spaniolă anii se citesc întreg, nu pe perechi" },
          { es: "un millón de habitantes", ro: "1 milion de locuitori", note: "'millón' cere mereu prepoziția 'de' înainte de substantiv" },
        ],
      },
      {
        rule: "Numeralele ordinale (1.º–10.º și apocopa)",
        description:
          "1.º primero/a, 2.º segundo/a, 3.º tercero/a, 4.º cuarto/a, 5.º quinto/a, 6.º sexto/a, 7.º séptimo/a, 8.º octavo/a, 9.º noveno/a, 10.º décimo/a. Toate se acordă în gen și număr cu substantivul (la segunda vez, los primeros días). Atenție la apocopă: înainte de substantiv masculin singular, 'primero' -> 'primer' și 'tercero' -> 'tercer' (el primer piso, el tercer día). În vorbirea curentă din Spania, după 10 se folosesc de obicei cardinalele: el piso once, el siglo veintiuno (XXI).",
        examples: [
          { es: "Vivo en el primer piso; Marta vive en el tercero.", ro: "Stau la primul etaj; Marta stă la al treilea.", note: "Cu substantiv -> primer; fără substantiv -> tercero" },
          { es: "Es mi tercera visita a Sevilla.", ro: "Este a treia mea vizită în Sevilla.", note: "La feminin păstrează mereu -a: primera, tercera" },
        ],
      },
      {
        rule: "Ceasul complet, părțile zilei și echivalentul lui AM / PM",
        description:
          "Întrebarea este '¿Qué hora es?' (Cât e ceasul?) și '¿A qué hora...?' (La ce oră...?). Pentru ora 1: 'Es la una'. Pentru orele 2–12: 'Son las...'. Până la :30 folosim 'y' (y cinco, y diez, y cuarto, y veinte, y veinticinco, y media). De la :35 la :59 scădem din ora următoare cu 'menos' (menos veinticinco, menos veinte, menos cuarto, menos diez, menos cinco). În Spania NU se folosesc AM/PM în vorbire — în schimb folosim OBLIGATORIU părțile zilei cu 'de la': de la madrugada (00:00–06:00, noaptea târziu/spre zori), de la mañana (06:00–12:00 / ~14:00, dimineața), al mediodía (12:00–14:00, la prânz), de la tarde (14:00–20:30/21:00, după-amiaza/seara devreme), de la noche (21:00–00:00, seara/noaptea) și a medianoche (00:00). Când NU spunem o oră fixă, schimbăm 'de la' cu 'por la' (por la mañana, por la tarde, por la noche).",
        examples: [
          { es: "Es la una en punto. / Son las dos y media.", ro: "Este ora 1 fix. / Este ora 2 și jumătate." },
          { es: "Son las cuatro de la madrugada.", ro: "Este ora 4 dimineața (4:00 AM — încă noapte)." },
          { es: "Son las ocho de la mañana / de la noche.", ro: "Este ora 8 dimineața (AM) / seara (PM)." },
          { es: "A las cinco de la tarde tomo café. / Estudio por la tarde.", ro: "La 5 după-amiaza beau cafea. / Învăț după-amiaza.", note: "Oră fixă -> DE LA; perioadă generală -> POR LA" },
        ],
      },
      {
        rule: "Zilele săptămânii (7), lunile anului (12), anotimpurile (4) și datele",
        description:
          "Toate se scriu cu LITERĂ MICĂ în spaniolă! Zilele (toate masculine, fără 'en'): lunes, martes, miércoles, jueves, viernes, sábado, domingo ('el lunes' = luni; 'los lunes' = în fiecare luni). Lunile: enero, febrero, marzo, abril, mayo, junio, julio, agosto, septiembre, octubre, noviembre, diciembre. Anotimpurile: la primavera, el verano, el otoño, el invierno (se folosesc cu 'en': en verano, en invierno). Datele: 'el uno / primero de enero', 'el 14 de octubre de 2026'.",
        examples: [
          { es: "Hoy es miércoles, 7 de septiembre de 2026.", ro: "Azi este miercuri, 7 septembrie 2026." },
          { es: "En verano hace calor; en invierno llueve.", ro: "Vara e cald; iarna plouă." },
        ],
      },
    ],
    castellanoNuance:
      "Programul zilei în Spania e decalat față de România: 'de la mañana' merge adesea până la ora 13:30–14:00, prânzul ('la comida') se ia între 14:00 și 15:30, 'la tarde' durează până la apus (~20:30–21:00), iar cina ('la cena') începe la 21:00–22:00. Pe biletele de tren (Renfe/AVE) și avioane se folosește formatul 24h: 'las 19:45' (diecinueve cuarenta y cinco).",
    commonPitfalls: [
      "Spunerea 'un mil' sau 'un millón euros' — corect este 'mil' și 'un millón DE euros'.",
      "Confuzia dintre 'un billón' (1 trilion în spaniolă: 10¹²) și miliard ('mil millones': 10⁹).",
      "Scrierea zilelor săptămânii și lunilor cu majusculă (Lunes, Mayo) — în spaniolă se scriu mereu cu literă mică.",
      "Folosirea lui 'por la tarde' cu o oră exactă ('a las cinco por la tarde') — cu oră exactă este obligatoriu 'de la': 'a las cinco de la tarde'.",
      "Spunerea 'primero piso' sau 'tercero día' — corect: 'primer piso', 'tercer día'.",
    ],
    exercises: [
      {
        id: "a1-num-1",
        type: "multiple_choice",
        prompt: "Cum spui corect 'Este 7 fără un sfert seara' (18:45 / 6:45 PM) în Spania?",
        options: [
          "Es las siete menos cuarto de la tarde.",
          "Son las siete menos cuarto de la tarde.",
          "Son las siete menos cuarto por la tarde.",
          "Son las seis y cuarto de la noche.",
        ],
        correctAnswer: "Son las siete menos cuarto de la tarde.",
        explanation: "Pentru orele 2–12 folosim pluralul 'Son las', :45 este 'menos cuarto' din ora următoare, iar cu oră fixă (6:45 PM = după-amiază/seară devreme în Spania) folosim 'de la tarde'.",
      },
      {
        id: "a1-num-2",
        type: "fill_blank",
        prompt: "Completează corect (numeral ordinal cu apocopă): Vivo en el ____ (3.º) piso.",
        correctAnswer: "tercer",
        explanation: "Înaintea substantivului masculin singular 'piso', 'tercero' devine 'tercer'.",
      },
      {
        id: "a1-num-3",
        type: "multiple_choice",
        prompt: "Cum se scrie și se citește corect '1 milion de euro'?",
        options: [
          "un millón euros",
          "mil millones de euros",
          "un millón de euros",
          "un billón de euros",
        ],
        correctAnswer: "un millón de euros",
        explanation: "După 'millón / millones' înaintea unui substantiv se pune obligatoriu prepoziția 'de'.",
      },
      {
        id: "a1-num-4",
        type: "multiple_choice",
        prompt: "Completează cu 'de la' sau 'por la': Estudio español ____ tarde, pero hoy empiezo a las seis ____ tarde.",
        options: [
          "por la / de la",
          "de la / por la",
          "por la / por la",
          "de la / de la",
        ],
        correctAnswer: "por la / de la",
        explanation: "Fără oră exactă (în general) spunem 'por la tarde'; împreună cu o oră exactă spunem 'de la tarde'.",
      },
    ],
  },
  {
    id: "a1-hay-vs-estar",
    level: "A1",
    title: "Hay vs Estar vs Tener",
    subtitle: "Existență, localizare și expresii cu 'tener' și 'hacer'",
    category: "Gramatică",
    estimatedMinutes: 10,
    overview:
      "Una dintre cele mai frecvente greșeli pentru români este folosirea lui 'este' pentru orice. Spaniola separă foarte clar trei idei: existența necunoscută ('hay' = există/se află), localizarea unui lucru cunoscut ('está/están') și stările fizice sau meteo ('tengo hambre', 'hace frío').",
    keyRules: [
      {
        rule: "Hay (existență — formă invariabilă)",
        description:
          "'Hay' (de la verbul 'haber') înseamnă 'există / este / sunt' și nu se schimbă niciodată între singular și plural. Se folosește cu articole nehotărâte (un, una, unos), numere, 'mucho/poco' sau substantive fără articol. NU se folosește NICIODATĂ cu 'el, la, los, las'!",
        examples: [
          { es: "Hay un bar en la esquina.", ro: "Este un bar la colț." },
          { es: "Hay dos farmacias cerca de aquí.", ro: "Sunt două farmacii aproape de aici." },
          { es: "¿Hay leche en la nevera?", ro: "Este lapte în frigider?" },
        ],
      },
      {
        rule: "Estar (localizare — obiect sau persoană cunoscută)",
        description:
          "Când știm EXACT despre ce vorbim — folosind 'el/la/los/las', posesive (mi, tu, su), demonstrative (este, ese) sau nume proprii — folosim obligatoriu 'está' (singular) sau 'están' (plural).",
        examples: [
          { es: "El bar está en la esquina.", ro: "Barul este la colț.", note: "Știm despre ce bar vorbim -> está" },
          { es: "¿Dónde están mis llaves?", ro: "Unde sunt cheile mele?", note: "Posesiv + plural -> están" },
          { es: "Madrid está en el centro de España.", ro: "Madrid este în centrul Spaniei.", note: "Nume propriu -> está" },
        ],
      },
      {
        rule: "Expresii cu TENER și HACER (nu cu SER/ESTAR!)",
        description:
          "În română spunem 'mi-e foame / mi-e frig / am 20 de ani / e cald'. În spaniolă, stările fizice ale omului merg cu 'tener', iar vremea merge cu 'hacer' (sau 'hay' pentru fenomene).",
        examples: [
          { es: "Tengo hambre / sed / frío / calor / sueño.", ro: "Mi-e foame / sete / frig / cald / somn." },
          { es: "Tengo miedo / prisa / razón.", ro: "Mi-e frică / mă grăbesc / am dreptate." },
          { es: "Hace calor / frío / sol / viento.", ro: "Este cald / frig / soare / vânt." },
          { es: "Hay niebla / tormenta.", ro: "Este ceață / furtună." },
        ],
      },
    ],
    castellanoNuance:
      "Întrebarea '¿Hay alguien ahí?' (Este cineva acolo?) folosește mereu 'hay' cu pronume indefinite (alguien, nadie, algo, nada). La fel, pentru 'în acest oraș este mult trafic' spunem 'En esta ciudad hay mucho tráfico'.",
    commonPitfalls: [
      "Spunerea 'Hay el libro en la mesa' — GREȘIT! Articolul hotărât 'el' cere 'está': 'El libro está en la mesa'.",
      "Traducerea literală 'Soy 25 años' sau 'Estoy frío' — corect este 'Tengo 25 años' și 'Tengo frío'.",
      "Confuzia 'Está calor' pentru vreme — corect pentru atmosferă este 'Hace calor'.",
    ],
    exercises: [
      {
        id: "a1-hay-1",
        type: "multiple_choice",
        prompt: "Alege varianta corectă: 'En mi barrio ____ muchos restaurantes.'",
        options: ["están", "hay", "son", "tienen"],
        correctAnswer: "hay",
        explanation: "'Muchos restaurantes' exprimă existența nehotărâtă, deci folosim invariabilul 'hay'.",
      },
      {
        id: "a1-hay-2",
        type: "fill_blank",
        prompt: "Completează cu 'está' sau 'hay': ¿Dónde ____ la estación de tren?",
        correctAnswer: "está",
        explanation: "'La estación' este un loc cunoscut (cu articol hotărât 'la'), deci pentru localizare folosim 'está'.",
      },
      {
        id: "a1-hay-3",
        type: "multiple_choice",
        prompt: "Cum spui corect 'Azi este foarte cald în Sevilla'?",
        options: [
          "Hoy es mucho calor en Sevilla.",
          "Hoy está mucho calor en Sevilla.",
          "Hoy hace mucho calor en Sevilla.",
          "Hoy tiene mucho calor en Sevilla.",
        ],
        correctAnswer: "Hoy hace mucho calor en Sevilla.",
        explanation: "Pentru vreme folosim 'hacer': 'hace mucho calor' (și cu 'calor', substantiv, folosim 'mucho', nu 'muy').",
      },
    ],
  },
  {
    id: "a1-preguntas-interrogativos",
    level: "A1",
    title: "Întrebările în Spaniolă: Qué vs Cuál",
    subtitle: "Semnele ¿...?, cuvintele interogative și alegerea corectă între Qué și Cuál",
    category: "Gramatică",
    estimatedMinutes: 10,
    overview:
      "În spaniolă, întrebările se recunosc din prima secundă datorită semnului inversat '¿' de la începutul frazei. Toate cuvintele interogative poartă accent grafic (tilde), iar distincția dintre '¿qué?' și '¿cuál?' este una dintre cheile pentru a suna ca un vorbitor nativ.",
    keyRules: [
      {
        rule: "Toate interogativele și tildea obligatorie",
        description:
          "Întrebările directe și indirecte folosesc accent obligatoriu: qué (ce), quién/quiénes (cine), cuál/cuáles (care), cómo (cum), dónde (unde), adónde (încotro), de dónde (de unde), cuándo (când), cuánto/a/os/as (cât/câți), por qué (de ce).",
        examples: [
          { es: "¿Dónde vives? / ¿Adónde vas? / ¿De dónde eres?", ro: "Unde locuiești? / Încotro mergi? / De unde ești?" },
          { es: "No sé cuándo llega el tren.", ro: "Nu știu când ajunge trenul.", note: "Și în întrebări indirecte păstrează tildea!" },
          { es: "¿Por qué estudias español? — Porque me encanta.", ro: "De ce studiezi spaniola? — Pentru că îmi place mult." },
        ],
      },
      {
        rule: "Qué vs Cuál (regula practică pentru Spania)",
        description:
          "Folosim 'qué' înainte de substantiv ('¿Qué libro?'), pentru definiții ('¿Qué es esto?') și pentru a cere explicații. Folosim 'cuál/cuáles' înainte de verbul 'ser' când întrebăm despre date, nume, opțiuni sau preferințe dintr-un grup ('¿Cuál es tu nombre?', '¿Cuál es tu número?').",
        examples: [
          { es: "¿Qué es la paella?", ro: "Ce este paella?", note: "Cerem o definiție -> qué" },
          { es: "¿Cuál es tu dirección?", ro: "Care este adresa ta?", note: "Alegem o informație specifică cu 'ser' -> cuál" },
          { es: "¿Qué color prefieres? / ¿Cuál prefieres?", ro: "Ce culoare preferi? / Pe care o preferi?", note: "Cu substantiv imediat -> qué; fără substantiv -> cuál" },
        ],
      },
      {
        rule: "Întrebările închise (da/nu) și inversiunea",
        description:
          "Nu există un cuvânt auxiliar ca 'do/does'. Răspunsul depinde de intonație sau de plasarea verbului înaintea subiectului: '¿Hablas español?' sau '¿Habla María español?'.",
        examples: [
          { es: "¿Tienes hermanos?", ro: "Ai frați?" },
          { es: "¿Vosotros venís esta noche?", ro: "Voi veniți diseară?" },
        ],
      },
    ],
    castellanoNuance:
      "În spaniola din Spania, '¿Cuál libro?' înainte de substantiv sună nefiresc — norma standard peninsulară cere '¿Qué libro?'. De asemenea, '¿De qué?' / '¿Con quién?' / '¿En qué?' păstrează prepoziția mereu la ÎNCEPUTUL întrebării.",
    commonPitfalls: [
      "Întrebarea '¿Qué es tu teléfono?' — corect este '¿Cuál es tu teléfono?' (sau '¿Cuál es tu número?').",
      "Scrierea '¿Porque vienes?' — corect în întrebare este separat și cu accent: '¿Por qué vienes?'.",
      "Uitarea prepoziției la început: '¿Quién hablas con?' este greșit; corect este '¿Con quién hablas?'.",
    ],
    exercises: [
      {
        id: "a1-q-1",
        type: "multiple_choice",
        prompt: "Cum întrebi corect 'Care este capitala Spaniei?'",
        options: [
          "¿Qué es la capital de España?",
          "¿Cuál es la capital de España?",
          "¿Quién es la capital de España?",
          "¿Cómo es la capital de España?",
        ],
        correctAnswer: "¿Cuál es la capital de España?",
        explanation: "Cu verbul 'ser', când cerem o informație specifică (nu o definiție), folosim '¿Cuál es...?'",
      },
      {
        id: "a1-q-2",
        type: "fill_blank",
        prompt: "Completează corect: ¿____ (cu cine) vas al cine hoy?",
        correctAnswer: "Con quién",
        explanation: "Prepoziția 'con' se pune obligatoriu înaintea cuvântului interogativ 'quién' (cu tilde).",
      },
      {
        id: "a1-q-3",
        type: "multiple_choice",
        prompt: "Alege varianta corectă pentru 'De ce nu răspunzi?'",
        options: [
          "¿Porque no contestas?",
          "¿Por que no contestas?",
          "¿Por qué no contestas?",
          "¿Porqué no contestas?",
        ],
        correctAnswer: "¿Por qué no contestas?",
        explanation: "În întrebări (directe sau indirecte), 'de ce' se scrie mereu în două cuvinte cu accent pe é: 'por qué'.",
      },
    ],
  },
  {
    id: "a1-negacion-palabras-indefinidas",
    level: "A1",
    title: "Negația și Cuvintele Indefinite",
    subtitle: "Dubla negație cu nada, nadie, nunca, tampoco și perechile algo/alguien",
    category: "Gramatică",
    estimatedMinutes: 9,
    overview:
      "La fel ca în limba română, spaniola adoră dubla negație: când un cuvânt negativ stă după verb, 'no' este obligatoriu înaintea verbului ('No veo nada' = Nu văd nimic). În schimb, când cuvântul negativ stă deja la începutul frazei, 'no' dispare complet ('Nunca llego tarde').",
    keyRules: [
      {
        rule: "Regula de aur a negației (înainte vs după verb)",
        description:
          "Dacă cuvântul negativ (nada, nadie, nunca, jamás, tampoco, ninguno) vine DUPĂ verb, punem obligatoriu 'no' în fața verbului. Dacă vine ÎNAINTEA verbului, NU mai punem 'no'.",
        examples: [
          { es: "No conozco a nadie aquí.", ro: "Nu cunosc pe nimeni aici.", note: "'nadie' după verb -> 'no' obligatoriu" },
          { es: "Nadie me ha llamado hoy.", ro: "Nimeni nu m-a sunat azi.", note: "'nadie' înaintea verbului -> fără 'no'" },
          { es: "No voy nunca / Nunca voy.", ro: "Nu merg niciodată.", note: "Ambele variante sunt perfecte!" },
        ],
      },
      {
        rule: "Perechile pozitive vs negative",
        description:
          "Învață cuvintele în perechi opuse: algo (ceva) — nada (nimic); alguien (cineva) — nadie (nimeni); alguno/algún (vreunul/unul) — ninguno/ningún (niciunul); siempre (mereu) — nunca/jamás (niciodată); también (și eu / de asemenea) — tampoco (nici eu / nici).",
        examples: [
          { es: "¿Quieres algo? — No, gracias, no quiero nada.", ro: "Vrei ceva? — Nu, mulțumesc, nu vreau nimic." },
          { es: "A mí me gusta el té. — A mí también.", ro: "Mie îmi place ceaiul. — Și mie." },
          { es: "A mí no me gusta el café. — A mí tampoco.", ro: "Mie nu îmi place cafeaua. — Nici mie." },
        ],
      },
      {
        rule: "Apocopa 'algún / ningún' și 'ya no / todavía no'",
        description:
          "Înaintea unui substantiv masculin singular, 'alguno' devine 'algún' și 'ninguno' devine 'ningún' (ambele primesc tilde!). Expresiile 'ya no' (nu mai) și 'todavía no' (încă nu) sunt esențiale zilnic.",
        examples: [
          { es: "¿Tienes algún problema? — No, ningún problema.", ro: "Ai vreo problemă? — Nu, nicio problemă." },
          { es: "Ya no vivo en Valencia; ahora vivo en Madrid.", ro: "Nu mai locuiesc în Valencia; acum locuiesc în Madrid." },
          { es: "Todavía no he terminado los deberes.", ro: "Încă nu am terminat temele." },
        ],
      },
    ],
    castellanoNuance:
      "În Spania, pentru 'nu am niciun chef' se spune adesea expresiv 'No tengo ninguna gana' sau colocvial 'Ni de coña!' (Nici gând / exclus!). Iar pentru 'nici mie' răspunsul rapid este mereu '¡Yo tampoco!' sau '¡A mí tampoco!'.",
    commonPitfalls: [
      "Spunerea 'No nadie vino' — greșit! Când 'nadie' este înaintea verbului nu mai punem 'no': 'Nadie vino'.",
      "Răspunsul 'A mí no también' — corect pentru a fi de acord cu o negație este 'A mí tampoco'.",
      "Omiterea prepoziției 'a' înaintea lui 'alguien' și 'nadie' când sunt complement direct: 'No veo a nadie'.",
    ],
    exercises: [
      {
        id: "a1-neg-1",
        type: "multiple_choice",
        prompt: "Cum răspunzi corect la 'No me gusta madrugar' (Nu-mi place să mă trezesc devreme) dacă nici ție nu-ți place?",
        options: ["A mí no también.", "A mí tampoco.", "Yo no también.", "A mí nada."],
        correctAnswer: "A mí tampoco.",
        explanation: "Pentru a aproba o propoziție negativă cu verbe de tip 'gustar', folosim 'A mí tampoco'.",
      },
      {
        id: "a1-neg-2",
        type: "fill_blank",
        prompt: "Completează corect: No tengo ____ (niciun) amigo en esa ciudad.",
        correctAnswer: "ningún",
        explanation: "Înainte de substantiv masculin singular ('amigo'), 'ninguno' se scurtează în 'ningún' (cu accent pe ú).",
      },
      {
        id: "a1-neg-3",
        type: "multiple_choice",
        prompt: "Alege propoziția corectă gramatical:",
        options: [
          "Nunca no como carne.",
          "No nunca como carne.",
          "Nunca como carne.",
          "Como nunca carne.",
        ],
        correctAnswer: "Nunca como carne.",
        explanation: "Când cuvântul negativ 'nunca' stă înaintea verbului, 'no' nu se mai folosește.",
      },
    ],
  },

  // ================= A2 (+3) =================
  {
    id: "a2-estar-gerundio-perifrasis",
    level: "A2",
    title: "Estar + Gerunziu: Acțiuni în Desfășurare",
    subtitle: "Formarea gerunziului, neregulatele esențiale și diferența față de prezentul simplu",
    category: "Timpuri Verbale",
    estimatedMinutes: 10,
    overview:
      "Structura 'estar + gerundio' descrie exact ce se întâmplă în acest moment sau într-o perioadă temporară ('Estoy estudiando español', 'Estos días estoy trabajando desde casa'). Spre deosebire de engleză, NU se folosește niciodată pentru viitor și are câteva verbe cu care nu se combină natural.",
    keyRules: [
      {
        rule: "Formarea regulată a gerunziului",
        description:
          "Pentru verbele în -AR adăugăm '-ando' (hablar -> hablando). Pentru verbele în -ER și -IR adăugăm '-iendo' (comer -> comiendo, vivir -> viviendo). Forma gerunziului este INVARIABILĂ (nu se acordă niciodată în gen sau număr!).",
        examples: [
          { es: "Ahora mismo estoy preparando la cena.", ro: "Chiar acum pregătesc cina." },
          { es: "Los niños están jugando en el parque.", ro: "Copiii se joacă în parc." },
        ],
      },
      {
        rule: "Gerunzii neregulate pe care trebuie să le știi",
        description:
          "Verbele -IR cu schimbare vocalică schimbă o->u sau e->i în gerunziu. Verbele cu vocală înainte de -er/-ir (leer, oír, traer, caer, construir) și verbul 'ir' schimbă '-iendo' în '-yendo' pentru a evita trei vocale consecutive.",
        examples: [
          { es: "dormir -> durmiendo | morir -> muriendo", ro: "dormind | murind", note: "Alternanță o -> u" },
          { es: "pedir -> pidiendo | decir -> diciendo | sentir -> sintiendo | venir -> viniendo", ro: "cerând | spunând | simțind | venind", note: "Alternanță e -> i" },
          { es: "leer -> leyendo | oír -> oyendo | traer -> trayendo | ir -> yendo", ro: "citind | auzind | aducând | mergând", note: "Cu 'y'" },
        ],
      },
      {
        rule: "Unde NU se folosește 'estar + gerundio'",
        description:
          "Spre deosebire de engleză ('I am going tomorrow'), în spaniolă nu folosim 'estar + gerundio' pentru planuri viitoare. Spunem simplu 'Mañana voy a Madrid' sau 'Mañana viajo'. De asemenea, cu verbele 'ir', 'venir', 'volver', 'ser', 'estar' și 'poder', preferăm de obicei prezentul simplu.",
        examples: [
          { es: "Mañana como con mis padres.", ro: "Mâine mănânc cu părinții mei.", note: "Nu 'estoy comiendo mañana'" },
          { es: "Ahora mismo voy para casa.", ro: "Chiar acum merg spre casă.", note: "Nu 'estoy yendo'" },
        ],
      },
    ],
    castellanoNuance:
      "Cu pronumele reflexive sau complement (me, te, se, lo, la), în spaniolă ai libertate deplină: poți pune pronumele ÎNAINTEA lui 'estar' ('Me estoy duchando') sau LIPIT la finalul gerunziului cu accent grafic ('Estoy duchándome'). Ambele sunt 100% corecte!",
    commonPitfalls: [
      "Forme greșite precum 'leiendo', 'dormiendo', 'deciendo' — corect: leyendo, durmiendo, diciendo.",
      "Folosirea gerunziului pentru planuri de viitor ('El sábado estoy viajando') — corect: 'El sábado viajo / voy a viajar'.",
      "Uitatul tildei când lipești pronume la gerunziu: 'Estoy hablándote' (cu accent pe á!).",
    ],
    exercises: [
      {
        id: "a2-ger-1",
        type: "multiple_choice",
        prompt: "Care este gerunziul corect al verbului 'leer' (a citi)?",
        options: ["leiendo", "leyendo", "lendo", "liendo"],
        correctAnswer: "leyendo",
        explanation: "Când rădăcina se termină în vocală (le-er), 'i' neaccentuat dintre vocale devine 'y': 'leyendo'.",
      },
      {
        id: "a2-ger-2",
        type: "fill_blank",
        prompt: "Completează forma corectă: Mi hermano está ____ (dormir) la siesta.",
        correctAnswer: "durmiendo",
        explanation: "Verbul 'dormir' (-ir cu alternanță o->ue) trece la 'o->u' în gerunziu: 'durmiendo'.",
      },
      {
        id: "a2-ger-3",
        type: "multiple_choice",
        prompt: "Cum spui natural 'Mâine merg la Barcelona'?",
        options: [
          "Mañana estoy yendo a Barcelona.",
          "Mañana voy a Barcelona.",
          "Mañana yendo a Barcelona.",
          "Mañana estoy ir a Barcelona.",
        ],
        correctAnswer: "Mañana voy a Barcelona.",
        explanation: "În spaniolă nu folosim 'estar + gerundio' pentru viitor și evităm 'estar yendo'. Prezentul simplu exprimă natural planul.",
      },
    ],
  },
  {
    id: "a2-saber-vs-conocer-pedir-preguntar",
    level: "A2",
    title: "Saber vs Conocer și Pedir vs Preguntar",
    subtitle: "Perechi de verbe care se traduc identic în română, dar au reguli diferite în spaniolă",
    category: "Gramatică",
    estimatedMinutes: 10,
    overview:
      "Româna folosește 'a ști' și 'a cunoaște', respectiv 'a cere' și 'a întreba', dar în spaniolă diferențele merg mai departe și se extind la perechi precum 'llevar vs traer' și 'ir vs venir'. Stăpânirea lor îți elimină imediat cele mai vizibile erori de traducere.",
    keyRules: [
      {
        rule: "Saber vs Conocer (informație/abilitate vs familiaritate)",
        description:
          "SABER = a ști un fapt/o informație (saber + que / interogativ) sau a ști să faci ceva (saber + infinitiv). CONOCER = a cunoaște o persoană (cu 'a' personal!), un loc, un oraș, o carte, o cultură. Atenție la trecut: în indefinido, 'supe' = am aflat, iar 'conocí' = am întâlnit pentru prima oară!",
        examples: [
          { es: "Sé hablar español y sé dónde está el museo.", ro: "Știu să vorbesc spaniola și știu unde e muzeul." },
          { es: "Conozco a Laura y conozco muy bien Madrid.", ro: "O cunosc pe Laura și cunosc foarte bine Madridul." },
          { es: "Ayer conocí a tu hermano / Ayer supe la noticia.", ro: "Ieri l-am cunoscut pe fratele tău / Ieri am aflat vestea." },
        ],
      },
      {
        rule: "Pedir vs Preguntar (a cere vs a întreba)",
        description:
          "PEDIR = a cere un obiect, un serviciu, o favoare, mâncare la restaurant (ex: pedir la cuenta, pedir un café, pedir perdón). PREGUNTAR = a adresa o întrebare pentru a primi informații (ex: preguntar la hora, preguntar si...).",
        examples: [
          { es: "Voy a pedir dos cañas y la cuenta.", ro: "O să cer două beri mici la halbă și nota de plată." },
          { es: "Te quiero preguntar una cosa: ¿vienes mañana?", ro: "Vreau să te întreb ceva: vii mâine?" },
        ],
      },
      {
        rule: "Llevar vs Traer (a duce vs a aduce) & Ir vs Venir",
        description:
          "În spaniolă, punctul de referință este locul unde se află vorbitorul: TRAER / VENIR = mișcare CĂTRE locul unde sunt eu. LLEVAR / IR = mișcare SPRE alt loc (depărtare).",
        examples: [
          { es: "¿Puedes traer pan cuando vuelvas a casa?", ro: "Poți aduce pâine când te întorci acasă?", note: "Spre vorbitor -> traer" },
          { es: "Llevo estos libros a la biblioteca.", ro: "Duc aceste cărți la bibliotecă.", note: "Departe de vorbitor -> llevar" },
        ],
      },
    ],
    castellanoNuance:
      "Când cineva te strigă în Spania din cealaltă cameră, spui obligatoriu '¡Ya voy!' (Vin acum!), NU '¡Ya vengo!' — în spaniolă te îndrepți spre locul în care se află celălalt, deci folosești 'ir'!",
    commonPitfalls: [
      "Spunerea 'Conozco nadar' — corect pentru abilități cu infinitiv este 'Sé nadar'.",
      "Uitarea lui 'a' personal după 'conocer': 'Conozco a tu madre' (nu 'Conozco tu madre').",
      "Traducerea 'am întrebat cafeaua' — la restaurant folosim mereu 'pedir', nu 'preguntar'.",
    ],
    exercises: [
      {
        id: "a2-pair-1",
        type: "multiple_choice",
        prompt: "Completează corect: '¿____ tú dónde está la plaza Mayor?'",
        options: ["Conoces", "Sabes", "Pides", "Preguntas"],
        correctAnswer: "Sabes",
        explanation: "Înaintea unei întrebări indirecte ('dónde está...') folosim mereu verbul 'saber'.",
      },
      {
        id: "a2-pair-2",
        type: "fill_blank",
        prompt: "Completează cu 'pedir' sau 'preguntar' la forma corectă (yo, prezent): Siempre ____ (a cere) una tortilla en este bar.",
        correctAnswer: "pido",
        explanation: "A comanda / a cere ceva la bar se exprimă cu 'pedir' (alternanță e->i: yo pido).",
      },
      {
        id: "a2-pair-3",
        type: "multiple_choice",
        prompt: "Cum spui în Spania când cineva te cheamă să cobori: 'Vin imediat!'?",
        options: ["¡Ya vengo!", "¡Ya voy!", "¡Ya traigo!", "¡Ya llevo!"],
        correctAnswer: "¡Ya voy!",
        explanation: "În spaniolă folosești 'ir' când te deplasezi spre locul unde se află interlocutorul: '¡Ya voy!'.",
      },
    ],
  },
  {
    id: "a2-adjetivos-posicion-apocope",
    level: "A2",
    title: "Poziția Adjectivelor și Apocopa",
    subtitle: "Buen, mal, gran, primer și adjectivele care își schimbă sensul înainte de substantiv",
    category: "Gramatică",
    estimatedMinutes: 9,
    overview:
      "De regulă, adjectivele spaniole stau DUPĂ substantiv ('un coche rojo'). Însă câteva adjective foarte frecvente se scurtează (apocopa) când trec în fața substantivului masculin singular, iar altele își schimbă complet sensul în funcție de poziție — exact ca în limba română, dar cu capcane subtile!",
    keyRules: [
      {
        rule: "Apocopa obligatorie înainte de substantiv",
        description:
          "Înainte de substantiv masculin singular: bueno -> buen, malo -> mal, primero -> primer, tercero -> tercer, alguno -> algún, ninguno -> ningún. 'Grande' devine 'gran' înainte de orice substantiv singular (masculin SAU feminin!).",
        examples: [
          { es: "Es un buen día y un mal momento.", ro: "Este o zi bună și un moment prost." },
          { es: "Vivo en el primer piso.", ro: "Locuiesc la primul etaj.", note: "masculin singular -> primer" },
          { es: "Es una gran idea / un gran profesor.", ro: "Este o idee măreață / un profesor grozav.", note: "'gran' la ambele genuri!" },
        ],
      },
      {
        rule: "Adjective care își schimbă sensul după poziție",
        description:
          "Așezate DUPĂ substantiv, adjectivele descriu o calitate obiectivă, literală. Așezate ÎNAINTE, capătă o nuanță subiectivă sau figurativă.",
        examples: [
          { es: "un hombre grande vs un gran hombre", ro: "un bărbat mare (fizic) vs un om mare (important)" },
          { es: "un amigo viejo vs un viejo amigo", ro: "un prieten bătrân (ca vârstă) vs un prieten vechi (de mult timp)" },
          { es: "un hombre pobre vs un pobre hombre", ro: "un om sărac (fără bani) vs un biet om (de plâns)" },
          { es: "un coche nuevo vs un nuevo coche", ro: "o mașină nou-nouță vs o altă mașină (nou achiziționată)" },
        ],
      },
      {
        rule: "Acordul de gen și număr cu plural mixt",
        description:
          "Adjectivele terminate în -o/-a au 4 forme (alto/alta/altos/altas). Cele terminate în -e sau consoană au doar 2 forme (inteligente/inteligentes, azul/azules). Într-un grup mixt se folosește masculinul plural ('padres cansados').",
        examples: [
          { es: "Una camiseta verde y unos pantalones azules.", ro: "Un tricou verde și niște pantaloni albaștri." },
          { es: "Mis tíos son muy simpáticos.", ro: "Unchiul și mătușa mea sunt foarte simpatici." },
        ],
      },
    ],
    castellanoNuance:
      "Când spui '¿Qué tal la película?' și răspunzi cu '¡Buena!' sau '¡Buenísima!', adjectivul stă singur fără substantiv, așa că păstrează forma întreagă (la fel: 'Este coche es muy bueno', nu 'muy buen').",
    commonPitfalls: [
      "Spunerea 'un bueno amigo' sau 'el tercero día' — corect este 'un buen amigo' și 'el tercer día'.",
      "Confuzia 'un viejo amigo' (îl cunosc de mult) cu 'un amigo viejo' (are vârstă înaintată).",
      "Folosirea formei 'gran' la plural — la plural este mereu 'grandes' ('grandes amigos').",
    ],
    exercises: [
      {
        id: "a2-adj-1",
        type: "multiple_choice",
        prompt: "Ce înseamnă expresia 'Es un viejo amigo mío'?",
        options: [
          "Este un prieten bătrân ca vârstă.",
          "Este un prieten vechi (de mult timp).",
          "Este un fost prieten.",
          "Este un prieten sărac.",
        ],
        correctAnswer: "Este un prieten vechi (de mult timp).",
        explanation: "'Viejo' pus înaintea substantivului exprimă o relație îndelungată în timp, nu vârsta persoanei.",
      },
      {
        id: "a2-adj-2",
        type: "fill_blank",
        prompt: "Completează forma corectă (apocopa): Fue el ____ (primero) concierto de mi vida.",
        correctAnswer: "primer",
        explanation: "Înainte de substantiv masculin singular ('concierto'), 'primero' se scurtează la 'primer'.",
      },
      {
        id: "a2-adj-3",
        type: "multiple_choice",
        prompt: "Care variantă este corectă pentru 'o idee grozavă'?",
        options: ["una grande idea", "una gran idea", "un gran idea", "una buen idea"],
        correctAnswer: "una gran idea",
        explanation: "'Grande' devine 'gran' înainte de orice substantiv singular, inclusiv feminin ('una gran idea').",
      },
    ],
  },

  // ================= B2 (+3) =================
  {
    id: "b2-pluscuamperfecto-futuro-perfecto",
    level: "B2",
    title: "Timpuri Compuse Avansate",
    subtitle: "Pluscuamperfecto, Futuro Perfecto (probabilitate în trecut) și Condicional Perfecto",
    category: "Timpuri Verbale",
    estimatedMinutes: 13,
    overview:
      "La nivelul B2 nu mai povestești doar ce s-a întâmplat: stabilești ordinea exactă a evenimentelor trecute ('había salido'), faci deducții despre trecut ('¿Se habrá olvidado?') și exprimi regrete sau situații ireale ('habría llegado a tiempo'). Toate folosesc auxiliarul 'haber' + participiul invariabil.",
    keyRules: [
      {
        rule: "Pretérito Pluscuamperfecto (mai mult ca perfect)",
        description:
          "Se formează din imperfectul lui 'haber' (había, habías, había, habíamos, habíais, habían) + participiu. Exprimă o acțiune anterioară unei alte acțiuni din trecut.",
        examples: [
          { es: "Cuando llegué a la estación, el tren ya había salido.", ro: "Când am ajuns la gară, trenul plecase deja." },
          { es: "Nunca había probado el gazpacho antes de ir a Andalucía.", ro: "Nu gustasem niciodată gazpacho înainte să merg în Andaluzia." },
        ],
      },
      {
        rule: "Futuro Perfecto (acțiune încheiată înainte de viitor + deducție în trecut)",
        description:
          "Se formează cu viitorul lui 'haber' (habré, habrás, habrá, habremos, habréis, habrán) + participiu. În Spania se folosește extrem de des pentru presupuneri despre trecutul apropiat!",
        examples: [
          { es: "Para las diez ya habré terminado el informe.", ro: "Până la zece voi fi terminat raportul." },
          { es: "¿Dónde está Marta? — No sé, habrá salido a comprar.", ro: "Unde e Marta? — Nu știu, o fi ieșit la cumpărături.", note: "Ipoteză foarte frecventă în Spania!" },
        ],
      },
      {
        rule: "Condicional Perfecto (regret, ipoteză trecută, probabilitate anterioară)",
        description:
          "Se formează cu condiționalul lui 'haber' (habría, habrías, habría, habríamos, habríais, habrían) + participiu. Exprimă ce s-ar fi întâmplat în condiții diferite (adesea pereche cu 'si + hubiera/hubiese').",
        examples: [
          { es: "Si me hubieras avisado antes, habría ido contigo.", ro: "Dacă m-ai fi anunțat mai devreme, aș fi mers cu tine." },
          { es: "Yo en tu lugar habría aceptado la oferta.", ro: "Eu în locul tău aș fi acceptat oferta." },
        ],
      },
    ],
    castellanoNuance:
      "Participiul după 'haber' rămâne MEREU invariabil la masculin singular (hemos llegado, habían escrito, habrá visto). Nu îl acordați niciodată cu subiectul sau cu pronumele (nu 'habían escritas'!).",
    commonPitfalls: [
      "Acordarea participiului cu subiectul feminin/plural: 'Las cartas que había escritas' -> corect: 'Las cartas que había escrito'.",
      "Folosirea viitorului simplu în loc de Futuro Perfecto pentru ipoteze despre trecut ('Habrá salido ya' vs 'Saldrá ya').",
      "Uitarea participiilor neregulate: abierto, dicho, escrito, hecho, muerto, puesto, roto, visto, vuelto.",
    ],
    exercises: [
      {
        id: "b2-comp-1",
        type: "multiple_choice",
        prompt: "Cum exprimi în spaniola naturală din Spania ipoteza 'Oare de ce nu a venit? O fi pierdut autobuzul.'?",
        options: [
          "Perdió el autobús probablemente siempre.",
          "Habrá perdido el autobús.",
          "Perdería el autobús mañana.",
          "Había perdido el autobús.",
        ],
        correctAnswer: "Habrá perdido el autobús.",
        explanation: "Futuro Perfecto ('habrá perdido') este forma idiomatică în Spania pentru deducții/presupuneri despre o acțiune recent încheiată.",
      },
      {
        id: "b2-comp-2",
        type: "fill_blank",
        prompt: "Completează corect cu Pluscuamperfecto: Cuando llamaste, nosotros ya ____ ____ (salir).",
        correctAnswer: "habíamos salido",
        explanation: "Acțiunea de a pleca a avut loc înainte de apel -> Pretérito Pluscuamperfecto: 'habíamos salido'.",
      },
      {
        id: "b2-comp-3",
        type: "multiple_choice",
        prompt: "Care variantă completează corect: 'Si hubiese tenido dinero, ____ ese piso.'?",
        options: ["compraba", "habría comprado", "habré comprado", "compro"],
        correctAnswer: "habría comprado",
        explanation: "Condiționala ireală în trecut (tip III) combină 'si + hubiera/hubiese + participio' cu 'habría + participio'.",
      },
    ],
  },
  {
    id: "b2-subjuntivo-adjetivales-concesivas",
    level: "B2",
    title: "Subjonctivul în Relative și Concesive",
    subtitle: "Aunque, busco un piso que tenga... și subordonatele cu para que / sin que / con tal de que",
    category: "Gramatică",
    estimatedMinutes: 14,
    overview:
      "Cea mai elegantă abilitate a nivelului B2 este să folosești indicativul și subjonctivul pentru a schimba subtil sensul exact al propoziției: dacă un lucru EXISTĂ și îl cunoști (indicativ) vs dacă îl cauți sau e ipotetic (subjonctiv); respectiv un fapt sigur după 'aunque' vs o presupunere.",
    keyRules: [
      {
        rule: "Propozițiile relative: cunoscut (indicativ) vs necunoscut/negat (subjonctiv)",
        description:
          "Dacă antecedentul există și este specific, verbul din propoziția relativă (que, donde, quien) stă la INDICATIV. Dacă este necunoscut, căutat ipotetic sau negat (no hay nadie que..., no conozco a ningún...), stă obligatoriu la SUBJONCTIV.",
        examples: [
          { es: "Tengo un piso que tiene terraza.", ro: "Am un apartament care are terasă.", note: "Apartament cunoscut -> indicativ" },
          { es: "Busco un piso que tenga terraza.", ro: "Caut un apartament care să aibă terasă.", note: "Ipotetic / încă negăsit -> subjonctiv" },
          { es: "No hay nadie que sepa toda la verdad.", ro: "Nu există nimeni care să știe tot adevărul.", note: "Antecedent negat -> subjonctiv" },
        ],
      },
      {
        rule: "Aunque + Indicativ vs Aunque + Subjonctiv",
        description:
          "'Aunque' (deși / chiar dacă) + INDICATIV introduce un fapt real și confirmat de vorbitor. 'Aunque' + SUBJONCTIV prezintă o ipoteză, o posibilitate viitoare sau o informație pe care vorbitorul o minimizează/nu o confirmă.",
        examples: [
          { es: "Aunque llueve, vamos a salir.", ro: "Deși plouă (știu sigur că plouă acum), o să ieșim." },
          { es: "Aunque llueva mañana, vamos a salir.", ro: "Chiar dacă o să plouă mâine (ipoteză), o să ieșim." },
          { es: "Aunque sea caro, merece la pena.", ro: "Chiar dacă ar fi / este scump (nu contează prețul), merită." },
        ],
      },
      {
        rule: "Conectorii care cer MEREU subjonctiv",
        description:
          "Anumite locuțiuni conjuncționale declanșează automat subjonctivul ori de câte ori au subiecte diferite: para que (ca să), sin que (fără ca să), antes de que (înainte să), con tal de que (cu condiția să), a menos que / a no ser que (doar dacă nu / cu excepția cazului în care).",
        examples: [
          { es: "Te lo explico despacio para que lo entiendas.", ro: "Îți explic rar ca să înțelegi." },
          { es: "Salimos sin que nadie se diera cuenta.", ro: "Am ieșit fără ca nimeni să își dea seama." },
          { es: "Iremos a la playa a menos que llueva.", ro: "Vom merge la plajă dacă nu cumva plouă." },
        ],
      },
    ],
    castellanoNuance:
      "În Spania, conectorul 'como + subjonctiv' ('Como llegues tarde, me voy') exprimă o avertizare sau condiție negativă puternică — nu îl confunda cu 'como + indicativ', care arată cauza ('Como llegaste tarde, me fui').",
    commonPitfalls: [
      "Folosirea indicativului după 'busco alguien que...' — corect este 'Busco a alguien que hable español'.",
      "Folosirea indicativului după 'antes de que', 'sin que' sau 'para que' — acestea cer ÎNTOTDEAUNA subjonctiv.",
      "Uitarea prepoziției 'que' atunci când subiectele diferă: 'para estudiar' (același subiect) vs 'para que tú estudies' (subiecte diferite).",
    ],
    exercises: [
      {
        id: "b2-rel-1",
        type: "multiple_choice",
        prompt: "Completează corect: 'Necesito un asistente que ____ (hablar) alemán y español.'",
        options: ["habla", "hable", "hablaba", "hablará"],
        correctAnswer: "hable",
        explanation: "Asistentul nu este încă găsit (antecedent necunoscut/căutat), deci relativa cere prezentul subjonctiv: 'hable'.",
      },
      {
        id: "b2-rel-2",
        type: "fill_blank",
        prompt: "Completează cu subjonctivul potrivit: Te lo digo antes de que ____ (ser) demasiado tarde.",
        correctAnswer: "sea",
        explanation: "'Antes de que' cere obligatoriu subjonctivul în orice context: 'sea'.",
      },
      {
        id: "b2-rel-3",
        type: "multiple_choice",
        prompt: "Care este diferența între 'Aunque está cansado' și 'Aunque esté cansado'?",
        options: [
          "Nu există nicio diferență.",
          "Cu indicativ ('está') constatăm un fapt real; cu subjonctiv ('esté') vorbim despre o ipoteză sau minimizăm oboseala.",
          "Cu subjonctiv se referă exclusiv la trecut.",
          "Cu indicativ se folosește doar în întrebări.",
        ],
        correctAnswer: "Cu indicativ ('está') constatăm un fapt real; cu subjonctiv ('esté') vorbim despre o ipoteză sau minimizăm oboseala.",
        explanation: "După 'aunque', indicativul confirmă realitatea, iar subjonctivul exprimă ipoteza sau indiferența față de obstacol.",
      },
    ],
  },
  {
    id: "b2-conectores-marcadores-discursivos",
    level: "B2",
    title: "Conectorii și Marcatorii Discursivi",
    subtitle: "Cum legi argumente, nuanțezi opinii și suni natural în conversație și la DELE B2",
    category: "Expresii și Argou",
    estimatedMinutes: 12,
    overview:
      "Diferența dintre un vorbitor B1 și unul B2 se vede imediat în felul în care leagă ideile. În locul repetițiilor simple cu 'y', 'pero' și 'porque', spaniola oferă marcatori preciși pentru contrast, consecință, reformulare și structurarea discursului atât în scris, cât și în conversația de zi cu zi.",
    keyRules: [
      {
        rule: "Contrast și opoziție (în loc de 'pero' la fiecare frază)",
        description:
          "Pentru a contrasta elegant două idei folosim: sin embargo (însă / totuși), no obstante (cu toate acestea, mai formal), en cambio / por el contrario (în schimb / dimpotrivă), mientras que (în timp ce), ahora bien (bineînțeles, însă — introduce o rezervă).",
        examples: [
          { es: "El piso es pequeño; sin embargo, tiene muchísima luz.", ro: "Apartamentul e mic; totuși, are foarte multă lumină." },
          { es: "A mí me encanta la montaña; en cambio, mi pareja prefiere la playa.", ro: "Mie îmi place muntele; în schimb, partenerul meu preferă plaja." },
        ],
      },
      {
        rule: "Consecință și cauză",
        description:
          "Consecință: por lo tanto (prin urmare), así que (așa că — foarte colocvial!), de ahí que + SUBJONCTIV (de aici rezultă că). Cauză: ya que / puesto que / dado que (întrucât / având în vedere că).",
        examples: [
          { es: "No me queda saldo, así que te llamo luego.", ro: "Nu mai am credit, așa că te sun mai târziu." },
          { es: "Ha llovido mucho; por lo tanto, el partido se ha suspendido.", ro: "A plouat mult; prin urmare, meciul s-a suspendat." },
          { es: "Ya que estás aquí, échame una mano con esto.", ro: "Dacă tot ești aici, dă-mi o mână de ajutor cu asta." },
        ],
      },
      {
        rule: "Reformulare, adăugare și concluzie în vorbirea spaniolă",
        description:
          "Reformulare: es decir / o sea (adică — 'o sea' e omniprezent în Spania!). Adăugare: además (în plus), incluso (chiar și), es más (ba mai mult). Concluzie: en definitiva / a fin de cuentas (la urma urmei), al menos (cel puțin).",
        examples: [
          { es: "No viene hoy, o sea, que tenemos que cambiar el plan.", ro: "Nu vine azi, adică trebuie să schimbăm planul." },
          { es: "A fin de cuentas, lo importante es disfrutar del viaje.", ro: "La urma urmei, important este să ne bucurăm de călătorie." },
        ],
      },
    ],
    castellanoNuance:
      "În spaniola vorbită din Spania, 'es decir' și 'no obstante' sună academic; între prieteni vei auzi mult mai des 'o sea', 'total que' (pe scurt / deci), 'vamos' (adică / cum să zic) și 'la verdad es que' (adevărul e că).",
    commonPitfalls: [
      "Folosirea lui 'de ahí que' cu indicativ — 'de ahí que' cere OBLIGATORIU subjonctiv ('de ahí que no pueda venir').",
      "Scrierea 'sinembargo' într-un singur cuvânt — corect este mereu 'sin embargo' și se desparte prin virgulă.",
      "Confuzia dintre 'a pesar de que' (urmat de verb conjugat) și 'a pesar de' (urmat de substantiv sau infinitiv).",
    ],
    exercises: [
      {
        id: "b2-con-1",
        type: "multiple_choice",
        prompt: "Care conector se potrivește cel mai bine: 'No estudió nada; ____, aprobó el examen.'?",
        options: ["por lo tanto", "sin embargo", "ya que", "o sea"],
        correctAnswer: "sin embargo",
        explanation: "Există un contrast clar între a nu studia și a lua examenul, deci folosim 'sin embargo' (totuși / însă).",
      },
      {
        id: "b2-con-2",
        type: "fill_blank",
        prompt: "Completează forma verbală: Es muy tímido; de ahí que nunca ____ (hablar) en público.",
        correctAnswer: "hable",
        explanation: "Conectorul 'de ahí que' cere obligatoriu modul subjonctiv: 'hable'.",
      },
      {
        id: "b2-con-3",
        type: "multiple_choice",
        prompt: "Ce expresie folosesc spaniolii colocvial pentru 'adică'?",
        options: ["no obstante", "o sea", "por consiguiente", "a fin de cuentas"],
        correctAnswer: "o sea",
        explanation: "'O sea' este varianta colocvială extrem de frecventă în Spania pentru 'es decir' (adică).",
      },
    ],
  },
];
