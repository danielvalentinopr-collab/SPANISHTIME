import { LessonGuide } from "../types";

export const LESSON_GUIDES_PART_2: Record<string, LessonGuide> = {
  // ================= B1 =================
  "b1-presente-subjuntivo": {
    accent: "violet",
    readTimeMinutes: 15,
    lead:
      "Subjonctivul nu este un timp nou, ci un mod — o lentilă prin care privești lumea prin emoții, dorințe, îndoieli, sfaturi și influență asupra altora. Odată ce înțelegi regula vocalei inverse, formele vin aproape automat.",
    chapters: [
      {
        heading: "1. Logica psihologică: Indicativ (fapt) vs Subjonctiv (subiectiv)",
        paragraphs: [
          "Folosești Indicativul atunci când declari sau crezi ceva ca fapt real ('Sé que habla español', 'Creo que viene hoy'). Folosești Subjonctivul imediat ce apare o dorință, o rugăminte, o emoție, o judecată de valoare sau o negație a certitudinii ('Quiero que hable español', 'Me alegro de que venga', 'No creo que venga hoy').",
        ],
        highlights: [
          { label: "Semnalul 'QUE'", text: "Aproape mereu ai doi subiecți diferiți legați prin 'que': 'Yo quiero que tú estudies' (eu ≠ tu)." },
          { label: "Același subiect = Infinitiv", text: "Dacă subiectul e același, NU folosești subjonctiv: 'Quiero estudiar' (eu = eu)." },
        ],
      },
      {
        heading: "2. Cum formezi subjonctivul în 3 pași simpli",
        paragraphs: [
          "Pasul 1: Ia forma 'yo' de la Prezent Indicativ (hablo, tengo, digo, salgo). Pasul 2: Elimină finalul '-o' (habl-, teng-, dig-, salg-). Pasul 3: Inversează vocala caracteristică — verbele în -AR iau E, iar verbele în -ER și -IR iau A.",
        ],
      },
    ],
    formulas: [
      {
        title: "Regula vocalei inverse la Subjonctiv",
        parts: [
          { text: "Verbe în -AR", label: "hablar", tone: "blue" },
          { text: "→", tone: "slate" },
          { text: "-e / -es / -e / -emos / -éis / -en", label: "hable, habléis", tone: "violet" },
          { text: "|", tone: "slate" },
          { text: "Verbe în -ER / -IR", label: "comer / vivir", tone: "emerald" },
          { text: "→", tone: "slate" },
          { text: "-a / -as / -a / -amos / -áis / -an", label: "coma, viváis", tone: "amber" },
        ],
        exampleEs: "Espero que tengáis un viaje fantástico y que disfrutéis mucho.",
        exampleRo: "Sper să aveți o călătorie fantastică și să vă bucurați mult.",
      },
    ],
    tables: [
      {
        title: "Declanșatorii principali ai Subjonctivului (WEIRDO)",
        accent: "violet",
        headers: ["Categorie", "Expresii declanșatoare", "Exemplu ES", "Traducere RO"],
        rows: [
          ["Dorințe (Wishes)", "querer que, esperar que, ojalá", "Ojalá no llueva hoy.", "Sper să nu plouă azi."],
          ["Emoții (Emotions)", "me alegro de que, temo que", "Me alegro de que estés aquí.", "Mă bucur că ești aici."],
          ["Impersonale", "es necesario que, es mejor que", "Es importante que practiques.", "E important să exersezi."],
          ["Cereri / Sfaturi", "recomendar que, pedir que", "Te pido que me llames.", "Te rog să mă suni."],
          ["Îndoială / Negație", "dudo que, no creo que", "No creo que sea caro.", "Nu cred că e scump."],
        ],
      },
      {
        title: "Cele 6 verbe complet neregulate (acronimul DISHES)",
        accent: "rose",
        headers: ["Verb", "yo", "tú", "él/ella", "nosotros", "vosotros", "ellos"],
        rows: [
          ["Dar", "dé", "des", "dé", "demos", "deis", "den"],
          ["Ir", "vaya", "vayas", "vaya", "vayamos", "vayáis", "vayan"],
          ["Ser", "sea", "seas", "sea", "seamos", "seáis", "sean"],
          ["Haber", "haya", "hayas", "haya", "hayamos", "hayáis", "hayan"],
          ["Estar", "esté", "estés", "esté", "estemos", "estéis", "estén"],
          ["Saber", "sepa", "sepas", "sepa", "sepamos", "sepáis", "sepan"],
        ],
      },
    ],
    memoryTip:
      "Când auzi 'Creo que...', urmează Indicativul (certitudine). Când auzi 'No creo que...', se activează instant Subjonctivul (îndoială)!",
  },

  "b1-imperativo-espana": {
    accent: "amber",
    readTimeMinutes: 11,
    lead:
      "În spaniolă, modul în care dai un sfat, o indicație de drum sau o invitație caldă ('¡Pasa!', '¡Siéntate!', '¡Venid!') depinde de două întrebări simple: este afirmativ sau negativ, și cui mă adresez (tú, vosotros, usted)?",
    chapters: [
      {
        heading: "1. Imperativul afirmativ pentru 'tú' și 'vosotros'",
        paragraphs: [
          "Pentru 'tú' folosești aproape mereu forma de persoana a III-a singular la prezent: habla, come, abre. Există doar 8 excepții scurte celebre: ven, di, sal, haz, ten, ve, pon, sé.",
          "Pentru 'vosotros' (specific Spaniei!) regula este cea mai simplă din întreaga limbă: tai '-r' de la infinitiv și pui '-d': ¡Hablad!, ¡Comed!, ¡Venid!, ¡Salid!. Dacă lipești pronumele reflexiv 'os', litera 'd' dispare: '¡Sentaos!', '¡Callaos!' (singura excepție este '¡Idos!').",
        ],
      },
      {
        heading: "2. Imperativul negativ: mereu Subjonctiv",
        paragraphs: [
          "Imediat ce pui 'No' în față, nu mai inventezi nimic: folosești Prezentul Subjonctiv pentru toate persoanele ('No hables', 'No comáis', 'No salga usted'). Iar pronumele sar din spate în față: '¡Dímelo!' devine '¡No me lo digas!'.",
        ],
      },
    ],
    formulas: [
      {
        title: "Poziția pronumelor la Imperativ",
        parts: [
          { text: "Afirmativ: VERB + pronume", label: "¡Dímelo! / ¡Hazlo!", tone: "emerald" },
          { text: "|", tone: "slate" },
          { text: "Negativ: NO + pronume + Subjonctiv", label: "¡No me lo digas!", tone: "rose" },
        ],
        exampleEs: "¡Cuéntamelo todo! No te guardes nada.",
        exampleRo: "Povestește-mi tot! Nu ține nimic în tine.",
      },
    ],
    tables: [
      {
        title: "Rezumat complet: Imperativul afirmativ și negativ",
        accent: "amber",
        headers: ["Persoană", "Afirmativ (-ar/-er/-ir)", "Negativ (Subjonctiv)", "Exemplu ES", "Traducere RO"],
        rows: [
          ["tú", "habla / come / vive", "no hables / no comas / no vivas", "¡Abre la puerta!", "Deschide ușa!"],
          ["usted", "hable / coma / viva", "no hable / no coma / no viva", "Pase, por favor.", "Intrați, vă rog."],
          ["nosotros", "hablemos / comamos / vivamos", "no hablemos...", "¡Vamos! / ¡Hablemos!", "Haideți! / Să vorbim!"],
          ["vosotros (ES)", "hablad / comed / vivid", "no habléis / no comáis / no viváis", "¡Chicos, esperadme!", "Băieți, așteptați-mă!"],
          ["ustedes", "hablen / coman / vivan", "no hablen...", "Siéntense, por favor.", "Luați loc, vă rog."],
        ],
      },
      {
        title: "Cele 8 imperative neregulate pentru 'tú' (cu traduceri)",
        accent: "amber",
        headers: ["Verb", "Imperativ tú", "Negativ tú", "Traducere RO"],
        rows: [
          ["venir (a veni)", "ven", "no vengas", "vino / nu veni"],
          ["decir (a spune)", "di", "no digas", "spune / nu spune"],
          ["salir (a ieși)", "sal", "no salgas", "ieși / nu ieși"],
          ["hacer (a face)", "haz", "no hagas", "fă / nu face"],
          ["tener (a avea)", "ten", "no tengas", "ai / nu avea"],
          ["ir (a merge)", "ve", "no vayas", "du-te / nu te duce"],
          ["poner (a pune)", "pon", "no pongas", "pune / nu pune"],
          ["ser (a fi)", "sé", "no seas", "fii / nu fi"],
        ],
      },
    ],
    memoryTip:
      "Cele 8 imperative neregulate pentru 'tú' se pot reține într-o propoziție amuzantă: 'Vin Diesel has ten weapons' → Ven, Di, Sal, Haz, Ten, Ve, Pon, Sé!",
  },

  "b1-por-vs-para": {
    accent: "teal",
    readTimeMinutes: 12,
    lead:
      "Deși ambele se traduc des prin 'pentru', POR și PARA privesc în direcții opuse ale săgeții timpului: POR se uită în spate (la cauză și motiv), iar PARA se uită înainte (la scop și destinație).",
    chapters: [
      {
        heading: "1. POR: motivul, schimbul, traseul și durata",
        paragraphs: [
          "POR explică de ce s-a întâmplat ceva ('por la lluvia'), prin ce loc treci ('paseo por el parque'), ce schimb faci ('pagué diez euros por el libro'), mijlocul de comunicare ('por correo', 'por teléfono') și momentele aproximative ale zilei ('por la mañana', 'por la noche').",
        ],
      },
      {
        heading: "2. PARA: scopul, destinatarul, termenul-limită și opinia",
        paragraphs: [
          "PARA arată încotro te îndrepți: scopul ('para aprender español'), persoana care va primi lucrul ('para mi hermana'), direcția finală ('el tren sale para Bilbao'), termenul limită ('para el viernes') și punctul de vedere ('para mí, es perfecto').",
        ],
      },
    ],
    formulas: [
      {
        title: "Busola temporală POR ← Acțiune → PARA",
        parts: [
          { text: "← CAUZA / MOTIVUL", label: "POR", tone: "teal" },
          { text: "·", tone: "slate" },
          { text: "Verbul", label: "acțiunea", tone: "slate" },
          { text: "·", tone: "slate" },
          { text: "SCOPUL / DESTINAȚIA →", label: "PARA", tone: "blue" },
        ],
        exampleEs: "Gracias por venir; he preparado esta cena para ti.",
        exampleRo: "Mulțumesc că ai venit; am pregătit această cină pentru tine.",
      },
    ],
    tables: [
      {
        title: "Comparație clară pe situații reale",
        accent: "teal",
        headers: ["Context", "Folosești POR (ES → RO)", "Folosești PARA (ES → RO)"],
        rows: [
          ["Cuvântul 'pentru'", "Gracias por tu ayuda. (Mulțumesc pentru ajutor.)", "Este regalo es para ti. (Cadoul e pentru tine.)"],
          ["Spațiu", "Caminamos por Madrid. (Ne plimbăm prin Madrid.)", "El vuelo sale para Madrid. (Zborul pleacă spre Madrid.)"],
          ["Timp", "Estudié por dos horas. (Am învățat timp de 2 ore.)", "El informe es para mañana. (Raportul e până mâine.)"],
          ["Acțiune", "Lucho por mis sueños. (Lupt pentru visele mele.)", "Estudio para aprobar. (Învăț ca să iau examenul.)"],
          ["Mijloc vs Opinie", "Te llamo por WhatsApp. (Te sun pe WhatsApp.)", "Para mí, es genial. (După părerea mea, e grozav.)"],
        ],
      },
    ],
    memoryTip:
      "Când urmează un verb la infinitiv și vrei să spui 'ca să / pentru a', în 95% din cazuri răspunsul este PARA + infinitiv.",
  },

  "b1-cuando-subjuntivo-temporales": {
    accent: "blue",
    readTimeMinutes: 10,
    lead:
      "În propozițiile temporale (cuando, en cuanto, hasta que), spaniola nu folosește niciodată viitorul indicativ pentru acțiuni încă nepetrecute. În schimb, apelează elegant la Prezentul Subjonctiv.",
    chapters: [
      {
        heading: "1. Triunghiul lui CUANDO",
        paragraphs: [
          "Gândește-te simplu: trecutul este real (Indicativ: 'Cuando llegué, cené'), prezentul ca rutină este real (Indicativ: 'Cuando llego, ceno'), dar viitorul nu s-a întâmplat încă, deci e incert (Subjonctiv: 'Cuando llegue, cenaré').",
        ],
      },
      {
        heading: "2. Alți conectori care adoră subjonctivul",
        paragraphs: [
          "Același mecanism îl au 'en cuanto' (de îndată ce), 'tan pronto como' (imediat ce), 'hasta que' (până când) și 'mientras' (atât timp cât). Excepția absolută este 'antes de que' (înainte ca), care cere întotdeauna subjonctiv, chiar și în trecut.",
        ],
      },
    ],
    formulas: [
      {
        title: "Formula de aur pentru viitor în temporale",
        parts: [
          { text: "cuando / en cuanto / hasta que", label: "conector", tone: "blue" },
          { text: "+", tone: "slate" },
          { text: "Prezent SUBJONCTIV", label: "llegue / pueda", tone: "violet" },
          { text: ",", tone: "slate" },
          { text: "Viitor / Imperativ", label: "te llamaré / avísame", tone: "emerald" },
        ],
        exampleEs: "En cuanto llegues a la estación, escríbeme y bajo a buscarte.",
        exampleRo: "De îndată ce ajungi la gară, scrie-mi și cobor să te iau.",
      },
    ],
    tables: [
      {
        title: "Cele trei timpuri ale lui CUANDO",
        accent: "blue",
        headers: ["Sens temporal", "Mod cerut după 'cuando'", "Exemplu ES", "Traducere RO"],
        rows: [
          ["Viitor (încă nu s-a întâmplat)", "Prezent Subjonctiv", "Cuando tenga tiempo, te llamo.", "Când voi avea timp, te sun."],
          ["Rutină / obicei", "Prezent Indicativ", "Cuando tengo tiempo, leo.", "Când am timp, citesc."],
          ["Trecut (deja petrecut)", "Indefinido / Imperfecto", "Cuando tuve tiempo, te llamé.", "Când am avut timp, te-am sunat."],
          ["Întrebare directă", "Viitor Indicativ permis", "¿Cuándo llegarás?", "Când vei ajunge?"],
        ],
      },
    ],
    memoryTip:
      "Evită reflexul românesc 'când voi ajunge → cuando llegaré'. Înlocuiește-l mereu cu 'cuando llegue'!",
  },

  "b1-perifrasis-verbales": {
    accent: "emerald",
    readTimeMinutes: 11,
    lead:
      "Perifrazele verbale sunt scurtăturile nativilor spanioli. Cu doar câteva combinații simple (acabar de, llevar + gerunziu, volver a, dejar de) poți exprima nuanțe fine de timp și aspect care te fac să suni incredibil de natural.",
    chapters: [
      {
        heading: "1. Perifraze cu Infinitiv vs Gerunziu vs Participiu",
        paragraphs: [
          "Structura este mereu aceeași: un verb auxiliar conjugat (care își pierde sensul literal) + un verb principal la infinitiv, gerunziu sau participiu. De exemplu, 'llevar' înseamnă 'a purta', dar în 'Llevo dos años viviendo en Barcelona' exprimă durata neîntreruptă până azi.",
        ],
      },
      {
        heading: "2. Perifraze de obligație, probabilitate și rezultat",
        paragraphs: [
          "Spaniola separă fin obligația personală ('tengo que estudiar') de recomandarea morală ('debo estudiar') și obligația impersonală ('hay que estudiar'). Pentru probabilitate folosește 'deber de + infinitiv' ('Deben de ser las ocho' = probabil e ora opt), iar pentru un rezultat încheiat 'llevar + participiu' ('Llevo leídos tres capítulos').",
        ],
      },
    ],
    formulas: [
      {
        title: "Top 3 perifraze de zi cu zi",
        parts: [
          { text: "acabar de + inf.", label: "tocmai am...", tone: "emerald" },
          { text: "|", tone: "slate" },
          { text: "llevar + timp + gerunziu", label: "fac asta de...", tone: "blue" },
          { text: "|", tone: "slate" },
          { text: "volver a + inf.", label: "a face din nou", tone: "amber" },
        ],
        exampleEs: "Llevo tres meses estudiando y acabo de entender las perífrasis.",
        exampleRo: "Învăț de trei luni și tocmai am înțeles perifrazele.",
      },
    ],
    tables: [
      {
        title: "Ghidul perifrazelor esențiale în Spania",
        accent: "emerald",
        headers: ["Perifrază", "Nuanță / Sens RO", "Exemplu ES", "Traducere RO"],
        rows: [
          ["acabar de + infinitiv", "acțiune chiar încheiată (tocmai)", "Acabo de salir de la oficina.", "Tocmai am ieșit din birou."],
          ["volver a + infinitiv", "repetare (din nou)", "Volvemos a intentarlo mañana.", "Încercăm din nou mâine."],
          ["dejar de + infinitiv", "încetare / renunțare", "Ha dejado de llover.", "A încetat să plouă."],
          ["ponerse a + infinitiv", "începere bruscă", "Se puso a reír de repente.", "A început să râdă brusc."],
          ["llevar + timp + gerunziu", "durată continuă până azi", "Llevo un año trabajando aquí.", "Lucrez aici de un an."],
          ["seguir + gerunziu", "continuitate", "Sigue lloviendo desde ayer.", "Plouă în continuare de ieri."],
          ["tener que + infinitiv", "obligație personală", "Tengo que comprar pan.", "Trebuie să cumpăr pâine."],
          ["soler + infinitiv", "obicei repetat (de obicei)", "Suelo desayunar a las ocho.", "De obicei iau micul dejun la opt."],
        ],
      },
    ],
    memoryTip:
      "În Spania, verbul 'soler' (suelo, sueles, suele...) înlocuiește superb expresia lungă 'de obicei': 'Suelo ir en metro' (De obicei merg cu metroul).",
  },

  "b1-condicional-cortesia": {
    accent: "indigo",
    readTimeMinutes: 10,
    lead:
      "Condiționalul simplu îți deschide atât lumea ipotezelor ('aș călători'), cât și registrul de politețe caldă al Spaniei ('ai putea să...?', 'aș dori să...').",
    chapters: [
      {
        heading: "1. Terminații unice, aceleași rădăcini ca la viitor",
        paragraphs: [
          "Dacă ai învățat rădăcinile neregulate de la Futuro Simple (tendr-, har-, dir-, podr-, pondr-, saldr-, vendr-), deja știi toate neregulatele de la Condițional! Doar adaugi terminațiile -ía, -ías, -ía, -íamos, -íais, -ían, cu accent pe 'í'.",
        ],
      },
      {
        heading: "2. Condiționalul pentru ipoteze în trecut și zvonuri de presă",
        paragraphs: [
          "În știrile spaniole vei întâlni des condiționalul jurnalistic pentru o informație neconfirmată ('El ministro visitaría la ciudad el lunes'). În vorbirea curentă, condiționalul exprimă și presupunerea în trecut: 'Ayer no contestó; estaría ocupado' (probabil era ocupat).",
        ],
      },
    ],
    formulas: [
      {
        title: "Formula Condiționalului Simplu",
        parts: [
          { text: "Infinitiv (sau rădăcină viitor)", label: "hablar / podr-", tone: "indigo" },
          { text: "+", tone: "slate" },
          { text: "-ía / -ías / -ía / -íamos / -íais / -ían", label: "accent pe í", tone: "blue" },
        ],
        exampleEs: "¿Podrías recomendarme una buena novela española?",
        exampleRo: "Ai putea să-mi recomanzi un roman spaniol bun?",
      },
    ],
    tables: [
      {
        title: "Formule de politețe naturale la condițional",
        accent: "indigo",
        headers: ["Intenție", "Expresie ES", "Traducere RO"],
        rows: [
          ["Cerere politicoasă", "¿Podrías ayudarme un segundo?", "Ai putea să mă ajuți o secundă?"],
          ["Comandă caldă", "Querría una mesa para dos.", "Aș dori o masă pentru doi."],
          ["Sfat prietenos", "Yo en tu lugar hablaría con ella.", "În locul tău aș vorbi cu ea."],
          ["Rugăminte delicată", "¿Te importaría esperar fuera?", "Te-ar deranja să aștepți afară?"],
          ["Dorință ipotetică", "Me encantaría conocer Galicia.", "Mi-ar plăcea mult să vizitez Galicia."],
        ],
      },
    ],
    memoryTip:
      "Condiționalul 'debería' (ar trebui să) este infinit mai prietenos și mai diplomatic decât imperativul când dai un sfat.",
  },

  // ================= B2 =================
  "b2-imperfecto-subjuntivo": {
    accent: "violet",
    readTimeMinutes: 13,
    lead:
      "Imperfectul subjonctiv îți oferă expresivitatea nivelului avansat: dorințe imposibile sau greu de atins, ipoteze de tipul 'Dacă aș fi...', politețe elevată ('quisiera') și relatarea cererilor din trecut.",
    chapters: [
      {
        heading: "1. Trucul de aur pornind de la persoana a III-a plural (Indefinido)",
        paragraphs: [
          "Indiferent cât de neregulat este un verb, regula de formare nu are nicio excepție: iei forma de 'ellos' la Pretérito Indefinido (hablaron, tuvieron, fueron, dijeron, pusieron), ștergi ultimele 3 litere ('-ron') și lipești '-ra, -ras, -ra, -ramos, -rais, -ran' (sau varianta echivalentă în '-se').",
        ],
      },
      {
        heading: "2. Formele în -RA vs -SE în Spania",
        paragraphs: [
          "În Spania, ambele variante sunt 100% corecte și acceptate de RAE. În conversația curentă domină '-ra' (tuviera, fuera, hiciera), dar în scris și în presa spaniolă vei vedea adesea '-se' (tuviese, fuese, hiciese) pentru a evita repetiția.",
        ],
      },
    ],
    formulas: [
      {
        title: "Formarea Imperfectului Subjonctiv (zero excepții!)",
        parts: [
          { text: "ellos Indefinido", label: "tuvieron", tone: "slate" },
          { text: "− ron", label: "tuvie-", tone: "rose" },
          { text: "+", tone: "slate" },
          { text: "-ra / -ras / -ra / -ramos / -rais / -ran", label: "sau -se", tone: "violet" },
        ],
        exampleEs: "Me encantaría que pudierais venir a celebrar nuestro aniversario.",
        exampleRo: "Mi-ar plăcea tare mult să puteți veni să sărbătorim aniversarea noastră.",
      },
    ],
    tables: [
      {
        title: "Derivarea celor mai folosite verbe neregulate",
        accent: "violet",
        headers: ["Infinitiv (RO)", "ellos (Indefinido)", "Forma -ra (ES uzual)", "Forma -se"],
        rows: [
          ["ser / ir (a fi / a merge)", "fueron", "fuera, fueras, fuera, fuéramos...", "fuese, fueses..."],
          ["tener (a avea)", "tuvieron", "tuviera, tuvieras, tuviéramos...", "tuviese, tuvieses..."],
          ["hacer (a face)", "hicieron", "hiciera, hicieras, hiciéramos...", "hiciese, hicieses..."],
          ["poder (a putea)", "pudieron", "pudiera, pudieras, pudiéramos...", "pudiese, pudieses..."],
          ["decir (a spune)", "dijeron", "dijera, dijeras, dijéramos...", "dijese, dijeses..."],
          ["estar (a fi / a sta)", "estuvieron", "estuviera, estuvieras...", "estuviese, estuvieses..."],
          ["saber (a ști)", "supieron", "supiera, supieras...", "supiese, supieses..."],
        ],
      },
    ],
    memoryTip:
      "Accentul grafic apare mereu la persoana I plural ('nosotros'), pe vocala de dinaintea terminației: habláramos, comiéramos, tuviéramos, fuéramos.",
  },

  "b2-pasiva-refleja": {
    accent: "teal",
    readTimeMinutes: 11,
    lead:
      "Pe orice stradă din Spania vei citi anunțuri precum 'Se venden pisos', 'Se alquila local' sau 'Aquí se habla español'. Aceasta este Pasiva Reflexivă — alternativa elegantă și firească la diateza pasivă greoaie.",
    chapters: [
      {
        heading: "1. Acordul obligatoriu între verb și substantiv",
        paragraphs: [
          "Dacă substantivul este la singular, verbul rămâne la singular ('Se busca camarero', 'Se vende coche'). Dacă substantivul este la plural, verbul trece obligatoriu la plural ('Se buscan camareros', 'Se venden coches').",
        ],
      },
      {
        heading: "2. Conectorii de discurs care îți ridică nivelul la B2",
        paragraphs: [
          "Pentru a lega argumente coerente în eseuri sau conversații profesionale, combină structurile impersonale cu conectori preciși: 'sin embargo' (totuși), 'por lo tanto' (prin urmare), 'no obstante' (cu toate acestea), 'en cambio' (în schimb) și 'a pesar de que' (în ciuda faptului că).",
        ],
      },
    ],
    formulas: [
      {
        title: "Formula Pasivei Reflexive",
        parts: [
          { text: "SE", label: "particulă pasivă", tone: "teal" },
          { text: "+", tone: "slate" },
          { text: "Verb pers. III (sg./pl.)", label: "se vende / se venden", tone: "blue" },
          { text: "+", tone: "slate" },
          { text: "Substantiv pacient", label: "un piso / unos pisos", tone: "emerald" },
        ],
        exampleEs: "En esta academia se imparten clases de castellano.",
        exampleRo: "În această academie se predau cursuri de spaniolă peninsulară.",
      },
    ],
    tables: [
      {
        title: "Pasiva reflexivă: acord singular vs plural",
        accent: "teal",
        headers: ["Număr", "Exemplu ES", "Traducere RO"],
        rows: [
          ["Singular", "Se vende este piso.", "Se vinde acest apartament."],
          ["Plural", "Se venden pisos en el centro.", "Se vând apartamente în centru."],
          ["Singular", "Se busca profesora de español.", "Se caută profesoară de spaniolă."],
          ["Plural", "Se buscan camareros con experiencia.", "Se caută ospătari cu experiență."],
        ],
      },
      {
        title: "Conectori logici de nivel B2 (cu traduceri exacte)",
        accent: "teal",
        headers: ["Conector ES", "Traducere RO", "Funcție", "Exemplu scurt (ES → RO)"],
        rows: [
          ["sin embargo", "totuși / însă", "Contrast", "Llueve; sin embargo, salimos. (Plouă; totuși, ieșim.)"],
          ["no obstante", "cu toate acestea (formal)", "Contrast", "Es caro; no obstante, es útil. (E scump; cu toate acestea, e util.)"],
          ["en cambio", "în schimb", "Contrast", "Yo leo; él, en cambio, corre. (Eu citesc; el, în schimb, aleargă.)"],
          ["por lo tanto", "prin urmare", "Consecință", "No estudió; por lo tanto, suspendió. (N-a învățat; prin urmare, a picat.)"],
          ["así que", "așa că (uzual)", "Consecință", "Es tarde, así que me voy. (E târziu, așa că plec.)"],
          ["puesto que / dado que", "întrucât / având în vedere că", "Cauză", "Dado que nieva, no viajamos. (Întrucât ninge, nu călătorim.)"],
          ["ya que", "din moment ce / dacă tot", "Cauză", "Ya que llamas, pregúntale. (Dacă tot suni, întreabă-l.)"],
          ["además / es más", "în plus / ba mai mult", "Adăugare", "Canta bien; además, baila. (Cântă bine; în plus, dansează.)"],
          ["aunque", "deși / chiar dacă", "Concesie", "Aunque es difícil, lo haré. (Deși e greu, o voi face.)"],
          ["a pesar de (que)", "în ciuda faptului că", "Concesie", "A pesar de la lluvia, vinieron. (În ciuda ploii, au venit.)"],
        ],
      },
    ],
    memoryTip:
      "Când folosești 'a pesar de' + substantiv sau infinitiv nu ai nevoie de 'que'; când urmează un verb conjugat folosești 'a pesar de que'.",
  },

  "b2-oraciones-condicionales-si": {
    accent: "rose",
    readTimeMinutes: 13,
    lead:
      "Frazele condiționale cu 'SI' (dacă) urmează trei scheme exacte și lipsite de ambiguitate. Reține regula de aur: după 'SI' nu pui niciodată nici viitorul indicativ, nici condiționalul, nici prezentul subjonctiv!",
    chapters: [
      {
        heading: "1. Realitate, ipoteză prezentă și regret în trecut",
        paragraphs: [
          "Tipul 1 acoperă lucruri posibile și reale: 'Si llueve, cojo el paraguas'. Tipul 2 acoperă scenarii imaginare în prezent sau viitor: 'Si tuviera tiempo, aprendería piano'. Tipul 3 privește înapoi spre un trecut care nu mai poate fi schimbat: 'Si hubieras venido, te habrías divertido'.",
        ],
      },
      {
        heading: "2. Alternative elegante la 'SI'",
        paragraphs: [
          "Pentru a evita repetiția, spaniolii folosesc 'en caso de que + subjonctiv' (în caz că), 'siempre que / con tal de que + subjonctiv' (cu condiția să), 'a menos que / a no ser que + subjonctiv' (decât dacă / cu excepția cazului în care) și 'de haberlo sabido' (dacă aș fi știut).",
        ],
      },
    ],
    formulas: [
      {
        title: "Cele 3 tipuri de fraze condiționale cu SI",
        parts: [
          { text: "1. SI + Prezent → Prezent/Viitor", label: "real", tone: "emerald" },
          { text: "|", tone: "slate" },
          { text: "2. SI + Imp. Subj. → Condițional", label: "imaginar", tone: "blue" },
          { text: "|", tone: "slate" },
          { text: "3. SI + Plusc. Subj. → Cond. Comp.", label: "regret trecut", tone: "rose" },
        ],
        exampleEs: "Si lo hubiera sabido antes, habría reservado mesa en ese restaurante.",
        exampleRo: "Dacă aș fi știut mai devreme, aș fi rezervat masă la restaurantul acela.",
      },
    ],
    tables: [
      {
        title: "Rezumat vizual al condiționalelor",
        accent: "rose",
        headers: ["Tip", "După 'SI'", "Principală", "Exemplu ES", "Traducere RO"],
        rows: [
          ["Tip 1 (Posibil)", "Prezent Indicativ", "Prezent / Viitor / Imperativ", "Si vienes, avísame.", "Dacă vii, anunță-mă."],
          ["Tip 2 (Ireal prezent)", "Imp. Subj. (-ra/-se)", "Condițional Simplu (-ía)", "Si fuera tú, aceptaría.", "Dacă aș fi tu, aș accepta."],
          ["Tip 3 (Ireal trecut)", "hubiera/hubiese + part.", "habría + part.", "Si hubiéramos salido antes, no habría llovido.", "Dacă am fi ieșit mai devreme, n-ar fi plouat."],
          ["Mixt (Trecut → Prezent)", "hubiera + part.", "Condițional Simplu (-ía)", "Si hubiera estudiado, ahora tendría el título.", "Dacă aș fi studiat, acum aș avea diploma."],
        ],
      },
    ],
    memoryTip:
      "Dacă vreodată te gândești să spui 'Si tendría...' sau 'Si tendré...', oprește-te! 'SI' iubește doar Indicativul prezent (real) sau Subjonctivul trecut (ireal).",
  },

  "b2-estilo-indirecto": {
    accent: "blue",
    readTimeMinutes: 11,
    lead:
      "Când transmiți spusele cuiva într-o poveste la trecut ('dijo que...', 'me preguntó si...', 'me pidió que...'), toate timpurile fac un pas înapoi pe axa timpului, exact ca un ecou ordonat.",
    chapters: [
      {
        heading: "1. Regula pasului înapoi în trecut",
        paragraphs: [
          "Dacă verbul introductiv este la prezent ('Dice que viene'), nu se schimbă nimic. Dacă este la trecut ('Dijo que...'), prezentul devine imperfect, viitorul devine condițional, perfectul compus și indefinitul devin pluscuamperfecto, iar imperativul devine obligatoriu imperfectul subjonctiv.",
        ],
      },
      {
        heading: "2. Întrebări raportate (si vs pronume interogativ)",
        paragraphs: [
          "Pentru întrebări închise (da/nu) legi fraza prin 'si': 'Me preguntó si hablaba español'. Pentru întrebări deschise păstrezi pronumele cu accent grafic: 'Me preguntó dónde vivía' și 'Querían saber qué había pasado'.",
        ],
      },
    ],
    formulas: [
      {
        title: "Transformarea unui ordin în discurs indirect",
        parts: [
          { text: "„¡Ven mañana!”", label: "direct (imperativ)", tone: "amber" },
          { text: "→", tone: "slate" },
          { text: "Me dijo que viniera al día siguiente.", label: "indirect (imp. subj.)", tone: "blue" },
        ],
        exampleEs: "El guía nos pidió que estuviéramos en la plaza a las nueve.",
        exampleRo: "Ghidul ne-a rugat să fim în piață la ora nouă.",
      },
    ],
    tables: [
      {
        title: "Tabelul complet de concordanță a timpurilor",
        accent: "blue",
        headers: ["Vorbire directă (RO)", "Vorbire indirectă (dijo que...)", "Schimbări de reper (ES → RO)"],
        rows: [
          ["Presente: Estoy bien (Sunt bine)", "Imperfecto: estaba bien (era bine)", "hoy → aquel día (azi → în acea zi)"],
          ["Indefinido: Fui ayer (Am fost ieri)", "Pluscuamperfecto: había ido (fusese)", "ayer → el día anterior (ieri → cu o zi înainte)"],
          ["Perfecto Comp.: He visto (Am văzut)", "Pluscuamperfecto: había visto (văzuse)", "ahora → entonces (acum → atunci)"],
          ["Futuro Simple: Iré (Voi merge)", "Condicional: iría (ar merge)", "mañana → al día siguiente (mâine → a doua zi)"],
          ["Imperativo: ¡Hazlo! (Fă-o!)", "Imp. Subj.: que lo hiciera (să o facă)", "aquí → allí (aici → acolo)"],
        ],
      },
    ],
    memoryTip:
      "Un ordin raportat în trecut folosește mereu 'decir / pedir / ordenar + que + Imperfecto de Subjuntivo'!",
  },

  // ================= C1 =================
  "c1-modismos-avanzados": {
    accent: "amber",
    readTimeMinutes: 12,
    lead:
      "Expresiile idiomatice dau suflet și umor spaniolei din Spania. Învățarea lor pe familii tematice (corp, mâncare, casă, bani) te ajută să înțelegi ironia, glumele și subtilitățile culturale ale nativilor.",
    chapters: [
      {
        heading: "1. Imagistica vie a expresiilor peninsulare",
        paragraphs: [
          "Spaniola este o limbă incredibil de expresivă și vizuală: dacă cineva vorbește neîncetat, 'habla por los codos' (vorbește prin coate); dacă o cină a fost fabuloasă, 'nos hemos puesto las botas' (ne-am pus cizmele); dacă cineva cheltuie fără limită la o sărbătoare, 'tira la casa por la ventana'.",
        ],
      },
      {
        heading: "2. Conectori idiomatici ai conversației reale",
        paragraphs: [
          "Pe lângă metafore, nativii leagă conversația cu expresii scurte care colorează tonul: '¡Qué va!' (nici vorbă!), 'Por si acaso' (pentru orice eventualitate), 'A fin de cuentas' (la urma urmei), 'De todas formas' (oricum ar fi) și 'Menos mal' (bine că / slavă cerului).",
        ],
      },
    ],
    formulas: [
      {
        title: "Cum folosești un idiom natural în conversație",
        parts: [
          { text: "Context real", label: "reacție", tone: "slate" },
          { text: "+", tone: "slate" },
          { text: "Expresie fixă", label: "no me tomes el pelo", tone: "amber" },
          { text: "+", tone: "slate" },
          { text: "Intonație expresivă", label: "ironie / entuziasm", tone: "rose" },
        ],
        exampleEs: "¡No me tomes el pelo, que ese piso cuesta un ojo de la cara!",
        exampleRo: "Nu mă lua peste picior, că apartamentul ăla costă o avere!",
      },
    ],
    tables: [
      {
        title: "12 expresii idiomatice autentice din Spania",
        accent: "amber",
        headers: ["Expresie ES", "Traducere literală", "Sens real RO"],
        rows: [
          ["Tomar el pelo", "a lua părul", "a lua peste picior, a glumi"],
          ["Costar un ojo de la cara", "a costa un ochi din față", "a costa o avere"],
          ["Hablar por los codos", "a vorbi prin coate", "a vorbi fără oprire"],
          ["Estar hasta las narices", "a fi până la nări", "a fi sătul până peste cap"],
          ["Ponerse las botas", "a-și pune cizmele", "a mânca pe săturate ceva bun"],
          ["Tirar la casa por la ventana", "a arunca casa pe geam", "a cheltui fără măsură"],
          ["Ser pan comido", "a fi pâine mâncată", "a fi floare la ureche"],
          ["No tener pelos en la lengua", "a nu avea păr pe limbă", "a spune lucrurilor pe nume"],
          ["Dar en el clavo", "a nimeri cuiul", "a pune punctul pe i"],
          ["Meter la pata", "a băga laba", "a da cu bâta în baltă"],
          ["Estar en las nubes", "a fi în nori", "a fi cu capul în nori"],
          ["Quedarse de piedra", "a rămâne de piatră", "a înmărmuri de uimire"],
        ],
      },
    ],
    memoryTip:
      "Alege câte două expresii pe săptămână și încearcă să le integrezi într-o conversație vocală cu Oso. Memoria contextuală le fixează de 5 ori mai repede!",
  },

  "c1-leismo-culto": {
    accent: "indigo",
    readTimeMinutes: 10,
    lead:
      "În centrul și nordul Spaniei vei observa adesea folosirea pronumelor într-un mod diferit de manuale. Această lecție clarifică rapid ce acceptă Real Academia Española (RAE) și ce trebuie evitat în registrul cult.",
    chapters: [
      {
        heading: "1. Distincția între leísmo acceptat și greșeli",
        paragraphs: [
          "Sistemul etimologic standard distinge strict funcția gramaticală: complementul direct ia lo/la/los/las, iar complementul indirect ia le/les. Totuși, din cauza răspândirii istorice în Castilia, RAE acceptă exclusiv leísmo-ul de persoană masculină singular ('A Juan le vi ayer' alături de 'A Juan lo vi ayer').",
          "Orice folosire a lui 'le' pentru obiecte ('El libro le leí' greșit), pentru femei sau folosirea lui 'la' ca indirect ('La dije a Ana' greșit) este considerată incorectă în spaniola cultă.",
        ],
      },
      {
        heading: "2. Leísmo de politețe (usted) — foarte util în Spania",
        paragraphs: [
          "În Spania se folosește adesea 'le' atunci când te adresezi politicos cu 'usted' unui bărbat: 'Señor García, le llamo mañana' (Domnule García, vă sun mâine). Pentru a evita orice risc în examenele DELE, păstrează perechea clară direct (lo/la) vs indirect (le).",
        ],
      },
    ],
    formulas: [
      {
        title: "Testul rapid RAE (Corect vs Greșit)",
        parts: [
          { text: "Persoană masc. sg. (CD)", label: "lo / le", tone: "emerald" },
          { text: "|", tone: "slate" },
          { text: "Obiect masc. (CD)", label: "DOAR lo", tone: "blue" },
          { text: "|", tone: "slate" },
          { text: "Persoană fem. (CI)", label: "DOAR le", tone: "rose" },
        ],
        exampleEs: "A tu hermano le vi ayer, pero su libro lo dejé en casa y a Ana le envié un mensaje.",
        exampleRo: "Pe fratele tău l-am văzut ieri, dar cartea lui am lăsat-o acasă, iar Anei i-am trimis un mesaj.",
      },
    ],
    tables: [
      {
        title: "Tabel de conformitate RAE",
        accent: "indigo",
        headers: ["Fenomen", "Exemplu", "Statut RAE", "Formă recomandată"],
        rows: [
          ["Leísmo de persoană (m. sg.)", "A Carlos le vi ayer.", "Acceptat", "le vi / lo vi"],
          ["Leísmo de obiect", "El coche le aparqué.", "Incorect", "lo aparqué"],
          ["Laísmo", "La dije la verdad a María.", "Incorect", "Le dije la verdad"],
          ["Loísmo", "Lo di un regalo a Pedro.", "Incorect", "Le di un regalo"],
        ],
      },
    ],
    memoryTip:
      "Când ai dubii în scris sau la examene oficiale (DELE), mergi mereu pe sistemul sigur: lo/la/los/las pentru direct (pe cine/ce) și le/les pentru indirect (cui).",
  },

  // ================= C2 =================
  "c2-maestria-estilistica": {
    accent: "violet",
    readTimeMinutes: 14,
    lead:
      "La nivelul C2 nu mai traduci mental și nu mai urmărești doar corectitudinea: alegi nuanța, registrul, ritmul și precizia stilistică exact ca un vorbitor educat din Madrid, Bilbao sau Sevilla.",
    chapters: [
      {
        heading: "1. Controlul registrelor: formal, jurnalistic și colocvial",
        paragraphs: [
          "Un vorbitor C2 știe să treacă fluent între registrul colocvial al terasei ('Me ha molado un montón, la verdad'), registrul neutral de birou ('Me ha parecido una propuesta acertada') și registrul academic sau juridic ('Cabe destacar que dicha iniciativa resulta harto pertinente').",
        ],
      },
      {
        heading: "2. Nuanțe fine de mod și aspect (Subjonctiv, Viitor concesiv, Diminutive)",
        paragraphs: [
          "În spaniola nativă, diminutivele (-ito, -illo) nu exprimă doar mărime mică, ci și căldură, atenuare sau ironie ('un cafelito', 'ahorita', 'un poquito más'). La fel, folosirea concesivă a viitorului ('Será muy listo, pero se equivoca') comprimă eleganță și nuanță într-o singură formă verbală.",
        ],
      },
    ],
    formulas: [
      {
        title: "Viitorul concesiv și nuanța argumentativă C2",
        parts: [
          { text: "Viitor / Condițional", label: "Será muy caro,", tone: "violet" },
          { text: "+", tone: "slate" },
          { text: "pero / sin embargo", label: "contrast", tone: "amber" },
          { text: "+", tone: "slate" },
          { text: "Teză principală", label: "pero merece la pena.", tone: "emerald" },
        ],
        exampleEs: "Tendrá mucho carácter, pero nadie puede negar su generosidad.",
        exampleRo: "O avea el mult caracter (chiar dacă are), dar nimeni nu îi poate nega generozitatea.",
      },
    ],
    tables: [
      {
        title: "Aceeași idee în trei registre ale spaniolei din Spania",
        accent: "violet",
        headers: ["Colocvial (stradă)", "Standard / Profesional", "Elevat / Literar"],
        rows: [
          ["No tengo ni idea.", "Lo desconozco / No lo sé.", "Carezco de información al respecto."],
          ["Es un rollo increíble.", "Resulta bastante tedioso.", "Se antoja sumamente farragoso."],
          ["Me da igual.", "Me es indiferente.", "No me suscita mayor preocupación."],
          ["Vaya follón se ha armado.", "Se ha generado un problema.", "Se ha desencadenado un notable revuelo."],
        ],
      },
    ],
    memoryTip:
      "Citește editoriale din presa spaniolă (El País, ABC) și notează expresiile care înlocuiesc verbele banale ('hacer', 'tener', 'decir') cu alternative precise ('efectuar', 'ostentar', 'manifestar').",
  },
};
