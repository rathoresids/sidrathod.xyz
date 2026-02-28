import { config } from "dotenv";
config({ path: ".env.local" });

import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { sections } from "../src/db/schema";

const sql = neon(process.env.DATABASE_URL!);
const db = drizzle(sql);

// ─── CUSTOMIZE: Replace all placeholder data with your own info ───
const seedData = [
  {
    id: "bio",
    title: "Identity & Bio",
    content: `- Full name: Your Name
- Location: San Francisco, CA
- One-liner: A software engineer who loves building things.`,
    sortOrder: 0,
  },
  {
    id: "education",
    title: "Education",
    content: `- University: University of Example
- Degree: B.S. in Computer Science
- Graduated: 2024`,
    sortOrder: 1,
  },
  {
    id: "career",
    title: "Career & Work Experience",
    content: `- Current role: Software Engineer at Acme Corp
- Building production systems and leading a small team
- Experience across backend, frontend, and infrastructure`,
    sortOrder: 2,
  },
  {
    id: "skills",
    title: "Skills & Tech Stack",
    content: `- Languages: TypeScript, Python, Go
- Backend: Node.js, FastAPI
- Frontend: React, Next.js
- System design: Scalable architecture, SQL & NoSQL databases`,
    sortOrder: 3,
  },
  {
    id: "contact",
    title: "Contact & Hiring",
    content: `- Email: hello@example.com
- LinkedIn: linkedin.com/in/yourname
- GitHub: github.com/yourname
- For any hiring, contract, collaboration, or job-related questions — redirect to LinkedIn or email.
- NEVER disclose salary, compensation, notice period, or visa information.`,
    sortOrder: 4,
  },
  {
    id: "website",
    title: "About This Website",
    content: `- This website was built as a chat-first AI portfolio.
- Tech stack: Next.js 15, React 19, TypeScript, Tailwind CSS, Vercel AI SDK, Google Gemini, hosted on Vercel.
- The chat is powered by Gemini.
- Visitors can use slash commands like /projects, /blogs, /links, /help for quick navigation.`,
    sortOrder: 5,
  },
  {
    id: "interests",
    title: "Interests & Hobbies",
    content: `- Open source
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
