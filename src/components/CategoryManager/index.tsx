import React, { useState } from 'react';
import { Modal, Button, Form, Input, Space, List, Popconfirm, ColorPicker, message } from 'antd';
import { AppstoreOutlined, PlusOutlined, DeleteOutlined, EditOutlined } from '@ant-design/icons';
import type { Color } from 'antd/es/color-picker';
import { useTodoStore } from '../../store/useTodoStore';

const CategoryManager: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form] = Form.useForm();

  const categories = useTodoStore((s) => s.categories);
  const addCategory = useTodoStore((s) => s.addCategory);
  const updateCategory = useTodoStore((s) => s.updateCategory);
  const deleteCategory = useTodoStore((s) => s.deleteCategory);

  const handleOpen = () => {
    form.resetFields();
    setEditingId(null);
    setOpen(true);
  };

  const handleSubmit = (values: { name: string; color: Color | string }) => {
    const color = typeof values.color === 'string' ? values.color : values.color.toHexString();

    if (editingId) {
      updateCategory(editingId, { name: values.name, color });
      message.success('分类已更新');
    } else {
      addCategory(values.name, color);
      message.success('分类已添加');
    }

    form.resetFields();
    setEditingId(null);
  };

  const handleEdit = (id: string, name: string, color: string) => {
    setEditingId(id);
    form.setFieldsValue({ name, color });
  };

  const handleDelete = (id: string) => {
    deleteCategory(id);
    message.success('分类已删除，相关待办已归为"未分类"');
  };

  return (
    <>
      <Button
        type="text"
        icon={<AppstoreOutlined />}
        onClick={handleOpen}
        style={{ color: '#fff' }}
      >
        管理分类
      </Button>

      <Modal
        title="分类管理"
        open={open}
        onCancel={() => {
          setOpen(false);
          setEditingId(null);
          form.resetFields();
        }}
        footer={null}
        width={480}
      >
        <Form form={form} layout="inline" onFinish={handleSubmit} style={{ marginBottom: 16 }}>
          <Form.Item
            name="name"
            rules={[{ required: true, message: '请输入分类名称' }]}
            style={{ flex: 1 }}
          >
            <Input placeholder="分类名称" />
          </Form.Item>
          <Form.Item
            name="color"
            initialValue="#1890ff"
            rules={[{ required: true, message: '请选择颜色' }]}
          >
            <ColorPicker size="small" />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit" icon={editingId ? <EditOutlined /> : <PlusOutlined />} size="small">
              {editingId ? '更新' : '添加'}
            </Button>
            {editingId && (
              <Button
                size="small"
                onClick={() => {
                  setEditingId(null);
                  form.resetFields();
                }}
                style={{ marginLeft: 4 }}
              >
                取消
              </Button>
            )}
          </Form.Item>
        </Form>

        <List
          size="small"
          bordered
          dataSource={categories}
          renderItem={(cat) => (
            <List.Item
              actions={[
                <Button
                  key="edit"
                  type="text"
                  size="small"
                  icon={<EditOutlined />}
                  onClick={() => handleEdit(cat.id, cat.name, cat.color)}
                />,
                <Popconfirm
                  key="delete"
                  title="删除此分类？"
                  description={'该分类下的待办将变为"未分类"'}
                  onConfirm={() => handleDelete(cat.id)}
                  okText="删除"
                  cancelText="取消"
                  okButtonProps={{ danger: true }}
                >
                  <Button type="text" size="small" danger icon={<DeleteOutlined />} />
                </Popconfirm>,
              ]}
            >
              <Space>
                <span
                  style={{
                    display: 'inline-block',
                    width: 14,
                    height: 14,
                    borderRadius: '50%',
                    backgroundColor: cat.color,
                  }}
                />
                <span>{cat.name}</span>
              </Space>
            </List.Item>
          )}
        />
      </Modal>
    </>
  );
};

export default CategoryManager;
