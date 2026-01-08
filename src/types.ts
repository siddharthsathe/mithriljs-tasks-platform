export type TaskStatus = 'To Do' | 'In Progress' | 'Done';

export interface Category {
  id: string;
  name: string;
}

export interface Task {
  id: string;
  categoryId: string;
  title: string;
  description: string;
  status: TaskStatus;
  dueDate: string; // ISO date string
}


