import { ChatProvider } from "@/components/chat/chat-provider";
import { TerminalChrome } from "@/components/widgets/terminal-chrome";
import { ProjectsWidget } from "@/components/widgets/projects-widget";
import { BlogsWidget } from "@/components/widgets/blogs-widget";
import { SocialsWidget } from "@/components/widgets/socials-widget";
import { publicKB } from "@/lib/kb/public";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/stagger-entrance";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center bg-[#050505] px-4 py-8 md:py-12">
      <StaggerContainer>
        {/* Chat widget — main terminal */}
        <StaggerItem>
          {/* ─── CUSTOMIZE: Replace with your name ─── */}
          <TerminalChrome title="Your Name — ~/chat">
            <div className="flex flex-col h-[65vh] md:h-[60vh]">
              <ChatProvider />
            </div>
          </TerminalChrome>
        </StaggerItem>

        {/* Projects + Blogs side by side */}
        <StaggerItem className="grid grid-cols-2 gap-4">
          <ProjectsWidget projectCount={publicKB.projects.length} />
          <BlogsWidget blogCount={publicKB.blogs.length} />
        </StaggerItem>

        {/* Socials row */}
        <StaggerItem className="flex items-center justify-between">
          <SocialsWidget />
          <span className="font-mono text-[10px] text-white/20">
            v1.0 &middot; powered by gemini (for now)
          </span>
        </StaggerItem>
      </StaggerContainer>
    </main>
  );
}
