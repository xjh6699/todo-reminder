import React from 'react';
import { Card, Checkbox, Tag, Button, Space, Popconfirm, Tooltip, Typography } from 'antd';
import {
  EditOutlined,
  DeleteOutlined,
  ClockCircleOutlined,
  BellOutlined,
  ExclamationCircleOutlined,
} from '@ant-design/icons';
import dayjs from 'dayjs';
import { useTodoStore } from '../../store/useTodoStore';
import { formatDateTime, isOverdue, getPriorityColor } from '../../utils/helpers';
import type { Todo } from '../../types/todo';

const { Text, Paragraph } = Typography;

interface TodoItemProps {
  todo: Todo;
  onEdit: (todo: Todo) => void;
}

const TodoItem: React.FC<TodoItemProps> = React.memo(({ todo, onEdit }) => {
  const toggleComplete = useTodoStore((s) => s.toggleComplete);
  const deleteTodo = useTodoStore((s) => s.deleteTodo);
  const categories = useTodoStore((s) => s.categories);

  const category = categories.find((c) => c.id === todo.categoryId);
  const overdue = !todo.completed && isOverdue(todo.dueDate);

  return (
    <Card
      size="small"
      style={{
        marginBottom: 8,
        borderLeft: `4px solid ${getPriorityColor(todo.priority)}`,
        opacity: todo.completed ? 0.6 : 1,
      }}
      bodyStyle={{ padding: '12px 16px' }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
        <Checkbox
          checked={todo.completed}
          onChange={() => toggleComplete(todo.id)}
          style={{ marginTop: 4 }}
        />

        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <Text
              strong
              delete={todo.completed}
              style={{ fontSize: 15, margin: 0 }}
            >
              {todo.title}
            </Text>
            <Tag color={getPriorityColor(todo.priority)} style={{ margin: 0 }}>
              {todo.priority === 'high' ? '高' : todo.priority === 'medium' ? '中' : '低'}
            </Tag>
            {category && (
              <Tag
                color={category.color}
                style={{ margin: 0 }}
              >
                {category.name}
              </Tag>
            )}
            {overdue && (
              <Tag color="error" icon={<ExclamationCircleOutlined />} style={{ margin: 0 }}>
                已过期
              </Tag>
            )}
          </div>

          {todo.description && (
            <Paragraph
              type="secondary"
              ellipsis={{ rows: 2, expandable: true, symbol: '展开' }}
              style={{ margin: '4px 0 0 0', fontSize: 13 }}
            >
              {todo.description}
            </Paragraph>
          )}

          <div style={{ display: 'flex', gap: 16, marginTop: 6, flexWrap: 'wrap' }}>
            {todo.dueDate && (
              <Tooltip title="截止时间">
                <Text
                  type={overdue ? 'danger' : 'secondary'}
                  style={{ fontSize: 12 }}
                >
                  <ClockCircleOutlined /> {formatDateTime(todo.dueDate)}
                </Text>
              </Tooltip>
            )}
            {todo.reminderTime && (
              <Tooltip title="提醒时间">
                <Text type="secondary" style={{ fontSize: 12 }}>
                  <BellOutlined /> {formatDateTime(todo.reminderTime)}
                </Text>
              </Tooltip>
            )}
            <Text type="secondary" style={{ fontSize: 12 }}>
              创建于 {dayjs(todo.createdAt).format('MM-DD HH:mm')}
            </Text>
          </div>
        </div>

        <Space size="small">
          <Button
            type="text"
            size="small"
            icon={<EditOutlined />}
            onClick={() => onEdit(todo)}
            disabled={todo.completed}
          />
          <Popconfirm
            title="确定删除此待办？"
            onConfirm={() => deleteTodo(todo.id)}
            okText="删除"
            cancelText="取消"
            okButtonProps={{ danger: true }}
          >
            <Button type="text" size="small" danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      </div>
    </Card>
  );
});

TodoItem.displayName = 'TodoItem';

export default TodoItem;
