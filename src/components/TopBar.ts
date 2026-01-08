import m from 'mithril';
import { store } from '../store';

interface State {
  showCreateModal: boolean;
  showEditModal: boolean;
  editingCategory: { id: string; name: string } | null;
  newCategoryName: string;
  editCategoryName: string;
}

export const TopBar = {
  oninit() {
    this.state = {
      showCreateModal: false,
      showEditModal: false,
      editingCategory: null,
      newCategoryName: '',
      editCategoryName: ''
    } as State;
  },

  view() {
    return m('.top-bar', [
      m('.top-bar-content', [
        m('h1', 'Kanban Board'),
        m('.top-bar-actions', [
          m('button.btn-primary', {
            onclick: () => {
              this.state.showCreateModal = true;
              this.state.newCategoryName = '';
            }
          }, 'Create Category')
        ])
      ]),
      // Create Category Modal
      this.state.showCreateModal && m('.modal-overlay', {
        onclick: (e: MouseEvent) => {
          if ((e.target as HTMLElement).classList.contains('modal-overlay')) {
            this.state.showCreateModal = false;
          }
        }
      }, [
        m('.modal', [
          m('h2', 'Create Category'),
          m('input[type=text]', {
            placeholder: 'Category name',
            value: this.state.newCategoryName,
            oninput: (e: Event) => {
              this.state.newCategoryName = (e.target as HTMLInputElement).value;
            },
            onkeydown: (e: KeyboardEvent) => {
              if (e.key === 'Enter') {
                this.handleCreate();
              }
            }
          }),
          m('.modal-actions', [
            m('button.btn-secondary', {
              onclick: () => { this.state.showCreateModal = false; }
            }, 'Cancel'),
            m('button.btn-primary', {
              onclick: () => this.handleCreate()
            }, 'Create')
          ])
        ])
      ]),
      // Edit Category Modal
      this.state.showEditModal && this.state.editingCategory && m('.modal-overlay', {
        onclick: (e: MouseEvent) => {
          if ((e.target as HTMLElement).classList.contains('modal-overlay')) {
            this.state.showEditModal = false;
            this.state.editingCategory = null;
          }
        }
      }, [
        m('.modal', [
          m('h2', 'Edit Category'),
          m('input[type=text]', {
            placeholder: 'Category name',
            value: this.state.editCategoryName,
            oninput: (e: Event) => {
              this.state.editCategoryName = (e.target as HTMLInputElement).value;
            },
            onkeydown: (e: KeyboardEvent) => {
              if (e.key === 'Enter') {
                this.handleEdit();
              }
            }
          }),
          m('.modal-actions', [
            m('button.btn-secondary', {
              onclick: () => {
                this.state.showEditModal = false;
                this.state.editingCategory = null;
              }
            }, 'Cancel'),
            m('button.btn-primary', {
              onclick: () => this.handleEdit()
            }, 'Save')
          ])
        ])
      ])
    ]);
  },

  handleCreate() {
    if (this.state.newCategoryName.trim()) {
      store.createCategory(this.state.newCategoryName);
      this.state.showCreateModal = false;
      this.state.newCategoryName = '';
    }
  },

  handleEdit() {
    if (this.state.editingCategory && this.state.editCategoryName.trim()) {
      store.updateCategory(this.state.editingCategory.id, this.state.editCategoryName);
      this.state.showEditModal = false;
      this.state.editingCategory = null;
    }
  },

  openEditModal(category: { id: string; name: string }) {
    this.state.editingCategory = category;
    this.state.editCategoryName = category.name;
    this.state.showEditModal = true;
    m.redraw();
  }
};

// Export static method for opening edit modal
TopBar.openEditModal = (category: { id: string; name: string }) => {
  const component = TopBar as any;
  component.openEditModal(category);
};

