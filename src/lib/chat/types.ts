export interface CardItem {
  id: string;
  title: string;
  description: string;
  tags?: string[];
  href: string;
}

export interface TimelineItem {
  year: string;
  title: string;
  description: string;
}

export interface LinkItem {
  label: string;
  url: string;
  icon?: string;
}

export interface ChipItem {
  label: string;
  action: string; // slash command or message text
}

export type Block =
  | { type: "text"; markdown: string }
  | { type: "cards"; items: CardItem[] }
  | { type: "timeline"; items: TimelineItem[] }
  | { type: "links"; items: LinkItem[] }
  | { type: "chips"; items: ChipItem[] };

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  blocks?: Block[];
  sourceIds?: string[];
}
