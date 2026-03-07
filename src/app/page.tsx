import Link from "next/link";
import { ChatProvider } from "@/components/chat/chat-provider";
import { TerminalChrome } from "@/components/widgets/terminal-chrome";
import { ProjectsWidget } from "@/components/widgets/projects-widget";
import { BlogsWidget } from "@/components/widgets/blogs-widget";
import { FeaturedProject } from "@/components/layout/featured-project";
import { ContactSection } from "@/components/layout/contact-section";
import { publicKB } from "@/lib/kb/public";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/stagger-entrance";
import { Typewriter } from "@/components/ui/typewriter";

export default function Home() {
  const featuredProject = publicKB.projects.find((p) => p.featured);

  return (
    <main className="flex min-h-screen flex-col items-center bg-[#050505] px-4 py-8 pt-20 md:py-12 md:pt-24">
      <StaggerContainer>
        {/* Hero Section */}
        <StaggerItem>
          <div className="flex flex-col gap-3 py-6">
            <p className="text-sm font-mono">
              <span className="text-white/30">~ </span>
              <Typewriter
                text="Hi, I'm Siddharth."
                className="text-emerald-400"
                highlightWord="Siddharth."
                highlightClass="text-white/90 font-semibold"
                speed={50}
                delay={400}
              />
            </p>
            <p className="text-white/40 text-xs font-mono max-w-md leading-relaxed">
              I design and ship AI-native products, agents, and full-stack
              systems.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <Link
                href="/projects"
                className="inline-flex items-center justify-center rounded-md bg-emerald-600 px-4 py-2 text-xs font-mono text-white transition-colors hover:bg-emerald-500"
              >
                See My Work
              </Link>
              <a
                href="#chat"
                className="inline-flex items-center justify-center rounded-md border border-white/[0.12] bg-transparent px-4 py-2 text-xs font-mono text-white/60 transition-colors hover:bg-white/[0.06] hover:text-white/80"
              >
                Ask Me Anything
              </a>
            </div>
          </div>
        </StaggerItem>

        {/* AI Assistant Panel */}
        <StaggerItem>
          <div id="chat">
          <p className="font-mono text-[10px] uppercase tracking-widest text-white/25 mb-2">
            AI Assistant — ask me about Siddharth&apos;s work
          </p>
          <TerminalChrome title="Siddharth Rathod — ~/chat">
            <div className="flex flex-col h-[45vh] md:h-[42vh]">
              <ChatProvider />
            </div>
          </TerminalChrome>
          </div>
        </StaggerItem>

        {/* Featured Project */}
        {featuredProject && (
          <StaggerItem>
            <FeaturedProject project={featuredProject} />
          </StaggerItem>
        )}

        {/* Projects + Blogs side by side */}
        <StaggerItem className="grid grid-cols-2 gap-4">
          <ProjectsWidget projectCount={publicKB.projects.length} />
          <BlogsWidget blogCount={publicKB.blogs.length} />
        </StaggerItem>

        {/* Contact Section */}
        <StaggerItem>
          <ContactSection />
        </StaggerItem>

        {/* Footer */}
        <StaggerItem className="flex items-center justify-center">
          <span className="font-mono text-[10px] text-white/20">
            v1.0 &middot; powered by gemini
          </span>
        </StaggerItem>
      </StaggerContainer>
    </main>
  );
}
