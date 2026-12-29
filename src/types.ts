export type CEFRLevel = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";

export type OsoEmotion = "calm" | "teaching" | "annoyed" | "proud" | "laughing" | "thinking";

export interface LessonExercise {
  id: string;
  type: "multiple_choice" | "fill_blank" | "reorder" | "translate";
  prompt: string;
  options?: string[];
  correctAnswer: string | string[];
  explanation: string;
  audioText?: string;
}

export type LessonAccentColor = "blue" | "emerald" | "indigo" | "amber" | "rose" | "teal" | "violet";

export interface LessonFormulaPart {
  text: string;
  label?: string;
  tone: "blue" | "emerald" | "indigo" | "amber" | "rose" | "violet" | "slate" | "teal";
}

export interface LessonFormula {
  title: string;
  parts: LessonFormulaPart[];
  note?: string;
  exampleEs: string;
  exampleRo: string;
}

export interface LessonTable {
  title: string;
  caption?: string;
  accent?: LessonAccentColor;
  headers: string[];
  rows: string[][];
}

export interface LessonChapter {
  heading: string;
  paragraphs: string[];
  highlights?: { label: string; text: string }[];
}

export interface LessonDialogueLine {
  speaker: string;
  es: string;
  ro: string;
}

export interface LessonGuide {
  accent: LessonAccentColor;
  readTimeMinutes: number;
  lead: string;
  chapters: LessonChapter[];
  formulas: LessonFormula[];
  tables: LessonTable[];
  dialogue?: {
    title: string;
    context: string;
    lines: LessonDialogueLine[];
  };
  memoryTip: string;
  spainVsLatam?: {
    spain: string;
    latam: string;
    explanation: string;
  }[];
}

export type VocabCategoryId =
  | "world"
  | "fruits"
  | "vegetables"
  | "food"
  | "animals"
  | "colors"
  | "toys"
  | "home"
  | "kitchen"
  | "clothes"
  | "body"
  | "nature"
  | "medical"
  | "dental_medicine"
  | "professions"
  | "transport"
  | "travel"
  | "shopping"
  | "school"
  | "emotions"
  | "family"
  | "verbs_core"
  | "adjectives"
  | "time"
  | "numbers"
  | "tech"
  | "sports"
  | "city_civic"
  | "connectors"
  | "phrases"
  | "law_society"
  | "science_space"
  | "materials_shapes"
  | "culture_traditions"
  | "pronouns_grammar"
  | "cooking_spices";

export interface VocabWord {
  id: string;
  es: string;
  article?: string;
  plural?: string;
  ro: string;
  pronunciation: string;
  exampleEs: string;
  exampleRo: string;
  iconKey: string;
  colorHex?: string;
  note?: string;
  nationality?: string;
  language?: string;
  group?: string;
  isAttraction?: boolean;
  flagCode?: string;
  badgeText?: string;
}

export interface VocabCategory {
  id: VocabCategoryId;
  titleRo: string;
  titleEs: string;
  description: string;
  accent: LessonAccentColor;
  bannerImage?: string;
  grammarTip: string;
  words: VocabWord[];
}

export interface Lesson {
  id: string;
  level: CEFRLevel;
  title: string;
  subtitle: string;
  category:
    | "Fonetică"
    | "Gramatică"
    | "Vocabular"
    | "Timpuri Verbale"
    | "Expresii și Argou"
    | "Cultură"
    | "Fonética"
    | "Gramática"
    | "Vocabulario"
    | "Tiempos Verbales"
    | "Expresiones y Jerga"
    | "Cultura";
  estimatedMinutes: number;
  overview: string;
  keyRules: {
    rule: string;
    description: string;
    examples: { es: string; en?: string; ro?: string; note?: string }[];
  }[];
  castellanoNuance: string;
  commonPitfalls: string[];
  exercises: LessonExercise[];
}

export interface ChatCorrection {
  original: string;
  corrected: string;
  explanation: string;
  type: "grammar" | "vocab" | "castellano_nuance" | "spelling";
}

export interface ChatMessage {
  id: string;
  sender: "user" | "oso";
  text: string;
  timestamp: string;
  emotion?: OsoEmotion;
  corrections?: ChatCorrection[];
  peninsularTip?: string;
  cefrFeedback?: {
    estimatedLevel: CEFRLevel;
    score: number;
    encouragement: string;
  };
  audioText?: string;
  romanianTranslation?: string;
}

export interface PracticeScenario {
  id: string;
  title: string;
  titleRo?: string;
  level: CEFRLevel;
  location: string;
  description: string;
  descriptionRo?: string;
  starterPrompt: string;
  suggestedPhrases: string[];
  icon: string;
}

export interface TenseConjugation {
  name: string;
  whenToUse: string;
  conjugation: {
    yo: string;
    tú: string;
    él: string;
    nosotros: string;
    vosotros: string;
    ellos: string;
    usted?: string;
    ustedes?: string;
  };
  irregularPersons?: string[];
}

export interface VerbEntry {
  infinitive: string;
  translation: string;
  isIrregular: boolean;
  irregularityType?: string;
  group: "-ar" | "-er" | "-ir";
  gerund: string;
  participle: string;
  level: CEFRLevel;
  tenses: {
    presente: TenseConjugation;
    preteritoPerfectoCompuesto: TenseConjugation;
    preteritoIndefinido: TenseConjugation;
    preteritoImperfecto: TenseConjugation;
    futuroSimple: TenseConjugation;
    condicionalSimple: TenseConjugation;
    presenteSubjuntivo: TenseConjugation;
    imperfectoSubjuntivo: TenseConjugation;
    imperativoAfirmativo?: TenseConjugation;
    [key: string]: TenseConjugation | undefined;
  };
  peninsularIdioms?: { phrase: string; meaning: string }[];
  commonMistakesToAvoid?: string;
}

export interface AlignmentPair {
  id: number;
  sourceToken: string;
  targetToken: string;
  targetOrder?: number;
  color: string;
  role: string;
  lemma?: string;
  explanation: string;
  contextNote?: string;
}

export interface TenseDetail {
  tenseName: string;
  verbForm?: string;
  explanation: string;
  timeMarkers?: string[];
  whyInSpain?: string;
}

export interface TranslationBreakdown {
  sourceText: string;
  translatedText: string;
  sourceLanguage: "es" | "ro" | "en" | "auto";
  targetLanguage: "es" | "ro" | "en";
  alignmentPairs: AlignmentPair[];
  tensesDetected: string[];
  tenseDetails?: TenseDetail[];
  castellanoAdvice: string;
  alternativePhrasings?: { text: string; register: string }[];
}

export type AvatarPreset =
  | "google"
  | "custom"
  | "blue"
  | "indigo"
  | "emerald"
  | "amber"
  | "rose"
  | "violet";

export interface UserAccountProfile {
  uid: string;
  displayName: string;
  email: string;
  photoURL: string;
  avatarPreset: AvatarPreset;
  customAvatarDataUrl?: string;
}

export interface UserProgress {
  xp: number;
  level: CEFRLevel;
  streakDays: number;
  longestStreak?: number;
  lastStreakDate?: string; // local YYYY-MM-DD
  lastActiveDate: string;
  todayActionDate?: string; // local YYYY-MM-DD
  todayActionsCount?: number;
  completedLessonIds: string[];
  messagesCount: number;
  voiceCallsCount: number;
  verbsPracticedCount: number;
  wordsLearnedCount: number;
  accuracyRate: number; // 0-100
  favoriteVerbIds: string[];
  skillBreakdown: {
    grammar: number;
    vocabulary: number;
    pronunciation: number;
    peninsularIdioms: number;
  };
}
