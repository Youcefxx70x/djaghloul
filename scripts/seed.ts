import "dotenv/config";
import * as schema from "@/db/schema";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { SlideOutLeft } from "react-native-reanimated";

const sql = postgres(process.env.DATABASE_URL!);
const db = drizzle(sql, { schema });

async function seed() {
  // ── 1) WIPE everything ──
  await db.delete(schema.challengeOptions);
  await db.delete(schema.challenges);
  await db.delete(schema.userProgress);
  await db.delete(schema.challengeProgress);
  await db.delete(schema.lessons);
  await db.delete(schema.units);
  await db.delete(schema.courses);
  await db.delete(schema.years);


  // ── 2) INSERT years ──
  await db.insert(schema.years).values([
    { id: 1, name: 'first primary year',  available: true,  icon: 'book'    },
    { id: 2, name: 'second primary year', available: false, icon: 'teacher' },
    { id: 3, name: 'third primary year',  available: false, icon: 'female'  },
    { id: 4, name: 'fourth primary year', available: false, icon: 'rocket'  },
    { id: 5, name: 'fifth primary year',  available: false, icon: 'girl'    },
  ]);

  // ── 3) INSERT courses ──
  await db.insert(schema.courses).values([
    { id: 1, title: 'Math',   yearId: 1 },
    { id: 2, title: 'Arabic', yearId: 1 },
  ]);

  // ── 4) INSERT units ──
  await db.insert(schema.units).values([
    { id: 1, title: "الأعداد من 1 إلى 5",       description: "تعلم العد الأساسي والمقارنة", courseId: 1, order: 1 },
    { id: 2, title: "Shapes & Patterns",       description: "Identify basic shapes and patterns",   courseId: 1, order: 2 },
    { id: 3, title: "Intro to Subtraction",     description: "Learn how to take away within 5",       courseId: 1, order: 3 },
    { id: 4, title: "الحروف العربية",          description: "تعلم الأبجدية",                         courseId: 2, order: 1 },
    { id: 5, title: "كلمات بسيطة",             description: "كلمات ومفردات أساسية",                  courseId: 2, order: 2 },
  ]);

  // ── 5) INSERT lessons ──
  await db.insert(schema.lessons).values([
    { id:  1, title: "العد التمهيدي",         unitId: 1, order: 1 },
    { id:  2, title: "التعرف على الأرقام",     unitId: 1, order: 2 },
    { id:  3, title: "Recognize Shapes",      unitId: 2, order: 1 },
    { id:  4, title: "Complete the Pattern",  unitId: 2, order: 2 },
    { id:  5, title: "Subtract within 5",     unitId: 3, order: 1 },
    { id:  6, title: "Word Problems",         unitId: 3, order: 2 },
    { id:  7, title: "حرف الألف",             unitId: 4, order: 1 },
    { id:  8, title: "حرف الباء",             unitId: 4, order: 2 },
    { id:  9, title: "كلمة واحد",             unitId: 5, order: 1 },
    { id: 10, title: "كلمة اثنان",            unitId: 5, order: 2 },
  ]);

  // ── 6) DYNAMICALLY seed challenges for EVERY lesson ──
  const lessons = await db.select().from(schema.lessons);

  for (const lesson of lessons) {
    // a) SELECT challenge
    // ── Example: converting a single “select” object to SELECT format ──

const [sl] = await db
  .insert(schema.challenges)
  .values({
    lessonId: lesson.id,           // ← e.g. 44 or whatever lesson ID
    type: "SELECT",
    // Only the Arabic question (no image field):
    question: "ما هي وضعية الطالب بالنسبة للأستاذة ؟",
    order: 6,           // ← e.g. 1, 2, etc.
    // Only the Arabic explanation goes into challengeData.explanation
    challengeData: {
      explanation: "الطالب مقابل المعلم مباشرةً"
    },
  })
  .returning();

await db.insert(schema.challengeOptions).values([
  // Insert each Arabic option, marking the correct one as `correct: true`
  { challengeId: sl.id, text: "مقابل", correct: true  },
  { challengeId: sl.id, text: "أمام",   correct: false },
  { challengeId: sl.id, text: "بجانب",  correct: false },
  { challengeId: sl.id, text: "خلف",    correct: false },
]);

    const [sel] = await db
      .insert(schema.challenges)
      .values({
        lessonId: lesson.id,
        type: "SELECT",
        question: `Select the correct option for lesson ${lesson.id}`,
        order: 1,
        challengeData: { explanation: `Explanation for lesson ${lesson.id}` },
      })
      .returning();

    await db.insert(schema.challengeOptions).values([
      { challengeId: sel.id, text: "Option A", correct: true  },
      { challengeId: sel.id, text: "Option B", correct: false },
      { challengeId: sel.id, text: "Option C", correct: false },
    ]);

    // b) MATCH challenge
    await db.insert(schema.challenges).values({
      lessonId: lesson.id,
      type: "MATCH",
      question: `Match the Arabic letter to its English equivalent for lesson ${lesson.id}`,
      order: 2,
      challengeData: {
        left: [
          { value: "ا" },
          { value: "ب" }
        ],
        right: [
          { value: "A" },
          { value: "B" }
        ],
        pairs: [
          { left: "ا", right: "A" },
          { left: "ب", right: "B" }
        ]
      }
    });
    // ── Example: converting a single “drag” object to DRAG_GAME format ──

await db.insert(schema.challenges).values({
  lessonId: lesson.id,           // ← replace with the actual lesson ID
  type: "DRAG_GAME",
  // Only the Arabic question:
  question: "ادخل حسب اللون الأحمر = 1، الأزرق = 3، الأخضر = 2.",
  order: 7,           // ← replace with the desired ordering (e.g. 1, 2, …)
  // Only the Arabic explanation:
  explanation: "مطلوب: الأحمر = 1، الأزرق = 3، الأخضر = 2",
  challengeData: {
    requiredShapes: {
      bullerdred: 1,
      bullerdblue: 3,
      bullerdgreen: 2,
    },
    initialShapes: {
      bullerdred: 0,
      bullerdblue: 0,
      bullerdgreen: 0,
    },
  },
});


    // c) DRAG_DROP_MULTIPLE challenge
    const dropZones = [{ position: 1 }];
    const underscorePlaceholder = '_';

    await db.insert(schema.challenges).values({
      lessonId: lesson.id,
      type: "DRAG_DROP_MULTIPLE",
      question: `Fill in the blank: ${lesson.id} + ${underscorePlaceholder} = ${lesson.id + 1}`,
      order: 3,
      challengeData: {
        dropZones : [{ position: 1 }],
        options:   [{ value: lesson.id }, { value: lesson.id + 1 }],
        correct:   [{ zone: 1, value: lesson.id + 1 }],
      },
    });

    // ── Example: converting a “fill”/“drag_multiple” object to DRAG_DROP_MULTIPLE ──

// Two blanks → two drop zones

await db.insert(schema.challenges).values({
  lessonId: lesson.id,
  type: "DRAG_DROP_MULTIPLE",
  question: `املأ الفراغات: ${underscorePlaceholder} + ${underscorePlaceholder} = ٣`,
  order: 5,
  challengeData: {
    dropZones : [{ position: 1 }, { position: 2 }], // [{ position:1 }, { position:2 }]
    options: [
      { value: "واحد" },
      { value: "اثنان" },
      { value: "ثلاثة" }
    ],
    correct: [
      { zone: 1, value: "اثنان" }, // e.g. second option
      { zone: 2, value: "واحد" }   // e.g. first option
    ],
  },
});



    // d) DRAG_GAME challenge
   // d) DRAG_GAME challenge
await db.insert(schema.challenges).values({
  lessonId: lesson.id,
  type: "DRAG_GAME",
  question: `Drag the shapes to complete the pattern for lesson ${lesson.id}`,
  order: 4,
  explanation: "You need 3 circles, 2 squares, and 1 triangle in the drop zone.", // Moved to top-level
  challengeData: { // Removed explanation from here
    requiredShapes: {
      circle: 3,
      square: 2,
      triangle: 1,
    },
    initialShapes: {
      circle: 1,
    }
  },
});

  }

  console.log("✅ Seed complete — every lesson has SELECT, MATCH, DRAG_DROP_MULTIPLE & DRAG_GAME!");
  process.exit(0);
}

seed().catch((err) => {
  console.error("🚨 Seed error:", err);
  process.exit(1);
});
