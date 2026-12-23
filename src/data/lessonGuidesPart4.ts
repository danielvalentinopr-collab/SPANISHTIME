import { LessonGuide } from "../types";

export const LESSON_GUIDES_PART_4: Record<string, LessonGuide> = {
  "a1-plural-acuerdo-adjetivos": {
    accent: "blue",
    readTimeMinutes: 11,
    lead:
      "Pluralul și acordul adjectivelor sunt scheletul fiecărei propoziții spaniole. Patru reguli scurte și câteva schimbări de accent (examen -> exámenes, lápiz -> lápices) îți elimină definitiv greșelile de bază.",
    chapters: [
      {
        heading: "1. Cele 4 reguli matematice ale pluralului",
        paragraphs: [
          "Cuvintele terminate în vocală neaccentuată (sau á, é, ó) primesc '-s': casa -> casas, café -> cafés. Cele terminate în consoană primesc '-es': ciudad -> ciudades, papel -> papeles. Cele terminate în '-z' schimbă 'z' în 'c' și primesc '-es': lápiz -> lápices, feliz -> felices, vez -> veces. Cuvintele plane sau esdrújulas terminate în '-s' sau '-x' nu își schimbă forma (se schimbă doar articolul): el lunes -> los lunes, la crisis -> las crisis.",
        ],
      },
      {
        heading: "2. Accente care apar sau dispar și acordul mixt",
        paragraphs: [
          "Unele cuvinte pierd tildea la plural (nación -> naciones, autobús -> autobuses), iar altele o primesc pentru că devin esdrújulas (examen -> exámenes, joven -> jóvenes, imagen -> imágenes). Într-un grup mixt masculin + feminin, acordul adjectivelor și pronumelor se face la masculin plural: 'Pedro y Ana son muy simpáticos'.",
        ],
      },
    ],
    formulas: [
      {
        title: "Regula -z -> -ces",
        parts: [
          { text: "lápiz / feliz / luz / vez", tone: "blue" },
          { text: "->", tone: "slate" },
          { text: "lápices / felices / luces / veces", tone: "blue" },
        ],
        exampleEs: "Los niños están muy felices hoy.",
        exampleRo: "Copiii sunt foarte fericiți azi.",
      },
    ],
    tables: [
      {
        title: "Tipare de plural și adjective",
        headers: ["Terminație", "Regulă", "Exemple"],
        rows: [
          ["vocală", "+ s", "casa -> casas · coche -> coches"],
          ["consoană", "+ es", "ciudad -> ciudades · profesor -> profesores"],
          ["-z", "-z -> -ces", "lápiz -> lápices · luz -> luces · vez -> veces"],
          ["-s/-x (neacc.)", "invariabil", "el lunes -> los lunes · el paraguas -> los paraguas"],
          ["accent mobil", "apare / dispare", "examen -> exámenes · nación -> naciones"],
        ],
      },
    ],
    memoryTip:
      "În spaniolă nu există niciodată grupul '-zes'! De fiecare dată când un cuvânt se termină în 'z', schimbă în 'c' înainte de '-es': pez -> peces, voz -> voces, actriz -> actrices.",
  },

  "a1-preposiciones-lugar-movimiento": {
    accent: "blue",
    readTimeMinutes: 12,
    lead:
      "En, a, de, desde, hasta, contracțiile al/del și expresiile de orientare (cerca de, al lado de, enfrente de) îți permit să localizezi orice obiect sau să te descurci imediat pe străzile din Spania.",
    chapters: [
      {
        heading: "1. EN (loc fix), A (direcție), DE (origine) și AL / DEL",
        paragraphs: [
          "Spaniola folosește 'en' atât pentru 'în', cât și pentru 'pe' sau 'la' (loc fix): 'en casa', 'en la mesa', 'en Madrid'. Pentru mișcare spre destinație folosești 'a': 'voy a Valencia'. Pentru plecare sau origine folosești 'de': 'vengo de Bilbao'. Există două contracții obligatorii: a + el = AL și de + el = DEL.",
        ],
      },
      {
        heading: "2. Locuțiunile de localizare cu 'de' (și excepția 'entre')",
        paragraphs: [
          "Cerca de, lejos de, delante de, detrás de, encima de, debajo de, al lado de, enfrente de, dentro de, fuera de, a la derecha de, a la izquierda de cer obligatoriu 'de' înainte de substantiv. Singura prepoziție frecventă fără 'de' este 'entre': 'entre el banco y la farmacia'.",
        ],
      },
    ],
    formulas: [
      {
        title: "Contracțiile obligatorii",
        parts: [
          { text: "a + el = AL", tone: "blue" },
          { text: "|", tone: "slate" },
          { text: "de + el = DEL", tone: "blue" },
        ],
        exampleEs: "Voy al parque y vengo del gimnasio.",
        exampleRo: "Merg la parc și vin de la sală.",
      },
    ],
    tables: [
      {
        title: "Prepoziții esențiale de orientare",
        headers: ["Expresie spaniolă", "Sens", "Exemplu"],
        rows: [
          ["cerca de / lejos de", "aproape de / departe de", "Está cerca del metro."],
          ["delante de / detrás de", "în fața / în spatele", "El coche está detrás de la casa."],
          ["encima de / debajo de", "deasupra (pe) / sub", "El libro está encima de la mesa."],
          ["al lado de / enfrente de", "lângă / vizavi de", "El bar está enfrente del hotel."],
          ["entre (fără 'de'!)", "între", "Entre la calle Mayor y la plaza."],
        ],
      },
    ],
    memoryTip:
      "Când 'al lado de' întâlnește articolul masculin 'el', devine automat 'al lado del': 'Estoy al lado del teatro'.",
  },

  "a2-muy-vs-mucho-bien-vs-bueno": {
    accent: "emerald",
    readTimeMinutes: 11,
    lead:
      "Trei perechi esențiale care elimină cele mai dese greșeli ale nivelului A2: MUY vs MUCHO, BIEN vs BUENO și TAN vs TANTO.",
    chapters: [
      {
        heading: "1. Adverb (invariabil) vs Adjectiv (cu acord)",
        paragraphs: [
          "MUY și TAN sunt adverbe invariabile și stau înainte de adjective sau alte adverbe ('muy grande', 'tan rápido como'). MUCHO/A/OS/AS și TANTO/A/OS/AS stau înainte de substantive și se acordă în gen și număr ('mucha gente', 'tantos amigos'), sau după verb (invariabile: 'estudio mucho').",
        ],
      },
      {
        heading: "2. Excepțiile obligatorii",
        paragraphs: [
          "Înaintea comparativelor 'mejor, peor, mayor, menor, más, menos' folosim mereu MUCHO (nu 'muy'): 'mucho mejor', 'mucho más caro'. Iar cu verbul 'estar', mâncarea bună se exprimă cu adjectivul 'bueno/a': 'La tortilla está buenísima'.",
        ],
      },
    ],
    formulas: [
      {
        title: "Regula rapidă",
        parts: [
          { text: "MUY / TAN + adj./adv.", tone: "emerald" },
          { text: "|", tone: "slate" },
          { text: "MUCHO / TANTO + subst.", tone: "emerald" },
        ],
        exampleEs: "Es muy simpático y tiene muchos amigos.",
        exampleRo: "E foarte simpatic și are mulți prieteni.",
      },
    ],
    tables: [
      {
        title: "Comparație completă",
        headers: ["Invariabil", "Variabil / Acord", "Atenție"],
        rows: [
          ["muy + adj./adv.", "mucho/a/os/as + subst.", "mucho mejor (NU muy mejor)"],
          ["tan + adj./adv. + como", "tanto/a/os/as + subst. + como", "verb + tanto como"],
          ["bien / mal (adverb)", "bueno/a / malo/a (adj.)", "ser bueno · estar bien · está bueno (gust)"],
        ],
      },
    ],
    memoryTip:
      "La masă în Spania: '¿Qué tal la comida?' -> '¡Está muy buena!' (gust delicios). '¿Qué tal estás?' -> '¡Estoy muy bien!' (stare generală).",
  },

  "a2-obligacion-tener-que-hay-que-deber": {
    accent: "emerald",
    readTimeMinutes: 10,
    lead:
      "Cum spui corect 'trebuie' în funcție de context: obligație personală (tener que), regulă generală impersonală (hay que), sfat moral (deber) sau presupunere (deber de).",
    chapters: [
      {
        heading: "1. Personal vs Impersonal",
        paragraphs: [
          "Folosește 'tener que + infinitiv' când există un subiect concret: 'Tengo que estudiar', 'Vosotros tenéis que venir'. Folosește invariabilul 'hay que + infinitiv' pentru norme sau recomandări valabile pentru oricine: 'Hay que reciclar', 'En España hay que cenar tarde para ver ambiente'.",
        ],
      },
      {
        heading: "2. Deber vs Deber de",
        paragraphs: [
          "'Deber + infinitiv' exprimă datorie morală sau sfat (deberías = ar trebui). 'Deber de + infinitiv' exprimă probabilitate/presupunere: 'Son las ocho; debe de estar en casa' (probabil este acasă).",
        ],
      },
    ],
    formulas: [
      {
        title: "Alegerea corectă",
        parts: [
          { text: "tener que", tone: "emerald", label: "personal" },
          { text: "·", tone: "slate" },
          { text: "hay que", tone: "emerald", label: "impersonal" },
          { text: "·", tone: "slate" },
          { text: "deber / deber de", tone: "emerald", label: "sfat / probabilitate" },
        ],
        exampleEs: "Hay que reservar antes; yo tengo que llamar hoy.",
        exampleRo: "Trebuie făcută rezervare înainte; eu trebuie să sun azi.",
      },
    ],
    tables: [
      {
        title: "Nuanțele lui 'trebuie' în spaniolă",
        headers: ["Structură", "Sens", "Exemplu"],
        rows: [
          ["tener que + inf.", "Obligație personală", "Tengo que trabajar mañana."],
          ["no tener que + inf.", "Nu e nevoie (fără interdicție)", "No tienes que venir pronto."],
          ["hay que + inf.", "Obligație impersonală", "Hay que hablar más despacio."],
          ["deber + inf.", "Datorie morală / sfat", "Deberías descansar más."],
          ["deber de + inf.", "Probabilitate / deducție", "Debe de tener unos treinta años."],
        ],
      },
    ],
    memoryTip:
      "Nu spune niciodată 'hay que tú...' — după 'hay que' vine întotdeauna verbul la infinitiv!",
  },

  "b1-pronombres-relativos-que-quien-cuyo": {
    accent: "indigo",
    readTimeMinutes: 13,
    lead:
      "Stăpânirea pronumelor relative (que, quien, el que, lo que, donde, cuyo) îți leagă propozițiile cursiv, exact ca un vorbitor nativ, fără să mai repeți același substantiv.",
    chapters: [
      {
        heading: "1. Que, Quien și El que",
        paragraphs: [
          "QUE este pronumele universal (persoane și lucruri): 'El libro que compré', 'La amiga que vive en León'. După prepoziții (con, de, a, en, para), pentru persoane folosim 'quien/quienes' sau 'el que/la que', iar pentru lucruri 'el que/la que' (sau simplu 'que' după prepoziții scurte).",
        ],
      },
      {
        heading: "2. Lo que și posesivul Cuyo",
        paragraphs: [
          "'Lo que' (ceea ce) înlocuiește o întreagă idee sau situație ('Lo que dijiste es verdad'). 'Cuyo/a/os/as' (al cărui / a cărei) se acordă ÎNTOTDEAUNA cu obiectul posedat de după el, nu cu posesorul!",
        ],
      },
    ],
    formulas: [
      {
        title: "Acordul lui CUYO",
        parts: [
          { text: "posesor", tone: "slate" },
          { text: "+ cuyo / cuya / cuyos / cuyas +", tone: "indigo" },
          { text: "subst. posedat (cu care se acordă!)", tone: "indigo" },
        ],
        exampleEs: "La autora cuya novela leo es de Galicia.",
        exampleRo: "Autoarea al cărei roman îl citesc este din Galicia.",
      },
    ],
    tables: [
      {
        title: "Ghid rapid al relativelor",
        headers: ["Pronume (RO)", "Referință", "Exemplu ES", "Traducere RO"],
        rows: [
          ["que (care)", "Persoane și lucruri (fără tilde)", "La película que vimos ayer.", "Filmul pe care l-am văzut ieri."],
          ["quien / quienes (care / cine)", "Doar persoane (după prepoziții)", "El colega con quien viajo.", "Colegul cu care călătoresc."],
          ["el que / la que (cel/cea care)", "După prepoziții / pentru claritate", "La calle en la que vivo.", "Strada pe care locuiesc."],
          ["lo que (ceea ce)", "Idee / frază întreagă (neutru)", "Lo que necesito es descansar.", "Ceea ce am nevoie este să mă odihnesc."],
          ["cuyo/a/os/as (al cărui / a cărei)", "Posesie (acord cu subst. următor)", "Un país cuyas playas son preciosas.", "O țară ale cărei plaje sunt superbe."],
        ],
      },
    ],
    memoryTip:
      "Niciun pronume relativ nu poartă accent grafic (tilde): 'la ciudad donde nací' (fără accent) vs '¿Dónde naciste?' (cu accent).",
  },

  "b1-cuatro-valores-de-se": {
    accent: "indigo",
    readTimeMinutes: 13,
    lead:
      "Cuvântul 'se' are 6 roluri clare în spaniolă: reflexiv, reciproc, substitut al lui 'le/les' (se lo), impersonal, pasiv reflexiv și celebrul 'se accidental' ('¡Se me ha caído!').",
    chapters: [
      {
        heading: "1. Impersonal vs Pasiv reflexiv",
        paragraphs: [
          "În 'se impersonal' nu există substantiv-subiect, iar verbul stă MEREU la singular: 'En España se cena tarde', 'Aquí se vive muy bien'. În 'se pasiv reflexiv' există un lucru vândut/cumpărat/vorbit, iar verbul se acordă cu el: 'Se alquila piso' (singular) vs 'Se alquilan pisos' (plural).",
        ],
      },
      {
        heading: "2. Se accidental (neintenționat)",
        paragraphs: [
          "Când ceva se întâmplă din greșeală, spaniolii folosesc formula 'SE + me/te/le/nos/os/les + verb acordat cu lucrul': 'Se me ha roto el móvil' (Mi s-a stricat telefonul), 'Se nos han olvidado las entradas' (Am uitat biletele).",
        ],
      },
    ],
    formulas: [
      {
        title: "Se accidental",
        parts: [
          { text: "SE", tone: "indigo" },
          { text: "+ me / te / le / nos / os / les", tone: "indigo" },
          { text: "+ verb (acordat cu obiectul!)", tone: "slate" },
        ],
        exampleEs: "Perdona, se me han olvidado las llaves.",
        exampleRo: "Scuze, am uitat cheile (neintenționat).",
      },
    ],
    tables: [
      {
        title: "Cele 6 valori ale lui SE",
        headers: ["Tip", "Cum îl recunoști", "Exemplu ES", "Traducere RO"],
        rows: [
          ["Reflexiv", "Acțiunea cade pe subiect", "Laura se ducha.", "Laura face duș."],
          ["Reciproc", "Unul altuia", "Se escriben cada día.", "Își scriu în fiecare zi."],
          ["Substitut le/les", "Înainte de lo/la/los/las", "Se lo conté ayer.", "I-am povestit ieri."],
          ["Impersonal", "Mereu 3. sg., fără subst.-subiect", "Se come bien aquí.", "Se mănâncă bine aici."],
          ["Pasiv reflexiv", "Acord sg./pl. cu obiectul", "Se venden pisos.", "Se vând apartamente."],
          ["Accidental", "se + me/te/le... (din greșeală)", "Se me ha caído el vaso.", "Mi-a scăpat paharul."],
        ],
      },
    ],
    memoryTip:
      "Ordinea corectă este MEREU 'se me / se te / se le', niciodată 'me se'!",
  },

  "b2-correlacion-tiempos-subjuntivo": {
    accent: "amber",
    readTimeMinutes: 14,
    lead:
      "Tabelul complet al corespondenței timpurilor (Correlación de Tiempos) îți arată exact ce timp de subjonctiv să folosești în orice combinație cu principala la prezent, viitor, imperativ, condițional sau trecut.",
    chapters: [
      {
        heading: "1. Sfera prezentului (prezent, viitor, imperativ, perfect compus)",
        paragraphs: [
          "Când verbul principal este în sfera prezentului/viitorului, ai doar două alegeri în subordonată: dacă acțiunea e simultană sau viitoare -> Presente de Subjuntivo ('Espero que llegues'); dacă e deja încheiată înainte de prezent -> Pretérito Perfecto de Subjuntivo ('Espero que hayas llegado').",
        ],
      },
      {
        heading: "2. Sfera trecutului și a condiționalului",
        paragraphs: [
          "Când verbul principal este la Indefinido, Imperfecto, Pluscuamperfecto sau Condicional, treci în sfera trecutului subjonctiv: simultan/posterior -> Imperfecto de Subjuntivo ('Esperaba que llegaras'); anterior trecutului -> Pluscuamperfecto de Subjuntivo ('Esperaba que hubieras llegado').",
        ],
      },
    ],
    formulas: [
      {
        title: "Harta rapidă a subjonctivului",
        parts: [
          { text: "Prezent / Viitor / Imp. -> venga / haya venido", tone: "amber" },
          { text: "|", tone: "slate" },
          { text: "Trecut / Cond. -> viniera / hubiera venido", tone: "amber" },
        ],
        exampleEs: "Me alegro de que hayas venido. / Me habría alegrado de que hubieras venido.",
        exampleRo: "Mă bucur că ai venit. / M-aș fi bucurat dacă ai fi venit.",
      },
    ],
    tables: [
      {
        title: "Tabelul complet al corespondenței timpurilor",
        headers: ["Verb principal", "Simultan / Posterior (ES → RO)", "Anterior / încheiat (ES → RO)"],
        rows: [
          [
            "Prezent / Viitor / Imperativ",
            "Espero que hable. (Sper să vorbească.)",
            "Espero que haya hablado. (Sper să fi vorbit.)",
          ],
          [
            "Pretérito Perfecto Compuesto",
            "Me ha pedido que vaya. (Mi-a cerut să merg.)",
            "Me alegro de que hayas venido. (Mă bucur că ai venit.)",
          ],
          [
            "Indefinido / Imperfecto / Pluscuamp.",
            "Esperaba que hablara. (Speram să vorbească.)",
            "Esperaba que hubiera hablado. (Speram să fi vorbit.)",
          ],
          [
            "Condicional Simple / Perfecto",
            "Me gustaría que vinieras. (Mi-ar plăcea să vii.)",
            "Me habría gustado que hubieras venido. (Mi-ar fi plăcut să fi venit.)",
          ],
        ],
      },
    ],
    memoryTip:
      "Un singur contrast fixează totul: 'Ojalá venga hoy' (sper să vină azi) vs 'Ojalá viniera mañana' (ce bine ar fi dacă ar veni — mai puțin probabil) vs 'Ojalá hubiera venido ayer' (ce bine ar fi fost dacă ar fi venit ieri).",
  },
};
