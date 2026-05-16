import dayjs from 'dayjs';
import { Priority } from '../types/todo';
import { PRIORITY_OPTIONS } from './constants';

/** 格式化日期时间 */
export function formatDateTime(dateStr: string | null): string {
  if (!dateStr) return '';
  return dayjs(dateStr).format('YYYY-MM-DD HH:mm');
}

/** 格式化日期 */
export function formatDate(dateStr: string | null): string {
  if (!dateStr) return '';
  return dayjs(dateStr).format('YYYY-MM-DD');
}

/** 判断是否过期 */
export function isOverdue(dueDate: string | null): boolean {
  if (!dueDate) return false;
  return dayjs(dueDate).isBefore(dayjs());
}

/** 获取优先级标签信息 */
export function getPriorityInfo(priority: Priority) {
  const option = PRIORITY_OPTIONS.find((o) => o.value === priority);
  return option || { label: '未知', value: priority, color: '#d9d9d9' };
}

/** 获取优先级颜色 */
export function getPriorityColor(priority: Priority): string {
  return getPriorityInfo(priority).color;
}
