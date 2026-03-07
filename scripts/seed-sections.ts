import { config } from "dotenv";
config({ path: ".env.local" });

import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { sections } from "../src/db/schema";

const sql = neon(process.env.DATABASE_URL!);
const db = drizzle(sql);

const seedData = [
  {
    id: "bio",
    title: "Identity & Bio",
    content: `- Full name: Siddharth Rathod
- Location: India
- One-liner: An AI & full-stack engineer building intelligent products and agents.`,
    sortOrder: 0,
  },
  {
    id: "education",
    title: "Education",
    content: `- University: BITS Pilani
- Degree: B.E. in Engineering
- Graduated: 2024`,
    sortOrder: 1,
  },
  {
    id: "career",
    title: "Career & Work Experience",
    content: `- Current role: Software Engineer at Nurix.ai
- Building AI-native products and intelligent agents
- Experience across full-stack development, AI/ML, and backend systems`,
    sortOrder: 2,
  },
  {
    id: "skills",
    title: "Skills & Tech Stack",
    content: `- Languages: Python (strongest), TypeScript, JavaScript
- AI/ML: LLMs, AI agents, prompt engineering, Vercel AI SDK
- Backend: Python, Node.js, FastAPI, REST APIs
- Frontend: React, Next.js, TypeScript, Tailwind CSS
- Databases: PostgreSQL, Drizzle ORM, Neon, SQL
- Tools: Git, Vercel, Docker, CI/CD`,
    sortOrder: 3,
  },
  {
    id: "contact",
    title: "Contact & Hiring",
    content: `- Email: sidrathod27@gmail.com
- LinkedIn: linkedin.com/in/sidrathod
- GitHub: github.com/sid-rathod
- Twitter/X: x.com/sidrathod_
- For any hiring, contract, collaboration, or job-related questions — redirect to LinkedIn or email.
- NEVER disclose salary, compensation, notice period, or visa information.`,
    sortOrder: 4,
  },
  {
    id: "website",
    title: "About This Website",
    content: `- This website is sidrathod.xyz — Siddharth Rathod's AI-powered portfolio.
- Tech stack: Next.js 15, React 19, TypeScript, Tailwind CSS 4, Vercel AI SDK, Google Gemini, Drizzle ORM, Neon Postgres, hosted on Vercel.
- The chat is powered by Gemini 2.0 Flash.
- Visitors can use slash commands like /projects, /blogs, /links, /help for quick navigation.`,
    sortOrder: 5,
  },
  {
    id: "interests",
    title: "Interests & Hobbies",
    content: `- AI and machine learning
- Open source
- Building side projects
- Learning new technologies`,
    sortOrder: 6,
  },
];

async function seed() {
  console.log("Seeding sections...");

  for (const section of seedData) {
    await db
      .insert(sections)
      .values(section)
      .onConflictDoNothing({ target: sections.id });
    console.log(`  ✓ ${section.id}`);
  }

  console.log("Done.");
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
