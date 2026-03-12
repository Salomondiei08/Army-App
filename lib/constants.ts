export type Member = {
  name: string;
  emoji: string;
  color: string;
  gradient: string;
  accentColor: string;
};

export const MEMBERS: Member[] = [
  {
    name: "RM",
    emoji: "🐨",
    color: "#B8A9FF",
    gradient: "from-indigo-400 to-purple-500",
    accentColor: "#7C6FD4",
  },
  {
    name: "Jin",
    emoji: "🐹",
    color: "#FF8BB5",
    gradient: "from-pink-400 to-rose-500",
    accentColor: "#E05580",
  },
  {
    name: "SUGA",
    emoji: "🐱",
    color: "#C8D6E5",
    gradient: "from-slate-300 to-blue-400",
    accentColor: "#5A7FA0",
  },
  {
    name: "J-Hope",
    emoji: "🐿️",
    color: "#FFD966",
    gradient: "from-yellow-300 to-orange-400",
    accentColor: "#E8A800",
  },
  {
    name: "Jimin",
    emoji: "🐥",
    color: "#FFAD8A",
    gradient: "from-orange-300 to-pink-400",
    accentColor: "#D4623A",
  },
  {
    name: "V",
    emoji: "🐯",
    color: "#7EC8E3",
    gradient: "from-cyan-400 to-blue-500",
    accentColor: "#2A7FA0",
  },
  {
    name: "Jungkook",
    emoji: "🐰",
    color: "#90EE90",
    gradient: "from-emerald-300 to-teal-500",
    accentColor: "#2A8A5A",
  },
];

export type Mood = {
  label: string;
  emoji: string;
  value: string;
};

export const MOODS: Mood[] = [
  { label: "Crying happy tears", emoji: "😭", value: "overwhelmed with happy tears, deeply emotional" },
  { label: "Absolutely hyped", emoji: "🔥", value: "electric, hyped, jumping and screaming with joy" },
  { label: "Starstruck & frozen", emoji: "🥹", value: "starstruck and frozen in awe, barely believing this is real" },
  { label: "Pure euphoria", emoji: "✨", value: "floating in pure euphoria and bliss" },
  { label: "Nostalgic & emotional", emoji: "🌙", value: "deeply nostalgic, reflecting on years of love for BTS" },
  { label: "Proud & grateful", emoji: "💜", value: "overwhelmed with pride and gratitude for being an ARMY" },
  { label: "Dancing non-stop", emoji: "💃", value: "dancing non-stop, fully in the groove and loving every beat" },
];

export const LANGUAGES = [
  { label: "English", value: "en", flag: "🇬🇧" },
  { label: "Français", value: "fr", flag: "🇫🇷" },
  { label: "한국어", value: "ko", flag: "🇰🇷" },
];
