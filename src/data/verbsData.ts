import { CEFRLevel, TenseConjugation, VerbEntry } from "../types";
import { VERBS_EXTRA } from "./verbsExtra";

type Conj = TenseConjugation["conjugation"];

const USAGE_RO = {
  presente: "Acțiuni actuale, obișnuite sau adevăruri generale.",
  perfecto: "Acțiuni trecute într-un interval încă deschis (hoy, esta semana, ya, todavía no).",
  indefinido: "Acțiuni punctuale, încheiate într-un moment trecut închis (ayer, la semana pasada).",
  imperfecto: "Descrieri, stări și obiceiuri din trecut (cuando era pequeño, siempre).",
  futuro: "Planuri viitoare, predicții sau probabilități în prezent.",
  condicional: "Situații ipotetice, sfaturi sau cereri politicoase.",
  subjuntivo: "Dorințe, îndoieli, emoții și recomandări (quiero que..., espero que...).",
  impSubj: "Condiții ireale sau ipoteze în trecut (si tuviera..., ojalá...).",
  imperativo: "Indicații directe, sfaturi sau rugăminți.",
};

function makeCompound(participle: string): Conj {
  return {
    yo: `he ${participle}`,
    tú: `has ${participle}`,
    él: `ha ${participle}`,
    nosotros: `hemos ${participle}`,
    vosotros: `habéis ${participle}`,
    ellos: `han ${participle}`,
  };
}

function makeRegularTenses(infinitive: string, group: "-ar" | "-er" | "-ir"): VerbEntry["tenses"] {
  const stem = infinitive.slice(0, -2);
  const participle = group === "-ar" ? `${stem}ado` : `${stem}ido`;

  if (group === "-ar") {
    return {
      presente: {
        name: "Prezent de Indicativ",
        whenToUse: USAGE_RO.presente,
        conjugation: {
          yo: `${stem}o`,
          tú: `${stem}as`,
          él: `${stem}a`,
          nosotros: `${stem}amos`,
          vosotros: `${stem}áis`,
          ellos: `${stem}an`,
        },
      },
      preteritoPerfectoCompuesto: {
        name: "Pretérito Perfecto Compuesto",
        whenToUse: USAGE_RO.perfecto,
        conjugation: makeCompound(participle),
      },
      preteritoIndefinido: {
        name: "Pretérito Indefinido",
        whenToUse: USAGE_RO.indefinido,
        conjugation: {
          yo: `${stem}é`,
          tú: `${stem}aste`,
          él: `${stem}ó`,
          nosotros: `${stem}amos`,
          vosotros: `${stem}asteis`,
          ellos: `${stem}aron`,
        },
      },
      preteritoImperfecto: {
        name: "Pretérito Imperfecto",
        whenToUse: USAGE_RO.imperfecto,
        conjugation: {
          yo: `${stem}aba`,
          tú: `${stem}abas`,
          él: `${stem}aba`,
          nosotros: `${stem}ábamos`,
          vosotros: `${stem}abais`,
          ellos: `${stem}aban`,
        },
      },
      futuroSimple: {
        name: "Futuro Simple",
        whenToUse: USAGE_RO.futuro,
        conjugation: {
          yo: `${infinitive}é`,
          tú: `${infinitive}ás`,
          él: `${infinitive}á`,
          nosotros: `${infinitive}emos`,
          vosotros: `${infinitive}éis`,
          ellos: `${infinitive}án`,
        },
      },
      condicionalSimple: {
        name: "Condicional Simple",
        whenToUse: USAGE_RO.condicional,
        conjugation: {
          yo: `${infinitive}ía`,
          tú: `${infinitive}ías`,
          él: `${infinitive}ía`,
          nosotros: `${infinitive}íamos`,
          vosotros: `${infinitive}íais`,
          ellos: `${infinitive}ían`,
        },
      },
      presenteSubjuntivo: {
        name: "Presente de Subjuntivo",
        whenToUse: USAGE_RO.subjuntivo,
        conjugation: {
          yo: `${stem}e`,
          tú: `${stem}es`,
          él: `${stem}e`,
          nosotros: `${stem}emos`,
          vosotros: `${stem}éis`,
          ellos: `${stem}en`,
        },
      },
      imperfectoSubjuntivo: {
        name: "Imperfecto de Subjuntivo",
        whenToUse: USAGE_RO.impSubj,
        conjugation: {
          yo: `${stem}ara`,
          tú: `${stem}aras`,
          él: `${stem}ara`,
          nosotros: `${stem}áramos`,
          vosotros: `${stem}arais`,
          ellos: `${stem}aran`,
        },
      },
      imperativoAfirmativo: {
        name: "Imperativo Afirmativo",
        whenToUse: USAGE_RO.imperativo,
        conjugation: {
          yo: "-",
          tú: `${stem}a`,
          él: `${stem}e`,
          nosotros: `${stem}emos`,
          vosotros: `${stem}ad`,
          ellos: `${stem}en`,
        },
      },
    };
  }

  const isEr = group === "-er";
  return {
    presente: {
      name: "Prezent de Indicativ",
      whenToUse: USAGE_RO.presente,
      conjugation: {
        yo: `${stem}o`,
        tú: `${stem}es`,
        él: `${stem}e`,
        nosotros: isEr ? `${stem}emos` : `${stem}imos`,
        vosotros: isEr ? `${stem}éis` : `${stem}ís`,
        ellos: `${stem}en`,
      },
    },
    preteritoPerfectoCompuesto: {
      name: "Pretérito Perfecto Compuesto",
      whenToUse: USAGE_RO.perfecto,
      conjugation: makeCompound(participle),
    },
    preteritoIndefinido: {
      name: "Pretérito Indefinido",
      whenToUse: USAGE_RO.indefinido,
      conjugation: {
        yo: `${stem}í`,
        tú: `${stem}iste`,
        él: `${stem}ió`,
        nosotros: `${stem}imos`,
        vosotros: `${stem}isteis`,
        ellos: `${stem}ieron`,
      },
    },
    preteritoImperfecto: {
      name: "Pretérito Imperfecto",
      whenToUse: USAGE_RO.imperfecto,
      conjugation: {
        yo: `${stem}ía`,
        tú: `${stem}ías`,
        él: `${stem}ía`,
        nosotros: `${stem}íamos`,
        vosotros: `${stem}íais`,
        ellos: `${stem}ían`,
      },
    },
    futuroSimple: {
      name: "Futuro Simple",
      whenToUse: USAGE_RO.futuro,
      conjugation: {
        yo: `${infinitive}é`,
        tú: `${infinitive}ás`,
        él: `${infinitive}á`,
        nosotros: `${infinitive}emos`,
        vosotros: `${infinitive}éis`,
        ellos: `${infinitive}án`,
      },
    },
    condicionalSimple: {
      name: "Condicional Simple",
      whenToUse: USAGE_RO.condicional,
      conjugation: {
        yo: `${infinitive}ía`,
        tú: `${infinitive}ías`,
        él: `${infinitive}ía`,
        nosotros: `${infinitive}íamos`,
        vosotros: `${infinitive}íais`,
        ellos: `${infinitive}ían`,
      },
    },
    presenteSubjuntivo: {
      name: "Presente de Subjuntivo",
      whenToUse: USAGE_RO.subjuntivo,
      conjugation: {
        yo: `${stem}a`,
        tú: `${stem}as`,
        él: `${stem}a`,
        nosotros: `${stem}amos`,
        vosotros: `${stem}áis`,
        ellos: `${stem}an`,
      },
    },
    imperfectoSubjuntivo: {
      name: "Imperfecto de Subjuntivo",
      whenToUse: USAGE_RO.impSubj,
      conjugation: {
        yo: `${stem}iera`,
        tú: `${stem}ieras`,
        él: `${stem}iera`,
        nosotros: `${stem}iéramos`,
        vosotros: `${stem}ierais`,
        ellos: `${stem}ieran`,
      },
    },
    imperativoAfirmativo: {
      name: "Imperativo Afirmativo",
      whenToUse: USAGE_RO.imperativo,
      conjugation: {
        yo: "-",
        tú: `${stem}e`,
        él: `${stem}a`,
        nosotros: `${stem}amos`,
        vosotros: isEr ? `${stem}ed` : `${stem}id`,
        ellos: `${stem}an`,
      },
    },
  };
}

function regularVerb(
  infinitive: string,
  translation: string,
  group: "-ar" | "-er" | "-ir",
  level: CEFRLevel,
  peninsularIdioms?: { phrase: string; meaning: string }[]
): VerbEntry {
  const stem = infinitive.slice(0, -2);
  return {
    infinitive,
    translation,
    isIrregular: false,
    group,
    gerund: group === "-ar" ? `${stem}ando` : `${stem}iendo`,
    participle: group === "-ar" ? `${stem}ado` : `${stem}ido`,
    level,
    tenses: makeRegularTenses(infinitive, group),
    peninsularIdioms,
  };
}

function buildCustomVerb(params: {
  infinitive: string;
  translation: string;
  group: "-ar" | "-er" | "-ir";
  level: CEFRLevel;
  gerund: string;
  participle: string;
  irregularityType: string;
  presente?: Conj;
  indefinido?: Conj;
  imperfecto?: Conj;
  futuro?: Conj;
  condicional?: Conj;
  subjuntivo?: Conj;
  impSubj?: Conj;
  imperativo?: Conj;
  peninsularIdioms?: { phrase: string; meaning: string }[];
  commonMistakesToAvoid?: string;
}): VerbEntry {
  const base = makeRegularTenses(params.infinitive, params.group);
  return {
    infinitive: params.infinitive,
    translation: params.translation,
    isIrregular: true,
    irregularityType: params.irregularityType,
    group: params.group,
    gerund: params.gerund,
    participle: params.participle,
    level: params.level,
    tenses: {
      presente: {
        name: "Prezent de Indicativ",
        whenToUse: USAGE_RO.presente,
        conjugation: params.presente ?? base.presente.conjugation,
      },
      preteritoPerfectoCompuesto: {
        name: "Pretérito Perfecto Compuesto",
        whenToUse: USAGE_RO.perfecto,
        conjugation: makeCompound(params.participle),
      },
      preteritoIndefinido: {
        name: "Pretérito Indefinido",
        whenToUse: USAGE_RO.indefinido,
        conjugation: params.indefinido ?? base.preteritoIndefinido.conjugation,
      },
      preteritoImperfecto: {
        name: "Pretérito Imperfecto",
        whenToUse: USAGE_RO.imperfecto,
        conjugation: params.imperfecto ?? base.preteritoImperfecto.conjugation,
      },
      futuroSimple: {
        name: "Futuro Simple",
        whenToUse: USAGE_RO.futuro,
        conjugation: params.futuro ?? base.futuroSimple.conjugation,
      },
      condicionalSimple: {
        name: "Condicional Simple",
        whenToUse: USAGE_RO.condicional,
        conjugation: params.condicional ?? base.condicionalSimple.conjugation,
      },
      presenteSubjuntivo: {
        name: "Presente de Subjuntivo",
        whenToUse: USAGE_RO.subjuntivo,
        conjugation: params.subjuntivo ?? base.presenteSubjuntivo.conjugation,
      },
      imperfectoSubjuntivo: {
        name: "Imperfecto de Subjuntivo",
        whenToUse: USAGE_RO.impSubj,
        conjugation: params.impSubj ?? base.imperfectoSubjuntivo.conjugation,
      },
      imperativoAfirmativo: {
        name: "Imperativo Afirmativo",
        whenToUse: USAGE_RO.imperativo,
        conjugation: params.imperativo ?? base.imperativoAfirmativo!.conjugation,
      },
    },
    peninsularIdioms: params.peninsularIdioms,
    commonMistakesToAvoid: params.commonMistakesToAvoid,
  };
}

function futFromStem(stem: string): Conj {
  return {
    yo: `${stem}é`,
    tú: `${stem}ás`,
    él: `${stem}á`,
    nosotros: `${stem}emos`,
    vosotros: `${stem}éis`,
    ellos: `${stem}án`,
  };
}

function condFromStem(stem: string): Conj {
  return {
    yo: `${stem}ía`,
    tú: `${stem}ías`,
    él: `${stem}ía`,
    nosotros: `${stem}íamos`,
    vosotros: `${stem}íais`,
    ellos: `${stem}ían`,
  };
}

function subjFromStem(stem: string, isAr = false): Conj {
  if (isAr) {
    return {
      yo: `${stem}e`,
      tú: `${stem}es`,
      él: `${stem}e`,
      nosotros: `${stem}emos`,
      vosotros: `${stem}éis`,
      ellos: `${stem}en`,
    };
  }
  return {
    yo: `${stem}a`,
    tú: `${stem}as`,
    él: `${stem}a`,
    nosotros: `${stem}amos`,
    vosotros: `${stem}áis`,
    ellos: `${stem}an`,
  };
}

function impSubjFromStem(stem: string, accented: string, vowel: "a" | "e" | "ie" = "ie"): Conj {
  if (vowel === "a") {
    return {
      yo: `${stem}ara`,
      tú: `${stem}aras`,
      él: `${stem}ara`,
      nosotros: `${accented}áramos`,
      vosotros: `${stem}arais`,
      ellos: `${stem}aran`,
    };
  }
  if (vowel === "e") {
    return {
      yo: `${stem}era`,
      tú: `${stem}eras`,
      él: `${stem}era`,
      nosotros: `${accented}éramos`,
      vosotros: `${stem}erais`,
      ellos: `${stem}eran`,
    };
  }
  return {
    yo: `${stem}iera`,
    tú: `${stem}ieras`,
    él: `${stem}iera`,
    nosotros: `${accented}iéramos`,
    vosotros: `${stem}ierais`,
    ellos: `${stem}ieran`,
  };
}

function indefStrong(stem: string, isJ = false): Conj {
  return {
    yo: `${stem}e`,
    tú: `${stem}iste`,
    él: `${stem}o`,
    nosotros: `${stem}imos`,
    vosotros: `${stem}isteis`,
    ellos: isJ ? `${stem}eron` : `${stem}ieron`,
  };
}

export const VERBS_DATA: VerbEntry[] = [
  // === ESENȚIALE & NEREGULATE (A1–A2) ===
  buildCustomVerb({
    infinitive: "ser",
    translation: "a fi (identitate, caracteristică permanentă)",
    group: "-er",
    level: "A1",
    gerund: "siendo",
    participle: "sido",
    irregularityType: "Total neregulat la prezent, indefinido și imperfecto.",
    presente: { yo: "soy", tú: "eres", él: "es", nosotros: "somos", vosotros: "sois", ellos: "son" },
    indefinido: { yo: "fui", tú: "fuiste", él: "fue", nosotros: "fuimos", vosotros: "fuisteis", ellos: "fueron" },
    imperfecto: { yo: "era", tú: "eras", él: "era", nosotros: "éramos", vosotros: "erais", ellos: "eran" },
    subjuntivo: subjFromStem("se"),
    impSubj: impSubjFromStem("fu", "fu", "e"),
    imperativo: { yo: "-", tú: "sé", él: "sea", nosotros: "seamos", vosotros: "sed", ellos: "sean" },
    peninsularIdioms: [
      { phrase: "Ser la leche", meaning: "A fi grozav / incredibil (colocvial în Spania)" },
      { phrase: "Ser un trozo de pan", meaning: "A fi un om de aur, foarte bun" },
    ],
  }),
  buildCustomVerb({
    infinitive: "estar",
    translation: "a fi (stare, emoție, locație)",
    group: "-ar",
    level: "A1",
    gerund: "estando",
    participle: "estado",
    irregularityType: "Neregulat la prezent (estoy, estás) și indefinido (estuve).",
    presente: { yo: "estoy", tú: "estás", él: "está", nosotros: "estamos", vosotros: "estáis", ellos: "están" },
    indefinido: indefStrong("estuv"),
    subjuntivo: { yo: "esté", tú: "estés", él: "esté", nosotros: "estemos", vosotros: "estéis", ellos: "estén" },
    impSubj: impSubjFromStem("estuv", "estuv"),
    imperativo: { yo: "-", tú: "está", él: "esté", nosotros: "estemos", vosotros: "estad", ellos: "estén" },
    peninsularIdioms: [
      { phrase: "Estar liado", meaning: "A fi foarte ocupat" },
      { phrase: "Estar al loro", meaning: "A fi atent / pe fază" },
    ],
  }),
  buildCustomVerb({
    infinitive: "haber",
    translation: "a avea (auxiliar) / a exista (hay)",
    group: "-er",
    level: "A1",
    gerund: "habiendo",
    participle: "habido",
    irregularityType: "Auxiliar pentru timpurile compuse; formă impersonală: hay, hubo, había.",
    presente: { yo: "he", tú: "has", él: "ha / hay", nosotros: "hemos", vosotros: "habéis", ellos: "han" },
    indefinido: indefStrong("hub"),
    futuro: futFromStem("habr"),
    condicional: condFromStem("habr"),
    subjuntivo: subjFromStem("hay"),
    impSubj: impSubjFromStem("hub", "hub"),
    imperativo: { yo: "-", tú: "-", él: "-", nosotros: "-", vosotros: "-", ellos: "-" },
  }),
  buildCustomVerb({
    infinitive: "ir",
    translation: "a merge",
    group: "-ir",
    level: "A1",
    gerund: "yendo",
    participle: "ido",
    irregularityType: "Forme complet diferite: voy (prezent), fui (indefinido), iba (imperfecto).",
    presente: { yo: "voy", tú: "vas", él: "va", nosotros: "vamos", vosotros: "vais", ellos: "van" },
    indefinido: { yo: "fui", tú: "fuiste", él: "fue", nosotros: "fuimos", vosotros: "fuisteis", ellos: "fueron" },
    imperfecto: { yo: "iba", tú: "ibas", él: "iba", nosotros: "íbamos", vosotros: "ibais", ellos: "iban" },
    subjuntivo: subjFromStem("vay"),
    impSubj: impSubjFromStem("fu", "fu", "e"),
    imperativo: { yo: "-", tú: "ve", él: "vaya", nosotros: "vamos", vosotros: "id", ellos: "vayan" },
    peninsularIdioms: [
      { phrase: "Irse de marcha", meaning: "A ieși la distracție până târziu" },
      { phrase: "Ir al grano", meaning: "A trece direct la subiect" },
    ],
  }),
  buildCustomVerb({
    infinitive: "tener",
    translation: "a avea, a poseda",
    group: "-er",
    level: "A1",
    gerund: "teniendo",
    participle: "tenido",
    irregularityType: "Schimbare vocalică (e → ie), yo tengo și rădăcina tuv- la indefinido.",
    presente: { yo: "tengo", tú: "tienes", él: "tiene", nosotros: "tenemos", vosotros: "tenéis", ellos: "tienen" },
    indefinido: indefStrong("tuv"),
    futuro: futFromStem("tendr"),
    condicional: condFromStem("tendr"),
    subjuntivo: subjFromStem("teng"),
    impSubj: impSubjFromStem("tuv", "tuv"),
    imperativo: { yo: "-", tú: "ten", él: "tenga", nosotros: "tengamos", vosotros: "tened", ellos: "tengan" },
    peninsularIdioms: [
      { phrase: "Tener mala leche", meaning: "A fi irascibil / prost dispus" },
      { phrase: "Tener morro", meaning: "A avea tupeu" },
    ],
  }),
  buildCustomVerb({
    infinitive: "hacer",
    translation: "a face",
    group: "-er",
    level: "A1",
    gerund: "haciendo",
    participle: "hecho",
    irregularityType: "Yo hago, rădăcina hic-/hiz- la indefinido, har- la viitor și participiul hecho.",
    presente: { yo: "hago", tú: "haces", él: "hace", nosotros: "hacemos", vosotros: "hacéis", ellos: "hacen" },
    indefinido: { yo: "hice", tú: "hiciste", él: "hizo", nosotros: "hicimos", vosotros: "hicisteis", ellos: "hicieron" },
    futuro: futFromStem("har"),
    condicional: condFromStem("har"),
    subjuntivo: subjFromStem("hag"),
    impSubj: impSubjFromStem("hic", "hic"),
    imperativo: { yo: "-", tú: "haz", él: "haga", nosotros: "hagamos", vosotros: "haced", ellos: "hagan" },
    peninsularIdioms: [
      { phrase: "Hacerse el sueco", meaning: "A se preface că nu observă / că nu înțelege" },
      { phrase: "Hacer puente", meaning: "A lua o punte (weekend prelungit)" },
    ],
  }),
  buildCustomVerb({
    infinitive: "decir",
    translation: "a spune, a zice",
    group: "-ir",
    level: "A1",
    gerund: "diciendo",
    participle: "dicho",
    irregularityType: "Yo digo, rădăcina dij- la indefinido, dir- la viitor și participiul dicho.",
    presente: { yo: "digo", tú: "dices", él: "dice", nosotros: "decimos", vosotros: "decís", ellos: "dicen" },
    indefinido: indefStrong("dij", true),
    futuro: futFromStem("dir"),
    condicional: condFromStem("dir"),
    subjuntivo: subjFromStem("dig"),
    impSubj: impSubjFromStem("dij", "dij", "e"),
    imperativo: { yo: "-", tú: "di", él: "diga", nosotros: "digamos", vosotros: "decid", ellos: "digan" },
    peninsularIdioms: [
      { phrase: "Dicho y hecho", meaning: "Zis și făcut" },
      { phrase: "Por así decirlo", meaning: "Ca să zic așa" },
    ],
  }),
  buildCustomVerb({
    infinitive: "poder",
    translation: "a putea",
    group: "-er",
    level: "A1",
    gerund: "pudiendo",
    participle: "podido",
    irregularityType: "Schimbare vocalică (o → ue), pud- la indefinido și podr- la viitor.",
    presente: { yo: "puedo", tú: "puedes", él: "puede", nosotros: "podemos", vosotros: "podéis", ellos: "pueden" },
    indefinido: indefStrong("pud"),
    futuro: futFromStem("podr"),
    condicional: condFromStem("podr"),
    subjuntivo: { yo: "pueda", tú: "puedas", él: "pueda", nosotros: "podamos", vosotros: "podáis", ellos: "puedan" },
    impSubj: impSubjFromStem("pud", "pud"),
    imperativo: { yo: "-", tú: "puede", él: "pueda", nosotros: "podamos", vosotros: "poded", ellos: "puedan" },
  }),
  buildCustomVerb({
    infinitive: "querer",
    translation: "a vrea, a iubi",
    group: "-er",
    level: "A1",
    gerund: "queriendo",
    participle: "querido",
    irregularityType: "Schimbare vocalică (e → ie), quis- la indefinido și querr- la viitor.",
    presente: { yo: "quiero", tú: "quieres", él: "quiere", nosotros: "queremos", vosotros: "queréis", ellos: "quieren" },
    indefinido: indefStrong("quis"),
    futuro: futFromStem("querr"),
    condicional: condFromStem("querr"),
    subjuntivo: { yo: "quiera", tú: "quieras", él: "quiera", nosotros: "queramos", vosotros: "queráis", ellos: "quieran" },
    impSubj: impSubjFromStem("quis", "quis"),
    imperativo: { yo: "-", tú: "quiere", él: "quiera", nosotros: "queramos", vosotros: "quered", ellos: "quieran" },
  }),
  buildCustomVerb({
    infinitive: "venir",
    translation: "a veni",
    group: "-ir",
    level: "A1",
    gerund: "viniendo",
    participle: "venido",
    irregularityType: "Yo vengo, e → ie la prezent, vin- la indefinido și vendr- la viitor.",
    presente: { yo: "vengo", tú: "vienes", él: "viene", nosotros: "venimos", vosotros: "venís", ellos: "vienen" },
    indefinido: indefStrong("vin"),
    futuro: futFromStem("vendr"),
    condicional: condFromStem("vendr"),
    subjuntivo: subjFromStem("veng"),
    impSubj: impSubjFromStem("vin", "vin"),
    imperativo: { yo: "-", tú: "ven", él: "venga", nosotros: "vengamos", vosotros: "venid", ellos: "vengan" },
  }),
  buildCustomVerb({
    infinitive: "salir",
    translation: "a ieși, a pleca",
    group: "-ir",
    level: "A1",
    gerund: "saliendo",
    participle: "salido",
    irregularityType: "Yo salgo, saldr- la viitor/condițional și imperativ scurt: sal.",
    presente: { yo: "salgo", tú: "sales", él: "sale", nosotros: "salimos", vosotros: "salís", ellos: "salen" },
    futuro: futFromStem("saldr"),
    condicional: condFromStem("saldr"),
    subjuntivo: subjFromStem("salg"),
    imperativo: { yo: "-", tú: "sal", él: "salga", nosotros: "salgamos", vosotros: "salid", ellos: "salgan" },
  }),
  buildCustomVerb({
    infinitive: "poner",
    translation: "a pune, a servi (la bar)",
    group: "-er",
    level: "A2",
    gerund: "poniendo",
    participle: "puesto",
    irregularityType: "Yo pongo, pus- la indefinido, pondr- la viitor și participiul puesto.",
    presente: { yo: "pongo", tú: "pones", él: "pone", nosotros: "ponemos", vosotros: "ponéis", ellos: "ponen" },
    indefinido: indefStrong("pus"),
    futuro: futFromStem("pondr"),
    condicional: condFromStem("pondr"),
    subjuntivo: subjFromStem("pong"),
    impSubj: impSubjFromStem("pus", "pus"),
    imperativo: { yo: "-", tú: "pon", él: "ponga", nosotros: "pongamos", vosotros: "poned", ellos: "pongan" },
    peninsularIdioms: [
      { phrase: "Ponerse las botas", meaning: "A mânca pe săturate, foarte bine" },
      { phrase: "Poner verde a alguien", meaning: "A vorbi de rău pe cineva" },
    ],
  }),
  buildCustomVerb({
    infinitive: "saber",
    translation: "a ști (informații, abilități)",
    group: "-er",
    level: "A2",
    gerund: "sabiendo",
    participle: "sabido",
    irregularityType: "Yo sé, sup- la indefinido, sabr- la viitor și sep- la subjonctiv.",
    presente: { yo: "sé", tú: "sabes", él: "sabe", nosotros: "sabemos", vosotros: "sabéis", ellos: "saben" },
    indefinido: indefStrong("sup"),
    futuro: futFromStem("sabr"),
    condicional: condFromStem("sabr"),
    subjuntivo: subjFromStem("sep"),
    impSubj: impSubjFromStem("sup", "sup"),
    imperativo: { yo: "-", tú: "sabe", él: "sepa", nosotros: "sepamos", vosotros: "sabed", ellos: "sepan" },
    peninsularIdioms: [
      { phrase: "¡A saber!", meaning: "Cine știe! / Doar Dumnezeu știe!" },
      { phrase: "Saber a gloria", meaning: "A avea un gust minunat" },
    ],
  }),
  buildCustomVerb({
    infinitive: "dar",
    translation: "a da, a oferi",
    group: "-ar",
    level: "A1",
    gerund: "dando",
    participle: "dado",
    irregularityType: "Yo doy, indefinido ca un verb -er/-ir (di, diste, dio) și accent pe dé.",
    presente: { yo: "doy", tú: "das", él: "da", nosotros: "damos", vosotros: "dais", ellos: "dan" },
    indefinido: { yo: "di", tú: "diste", él: "dio", nosotros: "dimos", vosotros: "disteis", ellos: "dieron" },
    subjuntivo: { yo: "dé", tú: "des", él: "dé", nosotros: "demos", vosotros: "deis", ellos: "den" },
    impSubj: impSubjFromStem("d", "d"),
    imperativo: { yo: "-", tú: "da", él: "dé", nosotros: "demos", vosotros: "dad", ellos: "den" },
  }),
  buildCustomVerb({
    infinitive: "ver",
    translation: "a vedea",
    group: "-er",
    level: "A1",
    gerund: "viendo",
    participle: "visto",
    irregularityType: "Yo veo, imperfecto veía, participiul visto.",
    presente: { yo: "veo", tú: "ves", él: "ve", nosotros: "vemos", vosotros: "veis", ellos: "ven" },
    indefinido: { yo: "vi", tú: "viste", él: "vio", nosotros: "vimos", vosotros: "visteis", ellos: "vieron" },
    imperfecto: { yo: "veía", tú: "veías", él: "veía", nosotros: "veíamos", vosotros: "veíais", ellos: "veían" },
    subjuntivo: subjFromStem("ve"),
    impSubj: impSubjFromStem("v", "v"),
    imperativo: { yo: "-", tú: "ve", él: "vea", nosotros: "veamos", vosotros: "ved", ellos: "vean" },
  }),
  buildCustomVerb({
    infinitive: "dormir",
    translation: "a dormi",
    group: "-ir",
    level: "A1",
    gerund: "durmiendo",
    participle: "dormido",
    irregularityType: "Schimbare vocalică o → ue (prezent) și o → u (durmió, durmieron, durmiendo).",
    presente: { yo: "duermo", tú: "duermes", él: "duerme", nosotros: "dormimos", vosotros: "dormís", ellos: "duermen" },
    indefinido: { yo: "dormí", tú: "dormiste", él: "durmió", nosotros: "dormimos", vosotros: "dormisteis", ellos: "durmieron" },
    subjuntivo: { yo: "duerma", tú: "duermas", él: "duerma", nosotros: "durmamos", vosotros: "durmáis", ellos: "duerman" },
    impSubj: impSubjFromStem("durm", "durm"),
    imperativo: { yo: "-", tú: "duerme", él: "duerma", nosotros: "durmamos", vosotros: "dormid", ellos: "duerman" },
  }),
  buildCustomVerb({
    infinitive: "pedir",
    translation: "a cere, a comanda",
    group: "-ir",
    level: "A1",
    gerund: "pidiendo",
    participle: "pedido",
    irregularityType: "Schimbare vocalică e → i la prezent, indefinido (pidió) și gerunziu (pidiendo).",
    presente: { yo: "pido", tú: "pides", él: "pide", nosotros: "pedimos", vosotros: "pedís", ellos: "piden" },
    indefinido: { yo: "pedí", tú: "pediste", él: "pidió", nosotros: "pedimos", vosotros: "pedisteis", ellos: "pidieron" },
    subjuntivo: subjFromStem("pid"),
    impSubj: impSubjFromStem("pid", "pid"),
    imperativo: { yo: "-", tú: "pide", él: "pida", nosotros: "pidamos", vosotros: "pedid", ellos: "pidan" },
  }),
  buildCustomVerb({
    infinitive: "pensar",
    translation: "a gândi, a intenționa",
    group: "-ar",
    level: "A1",
    gerund: "pensando",
    participle: "pensado",
    irregularityType: "Schimbare vocalică e → ie la formele accentuate (pienso, piensas, piensa, piensan).",
    presente: { yo: "pienso", tú: "piensas", él: "piensa", nosotros: "pensamos", vosotros: "pensáis", ellos: "piensan" },
    subjuntivo: { yo: "piense", tú: "pienses", él: "piense", nosotros: "pensemos", vosotros: "penséis", ellos: "piensen" },
    imperativo: { yo: "-", tú: "piensa", él: "piense", nosotros: "pensemos", vosotros: "pensad", ellos: "piensen" },
  }),
  buildCustomVerb({
    infinitive: "encontrar",
    translation: "a găsi, a întâlni",
    group: "-ar",
    level: "A2",
    gerund: "encontrando",
    participle: "encontrado",
    irregularityType: "Schimbare vocalică o → ue la prezent și subjonctiv.",
    presente: { yo: "encuentro", tú: "encuentras", él: "encuentra", nosotros: "encontramos", vosotros: "encontráis", ellos: "encuentran" },
    subjuntivo: { yo: "encuentre", tú: "encuentres", él: "encuentre", nosotros: "encontremos", vosotros: "encontréis", ellos: "encuentren" },
    imperativo: { yo: "-", tú: "encuentra", él: "encuentre", nosotros: "encontremos", vosotros: "encontrad", ellos: "encuentren" },
  }),
  buildCustomVerb({
    infinitive: "cerrar",
    translation: "a închide",
    group: "-ar",
    level: "A2",
    gerund: "cerrando",
    participle: "cerrado",
    irregularityType: "Schimbare vocalică e → ie la formele accentuate (cierro, cierras, cierra).",
    presente: { yo: "cierro", tú: "cierras", él: "cierra", nosotros: "cerramos", vosotros: "cerráis", ellos: "cierran" },
    subjuntivo: { yo: "cierre", tú: "cierres", él: "cierre", nosotros: "cerremos", vosotros: "cerréis", ellos: "cierren" },
    imperativo: { yo: "-", tú: "cierra", él: "cierre", nosotros: "cerremos", vosotros: "cerrad", ellos: "cierren" },
  }),
  buildCustomVerb({
    infinitive: "recordar",
    translation: "a-și aminti, a reaminti",
    group: "-ar",
    level: "A2",
    gerund: "recordando",
    participle: "recordado",
    irregularityType: "Schimbare vocalică o → ue la prezent și subjonctiv.",
    presente: { yo: "recuerdo", tú: "recuerdas", él: "recuerda", nosotros: "recordamos", vosotros: "recordáis", ellos: "recuerdan" },
    subjuntivo: { yo: "recuerde", tú: "recuerdes", él: "recuerde", nosotros: "recordemos", vosotros: "recordéis", ellos: "recuerden" },
    imperativo: { yo: "-", tú: "recuerda", él: "recuerde", nosotros: "recordemos", vosotros: "recordad", ellos: "recuerden" },
  }),
  buildCustomVerb({
    infinitive: "oír",
    translation: "a auzi",
    group: "-ir",
    level: "A2",
    gerund: "oyendo",
    participle: "oído",
    irregularityType: "Yo oigo, insertă -y- (oyes, oyó, oyendo) și accent grafic (oído, oímos).",
    presente: { yo: "oigo", tú: "oyes", él: "oye", nosotros: "oímos", vosotros: "oís", ellos: "oyen" },
    indefinido: { yo: "oí", tú: "oíste", él: "oyó", nosotros: "oímos", vosotros: "oísteis", ellos: "oyeron" },
    futuro: futFromStem("oir"),
    condicional: condFromStem("oir"),
    subjuntivo: subjFromStem("oig"),
    impSubj: impSubjFromStem("oy", "oy", "e"),
    imperativo: { yo: "-", tú: "oye", él: "oiga", nosotros: "oigamos", vosotros: "oíd", ellos: "oigan" },
  }),
  buildCustomVerb({
    infinitive: "traer",
    translation: "a aduce",
    group: "-er",
    level: "A2",
    gerund: "trayendo",
    participle: "traído",
    irregularityType: "Yo traigo, rădăcina traj- la indefinido și gerunziu trayendo.",
    presente: { yo: "traigo", tú: "traes", él: "trae", nosotros: "traemos", vosotros: "traéis", ellos: "traen" },
    indefinido: indefStrong("traj", true),
    subjuntivo: subjFromStem("traig"),
    impSubj: impSubjFromStem("traj", "traj", "e"),
    imperativo: { yo: "-", tú: "trae", él: "traiga", nosotros: "traigamos", vosotros: "traed", ellos: "traigan" },
  }),
  buildCustomVerb({
    infinitive: "conocer",
    translation: "a cunoaște",
    group: "-er",
    level: "A2",
    gerund: "conociendo",
    participle: "conocido",
    irregularityType: "Yo conozco și rădăcina conozc- la prezent de subjonctiv.",
    presente: { yo: "conozco", tú: "conoces", él: "conoce", nosotros: "conocemos", vosotros: "conocéis", ellos: "conocen" },
    subjuntivo: subjFromStem("conozc"),
    imperativo: { yo: "-", tú: "conoce", él: "conozca", nosotros: "conozcamos", vosotros: "conoced", ellos: "conozcan" },
  }),
  buildCustomVerb({
    infinitive: "sentir",
    translation: "a simți, a regreta",
    group: "-ir",
    level: "A2",
    gerund: "sintiendo",
    participle: "sentido",
    irregularityType: "e → ie la prezent (siento) și e → i la indefinido (sintió) și gerunziu (sintiendo).",
    presente: { yo: "siento", tú: "sientes", él: "siente", nosotros: "sentimos", vosotros: "sentís", ellos: "sienten" },
    indefinido: { yo: "sentí", tú: "sentiste", él: "sintió", nosotros: "sentimos", vosotros: "sentisteis", ellos: "sintieron" },
    subjuntivo: { yo: "sienta", tú: "sientas", él: "sienta", nosotros: "sintamos", vosotros: "sintáis", ellos: "sientan" },
    impSubj: impSubjFromStem("sint", "sint"),
    imperativo: { yo: "-", tú: "siente", él: "sienta", nosotros: "sintamos", vosotros: "sentid", ellos: "sientan" },
  }),
  buildCustomVerb({
    infinitive: "volver",
    translation: "a se întoarce, a reveni",
    group: "-er",
    level: "A2",
    gerund: "volviendo",
    participle: "vuelto",
    irregularityType: "Schimbare vocalică o → ue și participiu neregulat: vuelto.",
    presente: { yo: "vuelvo", tú: "vuelves", él: "vuelve", nosotros: "volvemos", vosotros: "volvéis", ellos: "vuelven" },
    subjuntivo: { yo: "vuelva", tú: "vuelvas", él: "vuelva", nosotros: "volvamos", vosotros: "volváis", ellos: "vuelvan" },
    imperativo: { yo: "-", tú: "vuelve", él: "vuelva", nosotros: "volvamos", vosotros: "volved", ellos: "vuelvan" },
  }),
  buildCustomVerb({
    infinitive: "leer",
    translation: "a citi",
    group: "-er",
    level: "A1",
    gerund: "leyendo",
    participle: "leído",
    irregularityType: "Accent pe í (leído, leíste) și -y- în leyó, leyeron, leyendo.",
    indefinido: { yo: "leí", tú: "leíste", él: "leyó", nosotros: "leímos", vosotros: "leísteis", ellos: "leyeron" },
    impSubj: impSubjFromStem("ley", "ley", "e"),
  }),
  buildCustomVerb({
    infinitive: "abrir",
    translation: "a deschide",
    group: "-ir",
    level: "A1",
    gerund: "abriendo",
    participle: "abierto",
    irregularityType: "Regulat la toate timpurile simple, participiu neregulat: abierto.",
  }),
  buildCustomVerb({
    infinitive: "escribir",
    translation: "a scrie",
    group: "-ir",
    level: "A1",
    gerund: "escribiendo",
    participle: "escrito",
    irregularityType: "Regulat la toate timpurile simple, participiu neregulat: escrito.",
  }),

  // === VERBE REGULATE -AR ===
  regularVerb("hablar", "a vorbi", "-ar", "A1", [
    { phrase: "Hablar por los codos", meaning: "A vorbi fără oprire" },
    { phrase: "Ni hablar", meaning: "Nici vorbă!" },
  ]),
  regularVerb("trabajar", "a munci, a lucra", "-ar", "A1"),
  regularVerb("estudiar", "a studia, a învăța", "-ar", "A1"),
  regularVerb("caminar", "a merge pe jos, a se plimba", "-ar", "A1"),
  regularVerb("escuchar", "a asculta", "-ar", "A1"),
  regularVerb("comprar", "a cumpăra", "-ar", "A1"),
  regularVerb("tomar", "a lua, a bea (o cafea)", "-ar", "A1", [
    { phrase: "Tomar el pelo", meaning: "A face mișto / a lua peste picior" },
    { phrase: "Tomar algo", meaning: "A ieși la o băutură / tapas" },
  ]),
  regularVerb("mirar", "a privi, a se uita", "-ar", "A1"),
  regularVerb("llamar", "a suna, a chema", "-ar", "A1"),
  regularVerb("viajar", "a călători", "-ar", "A1"),
  regularVerb("cocinar", "a găti", "-ar", "A2"),
  regularVerb("cantar", "a cânta", "-ar", "A1"),
  regularVerb("bailar", "a dansa", "-ar", "A1"),
  regularVerb("ayudar", "a ajuta", "-ar", "A1"),
  regularVerb("preguntar", "a întreba", "-ar", "A1"),
  regularVerb("esperar", "a aștepta, a spera", "-ar", "A2"),
  regularVerb("necesitar", "a avea nevoie", "-ar", "A1"),
  regularVerb("molar", "a plăcea mult / a fi grozav (argou Spania)", "-ar", "A2", [
    { phrase: "Molar un montón", meaning: "A fi super tare" },
  ]),

  // === VERBE REGULATE -ER ===
  regularVerb("comer", "a mânca", "-er", "A1", [
    { phrase: "Comerse el coco", meaning: "A se îngrijora / a gândi prea mult" },
  ]),
  regularVerb("beber", "a bea", "-er", "A1"),
  regularVerb("aprender", "a învăța", "-er", "A1"),
  regularVerb("vender", "a vinde", "-er", "A2"),
  regularVerb("comprender", "a înțelege", "-er", "A1"),
  regularVerb("correr", "a alerga", "-er", "A1"),
  regularVerb("responder", "a răspunde", "-er", "A2"),
  regularVerb("deber", "a trebui, a datora", "-er", "A2"),
  regularVerb("temer", "a se teme", "-er", "B1"),

  // === VERBE REGULATE -IR ===
  regularVerb("vivir", "a locui, a trăi", "-ir", "A1"),
  regularVerb("subir", "a urca", "-ir", "A1"),
  regularVerb("recibir", "a primi", "-ir", "A2"),
  regularVerb("decidir", "a decide", "-ir", "A2"),
  regularVerb("compartir", "a împărtăși, a împărți", "-ir", "A1"),
  regularVerb("permitir", "a permite", "-ir", "B1"),
  regularVerb("partir", "a pleca, a împărți", "-ir", "A2"),
  regularVerb("discutir", "a discuta, a se certa", "-ir", "B1"),
  regularVerb("existir", "a exista", "-ir", "A2"),
  ...VERBS_EXTRA,
];
