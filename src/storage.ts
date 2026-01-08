import type { Category, Task } from './types';

const CATEGORIES_KEY = 'kanban_categories';
const TASKS_KEY = 'kanban_tasks';

export const storage = {
  // Categories
  getCategories(): Category[] {
    const data = localStorage.getItem(CATEGORIES_KEY);
    return data ? JSON.parse(data) : [];
  },

  saveCategories(categories: Category[]): void {
    localStorage.setItem(CATEGORIES_KEY, JSON.stringify(categories));
  },

  // Tasks
  getTasks(): Task[] {
    const data = localStorage.getItem(TASKS_KEY);
    return data ? JSON.parse(data) : [];
  },

  saveTasks(tasks: Task[]): void {
    localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
  },

  // Helper to get tasks by category
  getTasksByCategory(categoryId: string): Task[] {
    return this.getTasks().filter(task => task.categoryId === categoryId);
  }
};


