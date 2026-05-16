import { useCallback } from 'react';
import { useNotificationStore } from '../store/useNotificationStore';

export function useNotification() {
  const { notificationPermission, setNotificationPermission } = useNotificationStore();

  /** 请求通知权限 */
  const requestPermission = useCallback(async (): Promise<boolean> => {
    if (!('Notification' in window)) {
      console.warn('当前浏览器不支持 Notification API');
      return false;
    }
    if (Notification.permission === 'granted') {
      setNotificationPermission('granted');
      return true;
    }
    if (Notification.permission === 'denied') {
      setNotificationPermission('denied');
      return false;
    }
    const permission = await Notification.requestPermission();
    setNotificationPermission(permission);
    return permission === 'granted';
  }, [setNotificationPermission]);

  /** 发送浏览器系统通知 */
  const sendNotification = useCallback(
    (title: string, options?: NotificationOptions) => {
      if (notificationPermission !== 'granted') return;
      // 前台时由 antd notification 处理，避免重复
      if (document.visibilityState === 'visible') return;

      new Notification(title, {
        icon: '/vite.svg',
        badge: '/vite.svg',
        ...options,
      });
    },
    [notificationPermission]
  );

  return {
    notificationPermission,
    requestPermission,
    sendNotification,
  };
}
