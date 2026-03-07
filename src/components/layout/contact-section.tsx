import { Linkedin, Github, Mail, Twitter } from "lucide-react";

const contacts = [
  {
    label: "LinkedIn",
    url: "https://linkedin.com/in/sidrathod",
    icon: Linkedin,
    color: "text-blue-400 hover:text-blue-300",
  },
  {
    label: "GitHub",
    url: "https://github.com/sid-rathod",
    icon: Github,
    color: "text-white/60 hover:text-white/90",
  },
  {
    label: "Twitter / X",
    url: "https://x.com/sidrathod_",
    icon: Twitter,
    color: "text-sky-400 hover:text-sky-300",
  },
  {
    label: "Email",
    url: "mailto:sidrathod27@gmail.com",
    icon: Mail,
    color: "text-emerald-400 hover:text-emerald-300",
  },
];

export function ContactSection() {
  return (
    <section id="contact" className="w-full pt-4">
      <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-6">
        <h2 className="font-mono text-sm text-white/70 mb-4">Get in touch</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {contacts.map((c) => (
            <a
              key={c.label}
              href={c.url}
              target={c.url.startsWith("mailto:") ? undefined : "_blank"}
              rel={
                c.url.startsWith("mailto:")
                  ? undefined
                  : "noopener noreferrer"
              }
              className={`flex items-center gap-3 rounded-lg border border-white/[0.06] bg-white/[0.02] px-4 py-3 transition-all hover:border-white/[0.12] hover:bg-white/[0.04] ${c.color}`}
            >
              <c.icon className="h-4 w-4 shrink-0" />
              <span className="font-mono text-xs">{c.label}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
