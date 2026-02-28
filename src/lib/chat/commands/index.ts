import type { Block } from "@/lib/chat/types";
import { projectsCommand } from "./projects";
import { blogsCommand } from "./blogs";
import { linkedinCommand } from "./linkedin";
import { linksCommand } from "./links";
import { helpCommand } from "./help";

type CommandHandler = () => Block[];

const commands: Record<string, CommandHandler> = {
  "/projects": projectsCommand,
  "/blogs": blogsCommand,
  "/linkedin": linkedinCommand,
  "/links": linksCommand,
  "/help": helpCommand,
};

export const COMMAND_NAMES = Object.keys(commands);

export function isSlashCommand(input: string): boolean {
  const cmd = input.trim().toLowerCase();
  return cmd === "/clear" || cmd in commands;
}

export function executeCommand(input: string): Block[] | "clear" | null {
  const cmd = input.trim().toLowerCase();
  if (cmd === "/clear") return "clear";
  const handler = commands[cmd];
  return handler ? handler() : null;
}
