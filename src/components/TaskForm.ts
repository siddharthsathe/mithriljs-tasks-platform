import m from 'mithril';
import type { Task } from '../types';
import { store } from '../store';

interface State {
  showCreateModal: boolean;
  showEditModal: boolean;
  categoryId: string;
  editingTask: Task | null;
  formData: {
    title: string;
    description: string;
    status: Task['status'];
    dueDate: string;
  };
}

const STATUSES: Task['status'][] = ['To Do', 'In Progress', 'Done'];

export const TaskForm = {
  oninit() {
    this.state = {
      showCreateModal: false,
      showEditModal: false,
      categoryId: '',
      editingTask: null,
      formData: {
        title: '',
        description: '',
        status: 'To Do',
        dueDate: new Date().toISOString().split('T')[0]
      }
    } as State;
  },

  view() {
    const isModalOpen = this.state.showCreateModal || this.state.showEditModal;
    const isEdit = this.state.showEditModal;

    return isModalOpen && m('.modal-overlay', {
      onclick: (e: MouseEvent) => {
        if ((e.target as HTMLElement).classList.contains('modal-overlay')) {
          this.closeModal();
        }
      }
    }, [
      m('.modal.modal-large', [
        m('h2', isEdit ? 'Edit Task' : 'Create Task'),
        m('.form-group', [
          m('label', 'Title *'),
          m('input[type=text]', {
            placeholder: 'Task title',
            value: this.state.formData.title,
            oninput: (e: Event) => {
              this.state.formData.title = (e.target as HTMLInputElement).value;
            }
          })
        ]),
        m('.form-group', [
          m('label', 'Description'),
          m('textarea', {
            placeholder: 'Task description',
            value: this.state.formData.description,
            oninput: (e: Event) => {
              this.state.formData.description = (e.target as HTMLTextAreaElement).value;
            },
            rows: 4
          })
        ]),
        m('.form-group', [
          m('label', 'Status'),
          m('select', {
            value: this.state.formData.status,
            onchange: (e: Event) => {
              this.state.formData.status = (e.target as HTMLSelectElement).value as Task['status'];
            }
          }, STATUSES.map(status => m('option', { value: status }, status)))
        ]),
        m('.form-group', [
          m('label', 'Due Date'),
          m('input[type=date]', {
            value: this.state.formData.dueDate,
            oninput: (e: Event) => {
              this.state.formData.dueDate = (e.target as HTMLInputElement).value;
            }
          })
        ]),
        m('.modal-actions', [
          m('button.btn-secondary', {
            onclick: () => this.closeModal()
          }, 'Cancel'),
          m('button.btn-primary', {
            onclick: () => isEdit ? this.handleEdit() : this.handleCreate()
          }, isEdit ? 'Save' : 'Create')
        ])
      ])
    ]);
  },

  openCreateModal(categoryId: string) {
    this.state.categoryId = categoryId;
    this.state.formData = {
      title: '',
      description: '',
      status: 'To Do',
      dueDate: new Date().toISOString().split('T')[0]
    };
    this.state.showCreateModal = true;
  },

  openEditModal(task: Task) {
    this.state.editingTask = task;
    this.state.formData = {
      title: task.title,
      description: task.description,
      status: task.status,
      dueDate: task.dueDate.split('T')[0]
    };
    this.state.showEditModal = true;
  },

  closeModal() {
    this.state.showCreateModal = false;
    this.state.showEditModal = false;
    this.state.editingTask = null;
  },

  handleCreate() {
    if (this.state.formData.title.trim()) {
      store.createTask(
        this.state.categoryId,
        this.state.formData.title,
        this.state.formData.description,
        new Date(this.state.formData.dueDate).toISOString()
      );
      this.closeModal();
    }
  },

  handleEdit() {
    if (this.state.editingTask && this.state.formData.title.trim()) {
      store.updateTask(this.state.editingTask.id, {
        title: this.state.formData.title,
        description: this.state.formData.description,
        status: this.state.formData.status,
        dueDate: new Date(this.state.formData.dueDate).toISOString()
      });
      this.closeModal();
    }
  }
};

// Export static methods for opening modals
TaskForm.openCreateModal = (categoryId: string) => {
  const component = TaskForm as any;
  component.openCreateModal(categoryId);
  m.redraw();
};

TaskForm.openEditModal = (task: Task) => {
  const component = TaskForm as any;
  component.openEditModal(task);
  m.redraw();
};


