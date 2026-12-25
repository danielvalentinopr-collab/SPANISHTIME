import { CEFRLevel, ChatCorrection, OsoEmotion } from "../types";

export interface LocalOsoReply {
  reply: string;
  romanianTranslation: string;
  emotion: OsoEmotion;
  audioText: string;
  corrections: ChatCorrection[];
  peninsularTip: string;
  cefrFeedback: {
    estimatedLevel: CEFRLevel;
    score: number;
    encouragement: string;
  };
}

interface NuanceRule {
  pattern: RegExp;
  original: string;
  corrected: string;
  type: ChatCorrection["type"];
  explanation: string;
}

const NUANCE_RULES: NuanceRule[] = [
  {
    pattern: /\bcarro\b/i,
    original: "carro",
    corrected: "coche",
    type: "castellano_nuance",
    explanation: "În Spania (Castellano) pentru mașină se folosește «coche», nu «carro».",
  },
  {
    pattern: /\bcomputadora\b/i,
    original: "computadora",
    corrected: "ordenador",
    type: "castellano_nuance",
    explanation: "În Spania spunem «el ordenador» pentru calculator.",
  },
  {
    pattern: /\bcelular\b/i,
    original: "celular",
    corrected: "móvil",
    type: "castellano_nuance",
    explanation: "În Spania telefonul mobil se numește «el móvil».",
  },
  {
    pattern: /\bjugo\b/i,
    original: "jugo",
    corrected: "zumo",
    type: "castellano_nuance",
    explanation: "În Spania pentru suc natural spunem «zumo» (ex: zumo de naranja).",
  },
  {
    pattern: /\bpapa\b/i,
    original: "papa",
    corrected: "patata",
    type: "castellano_nuance",
    explanation: "În Spania cartoful se numește «patata» (atenție: «papá» cu accent înseamnă tată).",
  },
  {
    pattern: /\bplaticar\b/i,
    original: "platicar",
    corrected: "charlar",
    type: "castellano_nuance",
    explanation: "În Spania folosim «hablar» sau «charlar» în loc de «platicar».",
  },
  {
    pattern: /\bapartamento\b/i,
    original: "apartamento",
    corrected: "piso",
    type: "castellano_nuance",
    explanation: "Pentru apartamentul obișnuit în Spania se folosește frecvent «piso».",
  },
  {
    pattern: /\bmanejar\b/i,
    original: "manejar",
    corrected: "conducir",
    type: "castellano_nuance",
    explanation: "În Spania verbul uzual pentru a conduce mașina este «conducir».",
  },
  {
    pattern: /\b(?:yo\s+)?soy\s+(?:bien|mal|cansado|cansada|enfermo|enferma|contento|contenta|ocupado|ocupada)\b/i,
    original: "soy + stare",
    corrected: "estoy + stare",
    type: "grammar",
    explanation: "Pentru stări temporare și cum te simți folosim verbul «estar», nu «ser».",
  },
  {
    pattern: /\bme\s+gustan\s+(?:el|la)\b/i,
    original: "me gustan el/la",
    corrected: "me gusta el/la",
    type: "grammar",
    explanation: "Când substantivul este la singular, folosim «me gusta», nu «me gustan».",
  },
  {
    pattern: /\bme\s+gusta\s+(?:los|las)\b/i,
    original: "me gusta los/las",
    corrected: "me gustan los/las",
    type: "grammar",
    explanation: "Când substantivul este la plural, folosim «me gustan».",
  },
  {
    pattern: /\bhay\s+un\s+problema\b/i,
    original: "la problema",
    corrected: "el problema",
    type: "grammar",
    explanation: "«Problema» este masculin în spaniolă: «el problema», «un problema».",
  },
  {
    pattern: /\bla\s+problema\b/i,
    original: "la problema",
    corrected: "el problema",
    type: "grammar",
    explanation: "«Problema» este masculin în spaniolă: «el problema».",
  },
  {
    pattern: /\buna\s+agua\b/i,
    original: "una agua",
    corrected: "un agua",
    type: "grammar",
    explanation: "Înainte de substantive feminine care încep cu «a» tonic folosim «el / un»: «el agua», «un agua fría».",
  },
  {
    pattern: /\bla\s+agua\b/i,
    original: "la agua",
    corrected: "el agua",
    type: "grammar",
    explanation: "Pentru sunet corect spunem «el agua» (dar adjectivul rămâne feminin: «el agua fría»).",
  },
];

const ENGLISH_HINTS = /\b(the|hello|please|thank you|thanks|how are you|my name is|i am|i like|good morning|yes|what|where|why|because|sorry|water|friend|house)\b/i;

let turnCounter = 0;

function pick<T>(items: T[]): T {
  const chosen = items[turnCounter % items.length];
  turnCounter += 1;
  return chosen;
}

export function generateLocalOsoReply(
  userMessage: string,
  level: CEFRLevel
): LocalOsoReply {
  const trimmed = userMessage.trim();
  const lower = trimmed.toLowerCase();

  const corrections: ChatCorrection[] = [];
  for (const rule of NUANCE_RULES) {
    if (rule.pattern.test(trimmed)) {
      corrections.push({
        original: rule.original,
        corrected: rule.corrected,
        type: rule.type,
        explanation: rule.explanation,
      });
      if (corrections.length >= 2) break;
    }
  }

  const containsEnglish = ENGLISH_HINTS.test(lower);

  let emotion: OsoEmotion = "calm";
  let reply = "";
  let romanianTranslation = "";
  let peninsularTip =
    "În Spania «vale» înseamnă «bine / OK» și se folosește des în orice discuție relaxată.";

  if (containsEnglish) {
    emotion = "teaching";
    reply =
      level === "A1"
        ? "Probamos en español, ¿vale? Puedes decir: «Hola, ¿cómo estás?»"
        : "Dímelo en español, ¿vale? No pasa nada si te equivocas, así se aprende.";
    romanianTranslation =
      level === "A1"
        ? "Încercăm în spaniolă, bine? Poți spune: «Hola, ¿cómo estás?»"
        : "Zi-mi în spaniolă, bine? Nu e nicio problemă dacă greșești, așa se învață.";
    peninsularTip = "Când nu știi un cuvânt în spaniolă, poți întreba simplu: «¿Cómo se dice ... en español?»";
  } else if (corrections.length > 0) {
    emotion = "teaching";
    const first = corrections[0];
    if (level === "A1") {
      reply = `Te entiendo. En España decimos «${first.corrected}». ¿Lo pruebas otra vez?`;
      romanianTranslation = `Te înțeleg. În Spania spunem «${first.corrected}». Încerci din nou?`;
    } else {
      reply = `Se entiende genial, solo que en España suena más natural «${first.corrected}». ¿Qué más me cuentas?`;
      romanianTranslation = `Se înțelege super, doar că în Spania sună mai natural «${first.corrected}». Ce-mi mai povestești?`;
    }
    peninsularTip = first.explanation;
  } else if (/\b(hola|buenos días|buenas tardes|buenas noches|qué tal|hey)\b/i.test(lower)) {
    emotion = "proud";
    const options =
      level === "A1"
        ? [
            {
              r: "¡Ey, hola! ¿Cómo estás hoy?",
              ro: "Hei, salut! Cum ești azi?",
            },
            {
              r: "¡Muy buenas! ¿Todo bien por ahí?",
              ro: "Salut! Totul bine pe acolo?",
            },
          ]
        : [
            {
              r: "¡Buenas! ¿Qué tal llevas el día? ¿Alguna novedad?",
              ro: "Salut! Cum îți merge ziua? Vreo noutate?",
            },
            {
              r: "¡Ey, qué tal! Cuéntame, ¿qué has hecho hoy?",
              ro: "Hei, ce faci? Povestește-mi, ce ai făcut azi?",
            },
          ];
    const chosen = pick(options);
    reply = chosen.r;
    romanianTranslation = chosen.ro;
    peninsularTip = "În Spania salutul «¡Muy buenas!» merge relaxat la orice oră din zi.";
  } else if (/\b(bien|genial|estupendo|fenomenal|muy bien|todo bien|súper|super)\b/i.test(lower)) {
    emotion = "proud";
    const chosen = pick(
      level === "A1"
        ? [
            { r: "¡Qué bien! ¿Qué haces hoy?", ro: "Ce bine! Ce faci azi?" },
            { r: "¡Guay! ¿Te gusta el café o el té?", ro: "Mișto! Îți place cafeaua sau ceaiul?" },
          ]
        : [
            { r: "¡Me alegro un montón! ¿Tienes algún plan guay para hoy?", ro: "Mă bucur mult! Ai vreun plan fain pentru azi?" },
            { r: "¡De lujo! ¿Qué te apetece hacer el resto del día?", ro: "Super! Ce ai chef să faci în restul zilei?" },
          ]
    );
    reply = chosen.r;
    romanianTranslation = chosen.ro;
    peninsularTip = "În vorbirea de zi cu zi din Spania auzi des «¡de lujo!» sau «¡me alegro un montón!».";
  } else if (/\b(mal|cansado|cansada|triste|ocupado|ocupada|estrés|estresado|estresada|aburrido|aburrida)\b/i.test(lower)) {
    emotion = "calm";
    reply =
      level === "A1"
        ? "Vaya, lo siento. Descansa un poco, ¿vale?"
        : "Buff, ya me imagino. Tómate un respiro hoy, ¿eh? ¿Qué te ha cansado tanto?";
    romanianTranslation =
      level === "A1"
        ? "Îmi pare rău. Odihnește-te puțin, bine?"
        : "Uf, îmi imaginez. Ia o pauză azi, da? Ce te-a obosit așa mult?";
    peninsularTip = "Expresia «tómate un respiro» înseamnă «ia o pauză / trage-ți sufletul».";
  } else if (/\b(no entiendo|despacio|repetir|repite|otra vez)\b/i.test(lower)) {
    emotion = "calm";
    reply = "Tranquilo, hablo más despacio. ¿Ahora me sigues mejor?";
    romanianTranslation = "Stai liniștit, vorbesc mai rar. Acum mă urmărești mai bine?";
    peninsularTip = "Poți spune oricând: «Más despacio, por favor» sau «¿Me lo repites?».";
  } else if (/\b(comida|comer|tapas|paella|restaurante|cena|cenar|desayuno|café|cerveza|agua|hambre)\b/i.test(lower)) {
    emotion = "laughing";
    reply =
      level === "A1"
        ? "¡Qué rico! Me encanta la tortilla de patatas. ¿A ti qué te gusta comer?"
        : "¡Me estás dando hambre! Yo no perdono una buena tortilla. ¿Cuál es tu comida favorita?";
    romanianTranslation =
      level === "A1"
        ? "Ce gustos! Îmi place omleta spaniolă cu cartofi. Ție ce îți place să mănânci?"
        : "Îmi faci poftă! Eu nu ratez niciodată o tortilla bună. Care e mâncarea ta preferată?";
    peninsularTip = "În Spania spui natural «me estás dando hambre» când cineva îți face poftă de mâncare.";
  } else if (/\b(viaje|viajar|madrid|barcelona|sevilla|valencia|españa|playa|avión|tren|vacaciones)\b/i.test(lower)) {
    emotion = "proud";
    reply =
      level === "A1"
        ? "¡España es preciosa! ¿Quieres ir a Madrid o a la playa?"
        : "¡Qué buen plan! Cada sitio tiene su rollo. ¿Qué ciudad de España te apetece conocer más?";
    romanianTranslation =
      level === "A1"
        ? "Spania e superbă! Vrei să mergi la Madrid sau la plajă?"
        : "Ce plan bun! Fiecare loc are farmecul lui. Ce oraș din Spania ai chef să vizitezi cel mai mult?";
    peninsularTip = "În limbaj colocvial spaniol, «tener su rollo» înseamnă «a avea farmecul / stilul lui».";
  } else if (/\b(trabajo|trabajar|oficina|estudio|estudiar|escuela|universidad|libro|música|película|serie|juego|fútbol|deporte)\b/i.test(lower)) {
    emotion = "teaching";
    reply =
      level === "A1"
        ? "Qué guay. ¿Te gusta mucho?"
        : "¡Ah, qué bueno! Me mola eso. ¿Sueles dedicarle mucho tiempo?";
    romanianTranslation =
      level === "A1"
        ? "Ce mișto. Îți place mult?"
        : "Ah, ce tare! Îmi place chestia asta. De obicei îi dedici mult timp?";
    peninsularTip = "În Spania colocvial, «me mola» înseamnă «îmi place / mi se pare tare».";
  } else if (/\b(adiós|hasta luego|chao|nos vemos|gracias)\b/i.test(lower)) {
    emotion = "proud";
    reply = lower.includes("gracias")
      ? "¡Nada, hombre! Para eso estamos. ¿Seguimos?"
      : "¡Hasta luego! Ya charlamos otro rato.";
    romanianTranslation = lower.includes("gracias")
      ? "N-ai pentru ce! Pentru asta suntem aici. Continuăm?"
      : "Pe mai târziu! Mai povestim altă dată.";
    peninsularTip = "Pe lângă «adiós», în Spania se spune cel mai des «¡hasta luego!» sau «¡nos vemos!».";
  } else if (/\b(sí|si|claro|vale|ok|perfecto|exacto)\b/i.test(lower) && trimmed.split(/\s+/).length <= 3) {
    emotion = "calm";
    reply =
      level === "A1"
        ? "¡Genial! ¿Qué haces ahora?"
        : "¡Perfecto! Y dime, ¿qué tal te está yendo la semana?";
    romanianTranslation =
      level === "A1"
        ? "Super! Ce faci acum?"
        : "Perfect! Și zi-mi, cum îți merge săptămâna?";
  } else if (trimmed.includes("?")) {
    emotion = "thinking";
    reply =
      level === "A1"
        ? "Todo bien por aquí. ¿Y tú qué haces hoy?"
        : "Pues bastante bien, tranquilo. ¿Y tú qué, cómo lo ves?";
    romanianTranslation =
      level === "A1"
        ? "Totul bine pe aici. Și tu ce faci azi?"
        : "Păi destul de bine, liniștit. Și tu ce zici, cum vezi treaba?";
    peninsularTip = "Cuvântul «pues» se folosește foarte des la început de răspuns, exact ca «păi» în română.";
  } else {
    emotion = "calm";
    const pool =
      level === "A1"
        ? [
            { r: "¡Ah, qué bien! ¿Y qué haces el fin de semana?", ro: "Ah, ce bine! Și ce faci în weekend?" },
            { r: "¡Qué interesante! ¿Tienes amigos en España?", ro: "Ce interesant! Ai prieteni în Spania?" },
            { r: "¡Guay! ¿Hace sol o frío donde estás?", ro: "Mișto! E soare sau frig unde ești?" },
            { r: "¡Vale! ¿Te gusta más el verano o el invierno?", ro: "Bine! Îți place mai mult vara sau iarna?" },
          ]
        : [
            { r: "¡Anda, qué curioso! ¿Y cómo empezó todo eso?", ro: "Vai, ce interesant! Și cum a început totul?" },
            { r: "Ya ves, tiene todo el sentido. ¿Y tú qué vas a hacer ahora?", ro: "Vezi tu, are tot sensul. Și tu ce ai de gând să faci acum?" },
            { r: "¡Me parece súper bien! Cuéntame un poco más.", ro: "Mi se pare super bine! Povestește-mi puțin mai mult." },
            { r: "¡Vale, te pillo! ¿Y qué te llamó más la atención de eso?", ro: "Bine, am înțeles! Și ce ți-a atras cel mai mult atenția la asta?" },
          ];
    const chosen = pick(pool);
    reply = chosen.r;
    romanianTranslation = chosen.ro;
  }

  const score = containsEnglish ? 45 : corrections.length === 0 ? 96 : Math.max(60, 92 - corrections.length * 14);
  const encouragement =
    corrections.length === 0 && !containsEnglish
      ? "Corect! Vorbești natural în spaniolă."
      : "Bună încercare! Privește sugestia și încearcă din nou.";

  return {
    reply,
    romanianTranslation,
    emotion,
    audioText: reply.replace(/[«»]/g, "").replace(/[¡!¿?]/g, ""),
    corrections,
    peninsularTip,
    cefrFeedback: {
      estimatedLevel: level,
      score,
      encouragement,
    },
  };
}
