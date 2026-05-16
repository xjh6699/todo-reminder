import React, { useState } from 'react';
import { App as AntApp, Layout, Typography, theme } from 'antd';
import { CheckSquareOutlined } from '@ant-design/icons';
import TodoInput from './components/TodoInput';
import TodoFilter from './components/TodoFilter';
import TodoList from './components/TodoList';
import CategoryManager from './components/CategoryManager';
import ReminderSettings from './components/ReminderSettings';
import { useReminder } from './hooks/useReminder';
import type { Todo } from './types/todo';
import './App.css';

const { Header, Content } = Layout;
const { Title } = Typography;

function AppContent() {
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);

  // 启动提醒轮询
  useReminder();

  const handleEdit = (todo: Todo) => {
    setEditingTodo(todo);
    // 滚动到顶部表单
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingTodo(null);
  };

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ display: 'flex', alignItems: 'center', padding: '0 24px', gap: 12 }}>
        <CheckSquareOutlined style={{ fontSize: 20, color: '#fff' }} />
        <Title level={4} style={{ color: '#fff', margin: 0, whiteSpace: 'nowrap' }}>
          待办提醒工具
        </Title>
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 4 }}>
          <CategoryManager />
          <ReminderSettings />
        </div>
      </Header>
      <Content style={{ padding: '24px 16px', maxWidth: 960, margin: '0 auto', width: '100%' }}>
        <TodoInput editTodo={editingTodo} onCancelEdit={handleCancelEdit} />
        <TodoFilter />
        <TodoList editingTodo={editingTodo} onEdit={handleEdit} />
      </Content>
    </Layout>
  );
}

export default function App() {
  return (
    <AntApp>
      <AppContent />
    </AntApp>
  );
}
