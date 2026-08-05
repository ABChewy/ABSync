export type NewsCategory = "injury" | "transaction" | "general";

export interface NewsItem {
  id: string;
  /** Optional link to a Player record. */
  playerId?: string;
  title: string;
  summary: string;
  category: NewsCategory;
  publishedAt: string;
  source?: string;
}
