import "dotenv/config";
import * as schema from '@/db/schema';
import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';

const sql = postgres(process.env.DATABASE_URL!);
const db = drizzle(sql, { schema });

const main = async () => {
  try {
    // ── wipe existing data ──
    await db.delete(schema.years);
    await db.delete(schema.userProgress);
    await db.delete(schema.courses);
    await db.delete(schema.units);
    await db.delete(schema.lessons);
    await db.delete(schema.challenges);
    await db.delete(schema.challengeOptions);
    await db.delete(schema.challengeProgress);
    await db.delete(schema.userSubscription);

    // ── original years ──
    await db.insert(schema.years).values([
      { id: 1, name: 'first primary year',  available: true,  icon: 'book'    },
      { id: 2, name: 'second primary year', available: false, icon: 'teacher' },
      { id: 3, name: 'third primary year',  available: false, icon: 'female'  },
      { id: 4, name: 'fourth primary year', available: false, icon: 'rocket'  },
      { id: 5, name: 'fifth primary year',  available: false, icon: 'girl'    },
    ]);

    // ── original courses ──
    await db.insert(schema.courses).values([
      { id: 1, title: 'Math',   yearId: 1 },
      { id: 3, title: 'Arabic', yearId: 1 },
    ]);

    // ── units: original + new ──
    await db.insert(schema.units).values([
      // original unit
      {
        id: 1,
        title: "الأعداد من 1 إلى 5",
        description: "تعلم العد الأساسي والمقارنة",
        courseId: 1,
        order: 1,
      },
      // new units for Math
      {
        id: 4,
        title: "Shapes & Patterns",
        description: "Identify basic shapes and simple patterns",
        courseId: 1,
        order: 4,
      },
      {
        id: 5,
        title: "Intro to Subtraction",
        description: "Learn how to take away within 5",
        courseId: 1,
        order: 5,
      },
    ]);

    // ── lessons: original + new ──
    await db.insert(schema.lessons).values([
      // original lessons
      { id: 1, title: "العد التمهيدي", unitId: 1, order: 1 },
      { id: 2, title: "التعرف على الأرقام", unitId: 1, order: 2 },
      // new lessons for Shapes & Patterns (unitId=4)
      { id: 7, title: "Recognize Shapes",       unitId: 4, order: 1 },
      { id: 8, title: "Complete the Pattern",   unitId: 4, order: 2 },
      // new lessons for Intro to Subtraction (unitId=5)
      { id: 9,  title: "Subtract within 5",         unitId: 5, order: 1 },
      { id: 10, title: "Subtraction Word Problems", unitId: 5, order: 2 },
    ]);

    // ── challenges: original + new ──
    await db.insert(schema.challenges).values([
      // original challenges (lessonId=2)
      {
        id: 1, lessonId: 2, type: "SELECT",
        question: "أي منها يمثل الرقم 3؟",
        order: 1,
        challengeData: { explanation: "الرقم 3 مكتوب كـ '٣' في العربية" },
      },
      {
        id: 2, lessonId: 2, type: "MATCH",
        question: "طابق الأرقام مع الكلمات",
        order: 2,
        challengeData: {
          pairs: [
            { left:{id:"1",text:"1"}, right:{id:"a",text:"واحد"} },
            { left:{id:"2",text:"2"}, right:{id:"b",text:"اثنان"} },
          ]
        },
      },
    

      // new for lesson 7 (Shapes & Patterns)
      {
        id: 12, lessonId: 7, type: "SELECT",
        question: "Which one is a triangle?",
        order: 1,
        challengeData: { explanation: "A triangle has 3 sides." },
      },
      {
        id: 13, lessonId: 7, type: "MATCH",
        question: "Match shape name to number of sides",
        order: 2,
        challengeData: {
          pairs: [
            { left:{id:"l1",text:"Square"},   right:{id:"r1",text:"4"} },
            { left:{id:"l2",text:"Triangle"}, right:{id:"r2",text:"3"} },
          ]
        },
      },

      // new for lesson 8 (Complete the Pattern)
      {
        id: 14, lessonId: 8, type: "ORDER",
        question: "Fill in the blank: ▲ ● ▲ ● ___",
        order: 1,
        challengeData: null,
      },
      {
        id: 15, lessonId: 8, type: "DRAG_DROP_MULTIPLE",
        question: "Complete: ● ▲ ● ___ ▲",
        order: 2,
        challengeData: {
          dropZones: [{ position: 1 }],
          options:   [{ value: "●" }, { value: "▲" }],
          correct:   [{ zone: 1, value: "●" }],
        },
      },

      // new for lesson 9 (Subtract within 5)
      {
        id: 16, lessonId: 9, type: "SELECT",
        question: "What is 5 − 2?",
        order: 1,
        challengeData: { explanation: "5 minus 2 equals 3." },
      },
      {
        id: 17, lessonId: 9, type: "ORDER",
        question: "Arrange these differences from smallest to largest: 5−3, 4−1, 5−4",
        order: 2,
        challengeData: null,
      },

      // new for lesson 10 (Subtraction Word Problems)
      {
        id: 18, lessonId: 10, type: "MATCH",
        question: "Match problem to answer",
        order: 1,
        challengeData: {
          pairs: [
            { left:{id:"w1",text:"You have 4 apples, eat 1."}, right:{id:"a1",text:"3"} },
            { left:{id:"w2",text:"5 candies, give away 2."}, right:{id:"a2",text:"3"} },
          ]
        },
      },
      {
        id: 19, lessonId: 10, type: "DRAG_DROP_MULTIPLE",
        question: "Solve: 4 − _ = 2",
        order: 2,
        challengeData: {
          dropZones: [{ position: 1 }],
          options:   [{ value: 1 }, { value: 2 }, { value: 3 }],
          correct:   [{ zone: 1, value: 2 }],
        },
      },
    ]);

    // ── challengeOptions for SELECT & ORDER ──
    await db.insert(schema.challengeOptions).values([
      // original SELECT (id=1)
      { id: 1, challengeId: 1, text: "٣", correct: true  },
      { id: 2, challengeId: 1, text: "٢", correct: false },
    
      // new SELECT #12
      { id: 20, challengeId: 12, text: "●", correct: false },
      { id: 21, challengeId: 12, text: "▲", correct: true  },
      { id: 22, challengeId: 12, text: "■", correct: false },
    
      // new ORDER #14  ← **added correct: false**
      { id: 23, challengeId: 14, text: "▲", correct: false },
      { id: 24, challengeId: 14, text: "●", correct: false },
    
      // new SELECT #16
      { id: 25, challengeId: 16, text: "2", correct: false },
      { id: 26, challengeId: 16, text: "3", correct: true  },
      { id: 27, challengeId: 16, text: "4", correct: false },
    
      // new ORDER #17  ← **added correct: false**
      { id: 28, challengeId: 17, text: "5−3", correct: false },
      { id: 29, challengeId: 17, text: "4−1", correct: false },
      { id: 30, challengeId: 17, text: "5−4", correct: false },
    ]);

    console.log("✅ Seed script finished!");
  } catch (err) {
    console.error("Seed error:", err);
  } finally {
    process.exit();
  }
};

main();
