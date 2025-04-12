import "dotenv/config";
import type { Config } from "drizzle-kit";



export default {
  schema: "./db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",  // Use dialect for Postgres, no need for driver property
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
  tablesFilter: ["!profiles"], // Ignore profile table


} satisfies Config;

