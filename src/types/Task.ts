export type Task = {
  id: number;
  title: string;
  description?: string;
  priority: "normal" | "high";
  completed: boolean;
  completedAt?: number | null;
  createdAt: number;
};
