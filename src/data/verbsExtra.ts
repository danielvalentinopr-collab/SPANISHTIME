import { CEFRLevel, TenseConjugation, VerbEntry } from "../types";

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

function impSubjFromStem(stem: string, accented = stem, vowel: "a" | "ie" | "e" = "ie"): Conj {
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

function makeRegularTenses(infinitive: string, group: "-ar" | "-er" | "-ir"): VerbEntry["tenses"] {
  const stem = infinitive.slice(0, -2);
  const participle = group === "-ar" ? `${stem}ado` : `${stem}ido`;
  if (group === "-ar") {
    return {
      presente: {
        name: "Prezent de Indicativ",
        whenToUse: USAGE_RO.presente,
        conjugation: { yo: `${stem}o`, tú: `${stem}as`, él: `${stem}a`, nosotros: `${stem}amos`, vosotros: `${stem}áis`, ellos: `${stem}an` },
      },
      preteritoPerfectoCompuesto: { name: "Pretérito Perfecto Compuesto", whenToUse: USAGE_RO.perfecto, conjugation: makeCompound(participle) },
      preteritoIndefinido: {
        name: "Pretérito Indefinido",
        whenToUse: USAGE_RO.indefinido,
        conjugation: { yo: `${stem}é`, tú: `${stem}aste`, él: `${stem}ó`, nosotros: `${stem}amos`, vosotros: `${stem}asteis`, ellos: `${stem}aron` },
      },
      preteritoImperfecto: {
        name: "Pretérito Imperfecto",
        whenToUse: USAGE_RO.imperfecto,
        conjugation: { yo: `${stem}aba`, tú: `${stem}abas`, él: `${stem}aba`, nosotros: `${stem}ábamos`, vosotros: `${stem}abais`, ellos: `${stem}aban` },
      },
      futuroSimple: { name: "Futuro Simple", whenToUse: USAGE_RO.futuro, conjugation: futFromStem(infinitive) },
      condicionalSimple: { name: "Condicional Simple", whenToUse: USAGE_RO.condicional, conjugation: condFromStem(infinitive) },
      presenteSubjuntivo: { name: "Presente de Subjuntivo", whenToUse: USAGE_RO.subjuntivo, conjugation: subjFromStem(stem, true) },
      imperfectoSubjuntivo: { name: "Imperfecto de Subjuntivo", whenToUse: USAGE_RO.impSubj, conjugation: impSubjFromStem(stem, stem, "a") },
      imperativoAfirmativo: {
        name: "Imperativo Afirmativo",
        whenToUse: USAGE_RO.imperativo,
        conjugation: { yo: "-", tú: `${stem}a`, él: `${stem}e`, nosotros: `${stem}emos`, vosotros: `${stem}ad`, ellos: `${stem}en` },
      },
    };
  }
  const presNos = group === "-er" ? `${stem}emos` : `${stem}imos`;
  const presVos = group === "-er" ? `${stem}éis` : `${stem}ís`;
  const impVos = group === "-er" ? `${stem}ed` : `${stem}id`;
  return {
    presente: {
      name: "Prezent de Indicativ",
      whenToUse: USAGE_RO.presente,
      conjugation: { yo: `${stem}o`, tú: `${stem}es`, él: `${stem}e`, nosotros: presNos, vosotros: presVos, ellos: `${stem}en` },
    },
    preteritoPerfectoCompuesto: { name: "Pretérito Perfecto Compuesto", whenToUse: USAGE_RO.perfecto, conjugation: makeCompound(participle) },
    preteritoIndefinido: {
      name: "Pretérito Indefinido",
      whenToUse: USAGE_RO.indefinido,
      conjugation: { yo: `${stem}í`, tú: `${stem}iste`, él: `${stem}ió`, nosotros: `${stem}imos`, vosotros: `${stem}isteis`, ellos: `${stem}ieron` },
    },
    preteritoImperfecto: {
      name: "Pretérito Imperfecto",
      whenToUse: USAGE_RO.imperfecto,
      conjugation: { yo: `${stem}ía`, tú: `${stem}ías`, él: `${stem}ía`, nosotros: `${stem}íamos`, vosotros: `${stem}íais`, ellos: `${stem}ían` },
    },
    futuroSimple: { name: "Futuro Simple", whenToUse: USAGE_RO.futuro, conjugation: futFromStem(infinitive) },
    condicionalSimple: { name: "Condicional Simple", whenToUse: USAGE_RO.condicional, conjugation: condFromStem(infinitive) },
    presenteSubjuntivo: { name: "Presente de Subjuntivo", whenToUse: USAGE_RO.subjuntivo, conjugation: subjFromStem(stem, false) },
    imperfectoSubjuntivo: { name: "Imperfecto de Subjuntivo", whenToUse: USAGE_RO.impSubj, conjugation: impSubjFromStem(stem, stem, "ie") },
    imperativoAfirmativo: {
      name: "Imperativo Afirmativo",
      whenToUse: USAGE_RO.imperativo,
      conjugation: { yo: "-", tú: `${stem}e`, él: `${stem}a`, nosotros: `${stem}amos`, vosotros: impVos, ellos: `${stem}an` },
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
    irregularityType: "Verb regulat",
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
      presente: { name: "Prezent de Indicativ", whenToUse: USAGE_RO.presente, conjugation: params.presente ?? base.presente.conjugation },
      preteritoPerfectoCompuesto: { name: "Pretérito Perfecto Compuesto", whenToUse: USAGE_RO.perfecto, conjugation: makeCompound(params.participle) },
      preteritoIndefinido: { name: "Pretérito Indefinido", whenToUse: USAGE_RO.indefinido, conjugation: params.indefinido ?? base.preteritoIndefinido.conjugation },
      preteritoImperfecto: { name: "Pretérito Imperfecto", whenToUse: USAGE_RO.imperfecto, conjugation: params.imperfecto ?? base.preteritoImperfecto.conjugation },
      futuroSimple: { name: "Futuro Simple", whenToUse: USAGE_RO.futuro, conjugation: params.futuro ?? base.futuroSimple.conjugation },
      condicionalSimple: { name: "Condicional Simple", whenToUse: USAGE_RO.condicional, conjugation: params.condicional ?? base.condicionalSimple.conjugation },
      presenteSubjuntivo: { name: "Presente de Subjuntivo", whenToUse: USAGE_RO.subjuntivo, conjugation: params.subjuntivo ?? base.presenteSubjuntivo.conjugation },
      imperfectoSubjuntivo: { name: "Imperfecto de Subjuntivo", whenToUse: USAGE_RO.impSubj, conjugation: params.impSubj ?? base.imperfectoSubjuntivo.conjugation },
      imperativoAfirmativo: { name: "Imperativo Afirmativo", whenToUse: USAGE_RO.imperativo, conjugation: params.imperativo ?? base.imperativoAfirmativo!.conjugation },
    },
    peninsularIdioms: params.peninsularIdioms,
    commonMistakesToAvoid: params.commonMistakesToAvoid,
  };
}

function stemChangeAr(infinitive: string, translation: string, changedStem: string, irregularityType: string, level: CEFRLevel, idioms?: { phrase: string; meaning: string }[]): VerbEntry {
  const s = infinitive.slice(0, -2);
  return buildCustomVerb({
    infinitive, translation, group: "-ar", level, gerund: `${s}ando`, participle: `${s}ado`, irregularityType,
    presente: { yo: `${changedStem}o`, tú: `${changedStem}as`, él: `${changedStem}a`, nosotros: `${s}amos`, vosotros: `${s}áis`, ellos: `${changedStem}an` },
    subjuntivo: { yo: `${changedStem}e`, tú: `${changedStem}es`, él: `${changedStem}e`, nosotros: `${s}emos`, vosotros: `${s}éis`, ellos: `${changedStem}en` },
    imperativo: { yo: "-", tú: `${changedStem}a`, él: `${changedStem}e`, nosotros: `${s}emos`, vosotros: `${s}ad`, ellos: `${changedStem}en` },
    peninsularIdioms: idioms,
  });
}

function stemChangeEr(infinitive: string, translation: string, changedStem: string, irregularityType: string, level: CEFRLevel, customParticiple?: string, idioms?: { phrase: string; meaning: string }[]): VerbEntry {
  const s = infinitive.slice(0, -2);
  const part = customParticiple ?? `${s}ido`;
  return buildCustomVerb({
    infinitive, translation, group: "-er", level, gerund: `${s}iendo`, participle: part, irregularityType,
    presente: { yo: `${changedStem}o`, tú: `${changedStem}es`, él: `${changedStem}e`, nosotros: `${s}emos`, vosotros: `${s}éis`, ellos: `${changedStem}en` },
    subjuntivo: { yo: `${changedStem}a`, tú: `${changedStem}as`, él: `${changedStem}a`, nosotros: `${s}amos`, vosotros: `${s}áis`, ellos: `${changedStem}an` },
    imperativo: { yo: "-", tú: `${changedStem}e`, él: `${changedStem}a`, nosotros: `${s}amos`, vosotros: `${s}ed`, ellos: `${changedStem}an` },
    peninsularIdioms: idioms,
  });
}

function stemChangeIrEI(infinitive: string, translation: string, iStem: string, level: CEFRLevel, idioms?: { phrase: string; meaning: string }[]): VerbEntry {
  const s = infinitive.slice(0, -2);
  return buildCustomVerb({
    infinitive, translation, group: "-ir", level, gerund: `${iStem}iendo`, participle: `${s}ido`,
    irregularityType: "Alternanță vocalică e -> i la prezent, indefinido (él/ellos), gerunziu și subjonctiv.",
    presente: { yo: `${iStem}o`, tú: `${iStem}es`, él: `${iStem}e`, nosotros: `${s}imos`, vosotros: `${s}ís`, ellos: `${iStem}en` },
    indefinido: { yo: `${s}í`, tú: `${s}iste`, él: `${iStem}ió`, nosotros: `${s}imos`, vosotros: `${s}isteis`, ellos: `${iStem}ieron` },
    subjuntivo: subjFromStem(iStem, false),
    impSubj: impSubjFromStem(iStem, iStem, "ie"),
    imperativo: { yo: "-", tú: `${iStem}e`, él: `${iStem}a`, nosotros: `${iStem}amos`, vosotros: `${s}id`, ellos: `${iStem}an` },
    peninsularIdioms: idioms,
  });
}

function stemChangeIrIEI(infinitive: string, translation: string, ieStem: string, iStem: string, level: CEFRLevel, idioms?: { phrase: string; meaning: string }[]): VerbEntry {
  const s = infinitive.slice(0, -2);
  return buildCustomVerb({
    infinitive, translation, group: "-ir", level, gerund: `${iStem}iendo`, participle: `${s}ido`,
    irregularityType: "Alternanță vocalică e -> ie (prezent) și e -> i (indefinido, gerunziu, subjonctiv).",
    presente: { yo: `${ieStem}o`, tú: `${ieStem}es`, él: `${ieStem}e`, nosotros: `${s}imos`, vosotros: `${s}ís`, ellos: `${ieStem}en` },
    indefinido: { yo: `${s}í`, tú: `${s}iste`, él: `${iStem}ió`, nosotros: `${s}imos`, vosotros: `${s}isteis`, ellos: `${iStem}ieron` },
    subjuntivo: { yo: `${ieStem}a`, tú: `${ieStem}as`, él: `${ieStem}a`, nosotros: `${iStem}amos`, vosotros: `${iStem}áis`, ellos: `${ieStem}an` },
    impSubj: impSubjFromStem(iStem, iStem, "ie"),
    imperativo: { yo: "-", tú: `${ieStem}e`, él: `${ieStem}a`, nosotros: `${iStem}amos`, vosotros: `${s}id`, ellos: `${ieStem}an` },
    peninsularIdioms: idioms,
  });
}

function zcoVerb(infinitive: string, translation: string, level: CEFRLevel, idioms?: { phrase: string; meaning: string }[]): VerbEntry {
  const s = infinitive.slice(0, -2);
  const zco = `${s.slice(0, -1)}zc`;
  return buildCustomVerb({
    infinitive, translation, group: "-er", level, gerund: `${s}iendo`, participle: `${s}ido`,
    irregularityType: "Inserție -zc- la yo (prezent) și în tot prezentul subjonctiv.",
    presente: { yo: `${zco}o`, tú: `${s}es`, él: `${s}e`, nosotros: `${s}emos`, vosotros: `${s}éis`, ellos: `${s}en` },
    subjuntivo: subjFromStem(zco, false),
    imperativo: { yo: "-", tú: `${s}e`, él: `${zco}a`, nosotros: `${zco}amos`, vosotros: `${s}ed`, ellos: `${zco}an` },
    peninsularIdioms: idioms,
  });
}

function ducirVerb(infinitive: string, translation: string, level: CEFRLevel, idioms?: { phrase: string; meaning: string }[]): VerbEntry {
  const s = infinitive.slice(0, -2);
  const zc = `${s.slice(0, -1)}zc`;
  const jStem = `${s.slice(0, -1)}j`;
  return buildCustomVerb({
    infinitive, translation, group: "-ir", level, gerund: `${s}iendo`, participle: `${s}ido`,
    irregularityType: "Verbe în -ducir: -zco la yo prezent, rădăcină -j- la indefinido.",
    presente: { yo: `${zc}o`, tú: `${s}es`, él: `${s}e`, nosotros: `${s}imos`, vosotros: `${s}ís`, ellos: `${s}en` },
    indefinido: indefStrong(jStem, true),
    subjuntivo: subjFromStem(zc, false),
    impSubj: impSubjFromStem(jStem, jStem, "e"),
    imperativo: { yo: "-", tú: `${s}e`, él: `${zc}a`, nosotros: `${zc}amos`, vosotros: `${s}id`, ellos: `${zc}an` },
    peninsularIdioms: idioms,
  });
}

function uirVerb(infinitive: string, translation: string, level: CEFRLevel, idioms?: { phrase: string; meaning: string }[]): VerbEntry {
  const s = infinitive.slice(0, -2);
  const y = `${s}y`;
  return buildCustomVerb({
    infinitive, translation, group: "-ir", level, gerund: `${y}endo`, participle: `${s}ido`,
    irregularityType: "Inserție -y- la prezent, indefinido (él/ellos), gerunziu și subjonctiv.",
    presente: { yo: `${y}o`, tú: `${y}es`, él: `${y}e`, nosotros: `${s}imos`, vosotros: `${s}ís`, ellos: `${y}en` },
    indefinido: { yo: `${s}í`, tú: `${s}iste`, él: `${y}ó`, nosotros: `${s}imos`, vosotros: `${s}isteis`, ellos: `${y}eron` },
    subjuntivo: subjFromStem(y, false),
    impSubj: impSubjFromStem(y, y, "e"),
    imperativo: { yo: "-", tú: `${y}e`, él: `${y}a`, nosotros: `${y}amos`, vosotros: `${s}id`, ellos: `${y}an` },
    peninsularIdioms: idioms,
  });
}

function seguirLikeVerb(infinitive: string, translation: string, prefix: string, level: CEFRLevel, idioms?: { phrase: string; meaning: string }[]): VerbEntry {
  const s = `${prefix}segu`;
  const sig = `${prefix}sig`;
  return buildCustomVerb({
    infinitive, translation, group: "-ir", level, gerund: `${sig}uiendo`, participle: `${s}ido`,
    irregularityType: "Alternanță e -> i și dispariția lui 'u' înainte de 'o'/'a' (sigo, siga).",
    presente: { yo: `${sig}o`, tú: `${sig}ues`, él: `${sig}ue`, nosotros: `${s}imos`, vosotros: `${s}ís`, ellos: `${sig}uen` },
    indefinido: { yo: `${s}í`, tú: `${s}iste`, él: `${sig}uió`, nosotros: `${s}imos`, vosotros: `${s}isteis`, ellos: `${sig}uieron` },
    subjuntivo: subjFromStem(sig, false),
    impSubj: impSubjFromStem(`${sig}u`, `${sig}u`, "ie"),
    imperativo: { yo: "-", tú: `${sig}ue`, él: `${sig}a`, nosotros: `${sig}amos`, vosotros: `${s}id`, ellos: `${sig}an` },
    peninsularIdioms: idioms,
  });
}

function tenerLikeVerb(infinitive: string, translation: string, prefix: string, level: CEFRLevel): VerbEntry {
  const s = `${prefix}ten`;
  const tien = `${prefix}tien`;
  const teng = `${prefix}teng`;
  const tuv = `${prefix}tuv`;
  const tendr = `${prefix}tendr`;
  return buildCustomVerb({
    infinitive, translation, group: "-er", level, gerund: `${s}iendo`, participle: `${s}ido`,
    irregularityType: "Compus al lui 'tener': -go la yo, e->ie, indefinido cu -tuv-, viitor cu -tendr-.",
    presente: { yo: `${teng}o`, tú: `${tien}es`, él: `${tien}e`, nosotros: `${s}emos`, vosotros: `${s}éis`, ellos: `${tien}en` },
    indefinido: indefStrong(tuv),
    futuro: futFromStem(tendr),
    condicional: condFromStem(tendr),
    subjuntivo: subjFromStem(teng, false),
    impSubj: impSubjFromStem(tuv, tuv, "ie"),
    imperativo: { yo: "-", tú: `${prefix}tén`, él: `${teng}a`, nosotros: `${teng}amos`, vosotros: `${s}ed`, ellos: `${teng}an` },
  });
}

export const VERBS_EXTRA: VerbEntry[] = [
  // ================= 40 NEREGULATE ESENȚIALE =================
  buildCustomVerb({
    infinitive: "caer",
    translation: "a cădea",
    group: "-er",
    level: "A2",
    gerund: "cayendo",
    participle: "caído",
    irregularityType: "Neregulat la yo (caigo), gerunziu (cayendo), participiu (caído) și indefinido (cayó/cayeron).",
    presente: { yo: "caigo", tú: "caes", él: "cae", nosotros: "caemos", vosotros: "caéis", ellos: "caen" },
    indefinido: { yo: "caí", tú: "caíste", él: "cayó", nosotros: "caímos", vosotros: "caísteis", ellos: "cayeron" },
    subjuntivo: subjFromStem("caig", false),
    impSubj: impSubjFromStem("cay", "cay", "e"),
    imperativo: { yo: "-", tú: "cae", él: "caiga", nosotros: "caigamos", vosotros: "caed", ellos: "caigan" },
    peninsularIdioms: [{ phrase: "Caer bien / mal", meaning: "A-i fi simpatic / antipatic cuiva" }],
  }),
  buildCustomVerb({
    infinitive: "valer",
    translation: "a valora, a merita, a costa",
    group: "-er",
    level: "B1",
    gerund: "valiendo",
    participle: "valido",
    irregularityType: "Neregulat la yo (valgo), viitor/condițional (valdré) și subjonctiv (valga).",
    presente: { yo: "valgo", tú: "vales", él: "vale", nosotros: "valemos", vosotros: "valéis", ellos: "valen" },
    futuro: futFromStem("valdr"),
    condicional: condFromStem("valdr"),
    subjuntivo: subjFromStem("valg", false),
    imperativo: { yo: "-", tú: "vale", él: "valga", nosotros: "valgamos", vosotros: "valed", ellos: "valgan" },
    peninsularIdioms: [{ phrase: "No valer la pena", meaning: "A nu merita efortul" }],
  }),
  buildCustomVerb({
    infinitive: "caber",
    translation: "a încăpea",
    group: "-er",
    level: "B2",
    gerund: "cabiendo",
    participle: "cabido",
    irregularityType: "Foarte neregulat: quepo, cupe, cabré, quepa.",
    presente: { yo: "quepo", tú: "cabes", él: "cabe", nosotros: "cabemos", vosotros: "cabéis", ellos: "caben" },
    indefinido: indefStrong("cup"),
    futuro: futFromStem("cabr"),
    condicional: condFromStem("cabr"),
    subjuntivo: subjFromStem("quep", false),
    impSubj: impSubjFromStem("cup", "cup", "ie"),
    imperativo: { yo: "-", tú: "cabe", él: "quepa", nosotros: "quepamos", vosotros: "cabed", ellos: "quepan" },
  }),
  ducirVerb("conducir", "a conduce (mașina)", "A2"),
  ducirVerb("producir", "a produce", "B1"),
  ducirVerb("traducir", "a traduce", "B1"),
  stemChangeEr("entender", "a înțelege", "entiend", "Alternanță vocalică e -> ie la formele accentuate.", "A1"),
  stemChangeEr("perder", "a pierde", "pierd", "Alternanță vocalică e -> ie la formele accentuate.", "A2"),
  stemChangeIrIEI("preferir", "a prefera", "prefier", "prefir", "A2"),
  stemChangeIrIEI("mentir", "a minți", "mient", "mint", "B1"),
  seguirLikeVerb("seguir", "a continua, a urma", "", "A2", [{ phrase: "Seguir adelante", meaning: "A merge mai departe" }]),
  seguirLikeVerb("conseguir", "a obține, a reuși", "con", "B1"),
  stemChangeIrEI("servir", "a servi, a folosi la", "sirv", "A2"),
  stemChangeIrEI("repetir", "a repeta", "repit", "A2"),
  stemChangeIrEI("vestir", "a îmbrăca", "vist", "A2"),
  buildCustomVerb({
    infinitive: "morir",
    translation: "a muri",
    group: "-ir",
    level: "B1",
    gerund: "muriendo",
    participle: "muerto",
    irregularityType: "Alternanță o -> ue / o -> u și participiu neregulat (muerto).",
    presente: { yo: "muero", tú: "mueres", él: "muere", nosotros: "morimos", vosotros: "morís", ellos: "mueren" },
    indefinido: { yo: "morí", tú: "moriste", él: "murió", nosotros: "morimos", vosotros: "moristeis", ellos: "murieron" },
    subjuntivo: { yo: "muera", tú: "mueras", él: "muera", nosotros: "muramos", vosotros: "muráis", ellos: "mueran" },
    impSubj: impSubjFromStem("mur", "mur", "ie"),
    imperativo: { yo: "-", tú: "muere", él: "muera", nosotros: "muramos", vosotros: "morid", ellos: "mueran" },
  }),
  buildCustomVerb({
    infinitive: "romper",
    translation: "a sparge, a rupe",
    group: "-er",
    level: "A2",
    gerund: "rompiendo",
    participle: "roto",
    irregularityType: "Regulat la toate timpurile, dar participiu neregulat (roto).",
  }),
  stemChangeEr("resolver", "a rezolva", "resuelv", "Alternanță o -> ue și participiu neregulat (resuelto).", "B1", "resuelto"),
  stemChangeEr("devolver", "a returna, a da înapoi", "devuelv", "Alternanță o -> ue și participiu neregulat (devuelto).", "A2", "devuelto"),
  stemChangeEr("mover", "a mișca", "muev", "Alternanță vocalică o -> ue la formele accentuate.", "A2"),
  stemChangeAr("contar", "a povesti, a număra", "cuent", "Alternanță vocalică o -> ue la formele accentuate.", "A2"),
  stemChangeAr("mostrar", "a arăta", "muestr", "Alternanță vocalică o -> ue la formele accentuate.", "B1"),
  stemChangeAr("sonar", "a suna", "suen", "Alternanță vocalică o -> ue la formele accentuate.", "A2"),
  stemChangeAr("soñar", "a visa", "sueñ", "Alternanță vocalică o -> ue la formele accentuate.", "A2"),
  stemChangeAr("volar", "a zbura", "vuel", "Alternanță vocalică o -> ue la formele accentuate.", "A2"),
  stemChangeAr("probar", "a încerca, a gusta", "prueb", "Alternanță vocalică o -> ue la formele accentuate.", "A2"),
  stemChangeAr("costar", "a costa", "cuest", "Alternanță vocalică o -> ue la formele accentuate.", "A1"),
  stemChangeAr("despertar", "a trezi", "despiert", "Alternanță vocalică e -> ie la formele accentuate.", "A2"),
  stemChangeAr("recomendar", "a recomanda", "recomiend", "Alternanță vocalică e -> ie la formele accentuate.", "B1"),
  zcoVerb("nacer", "a se naște", "A2"),
  zcoVerb("ofrecer", "a oferi", "B1"),
  zcoVerb("parecer", "a părea", "A2"),
  uirVerb("construir", "a construi", "B1"),
  buildCustomVerb({
    infinitive: "huir",
    translation: "a fugi, a evada",
    group: "-ir",
    level: "B2",
    gerund: "huyendo",
    participle: "huido",
    irregularityType: "Inserție -y- la prezent, indefinido (él/ellos), gerunziu și subjonctiv; monosillabă fără tilde (hui).",
    presente: { yo: "huyo", tú: "huyes", él: "huye", nosotros: "huimos", vosotros: "huís", ellos: "huyen" },
    indefinido: { yo: "hui", tú: "huiste", él: "huyó", nosotros: "huimos", vosotros: "huisteis", ellos: "huyeron" },
    subjuntivo: subjFromStem("huy", false),
    impSubj: impSubjFromStem("huy", "huy", "e"),
    imperativo: { yo: "-", tú: "huye", él: "huya", nosotros: "huyamos", vosotros: "huid", ellos: "huyan" },
  }),
  buildCustomVerb({
    infinitive: "creer",
    translation: "a crede",
    group: "-er",
    level: "A2",
    gerund: "creyendo",
    participle: "creído",
    irregularityType: "Vocală + -er: gerunziu (creyendo), participiu (creído) și indefinido (creyó/creyeron).",
    indefinido: { yo: "creí", tú: "creíste", él: "creyó", nosotros: "creímos", vosotros: "creísteis", ellos: "creyeron" },
    impSubj: impSubjFromStem("crey", "crey", "e"),
  }),
  tenerLikeVerb("mantener", "a menține, a întreține", "man", "B1"),
  tenerLikeVerb("obtener", "a obține", "ob", "B1"),
  buildCustomVerb({
    infinitive: "suponer",
    translation: "a presupune",
    group: "-er",
    level: "B1",
    gerund: "suponiendo",
    participle: "supuesto",
    irregularityType: "Compus al lui 'poner': supongo, supuse, supondré, suponga, supuesto.",
    presente: { yo: "supongo", tú: "supones", él: "supone", nosotros: "suponemos", vosotros: "suponéis", ellos: "suponen" },
    indefinido: indefStrong("supus"),
    futuro: futFromStem("supondr"),
    condicional: condFromStem("supondr"),
    subjuntivo: subjFromStem("supong", false),
    impSubj: impSubjFromStem("supus", "supus", "ie"),
    imperativo: { yo: "-", tú: "supón", él: "suponga", nosotros: "supongamos", vosotros: "suponed", ellos: "supongan" },
  }),
  buildCustomVerb({
    infinitive: "elegir",
    translation: "a alege",
    group: "-ir",
    level: "A2",
    gerund: "eligiendo",
    participle: "elegido",
    irregularityType: "Alternanță e -> i și schimbare ortografică g -> j înainte de 'o'/'a' (elijo, elija).",
    presente: { yo: "elijo", tú: "eliges", él: "elige", nosotros: "elegimos", vosotros: "elegís", ellos: "eligen" },
    indefinido: { yo: "elegí", tú: "elegiste", él: "eligió", nosotros: "elegimos", vosotros: "elegisteis", ellos: "eligieron" },
    subjuntivo: subjFromStem("elij", false),
    impSubj: impSubjFromStem("elig", "elig", "ie"),
    imperativo: { yo: "-", tú: "elige", él: "elija", nosotros: "elijamos", vosotros: "elegid", ellos: "elijan" },
  }),
  buildCustomVerb({
    infinitive: "sonreír",
    translation: "a zâmbi",
    group: "-ir",
    level: "A2",
    gerund: "sonriendo",
    participle: "sonreído",
    irregularityType: "Alternanță e -> i și accent grafic pe í la prezent (sonrío) și indefinido (sonrió).",
    presente: { yo: "sonrío", tú: "sonríes", él: "sonríe", nosotros: "sonreímos", vosotros: "sonreís", ellos: "sonríen" },
    indefinido: { yo: "sonreí", tú: "sonreíste", él: "sonrió", nosotros: "sonreímos", vosotros: "sonreísteis", ellos: "sonrieron" },
    futuro: futFromStem("sonreir"),
    condicional: condFromStem("sonreir"),
    subjuntivo: { yo: "sonría", tú: "sonrías", él: "sonría", nosotros: "sonriamos", vosotros: "sonriáis", ellos: "sonrían" },
    impSubj: impSubjFromStem("sonri", "sonri", "e"),
    imperativo: { yo: "-", tú: "sonríe", él: "sonría", nosotros: "sonriamos", vosotros: "sonreíd", ellos: "sonrían" },
  }),

  // ================= 40 REGULATE -AR =================
  regularVerb("acabar", "a termina, a sfârși", "-ar", "A2", [{ phrase: "Acabar de + inf", meaning: "A tocmai termina de făcut ceva" }]),
  regularVerb("aceptar", "a accepta", "-ar", "A2"),
  regularVerb("acompañar", "a însoți", "-ar", "A2"),
  regularVerb("admirar", "a admira", "-ar", "B1"),
  regularVerb("ahorrar", "a economisi", "-ar", "B1"),
  regularVerb("amar", "a iubi", "-ar", "A1"),
  regularVerb("apoyar", "a sprijini", "-ar", "B1"),
  regularVerb("arreglar", "a repara, a aranja", "-ar", "A2"),
  regularVerb("asegurar", "a asigura", "-ar", "B1"),
  regularVerb("avisar", "a anunța, a avertiza", "-ar", "A2"),
  regularVerb("bajar", "a coborî", "-ar", "A1"),
  regularVerb("bañar", "a spăla, a face baie", "-ar", "A1"),
  regularVerb("besar", "a săruta", "-ar", "A2"),
  regularVerb("cambiar", "a schimba", "-ar", "A2"),
  regularVerb("celebrar", "a sărbători", "-ar", "A2"),
  regularVerb("cenar", "a cina", "-ar", "A1"),
  regularVerb("charlar", "a sta de vorbă, a flecări", "-ar", "A2", [{ phrase: "Echar una charla", meaning: "A sta la povești" }]),
  regularVerb("contestar", "a răspunde", "-ar", "A1"),
  regularVerb("cortar", "a tăia", "-ar", "A2"),
  regularVerb("cuidar", "a îngriji", "-ar", "A2"),
  regularVerb("dejar", "a lăsa, a renunța", "-ar", "A2", [{ phrase: "Dejar de fumar", meaning: "A se lăsa de fumat" }]),
  regularVerb("desayunar", "a lua micul dejun", "-ar", "A1"),
  regularVerb("descansar", "a se odihni", "-ar", "A1"),
  regularVerb("desear", "a dori", "-ar", "A2"),
  regularVerb("dibujar", "a desena", "-ar", "A1"),
  regularVerb("duchar", "a face duș", "-ar", "A1"),
  regularVerb("durar", "a dura", "-ar", "A2"),
  regularVerb("empujar", "a împinge", "-ar", "A2"),
  regularVerb("enseñar", "a preda, a arăta", "-ar", "A1"),
  regularVerb("entrar", "a intra", "-ar", "A1"),
  regularVerb("evitar", "a evita", "-ar", "B1"),
  regularVerb("firmar", "a semna", "-ar", "A2"),
  regularVerb("fumar", "a fuma", "-ar", "A1"),
  regularVerb("ganar", "a câștiga", "-ar", "A2"),
  regularVerb("gastar", "a cheltui", "-ar", "A2"),
  regularVerb("gritar", "a striga", "-ar", "A2"),
  regularVerb("guardar", "a păstra, a pune deoparte", "-ar", "A2"),
  regularVerb("gustar", "a plăcea", "-ar", "A1"),
  regularVerb("intentar", "a încerca", "-ar", "A2"),
  regularVerb("invitar", "a invita", "-ar", "A1", [{ phrase: "Invitar a una ronda", meaning: "A da de băut tuturor" }]),

  // ================= 10 REGULATE -ER =================
  regularVerb("barrer", "a mătura", "-er", "A2"),
  regularVerb("ceder", "a ceda", "-er", "B1"),
  regularVerb("depender", "a depinde", "-er", "A2"),
  regularVerb("esconder", "a ascunde", "-er", "A2"),
  regularVerb("meter", "a băga, a introduce", "-er", "A2", [{ phrase: "Meter la pata", meaning: "A da-o în bară / a face o gafă" }]),
  regularVerb("prometer", "a promite", "-er", "B1"),
  regularVerb("sorprender", "a surprinde", "-er", "B1"),
  regularVerb("suspender", "a suspenda, a pica un examen", "-er", "B1"),
  regularVerb("toser", "a tuși", "-er", "A2"),
  regularVerb("acceder", "a accesa, a accede", "-er", "B2"),

  // ================= 10 REGULATE -IR =================
  regularVerb("aburrir", "a plictisi", "-ir", "A2"),
  regularVerb("añadir", "a adăuga", "-ir", "A2"),
  regularVerb("asistir", "a participa, a asista", "-ir", "B1"),
  regularVerb("combatir", "a combate", "-ir", "B2"),
  regularVerb("confundir", "a confunda", "-ir", "B1"),
  regularVerb("cumplir", "a împlini", "-ir", "A2"),
  regularVerb("dividir", "a împărți", "-ir", "B1"),
  regularVerb("insistir", "a insista", "-ir", "B1"),
  regularVerb("ocurrir", "a se întâmpla", "-ir", "A2"),
  regularVerb("unir", "a uni", "-ir", "B1"),
];
