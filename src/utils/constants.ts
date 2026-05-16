import { Priority, TodoStatus } from '../types/todo';

/** 优先级选项 */
export const PRIORITY_OPTIONS = [
  { label: '高', value: Priority.High, color: '#ff4d4f' },
  { label: '中', value: Priority.Medium, color: '#faad14' },
  { label: '低', value: Priority.Low, color: '#52c41a' },
] as const;

/** 排序选项 */
export const SORT_OPTIONS = [
  { label: '创建时间', value: 'createdAt' },
  { label: '截止时间', value: 'dueDate' },
  { label: '优先级', value: 'priority' },
  { label: '更新时间', value: 'updatedAt' },
] as const;

/** 状态筛选选项 */
export const STATUS_OPTIONS = [
  { label: '全部', value: 'all' },
  { label: '待完成', value: TodoStatus.Pending },
  { label: '已完成', value: TodoStatus.Completed },
  { label: '已过期', value: TodoStatus.Overdue },
] as const;

/** 默认分类 */
export const DEFAULT_CATEGORIES = [
  { id: 'default-work', name: '工作', color: '#1890ff' },
  { id: 'default-personal', name: '个人', color: '#52c41a' },
  { id: 'default-study', name: '学习', color: '#722ed1' },
] as const;

/** 提醒轮询间隔（毫秒） */
export const REMINDER_POLL_INTERVAL = 5000;

/** 优先级权重（用于排序） */
export const PRIORITY_ORDER: Record<Priority, number> = {
  [Priority.High]: 3,
  [Priority.Medium]: 2,
  [Priority.Low]: 1,
};
