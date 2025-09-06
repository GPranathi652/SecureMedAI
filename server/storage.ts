import { 
  users, 
  healthAssessments, 
  modelMetrics,
  type User, 
  type InsertUser,
  type HealthAssessment,
  type InsertHealthAssessment,
  type ModelMetrics
} from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  createHealthAssessment(assessment: InsertHealthAssessment): Promise<HealthAssessment>;
  getUserHealthAssessments(userId: string): Promise<HealthAssessment[]>;
  getLatestModelMetrics(): Promise<ModelMetrics | undefined>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async createHealthAssessment(assessment: InsertHealthAssessment): Promise<HealthAssessment> {
    const [healthAssessment] = await db
      .insert(healthAssessments)
      .values(assessment)
      .returning();
    return healthAssessment;
  }

  async getUserHealthAssessments(userId: string): Promise<HealthAssessment[]> {
    const assessments = await db
      .select()
      .from(healthAssessments)
      .where(eq(healthAssessments.userId, userId))
      .orderBy(desc(healthAssessments.createdAt));
    return assessments;
  }

  async getLatestModelMetrics(): Promise<ModelMetrics | undefined> {
    const [metrics] = await db
      .select()
      .from(modelMetrics)
      .orderBy(desc(modelMetrics.createdAt))
      .limit(1);
    return metrics || undefined;
  }
}

export const storage = new DatabaseStorage();
