import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { v4 as uuidv4 } from 'uuid';
import dayjs from 'dayjs';
import type { Todo, Category, FilterParams, Priority, SortField, SortOrder } from '../types/todo';
import { DEFAULT_CATEGORIES, PRIORITY_ORDER } from '../utils/constants';

interface TodoState {
  todos: Todo[];
  categories: Category[];
  filter: FilterParams;

  addTodo: (todo: Omit<Todo, 'id' | 'createdAt' | 'updatedAt' | 'reminded'>) => void;
  updateTodo: (id: string, updates: Partial<Todo>) => void;
  deleteTodo: (id: string) => void;
  toggleComplete: (id: string) => void;
  markReminded: (id: string) => void;

  addCategory: (name: string, color: string, icon?: string) => void;
  updateCategory: (id: string, updates: Partial<Category>) => void;
  deleteCategory: (id: string) => void;

  setFilter: (updates: Partial<FilterParams>) => void;
  resetFilter: () => void;

  getFilteredTodos: () => Todo[];
  getTodoById: (id: string) => Todo | undefined;
  getOverdueTodos: () => Todo[];
  getUpcomingReminders: () => Todo[];
}

const DEFAULT_FILTER: FilterParams = {
  keyword: '',
  status: 'all',
  categoryId: 'all',
  priority: 'all',
  sortBy: 'createdAt',
  sortOrder: 'descend',
};

export const useTodoStore = create<TodoState>()(
  persist(
    (set, get) => ({
      todos: [],
      categories: [...DEFAULT_CATEGORIES],
      filter: DEFAULT_FILTER,

      addTodo: (todoData) => {
        const now = dayjs().toISOString();
        const newTodo: Todo = {
          ...todoData,
          id: uuidv4(),
          reminded: false,
          createdAt: now,
          updatedAt: now,
        };
        set((state) => ({ todos: [newTodo, ...state.todos] }));
      },

      updateTodo: (id, updates) => {
        set((state) => ({
          todos: state.todos.map((todo) =>
            todo.id === id
              ? { ...todo, ...updates, updatedAt: dayjs().toISOString() }
              : todo
          ),
        }));
      },

      deleteTodo: (id) => {
        set((state) => ({
          todos: state.todos.filter((todo) => todo.id !== id),
        }));
      },

      toggleComplete: (id) => {
        set((state) => ({
          todos: state.todos.map((todo) =>
            todo.id === id
              ? { ...todo, completed: !todo.completed, updatedAt: dayjs().toISOString() }
              : todo
          ),
        }));
      },

      markReminded: (id) => {
        set((state) => ({
          todos: state.todos.map((todo) =>
            todo.id === id ? { ...todo, reminded: true } : todo
          ),
        }));
      },

      addCategory: (name, color, icon) => {
        const newCategory: Category = {
          id: uuidv4(),
          name,
          color,
          icon,
        };
        set((state) => ({
          categories: [...state.categories, newCategory],
        }));
      },

      updateCategory: (id, updates) => {
        set((state) => ({
          categories: state.categories.map((cat) =>
            cat.id === id ? { ...cat, ...updates } : cat
          ),
        }));
      },

      deleteCategory: (id) => {
        set((state) => ({
          categories: state.categories.filter((cat) => cat.id !== id),
          todos: state.todos.map((todo) =>
            todo.categoryId === id ? { ...todo, categoryId: null } : todo
          ),
        }));
      },

      setFilter: (updates) => {
        set((state) => ({
          filter: { ...state.filter, ...updates },
        }));
      },

      resetFilter: () => {
        set({ filter: DEFAULT_FILTER });
      },

      getFilteredTodos: () => {
        const { todos, filter } = get();
        let filtered = [...todos];

        if (filter.keyword) {
          const kw = filter.keyword.toLowerCase();
          filtered = filtered.filter(
            (todo) =>
              todo.title.toLowerCase().includes(kw) ||
              (todo.description && todo.description.toLowerCase().includes(kw))
          );
        }

        if (filter.status === 'pending') {
          filtered = filtered.filter((todo) => !todo.completed);
        } else if (filter.status === 'completed') {
          filtered = filtered.filter((todo) => todo.completed);
        } else if (filter.status === 'overdue') {
          filtered = filtered.filter(
            (todo) =>
              !todo.completed &&
              todo.dueDate &&
              dayjs(todo.dueDate).isBefore(dayjs())
          );
        }

        if (filter.categoryId !== 'all') {
          filtered = filtered.filter((todo) => todo.categoryId === filter.categoryId);
        }

        if (filter.priority !== 'all') {
          filtered = filtered.filter((todo) => todo.priority === filter.priority);
        }

        filtered.sort((a, b) => {
          let comparison = 0;
          switch (filter.sortBy) {
            case 'createdAt':
              comparison = dayjs(a.createdAt).unix() - dayjs(b.createdAt).unix();
              break;
            case 'dueDate': {
              const aDate = a.dueDate ? dayjs(a.dueDate).unix() : Infinity;
              const bDate = b.dueDate ? dayjs(b.dueDate).unix() : Infinity;
              comparison = aDate - bDate;
              break;
            }
            case 'priority':
              comparison = PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority];
              break;
            case 'updatedAt':
              comparison = dayjs(a.updatedAt).unix() - dayjs(b.updatedAt).unix();
              break;
          }
          return filter.sortOrder === 'ascend' ? comparison : -comparison;
        });

        return filtered;
      },

      getTodoById: (id) => {
        return get().todos.find((todo) => todo.id === id);
      },

      getOverdueTodos: () => {
        const now = dayjs();
        return get().todos.filter(
          (todo) =>
            !todo.completed &&
            todo.dueDate &&
            dayjs(todo.dueDate).isBefore(now)
        );
      },

      getUpcomingReminders: () => {
        const now = dayjs();
        return get().todos.filter(
          (todo) =>
            !todo.completed &&
            !todo.reminded &&
            todo.reminderTime &&
            dayjs(todo.reminderTime).isBefore(now)
        );
      },
    }),
    {
      name: 'todo-storage',
      partialize: (state) => ({
        todos: state.todos,
        categories: state.categories,
      }),
    }
  )
);
