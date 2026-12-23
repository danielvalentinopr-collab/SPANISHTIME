import { Lesson } from "../types";

export const CURRICULUM_GRAMMAR_EXTRA: Lesson[] = [
  // ================= A1 (+2) =================
  {
    id: "a1-plural-acuerdo-adjetivos",
    level: "A1",
    title: "Formarea Pluralului și Acordul Adjectivelor",
    subtitle: "Regulile -s / -es / -z→-ces, accentele care se schimbă și acordul cu plural mixt",
    category: "Gramatică",
    estimatedMinutes: 11,
    overview:
      "Pluralul și acordul adjectivelor sunt fundația propozițiilor corecte în spaniolă. Spre deosebire de română, unde pluralul are multe terminații diferite (-i, -e, -uri, -le), spaniola are doar câteva reguli matematice foarte clare — plus câteva schimbări obligatorii de ortografie și accent grafic (tilde) pe care merită să le stăpânești din prima.",
    keyRules: [
      {
        rule: "Cele 4 reguli ale pluralului substantivelor",
        description:
          "1. Cuvintele terminate în vocală neaccentuată (a, e, o) sau é/á/ó primesc '-s': casa -> casas, coche -> coches, café -> cafés. 2. Cuvintele terminate în consoană (l, r, n, d, s, j) primesc '-es': ciudad -> ciudades, papel -> papeles, profesor -> profesores. 3. Cuvintele terminate în '-z' schimbă 'z' în 'c' și primesc '-es': lápiz -> lápices, vez -> veces, pez -> peces, luz -> luces. 4. Cuvintele plane/esdrújulas terminate în '-s' sau '-x' nu se schimbă (se schimbă doar articolul!): el lunes -> los lunes, el paraguas -> los paraguas, la crisis -> las crisis.",
        examples: [
          { es: "el libro -> los libros | la casa -> las casas", ro: "cartea -> cărțile | casa -> casele" },
          { es: "la luz -> las luces | una vez -> muchas veces", ro: "lumina -> luminile | o dată -> de multe ori", note: "Regula obligatorie -z -> -ces" },
          { es: "el lunes -> los lunes | el paraguas -> los paraguas", ro: "luni -> în fiecare luni | umbrela -> umbrelele", note: "Formă identică, doar articolul trece la plural" },
        ],
      },
      {
        rule: "Accente grafice (tilde) care APAR sau DISPAR la plural",
        description:
          "Unele cuvinte își pierd tildea la plural pentru că se adaugă o silabă și respectă acum regula generală (nación -> naciones, autobús -> autobuses). Altele PRIMESC tilde la plural pentru că devin esdrújulas (examen -> exámenes, joven -> jóvenes, imagen -> imágenes, origen -> orígenes).",
        examples: [
          { es: "la nación -> las naciones | el botón -> los botones", ro: "națiunea -> națiunile | nasturele -> nasturii", note: "Tildea dispare la plural" },
          { es: "el examen -> los exámenes | el joven -> los jóvenes", ro: "examenul -> examenele | tânărul -> tinerii", note: "Tildea apare la plural!" },
        ],
      },
      {
        rule: "Acordul adjectivelor și regula grupului mixt",
        description:
          "Adjectivele terminate în '-o' au 4 forme (alto, alta, altos, altas). Cele terminate în '-e', '-a', '-ista' sau consoană au 2 forme (grande/grandes, feliz/felices, azul/azules, optimista/optimistas). Într-un grup mixt (masculin + feminin), acordul se face obligatoriu la masculin plural: 'un chico y una chica simpáticos'.",
        examples: [
          { es: "una camisa verde / unas camisas verdes", ro: "o cămașă verde / niște cămăși verzi" },
          { es: "mi padre y mi madre son muy trabajadores", ro: "tatăl și mama mea sunt foarte muncitori", note: "Grup mixt -> masculin plural" },
          { es: "los niños están felices", ro: "copiii sunt fericiți", note: "feliz -> felices (-z -> -ces)" },
        ],
      },
    ],
    castellanoNuance:
      "Cuvintele 'un sofá -> unos sofás', 'un menú -> unos menús', 'el té -> los tés' primesc simplu '-s', iar naționalitățile terminate în consoană au formă separată de feminin: 'español/española/españoles/españolas', 'alemán/alemana', 'francés/francesa'.",
    commonPitfalls: [
      "Scrierea 'lapizes' sau 'felizes' — corect în spaniolă este ÎNTOTDEAUNA cu 'c': 'lápices', 'felices', 'veces'.",
      "Spunerea 'los luneses' sau 'los paraguases' — corect este 'los lunes', 'los paraguas'.",
      "Scrierea 'examens' sau 'los examenes' fără accent — corect este 'los exámenes' (esdrújula!).",
    ],
    exercises: [
      {
        id: "a1-pl-1",
        type: "multiple_choice",
        prompt: "Care este pluralul corect al cuvintelor 'el lápiz' și 'el examen'?",
        options: [
          "los lapizes y los examens",
          "los lápices y los exámenes",
          "los lápizs y los examenes",
          "los lápices y los examenes",
        ],
        correctAnswer: "los lápices y los exámenes",
        explanation: "'-z' devine '-ces' (păstrând accentul: lápices), iar 'examen' devine esdrújula și primește accent: exámenes.",
      },
      {
        id: "a1-pl-2",
        type: "fill_blank",
        prompt: "Completează forma corectă la plural: Mis amigos y sus hermanas son muy ____ (feliz).",
        correctAnswer: "felices",
        explanation: "Adjectivul 'feliz' se termină în '-z', deci la plural devine 'felices' (valabil și pentru grupuri mixte).",
      },
      {
        id: "a1-pl-3",
        type: "multiple_choice",
        prompt: "Cum spui corect 'în fiecare vineri'?",
        options: ["los vierneses", "los viernes", "el vierneses", "las viernes"],
        correctAnswer: "los viernes",
        explanation: "Zilele săptămânii terminate în '-s' sunt invariabile și masculine: 'el viernes' -> 'los viernes'.",
      },
    ],
  },
  {
    id: "a1-preposiciones-lugar-movimiento",
    level: "A1",
    title: "Prepozițiile de Loc și Direcție",
    subtitle: "En, a, de, desde, hasta, contracțiile al/del și orientarea în oraș (cerca de, enfrente de...)",
    category: "Gramatică",
    estimatedMinutes: 12,
    overview:
      "Când ceri indicații pe stradă în Spania sau descrii unde sunt lucrurile în cameră, folosești constant prepozițiile de loc și direcție. Spre deosebire de engleză (in/on/at), spaniola folosește una singură — 'en' — pentru interior, suprafață și oraș!",
    keyRules: [
      {
        rule: "Prepozițiile de bază: EN, A, DE și contracțiile obligatorii AL / DEL",
        description:
          "EN = loc fix / stare (în, pe, la): estoy en casa, en la mesa, en Madrid. A = mișcare către o destinație: voy a casa, voy a Madrid. DE = origine / plecare / apartenență: vengo de casa, soy de Rumanía. Contracții OBLIGATORII în spaniolă (există doar două!): a + el = AL (voy al cine) și de + el = DEL (vengo del trabajo).",
        examples: [
          { es: "El móvil está en la mesa / en la mochila / en Madrid.", ro: "Telefonul este pe masă / în rucsac / în Madrid.", note: "Toate folosesc 'en'" },
          { es: "Voy al supermercado y salgo del gimnasio.", ro: "Merg la supermarket și ies de la sală.", note: "a+el=al, de+el=del" },
          { es: "Este tren va desde Madrid hasta Valencia.", ro: "Acest tren merge de la Madrid până la Valencia.", note: "desde ... hasta (punct de start -> destinație)" },
        ],
      },
      {
        rule: "Locuțiunile de loc (mereu cu 'de' înainte de substantiv!)",
        description:
          "Aceste expresii îți permit să localizezi orice obiect sau clădire: cerca de (aproape de), lejos de (departe de), delante de (în fața), detrás de (în spatele), encima de (deasupra / pe), debajo de (sub), al lado de (lângă), enfrente de (vizavi de), dentro de (înăuntrul), fuera de (în afara), a la derecha de (în dreapta), a la izquierda de (în stânga). Excepție: 'entre' (între) NU primește 'de'!",
        examples: [
          { es: "La farmacia está al lado del banco, enfrente del parque.", ro: "Farmacia este lângă bancă, vizavi de parc." },
          { es: "El gato está debajo de la silla.", ro: "Pisica este sub scaun." },
          { es: "El hotel está entre la plaza y la estación.", ro: "Hotelul este între piață și gară.", note: "'entre' nu cere 'de'!" },
        ],
      },
    ],
    castellanoNuance:
      "Când întrebi drumul în Spania folosește natural: 'Perdone, ¿hay una parada de metro cerca de aquí?' și răspunsul tipic va fi 'Sigue todo recto, gira a la derecha y está a dos minutos'.",
    commonPitfalls: [
      "Scrierea 'voy a el parque' sau 'vengo de el médico' — contracțiile 'al' și 'del' sunt OBLIGATORII.",
      "Uitarea lui 'de' în expresii de loc: 'cerca el cine' este greșit -> corect: 'cerca del cine'.",
      "Adăugarea lui 'de' după 'entre': 'entre de dos calles' -> corect: 'entre dos calles'.",
    ],
    exercises: [
      {
        id: "a1-prep-1",
        type: "multiple_choice",
        prompt: "Alege varianta corectă: 'El museo está ____ (lângă) teatro y ____ (vizavi de) plaza.'",
        options: [
          "al lado de el / enfrente la",
          "al lado del / enfrente de la",
          "al lado / enfrente a la",
          "cerca / delante de la",
        ],
        correctAnswer: "al lado del / enfrente de la",
        explanation: "'Al lado de' + 'el' se contractă obligatoriu în 'del'; 'enfrente de' + 'la' rămâne 'de la'.",
      },
      {
        id: "a1-prep-2",
        type: "fill_blank",
        prompt: "Completează contracția corectă: Esta tarde voy ____ cine con mis amigos.",
        correctAnswer: "al",
        explanation: "Prepoziția 'a' + articolul masculin 'el' formează obligatoriu contracția 'al'.",
      },
      {
        id: "a1-prep-3",
        type: "multiple_choice",
        prompt: "Care propoziție este corectă?",
        options: [
          "La tienda está entre de la farmacia y el bar.",
          "La tienda está entre la farmacia y el bar.",
          "La tienda está entre a la farmacia y el bar.",
          "La tienda está a la farmacia y el bar.",
        ],
        correctAnswer: "La tienda está entre la farmacia y el bar.",
        explanation: "Spre deosebire de 'al lado de' sau 'cerca de', prepoziția 'entre' NU primește 'de'.",
      },
    ],
  },

  // ================= A2 (+2) =================
  {
    id: "a2-muy-vs-mucho-bien-vs-bueno",
    level: "A2",
    title: "Muy vs Mucho, Bien vs Bueno și Tan vs Tanto",
    subtitle: "Diferența dintre adverbe și adjective, acordul cantităților și comparațiile de egalitate",
    category: "Gramatică",
    estimatedMinutes: 11,
    overview:
      "Aceste trei perechi produc cele mai frecvente confuzii la nivelul A2. Regula este simplă: MUY, BIEN și TAN sunt adverbe INVARIABILE (însoțesc adjective sau alte adverbe). MUCHO, BUENO și TANTO sunt adjective/determinanți (însoțesc substantive și se acordă!) sau modifică verbe.",
    keyRules: [
      {
        rule: "MUY (invariabil) vs MUCHO/A/OS/AS",
        description:
          "MUY + adjectiv / adverb (muy alto, muy bien, muy rápido). MUCHO/A/OS/AS + substantiv (se acordă!: mucho frío, mucha gente, muchos libros, muchas horas). Verb + MUCHO (invariabil!: trabajo mucho, me gusta mucho). Atenție la 'mayor, menor, mejor, peor, más, menos': merg cu MUCHO, NU cu 'muy' (mucho mejor, mucho más grande!).",
        examples: [
          { es: "Hace muy buen tiempo y tengo mucho calor.", ro: "E vreme foarte frumoasă și îmi este foarte cald.", note: "buen (adj) -> muy; calor (subst) -> mucho" },
          { es: "Hoy estoy mucho mejor que ayer.", ro: "Azi mă simt mult mai bine decât ieri.", note: "mejor -> mucho (NU 'muy mejor'!)" },
        ],
      },
      {
        rule: "BIEN (adverb) vs BUENO / BUEN / MALO / MAL",
        description:
          "BIEN și MAL descriu CUM se face o acțiune (hablas muy bien) sau starea de sănătate/confort cu ESTAR (estoy bien, está mal). BUENO/A/OS/AS și MALO/A/OS/AS descriu calitatea unui substantiv (un buen café, una buena película) și merg cu SER (es bueno para la salud) — cu 'estar', 'está bueno' înseamnă 'are gust bun / e gustos'!",
        examples: [
          { es: "Este restaurante es muy bueno y la paella está buenísima.", ro: "Restaurantul acesta e foarte bun, iar paella e delicioasă." },
          { es: "El examen ha salido muy bien; he sacado una buena nota.", ro: "Examenul a ieșit foarte bine; am luat o notă bună." },
        ],
      },
      {
        rule: "TAN ... COMO vs TANTO/A/OS/AS ... COMO",
        description:
          "TAN + adjectiv/adverb + COMO (la fel de ... ca): Madrid es tan grande como pensé. TANTO/A/OS/AS + substantiv + COMO (la fel de mult/mulți ... ca): Tengo tantos amigos como tú. Verb + TANTO + COMO: Leo tanto como puedo.",
        examples: [
          { es: "No tengo tanto tiempo como antes.", ro: "Nu am la fel de mult timp ca înainte." },
          { es: "Tu piso es tan luminoso como el mío.", ro: "Apartamentul tău e la fel de luminos ca al meu." },
        ],
      },
    ],
    castellanoNuance:
      "Când un spaniol spune despre mâncare '¡Qué bueno está esto!' sau '¡Está riquísimo!', folosește 'estar + bueno', nu 'estar + bien'. 'Está bien' înseamnă simplu 'este în regulă / de acord'.",
    commonPitfalls: [
      "Spunerea 'muy mejor' sau 'muy más caro' — corect este ÎNTOTDEAUNA 'mucho mejor', 'mucho más caro'.",
      "Spunerea 'tengo muy hambre' — corect cu substantivul 'hambre' este 'tengo mucha hambre'.",
      "Confuzia 'es bien' — 'ser' cere adjectivul 'bueno' ('es bueno'), niciodată 'es bien'!",
    ],
    exercises: [
      {
        id: "a2-mb-1",
        type: "multiple_choice",
        prompt: "Completează corect: 'Tu español es ____ mejor que el año pasado.'",
        options: ["muy", "mucho", "mucha", "bien"],
        correctAnswer: "mucho",
        explanation: "Înaintea comparativelor ('mejor, peor, mayor, menor, más, menos') folosim 'mucho', niciodată 'muy'.",
      },
      {
        id: "a2-mb-2",
        type: "multiple_choice",
        prompt: "Completează cu 'muy' sau 'mucho/mucha': En Sevilla hay ____ luz y la gente es ____ amable.",
        options: [
          "mucha / muy",
          "muy / mucha",
          "mucho / muy",
          "muy / mucho",
        ],
        correctAnswer: "mucha / muy",
        explanation: "'Luz' este substantiv feminin -> 'mucha luz'; 'amable' este adjectiv -> 'muy amable'.",
      },
      {
        id: "a2-mb-3",
        type: "multiple_choice",
        prompt: "Cum spui corect 'Paella aceasta are un gust foarte bun'?",
        options: [
          "Esta paella es muy bien.",
          "Esta paella está muy buena.",
          "Esta paella está muy bien de sabor.",
          "Esta paella es muy bueno.",
        ],
        correctAnswer: "Esta paella está muy buena.",
        explanation: "Pentru gustul mâncării folosim obligatoriu 'estar + bueno/a': 'está muy buena'.",
      },
    ],
  },
  {
    id: "a2-obligacion-tener-que-hay-que-deber",
    level: "A2",
    title: "Obligația și Necesitatea: Tener que, Hay que, Deber",
    subtitle: "Diferența dintre obligație personală, regulă impersonală, sfat moral și probabilitate",
    category: "Gramatică",
    estimatedMinutes: 10,
    overview:
      "În spaniolă nu există un singur verb 'trebuie'. Alegi structura potrivită în funcție de cine are obligația și cât de puternică este: 'tener que' (obligație personală concretă), 'hay que' (regulă generală impersonală), 'deber' (datorie morală/sfat) și 'deber de' (probabilitate!).",
    keyRules: [
      {
        rule: "Tener que + infinitiv (obligație personală)",
        description:
          "Se conjugă pentru o persoană concretă (tengo que, tienes que, tiene que...). Exprimă o necesitate practică sau o obligație clară. La negativ ('no tengo que') înseamnă 'nu este nevoie să' (lipsa obligației, NU interdicție!).",
        examples: [
          { es: "Mañana tengo que levantarme a las siete.", ro: "Mâine trebuie să mă trezesc la șapte." },
          { es: "No tienes que traer nada, ya hay comida.", ro: "Nu trebuie (nu e nevoie) să aduci nimic, e deja mâncare." },
        ],
      },
      {
        rule: "Hay que + infinitiv (obligație impersonală)",
        description:
          "Folosește invariabilul 'hay que' (nu se acordă cu nicio persoană!). Este echivalentul lui 'trebuie să / e necesar să' în general, pentru oricine.",
        examples: [
          { es: "En España hay que probar la tortilla de patatas.", ro: "În Spania trebuie încercată tortilla de patatas." },
          { es: "Hay que reservar mesa con antelación.", ro: "Trebuie rezervată masa din timp." },
        ],
      },
      {
        rule: "Deber + inf (datorie/sfat) vs Deber de + inf (probabilitate)",
        description:
          "'Deber + infinitiv' exprimă o datorie morală, o lege sau un sfat puternic (inclusiv la condițional: deberías = ar trebui). 'Deber de + infinitiv' exprimă o presupunere/probabilitate ('probabil că...'). Pentru interdicție categorică se folosește 'no se puede / no debes'.",
        examples: [
          { es: "Debes descansar más / Deberías ir al médico.", ro: "Trebuie să te odihnești mai mult / Ar trebui să mergi la medic." },
          { es: "No contesta; debe de estar en una reunión.", ro: "Nu răspunde; probabil este într-o ședință.", note: "deber DE + inf = probabilitate" },
        ],
      },
    ],
    castellanoNuance:
      "În vorbirea zilnică din Spania se folosește și 'hacer falta' + infinitiv / substantiv ('Hace falta tener paciencia', 'No hace falta que vengas' — cu subjonctiv când apare 'que'!).",
    commonPitfalls: [
      "Spunerea 'Hay que tú estudies' — 'hay que' este MEREU impersonal (+ infinitiv), niciodată cu 'tú'!",
      "Uitarea lui 'que' după 'tener': 'tengo estudiar' este greșit -> corect: 'tengo que estudiar'.",
      "Confuzia dintre 'no tienes que' (nu e nevoie) și 'no debes / no puedes' (e interzis / nu ai voie).",
    ],
    exercises: [
      {
        id: "a2-obl-1",
        type: "multiple_choice",
        prompt: "Cum spui impersonal 'Pentru a învăța spaniola trebuie să exersezi zilnic'?",
        options: [
          "Para aprender español tienes practicar todos los días.",
          "Para aprender español hay que practicar todos los días.",
          "Para aprender español debe que practicar.",
          "Para aprender español hay practicar todos los días.",
        ],
        correctAnswer: "Para aprender español hay que practicar todos los días.",
        explanation: "'Hay que + infinitiv' este structura impersonală exactă pentru obligații/sfaturi generale.",
      },
      {
        id: "a2-obl-2",
        type: "fill_blank",
        prompt: "Completează forma corectă: Vosotros ____ ____ (tener que) llevar el pasaporte.",
        correctAnswer: "tenéis que",
        explanation: "La persoana a II-a plural (vosotros), obligația personală este 'tenéis que + infinitiv'.",
      },
      {
        id: "a2-obl-3",
        type: "multiple_choice",
        prompt: "Ce înseamnă 'Marta debe de estar en casa'?",
        options: [
          "Marta este obligată să stea acasă.",
          "Marta probabil este acasă.",
          "Marta are datorii acasă.",
          "Marta nu are voie să iasă.",
        ],
        correctAnswer: "Marta probabil este acasă.",
        explanation: "Construcția 'deber de + infinitiv' exprimă probabilitate sau deducție.",
      },
    ],
  },

  // ================= B1 (+2) =================
  {
    id: "b1-pronombres-relativos-que-quien-cuyo",
    level: "B1",
    title: "Pronumele Relative: Que, Quien, El que, Lo que și Cuyo",
    subtitle: "Cum unești propoziții fără repetiții și folosești corect 'lo que', 'donde' și posesivul 'cuyo'",
    category: "Gramatică",
    estimatedMinutes: 13,
    overview:
      "Pronumele relative leagă două propoziții într-o singură frază naturală. Nu poartă accent grafic (spre deosebire de interogative!). Alegerea între 'que', 'quien', 'el que', 'lo que' și 'cuyo' depinde de dacă antecedentul este persoană, lucru, idee întreagă sau posesie.",
    keyRules: [
      {
        rule: "QUE (cel mai frecvent) și QUIEN / QUIENES (doar persoane)",
        description:
          "QUE funcționează pentru persoane și lucruri fără prepoziție (El libro que leo, la chica que conozco). După prepoziții scurte (con, de, a, en, para) pentru PERSOANE se folosește 'quien/quienes' sau 'el que/la que'. Pentru LUCRURI se folosește 'el que/la que' (sau 'que' după a/de/en/con).",
        examples: [
          { es: "El piso que alquilamos está en el centro.", ro: "Apartamentul pe care l-am închiriat e în centru." },
          { es: "La persona con quien (o con la que) trabajo es muy maja.", ro: "Persoana cu care lucrez e foarte de treabă." },
        ],
      },
      {
        rule: "LO QUE (ceea ce) — referire la o idee întreagă",
        description:
          "Pronumele neutru 'lo que' înseamnă 'ceea ce' / 'lucrul pe care' și nu se referă la un substantiv anume, ci la o situație sau idee abstractă.",
        examples: [
          { es: "Lo que me gusta de España es el clima.", ro: "Ceea ce îmi place la Spania este clima." },
          { es: "No entiendo lo que dices.", ro: "Nu înțeleg ce spui." },
        ],
      },
      {
        rule: "CUYO / CUYA / CUYOS / CUYAS (al cărui / a cărei) și DONDE",
        description:
          "'Cuyo' exprimă posesia și se acordă MEREU cu obiectul POSEDAT (nu cu posesorul!): 'La autora cuya novela ganará el premio' (novela -> fem. sg. -> cuya). 'Donde' înlocuiește un loc ('el barrio donde vivo').",
        examples: [
          { es: "Es un director cuyas películas me encantan.", ro: "Este un regizor ale cărui filme îmi plac enorm.", note: "películas -> fem. pl. -> cuyas" },
          { es: "El bar donde quedamos ayer estaba lleno.", ro: "Barul unde ne-am întâlnit ieri era plin." },
        ],
      },
    ],
    castellanoNuance:
      "În spaniolă, pronumele relative NU primesc accent grafic (tilde): 'El hombre que vino' (fără accent) vs '¿Qué vino?' (cu accent). De asemenea, 'la gente que' este mereu la singular.",
    commonPitfalls: [
      "Punerea accentului pe 'que' sau 'donde' într-o frază afirmativă ('la casa dónde vivo' -> greșit; corect: 'donde vivo').",
      "Acordarea lui 'cuyo' cu posesorul în loc de substantivul de după el ('un amigo cuyo casa' -> greșit; corect: 'cuya casa').",
      "Folosirea lui 'el que' în loc de 'lo que' pentru o idee abstractă ('El que dijiste fue cierto' -> corect: 'Lo que dijiste').",
    ],
    exercises: [
      {
        id: "b1-rel-1",
        type: "multiple_choice",
        prompt: "Completează corect: '____ más me sorprende es lo rápido que aprendes.'",
        options: ["El que", "Lo que", "Quien", "Cuyo"],
        correctAnswer: "Lo que",
        explanation: "'Lo que' (ceea ce) se referă la o idee/situație întreagă, fără substantiv masculin/feminin precedent.",
      },
      {
        id: "b1-rel-2",
        type: "fill_blank",
        prompt: "Completează cu forma corectă a lui 'cuyo': Conocí a un escritor ____ (al cărui) libros son famosos.",
        correctAnswer: "cuyos",
        explanation: "'Cuyo' se acordă cu substantivul posedat care urmează ('libros' = masculin plural) -> 'cuyos'.",
      },
      {
        id: "b1-rel-3",
        type: "multiple_choice",
        prompt: "Care variantă este corectă pentru 'prietenii cu care ies'?",
        options: [
          "los amigos con quienes salimos",
          "los amigos con cuyo salimos",
          "los amigos con lo que salimos",
          "los amigos con el quien salimos",
        ],
        correctAnswer: "los amigos con quienes salimos",
        explanation: "După prepoziția 'con' referindu-se la persoane la plural folosim 'con quienes' (sau 'con los que').",
      },
    ],
  },
  {
    id: "b1-cuatro-valores-de-se",
    level: "B1",
    title: "Toate Valorile lui 'SE' în Spaniolă",
    subtitle: "Reflexiv, reciproc, impersonal, pasiv, 'se lo' și 'se accidental' (¡Se me ha roto!)",
    category: "Gramatică",
    estimatedMinutes: 13,
    overview:
      "Micul cuvânt 'se' apare aproape în fiecare paragraf spaniol și poate avea 6 funcții complet diferite. Dacă le înveți grupat, nu te vei mai întreba niciodată de ce spaniolii spun 'se venden pisos', 'se vive bien' sau 'se me olvidaron las llaves'!",
    keyRules: [
      {
        rule: "1. Reflexiv, 2. Reciproc și 3. Substitut al lui LE (se lo)",
        description:
          "Reflexiv: subiectul face acțiunea asupra lui însuși (Lucía se ducha). Reciproc: doi sau mai mulți fac acțiunea unul altuia (Ana y Luis se quieren). Substitut al lui 'le/les': înainte de 'lo/la/los/las', 'le/les' devine obligatoriu 'se' (Se lo dije ayer = I-am spus asta ieri).",
        examples: [
          { es: "Carlos se levanta pronto. / Se abrazaron al verse.", ro: "Carlos se trezește devreme. / S-au îmbrățișat când s-au văzut." },
          { es: "Le di el libro -> Se lo di.", ro: "I-am dat cartea.", note: "Niciodată 'le lo'!" },
        ],
      },
      {
        rule: "4. SE impersonal (verb la singular) vs 5. SE pasiv reflexiv (acord cu substantivul)",
        description:
          "Impersonal: nu există subiect concret, verbul stă MEREU la persoana a III-a singular (En España se cena tarde; se vive bien aquí; se busca a un técnico). Pasiv reflexiv: verbul se acordă la singular sau plural cu obiectul! (Se vende piso / Se venden pisos; Se habla español / Se hablan tres idiomas).",
        examples: [
          { es: "En este bar se come fenomenal.", ro: "În acest bar se mănâncă extraordinar.", note: "Impersonal -> singular" },
          { es: "Se alquila habitación. / Se alquilan habitaciones.", ro: "Se închiriază cameră. / Se închiriază camere.", note: "Pasiv reflexiv -> acord!" },
        ],
      },
      {
        rule: "6. SE accidental (neintenționat): se + me/te/le/nos/os/les + verb",
        description:
          "Folosit zilnic în Spania pentru a sublinia că ceva s-a întâmplat DIN GREȘEALĂ (nu e vina ta!): 'Se me ha caído el móvil' (Mi-a scăpat telefonul), 'Se me olvidaron las llaves' (Am uitat cheile — acord cu 'las llaves'!).",
        examples: [
          { es: "Perdona, se me ha quemado la cena.", ro: "Scuze, mi s-a ars cina." },
          { es: "A Pablo se le perdieron las gafas.", ro: "Lui Pablo i s-au pierdut ochelarii.", note: "Verb la plural -> perdieron" },
        ],
      },
    ],
    castellanoNuance:
      "'Se accidental' este un secret cultural minunat al spaniolei: în loc să recunoști rigid 'He roto tu vaso' (Ți-am spart paharul), spaniolul spune natural '¡Perdona, se me ha roto el vaso!' (Scuze, mi s-a spart paharul!).",
    commonPitfalls: [
      "Spunerea 'Se vende coches' (fără acord) — în pasiva reflexivă verbul se acordă cu 'coches': 'Se venden coches'.",
      "Ordine greșită la 'se accidental': 'Me se ha olvidado' este considerat vulgar/greșit; ordinea RAE este mereu 'SE ME ha olvidado'.",
      "Folosirea formei 'le lo' în loc de 'se lo'.",
    ],
    exercises: [
      {
        id: "b1-se-1",
        type: "multiple_choice",
        prompt: "Cum spui corect pe un anunț din Spania 'Se închiriază apartamente'?",
        options: [
          "Se alquila pisos.",
          "Se alquilan pisos.",
          "Se alquilamos pisos.",
          "Le alquilan pisos.",
        ],
        correctAnswer: "Se alquilan pisos.",
        explanation: "În pasiva reflexivă, verbul se acordă obligatoriu la plural cu subiectul gramatical 'pisos'.",
      },
      {
        id: "b1-se-2",
        type: "fill_blank",
        prompt: "Completează corect 'se accidental' (ordinea și verbul): ¡Uy! ____ ____ han olvidado las llaves.",
        correctAnswer: "Se me",
        explanation: "Ordinea obligatorie este întotdeauna 'se' + pronumele indirect ('me, te, le, nos, os, les'): 'Se me han olvidado'.",
      },
      {
        id: "b1-se-3",
        type: "multiple_choice",
        prompt: "Ce valoare are 'se' în propoziția 'En el norte de España se come muy bien'?",
        options: ["Reflexiv", "Reciproc", "Impersonal", "Accidental"],
        correctAnswer: "Impersonal",
        explanation: "Nu există un subiect determinat, iar verbul stă invariabil la persoana a III-a singular — deci este 'se impersonal'.",
      },
    ],
  },

  // ================= B2 (+1) =================
  {
    id: "b2-correlacion-tiempos-subjuntivo",
    level: "B2",
    title: "Corespondența Timpurilor cu Subjonctivul",
    subtitle: "Tabelul complet (Correlación de Tiempos): ce timp subjonctiv urmează după prezent, viitor și trecut",
    category: "Gramatică",
    estimatedMinutes: 14,
    overview:
      "Când folosești o propoziție principală care cere subjonctiv (quiero que..., esperaba que..., dudo que...), alegerea timpului subjonctiv NU se face la întâmplare: ea urmează o corespondență precisă între timpul verbului principal și raportul temporal al acțiunii secundare (simultan, viitor sau anterior).",
    keyRules: [
      {
        rule: "Când principala e la PREZENT, VIITOR, IMPERATIV sau PERFECT COMPUS",
        description:
          "Pentru o acțiune simultană sau viitoare -> PRESENTE DE SUBJUNTIVO (Espero que vengas / Te pediré que me ayudes / Dile que entre). Pentru o acțiune deja încheiată în trecutul apropiat -> PRETÉRITO PERFECTO DE SUBJUNTIVO (haya + participio: Espero que hayas descansado; Me alegro de que hayáis llegado).",
        examples: [
          { es: "Espero que te guste el regalo.", ro: "Sper să îți placă cadoul.", note: "Prezent -> Presente de Subjuntivo" },
          { es: "No creo que haya llegado todavía.", ro: "Nu cred că a ajuns încă.", note: "Acțiune anterioară -> Perfecto de Subjuntivo" },
          { es: "Avísame cuando termines.", ro: "Anunță-mă când termini.", note: "Imperativ -> Presente de Subjuntivo" },
        ],
      },
      {
        rule: "Când principala e la TRECUT (Indefinido, Imperfecto, Pluscuamperfecto) sau CONDIȚIONAL",
        description:
          "Pentru o acțiune simultană sau posterioară -> IMPERFECTO DE SUBJUNTIVO (-ra/-se: Quería que vinieras; Me gustaría que conocieras Granada). Pentru o acțiune anterioară trecutului -> PLUSCUAMPERFECTO DE SUBJUNTIVO (hubiera/hubiese + participio: Me alegré de que hubieras aprobado).",
        examples: [
          { es: "Me pidió que le escribiera pronto.", ro: "Mi-a cerut să îi scriu curând.", note: "Indefinido -> Imperfecto de Subjuntivo" },
          { es: "Me gustaría que hablaras más despacio.", ro: "Mi-ar plăcea să vorbești mai rar.", note: "Condicional -> Imperfecto de Subjuntivo" },
          { es: "Dudaba que hubieran salido tan pronto.", ro: "Mă îndoiam că plecaseră atât de devreme.", note: "Anterior trecutului -> Pluscuamperfecto de Subj." },
        ],
      },
      {
        rule: "Excepția frecventă: trecut care încă are efect în prezent",
        description:
          "Dacă un efect sau o dorință exprimată în trecut se referă explicit la UN MOMENT VIITOR față de azi, limba modernă permite uneori prezentul subjonctiv: 'Me dijo ayer que mañana vengas pronto' (deși în scrisul formal este preferat 'vinieras').",
        examples: [
          { es: "Ojalá no llueva mañana. / Ojalá no hubiera llovido ayer.", ro: "Sper să nu plouă mâine. / Ce bine ar fi fost să nu fi plouat ieri.", note: "Acest contrast rezumă perfect tot sistemul!" },
        ],
      },
    ],
    castellanoNuance:
      "Formele '-ra' și '-se' ale imperfectului subjonctiv ('hablara / hablase', 'hubiera / hubiese') sunt complet echivalente în subordonate. În Spania orală se folosește cu precădere '-ra' (și uneori '-se' în registre mai elegante sau literare).",
    commonPitfalls: [
      "Amestecul 'Quería que vengas' — în norma standard B2, trecutul ('quería') cere Imperfecto de Subjuntivo: 'Quería que vinieras'.",
      "Spunerea 'Me gustaría que tienes tiempo' — condiționalul + 'que' cere întotdeauna Imperfecto de Subjuntivo: 'Me gustaría que tuvieras tiempo'.",
      "Folosirea lui 'haya' când principala este la indefinido/imperfecto — pentru anterioritate în trecut se folosește 'hubiera/hubiese'.",
    ],
    exercises: [
      {
        id: "b2-corr-1",
        type: "multiple_choice",
        prompt: "Completează corect: 'Me encantaría que vosotros ____ (venir) a visitarnos.'",
        options: ["vengáis", "vinierais", "vendríais", "hayáis venido"],
        correctAnswer: "vinierais",
        explanation: "Principala la Condițional ('me encantaría') cere obligatoriu Imperfecto de Subjuntivo: 'vinierais' (sau 'vinieseis').",
      },
      {
        id: "b2-corr-2",
        type: "fill_blank",
        prompt: "Completează cu Pretérito Perfecto de Subjuntivo: Me alegro mucho de que tú ____ ____ (aprobar) el examen.",
        correctAnswer: "hayas aprobado",
        explanation: "Principala la prezent ('me alegro') + acțiune trecută recentă -> Pretérito Perfecto de Subjuntivo: 'hayas aprobado'.",
      },
      {
        id: "b2-corr-3",
        type: "multiple_choice",
        prompt: "Completează corect: 'Cuando llegué, no creía que ya ____ (terminar, ellos) todo.'",
        options: ["terminen", "hayan terminado", "hubieran terminado", "terminan"],
        correctAnswer: "hubieran terminado",
        explanation: "Principala la trecut ('no creía') + acțiune deja încheiată anterior acelui moment -> Pluscuamperfecto de Subjuntivo: 'hubieran terminado'.",
      },
    ],
  },
];
