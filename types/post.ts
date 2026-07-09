export type MediaType = "image" | "video" | "pdf";

export type Category =
  | "Mathématiques"
  | "Informatique"
  | "Droit"
  | "Économie"
  | "Physique"
  | "Langues";

export interface Author {
  id: string;
  name: string;
  avatarUrl?: string;
  university: string;
}

export interface Post {
  id: string;
  title: string;
  description: string;
  category: Category;
  mediaType: MediaType;
  thumbnailUrl: string;
  author: Author;
  likes: number;
  comments: number;
  createdAt: string;
}