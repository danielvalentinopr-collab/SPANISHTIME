import { LessonGuide } from "../types";

export const LESSON_GUIDES_PART_3: Record<string, LessonGuide> = {
  "a1-numeros-hora-fechas": {
    accent: "blue",
    readTimeMinutes: 18,
    lead:
      "Ghidul complet și verificat al numeralelor în spaniolă: toate numeralele cardinale (0–1 miliard), numeralele ordinale (1.º–10.º), ceasul (inclusiv formatul 24h), părțile zilei care înlocuiesc AM/PM în Spania, cele 7 zile ale săptămânii, cele 12 luni și cele 4 anotimpuri.",
    chapters: [
      {
        heading: "1. Numeralele cardinale: cum se numesc toate (0–1.000.000.000)",
        paragraphs: [
          "De la 0 la 15 fiecare număr are un nume propriu. De la 16 la 19 combinăm 'dieci-' + unitatea într-un singur cuvânt. De la 21 la 29 combinăm 'veinti-' + unitatea într-un singur cuvânt (cu tilde la veintidós, veintitrés, veintiséis). De la 31 la 99 scriem separat cu 'y': treinta y uno, cuarenta y cinco, noventa y nueve.",
          "La 100 fix spunem 'cien', iar între 101 și 199 spunem 'ciento' (ciento uno, ciento cincuenta). Sutele 200–900 se acordă obligatoriu în gen: doscientos/doscientas, quinientos/quinientas. Nu spunem niciodată 'un mil', ci doar 'mil'. 'Un millón' cere mereu prepoziția 'de' înaintea unui substantiv ('un millón de euros'), iar miliardul se spune 'mil millones' (nu 'billón'!).",
        ],
        highlights: [
          { label: "Apocopa obligatorie", text: "uno -> un euro · veintiuno -> veintiún años · treinta y uno -> treinta y un días (înainte de substantiv masculin singular)." },
          { label: "Acord feminin", text: "una casa · veintiuna páginas · doscientas personas · quinientas fotos." },
        ],
      },
      {
        heading: "2. Numeralele ordinale (1.º–10.º) și apocopa",
        paragraphs: [
          "Ordinalele arată ordinea: primero/a, segundo/a, tercero/a, cuarto/a, quinto/a, sexto/a, séptimo/a, octavo/a, noveno/a, décimo/a. Înaintea unui substantiv masculin singular, 'primero' devine 'primer' și 'tercero' devine 'tercer': el primer piso, el tercer día. La feminin păstrează mereu -a (la primera vez, la tercera calle). După 10, în Spania se folosesc curent numerele cardinale: el piso once, el siglo XXI (veintiuno).",
        ],
      },
      {
        heading: "3. Ceasul, părțile zilei și echivalentul lui AM / PM în Spania",
        paragraphs: [
          "Pentru ora 1 spunem singularul 'Es la una'. Pentru 2–12 spunem 'Son las...'. Până la :30 adăugăm 'y' (y cuarto, y media). Între :35 și :59 scădem din ora următoare cu 'menos' (menos cuarto = fără un sfert). În Spania nu spunem AM/PM în conversație, ci precizăm partea zilei cu 'de la' (la oră fixă) sau 'por la' (perioadă generală).",
        ],
        highlights: [
          { label: "Oră fixă = DE LA", text: "Son las cinco de la tarde. Quedamos a las diez de la noche." },
          { label: "Fără oră fixă = POR LA", text: "Estudio por la mañana. Salgo a pasear por la tarde." },
        ],
      },
    ],
    formulas: [
      {
        title: "Formula orei și a părții zilei",
        parts: [
          { text: "Es la una / Son las ...", tone: "blue", label: "Ora" },
          { text: "y cuarto / y media / menos cuarto", tone: "slate", label: "Minute" },
          { text: "de la mañana / tarde / noche", tone: "blue", label: "Echivalent AM/PM" },
        ],
        exampleEs: "Quedamos a las ocho menos cuarto de la tarde.",
        exampleRo: "Ne întâlnim la 8 fără un sfert seara (7:45 PM).",
      },
      {
        title: "Formula datei complete",
        parts: [
          { text: "Hoy es", tone: "blue" },
          { text: "[zi — literă mică]", tone: "slate" },
          { text: "[număr] de [lună — literă mică] de [an]", tone: "blue" },
        ],
        exampleEs: "Hoy es viernes, 12 de junio de 2026.",
        exampleRo: "Azi este vineri, 12 iunie 2026.",
      },
    ],
    tables: [
      {
        title: "Numeralele cardinale 0–20",
        headers: ["0–6", "7–13", "14–20"],
        rows: [
          ["0 cero", "7 siete", "14 catorce"],
          ["1 uno / un / una", "8 ocho", "15 quince"],
          ["2 dos", "9 nueve", "16 dieciséis"],
          ["3 tres", "10 diez", "17 diecisiete"],
          ["4 cuatro", "11 once", "18 dieciocho"],
          ["5 cinco", "12 doce", "19 diecinueve"],
          ["6 seis", "13 trece", "20 veinte"],
        ],
      },
      {
        title: "21–29, zecile, sutele, miile și milioanele",
        headers: ["21–29 (legate)", "Zecile (30–90)", "Sute, mii și milioane"],
        rows: [
          ["21 veintiuno (-ún/-una)", "30 treinta", "100 cien / 101 ciento uno"],
          ["22 veintidós", "40 cuarenta", "200 doscientos/as · 300 trescientos/as"],
          ["23 veintitrés", "50 cincuenta", "400 cuatrocientos/as · 500 quinientos/as"],
          ["24 veinticuatro", "60 sesenta", "600 seiscientos/as · 700 setecientos/as"],
          ["25 veinticinco · 26 veintiséis", "70 setenta", "800 ochocientos/as · 900 novecientos/as"],
          ["27 veintisiete · 28 veintiocho", "80 ochenta", "1.000 mil · 2.000 dos mil"],
          ["29 veintinueve", "90 noventa", "1.000.000 un millón de · 10⁹ mil millones"],
        ],
      },
      {
        title: "Numeralele ordinale (1.º–10.º)",
        headers: ["Loc", "Masculin", "Feminin"],
        rows: [
          ["1.º / 1.ª", "primero (primer + subst.)", "primera"],
          ["2.º / 2.ª", "segundo", "segunda"],
          ["3.º / 3.ª", "tercero (tercer + subst.)", "tercera"],
          ["4.º / 5.º", "cuarto / quinto", "cuarta / quinta"],
          ["6.º / 7.º", "sexto / séptimo", "sexta / séptima"],
          ["8.º / 9.º / 10.º", "octavo / noveno / décimo", "octava / novena / décima"],
        ],
      },
      {
        title: "Ceasul și părțile zilei (echivalent AM / PM în Spania)",
        headers: ["Interval", "În spaniolă (oră fixă)", "Echivalent"],
        rows: [
          ["00:00", "Es medianoche", "Miezul nopții (12:00 AM)"],
          ["00:00 – 06:00", "de la madrugada", "Noaptea târziu / spre zori (AM)"],
          ["06:00 – 12:00 (~14:00)", "de la mañana", "Dimineața (AM)"],
          ["12:00 – 14:00", "al mediodía", "La prânz"],
          ["14:00 – 20:30 / 21:00", "de la tarde", "După-amiaza / seara devreme (PM)"],
          ["21:00 – 00:00", "de la noche", "Seara / noaptea (PM)"],
        ],
      },
      {
        title: "Zilele săptămânii, lunile anului și anotimpurile",
        headers: ["Zile (masculine, fără 'en')", "Luni (literă mică)", "Anotimpuri (cu 'en')"],
        rows: [
          ["lunes · martes", "enero · febrero · marzo", "la primavera (en primavera)"],
          ["miércoles · jueves", "abril · mayo · junio", "el verano (en verano)"],
          ["viernes", "julio · agosto · septiembre", "el otoño (en otoño)"],
          ["sábado · domingo", "octubre · noviembre · diciembre", "el invierno (en invierno)"],
        ],
      },
    ],
    dialogue: {
      title: "Stabilirea unei întâlniri în Madrid",
      context: "Doi prieteni stabilesc ora la telefon.",
      lines: [
        { speaker: "Ana", es: "¿A qué hora llega tu tren el sábado?", ro: "La ce oră ajunge trenul tău sâmbătă?" },
        { speaker: "Carlos", es: "A las cinco menos cuarto de la tarde. ¿Nos vemos a las cinco y media?", ro: "La 5 fără un sfert după-amiaza (16:45). Ne vedem la 5 și jumătate?" },
        { speaker: "Ana", es: "¡Vale, perfecto! Y luego cenamos sobre las nueve y media de la noche.", ro: "Bine, perfect! Și apoi cinăm pe la 9 și jumătate seara (21:30)." },
      ],
    },
    memoryTip:
      "Cu oră fixă folosești 'DE LA' (a las cinco de la tarde); fără oră fixă folosești 'POR LA' (estudio por la tarde). Iar zilele și lunile se scriu MEREU cu literă mică!",
  },

  "a1-hay-vs-estar": {
    accent: "blue",
    readTimeMinutes: 10,
    lead:
      "Cea mai rapidă metodă să suni natural încă de la A1 este să separi clar: 'hay' (există ceva nedefinit), 'está/están' (unde se află ceva cunoscut), 'tener' (senzații fizice) și 'hacer' (vremea).",
    chapters: [
      {
        heading: "1. Testul de 2 secunde: HAY vs ESTÁ / ESTÁN",
        paragraphs: [
          "Uită-te la cuvântul care urmează imediat după verb. Dacă ai un articol nehotărât (un, una, unos, unas), un număr (dos, tres), 'mucho/poco/bastante' sau nimic deloc -> folosește HAY. Dacă ai articol hotărât (el, la, los, las), posesiv (mi, tu, su), demonstrativ (este, ese) sau nume propriu -> folosește ESTÁ sau ESTÁN.",
        ],
      },
      {
        heading: "2. Stările corpului și vremea",
        paragraphs: [
          "Senzațiile personale nu folosesc 'estar', ci 'tener': tengo hambre, tengo sed, tengo frío, tengo calor, tengo sueño, tengo miedo, tengo prisa, tengo razón. Vremea exterioară folosește 'hacer': hace sol, hace buen tiempo, hace frío, hace viento.",
        ],
      },
    ],
    formulas: [
      {
        title: "Existență vs Localizare",
        parts: [
          { text: "HAY", tone: "blue", label: "invariabil" },
          { text: "un / dos / mucho + substantiv", tone: "slate" },
        ],
        exampleEs: "Hay una farmacia cerca del metro.",
        exampleRo: "Este o farmacie aproape de metrou.",
      },
      {
        title: "Localizare precisă",
        parts: [
          { text: "EL / LA / MI", tone: "blue" },
          { text: "ESTÁ / ESTÁN", tone: "blue" },
          { text: "en + loc", tone: "slate" },
        ],
        exampleEs: "La farmacia está enfrente del parque.",
        exampleRo: "Farmacia este vizavi de parc.",
      },
    ],
    tables: [
      {
        title: "Comparație directă pentru români",
        headers: ["În română", "În spaniolă", "Atenție"],
        rows: [
          ["Este o carte pe masă.", "Hay un libro en la mesa.", "Nehotărât -> hay"],
          ["Cartea este pe masă.", "El libro está en la mesa.", "Hotărât -> está"],
          ["Mi-e foame / frig.", "Tengo hambre / frío.", "Cu tener, nu estar"],
          ["E cald / frig afară.", "Hace calor / frío.", "Cu hacer, nu es/está"],
        ],
      },
    ],
    memoryTip:
      "Întreabă-te mereu: 'Îi știu deja identitatea?' Dacă NU -> HAY. Dacă DA -> ESTÁ/ESTÁN.",
  },

  "a1-preguntas-interrogativos": {
    accent: "blue",
    readTimeMinutes: 10,
    lead:
      "Spaniola îți anunță întrebarea din prima literă cu '¿' și marchează orice cuvânt interogativ cu accent grafic (tilde). Regula dintre 'qué' și 'cuál' îți oferă claritate maximă.",
    chapters: [
      {
        heading: "1. Qué vs Cuál fără confuzii",
        paragraphs: [
          "Înaintea unui substantiv în Spania folosim aproape mereu 'qué': '¿Qué libro lees?', '¿Qué hora es?', '¿Qué música te gusta?'. Pentru definiții ('¿Qué es esto?') folosim tot 'qué'. În schimb, înainte de verbul 'ser' când cerem o informație specifică (nume, număr, adresă, preferință), folosim obligatoriu 'cuál/cuáles': '¿Cuál es tu número?', '¿Cuál es tu color favorito?'.",
        ],
      },
      {
        heading: "2. Prepozițiile stau întotdeauna la început",
        paragraphs: [
          "Spre deosebire de engleză, prepoziția merge direct în fața cuvântului interogativ: '¿De dónde eres?', '¿Con quién vives?', '¿En qué trabajas?', '¿Para qué sirve esto?'.",
        ],
      },
    ],
    formulas: [
      {
        title: "Structura întrebării cu prepoziție",
        parts: [
          { text: "¿ + Prepoziție", tone: "blue" },
          { text: "Interogativ (cu tilde)", tone: "blue" },
          { text: "Verb + Rest?", tone: "slate" },
        ],
        exampleEs: "¿Con quién sales hoy por la noche?",
        exampleRo: "Cu cine ieși diseară?",
      },
    ],
    tables: [
      {
        title: "Cuvintele interogative esențiale",
        headers: ["Interogativ", "Sens", "Exemplu"],
        rows: [
          ["¿Qué?", "Ce? / Care (+ subst.)", "¿Qué película vemos?"],
          ["¿Cuál / Cuáles?", "Care? (+ ser / alegere)", "¿Cuál es tu correo?"],
          ["¿Quién / Quiénes?", "Cine?", "¿Quién llama?"],
          ["¿Dónde / Adónde / De dónde?", "Unde / Încotro / De unde", "¿Adónde vais ahora?"],
          ["¿Cuánto/a/os/as?", "Cât / Câtă / Câți / Câte", "¿Cuántos años tienes?"],
          ["¿Por qué?", "De ce?", "¿Por qué llegas tarde?"],
        ],
      },
    ],
    memoryTip:
      "Ține minte cele 4 forme ale lui 'de ce / pentru că': ¿por qué? (întrebare), porque (răspuns), el porqué (motivul — substantiv), por que (pentru care).",
  },

  "a1-negacion-palabras-indefinidas": {
    accent: "blue",
    readTimeMinutes: 9,
    lead:
      "Negația spaniolă este soră bună cu cea românească: 'No veo nada' (Nu văd nimic) este perfect corect și obligatoriu. Singura excepție apare când cuvântul negativ trece primul înaintea verbului.",
    chapters: [
      {
        heading: "1. Dubla negație — două opțiuni echivalente",
        paragraphs: [
          "Dacă așezi cuvântul negativ DUPĂ verb, păstrezi 'no' în față: 'No como nunca carne', 'No conozco a nadie', 'No quiero nada'. Dacă îl muți ÎNAINTEA verbului, scoți 'no': 'Nunca como carne', 'Nadie me conoce', 'Nada me importa'.",
        ],
      },
      {
        heading: "2. También vs Tampoco",
        paragraphs: [
          "Când ești de acord cu ceva afirmativ spui 'también' ('Yo también' / 'A mí también'). Când ești de acord cu ceva negativ spui obligatoriu 'tampoco' ('Yo tampoco' / 'A mí tampoco').",
        ],
      },
    ],
    formulas: [
      {
        title: "Ordinea negației",
        parts: [
          { text: "NO + Verb + nada/nadie/nunca", tone: "blue", label: "după verb" },
          { text: "=", tone: "slate" },
          { text: "Nada/Nadie/Nunca + Verb", tone: "blue", label: "înaintea verbului" },
        ],
        exampleEs: "No viene nunca. = Nunca viene.",
        exampleRo: "Nu vine niciodată.",
      },
    ],
    tables: [
      {
        title: "Perechi pozitive vs negative",
        headers: ["Pozitiv", "Negativ", "Exemplu"],
        rows: [
          ["algo (ceva)", "nada (nimic)", "No quiero nada."],
          ["alguien (cineva)", "nadie (nimeni)", "No hay nadie en casa."],
          ["algún / alguna (vreun)", "ningún / ninguna (niciun)", "No tengo ningún problema."],
          ["siempre (mereu)", "nunca / jamás (niciodată)", "Nunca olvido las llaves."],
          ["también (și eu)", "tampoco (nici eu)", "Yo tampoco voy."],
        ],
      },
    ],
    memoryTip:
      "Când 'alguno' și 'ninguno' stau înaintea unui substantiv masculin singular, pierd '-o' și primesc tilde: algún día, ningún euro!",
  },

  "a2-estar-gerundio-perifrasis": {
    accent: "emerald",
    readTimeMinutes: 10,
    lead:
      "Construcția 'estar + gerundio' surprinde exact acțiunea aflată în desfășurare chiar acum. Simplă, invariabilă și cu doar câteva forme neregulate esențiale de reținut.",
    chapters: [
      {
        heading: "1. Cum formezi gerunziul în 5 secunde",
        paragraphs: [
          "La verbele în -AR adaugi '-ando' (hablando, trabajando). La verbele în -ER și -IR adaugi '-iendo' (comiendo, viviendo). Când rădăcina se termină în vocală (leer, oír, traer, caer, construir), '-iendo' devine '-yendo': leyendo, oyendo, trayendo.",
          "Verbele din grupa -IR cu alternanță vocalică trec la e->i (pidiendo, diciendo, sintiendo, viniendo, sirviendo) sau o->u (durmiendo, muriendo).",
        ],
      },
      {
        heading: "2. Poziția pronumelor și limitele de utilizare",
        paragraphs: [
          "Pronumele se pun ori înaintea lui 'estar' ('Me estoy preparando'), ori lipite la finalul gerunziului cu accent grafic ('Estoy preparándome'). Nu folosi gerunziul pentru viitor ('Mañana estoy yendo' este greșit — spune simplu 'Mañana voy').",
        ],
      },
    ],
    formulas: [
      {
        title: "Acțiunea în desfășurare",
        parts: [
          { text: "ESTAR (prezent / trecut)", tone: "emerald" },
          { text: "+ Gerundio (-ando / -iendo / -yendo)", tone: "emerald" },
        ],
        exampleEs: "Ahora mismo estoy leyendo una novela española.",
        exampleRo: "Chiar acum citesc un roman spaniol.",
      },
    ],
    tables: [
      {
        title: "Gerunzii neregulate frecvente",
        headers: ["Infinitiv", "Gerunziu", "Tip de schimbare"],
        rows: [
          ["dormir", "durmiendo", "o -> u"],
          ["pedir / decir / sentir", "pidiendo / diciendo / sintiendo", "e -> i"],
          ["leer / oír / traer", "leyendo / oyendo / trayendo", "i -> y între vocale"],
          ["ir", "yendo", "neregulat total"],
        ],
      },
    ],
    memoryTip:
      "Dacă lipești un pronume la finalul gerunziului, adaugă mereu accent pe vocala accentuată a terminației: hablándome, comiéndolo, diciéndote.",
  },

  "a2-saber-vs-conocer-pedir-preguntar": {
    accent: "emerald",
    readTimeMinutes: 10,
    lead:
      "Aceste patru perechi de verbe fac diferența imediată între un cursant și un vorbitor confortabil în Spania: saber/conocer, pedir/preguntar, llevar/traer și ir/venir.",
    chapters: [
      {
        heading: "1. Saber vs Conocer în prezent și trecut",
        paragraphs: [
          "Folosește SABER pentru informații, date, lecții și abilități urmate de infinitiv ('sé conducir', 'sé qué hora es'). Folosește CONOCER pentru oameni (cu 'a' personal: 'conozco a Elena'), orașe, localuri, filme și cărți.",
          "La Pretérito Indefinido, sensul se ascute și mai mult: 'supe la verdad' = am aflat adevărul; 'conocí a Marta' = am cunoscut-o pe Marta (prima întâlnire).",
        ],
      },
      {
        heading: "2. Perspectiva spațială din Spania: ¡Ya voy!",
        paragraphs: [
          "În română spui 'Vin imediat!' când mergi spre cel care te strigă. În spaniolă, punctul de plecare este locul TĂU actual: mergi spre celălalt, deci spui '¡Ya voy!' (și la telefon 'Voy para tu casa').",
        ],
      },
    ],
    formulas: [
      {
        title: "A ști vs A cunoaște",
        parts: [
          { text: "SABER + inf / que / interogativ", tone: "emerald" },
          { text: "|", tone: "slate" },
          { text: "CONOCER + (a) persoană / loc", tone: "emerald" },
        ],
        exampleEs: "Sé dónde está el bar y conozco al camarero.",
        exampleRo: "Știu unde e barul și îl cunosc pe chelner.",
      },
    ],
    tables: [
      {
        title: "Cele 4 perechi esențiale",
        headers: ["Verb 1", "Verb 2", "Diferență rapidă"],
        rows: [
          ["saber", "conocer", "informație / abilitate vs persoană / loc"],
          ["pedir", "preguntar", "a cere ceva concret vs a adresa o întrebare"],
          ["traer", "llevar", "a aduce spre mine vs a duce departe de mine"],
          ["venir", "ir", "a veni spre mine vs a merge spre tine / alt loc"],
        ],
      },
    ],
    memoryTip:
      "La restaurant sau bar în Spania nu întrebi cafeaua — o CEREȘTI: 'Voy a pedir un café con leche, por favor'.",
  },

  "a2-adjetivos-posicion-apocope": {
    accent: "emerald",
    readTimeMinutes: 9,
    lead:
      "În spaniolă, poziția unui adjectiv poate transforma sensul unei întregi fraze: 'un hombre pobre' nu are bani, dar 'un pobre hombre' îți trezește mila.",
    chapters: [
      {
        heading: "1. Când se scurtează adjectivele (apocopa)",
        paragraphs: [
          "Înaintea unui substantiv masculin singular, 'bueno', 'malo', 'primero' și 'tercero' pierd vocala finală '-o': 'buen libro', 'mal tiempo', 'primer piso', 'tercer día'. Adjectivele 'grande' devine 'gran' înainte de ORICE substantiv singular, fie masculin, fie feminin: 'un gran país', 'una gran ciudad'.",
        ],
      },
      {
        heading: "2. Nuanță obiectivă (după) vs subiectivă (înainte)",
        paragraphs: [
          "Adjectivele obiective de culoare, formă, naționalitate sau stare fizică stau DUPĂ substantiv ('una camisa blanca', 'un vino español'). Cele care schimbă sensul înainte de substantiv exprimă evaluare personală sau sens figurat.",
        ],
      },
    ],
    formulas: [
      {
        title: "Apocopa la singular",
        parts: [
          { text: "buen / mal / primer / tercer", tone: "emerald", label: "masc. sg." },
          { text: "|", tone: "slate" },
          { text: "gran", tone: "emerald", label: "masc. și fem. sg." },
        ],
        exampleEs: "Es un buen restaurante y una gran experiencia.",
        exampleRo: "Este un restaurant bun și o experiență grozavă.",
      },
    ],
    tables: [
      {
        title: "Schimbări celebre de sens",
        headers: ["După substantiv (literal)", "Înainte de substantiv (figurat)"],
        rows: [
          ["un hombre grande (înalt / masiv)", "un gran hombre (personalitate remarcabilă)"],
          ["un amigo viejo (în vârstă)", "un viejo amigo (prieten de mulți ani)"],
          ["un hombre pobre (sărac material)", "un pobre hombre (un biet om)"],
          ["una casa nueva (nou construită)", "una nueva casa (o altă casă)"],
        ],
      },
    ],
    memoryTip:
      "La plural nu există niciodată 'gran': spui mereu 'grandes amigos', 'grandes ciudades', 'buenos días', 'primeros pasos'.",
  },

  "b2-pluscuamperfecto-futuro-perfecto": {
    accent: "amber",
    readTimeMinutes: 13,
    lead:
      "Cele trei timpuri compuse de nivel B2 îți dau precizie totală pe axa timpului: trecut înainte de alt trecut (Pluscuamperfecto), deducție despre trecutul apropiat (Futuro Perfecto) și regret sau ipoteză nerealizată (Condicional Perfecto).",
    chapters: [
      {
        heading: "1. Trecutul dinaintea trecutului (Pluscuamperfecto)",
        paragraphs: [
          "Combină imperfectul lui 'haber' (había, habías, había, habíamos, habíais, habían) cu participiul invariabil. Este oglinda perfectă a mai-mult-ca-perfectului din română: 'Cuando llegamos, la película ya había empezado' (Când am ajuns, filmul începuse deja).",
        ],
      },
      {
        heading: "2. Deductivul spaniol cu Futuro Perfecto",
        paragraphs: [
          "În Spania, Futuro Perfecto (habré + participio) este extrem de folosit pentru presupuneri despre trecutul recent: '¿Has visto mis gafas? — Las habrás dejado en el coche' (Le-oi fi lăsat în mașină). La fel, 'No ha contestado; habrá estado ocupado' (O fi fost ocupat).",
        ],
      },
    ],
    formulas: [
      {
        title: "Structura celor 3 timpuri compuse",
        parts: [
          { text: "había / habré / habría", tone: "amber", label: "auxiliar" },
          { text: "+ Participio invariabil (-ado / -ido)", tone: "slate" },
        ],
        exampleEs: "Si me lo hubieras dicho, habría venido antes.",
        exampleRo: "Dacă mi-ai fi spus, aș fi venit mai devreme.",
      },
    ],
    tables: [
      {
        title: "Rezumat rapid B2 (cu exemple traduse)",
        headers: ["Timp", "Auxiliar", "Exemplu ES", "Traducere RO"],
        rows: [
          ["Pluscuamperfecto (anterior trecutului)", "había + part.", "Ya había salido cuando llegaste.", "Ieșise deja când ai ajuns."],
          ["Futuro Perfecto (viitor încheiat / ipoteză)", "habré + part.", "Lo habrá olvidado en casa.", "L-o fi uitat acasă."],
          ["Condicional Perfecto (regret ireal)", "habría + part.", "Habría ido contigo, pero llovía.", "Aș fi mers cu tine, dar ploua."],
        ],
      },
    ],
    memoryTip:
      "După verbul auxiliar 'haber', participiul NU se acordă niciodată: spune mereu 'habían salido', 'habrá escrito', 'habríamos hecho'.",
  },

  "b2-subjuntivo-adjetivales-concesivas": {
    accent: "amber",
    readTimeMinutes: 14,
    lead:
      "La B2, alegerea dintre indicativ și subjonctiv nu mai ține doar de liste de verbe — ea exprimă intenția, certitudinea sau caracterul ipotetic al vorbitorului.",
    chapters: [
      {
        heading: "1. Relativele: certitudine vs căutare/negație",
        paragraphs: [
          "Când vorbești despre un obiect sau o persoană concretă și existentă, păstrezi indicativul: 'Conozco un bar que pone tapas increíbles'. Când descrii ceva dorit, neidentificat sau inexistent, treci automat la subjonctiv: 'Busco un bar que ponga tapas increíbles', 'No conozco a nadie que hable japonés'.",
        ],
      },
      {
        heading: "2. Aunque și conectorii obligatorii de subjonctiv",
        paragraphs: [
          "După 'aunque', indicativul confirmă un fapt real cunoscut ('Aunque hace frío, salimos'), iar subjonctivul prezintă o ipoteză sau minimizează obstacolul ('Aunque haga frío mañana, saldremos'). Conectorii 'para que', 'sin que', 'antes de que', 'con tal de que' și 'a menos que' declanșează întotdeauna subjonctivul.",
        ],
      },
    ],
    formulas: [
      {
        title: "Testul relativelor",
        parts: [
          { text: "Cunoscut -> INDICATIV", tone: "amber" },
          { text: "|", tone: "slate" },
          { text: "Necunoscut / Negat -> SUBJONCTIV", tone: "amber" },
        ],
        exampleEs: "Busco a alguien que sepa conducir.",
        exampleRo: "Caut pe cineva care să știe să conducă.",
      },
    ],
    tables: [
      {
        title: "Conectori care cer subjonctiv",
        headers: ["Conector", "Traducere RO", "Exemplu ES", "Traducere RO exemplu"],
        rows: [
          ["para que", "ca să / pentru ca", "Te llamo para que vengas.", "Te sun ca să vii."],
          ["sin que", "fără ca să", "Salió sin que lo viéramos.", "A ieșit fără să-l vedem."],
          ["antes de que", "înainte să", "Limpia antes de que lleguen.", "Fă curat înainte să ajungă."],
          ["a menos que", "dacă nu cumva", "Vamos, a menos que llueva.", "Mergem, dacă nu cumva plouă."],
          ["con tal de que", "cu condiția să", "Acepto con tal de que sea claro.", "Accept cu condiția să fie clar."],
        ],
      },
    ],
    memoryTip:
      "Când subiectul este același în ambele părți ale frazei, folosește infinitiv fără 'que': 'Estudio para aprobar'. Când subiectele diferă, folosește 'que' + subjonctiv: 'Te ayudo para que apruebes'.",
  },

  "b2-conectores-marcadores-discursivos": {
    accent: "amber",
    readTimeMinutes: 12,
    lead:
      "Conectorii potriviți îți transformă frazele scurte într-un discurs fluent, articulat și natural, atât în conversațiile din Spania, cât și în probele scrise și orale DELE B2.",
    chapters: [
      {
        heading: "1. Contrast, consecință și reformulare",
        paragraphs: [
          "Încearcă să înlocuiești repetiția lui 'pero' cu 'sin embargo', 'no obstante' (formal) sau 'en cambio' (contrast paralel). Pentru consecință alternează 'así que' (colocvial) cu 'por lo tanto' (neutru/scris) și 'de ahí que + subjonctiv'.",
        ],
      },
      {
        heading: "2. Registru formal vs vorbirea din Spania",
        paragraphs: [
          "Într-un e-mail profesional scrie 'no obstante', 'por consiguiente', 'es decir', 'en cuanto a'. Într-un bar sau între prieteni vei auzi natural 'o sea', 'así que', 'total que', 'a fin de cuentas' și 'la verdad es que'.",
        ],
      },
    ],
    formulas: [
      {
        title: "Structura argumentului B2",
        parts: [
          { text: "En primer lugar ...", tone: "amber" },
          { text: "Sin embargo / Además ...", tone: "slate" },
          { text: "Por lo tanto / En definitiva ...", tone: "amber" },
        ],
        exampleEs: "Es caro; sin embargo, merece la pena, así que lo compramos.",
        exampleRo: "E scump; totuși merită, așa că îl cumpărăm.",
      },
    ],
    tables: [
      {
        title: "Conectorii pe funcții (Oral vs Formal, cu traduceri)",
        headers: ["Funcție", "Oral / Neutru (ES = RO)", "Formal / Scris (ES = RO)"],
        rows: [
          [
            "Contrast",
            "pero (dar) · en cambio (în schimb) · eso sí (asta da / totuși)",
            "sin embargo (totuși / însă) · no obstante (cu toate acestea) · por el contrario (dimpotrivă)",
          ],
          [
            "Consecință",
            "así que (așa că) · por eso (de aceea)",
            "por lo tanto (prin urmare) · por consiguiente (în consecință) · de ahí que + subj. (de aici rezultă că)",
          ],
          [
            "Cauză",
            "porque (pentru că) · es que (chestia e că) · ya que (din moment ce)",
            "puesto que (întrucât) · dado que (având în vedere că) · debido a (din cauza)",
          ],
          [
            "Reformulare",
            "o sea (adică) · vamos (cum să zic / adică)",
            "es decir (adică) · en otras palabras (cu alte cuvinte) · dicho de otro modo (altfel spus)",
          ],
          [
            "Adăugare",
            "además (în plus) · también (de asemenea) · encima (colac peste pupăză)",
            "asimismo (totodată) · es más (ba mai mult) · igualmente (în egală măsură)",
          ],
          [
            "Concluzie",
            "a fin de cuentas (la urma urmei) · total que (pe scurt / deci)",
            "en definitiva (în definitiv) · en conclusión (în concluzie) · en resumen (pe scurt)",
          ],
        ],
      },
      {
        title: "Dicționar rapid: cei mai utili 14 marcatori discursivi",
        headers: ["Marcator ES", "Traducere RO", "Registru", "Exemplu ES → RO"],
        rows: [
          ["sin embargo", "totuși, însă", "Neutru / Formal", "Es caro; sin embargo, dura años. (E scump; totuși, ține ani de zile.)"],
          ["no obstante", "cu toate acestea", "Formal", "No vino; no obstante, envió el informe. (N-a venit; cu toate acestea, a trimis raportul.)"],
          ["en cambio", "în schimb", "Neutru", "Ana cocina; yo, en cambio, lavo. (Ana gătește; eu, în schimb, spăl.)"],
          ["ahora bien", "bineînțeles, însă", "Formal", "Te ayudo; ahora bien, sé puntual. (Te ajut; însă fii punctual.)"],
          ["mientras que", "în timp ce", "Neutru", "Él lee mientras que tú duermes. (El citește în timp ce tu dormi.)"],
          ["así que", "așa că", "Oral / Uzual", "No hay pan, así que voy a comprar. (Nu e pâine, așa că mă duc să cumpăr.)"],
          ["por lo tanto", "prin urmare", "Neutru / Formal", "Falta dinero; por lo tanto, esperamos. (Lipsesc bani; prin urmare, așteptăm.)"],
          ["de ahí que", "de aici rezultă că (+ subj.)", "Formal", "Llueve; de ahí que no salgamos. (Plouă; de aici rezultă că nu ieșim.)"],
          ["ya que", "dacă tot, din moment ce", "Neutru", "Ya que estás libre, ven. (Dacă tot ești liber, vino.)"],
          ["puesto que", "întrucât", "Formal", "Puesto que nieva, cerramos. (Întrucât ninge, închidem.)"],
          ["o sea", "adică", "Oral (Spania)", "No viene, o sea, somos tres. (Nu vine, adică suntem trei.)"],
          ["es decir", "adică", "Neutru / Formal", "Es gratis, es decir, no pagas nada. (E gratuit, adică nu plătești nimic.)"],
          ["la verdad es que", "adevărul este că", "Oral / Uzual", "La verdad es que me encanta. (Adevărul e că îmi place mult.)"],
          ["a fin de cuentas", "la urma urmei", "Neutru / Oral", "A fin de cuentas, fue un éxito. (La urma urmei, a fost un succes.)"],
        ],
      },
    ],
    memoryTip:
      "Încearcă regula de aur DELE B2: nu începe trei fraze consecutive cu 'pero' sau 'y' — schimbă cel puțin una cu 'sin embargo', 'además' sau 'en cambio'.",
  },
};
