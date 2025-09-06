import type { Express } from "express";
import { createServer, type Server } from "http";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { storage } from "./storage";
import { authMiddleware } from "./middleware/auth";
import { validateRequest } from "./middleware/validation";
import { 
  insertUserSchema, 
  loginSchema, 
  healthFormSchema,
  type User,
  type HealthFormData 
} from "@shared/schema";
import { encryptPersonalInfo, decryptPersonalInfo } from "./services/encryption";
import { assessHealthRisk } from "./services/ml-model";

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth routes
  app.post("/api/auth/register", validateRequest(insertUserSchema), async (req, res) => {
    try {
      const { username, email, password } = req.body;
      
      // Check if user exists
      const existingUser = await storage.getUserByUsername(username);
      if (existingUser) {
        return res.status(400).json({ message: "Username already exists" });
      }

      const existingEmail = await storage.getUserByEmail(email);
      if (existingEmail) {
        return res.status(400).json({ message: "Email already exists" });
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(password, 12);
      
      // Encrypt personal info
      const personalInfo = { email };
      const encryptedPersonalInfo = encryptPersonalInfo(personalInfo);

      // Create user
      const user = await storage.createUser({
        username,
        email: email,
        password: hashedPassword,
        encryptedPersonalInfo,
      });

      // Generate JWT
      const token = jwt.sign({ userId: user.id, username: user.username }, JWT_SECRET, {
        expiresIn: "7d",
      });

      res.json({ token, user: { id: user.id, username: user.username } });
    } catch (error) {
      console.error("Registration error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.post("/api/auth/login", validateRequest(loginSchema), async (req, res) => {
    try {
      const { username, password } = req.body;

      const user = await storage.getUserByUsername(username);
      if (!user) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      const validPassword = await bcrypt.compare(password, user.password);
      if (!validPassword) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      const token = jwt.sign({ userId: user.id, username: user.username }, JWT_SECRET, {
        expiresIn: "7d",
      });

      res.json({ token, user: { id: user.id, username: user.username } });
    } catch (error) {
      console.error("Login error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Health assessment route
  app.post("/api/health/assess", authMiddleware, validateRequest(healthFormSchema), async (req, res) => {
    try {
      const userId = (req as any).user.userId;
      const healthData: HealthFormData = req.body;
      
      const startTime = Date.now();

      // Assess health risk using ML model
      const assessment = await assessHealthRisk(healthData);
      
      const processingTime = Date.now() - startTime;

      // Save assessment
      const savedAssessment = await storage.createHealthAssessment({
        userId,
        symptoms: healthData.symptoms,
        vitals: {
          temperature: healthData.temperature,
          heartRate: healthData.heartRate,
          bloodOxygen: healthData.bloodOxygen,
          bloodPressureSystolic: healthData.bloodPressureSystolic,
          bloodPressureDiastolic: healthData.bloodPressureDiastolic,
        },
        riskScore: assessment.riskScore.toString(),
        riskLevel: assessment.riskLevel,
        confidence: assessment.confidence.toString(),
        recommendations: assessment.recommendations,
        privacyMode: healthData.privacyMode,
        processingTime,
      });

      res.json({
        ...assessment,
        processingTime,
        assessmentId: savedAssessment.id,
      });
    } catch (error) {
      console.error("Health assessment error:", error);
      res.status(500).json({ message: "Failed to process health assessment" });
    }
  });

  // Get user's health assessments
  app.get("/api/health/assessments", authMiddleware, async (req, res) => {
    try {
      const userId = (req as any).user.userId;
      const assessments = await storage.getUserHealthAssessments(userId);
      res.json(assessments);
    } catch (error) {
      console.error("Get assessments error:", error);
      res.status(500).json({ message: "Failed to retrieve assessments" });
    }
  });

  // Get current user info
  app.get("/api/auth/me", authMiddleware, async (req, res) => {
    try {
      const userId = (req as any).user.userId;
      const user = await storage.getUser(userId);
      
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      // Decrypt personal info
      let personalInfo = {};
      if (user.encryptedPersonalInfo) {
        try {
          personalInfo = decryptPersonalInfo(user.encryptedPersonalInfo);
        } catch (error) {
          console.error("Failed to decrypt personal info:", error);
        }
      }

      res.json({ 
        id: user.id, 
        username: user.username, 
        ...personalInfo 
      });
    } catch (error) {
      console.error("Get user error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Privacy metrics endpoint
  app.get("/api/privacy/metrics", authMiddleware, async (req, res) => {
    try {
      const metrics = await storage.getLatestModelMetrics();
      res.json(metrics || {
        epsilon: "0.1",
        delta: "1e-5",
        version: "1.0.0",
        accuracy: "0.92"
      });
    } catch (error) {
      console.error("Privacy metrics error:", error);
      res.status(500).json({ message: "Failed to retrieve privacy metrics" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
