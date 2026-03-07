"use client";

import { Linkedin, Github, Mail, Twitter } from "lucide-react";

const socials = [
  {
    label: "LinkedIn",
    url: "https://linkedin.com/in/sidrathod",
    icon: Linkedin,
    color: "text-blue-400 bg-blue-500/10 hover:bg-blue-500/20",
  },
  {
    label: "GitHub",
    url: "https://github.com/sid-rathod",
    icon: Github,
    color: "text-white/70 bg-white/[0.06] hover:bg-white/[0.12]",
  },
  {
    label: "Twitter / X",
    url: "https://x.com/sidrathod_",
    icon: Twitter,
    color: "text-sky-400 bg-sky-500/10 hover:bg-sky-500/20",
  },
  {
    label: "Email",
    url: "mailto:sidrathod27@gmail.com",
    icon: Mail,
    color: "text-rose-400 bg-rose-500/10 hover:bg-rose-500/20",
  },
];

export function SocialsWidget() {
  return (
    <div className="flex items-center gap-2">
      {socials.map((s) => (
        <a
          key={s.label}
          href={s.url}
          target={s.url.startsWith("mailto:") ? undefined : "_blank"}
          rel={s.url.startsWith("mailto:") ? undefined : "noopener noreferrer"}
          className={`flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.08] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/30 ${s.color}`}
          title={s.label}
        >
          <s.icon className="h-4 w-4" />
        </a>
      ))}
    </div>
  );
}
