import { LessonGuide } from "../types";
import { LESSON_GUIDES_PART_1 } from "./lessonGuidesPart1";
import { LESSON_GUIDES_PART_2 } from "./lessonGuidesPart2";
import { LESSON_GUIDES_PART_3 } from "./lessonGuidesPart3";
import { LESSON_GUIDES_PART_4 } from "./lessonGuidesPart4";

export const LESSON_GUIDES: Record<string, LessonGuide> = {
  ...LESSON_GUIDES_PART_1,
  ...LESSON_GUIDES_PART_2,
  ...LESSON_GUIDES_PART_3,
  ...LESSON_GUIDES_PART_4,
};
