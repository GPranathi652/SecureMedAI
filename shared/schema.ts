import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, decimal, boolean, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  encryptedPersonalInfo: text("encrypted_personal_info"), // AES encrypted JSON
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const healthAssessments = pgTable("health_assessments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  symptoms: jsonb("symptoms").notNull(),
  vitals: jsonb("vitals").notNull(),
  riskScore: decimal("risk_score", { precision: 3, scale: 2 }).notNull(),
  riskLevel: text("risk_level").notNull(), // 'low', 'medium', 'high'
  confidence: decimal("confidence", { precision: 3, scale: 2 }).notNull(),
  recommendations: jsonb("recommendations").notNull(),
  privacyMode: boolean("privacy_mode").default(false),
  processingTime: integer("processing_time"), // milliseconds
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const modelMetrics = pgTable("model_metrics", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  version: text("version").notNull(),
  epsilon: decimal("epsilon", { precision: 10, scale: 8 }),
  delta: decimal("delta", { precision: 15, scale: 10 }),
  accuracy: decimal("accuracy", { precision: 3, scale: 2 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Insert schemas
export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  email: true,
  password: true,
});

export const insertHealthAssessmentSchema = createInsertSchema(healthAssessments).omit({
  id: true,
  userId: true,
  createdAt: true,
});

export const loginSchema = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(1, "Password is required"),
});

export const healthFormSchema = z.object({
  ageGroup: z.string().min(1, "Age group is required"),
  biologicalSex: z.string().min(1, "Biological sex is required"),
  temperature: z.number().min(95).max(110).optional(),
  heartRate: z.number().min(40).max(200).optional(),
  bloodOxygen: z.number().min(70).max(100).optional(),
  bloodPressureSystolic: z.number().min(80).max(200).optional(),
  bloodPressureDiastolic: z.number().min(50).max(130).optional(),
  symptoms: z.array(z.string()),
  symptomDuration: z.string().optional(),
  additionalNotes: z.string().optional(),
  privacyMode: z.boolean().default(false),
});

// Types
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertHealthAssessment = z.infer<typeof insertHealthAssessmentSchema>;
export type HealthAssessment = typeof healthAssessments.$inferSelect;
export type ModelMetrics = typeof modelMetrics.$inferSelect;
export type LoginRequest = z.infer<typeof loginSchema>;
export type HealthFormData = z.infer<typeof healthFormSchema>;
