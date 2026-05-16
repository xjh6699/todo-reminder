import React, { useState } from 'react';
import { Badge, Button, Modal, List, Tag, Space, Typography, Empty } from 'antd';
import {
  BellOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  ExclamationCircleOutlined,
} from '@ant-design/icons';
import dayjs from 'dayjs';
import { useNotificationStore } from '../../store/useNotificationStore';
import { useNotification } from '../../hooks/useNotification';

const { Text } = Typography;

const ReminderSettings: React.FC = () => {
  const [open, setOpen] = useState(false);
  const { notificationPermission, requestPermission } = useNotification();
  const reminderRecords = useNotificationStore((s) => s.reminderRecords);

  const unreadCount = reminderRecords.length;

  const getPermissionStatus = () => {
    switch (notificationPermission) {
      case 'granted':
        return { color: 'success', icon: <CheckCircleOutlined />, text: '已开启' };
      case 'denied':
        return { color: 'error', icon: <CloseCircleOutlined />, text: '已拒绝' };
      default:
        return { color: 'warning', icon: <ExclamationCircleOutlined />, text: '未授权' };
    }
  };

  const status = getPermissionStatus();

  return (
    <>
      <Badge count={unreadCount} size="small" offset={[-2, 2]}>
        <Button
          type="text"
          icon={<BellOutlined />}
          onClick={() => setOpen(true)}
          style={{ color: '#fff' }}
        >
          提醒
        </Button>
      </Badge>

      <Modal
        title="提醒设置"
        open={open}
        onCancel={() => setOpen(false)}
        footer={null}
        width={480}
      >
        <div style={{ marginBottom: 16 }}>
          <Text strong>通知权限：</Text>
          <Tag icon={status.icon} color={status.color} style={{ marginLeft: 8 }}>
            {status.text}
          </Tag>
          {notificationPermission !== 'granted' && (
            <Button
              type="link"
              size="small"
              onClick={async () => {
                const granted = await requestPermission();
                if (granted) {
                  window.message?.success?.('通知权限已开启');
                }
              }}
              style={{ marginLeft: 8, padding: 0 }}
            >
              开启通知
            </Button>
          )}
          {notificationPermission === 'denied' && (
            <div style={{ color: '#999', fontSize: 12, marginTop: 4 }}>
              通知权限已被拒绝，请在浏览器设置中手动开启
            </div>
          )}
        </div>

        <div style={{ marginBottom: 8 }}>
          <Text strong>提醒记录</Text>
          <Text type="secondary" style={{ marginLeft: 8, fontSize: 12 }}>
            （最近 {Math.min(reminderRecords.length, 20)} 条）
          </Text>
        </div>

        {reminderRecords.length === 0 ? (
          <Empty description="暂无提醒记录" image={Empty.PRESENTED_IMAGE_SIMPLE} />
        ) : (
          <List
            size="small"
            bordered
            dataSource={[...reminderRecords].reverse().slice(0, 20)}
            renderItem={(record) => (
              <List.Item>
                <div>
                  <Text type="secondary" style={{ fontSize: 12 }}>
                    {dayjs(record.triggeredAt).format('MM-DD HH:mm')}
                  </Text>
                  <div style={{ fontSize: 13 }}>
                    待办 ID: {record.todoId.slice(0, 8)}...
                  </div>
                </div>
              </List.Item>
            )}
          />
        )}

        <div style={{ color: '#999', fontSize: 12, marginTop: 12 }}>
          💡 提示：请保持页面打开以接收提醒通知。页面在后台时将通过系统通知提醒。
        </div>
      </Modal>
    </>
  );
};

export default ReminderSettings;
