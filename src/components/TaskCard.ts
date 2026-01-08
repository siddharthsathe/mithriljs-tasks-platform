import m from 'mithril';
import type { Task } from '../types';
import { store } from '../store';

interface Attrs {
  task: Task;
  onEdit: (task: Task) => void;
}

export const TaskCard = {
  view(vnode: m.Vnode<Attrs>) {
    const { task, onEdit } = vnode.attrs;
    const dueDate = new Date(task.dueDate);
    const isOverdue = dueDate < new Date() && task.status !== 'Done';
    const formattedDate = dueDate.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });

    return m('.task-card', {
      onclick: () => onEdit(task)
    }, [
      m('.task-card-header', [
        m('h3.task-title', task.title),
        m('button.btn-icon', {
          onclick: (e: MouseEvent) => {
            e.stopPropagation();
            if (confirm('Delete this task?')) {
              store.deleteTask(task.id);
            }
          }
        }, '×')
      ]),
      task.description && m('p.task-description', task.description),
      m('.task-card-footer', [
        m('.task-due-date', {
          class: isOverdue ? 'overdue' : ''
        }, `Due: ${formattedDate}`),
        m('.task-status-badge', {
          class: `status-${task.status.toLowerCase().replace(' ', '-')}`
        }, task.status)
      ])
    ]);
  }
};


