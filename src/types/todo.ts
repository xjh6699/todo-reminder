/** 优先级 */
export enum Priority {
  Low = 'low',
  Medium = 'medium',
  High = 'high',
}

/** 待办事项状态（用于筛选） */
export enum TodoStatus {
  Pending = 'pending',
  Completed = 'completed',
  Overdue = 'overdue',
}

/** 分类 */
export interface Category {
  id: string;
  name: string;
  color: string;
  icon?: string;
}

/** 待办事项 */
export interface Todo {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  priority: Priority;
  categoryId: string | null;
  dueDate: string | null;       // ISO 字符串
  reminderTime: string | null;  // ISO 字符串
  reminded: boolean;
  createdAt: string;
  updatedAt: string;
}

/** 筛选条件 */
export interface FilterParams {
  keyword: string;
  status: TodoStatus | 'all';
  categoryId: string | 'all';
  priority: Priority | 'all';
  sortBy: SortField;
  sortOrder: SortOrder;
}

/** 排序字段 */
export type SortField = 'createdAt' | 'dueDate' | 'priority' | 'updatedAt';

/** 排序方向 */
export type SortOrder = 'ascend' | 'descend';

/** 提醒记录 */
export interface ReminderRecord {
  todoId: string;
  reminderTime: string;
  triggeredAt: string;
}
