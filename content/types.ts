export type IconName =
  | "civil"
  | "familia"
  | "laboral"
  | "fiscal"
  | "mercantil"
  | "gestoria"
  | "arrow-right"
  | "arrow-up-right"
  | "phone"
  | "mail"
  | "pin"
  | "clock"
  | "check"
  | "message"
  | "users"
  | "lock"
  | "plus"
  | "menu"
  | "close";

export type FaqItem = {
  question: string;
  answer: string;
};

export type Service = {
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  lead: string;
  intro: string;
  audience: string;
  bullets: string[];
  icon: IconName;
  faq: FaqItem[];
  seo: { title: string; description: string };
};

export type TeamArea = {
  title: string;
  description: string;
  tags: string[];
};

export type ProcessStep = {
  title: string;
  description: string;
};
