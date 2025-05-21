import { relations } from "drizzle-orm";
import { boolean, integer, jsonb, pgEnum, pgSchema, pgTable, PgTableExtraConfig, serial, text, timestamp, uuid } from "drizzle-orm/pg-core";

/////////////////////////////////
// Years Table (for grade levels)
export const years = pgTable("years", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  available:boolean().notNull().default(false),
  icon:text().notNull() // e.g., "1st Grade", "2nd Grade", etc.
});

export const yearsRelations = relations(years, ({ many }) => ({
  courses: many(courses), // Each year has many courses.
}));

/////////////////////////////////
// Courses Table (tied to a specific year)
export const courses = pgTable("courses", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  imageSrc: text("image_src"),
  yearId: integer("year_id").references(() => years.id, { onDelete: 'cascade' }), // Link to years table.
});

export const coursesRelations = relations(courses, ({ one, many }) => ({
  year: one(years, {
    fields: [courses.yearId],
    references: [years.id],
  }),
  userProgress: many(userProgress),
  units: many(units),
}));

/////////////////////////////////
// User Progress Table
export const userProgress = pgTable("user_progress", {
  userId: uuid("user_id").primaryKey(),
  userName: text("user_name").notNull().default("user"),
  activeCourseId: integer("active_course_id").references(() => courses.id, { onDelete: 'cascade' }),
  hearts: integer("hearts").notNull().default(5),
  points: integer("points").notNull().default(0),
});

export const userProgressRelations = relations(userProgress, ({ one }) => ({
  activeCourse: one(courses, {
    fields: [userProgress.activeCourseId],
    references: [courses.id],
  }),
}));

/////////////////////////////////
// Units Table (courses determine the year, so no direct year link here)
export const units = pgTable("units", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  courseId: integer("course_id").references(() => courses.id, { onDelete: 'cascade' }),
  order: integer("order").notNull(),
});

export const unitRelations = relations(units, ({ one, many }) => ({
  course: one(courses, {
    fields: [units.courseId],
    references: [courses.id],
  }),
  lessons: many(lessons),
}));

/////////////////////////////////
// Lessons Table
export const lessons = pgTable("lessons", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  unitId: integer("unit_id").references(() => units.id, { onDelete: 'cascade' }),
  order: integer("order").notNull(),
});

export const lessonRelations = relations(lessons, ({ many, one }) => ({
  unit: one(units, {
    fields: [lessons.unitId],
    references: [units.id],
  }),
  challenges: many(challenges),
}));

/////////////////////////////////
// Challenges Table with Extended Types
export const challengesEnum = pgEnum("type", [
  "SELECT",
  "ORDER",
  "DRAG_GAME",
  //"FILL",    // For fill in the blanks //to be removed
  "MATCH",   // For matching challenges
  "DRAG_DROP_MULTIPLE",   // For fill in the blanks 
  //"COUNT",   // For counting challenges
]);

export const challenges = pgTable("challenges", {
  id: serial("id").primaryKey(),
  lessonId: integer("lesson_id").references(() => lessons.id, { onDelete: 'cascade' }),
  type: challengesEnum("type").notNull(),
  question: text("question").notNull(),
  order: integer("order").notNull(),

  // Add to challenges:
   explanation: text("explanation"), // For post-answer feedback
// Change challenge_data to JSONB:
    challengeData: jsonb("challenge_data"), // Optional JSON/text field for extra challenge-specific data
});

export const challengesRelations = relations(challenges, ({ one, many }) => ({
  lesson: one(lessons, {
    fields: [challenges.lessonId],
    references: [lessons.id],
  }),
  challengeOptions: many(challengeOptions),
  challengeProgresses: many(challengeProgress),
}));

/////////////////////////////////
// Challenge Options Table
export const challengeOptions = pgTable("challenge_options", {
  id: serial("id").primaryKey(),
  challengeId: integer("challenge_id").references(() => challenges.id, { onDelete: 'cascade' }),
  text: text("text").notNull(),
  correct: boolean("correct").notNull(),
  imageSrc: text("image"),
  audioSrc: text("audio"),
});

export const challengeOptionsRelations = relations(challengeOptions, ({ one }) => ({
  challenge: one(challenges, {
    fields: [challengeOptions.challengeId],
    references: [challenges.id],
  }),
}));

/////////////////////////////////
// Challenge Progress Table
export const challengeProgress = pgTable("challenge_progress", {
  id: serial("id").primaryKey(),
  challengeId: integer("challenge_id").references(() => challenges.id, { onDelete: 'cascade' }),
  userId: text("user_id").notNull(),
  completed: boolean("completed").notNull().default(false),
});

export const challengeProgressRelations = relations(challengeProgress, ({ one }) => ({
  challenge: one(challenges, {
    fields: [challengeProgress.challengeId],
    references: [challenges.id],
  }),
}));

/////////////////////////////////
// User Subscription Table
export const userSubscription = pgTable("user_subscription", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull().unique(),
  stripeCustomerId: text("stripe_customer_id").notNull().unique(),
  stripeSubscriptionId: text("stripe_subscription_id").notNull().unique(),
  stripePriceId: text("stripe_price_id").notNull(),
  stripeCurrentPeriodEnd: timestamp("stripe_current_period_end").notNull(),
});



/*indexes
// Example for courses:
yearId: integer("year_id").references(() => years.id, { onDelete: 'cascade' }).index(),
*/

// Add this to your schema.ts file

/*
export const profiles = pgTable(
    "profiles",
    {
      id: text("id").primaryKey(),
      // Add $noInfer as a table extra
    },
    () => [
      // This is the new array-based config syntax
      { $noInfer: true } as unknown as PgTableExtraConfig
    ]
  );*/