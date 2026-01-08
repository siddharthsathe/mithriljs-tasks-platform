import m from 'mithril';
import type { Category, Task } from './types';
import { storage } from './storage';

class AppStore {
  categories: Category[] = [];
  tasks: Task[] = [];

  loadData(): void {
    this.categories = storage.getCategories();
    this.tasks = storage.getTasks();
    m.redraw();
  }

  // Category CRUD
  createCategory(name: string): void {
    const category: Category = {
      id: Date.now().toString(),
      name: name.trim()
    };
    this.categories.push(category);
    storage.saveCategories(this.categories);
    m.redraw();
  }

  updateCategory(id: string, name: string): void {
    const category = this.categories.find(c => c.id === id);
    if (category) {
      category.name = name.trim();
      storage.saveCategories(this.categories);
      m.redraw();
    }
  }

  deleteCategory(id: string): void {
    // Delete category and all its tasks
    this.categories = this.categories.filter(c => c.id !== id);
    this.tasks = this.tasks.filter(t => t.categoryId !== id);
    storage.saveCategories(this.categories);
    storage.saveTasks(this.tasks);
    m.redraw();
  }

  // Task CRUD
  createTask(categoryId: string, title: string, description: string, dueDate: string): void {
    const task: Task = {
      id: Date.now().toString(),
      categoryId,
      title: title.trim(),
      description: description.trim(),
      status: 'To Do',
      dueDate
    };
    this.tasks.push(task);
    storage.saveTasks(this.tasks);
    m.redraw();
  }

  updateTask(id: string, updates: Partial<Task>): void {
    const task = this.tasks.find(t => t.id === id);
    if (task) {
      Object.assign(task, updates);
      if (updates.title) task.title = updates.title.trim();
      if (updates.description) task.description = updates.description.trim();
      storage.saveTasks(this.tasks);
      m.redraw();
    }
  }

  deleteTask(id: string): void {
    this.tasks = this.tasks.filter(t => t.id !== id);
    storage.saveTasks(this.tasks);
    m.redraw();
  }

  updateTaskStatus(id: string, status: Task['status']): void {
    this.updateTask(id, { status });
  }

  getTasksByCategory(categoryId: string): Task[] {
    return this.tasks.filter(t => t.categoryId === categoryId);
  }

  getTasksByStatus(categoryId: string, status: Task['status']): Task[] {
    return this.getTasksByCategory(categoryId).filter(t => t.status === status);
  }
}

export const store = new AppStore();


