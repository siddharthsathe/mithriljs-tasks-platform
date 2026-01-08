import m from 'mithril';
import { store } from '../store';
import { TopBar } from './TopBar';
import { CategoryCard } from './CategoryCard';
import { TaskForm } from './TaskForm';

export const App = {
  oninit() {
    // Load data from localStorage when component initializes
    store.loadData();
  },

  view() {
    return m('.app', [
      m(TopBar),
      m('.main-content', [
        store.categories.length === 0
          ? m('.empty-state', [
            m('p', 'No categories yet. Create your first category to get started!')
          ])
          : m('.categories-grid',
            store.categories.map(category =>
              m(CategoryCard, { category })
            )
          )
      ]),
      m(TaskForm)
    ]);
  }
};


