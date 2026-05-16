import { useEffect, useRef, useCallback } from 'react';
import { App } from 'antd';
import { useTodoStore } from '../store/useTodoStore';
import { useNotificationStore } from '../store/useNotificationStore';
import { useNotification } from './useNotification';
import dayjs from 'dayjs';
import { REMINDER_POLL_INTERVAL } from '../utils/constants';

export function useReminder() {
  const { message } = App.useApp();
  const { sendNotification } = useNotification();
  const getUpcomingReminders = useTodoStore((s) => s.getUpcomingReminders);
  const markReminded = useTodoStore((s) => s.markReminded);
  const addReminderRecord = useNotificationStore((s) => s.addReminderRecord);
  const notifiedRef = useRef<Set<string>>(new Set());

  const checkReminders = useCallback(() => {
    const upcomingTodos = getUpcomingReminders();

    upcomingTodos.forEach((todo) => {
      if (notifiedRef.current.has(todo.id)) return;

      const reminderMsg = todo.dueDate
        ? `截止时间：${dayjs(todo.dueDate).format('YYYY-MM-DD HH:mm')}`
        : '';

      // 页面内提醒
      message.warning({
        content: (
          <div>
            <div style={{ fontWeight: 'bold' }}>{todo.title}</div>
            {todo.description && <div>{todo.description}</div>}
            {reminderMsg && (
              <div style={{ color: '#999', fontSize: 12, marginTop: 4 }}>
                {reminderMsg}
              </div>
            )}
          </div>
        ),
        duration: 5,
      });

      // 系统级通知（后台时）
      sendNotification(`待办提醒：${todo.title}`, {
        body: todo.description || reminderMsg || '您的待办事项需要关注',
        tag: todo.id,
      });

      notifiedRef.current.add(todo.id);
      markReminded(todo.id);
      addReminderRecord({
        todoId: todo.id,
        reminderTime: todo.reminderTime!,
        triggeredAt: dayjs().toISOString(),
      });
    });
  }, [getUpcomingReminders, markReminded, addReminderRecord, message, sendNotification]);

  useEffect(() => {
    // 初始化已提醒记录到 ref
    const records = useNotificationStore.getState().reminderRecords;
    records.forEach((r) => notifiedRef.current.add(r.todoId));

    const timer = setInterval(checkReminders, REMINDER_POLL_INTERVAL);
    return () => clearInterval(timer);
  }, [checkReminders]);
}
