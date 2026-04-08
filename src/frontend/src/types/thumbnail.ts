export type Category = "tech" | "news" | "gaming" | "motivation";
export type Style = "bold" | "clickbait" | "dark" | "viral";

export interface ThumbnailInput {
  title: string;
  category: Category;
  style: Style;
}

export interface GeneratedThumbnail {
  id: number;
  imageUrl: string;
  title: string;
  category: Category;
  style: Style;
  createdAt: number;
}

export const CATEGORIES: { value: Category; label: string }[] = [
  { value: "tech", label: "Tech" },
  { value: "news", label: "News" },
  { value: "gaming", label: "Gaming" },
  { value: "motivation", label: "Motivation" },
];

export const STYLES: { value: Style; label: string; description: string }[] = [
  { value: "bold", label: "Bold", description: "Strong & impactful" },
  { value: "clickbait", label: "Clickbait", description: "High curiosity gap" },
  { value: "dark", label: "Dark", description: "Dramatic & moody" },
  { value: "viral", label: "Viral", description: "Trend-optimized" },
];
