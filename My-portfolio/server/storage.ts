import { db } from "./db";
import { 
  messages, services, blogPosts,
  type InsertMessage, type Message,
  type InsertService, type Service,
  type InsertBlogPost, type BlogPost
} from "@shared/schema";

export interface IStorage {
  // Messages
  createMessage(message: InsertMessage): Promise<Message>;
  
  // Services
  getServices(): Promise<Service[]>;
  seedServices(services: InsertService[]): Promise<void>;
  
  // Blog Posts
  getBlogPosts(): Promise<BlogPost[]>;
  seedBlogPosts(posts: InsertBlogPost[]): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async createMessage(insertMessage: InsertMessage): Promise<Message> {
    const [message] = await db
      .insert(messages)
      .values(insertMessage)
      .returning();
    return message;
  }

  async getServices(): Promise<Service[]> {
    // Sort by id to maintain order
    return await db.select().from(services).orderBy(services.id);
  }

  async seedServices(insertServices: InsertService[]): Promise<void> {
    const existing = await db.select().from(services);
    if (existing.length === 0) {
      await db.insert(services).values(insertServices);
    }
  }

  async getBlogPosts(): Promise<BlogPost[]> {
    return await db.select().from(blogPosts).orderBy(blogPosts.id);
  }

  async seedBlogPosts(insertPosts: InsertBlogPost[]): Promise<void> {
    const existing = await db.select().from(blogPosts);
    if (existing.length === 0) {
      await db.insert(blogPosts).values(insertPosts);
    }
  }
}

export const storage = new DatabaseStorage();
