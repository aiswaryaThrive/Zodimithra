export interface GlobalSearchItem {
  name: string;
  keywords: string[];
  route: string;
  icon: string;
}
export const globalPages: GlobalSearchItem[] = [
  {
    name: "AI Chat",
    keywords: ["ai", "chatbot", "ask ai", "horoscope chat"],
    route: "/ai-chat",
    icon: "🤖",
  },
  {
    name: "Character Reading",
    keywords: ["character", "personality", "traits", "reading"],
    route: "/character-reading",
    icon: "👤",
  },
  {
    name: "Palm Reading",
    keywords: ["palm", "hand", "lines", "reading"],
    route: "/palm-reading",
    icon: "✋",
  },
  {
    name: "Wellness",
    keywords: ["wellness", "health", "yoga", "zumba", "mental health"],
    route: "/wellness",
    icon: "🪷",
  },
  {
    name: "Articles",
    keywords: ["blog", "articles", "learn", "news", "insights"],
    route: "/wellness",
    icon: "📖",
  },
   {
    name: "Tantric Healing",
    keywords: ["tantric", "healing", "spiritual", "energy"],
    route: "/tantric-healing",
    icon: "✋",
  },
];
