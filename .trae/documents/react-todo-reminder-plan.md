# React 待办提醒工具 — 实施计划

## 概要

使用 **React 19 + TypeScript + Vite + Ant Design 5 + Zustand** 构建一个网页待办提醒工具，支持待办事项的增删改查、分类管理、定时提醒（浏览器通知 + 页面内通知）、本地数据持久化（localStorage）、以及多维度的筛选与搜索。

## 当前状态

- 工作目录 `c:\Users\17681\Desktop\提醒工具` 为空，需从零初始化
- 技术栈已确认：React + TypeScript + Vite + Ant Design 5
- 核心功能已确认：基础待办管理、定时提醒、本地持久化、筛选与搜索

## 技术选型决策

| 决策项 | 选择 | 理由 |
|--------|------|------|
| 构建工具 | Vite (react-ts 模板) | 快速、现代、React 官方推荐 |
| UI 框架 | Ant Design 5 | 组件丰富、中文生态好 |
| 状态管理 | Zustand + persist 中间件 | 轻量、内置 localStorage 持久化、TypeScript 友好 |
| 日期处理 | dayjs | antd 5 内置依赖，体积小 |
| ID 生成 | uuid | 唯一标识 |
| 定时提醒 | setInterval 轮询 + Browser Notification API | 页面内 + 系统级双重提醒 |

## 项目目录结构

```
c:\Users\17681\Desktop\提醒工具\
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── src/
    ├── main.tsx                         # 入口，antd 兼容配置 + dayjs 中文
    ├── App.tsx                          # 根布局，整合所有组件
    ├── App.css / index.css              # 样式
    ├── types/
    │   └── todo.ts                      # 类型定义（Todo, Category, FilterParams 等）
    ├── store/
    │   ├── useTodoStore.ts              # 待办事项 + 分类 + 筛选 store
    │   └── useNotificationStore.ts      # 通知权限 + 提醒记录 store
    ├── hooks/
    │   ├── useNotification.ts           # Browser Notification API 封装
    │   └── useReminder.ts              # 定时提醒轮询（5秒间隔）
    ├── components/
    │   ├── TodoInput/index.tsx          # 新建/编辑待办表单
    │   ├── TodoList/
    │   │   ├── index.tsx                # 待办列表容器
    │   │   └── TodoItem.tsx             # 单个待办卡片
    │   ├── TodoFilter/index.tsx         # 筛选/搜索/排序工具栏
    │   ├── CategoryManager/index.tsx    # 分类管理弹窗
    │   └── ReminderSettings/index.tsx   # 通知权限管理
    └── utils/
        ├── constants.ts                 # 常量（优先级选项、排序选项等）
        └── helpers.ts                   # 工具函数（日期格式化等）
```

## 数据模型

```typescript
interface Todo {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  categoryId: string | null;
  dueDate: string | null;          // ISO 字符串
  reminderTime: string | null;     // ISO 字符串
  reminded: boolean;
  createdAt: string;
  updatedAt: string;
}

interface Category {
  id: string;
  name: string;
  color: string;
  icon?: string;
}

interface FilterParams {
  keyword: string;
  status: 'all' | 'pending' | 'completed' | 'overdue';
  categoryId: string | 'all';
  priority: 'all' | 'low' | 'medium' | 'high';
  sortBy: 'createdAt' | 'dueDate' | 'priority' | 'updatedAt';
  sortOrder: 'ascend' | 'descend';
}
```

## 提醒机制

- **轮询**：每 5 秒检查一次是否有到期提醒
- **页面在前台**：使用 Ant Design `message.warning` 页面内提醒
- **页面在后台**：使用 Browser Notification API 系统级通知
- **防重复**：`reminded` 字段 + `notifiedRef` 双重保障
- **权限管理**：页面加载时引导用户授权通知权限

## 分步实施计划

### 第 1 步：项目初始化

- `npm create vite@latest . -- --template react-ts`
- `npm install antd@5 @ant-design/icons dayjs zustand uuid`
- `npm install -D @types/uuid`
- 修改 `src/main.tsx`：引入 `StyleProvider`（antd 5 + React 19 兼容）、`ConfigProvider`（中文 locale）、dayjs 中文
- 修改 `src/App.tsx`：搭建基础 Layout 骨架

### 第 2 步：类型定义与常量

- 创建 `src/types/todo.ts`：Todo、Category、FilterParams 等类型
- 创建 `src/utils/constants.ts`：优先级选项、排序选项、状态选项
- 创建 `src/utils/helpers.ts`：日期格式化、优先级标签等工具函数

### 第 3 步：Zustand Store

- 创建 `src/store/useTodoStore.ts`：待办 CRUD、分类 CRUD、筛选逻辑、localStorage 持久化
- 创建 `src/store/useNotificationStore.ts`：通知权限状态、提醒记录

### 第 4 步：自定义 Hooks

- 创建 `src/hooks/useNotification.ts`：请求通知权限、发送系统通知
- 创建 `src/hooks/useReminder.ts`：定时轮询检查到期提醒，触发页面内/系统通知

### 第 5 步：TodoInput 组件

- 新建/编辑待办表单（标题、描述、分类、优先级、截止时间、提醒时间）
- 使用 antd Form、Input、Select、DatePicker、Button

### 第 6 步：TodoFilter 组件

- 搜索框、状态/分类/优先级筛选、排序选择、重置按钮
- 使用 antd Input.Search、Select、Space

### 第 7 步：TodoItem 组件

- 单个待办卡片（Checkbox、标题、描述、优先级 Tag、分类 Tag、截止时间、操作按钮）
- 过期标红、完成删除线
- 使用 antd Card、Checkbox、Tag、Dropdown、Popconfirm

### 第 8 步：TodoList 组件

- 列表容器，从 store 获取筛选后数据
- 空状态展示、统计信息
- 使用 antd List、Empty

### 第 9 步：CategoryManager 组件

- 分类管理弹窗（Modal），增删改分类
- 使用 antd Modal、Form、ColorPicker、Popconfirm

### 第 10 步：ReminderSettings 组件

- 通知权限状态展示、授权按钮、提醒记录
- 使用 antd Button、Badge、List

### 第 11 步：App.tsx 整合

- 使用 antd `App` 组件包裹（提供 message 上下文）
- Layout 布局：Header（标题 + 分类管理 + 提醒设置）+ Content（TodoInput + TodoFilter + TodoList）
- 引入 useReminder 启动轮询
- 响应式样式

### 第 12 步：测试与验证

- 功能测试：增删改查、搜索筛选排序、分类管理、定时提醒、数据持久化
- 边界测试：空列表、过期时间、删除分类、localStorage 清空
- 性能优化：React.memo、useMemo

## 注意事项

- antd 5.x 与 React 19 存在兼容性问题，需使用 `StyleProvider layer` 包裹；若仍有问题则升级到 antd 6.x
- Browser Notification API 仅在 HTTPS 或 localhost 下可用，Vite 开发服务器满足条件
- 页面关闭后无法发送提醒，需提示用户保持页面打开
- localStorage 约 5MB 容量限制，对待办应用足够
