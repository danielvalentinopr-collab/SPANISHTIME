import { LessonFormulaPart } from "../types";

export type VerbMoodGroup = "indicativo" | "subjuntivo" | "imperativo" | "formas";

export interface VerbTenseGuideEntry {
  id: string;
  mood: VerbMoodGroup;
  moodLabel: string;
  name: string;
  roEquivalent: string;
  level: string;
  shortUse: string;
  markers: string;
  formulaParts: LessonFormulaPart[];
  irregulars: { verb: string; sample: string }[];
  examples: { es: string; ro: string }[];
  spainNote?: string;
}

export const ALL_SPANISH_TENSES: VerbTenseGuideEntry[] = [
  // ================= INDICATIVO (10) =================
  {
    id: "ind-presente",
    mood: "indicativo",
    moodLabel: "Indicativ",
    name: "Presente de Indicativo",
    roEquivalent: "Prezent",
    level: "A1",
    shortUse: "Fapte reale, obiceiuri zilnice, adevăruri generale și acțiuni din prezent.",
    markers: "siempre, todos los días, ahora, normalmente",
    formulaParts: [
      { text: "-AR", label: "hablar", tone: "blue" },
      { text: "-o · -as · -a · -amos · -áis · -an", label: "terminații", tone: "slate" },
      { text: "|", tone: "slate" },
      { text: "-ER / -IR", label: "comer / vivir", tone: "emerald" },
      { text: "-o · -es · -e · -emos/-imos · -éis/-ís · -en", label: "terminații", tone: "slate" },
    ],
    irregulars: [
      { verb: "ser", sample: "soy, eres, es, somos, sois, son" },
      { verb: "ir", sample: "voy, vas, va, vamos, vais, van" },
      { verb: "tener", sample: "tengo, tienes, tiene..." },
      { verb: "hacer", sample: "hago, haces, hace..." },
    ],
    examples: [
      { es: "Todos los días estudio español veinte minutos.", ro: "În fiecare zi studiez spaniolă douăzeci de minute." },
      { es: "¿Vosotros vivís cerca del centro?", ro: "Voi locuiți aproape de centru?" },
    ],
  },
  {
    id: "ind-perfecto-compuesto",
    mood: "indicativo",
    moodLabel: "Indicativ",
    name: "Pretérito Perfecto Compuesto",
    roEquivalent: "Perfect compus (recent / azi)",
    level: "A2",
    shortUse: "Acțiuni trecute dintr-o perioadă încă deschisă sau experiențe de viață fără dată exactă.",
    markers: "hoy, esta semana, este año, ya, todavía no, alguna vez",
    formulaParts: [
      { text: "HABER (prezent)", label: "he · has · ha · hemos · habéis · han", tone: "blue" },
      { text: "+", tone: "slate" },
      { text: "PARTICIPIU", label: "-ado (-ar) / -ido (-er/-ir)", tone: "emerald" },
    ],
    irregulars: [
      { verb: "hacer", sample: "hecho" },
      { verb: "ver", sample: "visto" },
      { verb: "decir", sample: "dicho" },
      { verb: "escribir", sample: "escrito" },
      { verb: "abrir", sample: "abierto" },
    ],
    examples: [
      { es: "Esta mañana he tomado un café con leche.", ro: "Azi dimineață am băut o cafea cu lapte." },
      { es: "¿Habéis visto ya la nueva película?", ro: "Ați văzut deja filmul cel nou?" },
    ],
    spainNote: "În Spania se preferă mereu pentru tot ce s-a întâmplat azi sau săptămâna aceasta.",
  },
  {
    id: "ind-indefinido",
    mood: "indicativo",
    moodLabel: "Indicativ",
    name: "Pretérito Indefinido (Perfecto Simple)",
    roEquivalent: "Perfect simplu / compus (încheiat)",
    level: "A2",
    shortUse: "Acțiuni punctuale, complet încheiate într-un moment precis din trecut.",
    markers: "ayer, anoche, el lunes pasado, en 2020, hace dos días",
    formulaParts: [
      { text: "-AR", label: "hablar", tone: "amber" },
      { text: "-é · -aste · -ó · -amos · -asteis · -aron", label: "punctual", tone: "slate" },
      { text: "|", tone: "slate" },
      { text: "-ER / -IR", label: "comer / vivir", tone: "teal" },
      { text: "-í · -iste · -ió · -imos · -isteis · -ieron", label: "punctual", tone: "slate" },
    ],
    irregulars: [
      { verb: "ser / ir", sample: "fui, fuiste, fue, fuimos, fuisteis, fueron" },
      { verb: "tener", sample: "tuve, tuviste, tuvo..." },
      { verb: "hacer", sample: "hice, hiciste, hizo..." },
      { verb: "estar", sample: "estuve, estuviste, estuvo..." },
    ],
    examples: [
      { es: "Ayer fui al museo y comí en una terraza.", ro: "Ieri am fost la muzeu și am mâncat la o terasă." },
      { es: "El verano pasado viajasteis a Valencia.", ro: "Vara trecută ați călătorit la Valencia." },
    ],
  },
  {
    id: "ind-imperfecto",
    mood: "indicativo",
    moodLabel: "Indicativ",
    name: "Pretérito Imperfecto",
    roEquivalent: "Imperfect",
    level: "A2",
    shortUse: "Descrieri în trecut, obiceiuri repetate, vârstă, oră și fundalul unei povești.",
    markers: "antes, cuando era niño, siempre, a menudo, todos los veranos",
    formulaParts: [
      { text: "-AR", label: "hablar", tone: "indigo" },
      { text: "-aba · -abas · -aba · -ábamos · -abais · -aban", label: "descriptiv", tone: "slate" },
      { text: "|", tone: "slate" },
      { text: "-ER / -IR", label: "comer / vivir", tone: "blue" },
      { text: "-ía · -ías · -ía · -íamos · -íais · -ían", label: "accent pe í", tone: "slate" },
    ],
    irregulars: [
      { verb: "ser", sample: "era, eras, era, éramos, erais, eran" },
      { verb: "ir", sample: "iba, ibas, iba, íbamos, ibais, iban" },
      { verb: "ver", sample: "veía, veías, veía, veíamos, veíais, veían" },
    ],
    examples: [
      { es: "Cuando era pequeño, jugaba en el parque.", ro: "Când eram mic, mă jucam în parc." },
      { es: "Mientras dormíamos, empezó a llover.", ro: "În timp ce dormeam, a început să plouă." },
    ],
    spainNote: "Există doar 3 verbe neregulate în tot Imperfectul: ser, ir și ver!",
  },
  {
    id: "ind-pluscuamperfecto",
    mood: "indicativo",
    moodLabel: "Indicativ",
    name: "Pretérito Pluscuamperfecto",
    roEquivalent: "Mai-mult-ca-perfect",
    level: "B1",
    shortUse: "O acțiune trecută care s-a petrecut înaintea altei acțiuni tot din trecut.",
    markers: "ya, todavía no, antes de que, cuando llegué ya...",
    formulaParts: [
      { text: "HABER (imperfect)", label: "había · habías · había · habíamos · habíais · habían", tone: "indigo" },
      { text: "+", tone: "slate" },
      { text: "PARTICIPIU", label: "-ado / -ido", tone: "emerald" },
    ],
    irregulars: [
      { verb: "romper", sample: "había roto" },
      { verb: "volver", sample: "había vuelto" },
      { verb: "poner", sample: "había puesto" },
      { verb: "morir", sample: "había muerto" },
    ],
    examples: [
      { es: "Cuando llegué a casa, ya habían cenado.", ro: "Când am ajuns acasă, ei cinaseră deja." },
      { es: "Nunca antes había visitado Sevilla.", ro: "Niciodată înainte nu vizitasem Sevilla." },
    ],
  },
  {
    id: "ind-anterior",
    mood: "indicativo",
    moodLabel: "Indicativ",
    name: "Pretérito Anterior",
    roEquivalent: "Anterior imediat (literar)",
    level: "C1",
    shortUse: "Acțiune petrecută imediat înaintea altei acțiuni trecute; folosit aproape exclusiv în literatură.",
    markers: "apenas, en cuanto, tan pronto como (în texte vechi/literare)",
    formulaParts: [
      { text: "HABER (indefinido)", label: "hube · hubiste · hubo · hubimos · hubisteis · hubieron", tone: "slate" },
      { text: "+", tone: "slate" },
      { text: "PARTICIPIU", label: "-ado / -ido", tone: "amber" },
    ],
    irregulars: [
      { verb: "decir", sample: "hubo dicho" },
      { verb: "ver", sample: "hubo visto" },
      { verb: "hacer", sample: "hubo hecho" },
    ],
    examples: [
      { es: "Apenas hubo salido el tren, empezó a nevar.", ro: "De îndată ce a plecat trenul, a început să ningă." },
    ],
    spainNote: "În vorbirea zilnică este înlocuit de Indefinido sau Pluscuamperfecto.",
  },
  {
    id: "ind-futuro-simple",
    mood: "indicativo",
    moodLabel: "Indicativ",
    name: "Futuro Simple",
    roEquivalent: "Viitor simplu",
    level: "A2",
    shortUse: "Predicții, promisiuni, planuri viitoare și presupuneri în prezent (probabil e...).",
    markers: "mañana, el próximo año, pronto, dentro de una semana",
    formulaParts: [
      { text: "INFINITIV ÎNTREG", label: "hablar / comer / vivir", tone: "teal" },
      { text: "+", tone: "slate" },
      { text: "-é · -ás · -á · -emos · -éis · -án", label: "aceleași pentru toate", tone: "blue" },
    ],
    irregulars: [
      { verb: "tener", sample: "tendré" },
      { verb: "hacer", sample: "haré" },
      { verb: "poder", sample: "podré" },
      { verb: "salir", sample: "saldré" },
      { verb: "decir", sample: "diré" },
    ],
    examples: [
      { es: "Mañana te llamaré después del trabajo.", ro: "Mâine te voi suna după muncă." },
      { es: "¿Qué hora será? Serán las diez.", ro: "Cât o fi ceasul? O fi ora zece." },
    ],
  },
  {
    id: "ind-futuro-perfecto",
    mood: "indicativo",
    moodLabel: "Indicativ",
    name: "Futuro Perfecto",
    roEquivalent: "Viitor anterior",
    level: "B2",
    shortUse: "Acțiune care va fi deja încheiată înainte de un reper viitor sau presupunere în trecutul recent.",
    markers: "para mañana, dentro de un mes, ya, supongo que",
    formulaParts: [
      { text: "HABER (viitor)", label: "habré · habrás · habrá · habremos · habréis · habrán", tone: "teal" },
      { text: "+", tone: "slate" },
      { text: "PARTICIPIU", label: "-ado / -ido", tone: "emerald" },
    ],
    irregulars: [
      { verb: "escribir", sample: "habré escrito" },
      { verb: "volver", sample: "habrá vuelto" },
      { verb: "abrir", sample: "habrán abierto" },
    ],
    examples: [
      { es: "Para el viernes ya habré terminado el proyecto.", ro: "Până vineri voi fi terminat deja proiectul." },
      { es: "No contesta; habrá salido a comprar.", ro: "Nu răspunde; probabil a ieșit la cumpărături." },
    ],
  },
  {
    id: "ind-condicional-simple",
    mood: "indicativo",
    moodLabel: "Indicativ",
    name: "Condicional Simple",
    roEquivalent: "Condițional-optativ prezent",
    level: "B1",
    shortUse: "Ipoteze, dorințe, sfaturi diplomatice și cereri politicoase.",
    markers: "en tu lugar, si tuviera..., ¿podrías...?, me gustaría",
    formulaParts: [
      { text: "INFINITIV (sau rădăcină viitor)", label: "hablar / podr-", tone: "indigo" },
      { text: "+", tone: "slate" },
      { text: "-ía · -ías · -ía · -íamos · -íais · -ían", label: "accent pe í", tone: "violet" },
    ],
    irregulars: [
      { verb: "poder", sample: "podría" },
      { verb: "querer", sample: "querría" },
      { verb: "tener", sample: "tendría" },
      { verb: "hacer", sample: "haría" },
    ],
    examples: [
      { es: "¿Podrías hablar un poco más despacio?", ro: "Ai putea să vorbești puțin mai rar?" },
      { es: "Yo en tu lugar iría en tren.", ro: "Eu în locul tău aș merge cu trenul." },
    ],
  },
  {
    id: "ind-condicional-perfecto",
    mood: "indicativo",
    moodLabel: "Indicativ",
    name: "Condicional Perfecto",
    roEquivalent: "Condițional-optativ trecut",
    level: "B2",
    shortUse: "Acțiuni ireale din trecut, regrete sau ce s-ar fi întâmplat în altă situație.",
    markers: "si hubiera..., en ese caso, yo habría...",
    formulaParts: [
      { text: "HABER (condițional)", label: "habría · habrías · habría · habríamos · habríais · habrían", tone: "violet" },
      { text: "+", tone: "slate" },
      { text: "PARTICIPIU", label: "-ado / -ido", tone: "emerald" },
    ],
    irregulars: [
      { verb: "decir", sample: "habría dicho" },
      { verb: "hacer", sample: "habría hecho" },
      { verb: "ver", sample: "habría visto" },
    ],
    examples: [
      { es: "Con más tiempo habría visitado Toledo.", ro: "Cu mai mult timp aș fi vizitat Toledo." },
      { es: "Yo te habría ayudado si me lo hubieras dicho.", ro: "Eu te-aș fi ajutat dacă mi-ai fi spus." },
    ],
  },

  // ================= SUBJUNTIVO (5) =================
  {
    id: "sub-presente",
    mood: "subjuntivo",
    moodLabel: "Subjonctiv",
    name: "Presente de Subjuntivo",
    roEquivalent: "Conjunctiv prezent",
    level: "B1",
    shortUse: "Dorințe, emoții, îndoieli, sfaturi și temporale cu sens de viitor (cuando llegue).",
    markers: "espero que, ojalá, quiero que, no creo que, es importante que",
    formulaParts: [
      { text: "Rădăcina 'yo' prezent", label: "habl- / teng-", tone: "slate" },
      { text: "+", tone: "slate" },
      { text: "-AR → -e / -es / -e / -emos / -éis / -en", label: "vocală inversă", tone: "violet" },
      { text: "|", tone: "slate" },
      { text: "-ER/-IR → -a / -as / -a / -amos / -áis / -an", label: "vocală inversă", tone: "rose" },
    ],
    irregulars: [
      { verb: "ser", sample: "sea, seas, sea..." },
      { verb: "ir", sample: "vaya, vayas, vaya..." },
      { verb: "saber", sample: "sepa, sepas, sepa..." },
      { verb: "estar", sample: "esté, estés, esté..." },
      { verb: "dar", sample: "dé, des, dé..." },
    ],
    examples: [
      { es: "Ojalá haga buen tiempo este fin de semana.", ro: "Sper să fie vreme frumoasă în weekend." },
      { es: "Cuando llegues a casa, mándame un mensaje.", ro: "Când ajungi acasă, trimite-mi un mesaj." },
    ],
  },
  {
    id: "sub-perfecto",
    mood: "subjuntivo",
    moodLabel: "Subjonctiv",
    name: "Pretérito Perfecto de Subjuntivo",
    roEquivalent: "Conjunctiv perfect",
    level: "B1",
    shortUse: "Emoții, îndoieli sau dorințe despre o acțiune trecută recentă ori legată de prezent.",
    markers: "espero que ya..., me alegro de que..., dudo que...",
    formulaParts: [
      { text: "HABER (subj. prezent)", label: "haya · hayas · haya · hayamos · hayáis · hayan", tone: "violet" },
      { text: "+", tone: "slate" },
      { text: "PARTICIPIU", label: "-ado / -ido", tone: "emerald" },
    ],
    irregulars: [
      { verb: "volver", sample: "haya vuelto" },
      { verb: "hacer", sample: "hayas hecho" },
      { verb: "ver", sample: "hayamos visto" },
    ],
    examples: [
      { es: "Me alegro mucho de que hayas aprobado.", ro: "Mă bucur mult că ai promovat." },
      { es: "Dudo que hayan salido tan temprano.", ro: "Mă îndoiesc că au plecat atât de devreme." },
    ],
  },
  {
    id: "sub-imperfecto",
    mood: "subjuntivo",
    moodLabel: "Subjonctiv",
    name: "Pretérito Imperfecto de Subjuntivo",
    roEquivalent: "Conjunctiv trecut / ipotetic",
    level: "B2",
    shortUse: "Ipoteze ireale ('si tuviera'), dorințe greu realizabile și cereri relatate în trecut.",
    markers: "si..., ojalá..., como si..., me pidió que...",
    formulaParts: [
      { text: "ellos (Indefinido) − ron", label: "tuvieron → tuvie-", tone: "slate" },
      { text: "+", tone: "slate" },
      { text: "-ra / -ras / -ra / -ramos / -rais / -ran", label: "sau -se (echivalent)", tone: "rose" },
    ],
    irregulars: [
      { verb: "ser / ir", sample: "fuera / fuese" },
      { verb: "tener", sample: "tuviera / tuviese" },
      { verb: "hacer", sample: "hiciera / hiciese" },
      { verb: "poder", sample: "pudiera / pudiese" },
    ],
    examples: [
      { es: "Si tuviera más vacaciones, viajaría por todo el norte.", ro: "Dacă aș avea mai mult concediu, aș călători prin tot nordul." },
      { es: "Me encantaría que vinierais a cenar.", ro: "Mi-ar plăcea să veniți la cină." },
    ],
  },
  {
    id: "sub-pluscuamperfecto",
    mood: "subjuntivo",
    moodLabel: "Subjonctiv",
    name: "Pretérito Pluscuamperfecto de Subjuntivo",
    roEquivalent: "Condiție ireală în trecut",
    level: "B2",
    shortUse: "Regrete și condiționale de tip 3 ('dacă aș fi știut...').",
    markers: "si hubiera..., ojalá hubiera..., como si hubiera...",
    formulaParts: [
      { text: "HABER (subj. imperfect)", label: "hubiera / hubiese · hubieras · ... · hubiéramos", tone: "rose" },
      { text: "+", tone: "slate" },
      { text: "PARTICIPIU", label: "-ado / -ido", tone: "emerald" },
    ],
    irregulars: [
      { verb: "decir", sample: "hubiera dicho" },
      { verb: "poner", sample: "hubiera puesto" },
      { verb: "escribir", sample: "hubiera escrito" },
    ],
    examples: [
      { es: "Si lo hubiera sabido, te habría avisado antes.", ro: "Dacă aș fi știut, te-aș fi anunțat mai devreme." },
      { es: "¡Ojalá hubiéramos reservado mesa!", ro: "Ce bine ar fi fost să fi rezervat masă!" },
    ],
  },
  {
    id: "sub-futuro",
    mood: "subjuntivo",
    moodLabel: "Subjonctiv",
    name: "Futuro Simple de Subjuntivo",
    roEquivalent: "Viitor subjonctiv (juridic / arhaic)",
    level: "C2",
    shortUse: "Aproape dispărut din vorbire; supraviețuiește doar în legi, contracte și proverbe.",
    markers: "si fuere, el que matare, adonde fueres",
    formulaParts: [
      { text: "ellos (Indefinido) − ron", label: "fueron → fue-", tone: "slate" },
      { text: "+", tone: "slate" },
      { text: "-re · -res · -re · -remos · -reis · -ren", label: "arhaic / legal", tone: "amber" },
    ],
    irregulars: [
      { verb: "ser / ir", sample: "fuere" },
      { verb: "tener", sample: "tuviere" },
      { verb: "hacer", sample: "hiciere" },
    ],
    examples: [
      { es: "Adonde fueres, haz lo que vieres.", ro: "Oriunde vei merge, fă ce vei vedea acolo (proverb)." },
    ],
    spainNote: "Nu trebuie să-l folosești în conversație; este suficient să îl recunoști în texte juridice sau proverbe.",
  },

  // ================= IMPERATIVO (1) =================
  {
    id: "imp-completo",
    mood: "imperativo",
    moodLabel: "Imperativ",
    name: "Imperativo (Afirmativo y Negativo)",
    roEquivalent: "Imperativ",
    level: "B1",
    shortUse: "Ordine, instrucțiuni, sfaturi și invitații calde.",
    markers: "por favor, ¡ven!, ¡pasa!, ¡no te preocupes!",
    formulaParts: [
      { text: "Afirmativ tú / vosotros", label: "habla / hablad", tone: "amber" },
      { text: "|", tone: "slate" },
      { text: "Negativ (toate)", label: "no + Prezent Subjonctiv", tone: "rose" },
    ],
    irregulars: [
      { verb: "ven / di / sal / haz", sample: "venir / decir / salir / hacer (tú)" },
      { verb: "ten / ve / pon / sé", sample: "tener / ir / poner / ser (tú)" },
      { verb: "sentarse (vos.)", sample: "sentaos (dispare -d)" },
    ],
    examples: [
      { es: "¡Hablad más alto, por favor!", ro: "Vorbiți mai tare, vă rog!" },
      { es: "No te preocupes, mañana lo arreglamos.", ro: "Nu-ți face griji, mâine rezolvăm." },
    ],
  },

  // ================= FORMAS NO PERSONALES (3) =================
  {
    id: "fn-infinitivo",
    mood: "formas",
    moodLabel: "Forme nepersonale",
    name: "Infinitivo",
    roEquivalent: "Infinitiv",
    level: "A1",
    shortUse: "Forma de dicționar a verbului; folosit după prepoziții (al entrar, para aprender) și ca substantiv.",
    markers: "terminațiile -ar, -er, -ir",
    formulaParts: [
      { text: "Rădăcină", label: "habl- / com- / viv-", tone: "slate" },
      { text: "+", tone: "slate" },
      { text: "-AR / -ER / -IR", label: "forma de bază", tone: "blue" },
    ],
    irregulars: [
      { verb: "infinitiv compus", sample: "haber hablado (a fi vorbit)" },
    ],
    examples: [
      { es: "Al llegar a casa, me quito los zapatos.", ro: "Când ajung acasă, îmi scot pantofii." },
    ],
  },
  {
    id: "fn-gerundio",
    mood: "formas",
    moodLabel: "Forme nepersonale",
    name: "Gerundio",
    roEquivalent: "Gerunziu",
    level: "A1",
    shortUse: "Acțiuni în plină desfășurare (estar + gerundio) sau durata continuă (llevar + gerundio).",
    markers: "ahora mismo, en este momento, llevo dos años...",
    formulaParts: [
      { text: "-AR → -ANDO", label: "hablando", tone: "emerald" },
      { text: "|", tone: "slate" },
      { text: "-ER / -IR → -IENDO", label: "comiendo / viviendo", tone: "teal" },
    ],
    irregulars: [
      { verb: "leer / ir / oír", sample: "leyendo / yendo / oyendo" },
      { verb: "decir / dormir / pedir", sample: "diciendo / durmiendo / pidiendo" },
    ],
    examples: [
      { es: "Ahora mismo estoy preparando la cena.", ro: "Chiar acum pregătesc cina." },
    ],
  },
  {
    id: "fn-participio",
    mood: "formas",
    moodLabel: "Forme nepersonale",
    name: "Participio",
    roEquivalent: "Participiu",
    level: "A2",
    shortUse: "Construiește toate timpurile compuse cu 'haber' și funcționează și ca adjectiv.",
    markers: "invariabil cu 'haber'; se acordă cu 'estar/ser'",
    formulaParts: [
      { text: "-AR → -ADO", label: "hablado", tone: "indigo" },
      { text: "|", tone: "slate" },
      { text: "-ER / -IR → -IDO", label: "comido / vivido", tone: "blue" },
    ],
    irregulars: [
      { verb: "abrir / cubrir", sample: "abierto / cubierto" },
      { verb: "decir / hacer", sample: "dicho / hecho" },
      { verb: "escribir / ver", sample: "escrito / visto" },
      { verb: "volver / romper / poner", sample: "vuelto / roto / puesto" },
    ],
    examples: [
      { es: "La puerta está abierta y ya he escrito el correo.", ro: "Ușa este deschisă și am scris deja emailul." },
    ],
  },
];
