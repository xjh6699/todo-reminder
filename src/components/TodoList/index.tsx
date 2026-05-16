import React, { useState, useMemo } from 'react';
import { Empty, Statistic, Row, Col, Typography } from 'antd';
import {
  CheckCircleOutlined,
  ClockCircleOutlined,
  ExclamationCircleOutlined,
  UnorderedListOutlined,
} from '@ant-design/icons';
import { useTodoStore } from '../../store/useTodoStore';
import TodoItem from './TodoItem';
import type { Todo } from '../../types/todo';

const { Title } = Typography;

interface TodoListProps {
  editingTodo: Todo | null;
  onEdit: (todo: Todo) => void;
}

const TodoList: React.FC<TodoListProps> = ({ editingTodo, onEdit }) => {
  const todos = useTodoStore((s) => s.todos);
  const getFilteredTodos = useTodoStore((s) => s.getFilteredTodos);

  const filteredTodos = useMemo(() => getFilteredTodos(), [todos, getFilteredTodos]);

  const totalCount = todos.length;
  const completedCount = todos.filter((t) => t.completed).length;
  const pendingCount = totalCount - completedCount;
  const overdueCount = todos.filter(
    (t) => !t.completed && t.dueDate && new Date(t.dueDate) < new Date()
  ).length;

  return (
    <div>
      {/* 统计信息 */}
      <Row gutter={16} style={{ marginBottom: 16 }}>
        <Col span={6}>
          <Statistic
            title="全部"
            value={totalCount}
            prefix={<UnorderedListOutlined />}
            valueStyle={{ fontSize: 20 }}
          />
        </Col>
        <Col span={6}>
          <Statistic
            title="待完成"
            value={pendingCount}
            prefix={<ClockCircleOutlined />}
            valueStyle={{ fontSize: 20, color: '#1890ff' }}
          />
        </Col>
        <Col span={6}>
          <Statistic
            title="已完成"
            value={completedCount}
            prefix={<CheckCircleOutlined />}
            valueStyle={{ fontSize: 20, color: '#52c41a' }}
          />
        </Col>
        <Col span={6}>
          <Statistic
            title="已过期"
            value={overdueCount}
            prefix={<ExclamationCircleOutlined />}
            valueStyle={{ fontSize: 20, color: overdueCount > 0 ? '#ff4d4f' : '#d9d9d9' }}
          />
        </Col>
      </Row>

      {/* 待办列表 */}
      {filteredTodos.length === 0 ? (
        <Empty
          description={totalCount === 0 ? '暂无待办事项，快去添加吧！' : '没有匹配的待办事项'}
          style={{ padding: '40px 0' }}
        />
      ) : (
        filteredTodos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onEdit={onEdit}
          />
        ))
      )}
    </div>
  );
};

export default TodoList;
