import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { ReminderRecord } from '../types/todo';

interface NotificationState {
  notificationPermission: NotificationPermission;
  reminderRecords: ReminderRecord[];
  setNotificationPermission: (permission: NotificationPermission) => void;
  addReminderRecord: (record: ReminderRecord) => void;
  isReminderTriggered: (todoId: string) => boolean;
}

export const useNotificationStore = create<NotificationState>()(
  persist(
    (set, get) => ({
      notificationPermission: 'default' as NotificationPermission,
      reminderRecords: [],

      setNotificationPermission: (permission) => {
        set({ notificationPermission: permission });
      },

      addReminderRecord: (record) => {
        set((state) => ({
          reminderRecords: [...state.reminderRecords, record],
        }));
      },

      isReminderTriggered: (todoId) => {
        return get().reminderRecords.some((r) => r.todoId === todoId);
      },
    }),
    {
      name: 'notification-storage',
    }
  )
);
