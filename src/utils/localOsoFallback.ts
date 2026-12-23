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
    "În Spania se folosește natural «vale» (ok/bine) și «vosotros» pentru plural informal.";

  if (containsEnglish) {
    emotion = "teaching";
    reply =
      level === "A1"
        ? "Probamos en español, ¿vale? Puedes decir: «Hola, ¿cómo estás?»"
        : "Intentemos hablar solo en castellano, ¿vale? ¿Cómo dirías esa frase en español?";
    romanianTranslation =
      level === "A1"
        ? "Încercăm în spaniolă, bine? Poți spune: «Hola, ¿cómo estás?»"
        : "Hai să încercăm doar în spaniolă, bine? Cum ai spune fraza aceea în spaniolă?";
    peninsularTip = "Când nu știi un cuvânt în spaniolă, întreabă: «¿Cómo se dice ... en español?»";
  } else if (corrections.length > 0) {
    emotion = "teaching";
    const first = corrections[0];
    if (level === "A1") {
      reply = `¡Muy bien! En España decimos «${first.corrected}». ¿Puedes repetir la frase?`;
      romanianTranslation = `Foarte bine! În Spania spunem «${first.corrected}». Poți repeta fraza?`;
    } else {
      reply = `¡Te entiendo perfectamente! En España queda más natural «${first.corrected}». ¿Seguimos practicando?`;
      romanianTranslation = `Te înțeleg perfect! În Spania sună mai natural «${first.corrected}». Continuăm exercițiul?`;
    }
    peninsularTip = first.explanation;
  } else if (/\b(hola|buenos días|buenas tardes|buenas noches|qué tal|hey)\b/i.test(lower)) {
    emotion = "proud";
    const options =
      level === "A1"
        ? [
            {
              r: "¡Muy buenas! ¿Cómo estás hoy?",
              ro: "Salut! Cum ești azi?",
            },
            {
              r: "¡Hola! Qué bien hablar contigo. ¿De dónde eres?",
              ro: "Bună! Ce bine să vorbim. De unde ești?",
            },
          ]
        : [
            {
              r: "¡Muy buenas! ¿Qué tal va el día? ¿Qué te apetece contarme?",
              ro: "Salutare! Cum merge ziua? Ce ai chef să-mi povestești?",
            },
            {
              r: "¡Hombre, qué alegría! Cuéntame qué has hecho hoy.",
              ro: "Ce bucurie! Povestește-mi ce ai făcut azi.",
            },
          ];
    const chosen = pick(options);
    reply = chosen.r;
    romanianTranslation = chosen.ro;
    peninsularTip = "În Spania un salut foarte natural și cald este «¡Muy buenas!» la orice oră din zi.";
  } else if (/\b(bien|genial|estupendo|fenomenal|muy bien|todo bien)\b/i.test(lower)) {
    emotion = "proud";
    const chosen = pick(
      level === "A1"
        ? [
            { r: "¡Qué bien! ¿Qué haces hoy?", ro: "Ce bine! Ce faci azi?" },
            { r: "¡Estupendo! ¿Te gusta el café o el té?", ro: "Minunat! Îți place cafeaua sau ceaiul?" },
          ]
        : [
            { r: "¡Me alegro muchísimo! ¿Tienes algún plan divertido para hoy?", ro: "Mă bucur foarte mult! Ai vreun plan distractiv pentru azi?" },
            { r: "¡Genial! Aprovecha el día. ¿Qué tema quieres practicar ahora?", ro: "Super! Profită de zi. Ce temă vrei să exersăm acum?" },
          ]
    );
    reply = chosen.r;
    romanianTranslation = chosen.ro;
    peninsularTip = "În locul lui «muy bien», spaniolii spun des «¡fenomenal!» sau «¡de maravilla!».";
  } else if (/\b(mal|cansado|cansada|triste|ocupado|ocupada|estrés|estresado)\b/i.test(lower)) {
    emotion = "calm";
    reply =
      level === "A1"
        ? "Vaya, lo siento. Descansa un poco, ¿vale? ¿Necesitas agua o café?"
        : "Vaya, ánimo. Todos tenemos días así. ¿Te apetece hablar de algo tranquilo para desconectar?";
    romanianTranslation =
      level === "A1"
        ? "Îmi pare rău. Odihnește-te puțin, bine? Ai nevoie de apă sau cafea?"
        : "Curaj. Toți avem zile așa. Vrei să vorbim despre ceva liniștit ca să te relaxezi?";
    peninsularTip = "Cuvântul «¡ánimo!» este cel mai natural mod în Spania de a încuraja pe cineva.";
  } else if (/\b(no entiendo|despacio|repetir|repite|otra vez)\b/i.test(lower)) {
    emotion = "calm";
    reply = "Claro, sin problema. Hablo más despacio. ¿Dónde vives ahora?";
    romanianTranslation = "Sigur, nicio problemă. Vorbesc mai rar. Unde locuiești acum?";
    peninsularTip = "Poți spune mereu: «Más despacio, por favor» sau «¿Puedes repetirlo?».";
  } else if (/\b(comida|comer|tapas|paella|restaurante|cena|desayuno|café|cerveza|agua)\b/i.test(lower)) {
    emotion = "laughing";
    reply =
      level === "A1"
        ? "¡Qué rico! Me encanta la tortilla de patatas. ¿Cuál es tu comida favorita?"
        : "¡Qué hambre me das! Aquí en España ir de tapas es todo un arte. ¿Has probado alguna vez el gazpacho o el jamón ibérico?";
    romanianTranslation =
      level === "A1"
        ? "Ce gustos! Îmi place omleta spaniolă cu cartofi. Care este mâncarea ta preferată?"
        : "Mi-ai făcut poftă! În Spania mersul la tapas e o adevărată artă. Ai încercat vreodată gazpacho sau jamón ibérico?";
    peninsularTip = "În Spania cerem nota cu «La cuenta, por favor» și ne place să împărțim «raciones».";
  } else if (/\b(viaje|viajar|madrid|barcelona|sevilla|valencia|españa|playa|avión|tren)\b/i.test(lower)) {
    emotion = "proud";
    reply =
      level === "A1"
        ? "¡España es preciosa! ¿Quieres ir a Madrid o a la playa?"
        : "¡Qué buen tema! Desde el norte verde hasta el sur soleado, cada ciudad tiene su encanto. ¿Qué sitio de España te llama más la atención?";
    romanianTranslation =
      level === "A1"
        ? "Spania este superbă! Vrei să mergi la Madrid sau la plajă?"
        : "Ce subiect fain! Din nordul verde până în sudul însorit, fiecare oraș are farmecul lui. Ce loc din Spania te atrage cel mai mult?";
    peninsularTip = "În Spania, trenul de mare viteză se numește AVE și leagă ușor Madridul de marile orașe.";
  } else if (/\b(trabajo|trabajar|oficina|estudio|estudiar|escuela|universidad|libro|música|película)\b/i.test(lower)) {
    emotion = "teaching";
    reply =
      level === "A1"
        ? "Interesante. ¿Te gusta mucho lo que haces?"
        : "¡Qué bien suena eso! Organizarse bien ayuda mucho. ¿Cuánto tiempo practicas español cada día?";
    romanianTranslation =
      level === "A1"
        ? "Interesant. Îți place mult ceea ce faci?"
        : "Sună foarte bine! Organizarea bună ajută mult. Cât timp exersezi spaniola zilnic?";
    peninsularTip = "În Spania colocvial, «currar» înseamnă a munci și «empollar» a toci pentru examene.";
  } else if (/\b(adiós|hasta luego|chao|nos vemos|gracias)\b/i.test(lower)) {
    emotion = "proud";
    reply = lower.includes("gracias")
      ? "¡De nada, un placer! ¿Seguimos charlando un poco más?"
      : "¡Hasta pronto! Has practicado genial hoy.";
    romanianTranslation = lower.includes("gracias")
      ? "Cu plăcere! Continuăm să mai povestim puțin?"
      : "Pe curând! Ai exersat grozav azi.";
    peninsularTip = "Pe lângă «adiós», spaniolii folosesc cel mai des «¡hasta luego!» sau «¡nos vemos!».";
  } else if (trimmed.includes("?")) {
    emotion = "thinking";
    reply =
      level === "A1"
        ? "¡Buena pregunta! Todo va muy bien. ¿Y tú qué haces hoy?"
        : "¡Qué buena pregunta! Depende mucho del día, pero siempre es buen momento para practicar castellano. ¿Tú qué opinas?";
    romanianTranslation =
      level === "A1"
        ? "Bună întrebare! Totul merge foarte bine. Și tu ce faci azi?"
        : "Bună întrebare! Depinde mult de zi, dar e mereu un moment bun să exersăm spaniola. Tu ce părere ai?";
    peninsularTip = "În scris, întrebările în spaniolă încep întotdeauna cu semnul întors «¿».";
  } else {
    emotion = "calm";
    const pool =
      level === "A1"
        ? [
            { r: "¡Muy bien! Entiendo. ¿Qué te gusta hacer los fines de semana?", ro: "Foarte bine! Înțeleg. Ce îți place să faci în weekend?" },
            { r: "¡Qué interesante! ¿Tienes familia o amigos en España?", ro: "Ce interesant! Ai familie sau prieteni în Spania?" },
            { r: "¡Genial! Y hoy, ¿hace sol o hace frío donde estás?", ro: "Super! Și azi, e soare sau e frig unde ești?" },
            { r: "¡Perfecto! ¿Prefieres el verano o el invierno?", ro: "Perfect! Preferi vara sau iarna?" },
          ]
        : [
            { r: "¡Qué interesante! Me gusta cómo lo expresas. ¿Por qué te parece importante?", ro: "Ce interesant! Îmi place cum te exprimi. De ce ți se pare important?" },
            { r: "¡Totalmente! Y si pudieras elegir ahora mismo, ¿qué cambiarías?", ro: "Total de acord! Și dacă ai putea alege chiar acum, ce ai schimba?" },
            { r: "¡Me parece estupendo! Cuéntame un detalle más sobre eso.", ro: "Mi se pare grozav! Povestește-mi încă un detaliu despre asta." },
            { r: "¡Vale, te sigo! ¿Cómo empezaste con esto?", ro: "Bine, te urmăresc! Cum ai început cu asta?" },
          ];
    const chosen = pick(pool);
    reply = chosen.r;
    romanianTranslation = chosen.ro;
  }

  const score = containsEnglish ? 45 : corrections.length === 0 ? 96 : Math.max(60, 92 - corrections.length * 14);
  const encouragement =
    corrections.length === 0 && !containsEnglish
      ? "Corect! Continuă să vorbești natural în spaniolă."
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
