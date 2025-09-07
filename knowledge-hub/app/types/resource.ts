export type Resource = {
  id: string;
  title: string;
  url: string;
  note?: string;
  tags: string[];
  createdAt: string; // ISO string
  updatedAt?: string; // ISO string
};
