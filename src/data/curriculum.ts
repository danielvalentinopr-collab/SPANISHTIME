import { CEFRLevel, Lesson } from "../types";
import { CURRICULUM_EXTRA } from "./curriculumExtra";
import { CURRICULUM_GRAMMAR_EXTRA } from "./curriculumGrammarExtra";

const BASE_CURRICULUM: Lesson[] = [
  // ================= A1 =================
  {
    id: "a1-fonetica-abecedario",
    level: "A1",
    title: "Alfabetul și Fonetica din Spania",
    subtitle: "Distincția /θ/ vs /s/, jota puternică și dublul r vibrat",
    category: "Fonetică",
    estimatedMinutes: 8,
    overview:
      "În spaniola din Spania (castellano), pronunția urmează reguli fonetice clare și constante. Cea mai importantă trăsătură este 'distincția' (la distinción): literele C (înainte de E, I) și Z se pronunță așezând limba între dinți (ca 'th' din engleză, simbol fonetic /θ/), în timp ce litera S se pronunță întotdeauna curat și clar (/s/), exact ca în limba română.",
    keyRules: [
      {
        rule: "Distincția fonetică (C/Z față de S)",
        description:
          "Cuvintele 'zapato', 'cerveza', 'cine' și 'cielo' se pronunță cu limba ușor ieșită între dinți (/θ/). În schimb, 'sal', 'sol', 'casa' și 'mesa' se pronunță cu S curat (/s/). Această diferență evită confuziile între cuvinte diferite.",
        examples: [
          { es: "Cerveza", ro: "Bere", note: "Atât 'c' cât și 'z' se pronunță cu sunetul interdental /θ/ în Spania" },
          { es: "Caza vs Casa", ro: "Vânătoare (/ˈkaθa/) vs Casă (/ˈkasa/)", note: "Cuvinte cu sens complet diferit, distinse doar prin pronunție!" },
          { es: "Barcelona", ro: "Bar-the-lona (/baɾθeˈlona/)", note: "Pronunția peninsulară standard autentică" },
        ],
      },
      {
        rule: "Jota Castiliană (/x/ sau /χ/)",
        description:
          "Litera 'J' (precum și litera 'G' aflată înaintea lui E sau I) are un sunet gutural puternic și apăsat, produs în partea din spate a gâtului (mai intens decât 'h' românesc din 'hrană').",
        examples: [
          { es: "Jamón ibérico", ro: "Șuncă iberică maturată" },
          { es: "Gente maja", ro: "Oameni de treabă / simpatici (expresie pur spaniolă)" },
        ],
      },
      {
        rule: "Litera 'R' simplă vs 'RR' dublă (vibrantă puternică)",
        description:
          "'Pero' (cu o singură bătaie a limbii) înseamnă 'dar/însă', în timp ce 'Perro' (cu vibrație puternică) înseamnă 'câine'. De asemenea, litera 'R' aflată la început de cuvânt (Roma, Rosa, Ratón) se pronunță întotdeauna puternic vibrat.",
        examples: [
          { es: "Pero vs Perro", ro: "Dar / Însă vs Câine" },
          { es: "Caro vs Carro", ro: "Scump vs Căruță / Mașină" },
        ],
      },
    ],
    castellanoNuance:
      "În Spania nu se consideră că oamenii 'sesează' sau 'cecează'. Norma cultă peninsulară este DISTINCȚIA fonetică: un spaniol deosebește perfect la auz 'caza' (vânătoare) de 'casa' (locuință).",
    commonPitfalls: [
      "Pronunțarea numelui 'Barcelona' cu 's' moale ca în engleză. În Spania se pronunță /barθelona/.",
      "Confundarea cuvintelor 'pero' (dar) și 'perro' (câine) din cauza vibrației literei r.",
    ],
    exercises: [
      {
        id: "a1-phon-1",
        type: "multiple_choice",
        prompt: "Cum se pronunță cuvântul 'Cerveza' în spaniola standard din Spania?",
        options: [
          "Cu sunetul /s/ în ambele silabe: 'servesa'",
          "Cu limba între dinți (/θ/) la literele C și Z: 'ther-ve-tha'",
          "Cu sunetul /sh/ ca în limba italiană",
          "Cu litera 'z' complet mută",
        ],
        correctAnswer: "Cu limba între dinți (/θ/) la literele C și Z: 'ther-ve-tha'",
        explanation: "În Spania peninsulară se aplică distincția: literele C (înainte de e, i) și Z se pronunță interdental (/θ/).",
      },
      {
        id: "a1-phon-2",
        type: "fill_blank",
        prompt: "Completează cuvântul pentru 'casă' (locuință, nu vânătoare): La ____ es grande.",
        correctAnswer: "casa",
        explanation: "'Casa' (/kasa/) este locuința, în timp ce 'caza' (/kaθa/) înseamnă vânătoare.",
      },
    ],
  },
  {
    id: "a1-acentos-tildes",
    level: "A1",
    title: "Accentele și Tildele în Spaniolă",
    subtitle: "Regula SEGA (agudas, llanas, esdrújulas), tilda diacritică și hiatul",
    category: "Fonetică",
    estimatedMinutes: 10,
    overview:
      "În spaniolă, accentul grafic (la tilde: á, é, í, ó, ú) nu este decorativ — îți arată exact ce silabă se pronunță mai tare și face diferența dintre cuvinte cu sens complet diferit (precum 'tú' = tu vs 'tu' = tău, sau 'sí' = da vs 'si' = dacă). Regulile sunt logice, fără excepții ascunse, și se rezumă prin acronimul SEGA.",
    keyRules: [
      {
        rule: "Cele 4 categorii de cuvinte (regula SEGA)",
        description:
          "În funcție de silaba accentuată (numărată de la sfârșit), cuvintele sunt: Agudas (ultima), Llanas/Graves (penultima), Esdrújulas (antepenultima) și Sobresdrújulas (înainte de antepenultima). Ultimele două poartă MEREU tilde.",
        examples: [
          { es: "café, canción, autobús", ro: "cafea, cântec, autobuz", note: "Agudas: primesc tilde când se termină în vocală, -n sau -s" },
          { es: "árbol, lápiz, azúcar", ro: "copac, creion, zahăr", note: "Llanas: primesc tilde când NU se termină în vocală, -n sau -s" },
          { es: "música, rápido, teléfono", ro: "muzică, rapid, telefon", note: "Esdrújulas: primesc MEREU tilde" },
        ],
      },
      {
        rule: "Tilda diacritică și cuvintele interogative",
        description:
          "Anumite cuvinte scurte se scriu și se pronunță identic, dar primesc tilde pentru a marca sensul diferit. De asemenea, pronumele interogative și exclamative (qué, quién, cómo, cuándo, dónde, cuánto, cuál, por qué) poartă întotdeauna tilde în întrebări directe sau indirecte.",
        examples: [
          { es: "Tú tienes tu libro.", ro: "Tu ai cartea ta.", note: "tú (pronume) vs tu (posesiv)" },
          { es: "Sí, voy si tengo tiempo.", ro: "Da, merg dacă am timp.", note: "sí (da) vs si (dacă)" },
          { es: "¿Qué quieres? / ¿Dónde vives?", ro: "Ce vrei? / Unde locuiești?", note: "Interogativele au mereu tilde" },
        ],
      },
      {
        rule: "Hiatul (despărțirea diftongului)",
        description:
          "Când o vocală închisă (i, u) se întâlnește cu una deschisă (a, e, o) și accentul cade pe vocala închisă, aceasta primește obligatoriu tilde pentru a rupe diftongul în două silabe separate.",
        examples: [
          { es: "día (dí-a), río (rí-o), país (pa-ís)", ro: "zi, râu, țară", note: "Tilde pe í/ú rupe diftongul" },
          { es: "cafetería, frío, baúl", ro: "cafenea, frig, cufăr", note: "Ignoră regula generală N/S/vocală" },
        ],
      },
    ],
    castellanoNuance:
      "În spaniolă există o singură formă de accent grafic (acut, înclinat spre dreapta: á, é, í, ó, ú), niciodată accent grav (`) sau circumflex (^). Iar semnul '~' de deasupra lui 'ñ' se numește virgulilla — transformă litera într-o consoană distinctă.",
    commonPitfalls: [
      "Punerea tildei pe 'examen' sau 'imagen' (nu au la singular, dar primesc la plural: exámenes, imágenes, fiind esdrújulas!).",
      "Uitarea accentului pe '¿cómo?', '¿qué?', '¿dónde?' și '¿por qué?' în întrebări.",
      "Confuzia între 'por qué' (de ce?), 'porque' (pentru că), 'porqué' (motivul, subst.) și 'por que' (pentru care).",
    ],
    exercises: [
      {
        id: "a1-tilde-1",
        type: "multiple_choice",
        prompt: "De ce primește cuvântul 'canción' accent grafic (tilde)?",
        options: [
          "Pentru că este esdrújula",
          "Pentru că este aguda și se termină în -n",
          "Pentru că este llana și se termină în vocală",
          "Pentru a marca un cuvânt interogativ",
        ],
        correctAnswer: "Pentru că este aguda și se termină în -n",
        explanation: "Cuvintele agudas (accent pe ultima silabă) primesc obligatoriu tilde dacă se termină în vocală, -n sau -s.",
      },
      {
        id: "a1-tilde-2",
        type: "multiple_choice",
        prompt: "Care variantă este scrisă corect în spaniolă?",
        options: [
          "¿Donde esta mi cafe?",
          "¿Dónde está mi café?",
          "¿Donde está mi cafe?",
          "¿Dónde esta mi café?",
        ],
        correctAnswer: "¿Dónde está mi café?",
        explanation: "'Dónde' (interogativ), 'está' (aguda terminată în vocală) și 'café' (aguda terminată în vocală) poartă toate tilde.",
      },
      {
        id: "a1-tilde-3",
        type: "fill_blank",
        prompt: "Completează cu pronumele corect pentru 'tu' (cu tilde): ____ hablas muy bien español.",
        correctAnswer: "tú",
        explanation: "'Tú' (pronume personal) poartă tilde diacritică pentru a se deosebi de adjectivul posesiv 'tu' (tău/ta).",
      },
    ],
  },
  {
    id: "a1-saludos-cortesia",
    level: "A1",
    title: "Saluturi, Despărțiri și Politețe Peninsulară",
    subtitle: "¡Hombre!, ¿Qué tal?, Vale și adresarea directă 'tuteo'",
    category: "Vocabular",
    estimatedMinutes: 7,
    overview:
      "Spaniolii sunt comunicativi, calzi și direcți. Adresarea cu 'tú' (tuteo) este norma firească în viața de zi cu zi, chiar și în cafenele, magazine sau între persoane de vârste diferite. Formula de politețe 'usted' (dumneavoastră) se păstrează doar pentru persoane foarte în vârstă sau contexte extrem de protocolare.",
    keyRules: [
      {
        rule: "Cuvântul universal indispensabil: '¡Vale!'",
        description:
          "'Vale' înseamnă 'OK', 'de acord', 'bine', 'am înțeles' și este rostit de sute de ori pe zi în Spania.",
        examples: [
          { es: "—¿Quedamos a las ocho? —¡Vale, perfecto!", ro: "—Ne vedem la opt? —De acord, perfect!" },
          { es: "Vale, vale, ya voy.", ro: "Bine, bine, vin acum." },
        ],
      },
      {
        rule: "Interjecția emblematică: '¡Hombre!'",
        description:
          "Se folosește pentru a saluta cu entuziasm pe cineva, pentru a exprima mirarea sau pentru a sublinia o afirmație, indiferent dacă vorbești cu un bărbat sau o femeie.",
        examples: [
          { es: "¡Hombre, Carlos! ¿Cuánto tiempo!", ro: "Omule, Carlos! Cât timp a trecut!" },
          { es: "—¿Te gusta la paella? —¡Hombre, claro que sí!", ro: "—Îți place paella? —Ei bine, bineînțeles că da!" },
        ],
      },
      {
        rule: "Formule de salut și despărțire frecvente",
        description: "De la clasicul 'Buenos días' până la popularul 'Hasta luego' sau 'Nos vemos'.",
        examples: [
          { es: "¿Qué tal?", ro: "Ce mai faci? / Cum merge? (salut universal și prietenos)" },
          { es: "Hasta luego", ro: "Pe mai târziu / La revedere (cea mai uzuală despărțire în Spania)" },
        ],
      },
    ],
    castellanoNuance:
      "Într-un bar sau restaurant din Madrid, comanda se face firesc la persoana a II-a singular: 'Buenas, ¿me pones un café con leche, por favor?'. Dacă ai folosi 'usted', ar suna distant și nenatural.",
    commonPitfalls: [
      "Folosirea exclusivă a lui 'Adiós' la despărțire; 'Hasta luego' este mult mai cald și folosit.",
      "Impresia greșită că '¡Hombre!' se adresează doar bărbaților; este o expresie generală pentru oricine.",
    ],
    exercises: [
      {
        id: "a1-saludos-1",
        type: "multiple_choice",
        prompt: "Care este cel mai folosit cuvânt în Spania pentru a spune 'OK / De acord'?",
        options: ["Vale", "Bueno", "Listo", "Órale"],
        correctAnswer: "Vale",
        explanation: "'Vale' este cuvântul de bază în Spania pentru a confirma sau a fi de acord cu cineva.",
      },
    ],
  },
  {
    id: "a1-pronombres-vosotros",
    level: "A1",
    title: "Pronumele Personale și Utilizarea lui 'Vosotros'",
    subtitle: "Regula fundamentală a spaniolei din Spania",
    category: "Gramatică",
    estimatedMinutes: 9,
    overview:
      "În Spania există o diferență crucială față de America Latină: când te adresezi unui grup de prieteni, colegi sau membri ai familiei, se folosește ÎNTOTDEAUNA 'vosotros' sau 'vosotras' (voi), cu propriile conjugări verbale (coméis, vivís, habláis). Pronumele 'ustedes' (dumneavoastră) este rezervat exclusiv ocaziilor formale.",
    keyRules: [
      {
        rule: "Vosotros / Vosotras (Persoana a II-a plural informal)",
        description:
          "Este pluralul direct al lui 'tú'. Dacă ești cu doi sau mai mulți prieteni în Spania, NU spune 'ustedes'. Spune 'vosotros'.",
        examples: [
          { es: "¿Vosotros queréis una cerveza?", ro: "Voi vreți o bere?" },
          { es: "¿A qué hora salís vosotras?", ro: "La ce oră ieșiți voi (fetelor)?" },
          { es: "Os espero en la plaza.", ro: "Vă aștept în piață. ('Os' este pronumele obiect pentru vosotros)" },
        ],
      },
      {
        rule: "Tabelul complet al pronumelor personale în Spania",
        description: "Yo (eu), tú (tu), él/ella/usted (el/ea/dumneavoastră), nosotros/nosotras (noi), vosotros/vosotras (voi), ellos/ellas/ustedes (ei/ele/dumneavoastră).",
        examples: [
          { es: "Nosotros somos de Madrid y vosotros de Sevilla.", ro: "Noi suntem din Madrid, iar voi sunteți din Sevilla." },
        ],
      },
    ],
    castellanoNuance:
      "Dacă intri într-o cafenea din Madrid cu prietenii și spui '¿Ustedes qué van a tomar?', spaniolii vor ști instant că vorbești spaniola din America Latină. Varianta 100% spaniolă este: '¿Vosotros qué vais a tomar?'.",
    commonPitfalls: [
      "Conjugarea lui 'vosotros' la persoana a treia plural. Greșit: 'Vosotros tienen'. Corect: 'Vosotros tenéis'.",
      "Omiterea accentului grafic la formele verbale regulate: habláis, coméis, vivís.",
    ],
    exercises: [
      {
        id: "a1-pron-1",
        type: "multiple_choice",
        prompt: "Ești la o terasă în Madrid cu prietenii tăi spanioli. Ce îi întrebi în mod natural?",
        options: [
          "¿Vosotros queréis pedir unas bravas?",
          "¿Ustedes quieren pedir unas bravas?",
          "¿Ellos quieren pedir unas bravas?",
          "¿Tú queréis pedir unas bravas?",
        ],
        correctAnswer: "¿Vosotros queréis pedir unas bravas?",
        explanation: "În cercul de prieteni din Spania se folosește întotdeauna 'vosotros' cu verbul corespunzător ('queréis').",
      },
    ],
  },
  {
    id: "a1-presente-indicativo",
    level: "A1",
    title: "Prezentul Indicativ: Verbe Regulate și Neregulate",
    subtitle: "Hablar, Comer, Vivir și verbele esențiale Tener, Ir, Hacer",
    category: "Timpuri Verbale",
    estimatedMinutes: 10,
    overview:
      "Prezentul indicativ se folosește pentru acțiuni cotidiene, adevăruri generale și planuri sigure în viitorul apropiat ('Mañana voy a Toledo'). Stăpânirea celor trei conjugări (-ar, -er, -ir) și a formei de 'vosotros' este pasul de bază pentru a începe să comunici fluent.",
    keyRules: [
      {
        rule: "Verbe regulate în -AR (Exemplu: Hablar - a vorbi)",
        description: "yo hablo, tú hablas, él habla, nosotros hablamos, vosotros habláis, ellos hablan.",
        examples: [{ es: "Vosotros habláis un castellano genial.", ro: "Voi vorbiți o spaniolă excelentă." }],
      },
      {
        rule: "Verbe regulate în -ER (Comer - a mânca) și -IR (Vivir - a trăi)",
        description: "Comer: como, comes, come, comemos, coméis, comen. Vivir: vivo, vives, vive, vivimos, vivís, viven.",
        examples: [
          { es: "¿Dónde vivís vosotros?", ro: "Unde locuiți voi?" },
          { es: "Nosotros comemos a las dos y media.", ro: "Noi luăm prânzul la două și jumătate (oră tipică în Spania)." },
        ],
      },
      {
        rule: "Verbe neregulate fundamentale cu prima persoană specială",
        description: "Tener (tengo, tienes...), Hacer (hago, haces...), Ir (voy, vas, va, vamos, vais, van).",
        examples: [
          { es: "Tengo que ir al supermercado.", ro: "Trebuie să merg la supermarket." },
          { es: "Vosotros vais al cine hoy.", ro: "Voi mergeți la cinema azi." },
        ],
      },
    ],
    castellanoNuance:
      "Atenție specială la terminațiile de 'vosotros': -áis (habláis), -éis (coméis), -ís (vivís) — toate au accent grafic pe vocală, cu excepția verbelor scurte: vais (ir), sois (ser), dais (dar).",
    commonPitfalls: [
      "Uitarea accentului la persoana a II-a plural: se scrie 'habláis', 'coméis'.",
      "Greșeli la neregulate: a spune 'yo sabo' în loc de 'yo sé' sau 'yo hacigo' în loc de 'yo hago'.",
    ],
    exercises: [
      {
        id: "a1-pres-1",
        type: "fill_blank",
        prompt: "Vosotros ____ (vivir) en el centro de Madrid.",
        correctAnswer: "vivís",
        explanation: "Conjugarea lui 'vosotros' pentru verbele în -ir la prezent are terminația -ís cu accent: vivís.",
      },
    ],
  },
  {
    id: "a1-ser-vs-estar",
    level: "A1",
    title: "Ser vs Estar: Regulile de Aur și Schimbările de Sens",
    subtitle: "Esență și identitate vs Stare temporară și localizare",
    category: "Gramatică",
    estimatedMinutes: 9,
    overview:
      "Cea mai cunoscută distincție a limbii spaniole. 'Ser' definește esența, identitatea, originea și caracteristicile permanente (cine sunt, de unde sunt, profesia mea). 'Estar' exprimă stări temporare, emoții de moment, rezultate ale unor acțiuni și localizarea fizică în spațiu.",
    keyRules: [
      {
        rule: "SER: Esență, Identitate, Origine și Timp",
        description: "Soy profesor (profesie), es de madera (material), son las tres (ora), es madrileño (naționalitate/origine).",
        examples: [
          { es: "Oso es un profesor muy sabio.", ro: "Oso este un profesor foarte înțelept." },
          { es: "Hoy es domingo.", ro: "Astăzi este duminică." },
        ],
      },
      {
        rule: "ESTAR: Localizare, Dispoziție și Stări de moment",
        description: "Estoy en la Puerta del Sol (locație), la sopa está caliente (stare fizică), estamos cansados (stare psihică).",
        examples: [
          { es: "El bar está al lado del museo.", ro: "Barul este lângă muzeu." },
          { es: "¡Estoy flipando!", ro: "Sunt uimit / șocat! (expresie colocvială spaniolă foarte des întâlnită)" },
        ],
      },
      {
        rule: "Atenție! Verbul schimbă radical sensul adjectivului",
        description: "Ser listo (inteligent) vs Estar listo (pregătit). Ser rico (bogat financiar) vs Estar rico (gustos, despre mâncare).",
        examples: [
          { es: "La paella está riquísima.", ro: "Paella este delicioasă (gustul în momentul degustării)." },
          { es: "Ese banquero es muy rico.", ro: "Acel bancher este foarte bogat." },
          { es: "Ya estoy listo para salir.", ro: "Sunt gata de plecare acum." },
        ],
      },
    ],
    castellanoNuance:
      "În Spania, când mănânci ceva gustos, NU spune 'la comida es buena'. Spune cu entuziasm: '¡Qué rica está la tortilla!' sau '¡Está de muerte!' (este incredibil de gustoasă).",
    commonPitfalls: [
      "A spune 'Estoy de España' în loc de 'Soy de España' (originea cere întotdeauna verbul SER).",
      "A spune 'La fiesta está en mi casa'. Pentru evenimente, localizarea se exprimă cu SER: 'La fiesta es en mi casa'.",
    ],
    exercises: [
      {
        id: "a1-serestar-1",
        type: "multiple_choice",
        prompt: "Vrei să spui că omleta spaniolă (tortilla) pe care o mănânci acum este delicioasă. Ce spui?",
        options: [
          "La tortilla está muy rica.",
          "La tortilla es muy rica.",
          "La tortilla tiene riqueza.",
          "La tortilla está lista.",
        ],
        correctAnswer: "La tortilla está muy rica.",
        explanation: "Pentru mâncăruri pe care le guști pe moment, se folosește întotdeauna 'ESTAR rico/a'.",
      },
    ],
  },
  {
    id: "a1-demostrativos-completos",
    level: "A1",
    title: "Demonstrativele Complete: Este, Esta, Estos, Esos, Aquel și Neutrele Esto/Eso",
    subtitle: "Cele 3 trepte de distanță în spațiu (Aquí - Ahí - Allí) și regula de aur 'estos/esos'",
    category: "Gramatică",
    estimatedMinutes: 9,
    overview:
      "În spaniolă, demonstrativele sunt organizate pe trei distanțe precise raportate la vorbitor și ascultător: aproape de mine (Aquí/Acá), aproape de tine / distanță medie (Ahí), și departe de amândoi (Allí/Allá). În plus, spaniola are forme neutre (esto, eso, aquello) folosite pentru concepte, idei abstracte sau obiecte neidentificate încă.",
    keyRules: [
      {
        rule: "Treptele de distanță (Masculin / Feminin)",
        description: "1. APROAPE (Aquí): este (acest), esta (această), ESTOS (acești - ATENȚIE: NICIODATĂ 'estes'!), estas (aceste).\n2. MEDIU (Ahí): ese (acel de lângă tine), esa (acea), ESOS (acei - ATENȚIE: NICIODATĂ 'eses'!), esas (acele).\n3. DEPARTE (Allí): aquel (acel din depărtare), aquella (acea), aquellos (acei), aquellas (acele).",
        examples: [
          { es: "Este coche de aquí es nuevo.", ro: "Această mașină de aici este nouă." },
          { es: "¿De quién son estos zapatos?", ro: "Ai cui sunt acești pantofi? (Atenție la plural: ESTOS)." },
          { es: "Esa mesa de ahí está reservada.", ro: "Masa aceea de lângă tine este rezervată." },
          { es: "Aquellos chicos de allí son mis compañeros de piso.", ro: "Băieții aceia din depărtare sunt colegii mei de apartament." },
        ],
      },
      {
        rule: "Formele Neutre: ESTO, ESO, AQUELLO (Fără plural și niciodată cu substantiv!)",
        description: "Formele neutre nu au gen masculin sau feminin și NU pot sta niciodată direct lângă un substantiv (nu spui 'esto libro', ci 'este libro'). Se folosesc pentru a arăta o situație, un fapt sau un lucru necunoscut.",
        examples: [
          { es: "¿Qué es esto?", ro: "Ce este asta? (obiect necunoscut pe care îl ții în mână)" },
          { es: "Eso no me gusta nada.", ro: "Asta nu-mi place deloc (o idee, o situație sau ce ai spus)." },
          { es: "Aquello fue un malentendido.", ro: "Aceea (situația din trecut) a fost o neînțelegere." },
        ],
      },
      {
        rule: "Adjectiv demonstrativ vs Pronume demonstrativ",
        description: "Când stau lângă substantiv sunt adjective ('este chico'). Când înlocuiesc substantivul sunt pronume ('este es mi hermano'). Conform Academiei Regale Spaniole (RAE), pronumele nu mai poartă accent grafic obligatoriu (éste, ése).",
        examples: [
          { es: "Quiero este café, no ese.", ro: "Vreau această cafea, nu pe aceea." },
          { es: "Estos pisos son muy caros.", ro: "Aceste apartamente sunt foarte scumpe." },
        ],
      },
      {
        rule: "Expresii colocviale indispensabile în Spania",
        description: "Demonstrativele formează formule zilnice indispensabile în conversațiile din Spania:",
        examples: [
          { es: "¡Eso es!", ro: "Exact așa! / Așa este! (acord entuziast)" },
          { es: "Por eso no he venido antes.", ro: "De aceea nu am venit mai devreme." },
          { es: "A eso de las tres.", ro: "Pe la ora trei (aproximare temporală)." },
          { es: "En estos momentos no puedo.", ro: "În aceste momente nu pot." },
        ],
      },
    ],
    castellanoNuance:
      "În Madrid sau Sevilla, diferența dintre 'aquí', 'ahí' și 'allí' este foarte precisă. Dacă arăți un meniu pe care îl ține prietenul tău în mână peste masă, spui 'Pásame ese menú' (este lângă el). Dacă îl ții tu în mână, este 'este menú'. Dacă este pe bar la 5 metri, este 'aquel menú'.",
    commonPitfalls: [
      "Greșeala numărul 1 a începătorilor: să spună 'estes' sau 'eses'. În spaniolă NU există 'estes' sau 'eses'! Masculinul plural este întotdeauna ESTOS și ESOS.",
      "A folosi forma neutră lângă un substantiv: 'esto libro' (GREȘIT). Corect este 'este libro' sau 'estos libros'.",
    ],
    exercises: [
      {
        id: "a1-demo-1",
        type: "multiple_choice",
        prompt: "Vrei să spui 'Acești pantofi de aici sunt foarte comozi'. Care este forma corectă?",
        options: [
          "Estos zapatos de aquí son muy cómodos.",
          "Estes zapatos de aquí son muy cómodos.",
          "Esto zapatos de aquí son muy cómodos.",
          "Esos zapatos de aquí son muy cómodos.",
        ],
        correctAnswer: "Estos zapatos de aquí son muy cómodos.",
        explanation: "Pluralul masculin pentru apropiere este ESTOS (nu 'estes' și niciodată forma neutră 'esto').",
      },
      {
        id: "a1-demo-2",
        type: "fill_blank",
        prompt: "Cineva îți arată un obiect ciudat și întrebi: 'Ce este asta?': ¿Qué es ____?",
        options: ["esto", "este", "esta", "estos"],
        correctAnswer: "esto",
        explanation: "Pentru un obiect necunoscut sau o întrebare generală 'ce este asta?', se folosește forma neutră 'esto'.",
      },
    ],
  },
  {
    id: "a1-genero-articulos-lo",
    level: "A1",
    title: "Genul Substantivelor, Excepțiile Clasice și Articolul Neutru 'LO'",
    subtitle: "El día, el problema, la mano, el agua și puterea abstractă a lui 'lo bueno'",
    category: "Gramatică",
    estimatedMinutes: 8,
    overview:
      "Deși regula de bază este simplă (substantivele în -o sunt masculine, cele în -a sunt feminine), spaniola are câteva excepții celebre de origine greacă sau abreviată pe care orice vorbitor trebuie să le stăpânească. În plus, articolul neutru 'LO' nu însoțește substantive, ci transformă adjectivele în concepte abstracte.",
    keyRules: [
      {
        rule: "Excepții masculine terminate în -a (adesea de origine greacă)",
        description: "Cuvinte masculine comune terminate în -a: el día (ziua), el problema, el mapa (harta), el planeta, el tema, el idioma (limba), el sistema, el programa.",
        examples: [
          { es: "Buenos días.", ro: "Bună ziua (el día este masculin)." },
          { es: "Tenemos un problema serio.", ro: "Avem o problemă serioasă (el problema)." },
          { es: "El español es un idioma precioso.", ro: "Spaniola este o limbă superbă (el idioma)." },
        ],
      },
      {
        rule: "Excepții feminine terminate în -o",
        description: "Cuvinte feminine comune terminate în -o (adesea din abrevieri istorice): la mano (mâna), la foto (de la fotografía), la moto (de la motocicleta), la radio.",
        examples: [
          { es: "Levanta la mano derecha.", ro: "Ridică mâna dreaptă (la mano)." },
          { es: "Hice una foto preciosa del Palacio Real.", ro: "Am făcut o poză superbă Palatului Regal (la foto)." },
        ],
      },
      {
        rule: "Regula de eufonie: 'El agua' și 'El águila' (dar adjectiv feminin!)",
        description: "Substantivele feminine care încep cu 'a' sau 'ha' accentuat primesc la singular articolul masculin 'el' pentru a evita cacofonia (el a-gua). Însă adjectivul rămâne FEMININ, iar la plural revine 'las'!",
        examples: [
          { es: "El agua está muy fría.", ro: "Apa este foarte rece (adjectivul 'fría' e feminin!)." },
          { es: "Las aguas termales.", ro: "Apele termale (la plural este 'las')." },
        ],
      },
      {
        rule: "Articolul Neutru 'LO' + Adjectiv",
        description: "'Lo' nu determină niciodată un substantiv (nu spui 'lo chico'). Se combină cu un adjectiv pentru a exprima o idee generală: 'lo bueno' = ceea ce este bun / partea bună.",
        examples: [
          { es: "Lo importante es participar.", ro: "Importantul / Ceea ce e important este să participi." },
          { es: "Lo mejor de España es la gente y la comida.", ro: "Cel mai bun lucru din Spania sunt oamenii și mâncarea." },
          { es: "Lo que quiero decir es...", ro: "Ceea ce vreau să spun este..." },
        ],
      },
    ],
    castellanoNuance:
      "În Spania se folosește 'lo' extrem de frecvent în dialoguri pentru a rezuma o stare: '¡A lo mejor voy mañana!' (S-ar putea să merg mâine), '¡Por lo visto no vienen!' (După câte se pare nu vin!).",
    commonPitfalls: [
      "A spune 'la problema' sau 'la día' din cauza terminației în -a. Sunt întotdeauna masculine: el problema, el día.",
      "A spune 'el agua frío' crezând că 'agua' este masculin. 'Agua' este 100% feminin: 'el agua está fría'.",
    ],
    exercises: [
      {
        id: "a1-gen-1",
        type: "multiple_choice",
        prompt: "Alege varianta corectă pentru: 'Avem o problemă mare cu apa rece':",
        options: [
          "Tenemos un problema grande con el agua fría.",
          "Tenemos una problema grande con la agua fría.",
          "Tenemos un problema grande con el agua frío.",
          "Tenemos una problema grande con el agua frío.",
        ],
        correctAnswer: "Tenemos un problema grande con el agua fría.",
        explanation: "'Problema' este masculin (un problema), iar 'agua' este feminin care ia articolul 'el' pentru eufonie, dar adjectivul rămâne feminin (fría).",
      },
    ],
  },
  {
    id: "a1-posesivos",
    level: "A1",
    title: "Posesivele în Spania: Mi/Mío, Tu/Tuyo și Formele Vuestro/Vuestra",
    subtitle: "Adjective posesive atone vs forme accentuate și folosirea lor naturală",
    category: "Gramatică",
    estimatedMinutes: 8,
    overview:
      "Posesivele exprimă apartenența. În spaniolă există două serii: formele scurte așezate ÎNAINTEA substantivului (mi, tu, su, nuestro, vuestro, su) și formele lungi așezate DUPĂ substantiv sau singure cu articol (mío, tuyo, suyo, nuestro, vuestro, suyo). Stăpânirea formelor 'vuestro/vuestra' este semnul distinctiv al vorbitorului de spaniolă peninsulară!",
    keyRules: [
      {
        rule: "Posesivele atone (înaintea substantivului)",
        description: "Se acordă în gen și număr cu obiectul posedat, NU cu posesorul:\n- mi / mis (meu, mea / mei, mele)\n- tu / tus (tău, ta / tăi, tale)\n- su / sus (lui, ei, dumneavoastră)\n- nuestro / nuestra / nuestros / nuestras (nostru, noastră / noștri, noastre)\n- vuestro / vuestra / vuestros / vuestras (vostru, voastră / voștri, voastre)\n- su / sus (lor, dumneavoastră plural)",
        examples: [
          { es: "¿Dónde están mis llaves?", ro: "Unde sunt cheile mele?" },
          { es: "Vuestra casa en Madrid es preciosa.", ro: "Casa voastră din Madrid este superbă." },
          { es: "Nuestros amigos viven en Valencia.", ro: "Prietenii noștri locuiesc în Valencia." },
        ],
      },
      {
        rule: "Posesivele accentuate (după substantiv sau de sine stătătoare)",
        description: "Mío, tuyo, suyo, nuestro, vuestro, suyo (și formele feminine/plurale). Se folosesc pentru emfază sau când substantivul a fost deja menționat.",
        examples: [
          { es: "Este móvil es mío.", ro: "Acest telefon mobil este al meu." },
          { es: "Un amigo mío me dijo que la fiesta es a las diez.", ro: "Un prieten de-al meu mi-a spus că petrecerea e la zece." },
          { es: "¿El tuyo cuál es?", ro: "Al tău care este?" },
        ],
      },
    ],
    castellanoNuance:
      "În Spania, părțile corpului și obiectele de îmbrăcăminte personale NU se folosesc cu posesiv dacă acțiunea este clară: 'Me duele la cabeza' (mă doare capul, NU 'mi cabeza'), 'Me pongo el abrigo' (îmi pun haina, NU 'mi abrigo').",
    commonPitfalls: [
      "A confunda 'tu' (adjectiv posesiv fără accent: 'tu casa') cu 'tú' (pronume personal cu accent: 'tú eres alto').",
      "A uita să folosești 'vuestro/vuestra' când te adresezi unui grup de prieteni spanioli.",
    ],
    exercises: [
      {
        id: "a1-pos-1",
        type: "multiple_choice",
        prompt: "Vrei să întrebi un grup de doi prieteni spanioli: 'Unde este mașina voastră?':",
        options: [
          "¿Dónde está vuestro coche?",
          "¿Dónde está su coche?",
          "¿Dónde está vuestra coche?",
          "¿Dónde están vuestro coche?",
        ],
        correctAnswer: "¿Dónde está vuestro coche?",
        explanation: "Coche este masculin singular în Spania, iar adresarea către 'vosotros' cere forma posesivă 'vuestro coche'.",
      },
    ],
  },
  {
    id: "a1-verbos-reflexivos-rutina",
    level: "A1",
    title: "Verbele Reflexive și Rutina Zilnică: Levantarse, Ducharse, Llamarse",
    subtitle: "Pronumele reflexive (me, te, se, nos, os, se) și schimbările surprinzătoare de sens",
    category: "Gramatică",
    estimatedMinutes: 9,
    overview:
      "Verbele reflexive arată că subiectul efectuează acțiunea asupra lui însuși. Sunt esențiale pentru rutina zilnică (trezire, spălare, îmbrăcare). Mai mult, în spaniolă, adăugarea particulei reflexive '-se' schimbă adesea radical nuanța verbului: 'ir' (a merge) devine 'irse' (a pleca), iar 'dormir' devine 'dormirse' (a adormi).",
    keyRules: [
      {
        rule: "Conjugarea verbelor reflexive la prezent",
        description: "Pronumele reflexiv stă înaintea verbului conjugat: me, te, se, nos, os, se.",
        examples: [
          { es: "Yo me levanto a las siete.", ro: "Eu mă trezesc la ora șapte." },
          { es: "¿A qué hora os acostáis vosotros?", ro: "La ce oră vă culcați voi?" },
          { es: "Ella se ducha con agua caliente.", ro: "Ea face duș cu apă caldă." },
        ],
      },
      {
        rule: "Verbe cu schimbare de sens la forma reflexivă",
        description: "- ir (a merge spre un loc) vs irse (a pleca de unde ești, a o șterge): '¡Me voy!' = Am plecat!\n- dormir (a dormi) vs dormirse (a adormi / a fura somnul).\n- llamar (a chema, a telefona) vs llamarse (a se numi).\n- poner (a pune) vs ponerse (a se îmbrăca / a deveni: ponerse rojo).",
        examples: [
          { es: "Son las doce, ¡me voy a casa!", ro: "Este ora douăsprezece, am plecat acasă!" },
          { es: "Me dormí en el metro.", ro: "Am adormit în metrou." },
          { es: "Juan se pone muy nervioso.", ro: "Juan devine foarte nervos." },
        ],
      },
    ],
    castellanoNuance:
      "Expresia '¡Me piro!' sau '¡Me voy!' este cel mai comun mod prin care un spaniol anunță că pleacă dintr-un grup la sfârșitul unei ieșiri cu tapas.",
    commonPitfalls: [
      "A uita pronumele 'os' pentru vosotros: '¿Vosotros levantáis?' (greșit) în loc de '¿Vosotros os levantáis?'.",
      "A pune pronumele după verbul conjugat: 'Levantome' este arhaic și greșit în spaniola modernă.",
    ],
    exercises: [
      {
        id: "a1-refl-1",
        type: "multiple_choice",
        prompt: "Spui prietenilor tăi la o terasă în Madrid: 'Este târziu, eu am plecat!':",
        options: [
          "Es tarde, ¡yo me voy!",
          "Es tarde, ¡yo voy!",
          "Es tarde, ¡yo me ir!",
          "Es tarde, ¡yo se va!",
        ],
        correctAnswer: "Es tarde, ¡yo me voy!",
        explanation: "'Irse' (reflexiv) înseamnă 'a pleca dintr-un loc', iar forma de persoana întâi este 'me voy'.",
      },
    ],
  },

  // ================= A2 =================
  {
    id: "a2-preterito-perfecto-compuesto",
    level: "A2",
    title: "Pretérito Perfecto Compuesto: 'Hoy he comido'",
    subtitle: "Timpul trecut cel mai des folosit în viața de zi cu zi în Spania",
    category: "Timpuri Verbale",
    estimatedMinutes: 9,
    overview:
      "ATENȚIE! Aceasta este una dintre marile diferențe între Spania și America Latină. În Spania peninsulară, dacă o acțiune a avut loc într-o perioadă de timp care încă nu s-a încheiat (astăzi, în această dimineață, săptămâna aceasta, anul acesta) sau nu are o dată fixată în trecut (vreodată, niciodată, deja), se folosește OBLIGATORIU Perfectul Compus: 'Haber la prezent + Participiu'.",
    keyRules: [
      {
        rule: "Structura timpului compus",
        description: "Auxiliarul Haber (he, has, ha, hemos, habéis, han) + Participiul invariabil (-ado, -ido).",
        examples: [
          { es: "Hoy he tomado dos cafés.", ro: "Astăzi am băut două cafele." },
          { es: "¿Qué habéis hecho vosotros esta mañana?", ro: "Ce ați făcut voi în această dimineață?" },
        ],
      },
      {
        rule: "Indicatori temporali specifici în Spania",
        description: "Hoy (azi), esta mañana (azi-dimineață), esta semana (săptămâna asta), este año (anul acesta), ya (deja), todavía no (încă nu).",
        examples: [
          { es: "Esta mañana he ido al médico.", ro: "Azi-dimineață am fost la medic." },
          { es: "¿Has estado alguna vez en Madrid?", ro: "Ai fost vreodată la Madrid?" },
        ],
      },
      {
        rule: "Participii neregulate frecvente",
        description: "Hacer -> hecho, Decir -> dicho, Ver -> visto, Escribir -> escrito, Abrir -> abierto, Volver -> vuelto.",
        examples: [
          { es: "¿Has visto mis llaves?", ro: "Mi-ai văzut cheile?" },
          { es: "Oso nos ha dicho la verdad.", ro: "Oso ne-a spus adevărul." },
        ],
      },
    ],
    castellanoNuance:
      "În Madrid, dacă ai mâncat acum două ore, spui: 'Hoy he comido paella'. Dacă ai spune 'Hoy comí paella', spaniolii vor remarca pe loc că sună ca în spaniola din America Latină.",
    commonPitfalls: [
      "Separarea auxiliarului 'haber' de participiu prin alte cuvinte. În spaniolă nu se intercalează niciodată cuvinte: 'He comido bien', NICIODATĂ 'He bien comido'.",
      "Acordul participiului în gen sau număr. În spaniolă participiul rămâne neschimbat: 'Ellas han salido', niciodată 'han salidas'.",
    ],
    exercises: [
      {
        id: "a2-perf-1",
        type: "fill_blank",
        prompt: "Săptămâna aceasta voi ați deschis un cont la bancă: Esta semana vosotros ____ (abrir) una cuenta en el banco.",
        correctAnswer: "habéis abierto",
        explanation: "Forma auxiliarului pentru vosotros este 'habéis', iar participiul neregulat al lui abrir este 'abierto'.",
      },
    ],
  },
  {
    id: "a2-indefinido-vs-imperfecto",
    level: "A2",
    title: "Indefinido vs Imperfecto: Marea Bătălie a Trecutului",
    subtitle: "Acțiune punctuală încheiată (Ayer ocurrió) vs Descriere/Rutină (Antes ocurría)",
    category: "Timpuri Verbale",
    estimatedMinutes: 11,
    overview:
      "Stăpânirea trecutului în spaniolă necesită înțelegerea a două perspective complementare: Pretérito Indefinido (hice, fui, comí) privește acțiunea ca fiind încheiată, punctuală și izolată în timp. Pretérito Imperfecto (hacía, iba, comía) descrie decorul, starea vremii, vârsta sau obiceiurile repetate din trecut.",
    keyRules: [
      {
        rule: "Pretérito Indefinido: Acțiuni punctuale și finalizate în timp",
        description: "Indicatori temporali: ayer (ieri), anoche (aseară), el año pasado (anul trecut), hace tres días (acum 3 zile), en 2010.",
        examples: [
          { es: "Ayer salí con mis amigos y me acosté tarde.", ro: "Ieri am ieșit cu prietenii și m-am culcat târziu." },
          { es: "En 2020 viajé a Granada.", ro: "În 2020 am călătorit la Granada." },
        ],
      },
      {
        rule: "Pretérito Imperfecto: Descrieri, obiceiuri din trecut și vârstă",
        description: "Indicatori temporali: cuando era pequeño (când eram mic), antes (înainte), todos los días (în fiecare zi), siempre (mereu).",
        examples: [
          { es: "Cuando era niño, pasaba los veranos en Santander.", ro: "Când eram copil, îmi petreceam verile la Santander." },
          { es: "Hacía mucho frío y llovía.", ro: "Era foarte frig și ploua (descrierea cadrului)." },
        ],
      },
      {
        rule: "Acțiune în desfășurare întreruptă de o acțiune punctuală",
        description: "Imperfecto (acțiunea de fundal care se derula) + Indefinido (acțiunea bruscă ce intervine).",
        examples: [
          { es: "Estudiaba en la biblioteca cuando sonó el teléfono.", ro: "Învățam în bibliotecă în momentul când a sunat telefonul." },
        ],
      },
    ],
    castellanoNuance:
      "Așa povestesc spaniolii orice întâmplare pe stradă: 'Estaba en el metro (imperfecto) y de repente vi a mi primo (indefinido)' — este tiparul clasic de narațiune!",
    commonPitfalls: [
      "Folosirea indefinitului pentru vârstă în trecut. Corect: 'Tenía 20 años', NU 'Tuve 20 años'.",
      "Omiterea accentelor la persoana a III-a la indefinit: 'comió', 'habló', 'vivió'.",
    ],
    exercises: [
      {
        id: "a2-ind-imp-1",
        type: "multiple_choice",
        prompt: "Ieri la ora trei, în timp ce eu mâncam, prietenul meu m-a sunat: Ayer a las tres de la tarde, mientras yo ____ (comer), mi amigo me ____ (llamar).",
        options: [
          "comía / llamó",
          "comí / llamaba",
          "comía / llamaba",
          "comí / llamó",
        ],
        correctAnswer: "comía / llamó",
        explanation: "Acțiunea continuă de fundal se exprimă prin imperfect ('comía'), iar acțiunea punctuală care o întrerupe prin indefinit ('llamó').",
      },
    ],
  },
  {
    id: "a2-vocabulario-peninsular",
    level: "A2",
    title: "Vocabularul Autentic din Spania: Coche, Piso și Argoul Stradal",
    subtitle: "Diferențe clare față de America Latină și expresii indispensabile",
    category: "Expresii și Argou",
    estimatedMinutes: 8,
    overview:
      "Pentru a vorbi natural în Spania, este esențial să înveți vocabularul specific peninsulei. Multe cuvinte obișnuite în America Latină nu se folosesc deloc în Spania sau au sensuri cu totul diferite.",
    keyRules: [
      {
        rule: "Obiecte și noțiuni din viața de zi cu zi (Spania vs America Latină)",
        description: "Termenii folosiți în Spania:",
        examples: [
          { es: "Coche (Spania) vs Carro / Auto (LatAm)", ro: "Mașină / Automobil" },
          { es: "Móvil (Spania) vs Celular (LatAm)", ro: "Telefon mobil" },
          { es: "Ordenador (Spania) vs Computadora (LatAm)", ro: "Calculator / Laptop" },
          { es: "Piso (Spania) vs Departamento (LatAm)", ro: "Apartament" },
          { es: "Zumo (Spania) vs Jugo (LatAm)", ro: "Suc de fructe" },
          { es: "Aparcar (Spania) vs Estacionar (LatAm)", ro: "A parca mașina" },
        ],
      },
      {
        rule: "Expresii colocviale și argotice spaniole auzite la tot pasul",
        description: "Cuvinte pe care le vei auzi zilnic pe străzile din Madrid, Barcelona sau Valencia:",
        examples: [
          { es: "¡Qué guay! / ¡Mola un montón!", ro: "Ce tare! / Ce mișto! Este super fain!" },
          { es: "Tío / Tía", ro: "Tip / tipă, frate, omule (apelativ extrem de folosit între tineri)" },
          { es: "Tapear / Ir de tapas", ro: "A merge din bar în bar mâncând gustări calde/reci cu o bere mică (caña)" },
          { es: "Estar liado", ro: "A fi extrem de prins / ocupat până peste cap" },
          { es: "Tener mala leche", ro: "A avea un temperament dificil sau intenții rele" },
        ],
      },
    ],
    castellanoNuance:
      "În Spania, verbul 'coger' înseamnă pur și simplu 'a lua', 'a prinde' sau 'a urca într-un mijloc de transport' ('coger el metro', 'coger las llaves'). Nu are absolut nicio conotație vulgară în Spania!",
    commonPitfalls: [
      "Comandarea unui 'jugo de naranja' într-un bar din Madrid. Te vor înțelege, dar denumirea autentică este: 'Un zumo de naranja, por favor'.",
      "Folosirea cuvântului 'computadora'; în Spania toată lumea folosește exclusiv 'el ordenador'.",
    ],
    exercises: [
      {
        id: "a2-vocab-1",
        type: "multiple_choice",
        prompt: "Cum se numește în Spania un apartament dintr-un bloc de locuințe?",
        options: ["Piso", "Departamento", "Condominio", "Depa"],
        correctAnswer: "Piso",
        explanation: "În Spania aproape toată lumea locuiește într-un 'piso' sau vrea să închirieze 'un piso'.",
      },
    ],
  },
  {
    id: "a2-pronombres-objeto-se-lo",
    level: "A2",
    title: "Pronumele COD, COI și Regula de Aur 'SE LO'",
    subtitle: "Cum combini pronumele fără confuzii și de ce 'le lo' se transformă în 'se lo'",
    category: "Gramatică",
    estimatedMinutes: 10,
    overview:
      "Înlocuirea substantivelor cu pronume complement direct (lo, la, los, las) și indirect (le, les) este esențială pentru fluență. Dacă ai ambele pronume în aceeași propoziție, ordinea este întotdeauna INDIRECT + DIRECT ('oamenii înainte de lucruri'). Iar când 'le' sau 'les' întâlnește 'lo/la/los/las', devine OBLIGATORIU 'SE' pentru eufonie!",
    keyRules: [
      {
        rule: "Complementul Direct (COD) vs Complementul Indirect (COI)",
        description: "COD (răspunde la 'ce / pe cine'): me, te, LO/LA, nos, os, LOS/LAS.\nCOI (răspunde la 'cui'): me, te, LE, nos, os, LES.",
        examples: [
          { es: "Compro el pan. -> Lo compro.", ro: "Cumpăr pâinea. -> O cumpăr." },
          { es: "Doy un regalo a María. -> Le doy un regalo.", ro: "Îi dau un cadou Mariei. -> Îi dau un cadou." },
        ],
      },
      {
        rule: "Regula fonetică 'SE LO' (Cacofonie interzisă)",
        description: "În spaniolă NU poți spune 'Le lo doy' sau 'Les la presto'. Sună cacofonic. Prin urmare, LE și LES se transformă întotdeauna în SE când sunt urmate de un pronume de persoana a 3-a (lo, la, los, las)!",
        examples: [
          { es: "¿Le das las llaves a Carlos? -> Sí, se las doy.", ro: "Îi dai cheile lui Carlos? -> Da, i le dau (se las doy, niciodată 'le las doy')." },
          { es: "¿Explicas la lección a los alumnos? -> Sí, se la explico.", ro: "Le explici lecția elevilor? -> Da, le-o explic (se la explico)." },
        ],
      },
      {
        rule: "Poziția pronumelor: În față sau lipite la sfârșit?",
        description: "1. În fața verbului conjugat: 'Te lo dije' (Ți-am spus-o).\n2. Lipite la sfârșitul Infinitivului, Gerunziului și Imperativului afirmativ: 'Voy a decírtelo', 'Estoy comiéndolo', '¡Díselo!'.",
        examples: [
          { es: "Quiero comprártelo.", ro: "Vreau să ți-l cumpăr." },
          { es: "¡Díselo a tu madre ahora mismo!", ro: "Spune-i mamei tale chiar acum!" },
        ],
      },
    ],
    castellanoNuance:
      "Când lipești pronumele la sfârșit, cuvântul își păstrează accentul tonic original, așa că primește adesea accent grafic (tilde): 'decir' -> 'decírtelo', 'dar' -> 'dáselo'.",
    commonPitfalls: [
      "A spune 'le lo dije' în loc de 'se lo dije'. 'Le lo' este o greșeală gravă de sunet în spaniolă.",
      "A inversa ordinea pronumelor: directul nu stă niciodată înaintea indirectului (nu se spune 'lo me da', ci 'me lo da').",
    ],
    exercises: [
      {
        id: "a2-selo-1",
        type: "multiple_choice",
        prompt: "Cum răspunzi corect la: '¿Le prestas el coche a Juan?':",
        options: [
          "Sí, se lo presto.",
          "Sí, le lo presto.",
          "Sí, lo le presto.",
          "Sí, me lo presto.",
        ],
        correctAnswer: "Sí, se lo presto.",
        explanation: "'Le' + 'lo' devine obligatoriu 'se lo' în spaniolă.",
      },
    ],
  },
  {
    id: "a2-verbo-gustar",
    level: "A2",
    title: "Verbul GUSTAR, Verbele de Senzație și Argoul 'Molar'",
    subtitle: "De ce 'gustar' se conjugă invers și cum spui 'Îmi place la nebunie' în Spania",
    category: "Gramatică",
    estimatedMinutes: 8,
    overview:
      "Verbul 'gustar' nu funcționează ca verbul a plăcea în engleză sau franceză, ci seamănă perfect cu limba română ('îmi place mie'). Subiectul gramatical este lucrul care place! Dacă lucrul este la singular, folosim 'gusta'; dacă este la plural, folosim 'gustan'. În Spania, în limbajul de zi cu zi, vei auzi foarte des sinonimul colocvial 'molar'.",
    keyRules: [
      {
        rule: "Structura verbului GUSTAR",
        description: "(A mí) me gusta / gustan\n(A ti) te gusta / gustan\n(A él/ella/usted) le gusta / gustan\n(A nosotros) nos gusta / gustan\n(A vosotros) os gusta / gustan\n(A ellos/ellas/ustedes) les gusta / gustan",
        examples: [
          { es: "Me gusta el jamón ibérico.", ro: "Îmi place șunca iberică (singular)." },
          { es: "A vosotros os gustan las tapas.", ro: "Vouă vă plac tapas-urile (plural)." },
          { es: "¿A ti te gusta viajar en tren?", ro: "Ție îți place să călătorești cu trenul? (verb la infinitiv = singular: gusta)." },
        ],
      },
      {
        rule: "Alte verbe din aceeași familie",
        description: "- encantar (a încânta / a adora): '¡Me encanta este barrio!'\n- apetecer (a avea poftă de): '¿Te apetece una caña?'\n- doler (a durea): 'Me duele la espalda'\n- importar (a conta / a deranja): 'No me importa'\n- molestar (a deranja): '¿Os molesta el ruido?'",
        examples: [
          { es: "¿Os apetece tomar algo en la terraza?", ro: "Aveți chef să bem ceva pe terasă?" },
          { es: "A María le duelen los pies de tanto andar.", ro: "Pe María o dor picioarele de la atâta mers." },
        ],
      },
      {
        rule: "Argoul spaniol 'Molar' (A fi super mișto)",
        description: "În Spania, toți tinerii și adulții spun 'molar':\n- ¡Mola! = E tare! / E mișto!\n- ¡Mola un montón! = E super mișto!\n- Esa chaqueta te mola, ¿eh?",
        examples: [
          { es: "¡Esta peli mola mogollón!", ro: "Filmul ăsta e super tare!" },
          { es: "No me mola nada ese tío.", ro: "Nu-mi place deloc tipul ăla." },
        ],
      },
    ],
    castellanoNuance:
      "Când vrei să inviți un prieten la o bere în Spania, cea mai caldă și prietenoasă întrebare este: '¿Te apetece una cervecita?' (Ai chef de o bericică?).",
    commonPitfalls: [
      "A spune 'Yo gusto el café' (greșeală gravă de traducere mot-à-mot din engleză). Corect este 'Me gusta el café'.",
      "A spune 'Me gusta las películas' în loc de 'Me gustan las películas' (acordul cu pluralul este obligatoriu).",
    ],
    exercises: [
      {
        id: "a2-gust-1",
        type: "multiple_choice",
        prompt: "Vrei să spui că vouă vă plac mult străzile din Madrid. Ce spui?",
        options: [
          "A vosotros os gustan mucho las calles de Madrid.",
          "A vosotros os gusta mucho las calles de Madrid.",
          "Vosotros gustáis las calles de Madrid.",
          "A vosotros les gustan mucho las calles de Madrid.",
        ],
        correctAnswer: "A vosotros os gustan mucho las calles de Madrid.",
        explanation: "Pentru 'vosotros' pronumele este 'os', iar 'las calles' este plural, deci verbul este 'gustan'.",
      },
    ],
  },
  {
    id: "a2-preposiciones-a-personal",
    level: "A2",
    title: "Prepozițiile Fundamentale și Regula 'A Personal'",
    subtitle: "Când este obligatorie prepoziția 'a' în fața persoanelor și contracțiile al / del",
    category: "Gramatică",
    estimatedMinutes: 9,
    overview:
      "În limba spaniolă, când complementul direct este o persoană determinată sau un animal de companie îndrăgit, se pune OBLIGATORIU prepoziția 'A'. De asemenea, spaniola are doar două contracții obligatorii cu articolul hotărât masculin: 'a + el = al' și 'de + el = del'.",
    keyRules: [
      {
        rule: "Regula 'A personal' (Obligatorie pentru persoane determinate)",
        description: "Dacă acțiunea verbului cade pe o persoană cunoscută, trebuie pus 'a'. Dacă este un lucru sau un concept, NU se pune 'a'.",
        examples: [
          { es: "Veo a Carlos en la plaza.", ro: "Îl văd pe Carlos în piață (persoană = 'a Carlos')." },
          { es: "Veo el museo desde la ventana.", ro: "Văd muzeul de la fereastră (obiect = 'el museo', fără 'a')." },
          { es: "Llamo a mi madre todos los domingos.", ro: "O sun pe mama în fiecare duminică." },
        ],
      },
      {
        rule: "Contracțiile obligatorii: AL și DEL",
        description: "a + el = AL (spre / la)\nde + el = DEL (de la / al)\nNu se contractă niciodată cu 'la', 'los' sau 'las' (a la playa, de los niños).",
        examples: [
          { es: "Vamos al cine esta tarde.", ro: "Mergem la cinema în această după-amiază." },
          { es: "Vengo del supermercado.", ro: "Vin de la supermarket." },
        ],
      },
      {
        rule: "Prepoziții frecvente: Desde, Hasta, Hacia, Entre, Sobre",
        description: "- desde (de la / din): 'Desde Madrid hasta Toledo'\n- hasta (până la): 'Hasta luego'\n- hacia (către / în direcția): 'Camina hacia el centro'\n- sobre (despre / deasupra): 'Un libro sobre España'",
        examples: [
          { es: "El tren va hacia el norte.", ro: "Trenul merge spre nord." },
          { es: "El gato está sobre la mesa.", ro: "Pisica este pe masă." },
        ],
      },
    ],
    castellanoNuance:
      "Expresia 'Ir a por' este specifică Spaniei: 'Voy a por pan' (Mă duc să iau pâine) sau '¡A por ellos!' (Hai pe ei! - sloganul celebru al suporterilor echipei naționale de fotbal a Spaniei).",
    commonPitfalls: [
      "A omite 'a personal': 'Veo mi amigo' (greșit) în loc de 'Veo a mi amigo'.",
      "A scrie 'a el' sau 'de el' separat. În spaniolă contracția 'al' și 'del' este obligatorie din punct de vedere ortografic.",
    ],
    exercises: [
      {
        id: "a2-prep-1",
        type: "multiple_choice",
        prompt: "Alege propoziția corectă: 'O caut pe sora mea la gară':",
        options: [
          "Busco a mi hermana en la estación.",
          "Busco mi hermana en la estación.",
          "Busco de mi hermana en el estación.",
          "Busco para mi hermana a la estación.",
        ],
        correctAnswer: "Busco a mi hermana en la estación.",
        explanation: "Sora este o persoană determinată, deci regula 'A personal' impune 'a mi hermana'.",
      },
    ],
  },
  {
    id: "a2-futuro-proximo-y-simple",
    level: "A2",
    title: "Viitorul în Spania: Futuro Próximo (Voy a...) vs Futuro Simple",
    subtitle: "Planul sigur din viitor vs Promisiunea, predicția și ipoteza în prezent",
    category: "Timpuri Verbale",
    estimatedMinutes: 9,
    overview:
      "În conversațiile de zi cu zi din Spania, peste 80% din acțiunile viitoare se exprimă cu 'Futuro Próximo' (IR la prezent + A + Infinitiv): 'Voy a comer'. 'Futuro Simple' (comeré) este rezervat pentru viitorul mai îndepărtat, promisiuni solemne sau — utilizarea sa cea mai fascinantă în Spania — probabilitatea în PREZENT ('¿Qué hora es? - Serán las dos').",
    keyRules: [
      {
        rule: "Futuro Próximo: Ir + a + Infinitiv (Cel mai comun)",
        description: "voy, vas, va, vamos, vais, van + a + infinitiv.",
        examples: [
          { es: "Este fin de semana vamos a ir a la playa.", ro: "În acest weekend vom merge la plajă." },
          { es: "¿Qué vais a hacer vosotros esta noche?", ro: "Ce aveți de gând să faceți voi diseară?" },
        ],
      },
      {
        rule: "Futuro Simple: Terminațiile unice pentru toate cele 3 grupe (-ar, -er, -ir)",
        description: "Se adaugă la infinitivul întreg: -é, -ás, -á, -emos, -éis, -án.",
        examples: [
          { es: "Hablaré con el jefe mañana.", ro: "Voi vorbi cu șeful mâine." },
          { es: "Viviremos en España algún día.", ro: "Vom locui în Spania într-o zi." },
        ],
      },
      {
        rule: "Rădăcinile neregulate esențiale la Futuro Simple",
        description: "hacer -> haré; decir -> diré; tener -> tendré; poner -> pondré; venir -> vendré; salir -> saldré; poder -> podré; saber -> sabré; querer -> querré; haber -> habrá.",
        examples: [
          { es: "Te diré la verdad cuando nos veamos.", ro: "Îți voi spune adevărul când ne vom vedea." },
          { es: "Mañana habrá una huelga de metro.", ro: "Mâine va fi o grevă la metrou." },
        ],
      },
      {
        rule: "Valoarea de probabilitate în prezent (Specific peninsular)",
        description: "Când spaniolii presupun ceva despre momentul actual, folosesc viitorul:",
        examples: [
          { es: "¿Quién llama a la puerta? - Será el cartero.", ro: "Cine bate la ușă? - O fi poștașul (probabilitate în prezent)." },
          { es: "Tendrá unos cuarenta años.", ro: "O avea vreo patruzeci de ani." },
        ],
      },
    ],
    castellanoNuance:
      "Dacă un spaniol te întreabă '¿Dónde estará Carlos?', nu te întreabă unde va fi Carlos mâine, ci 'Unde o fi oare Carlos acum?'. Răspunsul clasic: 'Estará en el bar' (O fi la bar).",
    commonPitfalls: [
      "A uita prepoziția 'a' la Futuro Próximo: 'Voy comer' (greșit) în loc de 'Voy a comer'.",
      "A conjuga neregulatele cu infinitivul complet: 'Teneré' (greșit) în loc de 'Tendré'.",
    ],
    exercises: [
      {
        id: "a2-fut-1",
        type: "multiple_choice",
        prompt: "Cum spui: 'Voi face o paella duminică':",
        options: [
          "Haré una paella el domingo.",
          "Haceré una paella el domingo.",
          "Hago una paella el domingo.",
          "Habré una paella el domingo.",
        ],
        correctAnswer: "Haré una paella el domingo.",
        explanation: "Verbul 'hacer' are rădăcina neregulată 'har-' la viitor: haré, harás, hará.",
      },
    ],
  },
  {
    id: "a2-comparativos-superlativos",
    level: "A2",
    title: "Comparația și Superlativele Peninsulare: Riquísimo, Buenísimo (-ísimo)",
    subtitle: "Más que, menos que, tan como și magia superlativului absolut spaniol",
    category: "Gramatică",
    estimatedMinutes: 8,
    overview:
      "În spaniolă, comparația de superioritate și inferioritate folosește 'más... que' și 'menos... que', iar egalitatea folosește 'tan... como' (cu adjective) sau 'tanto/a/os/as... como' (cu substantive). În plus, spaniolii adoră sufixul superlativ '-ísimo/a' pentru a exprima entuziasmul culinar și emoțional!",
    keyRules: [
      {
        rule: "Gradele de comparație",
        description: "1. Superioritate: más + adjectiv + que (Madrid es más grande que Valencia).\n2. Inferioritate: menos + adjectiv + que (Este piso es menos ruidoso que aquel).\n3. Egalitate: tan + adjectiv + como (Pedro es tan alto como Juan).\n4. Cantitate: tanto/a/os/as + substantiv + como (Tengo tantos amigos como tú).",
        examples: [
          { es: "El tren es más rápido que el autobús.", ro: "Trenul este mai rapid decât autobuzul." },
          { es: "Esta tortilla es tan buena como la de mi abuela.", ro: "Această tortilla este la fel de bună ca a bunicii mele." },
        ],
      },
      {
        rule: "Comparările neregulate de bază",
        description: "- bueno -> mejor (mai bun / mai bine)\n- malo -> peor (mai rău / mai prost)\n- grande (vârstă) -> mayor (mai în vârstă / mai mare)\n- pequeño (vârstă) -> menor (mai tânăr / mai mic)",
        examples: [
          { es: "Este vino de Rioja es mucho mejor.", ro: "Acest vin de Rioja este mult mai bun." },
          { es: "Mi hermana es mayor que yo.", ro: "Sora mea este mai mare decât mine." },
        ],
      },
      {
        rule: "Superlativul absolut spaniol în '-ísimo/a/os/as'",
        description: "Adaugă '-ísimo' la rădăcina adjectivului pentru a spune 'extrem de...':\n- rico -> riquísimo (delicios)\n- bueno -> buenísimo (foarte bun)\n- caro -> carísimo (extrem de scump)\n- fácil -> facilísimo (foarte ușor)",
        examples: [
          { es: "¡Las gambas al ajillo estaban riquísimas!", ro: "Creveții cu usturoi au fost extraordinar de gustoși!" },
          { es: "El examen era facilísimo.", ro: "Examenul a fost extrem de ușor." },
        ],
      },
    ],
    castellanoNuance:
      "La restaurant în Spania, chelnerul te va întreba adesea: '¿Qué tal estaba todo?' (Cum a fost totul?). Răspunsul perfect și entuziast este: '¡Riquísimo, muchas gracias!'.",
    commonPitfalls: [
      "A spune 'más mejor' sau 'más peor' (pleonasm interzis). Folosește doar 'mejor' sau 'peor'.",
      "A confunda 'tan' (înaintea adjectivelor: 'tan guapo') cu 'tanto' (înaintea substantivelor: 'tanto dinero').",
    ],
    exercises: [
      {
        id: "a2-comp-1",
        type: "multiple_choice",
        prompt: "Alege varianta corectă pentru: 'Mâncarea a fost extrem de gustoasă și mai bună decât ieri':",
        options: [
          "La comida estaba riquísima y mejor que la de ayer.",
          "La comida estaba más riquísima y más mejor que la de ayer.",
          "La comida estaba muy rica y tan buena de ayer.",
          "La comida era riquísimo y peor que la de ayer.",
        ],
        correctAnswer: "La comida estaba riquísima y mejor que la de ayer.",
        explanation: "'Riquísima' este superlativul absolut, iar 'mejor que' este comparativul corect fără pleonasme.",
      },
    ],
  },

  // ================= B1 =================
  {
    id: "b1-presente-subjuntivo",
    level: "B1",
    title: "Prezentul Subjonctiv: Dorințe, Îndoieli și Expresia '¡Ojalá!'",
    subtitle: "Saltul către nivelul intermediar și nuanțele subiective",
    category: "Timpuri Verbale",
    estimatedMinutes: 12,
    overview:
      "Modul indicativ exprimă certitudini și fapte reale, în timp ce modul subjonctiv explorează lumea subiectivității: dorințe, emoții, îndoieli, posibilități și cereri indirecte. Trucul mental principal este schimbul de vocale: verbele în -AR primesc vocala -E, iar verbele în -ER/-IR primesc vocala -A.",
    keyRules: [
      {
        rule: "Formula de conjugare (Regula vocalei inverse)",
        description:
          "Pornește de la persoana I singular la prezent (yo hablo, yo como) și inversează vocala caracteristică: verbele în -AR iau 'e' (hable, hables, hable, hablemos, habléis, hablen); verbele în -ER/-IR iau 'a' (coma, comas, coma, comamos, comáis, coman).",
        examples: [
          { es: "Quiero que vosotros vengáis a cenar.", ro: "Vreau ca voi să veniți la cină." },
          { es: "Espero que tengas un buen viaje.", ro: "Sper să ai o călătorie plăcută." },
        ],
      },
      {
        rule: "Declanșatori clasici ai subjonctivului",
        description: "Dorințe (Quiero que...), Emoții (Me alegro de que...), Îndoieli sau negații de opinie (Dudo que..., No creo que...), '¡Ojalá!'.",
        examples: [
          { es: "¡Ojalá no llueva mañana!", ro: "Să sperăm că nu va ploua mâine! / Doamne dă să nu plouă!" },
          { es: "No creo que sea verdad.", ro: "Nu cred că este adevărat (negația unei credințe cere subjonctiv)." },
          { es: "Creo que es verdad (indicativ) vs No creo que sea verdad (subjonctiv)", ro: "Cred că e adevărat vs Nu cred să fie adevărat" },
        ],
      },
    ],
    castellanoNuance:
      "Expresia 'Ojalá' provine din araba andaluză ('law shā' Allāh' - dacă vrea Dumnezeu) și este urmată întotdeauna de subjonctiv: '¡Ojalá ganemos!' (Să dea Domnul să câștigăm!).",
    commonPitfalls: [
      "Folosirea subjonctivului după verbe afirmative de opinie: 'Creo que viene' (se folosește indicativ). Numai forma negativă cere subjonctiv: 'No creo que venga'.",
      "Uitarea că și forma de 'vosotros' inversează vocala: que vosotros habléis, comáis, salgáis.",
    ],
    exercises: [
      {
        id: "b1-subj-1",
        type: "fill_blank",
        prompt: "Mama vrea ca voi să învățați mai mult: Mi madre quiere que vosotros ____ (estudiar) más.",
        correctAnswer: "estudiéis",
        explanation: "Verbul estudiar (-ar) își schimbă vocala în 'e' la subjonctiv, primind accentul specific pentru vosotros: estudiéis.",
      },
    ],
  },
  {
    id: "b1-imperativo-espana",
    level: "B1",
    title: "Imperativul în Spania: Afirmativ, Negativ și Litera 'D'",
    subtitle: "¡Hazlo! / ¡No lo hagas! și particularitatea pentru 'vosotros'",
    category: "Gramatică",
    estimatedMinutes: 10,
    overview:
      "Exprimarea ordinelor, sfaturilor și instrucțiunilor directe în Spania se face prin modul imperativ. La imperativul afirmativ există forme distincte pentru 'tú' și 'vosotros'. La imperativul negativ (interdicții) se folosește întotdeauna prezentul subjonctiv.",
    keyRules: [
      {
        rule: "Imperativul pentru 'Tú' și 'Vosotros' (Afirmativ)",
        description:
          "Pentru 'Tú': se folosește persoana a III-a a prezentului indicativ (¡Habla!, ¡Come!, ¡Ven!, ¡Haz!). Pentru 'Vosotros': se înlocuiește litera finală 'R' a infinitivului cu litera 'D' (¡Hablad!, ¡Comed!, ¡Venid!).",
        examples: [
          { es: "¡Chicos, venid aquí!", ro: "Băieți, veniți aici! (forma corectă cultă pentru vosotros)" },
          { es: "¡Dime la verdad!", ro: "Spune-mi adevărul!" },
          { es: "¡Cerrad la puerta, por favor!", ro: "Închideți ușa, vă rog! (adresat lui vosotros)" },
        ],
      },
      {
        rule: "Imperativul Negativ (Interdicții și avertismente)",
        description: "Se formează întotdeauna cu 'No' + Prezentul Subjonctiv pentru toate persoanele gramaticale.",
        examples: [
          { es: "¡No hables tan alto!", ro: "Nu vorbi atât de tare! (pentru tú)" },
          { es: "¡No comáis eso, está caducado!", ro: "Nu mâncați asta, este expirat! (pentru vosotros)" },
        ],
      },
      {
        rule: "Poziționarea pronumelor reflexive și de complement",
        description: "La imperativul afirmativ pronumele se LIPESC LA SFÂRȘIT: '¡Dímelo!', '¡Hazlo!'. La cel negativ stau SEPARATE ÎNAINTE: '¡No me lo digas!', '¡No lo hagas!'.",
        examples: [
          { es: "Cómpratelo vs No te lo compres", ro: "Cumpără-ți-l (afirmativ) vs Nu ți-l cumpăra (negativ)" },
        ],
      },
    ],
    castellanoNuance:
      "Pe stradă în Spania vei auzi des oameni folosind infinitivul pentru vosotros ('¡venir aquí!'), însă forma gramaticală corectă este cu 'D': '¡venid aquí!'. Când se adaugă pronumele reflexiv 'os', litera D dispare: '¡callaos!' (nu callados).",
    commonPitfalls: [
      "Așezarea pronumelui înaintea verbului la imperativ afirmativ. Greșit: '¡Me lo di!'. Corect: '¡Dímelo!'.",
    ],
    exercises: [
      {
        id: "b1-imp-1",
        type: "multiple_choice",
        prompt: "Care este forma corectă conform gramaticii pentru imperativul afirmativ al verbului 'comer' la persoana a II-a plural ('vosotros')?",
        options: ["¡Comed!", "¡Comer!", "¡Coman!", "¡Coméis!"],
        correctAnswer: "¡Comed!",
        explanation: "La vosotros, imperativul afirmativ înlocuiește litera -r din infinitiv cu litera -d: comer -> comed.",
      },
    ],
  },
  {
    id: "b1-por-vs-para",
    level: "B1",
    title: "Por vs Para: Rezolvarea Definitivă a Dilemei",
    subtitle: "Cauză, mijloc și deplasare (Por) vs Scop, destinație și termen-limită (Para)",
    category: "Gramatică",
    estimatedMinutes: 8,
    overview:
      "Deși ambele se pot traduce prin 'pentru' în diferite contexte, în spaniolă au orientări opuse: 'Por' privește spre trecut sau origine (cauza, motivul, de ce s-a întâmplat, prin unde), în timp ce 'Para' privește înainte spre viitor (scopul, destinația, termenul-limită și beneficiarul).",
    keyRules: [
      {
        rule: "POR: Cauza, Motivul, Mijlocul și Trecerea prin spațiu",
        description: "Gracias por venir (motivul), viajar por España (prin țară), por teléfono (mijlocul), por la mañana (perioadă aproximativă).",
        examples: [
          { es: "Llegué tarde por el tráfico.", ro: "Am întârziat din cauza traficului." },
          { es: "Damos un paseo por el Parque del Retiro.", ro: "Facem o plimbare prin Parcul Retiro din Madrid." },
        ],
      },
      {
        rule: "PARA: Scopul, Destinatarul și Termenul-limită",
        description: "Estudio para aprender (scopul), este regalo es para ti (destinatarul), el informe es para el lunes (termen-limită).",
        examples: [
          { es: "Estudio castellano para vivir en Madrid.", ro: "Învăț spaniola peninsulară cu scopul de a locui în Madrid." },
          { es: "Este billete de AVE es para mi hermano.", ro: "Acest bilet de tren de mare viteză este pentru fratele meu." },
        ],
      },
    ],
    castellanoNuance:
      "Gândește-te la contrastul: 'Hago esto por ti' (Fac asta din dragoste pentru tine / datorită ție) vs 'Hago esto para ti' (Fac acest lucru pentru a ți-l dărui ție).",
    commonPitfalls: [
      "Folosirea lui 'para' cu mulțumiri. Greșit: 'Gracias para la ayuda'. Corect: 'Gracias por la ayuda'.",
      "Folosirea lui 'por' pentru termene fixe viitoare. Corect: 'La tarea es para mañana'.",
    ],
    exercises: [
      {
        id: "b1-porpara-1",
        type: "fill_blank",
        prompt: "Am cumpărat această carte pentru a învăța mai multe despre istoria Spaniei: Compré este libro ____ aprender más sobre la historia de España.",
        correctAnswer: "para",
        explanation: "Indică finalitatea sau scopul urmărit ('cu scopul de a') -> se folosește PARA.",
      },
    ],
  },
  {
    id: "b1-cuando-subjuntivo-temporales",
    level: "B1",
    title: "Subjonctivul în Fraze Temporale: 'Cuando' + Subjonctiv vs Indicativ",
    subtitle: "Regula de aur: Viitor nesigur (Subjonctiv) vs Obicei sau Trecut (Indicativ)",
    category: "Timpuri Verbale",
    estimatedMinutes: 10,
    overview:
      "Una dintre cele mai elegante și frecvente utilizări ale subjonctivului în Spania este în propozițiile circumstanțiale de timp. Dacă evenimentul introdus de 'cuando', 'en cuanto' sau 'tan pronto como' se referă la o acțiune VIITOARE care nu s-a produs încă, spaniola impune OBLIGATORIU Subjonctivul! Dacă este un obicei zilnic sau o acțiune din trecut, se folosește Indicativul.",
    keyRules: [
      {
        rule: "Regula de Aur cu 'CUANDO'",
        description: "1. Viitor (încă nu s-a întâmplat): CUANDO + SUBJONCTIV\n   'Cuando llegue a casa, te llamaré' (Când voi ajunge acasă, te voi suna).\n2. Rutină / Adevăr general: CUANDO + INDICATIV PREZENT\n   'Cuando llego a casa, me quito los zapatos' (Când ajung acasă, mă descalț).\n3. Trecut: CUANDO + INDICATIV TRECUT\n   'Cuando llegué a casa, cené' (Când am ajuns acasă, am cinat).",
        examples: [
          { es: "Cuando tengas tiempo, avísame.", ro: "Când vei avea timp, anunță-mă (subjonctiv: viitor probabil)." },
          { es: "Cuando vosotros estéis en Madrid, os llevaré a comer tapas.", ro: "Când veți fi voi în Madrid, vă voi duce să mâncați tapas." },
        ],
      },
      {
        rule: "Alți conectori temporali care cer Subjonctiv pentru viitor",
        description: "- en cuanto / tan pronto como (de îndată ce): 'En cuanto pueda, voy'\n- hasta que (până când): 'Esperaremos hasta que termine la lluvia'\n- antes de que (întotdeauna cere subjonctiv!): 'Llámame antes de que salgas'",
        examples: [
          { es: "En cuanto sepa algo, te escribo por WhatsApp.", ro: "De îndată ce aflu ceva, îți scriu pe WhatsApp." },
          { es: "No te vayas hasta que no hablemos.", ro: "Nu pleca până nu vorbim." },
        ],
      },
    ],
    castellanoNuance:
      "În Spania, promisiunile între prieteni folosesc mereu această formulă: '¡Hablamos cuando vuelva de vacaciones!' (Vorbim când mă întorc din vacanță!).",
    commonPitfalls: [
      "A folosi viitorul indicativ după 'cuando': 'Cuando llegaré' (GREȘEALĂ GRAVĂ). În spaniolă, după 'cuando' temporal cu sens de viitor NU se folosește niciodată viitorul, ci doar SUBJONCTIVUL: 'Cuando llegue'.",
    ],
    exercises: [
      {
        id: "b1-cuando-1",
        type: "multiple_choice",
        prompt: "Alege forma corectă pentru: 'Când voi fi mare, voi locui în Barcelona':",
        options: [
          "Cuando sea mayor, viviré en Barcelona.",
          "Cuando seré mayor, viviré en Barcelona.",
          "Cuando soy mayor, viviré en Barcelona.",
          "Cuando fuera mayor, viviré en Barcelona.",
        ],
        correctAnswer: "Cuando sea mayor, viviré en Barcelona.",
        explanation: "Acțiunea este în viitor, deci 'cuando' cere obligatoriu prezentul subjonctiv: 'sea'.",
      },
    ],
  },
  {
    id: "b1-perifrasis-verbales",
    level: "B1",
    title: "Perifrazele Verbale Esențiale din Spania: Acabar de, Llevar + Gerunziu, Volver a",
    subtitle: "Cum suni ca un nativ exprimând nuanțe fine de timp și durată",
    category: "Gramatică",
    estimatedMinutes: 10,
    overview:
      "Perifrazele verbale sunt combinații de două verbe (unul conjugat + prepoziție opțională + verb la infinitiv/gerunziu/participiu) care exprimă modul în care se desfășoară acțiunea. În Spania, în loc de structuri rigide, toată lumea folosește aceste perifraze zilnice.",
    keyRules: [
      {
        rule: "Acabar de + Infinitiv (Tocmai am terminat de...)",
        description: "Exprimă o acțiune petrecută cu câteva secunde sau minute în urmă:",
        examples: [
          { es: "Acabo de llegar a la estación.", ro: "Tocmai am sosit la gară." },
          { es: "¿Quieres café? - No, gracias, acabo de tomar uno.", ro: "Vrei cafea? - Nu, mersi, tocmai am băut una." },
        ],
      },
      {
        rule: "Llevar + durată + Gerunziu (Fac asta de X timp)",
        description: "Înlocuiește structurile greoaie și exprimă o acțiune începută în trecut care continuă în prezent:",
        examples: [
          { es: "Llevo tres años viviendo en Madrid.", ro: "Locuiesc în Madrid de trei ani (Llevo + timp + gerunziu)." },
          { es: "¿Cuánto tiempo llevas estudiando español?", ro: "De cât timp înveți spaniola?" },
        ],
      },
      {
        rule: "Volver a + Infinitiv (A face din nou / Iarăși)",
        description: "În loc de adverbul 'otra vez' sau 'de nuevo', spaniolii preferă aproape întotdeauna această perifrază:",
        examples: [
          { es: "No voy a volver a llamarle.", ro: "Nu am de gând să-l mai sun din nou." },
          { es: "Vuelve a leer el párrafo, por favor.", ro: "Citește din nou paragraful, te rog." },
        ],
      },
      {
        rule: "Dejar de + Infinitiv (A se opri din / A renunța la)",
        description: "Oprirea definitivă sau temporară a unui obicei:",
        examples: [
          { es: "Ha dejado de fumar este mes.", ro: "S-a lăsat de fumat luna aceasta." },
          { es: "¡Deja de quejarte, hombre!", ro: "Nu te mai plânge, omule!" },
        ],
      },
    ],
    castellanoNuance:
      "Formularea 'Llevar + timp + gerunziu' este testul suprem care deosebește un cursant de un vorbitor fluent. Un spaniol nu va spune 'Vivo en Madrid desde hace tres años', ci direct: 'Llevo tres años en Madrid' sau 'Llevo tres años viviendo aquí'.",
    commonPitfalls: [
      "A folosi 'acabar de' cu trecutul în loc de prezent pentru acțiuni imediate: spui 'acabo de comer' (tocmai am mâncat), nu 'acabé de comer'.",
    ],
    exercises: [
      {
        id: "b1-perif-1",
        type: "multiple_choice",
        prompt: "Cum spui cel mai natural în Spania: 'Locuiesc aici de doi ani':",
        options: [
          "Llevo dos años viviendo aquí.",
          "Tengo dos años viviendo aquí.",
          "Hago dos años que vivo aquí.",
          "Estoy dos años viviendo aquí.",
        ],
        correctAnswer: "Llevo dos años viviendo aquí.",
        explanation: "Perifraza 'llevar + perioadă de timp + gerunziu' este formula autentică folosită în Spania.",
      },
    ],
  },
  {
    id: "b1-condicional-cortesia",
    level: "B1",
    title: "Condiționalul Simplu și Politețea Relaxată Spaniolă",
    subtitle: "Formarea regulată, verbele neregulate și cum comanzi politicos fără rigiditate",
    category: "Timpuri Verbale",
    estimatedMinutes: 9,
    overview:
      "Condiționalul simplu exprimă dorințe ipotetice, sfaturi ('ar trebui să') și solicitări politicoase. În cultura spaniolă, politețea nu este distantă sau rece; folosirea condiționalului creează o atmosferă caldă și respectuoasă la cafenea, la hotel sau la birou.",
    keyRules: [
      {
        rule: "Formarea Condiționalului Simplu",
        description: "Se adaugă la infinitivul complet terminațiile unice: -ía, -ías, -ía, -íamos, -íais, -ían (toate cu accent pe 'í').",
        examples: [
          { es: "Yo hablaría con él si tuviera su número.", ro: "Eu aș vorbi cu el dacă aș avea numărul lui." },
          { es: "¿Nosotros podríamos ver la carta de postres?", ro: "Noi am putea vedea lista de deserturi?" },
        ],
      },
      {
        rule: "Rădăcini neregulate (aceleași ca la viitor)",
        description: "tener -> tendría; hacer -> haría; decir -> diría; poder -> podría; poner -> pondría; querer -> querría; venir -> vendría; salir -> saldría.",
        examples: [
          { es: "¿Podrías pasarme la sal, por favor?", ro: "Ai putea să-mi dai sarea, te rog?" },
          { es: "Querría una habitación doble con vistas.", ro: "Aș dori o cameră dublă cu vedere." },
        ],
      },
      {
        rule: "Politețea prietenoasă în Spania",
        description: "Spaniolii folosesc condiționalul pentru a atenua o cerere:",
        examples: [
          { es: "¿Te importaría bajar un poco la música?", ro: "Te-ar deranja să dai muzica puțin mai încet?" },
          { es: "Yo en tu lugar no me preocuparía tanto.", ro: "Eu în locul tău nu m-aș îngrijora atât de mult." },
        ],
      },
    ],
    castellanoNuance:
      "La cafenea sau restaurant în Spania, o cerere caldă și elegantă sună astfel: '¿Me podrías poner un café con leche, por favor?' (Ai putea să-mi pui o cafea cu lapte, te rog?).",
    commonPitfalls: [
      "A confunda 'querría' (condiționalul lui 'querer') cu 'quisiera' (imperfectul subjonctiv). Ambele sunt corecte pentru politețe, dar 'querría' este condiționalul direct.",
    ],
    exercises: [
      {
        id: "b1-cond-1",
        type: "multiple_choice",
        prompt: "Cum ceri politicos la o terasă: 'Ai putea să-mi aduci nota de plată, te rog?':",
        options: [
          "¿Podrías traerme la cuenta, por favor?",
          "¿Poderías traerme la cuenta, por favor?",
          "¿Podrás traerme la cuenta, por favor?",
          "¿Pondrías traerme la cuenta, por favor?",
        ],
        correctAnswer: "¿Podrías traerme la cuenta, por favor?",
        explanation: "Condiționalul lui 'poder' are rădăcina 'podr-': podrías.",
      },
    ],
  },

  // ================= B2 =================
  {
    id: "b2-imperfecto-subjuntivo",
    level: "B2",
    title: "Imperfectul Subjonctiv: Formele în -ra și -se",
    subtitle: "Ipoteze, dorințe greu realizabile și fraze condiționale",
    category: "Timpuri Verbale",
    estimatedMinutes: 12,
    overview:
      "Imperfectul subjonctivului deschide ușa către ipoteze și scenarii imaginare: 'Dacă aș avea bani...', 'Mi-aș dori să poți veni'. În spaniolă există două terminații complet echivalente: -ra (tuviera) și -se (tuviese). Ambele sunt corecte, dar în Spania terminația în -ra este cea mai des întâlnită în vorbirea de zi cu zi.",
    keyRules: [
      {
        rule: "Trucul infailibil pentru formare",
        description:
          "Ia persoana a III-a plural a trecutului simplu (ellos tuvieron, ellos dijeron, ellos hablaron), elimină terminația '-ron' și adaugă: -ra, -ras, -ra, -ramos, -rais, -ran (sau -se, -ses, -se, -semos, -seis, -sen).",
        examples: [
          { es: "Si tuviera (o tuviese) más tiempo, viajaría por el norte de España.", ro: "Dacă aș avea mai mult timp, aș călători prin nordul Spaniei." },
          { es: "Me gustaría que vosotros vinierais a mi boda.", ro: "Mi-ar plăcea ca voi să veniți la nunta mea." },
        ],
      },
      {
        rule: "Fraza condițională de tip 2 (ipoteză prezentă)",
        description: "Si + Imperfect Subjonctiv + Condițional Simplu.",
        examples: [
          { es: "Si fuera rico, me compraría una casa en Santander.", ro: "Dacă aș fi bogat, mi-aș cumpăra o casă în Santander." },
        ],
      },
    ],
    castellanoNuance:
      "În presa și literatura spaniolă vei vedea alternând formele în '-ra' și '-se' cu deplină naturalețe: 'quisiera' / 'quisiese', 'fuera' / 'fuese'.",
    commonPitfalls: [
      "Așezarea condiționalului după conjuncția 'si'. NU spune niciodată: 'Si tendría dinero'. În spaniolă se spune: 'Si tuviera dinero'.",
      "Uitarea accentului grafic pe persoana I plural: tuviéramos / habláramos.",
    ],
    exercises: [
      {
        id: "b2-imp-subj-1",
        type: "fill_blank",
        prompt: "Dacă aș avea aripi, aș zbura până la Picos de Europa: Si yo ____ (tener) alas, volaría hasta los Picos de Europa.",
        correctAnswer: "tuviera",
        explanation: "Condiția ipotetică introdusă de 'si' cere imperfectul subjonctiv: 'tuviera' (sau 'tuviese').",
      },
    ],
  },
  {
    id: "b2-pasiva-refleja",
    level: "B2",
    title: "Diateza Pasivă Reflexivă și Conectorii de Discurs",
    subtitle: "'Se venden pisos', 'Sin embargo', 'Por lo tanto' în exprimarea avansată",
    category: "Gramatică",
    estimatedMinutes: 10,
    overview:
      "În limba spaniolă se evită diateza pasivă greoaie cu verbul ser ('El libro fue escrito por...'). În locul ei, se folosește Pasiva Reflexivă cu particula 'SE' ('Se escribió el libro', 'Se alquilan pisos'). În plus, stăpânirea conectorilor de discurs îți ridică nivelul de exprimare către un registru profesional.",
    keyRules: [
      {
        rule: "Pasiva Reflexivă (SE + verb la persoana a III-a singular sau plural)",
        description: "Verbul se acordă obligatoriu în număr cu subiectul gramatical.",
        examples: [
          { es: "Se vende piso en Chamberí.", ro: "Se vinde apartament în cartierul Chamberí (singular)." },
          { es: "Se alquilan habitaciones para estudiantes.", ro: "Se închiriază camere pentru studenți (plural)." },
          { es: "Aquí se habla castellano.", ro: "Aici se vorbește limba spaniolă." },
        ],
      },
      {
        rule: "Conectori logici esențiali în discursul argumentat",
        description: "Pentru a ordona ideile, a nuanța sau a trage concluzii:",
        examples: [
          { es: "En cambio / Sin embargo", ro: "În schimb / Cu toate acestea (contrast)" },
          { es: "Por lo tanto / De modo que", ro: "Prin urmare / Așadar (consecință)" },
          { es: "En cuanto a / Respecto a", ro: "În ceea ce privește / Cu privire la" },
        ],
      },
    ],
    castellanoNuance:
      "Privește anunțurile de pe străzile din Madrid sau Valencia: vei vedea mereu afișe de tipul 'Se traspasa local' sau 'Se buscan camareros'.",
    commonPitfalls: [
      "A spune 'Se alquila habitaciones' în loc de 'Se alquilan habitaciones' (trebuie acordat la plural cu 'habitaciones').",
    ],
    exercises: [
      {
        id: "b2-pasiva-1",
        type: "multiple_choice",
        prompt: "Care este formularea corectă a anunțului imobiliar la plural?",
        options: [
          "Se alquilan pisos céntricos.",
          "Se alquila pisos céntricos.",
          "Pisos céntricos son alquilados por gente.",
          "Se están alquilando los pisos.",
        ],
        correctAnswer: "Se alquilan pisos céntricos.",
        explanation: "La pasiva reflexivă, verbul se acordă la plural cu substantivul 'pisos céntricos'.",
      },
    ],
  },
  {
    id: "b2-oraciones-condicionales-si",
    level: "B2",
    title: "Frazele Condiționale cu 'SI' (Dacă...): Real, Ireal în Prezent și Trecut",
    subtitle: "Stăpânirea celor 3 tipuri de ipoteze fără să greșești vreodată modul verbal",
    category: "Timpuri Verbale",
    estimatedMinutes: 12,
    overview:
      "Frazele condiționale introduse prin 'SI' (dacă) urmează o logică matematică strictă în spaniolă. Regula absolută de reținut: după 'SI' condițional NU se pune NICIODATĂ viitorul indicativ și NICIODATĂ prezentul subjonctiv! Pentru ipoteze reale se folosește indicativul, iar pentru ipoteze ireale se folosește imperfectul sau mai-mult-ca-perfectul subjonctiv.",
    keyRules: [
      {
        rule: "Tipul 1: Condiție Reală sau Posibilă",
        description: "SI + Prezent Indicativ, [Prezent Indicativ / Viitor / Imperativ]\n'Si tengo tiempo, te llamo / te llamaré / llámame'.",
        examples: [
          { es: "Si vas a Madrid, tienes que visitar el Museo del Prado.", ro: "Dacă mergi la Madrid, trebuie să vizitezi Muzeul Prado." },
          { es: "Si mañana hace buen tiempo, iremos a la sierra.", ro: "Dacă mâine va fi vreme bună, vom merge la munte." },
        ],
      },
      {
        rule: "Tipul 2: Condiție Ireală sau Puțin Probabilă în Prezent",
        description: "SI + Imperfect Subjonctiv (-ra/-se), [Condițional Simplu (-ía)]\n'Si tuviera dinero, viajaría por todo el mundo' (Dacă aș avea bani, aș călători în toată lumea).",
        examples: [
          { es: "Si yo fuera tú, no me preocuparía tanto.", ro: "Dacă aș fi în locul tău, nu m-aș îngrijora atât de mult." },
          { es: "¿Qué haríais vosotros si ganaseis la lotería?", ro: "Ce ați face voi dacă ați câștiga la loterie?" },
        ],
      },
      {
        rule: "Tipul 3: Condiție Ireală în Trecut (Regret / Imposibil)",
        description: "SI + Pluscuamperfecto Subjuntivo (hubiera/hubiese + participiu), [Condicional Compuesto (habría + participiu)]\n'Si hubiera sabido la verdad, habría ido' (Dacă aș fi știut adevărul, m-aș fi dus).",
        examples: [
          { es: "Si me hubieras llamado, te habría ayudado.", ro: "Dacă m-ai fi sunat, te-aș fi ajutat." },
        ],
      },
    ],
    castellanoNuance:
      "Expresia '¡Si yo te contara...!' (Dacă ți-aș povesti eu...) este folosită în Spania pentru a lăsa să se înțeleagă că ai o poveste incredibilă, amuzantă sau șocantă de relatat.",
    commonPitfalls: [
      "A folosi prezentul subjonctiv după 'si': 'Si tenga tiempo' (GREȘIT). În spaniolă este 'Si tengo tiempo'.",
      "A folosi condiționalul după 'si': 'Si tendría dinero' (greșeală răspândită în unele zone din nordul Spaniei, dar respinsă strict de norma cultă RAE). Corect: 'Si tuviera dinero'.",
    ],
    exercises: [
      {
        id: "b2-si-1",
        type: "multiple_choice",
        prompt: "Alege varianta corectă: 'Dacă aș avea mai mult timp liber, aș învăța să gătesc paella':",
        options: [
          "Si tuviera más tiempo libre, aprendería a cocinar paella.",
          "Si tendría más tiempo libre, aprendería a cocinar paella.",
          "Si tenga más tiempo libre, aprendería a cocinar paella.",
          "Si tuviera más tiempo libre, aprendiera a cocinar paella.",
        ],
        correctAnswer: "Si tuviera más tiempo libre, aprendería a cocinar paella.",
        explanation: "Structura ireală în prezent cere 'Si' + Imperfectul Subjonctiv (tuviera), urmat de Condițional Simplu (aprendería).",
      },
    ],
  },
  {
    id: "b2-estilo-indirecto",
    level: "B2",
    title: "Discursul Indirect (Estilo Indirecto): 'Dijo que vendría'",
    subtitle: "Cum transmiți spusele, dorințele și ordinele altora respectând concordanța timpurilor",
    category: "Gramatică",
    estimatedMinutes: 11,
    overview:
      "Când povestești ce a spus altcineva, limba spaniolă aplică o concordanță riguroasă a timpurilor verbale dacă verbul introductiv este la trecut (dijo, contó, preguntó). Prezentul trece la imperfect, viitorul la condițional, iar imperativul trece la imperfectul subjonctiv!",
    keyRules: [
      {
        rule: "Tabelul de concordanță a timpurilor la trecut (Dijo que...)",
        description: "- Prezent -> Imperfect: 'Tengo frío' -> Dijo que tenía frío.\n- Indefinido / Perfect Compus -> Pluscuamperfecto: 'Fui al cine' -> Dijo que había ido al cine.\n- Viitor -> Condițional: 'Iré mañana' -> Dijo que iría al día siguiente.\n- Imperativ -> Imperfect Subjonctiv: '¡Ven aquí!' -> Me dijo que viniera allí.",
        examples: [
          { es: "Carlos me dijo: 'Estoy cansado'. -> Carlos me dijo que estaba cansado.", ro: "Carlos mi-a spus că era obosit." },
          { es: "Ana me pidió: 'Ayúdame'. -> Ana me pidió que la ayudara.", ro: "Ana m-a rugat să o ajut." },
        ],
      },
      {
        rule: "Modificarea reperelor de spațiu și timp",
        description: "- hoy -> aquel día / ese día\n- ayer -> el día anterior\n- mañana -> al día siguiente\n- aquí / acá -> allí / allá\n- este -> ese / aquel",
        examples: [
          { es: "Dijo: 'Mañana no puedo'. -> Dijo que al día siguiente no podía.", ro: "A spus că a doua zi nu putea." },
        ],
      },
    ],
    castellanoNuance:
      "În conversațiile colocviale din Madrid, vei auzi adesea particula 'en plan' sau verbul 'soltar': 'Me soltó que no venía' (Mi-a trântit că nu vine).",
    commonPitfalls: [
      "A menține imperativul în stil indirect: 'Me dijo que ven' (greșit). Ordinul raportat cere întotdeauna subjonctiv: 'Me dijo que viniera'.",
    ],
    exercises: [
      {
        id: "b2-indir-1",
        type: "multiple_choice",
        prompt: "Cum transformi în vorbire indirectă la trecut: Juan me dijo: 'Mañana te llamaré':",
        options: [
          "Juan me dijo que al día siguiente me llamaría.",
          "Juan me dijo que mañana me llamará.",
          "Juan me dijo que al día siguiente me llamara.",
          "Juan me dijo que al día siguiente me llamaba.",
        ],
        correctAnswer: "Juan me dijo que al día siguiente me llamaría.",
        explanation: "La trecut, viitorul 'llamaré' devine condițional 'llamaría', iar 'mañana' devine 'al día siguiente'.",
      },
    ],
  },

  // ================= C1 =================
  {
    id: "c1-modismos-avanzados",
    level: "C1",
    title: "Expresii Idiomatice și Proverbe Avansate din Spania",
    subtitle: "'Tomar el pelo', 'Ser la leche', 'Tirar la casa por la ventana'",
    category: "Expresii și Argou",
    estimatedMinutes: 11,
    overview:
      "Atingerea nivelului C1 în spaniolă presupune înțelegerea subtilităților de umor, a ironiei și a expresiilor populare adânc înrădăcinate în cultura peninsulară de secole.",
    keyRules: [
      {
        rule: "Expresii celebre cu părți ale corpului",
        description: "Ochi, păr, nas, coate etc.",
        examples: [
          { es: "Tomar el pelo", ro: "A lua peste picior / a glumi (¿Me estás tomando el pelo?)" },
          { es: "Costar un ojo de la cara", ro: "A costa o avere / un ochi din cap" },
          { es: "Estar hasta las narices", ro: "A fi sătul până peste cap / până-n gât" },
          { es: "Hablar por los codos", ro: "A vorbi neîncetat / a turui într-una" },
        ],
      },
      {
        rule: "Polisemia uimitoare a expresiilor cu 'La leche' în Spania",
        description: "În Spania, cuvântul 'leche' generează expresii cu sensuri extrem de diverse:",
        examples: [
          { es: "¡Eres la leche!", ro: "Ești incredibil / extraordinar! (sau teribil, în funcție de ton)" },
          { es: "Esta película es la leche.", ro: "Filmul acesta este demențial / fantastic." },
          { es: "Tener mala leche", ro: "A fi arțăgos sau a avea intenții rele." },
          { es: "Darse una leche", ro: "A se lovi zdravăn / a cădea rău." },
        ],
      },
      {
        rule: "Expresii de sărbătoare și ospitalitate spaniolă",
        description: "A nu face economii când sărbătorești ceva important:",
        examples: [
          { es: "Tirar la casa por la ventana", ro: "A cheltui fără număr / a face o petrecere grandioasă" },
          { es: "Ponerse las botas", ro: "A se ghiftui / a mânca pe săturate bucate alese" },
        ],
      },
    ],
    castellanoNuance:
      "La o ieșire la tapas, dacă un prieten insistă să achite el toată nota, ceilalți îi vor striga râzând: '¡Has tirado la casa por la ventana!'. Iar după masă vor exclama: '¡Nos hemos puesto las botas!'.",
    commonPitfalls: [
      "Traducerea mot-à-mot a expresiilor; ele au sens figurativ strict peninsular.",
    ],
    exercises: [
      {
        id: "c1-idiom-1",
        type: "multiple_choice",
        prompt: "Prietenul tău spaniol îți dă o veste absurdă râzând. Bănuiești că glumește cu tine. Ce îi spui?",
        options: [
          "¿Me estás tomando el pelo?",
          "¿Me estás agarrando el cabello?",
          "¿Me estás tirando la ventana?",
          "¿Me estás poniendo las botas?",
        ],
        correctAnswer: "¿Me estás tomando el pelo?",
        explanation: "'Tomar el pelo' este expresia consacrată în spaniolă pentru 'a lua peste picior' sau a glumi prietenește.",
      },
    ],
  },
  {
    id: "c1-leismo-culto",
    level: "C1",
    title: "Leísmo, Laísmo și Loísmo: Norma Cultă a Academiei Regale (RAE)",
    subtitle: "Utilizarea corectă a pronumelor în centrul și nordul Spaniei",
    category: "Gramatică",
    estimatedMinutes: 10,
    overview:
      "În Madrid, Castilla y León și Cantabria există o tendință istorică de a înlocui pronumele de complement direct 'lo' cu 'le' când se referă la o persoană de gen masculin. Real Academia Española (RAE) ACCEPTĂ doar 'leísmo'-ul de persoană masculină singular, însă respinge cu fermitate laísmo-ul și loísmo-ul ca fiind greșeli.",
    keyRules: [
      {
        rule: "Leísmo de persoană acceptat de RAE",
        description: "Folosirea lui 'le' pentru complement direct masculin de persoană singular: 'A Juan no le vi ayer' (permis alături de forma clasică 'A Juan no lo vi ayer').",
        examples: [
          { es: "A tu padre le vi en el mercado.", ro: "L-am văzut pe tatăl tău la piață (leísmo de persoană permis de RAE)." },
        ],
      },
      {
        rule: "Leísmo pentru obiecte neînsuflețite (INCORECT)",
        description: "Nu se poate folosi 'le' pentru lucruri.",
        examples: [
          { es: "Greșit: 'El reloj le compré ayer'. Corect: 'El reloj lo compré ayer'.", ro: "Ceasul l-am cumpărat ieri." },
        ],
      },
      {
        rule: "Laísmo (INCORECT și considerat vulgar)",
        description: "Folosirea lui 'la' pe post de complement indirect feminin în loc de 'le': 'La dije a María' este greșit! Corect este: 'Le dije a María'.",
        examples: [
          { es: "Corect: Le dije a Laura que viniera.", ro: "I-am spus Laurei să vină." },
        ],
      },
    ],
    castellanoNuance:
      "Chiar dacă în vorbirea cotidiană din Madrid vei auzi localnici spunând 'la dije', ține minte că în registrul cult și oficial al limbii spaniole este obligatoriu 'le dije'.",
    commonPitfalls: [
      "Folosirea lui 'le' pentru lucruri sau obiecte: 'El móvil le perdí' este o greșeală gramaticală.",
    ],
    exercises: [
      {
        id: "c1-leis-1",
        type: "multiple_choice",
        prompt: "Care dintre aceste propoziții respectă norma cultă a RAE?",
        options: [
          "Le dije a Carmen que la reunión empezaba a las cinco.",
          "La dije a Carmen que la reunión empezaba a las cinco.",
          "El coche le aparqué en la esquina.",
          "A ellos les llamé para avisarles.",
        ],
        correctAnswer: "Le dije a Carmen que la reunión empezaba a las cinco.",
        explanation: "Verbul 'decir' cere complement indirect: 'le dije' (folosirea lui 'la dije' este un laísmo neacceptat în limba cultă).",
      },
    ],
  },

  // ================= C2 =================
  {
    id: "c2-maestria-estilistica",
    level: "C2",
    title: "Măiestrie Stilistică, Ironie și Registre Peninsulare",
    subtitle: "De la eleganța limbajului cervantin la savoarea autentică madrileană",
    category: "Cultură",
    estimatedMinutes: 14,
    overview:
      "Nivelul C2 reprezintă fluența nativă deplină: capacitatea de a percepe ironia fină, umorul sec, subtilitățile de registru în funcție de mediul social și structurile sintactice complexe de subordonare.",
    keyRules: [
      {
        rule: "Ironia caldă și antifraza în conversația din Spania",
        description: "În spaniola peninsulară este foarte obișnuit să exagerezi sau să spui inversul cu o nuanță complice și amicală:",
        examples: [
          { es: "—Llego dos horas tarde. —No te des prisa, ¿eh? ¡Si acabamos de empezar!", ro: "—Am întârziat două ore. —Nu te grăbi deloc, ai tot timpul! Abia am început! (ironie tipică)" },
          { es: "Vaya joya de coche te has comprado.", ro: "Poate însemna o bijuterie de mașină sau o rablă totală, în funcție de intonație!" },
        ],
      },
      {
        rule: "Structuri concesive și subjonctivul cu valoare intensificatoare",
        description: "Diga lo que diga, pase lo que pase, por muy difícil que sea...",
        examples: [
          { es: "Diga lo que diga el ministro, los ciudadanos no están conformes.", ro: "Orice ar spune ministrul, cetățenii nu sunt de acord." },
          { es: "Por mucho que insistas, no pienso ceder.", ro: "Oricât ai insista, nu am de gând să cedez." },
        ],
      },
      {
        rule: "Stilul tradițional (castizo) și proverbele cu rădăcini istorice",
        description: "Proverbe pe care orice vorbitor nativ din Spania le cunoaște și le aplică intuitiv:",
        examples: [
          { es: "Quien se fue a Sevilla perdió su silla.", ro: "Cine a plecat la plimbare își pierde locul de onoare (Cine pleacă la Sevilla își pierde scaunul)." },
          { es: "A quien madruga, Dios le ayuda.", ro: "Cine se trezește de dimineață, departe ajunge." },
          { es: "En boca cerrada no entran moscas.", ro: "Tăcerea e de aur / În gura închisă nu intră musca." },
        ],
      },
    ],
    castellanoNuance:
      "La nivelul C2, nu doar vorbești spaniola: simți ritmul melodic al frazei, pauzele expresive, cadența și savoarea dialogului spaniol autentic.",
    commonPitfalls: [
      "Interpretarea mot-à-mot a ironiei spaniole. În Spania, umorul este adesea sec, autoironic și direct, fără răutate.",
    ],
    exercises: [
      {
        id: "c2-c2-1",
        type: "fill_blank",
        prompt: "Oricât de mult s-au străduit, nu au reușit să convingă juriul: Por más que ____ (esforzarse, ellos), no lograron convencer al jurado.",
        correctAnswer: "se esforzaran",
        explanation: "Structura concesivă cu 'por más que' în trecut cu nuanță ipotetică cere imperfectul subjonctiv: 'se esforzaran' (sau 'se esforzasen').",
      },
    ],
  },
];

const LEVEL_ORDER: Record<CEFRLevel, number> = {
  A1: 1,
  A2: 2,
  B1: 3,
  B2: 4,
  C1: 5,
  C2: 6,
};

const LESSON_SEQUENCE_ORDER: string[] = [
  // A1 (16) — sounds -> pronouns/articles/plural -> demonstratives/possessives -> numbers/time -> verbs/tenses -> questions/negation
  "a1-fonetica-abecedario",
  "a1-acentos-tildes",
  "a1-saludos-cortesia",
  "a1-pronombres-vosotros",
  "a1-genero-articulos-lo",
  "a1-plural-acuerdo-adjetivos",
  "a1-demostrativos-completos",
  "a1-posesivos",
  "a1-numeros-hora-fechas",
  "a1-presente-indicativo",
  "a1-ser-vs-estar",
  "a1-hay-vs-estar",
  "a1-verbos-reflexivos-rutina",
  "a1-preposiciones-lugar-movimiento",
  "a1-preguntas-interrogativos",
  "a1-negacion-palabras-indefinidas",
  // A2 (13) — continuous -> obligation -> gustar -> pairs -> object pronouns -> past/future -> adjectives/comparisons -> prepositions/vocab
  "a2-estar-gerundio-perifrasis",
  "a2-obligacion-tener-que-hay-que-deber",
  "a2-verbo-gustar",
  "a2-saber-vs-conocer-pedir-preguntar",
  "a2-pronombres-objeto-se-lo",
  "a2-preterito-perfecto-compuesto",
  "a2-indefinido-vs-imperfecto",
  "a2-futuro-proximo-y-simple",
  "a2-adjetivos-posicion-apocope",
  "a2-muy-vs-mucho-bien-vs-bueno",
  "a2-comparativos-superlativos",
  "a2-preposiciones-a-personal",
  "a2-vocabulario-peninsular",
  // B1 (8) — imperative -> conditional -> por/para -> periphrasis -> relatives -> values of SE -> subjunctive
  "b1-imperativo-espana",
  "b1-condicional-cortesia",
  "b1-por-vs-para",
  "b1-perifrasis-verbales",
  "b1-pronombres-relativos-que-quien-cuyo",
  "b1-cuatro-valores-de-se",
  "b1-presente-subjuntivo",
  "b1-cuando-subjuntivo-temporales",
  // B2 (8) — compound tenses -> imperfect subj -> sequence of tenses -> conditionals -> relatives/concessives -> reported speech -> passive -> connectors
  "b2-pluscuamperfecto-futuro-perfecto",
  "b2-imperfecto-subjuntivo",
  "b2-correlacion-tiempos-subjuntivo",
  "b2-oraciones-condicionales-si",
  "b2-subjuntivo-adjetivales-concesivas",
  "b2-estilo-indirecto",
  "b2-pasiva-refleja",
  "b2-conectores-marcadores-discursivos",
  // C1 & C2
  "c1-modismos-avanzados",
  "c1-leismo-culto",
  "c2-maestria-estilistica",
];

const SEQUENCE_INDEX = new Map(LESSON_SEQUENCE_ORDER.map((id, i) => [id, i]));

export const CURRICULUM: Lesson[] = [
  ...BASE_CURRICULUM,
  ...CURRICULUM_EXTRA,
  ...CURRICULUM_GRAMMAR_EXTRA,
].sort((a, b) => {
  const lvlDiff = LEVEL_ORDER[a.level] - LEVEL_ORDER[b.level];
  if (lvlDiff !== 0) return lvlDiff;
  return (SEQUENCE_INDEX.get(a.id) ?? 999) - (SEQUENCE_INDEX.get(b.id) ?? 999);
});
