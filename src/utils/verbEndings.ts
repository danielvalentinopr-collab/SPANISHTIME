export type VerbEndingPart = {
  text: string;
  isEnding: boolean;
  isIrregular?: boolean;
  isSeparator?: boolean;
  isReflexive?: boolean;
};

type VerbGroup = "-ar" | "-er" | "-ir";

const REGULAR_ENDINGS: Record<
  string,
  Record<VerbGroup, Record<string, string | string[]>>
> = {
  presente: {
    "-ar": { yo: "o", tú: "as", él: "a", nosotros: "amos", vosotros: "áis", ellos: "an" },
    "-er": { yo: "o", tú: "es", él: "e", nosotros: "emos", vosotros: "éis", ellos: "en" },
    "-ir": { yo: "o", tú: "es", él: "e", nosotros: "imos", vosotros: "ís", ellos: "en" },
  },
  preteritoIndefinido: {
    "-ar": { yo: "é", tú: "aste", él: "ó", nosotros: "amos", vosotros: "asteis", ellos: "aron" },
    "-er": { yo: "í", tú: "iste", él: "ió", nosotros: "imos", vosotros: "isteis", ellos: "ieron" },
    "-ir": { yo: "í", tú: "iste", él: "ió", nosotros: "imos", vosotros: "isteis", ellos: "ieron" },
  },
  preteritoImperfecto: {
    "-ar": { yo: "aba", tú: "abas", él: "aba", nosotros: "ábamos", vosotros: "abais", ellos: "aban" },
    "-er": { yo: "ía", tú: "ías", él: "ía", nosotros: "íamos", vosotros: "íais", ellos: "ían" },
    "-ir": { yo: "ía", tú: "ías", él: "ía", nosotros: "íamos", vosotros: "íais", ellos: "ían" },
  },
  futuroSimple: {
    "-ar": { yo: "é", tú: "ás", él: "á", nosotros: "emos", vosotros: "éis", ellos: "án" },
    "-er": { yo: "é", tú: "ás", él: "á", nosotros: "emos", vosotros: "éis", ellos: "án" },
    "-ir": { yo: "é", tú: "ás", él: "á", nosotros: "emos", vosotros: "éis", ellos: "án" },
  },
  condicionalSimple: {
    "-ar": { yo: "ía", tú: "ías", él: "ía", nosotros: "íamos", vosotros: "íais", ellos: "ían" },
    "-er": { yo: "ía", tú: "ías", él: "ía", nosotros: "íamos", vosotros: "íais", ellos: "ían" },
    "-ir": { yo: "ía", tú: "ías", él: "ía", nosotros: "íamos", vosotros: "íais", ellos: "ían" },
  },
  presenteSubjuntivo: {
    "-ar": { yo: "e", tú: "es", él: "e", nosotros: "emos", vosotros: "éis", ellos: "en" },
    "-er": { yo: "a", tú: "as", él: "a", nosotros: "amos", vosotros: "áis", ellos: "an" },
    "-ir": { yo: "a", tú: "as", él: "a", nosotros: "amos", vosotros: "áis", ellos: "an" },
  },
  imperfectoSubjuntivo: {
    "-ar": {
      yo: ["ara", "ase"],
      tú: ["aras", "ases"],
      él: ["ara", "ase"],
      nosotros: ["áramos", "ásemos"],
      vosotros: ["arais", "aseis"],
      ellos: ["aran", "asen"],
    },
    "-er": {
      yo: ["iera", "iese"],
      tú: ["ieras", "ieses"],
      él: ["iera", "iese"],
      nosotros: ["iéramos", "iésemos"],
      vosotros: ["ierais", "ieseis"],
      ellos: ["ieran", "iesen"],
    },
    "-ir": {
      yo: ["iera", "iese"],
      tú: ["ieras", "ieses"],
      él: ["iera", "iese"],
      nosotros: ["iéramos", "iésemos"],
      vosotros: ["ierais", "ieseis"],
      ellos: ["ieran", "iesen"],
    },
  },
  imperativoAfirmativo: {
    "-ar": { tú: "a", usted: "e", él: "e", nosotros: "emos", vosotros: "ad", ustedes: "en", ellos: "en" },
    "-er": { tú: "e", usted: "a", él: "a", nosotros: "amos", vosotros: "ed", ustedes: "an", ellos: "an" },
    "-ir": { tú: "e", usted: "a", él: "a", nosotros: "amos", vosotros: "id", ustedes: "an", ellos: "an" },
  },
};

function stripAccents(str: string): string {
  return str.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

/**
 * Checks whether `formStem` differs from `baseStem` ONLY by a standard Spanish
 * stressed-syllable vowel shift (e->ie, o->ue, e->i, u->ue, i->ie, or o->u in -ir subjunctive).
 * Extra consonant changes (-go, -zco, -y, suppletives) return FALSE so the whole word turns red.
 */
function isPureStemVowelChange(
  baseStem: string,
  formStem: string,
  allowOToU = false
): boolean {
  const b = stripAccents(baseStem.toLowerCase());
  const f = stripAccents(formStem.toLowerCase());
  if (b === f) return false;

  // Test replacing the LAST vowel occurrence matching standard stem-change rules
  const patterns: Array<[string, string]> = [
    ["e", "ie"],
    ["o", "ue"],
    ["e", "i"],
    ["u", "ue"],
    ["i", "ie"],
  ];
  if (allowOToU) {
    patterns.push(["o", "u"]);
  }

  // Find index of each vowel in baseStem and test replacing only the last/stressed-eligible vowel
  const lastVowelIdx = Math.max(
    b.lastIndexOf("a"),
    b.lastIndexOf("e"),
    b.lastIndexOf("i"),
    b.lastIndexOf("o"),
    b.lastIndexOf("u")
  );
  if (lastVowelIdx < 0) return false;

  const ch = b[lastVowelIdx];
  for (const [from, to] of patterns) {
    if (ch === from) {
      const candidate = b.slice(0, lastVowelIdx) + to + b.slice(lastVowelIdx + 1);
      if (candidate === f) return true;
    }
  }
  return false;
}

/**
 * True when the form is a completely irregular verb where the regular rule does not apply
 * (e.g. ser -> soy/eres/es/somos/sois/son, tener -> tengo, ir -> voy/vas/va, estar -> estoy/estás).
 */
function analyzeSingleWord(
  rawWord: string,
  infinitive: string | undefined,
  group: VerbGroup,
  tenseKey: string,
  personKey?: string
): VerbEndingPart[] {
  const word = rawWord.trim();
  if (!word) return [];
  const lower = word.toLowerCase();

  // Determine infinitive base stem (strip -ar / -er / -ir; for "ir" baseStem is "")
  const inf = infinitive?.trim().toLowerCase();
  const lexicalInfinitive = inf?.endsWith("se") ? inf.slice(0, -2) : inf;
  const baseStem =
    lexicalInfinitive && lexicalInfinitive.length >= 2
      ? lexicalInfinitive.slice(0, -2)
      : undefined;

  // Lookup expected regular endings for this tense + group + person
  const tenseMap = REGULAR_ENDINGS[tenseKey]?.[group];
  if (!tenseMap) {
    return [{ text: word, isEnding: false }];
  }

  let candidateEndings: string[] = [];
  if (personKey && tenseMap[personKey] !== undefined) {
    const val = tenseMap[personKey];
    candidateEndings = Array.isArray(val) ? val : [val];
  } else {
    // Fallback if personKey is omitted: collect unique endings sorted longest-first
    const set = new Set<string>();
    Object.values(tenseMap).forEach((v) => {
      if (Array.isArray(v)) v.forEach((e) => set.add(e));
      else set.add(v);
    });
    candidateEndings = Array.from(set).sort((a, b) => b.length - a.length);
  }

  // FUTURE & CONDITIONAL: regular rule is ALWAYS exact `infinitive + ending`
  if (tenseKey === "futuroSimple" || tenseKey === "condicionalSimple") {
    if (lexicalInfinitive) {
      const infNorm = stripAccents(lexicalInfinitive);
      for (const ending of candidateEndings) {
        if (lower === lexicalInfinitive + ending || lower === infNorm + ending) {
          return [
            { text: word.slice(0, word.length - ending.length), isEnding: false },
            { text: word.slice(word.length - ending.length), isEnding: true },
          ];
        }
      }
      // Any altered stem (tendré, haré, diré, podré, saldré, vendré, pondré, sabré, querré, habré, valdré, cabré) -> whole word red!
      return [{ text: word, isEnding: false, isIrregular: true }];
    }
  }

  // If we know the exact infinitive baseStem, verify strictly against the regular rule!
  if (baseStem !== undefined) {
    // 1. Exact regular match: `baseStem + regularEnding`
    for (const ending of candidateEndings) {
      if (lower === baseStem + ending) {
        // Special check: monosyllabic "ser" -> "somos" has stem "s" + "omos" (not "emos"), never hits this anyway.
        // Monosyllabic "ver" -> "v" + "es/e/emos/en" matches; "ir" -> "i" + ... never matches "voy/vas/va".
        return [
          { text: word.slice(0, word.length - ending.length), isEnding: false },
          { text: word.slice(word.length - ending.length), isEnding: true },
        ];
      }
    }

    // 2. Allow pure standard vowel stem-change ONLY in tenses where stem-change keeps the exact regular ending
    //    (e.g., tienes = tien + es, puedo = pued + o, duerme = duerm + e, quiere = quier + e, pide = pid + e)
    //    NOTE: NEVER allow this for irregular endings like tengo, hago, digo, pongo, salgo, vengo, conozco, estoy, soy, voy, doy!
    const stemChangePersonsPresent = ["yo", "tú", "él", "ellos"];
    const stemChangePersonsImp = ["tú", "usted", "él", "ustedes", "ellos"];
    const isStemChangeEligible =
      (tenseKey === "presente" && (!personKey || stemChangePersonsPresent.includes(personKey))) ||
      (tenseKey === "presenteSubjuntivo" &&
        (!personKey ||
          stemChangePersonsPresent.includes(personKey) ||
          (group === "-ir" && (personKey === "nosotros" || personKey === "vosotros")))) ||
      (tenseKey === "imperativoAfirmativo" &&
        (!personKey ||
          stemChangePersonsImp.includes(personKey) ||
          (group === "-ir" && personKey === "nosotros")));

    if (isStemChangeEligible) {
      const allowOToU =
        group === "-ir" &&
        ((tenseKey === "presenteSubjuntivo" && (personKey === "nosotros" || personKey === "vosotros")) ||
          (tenseKey === "imperativoAfirmativo" && personKey === "nosotros"));

      for (const ending of candidateEndings) {
        if (lower.endsWith(ending) && word.length > ending.length) {
          const actualStem = word.slice(0, word.length - ending.length);
          if (isPureStemVowelChange(baseStem, actualStem, allowOToU)) {
            // A stem-changing form is irregular: keep the complete lexical verb red.
            return [{ text: word, isEnding: false, isIrregular: true }];
          }
        }
      }
    }

    // 3. Monosyllable accent drop on regular `dar` (dais/deis) and `ver` (veis) per RAE orthography
    if (
      (inf === "ver" && tenseKey === "presente" && personKey === "vosotros" && lower === "veis") ||
      (inf === "dar" && tenseKey === "presente" && personKey === "vosotros" && lower === "dais") ||
      (inf === "dar" && tenseKey === "presenteSubjuntivo" && personKey === "vosotros" && lower === "deis")
    ) {
      return [
        { text: word.slice(0, 1), isEnding: false },
        { text: word.slice(1), isEnding: true },
      ];
    }

    // 4. Everything else that does NOT obey the regular rule -> WHOLE WORD RED!
    return [{ text: word, isEnding: false, isIrregular: true }];
  }

  // Fallback when infinitive wasn't supplied: match suffix in blue
  for (const ending of candidateEndings) {
    if (lower.endsWith(ending) && word.length > ending.length) {
      return [
        { text: word.slice(0, word.length - ending.length), isEnding: false },
        { text: word.slice(word.length - ending.length), isEnding: true },
      ];
    }
  }
  return [{ text: word, isEnding: false, isIrregular: true }];
}

function analyzeParticiple(
  participle: string,
  infinitive?: string,
  group?: VerbGroup
): VerbEndingPart[] {
  const clean = participle.trim();
  const lower = clean.toLowerCase();
  const inf = infinitive?.trim().toLowerCase();
  const lexicalInfinitive = inf?.endsWith("se") ? inf.slice(0, -2) : inf;
  const g = group || (lexicalInfinitive?.endsWith("ar") ? "-ar" : lexicalInfinitive?.endsWith("er") ? "-er" : "-ir");
  const expectedEnding = g === "-ar" ? "ado" : "ido";

  if (lexicalInfinitive && lexicalInfinitive.length >= 2) {
    const baseStem = lexicalInfinitive.slice(0, -2);
    if (stripAccents(lower) === stripAccents(baseStem + expectedEnding)) {
      return [
        { text: clean.slice(0, clean.length - expectedEnding.length), isEnding: false },
        { text: clean.slice(clean.length - expectedEnding.length), isEnding: true },
      ];
    }
    // Irregular participle (hecho, dicho, visto, escrito, abierto, puesto, vuelto, roto, muerto, leído, oído...) -> WHOLE WORD RED!
    return [{ text: clean, isEnding: false, isIrregular: true }];
  }

  if (lower.endsWith(expectedEnding) && clean.length > expectedEnding.length) {
    return [
      { text: clean.slice(0, clean.length - expectedEnding.length), isEnding: false },
      { text: clean.slice(clean.length - expectedEnding.length), isEnding: true },
    ];
  }
  return [{ text: clean, isEnding: false, isIrregular: true }];
}

/**
 * Splits a single conjugated Spanish form into stem / regular-ending (blue) / irregular whole-word (red) segments.
 */
export function splitInfinitiveParts(infinitive: string): VerbEndingPart[] {
  const clean = infinitive.trim();
  const reflexive = clean.toLowerCase().endsWith("se");
  const lexical = reflexive ? clean.slice(0, -2) : clean;
  const ending = lexical.slice(-2);
  const stem = lexical.slice(0, -2);
  return [
    { text: stem, isEnding: false },
    { text: ending, isEnding: true },
    ...(reflexive ? [{ text: "se", isEnding: false, isReflexive: true } as VerbEndingPart] : []),
  ];
}

/**
 * Splits conjugated forms while keeping reflexive clitics green, regular endings
 * blue, and irregular lexical verb forms entirely red.
 */
export function splitVerbEndingParts(
  form: string,
  group: VerbGroup,
  tenseKey: string,
  infinitive?: string,
  personKey?: string
): VerbEndingPart[] {
  const trimmed = form.trim();
  if (!trimmed || trimmed === "-" || trimmed === "—") {
    return [{ text: "—", isEnding: false }];
  }

  if (trimmed.includes(" / ")) {
    const segments = trimmed.split(" / ");
    const out: VerbEndingPart[] = [];
    segments.forEach((seg, idx) => {
      if (idx > 0) out.push({ text: " / ", isEnding: false, isSeparator: true });
      out.push(...splitVerbEndingParts(seg, group, tenseKey, infinitive, personKey));
    });
    return out;
  }

  const tokens = trimmed.split(/\\s+/);
  const reflexiveInfinitive = Boolean(infinitive?.trim().toLowerCase().endsWith("se"));
  const reflexivePronouns = new Set(["me", "te", "se", "nos", "os"]);
  const isCompound = tenseKey === "preteritoPerfectoCompuesto";

  if (isCompound) {
    const clitic = reflexiveInfinitive && tokens.length >= 3 && reflexivePronouns.has(tokens[0].toLowerCase())
      ? tokens[0]
      : undefined;
    const auxiliaryIndex = clitic ? 1 : 0;
    const participleIndex = auxiliaryIndex + 1;
    if (tokens.length === participleIndex + 1) {
      const out: VerbEndingPart[] = [];
      if (clitic) {
        out.push({ text: clitic, isEnding: false, isReflexive: true });
        out.push({ text: " ", isEnding: false, isSeparator: true });
      }
      out.push({ text: tokens[auxiliaryIndex], isEnding: true });
      out.push({ text: " ", isEnding: false, isSeparator: true });
      out.push(...analyzeParticiple(tokens[participleIndex], infinitive, group));
      return out;
    }
  }

  if (tokens.length > 1) {
    const out: VerbEndingPart[] = [];
    tokens.forEach((tok, idx) => {
      if (idx > 0) out.push({ text: " ", isEnding: false, isSeparator: true });
      if (reflexiveInfinitive && idx === 0 && reflexivePronouns.has(tok.toLowerCase())) {
        out.push({ text: tok, isEnding: false, isReflexive: true });
      } else if (idx === tokens.length - 1) {
        out.push(...analyzeSingleWord(tok, infinitive, group, tenseKey, personKey));
      } else {
        out.push({ text: tok, isEnding: false });
      }
    });
    return out;
  }

  return analyzeSingleWord(trimmed, infinitive, group, tenseKey, personKey);
}

export function splitGerund(
  gerund: string,
  infinitive?: string,
  group?: VerbGroup
): VerbEndingPart[] {
  const clean = gerund.trim();
  const reflexive = clean.toLowerCase().endsWith("se");
  const lexicalGerund = reflexive ? clean.slice(0, -2) : clean;
  const inf = infinitive?.trim().toLowerCase();
  const lexicalInfinitive = inf?.endsWith("se") ? inf.slice(0, -2) : inf;
  const g = group || (lexicalInfinitive?.endsWith("ar") ? "-ar" : lexicalInfinitive?.endsWith("er") ? "-er" : "-ir");
  const expectedEnding = g === "-ar" ? "ando" : "iendo";
  let parts: VerbEndingPart[];

  if (lexicalInfinitive && lexicalInfinitive.length >= 2) {
    const baseStem = lexicalInfinitive.slice(0, -2);
    if (stripAccents(lexicalGerund.toLowerCase()) === stripAccents(baseStem + expectedEnding)) {
      parts = [
        { text: lexicalGerund.slice(0, lexicalGerund.length - expectedEnding.length), isEnding: false },
        { text: lexicalGerund.slice(lexicalGerund.length - expectedEnding.length), isEnding: true },
      ];
    } else {
      parts = [{ text: lexicalGerund, isEnding: false, isIrregular: true }];
    }
  } else if (stripAccents(lexicalGerund.toLowerCase()).endsWith(expectedEnding) && lexicalGerund.length > expectedEnding.length) {
    parts = [
      { text: lexicalGerund.slice(0, lexicalGerund.length - expectedEnding.length), isEnding: false },
      { text: lexicalGerund.slice(lexicalGerund.length - expectedEnding.length), isEnding: true },
    ];
  } else {
    parts = [{ text: lexicalGerund, isEnding: false, isIrregular: true }];
  }

  if (reflexive) {
    parts.push({ text: "se", isEnding: false, isReflexive: true });
  }
  return parts;
}

export function splitParticipleParts(
  participle: string,
  infinitive?: string,
  group?: VerbGroup
): VerbEndingPart[] {
  return analyzeParticiple(participle, infinitive, group);
}
