import "dotenv/config";
import * as schema from '@/db/schema'
import { drizzle } from 'drizzle-orm/postgres-js'
import postgres from 'postgres';


const sql = postgres(process.env.DATABASE_URL!);
const db = drizzle(sql, { schema });




const main = async () => {
    try {
      // Delete existing data
      await db.delete(schema.years)
      await db.delete(schema.userProgress);
      await db.delete(schema.courses);
      await db.delete(schema.units);
      await db.delete(schema.lessons);
      await db.delete(schema.challenges);
      await db.delete(schema.challengeOptions);
      await db.delete(schema.challengeProgress);
      await db.delete(schema.userSubscription);
        //insert years
    await db.insert(schema.years).values([
            {id:1,name:'first primary year',available:true,icon:"book"},
            {id:2,name:'second primary year',available:false,icon:"teacher"},
            {id:3,name:'third primary year',available:false,icon:"female"},
            {id:4,name:'fourth primary year',available:false,icon:"rocket"},
            {id:5,name:'fifth primary year',available:false,icon:"girl"}
            /*import Girl from './year_svg_png/girl.png'
import Teacher from './year_svg_png/teacher.png'
import Female from './year_svg_png/female.png'
import Rocket from './year_svg_png/rocket.png'*/
/*book
teacher
female
rocket
girl*/
        ])
      // Insert courses
      await db.insert(schema.courses).values([
        { id: 1, title: "Math",yearId:1},
        { id: 3, title: "Arabic" ,yearId:1},
      ]);
  
      // Insert units
      await db.insert(schema.units).values([
        {
          id: 1,
          title: "الأعداد من 1 إلى 5",
          description: "تعلم العد الأساسي والمقارنة",
          courseId: 1,
          order: 1,
        },
      ]);
  
      // Insert lessons
      await db.insert(schema.lessons).values([
        { id: 1, title: "العد التمهيدي", unitId: 1, order: 1 },
        { id: 2, title: "التعرف على الأرقام", unitId: 1, order: 2 },
      ]);


      await db.insert(schema.challenges).values([
        // SELECT Challenge (uses challenge_options)
        {
          id: 1,
          lessonId: 2,
          type: "SELECT",
          question: "أي منها يمثل الرقم 3؟",
          order: 1,
          challengeData: { 
            explanation: "الرقم 3 مكتوب كـ '٣' في العربية" 
          },
        },
        // MATCH Challenge (uses challenge_data)
        {
          id: 2,
          lessonId: 2,
          type: "MATCH",
          question: "طابق الأرقام مع الكلمات",
          order: 2,
          challengeData: {
            pairs: [
              {
                left: { id: "1", text: "1", imageSrc: "1.png" },
                right: { id: "a", text: "واحد" }
              },
              {
                left: { id: "2", text: "2", imageSrc: "2.png" },
                right: { id: "b", text: "اثنان" }
              }
            ]
          },
        },
        // FILL Challenge (uses challenge_data)
        {
          id: 3,
          lessonId: 2,
          type: "FILL",
          question: "أكمل الجملة: 2 + ___ = 5",
          order: 3,
          challengeData: {
            correctAnswers: ["3", "ثلاثة"],
            placeholder: "___"
          },
        }
      ]);
      
      // Options for SELECT challenge (ID 1)
      await db.insert(schema.challengeOptions).values([
        {
          id: 1,
          challengeId: 1,
          text: "٣",
          correct: true,
          imageSrc: "three-symbol.png"
        },
        {
          id: 2,
          challengeId: 1,
          text: "٢",
          correct: false,
          imageSrc: "two-symbol.png"
        },
      ]);
    
      
    
    }
      catch (error) {
        console.error(error);
      }finally{
        console.log("seed finished")
      }
    }

    main()