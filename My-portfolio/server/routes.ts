import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api, errorSchemas } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Seed data
  await seedData();

  // API Routes
  app.get(api.services.list.path, async (_req, res) => {
    const services = await storage.getServices();
    res.json(services);
  });

  app.get(api.blog.list.path, async (_req, res) => {
    const posts = await storage.getBlogPosts();
    res.json(posts);
  });

  app.post(api.contact.submit.path, async (req, res) => {
    try {
      const input = api.contact.submit.input.parse(req.body);
      const message = await storage.createMessage(input);
      res.status(201).json(message);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  return httpServer;
}

async function seedData() {
  await storage.seedServices([
    {
      title: "Strategic Content Partnerships",
      description: "Monthly strategy sessions, competitive intelligence, positioning work, plus 6-8 content assets. Think fractional brand strategist + content lead.",
      price: "₦75K/month",
      features: [
        "3-month minimum commitment",
        "Monthly strategy sessions",
        "6-8 strategic content pieces"
      ],
      icon: "Sparkles",
      isPopular: false
    },
    {
      title: "Brand Strategy Intensives",
      description: "Deep strategic work for businesses ready to clarify their positioning, messaging, and go-to-market strategy.",
      price: "₦180K one-time",
      features: [
        "Competitive intelligence audit",
        "Positioning framework",
        "Messaging playbook"
      ],
      icon: "Target",
      isPopular: true
    },
    {
      title: "Grant Writing",
      description: "For NGOs and social enterprises seeking funding. Proposal development, funder alignment, and impact narrative.",
      price: "₦60K per proposal",
      features: [
        "Research & funder alignment",
        "Proposal development",
        "Impact narrative framing"
      ],
      icon: "TrendingUp",
      isPopular: false
    }
  ]);

  await storage.seedBlogPosts([
    {
      title: "Why Your Content Isn't Working: The Positioning Problem No One Talks About",
      excerpt: "Most businesses blame 'the algorithm' when their content doesn't perform. But the real problem isn't distribution—it's positioning. If your content sounds like everyone else in your industry, no amount of posting will differentiate you.",
      date: "January 2, 2025",
      category: "Brand Strategy",
      slug: "content-not-working"
    },
    {
      title: "How Strategic Narrative Development Secured $30,000 in Grant Funding",
      excerpt: "When a social enterprise came to me, they had a solid program but kept getting rejected by funders. The problem wasn't their work—it was how they talked about their work. Here's what we changed...",
      date: "January 9, 2025",
      category: "Case Studies",
      slug: "strategic-narrative-funding"
    },
    {
      title: "Stop Hiring Content Writers. Here's What You Actually Need.",
      excerpt: "If you're hiring 'content writers,' you're solving the wrong problem. Most businesses don't have a content problem. They have a strategy problem disguised as a content problem.",
      date: "January 16, 2025",
      category: "Industry Insights",
      slug: "stop-hiring-writers"
    }
  ]);
}
