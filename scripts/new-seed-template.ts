import "dotenv/config";
import * as schema from "@/db/schema";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { SlideOutLeft } from "react-native-reanimated";
import { newExercises } from "~/scripts/new";
const sql = postgres(process.env.DATABASE_URL!);
const db = drizzle(sql, { schema });

async function seed() {
    
  await db.delete(schema.challengeOptions);
  await db.delete(schema.challenges);
  await db.delete(schema.userProgress);
  await db.delete(schema.challengeProgress);
  await db.delete(schema.lessons);
//   await db.delete(schema.units);
//   await db.delete(schema.courses);
//   await db.delete(schema.years);


//   await db.insert(schema.years).values([
//     { id: 1, name: 'first primary year',  available: true,  icon: 'book'    },
//     { id: 2, name: 'second primary year', available: false, icon: 'teacher' },
//     { id: 3, name: 'third primary year',  available: false, icon: 'female'  },
//     { id: 4, name: 'fourth primary year', available: false, icon: 'rocket'  },
//     { id: 5, name: 'fifth primary year',  available: false, icon: 'girl'    },
//   ]);

//   await db.insert(schema.courses).values([
//     { id: 1, title: 'Math',   yearId: 1 },
//     { id: 2, title: 'Arabic', yearId: 1 },
//   ]);


//    await db.insert(schema.units).values([
//     { id: 1, title: "الأعداد من 1 إلى 5",       description: "تعلم العد الأساسي والمقارنة", courseId: 1, order: 1 },
//     { id: 2, title: "Shapes & Patterns",       description: "Identify basic shapes and patterns",   courseId: 1, order: 2 },
//     { id: 3, title: "Intro to Subtraction",     description: "Learn how to take away within 5",       courseId: 1, order: 3 },
//     { id: 4, title: "الحروف العربية",          description: "تعلم الأبجدية",                         courseId: 2, order: 1 },
//     { id: 5, title: "كلمات بسيطة",             description: "كلمات ومفردات أساسية",                  courseId: 2, order: 2 },
//   ]);


  await db.insert(schema.lessons).values([
    { id:  1, title: "العد التمهيدي",         unitId: 1, order: 1 },
    { id:  2, title: "التعرف على الأرقام",     unitId: 1, order: 2 },
    { id:  3, title: "Recognize Shapes",      unitId: 1, order: 3 },
     { id:  4, title: "Complete the Pattern",  unitId: 1, order:4 },
     { id:  5, title: "Subtract within 5",     unitId: 1, order: 5 },
     { id:  6, title: "Word Problems",         unitId: 1, order: 6 },
     { id:  7, title: "حرف الألف",             unitId: 1, order: 7 },
     { id:  8, title: "حرف الباء",             unitId: 1, order: 8 },
     { id:  9, title: "كلمة واحد",             unitId: 1, order: 9 },
     { id: 10, title: "كلمة اثنان",            unitId: 1, order: 10 },
      { id: 11, title: "كلمة ثلاثة",            unitId: 1, order: 11 },
      { id: 12, title: "كلمة أربعة",            unitId: 1, order: 12 },
      // { id: 13, title: "كلمة خمسة",             unitId: 2, order: 3 },
      // { id: 14, title: "كلمة ستة",              unitId:2, order: 4 },
      // { id: 15, title: "كلمة سبعة",             unitId: 2, order: 5 },
      // { id: 16, title: "كلمة ثمانية",           unitId: 2, order: 6 },
      // { id: 17, title: "كلمة تسعة",             unitId: 2, order: 7 },
      // { id: 18, title: "كلمة عشرة",             unitId: 2, order:8 },
   ]);

  for (const challenge of newExercises) {
    switch (challenge.type) {
      case "SELECT": {
        const [sel] = await db
          .insert(schema.challenges)
          .values({
            lessonId: challenge.lessonId,
            type: challenge.type,
            question: challenge.question,
            order: challenge.order,
            challengeData: challenge.challengeData
          })
          .returning();

        if (challenge.challengeOptions) {
          await db.insert(schema.challengeOptions).values(
            challenge.challengeOptions.map(opt => ({
              challengeId: sel.id,
              text: opt.text,
              correct: opt.correct
            }))
          );
        }
        break;

      } 
      case "MATCH": {
        await db.insert(schema.challenges).values({
          lessonId: challenge.lessonId,
          type: challenge.type,
          question: challenge.question,
          order: challenge.order,
          challengeData: challenge.challengeData
        });
        break;
      }
      case "DRAG_GAME": {
        await db.insert(schema.challenges).values({
          lessonId: challenge.lessonId,
          type: challenge.type,
          question: challenge.question,
          order: challenge.order,
          explanation: challenge.explanation,
          challengeData: challenge.challengeData
        });
        break;
      }
      case "DRAG_DROP_MULTIPLE": {
        await db.insert(schema.challenges).values({
          lessonId: challenge.lessonId,
          type: challenge.type,
          question: challenge.question,
          order: challenge.order,
          challengeData: challenge.challengeData
        });
        break;
      }
    }
  }

  console.log("✅ Seed complete — All exercises have been added!");
  process.exit(0);

}


seed().catch((err) => {
  console.error("🚨 Seed error:", err);
  process.exit(1);

});
