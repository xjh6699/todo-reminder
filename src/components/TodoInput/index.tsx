import React, { useEffect } from 'react';
import { Form, Input, Select, DatePicker, TimePicker, Button, Space, Radio, Card } from 'antd';
import { PlusOutlined, EditOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import type { Dayjs } from 'dayjs';
import { useTodoStore } from '../../store/useTodoStore';
import { PRIORITY_OPTIONS } from '../../utils/constants';
import { Priority } from '../../types/todo';
import type { Todo } from '../../types/todo';

const { TextArea } = Input;

interface TodoInputProps {
  editTodo?: Todo | null;
  onCancelEdit?: () => void;
}

const TodoInput: React.FC<TodoInputProps> = ({ editTodo, onCancelEdit }) => {
  const [form] = Form.useForm();
  const addTodo = useTodoStore((s) => s.addTodo);
  const updateTodo = useTodoStore((s) => s.updateTodo);
  const categories = useTodoStore((s) => s.categories);

  const isEditing = !!editTodo;

  useEffect(() => {
    if (editTodo) {
      form.setFieldsValue({
        title: editTodo.title,
        description: editTodo.description || '',
        priority: editTodo.priority,
        categoryId: editTodo.categoryId,
        dueDate: editTodo.dueDate ? dayjs(editTodo.dueDate) : null,
        reminderTime: editTodo.reminderTime ? dayjs(editTodo.reminderTime) : null,
      });
    } else {
      form.resetFields();
    }
  }, [editTodo, form]);

  const handleSubmit = (values: {
    title: string;
    description?: string;
    priority: Priority;
    categoryId: string | null;
    dueDate?: Dayjs | null;
    reminderTime?: Dayjs | null;
  }) => {
    const dueDate = values.dueDate ? values.dueDate.toISOString() : null;
    const reminderTime = values.reminderTime ? values.reminderTime.toISOString() : null;

    if (isEditing && editTodo) {
      updateTodo(editTodo.id, {
        title: values.title,
        description: values.description || undefined,
        priority: values.priority,
        categoryId: values.categoryId || null,
        dueDate,
        reminderTime,
      });
      onCancelEdit?.();
    } else {
      addTodo({
        title: values.title,
        description: values.description || undefined,
        priority: values.priority,
        categoryId: values.categoryId || null,
        dueDate,
        reminderTime,
        completed: false,
      });
    }

    form.resetFields();
  };

  return (
    <Card
      title={
        <Space>
          {isEditing ? <EditOutlined /> : <PlusOutlined />}
          <span>{isEditing ? '编辑待办' : '新建待办'}</span>
        </Space>
      }
      style={{ marginBottom: 16 }}
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
        initialValues={{ priority: Priority.Medium, categoryId: null }}
      >
        <Form.Item
          name="title"
          label="标题"
          rules={[{ required: true, message: '请输入待办标题' }]}
        >
          <Input placeholder="请输入待办事项标题" />
        </Form.Item>

        <Form.Item name="description" label="描述">
          <TextArea rows={2} placeholder="请输入描述（可选）" />
        </Form.Item>

        <Space size="middle" style={{ width: '100%' }} wrap>
          <Form.Item name="priority" label="优先级" style={{ marginBottom: 0 }}>
            <Radio.Group>
              {PRIORITY_OPTIONS.map((opt) => (
                <Radio key={opt.value} value={opt.value}>
                  {opt.label}
                </Radio>
              ))}
            </Radio.Group>
          </Form.Item>

          <Form.Item name="categoryId" label="分类" style={{ marginBottom: 0, minWidth: 120 }}>
            <Select placeholder="选择分类" allowClear>
              {categories.map((cat) => (
                <Select.Option key={cat.id} value={cat.id}>
                  <Space>
                    <span
                      style={{
                        display: 'inline-block',
                        width: 10,
                        height: 10,
                        borderRadius: '50%',
                        backgroundColor: cat.color,
                      }}
                    />
                    {cat.name}
                  </Space>
                </Select.Option>
              ))}
            </Select>
          </Form.Item>
        </Space>

        <Space size="middle" style={{ width: '100%', marginTop: 8 }} wrap>
          <Form.Item name="dueDate" label="截止时间" style={{ marginBottom: 0 }}>
            <DatePicker showTime placeholder="选择截止时间" />
          </Form.Item>

          <Form.Item name="reminderTime" label="提醒时间" style={{ marginBottom: 0 }}>
            <DatePicker showTime placeholder="选择提醒时间" />
          </Form.Item>
        </Space>

        <Form.Item style={{ marginTop: 16, marginBottom: 0 }}>
          <Space>
            <Button type="primary" htmlType="submit" icon={isEditing ? <EditOutlined /> : <PlusOutlined />}>
              {isEditing ? '保存修改' : '添加待办'}
            </Button>
            {isEditing && onCancelEdit && (
              <Button onClick={onCancelEdit}>取消编辑</Button>
            )}
          </Space>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default TodoInput;
