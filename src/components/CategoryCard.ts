import m from 'mithril';
import type { Category } from '../types';
import { store } from '../store';
import { KanbanBoard } from './KanbanBoard';
import { TopBar } from './TopBar';

interface State {
  editingCategory: { id: string; name: string } | null;
  editCategoryName: string;
  showEditModal: boolean;
}

interface Attrs {
  category: Category;
}

export const CategoryCard = {
  oninit(vnode: m.Vnode<Attrs>) {
    vnode.state = {
      editingCategory: null,
      editCategoryName: '',
      showEditModal: false
    } as State;
  },

  view(vnode: m.Vnode<Attrs>) {
    const { category } = vnode.attrs;
    const state = vnode.state as State;

    return m('.category-card', [
      m('.category-card-header', [
        m('h2.category-name', category.name),
        m('.category-actions', [
          m('button.btn-icon', {
            onclick: () => {
              state.editingCategory = category;
              state.editCategoryName = category.name;
              state.showEditModal = true;
            }
          }, '✎'),
          m('button.btn-icon.btn-danger', {
            onclick: () => {
              if (confirm(`Delete category "${category.name}" and all its tasks?`)) {
                store.deleteCategory(category.id);
              }
            }
          }, '🗑')
        ])
      ]),
      m(KanbanBoard, { categoryId: category.id }),
      // Edit Category Modal (local to this card)
      state.showEditModal && m('.modal-overlay', {
        onclick: (e: MouseEvent) => {
          if ((e.target as HTMLElement).classList.contains('modal-overlay')) {
            state.showEditModal = false;
            state.editingCategory = null;
          }
        }
      }, [
        m('.modal', [
          m('h2', 'Edit Category'),
          m('input[type=text]', {
            placeholder: 'Category name',
            value: state.editCategoryName,
            oninput: (e: Event) => {
              state.editCategoryName = (e.target as HTMLInputElement).value;
            },
            onkeydown: (e: KeyboardEvent) => {
              if (e.key === 'Enter') {
                if (state.editCategoryName.trim()) {
                  store.updateCategory(category.id, state.editCategoryName);
                  state.showEditModal = false;
                  state.editingCategory = null;
                }
              }
            }
          }),
          m('.modal-actions', [
            m('button.btn-secondary', {
              onclick: () => {
                state.showEditModal = false;
                state.editingCategory = null;
              }
            }, 'Cancel'),
            m('button.btn-primary', {
              onclick: () => {
                if (state.editCategoryName.trim()) {
                  store.updateCategory(category.id, state.editCategoryName);
                  state.showEditModal = false;
                  state.editingCategory = null;
                }
              }
            }, 'Save')
          ])
        ])
      ])
    ]);
  }
};

