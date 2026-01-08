import m from 'mithril';
import type { Task, TaskStatus } from '../types';
import { store } from '../store';
import { TaskCard } from './TaskCard';
import { TaskForm } from './TaskForm';

interface Attrs {
  categoryId: string;
}

const STATUSES: TaskStatus[] = ['To Do', 'In Progress', 'Done'];

export const KanbanBoard = {
  view(vnode: m.Vnode<Attrs>) {
    const { categoryId } = vnode.attrs;
    const tasks = store.getTasksByCategory(categoryId);

    return m('.kanban-board', [
      STATUSES.map(status => {
        const statusTasks = tasks.filter(t => t.status === status);
        return m('.kanban-column', [
          m('.kanban-column-header', [
            m('h3', status),
            m('.task-count', statusTasks.length)
          ]),
          m('.kanban-column-content', [
            statusTasks.map(task => m(TaskCard, {
              task,
              onEdit: (task: Task) => {
                TaskForm.openEditModal(task);
              }
            })),
            m('button.btn-add-task', {
              onclick: () => {
                TaskForm.openCreateModal(categoryId);
              }
            }, '+ Add Task')
          ])
        ]);
      })
    ]);
  }
};


