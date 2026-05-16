import React from 'react';
import { Input, Select, Space, Button, Row, Col } from 'antd';
import { SearchOutlined, ReloadOutlined } from '@ant-design/icons';
import { useTodoStore } from '../../store/useTodoStore';
import { STATUS_OPTIONS, SORT_OPTIONS, PRIORITY_OPTIONS } from '../../utils/constants';
import type { SortField, SortOrder } from '../../types/todo';

const { Search } = Input;

const TodoFilter: React.FC = () => {
  const filter = useTodoStore((s) => s.filter);
  const setFilter = useTodoStore((s) => s.setFilter);
  const resetFilter = useTodoStore((s) => s.resetFilter);
  const categories = useTodoStore((s) => s.categories);

  return (
    <div style={{ marginBottom: 16 }}>
      <Row gutter={[12, 12]} align="middle">
        <Col xs={24} sm={12} md={8}>
          <Search
            placeholder="搜索待办事项..."
            prefix={<SearchOutlined />}
            allowClear
            value={filter.keyword}
            onChange={(e) => setFilter({ keyword: e.target.value })}
          />
        </Col>
        <Col xs={12} sm={6} md={4}>
          <Select
            style={{ width: '100%' }}
            placeholder="状态"
            value={filter.status}
            onChange={(val) => setFilter({ status: val })}
            options={STATUS_OPTIONS.map((o) => ({ label: o.label, value: o.value }))}
          />
        </Col>
        <Col xs={12} sm={6} md={4}>
          <Select
            style={{ width: '100%' }}
            placeholder="分类"
            value={filter.categoryId}
            onChange={(val) => setFilter({ categoryId: val })}
            options={[
              { label: '全部分类', value: 'all' },
              ...categories.map((cat) => ({
                label: (
                  <span>
                    <span
                      style={{
                        display: 'inline-block',
                        width: 8,
                        height: 8,
                        borderRadius: '50%',
                        backgroundColor: cat.color,
                        marginRight: 6,
                      }}
                    />
                    {cat.name}
                  </span>
                ),
                value: cat.id,
              })),
            ]}
          />
        </Col>
        <Col xs={12} sm={6} md={4}>
          <Select
            style={{ width: '100%' }}
            placeholder="优先级"
            value={filter.priority}
            onChange={(val) => setFilter({ priority: val })}
            options={[
              { label: '全部', value: 'all' },
              ...PRIORITY_OPTIONS.map((o) => ({ label: o.label, value: o.value })),
            ]}
          />
        </Col>
        <Col xs={12} sm={6} md={4}>
          <Select
            style={{ width: '100%' }}
            placeholder="排序"
            value={filter.sortBy}
            onChange={(val: SortField) => setFilter({ sortBy: val })}
            options={SORT_OPTIONS.map((o) => ({ label: o.label, value: o.value }))}
          />
        </Col>
        <Col>
          <Space>
            <Button
              size="small"
              onClick={() =>
                setFilter({
                  sortOrder: filter.sortOrder === 'ascend' ? 'descend' : 'ascend',
                })
              }
            >
              {filter.sortOrder === 'ascend' ? '↑ 升序' : '↓ 降序'}
            </Button>
            <Button size="small" icon={<ReloadOutlined />} onClick={resetFilter}>
              重置
            </Button>
          </Space>
        </Col>
      </Row>
    </div>
  );
};

export default TodoFilter;
