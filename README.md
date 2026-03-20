# Recipe & Shopping List

一个面向家庭用户的菜谱管理工具，支持浏览菜谱、生成购物清单、收藏等功能。

## 技术栈

- **前端框架**: Vue 3 (Composition API)
- **构建工具**: Vite
- **状态管理**: Pinia
- **路由管理**: Vue Router 4
- **HTTP 客户端**: Axios
- **UI 组件库**: Element Plus
- **样式预处理**: SCSS
- **工具库**: Lodash (防抖等)、Dayjs (时间处理)

## 功能模块

### 菜谱模块
- 菜谱列表浏览（支持分页/无限滚动）
- 菜谱搜索（按名称、食材，支持防抖）
- 菜谱详情查看（图片、食材、步骤）
- 收藏/取消收藏菜谱

### 购物清单模块
- 根据所选菜谱自动合并食材，生成清单
- 手动增删清单项
- 勾选购买状态
- 清空/删除清单

### 用户模块（可选）
- 注册/登录（JWT）
- 个人信息管理

## 安装和运行

```bash
# 安装依赖
npm install

# 开发模式
npm run dev

# 构建生产版本
npm run build

# 预览生产版本
npm run preview
```

## 项目结构

```
src/
├── api/          # API 接口封装
├── components/   # 公共组件
├── stores/       # Pinia 状态管理
├── views/        # 页面视图
├── router/       # 路由配置
├── utils/        # 工具函数
├── mock/         # 模拟数据
└── styles/       # 样式文件
```

## 页面路由

| 路径 | 名称 | 组件 |
|------|------|------|
| `/` | 首页 | 菜谱列表（推荐/最新） |
| `/recipes` | 菜谱列表 | 支持搜索筛选 |
| `/recipe/:id` | 菜谱详情 | 详情页 + 收藏按钮 + "加入购物清单" |
| `/shopping` | 购物清单 | 清单展示与编辑 |
| `/favorites` | 我的收藏 | 收藏列表 |
| `/login` | 登录 | 登录表单 |
| `/register` | 注册 | 注册表单 |

## API 接口

### 菜谱接口
- `GET /recipes` - 获取菜谱列表（支持关键词分页）
- `GET /recipes/:id` - 获取菜谱详情

### 收藏接口
- `POST /favorites` - 收藏菜谱
- `DELETE /favorites/:id` - 取消收藏
- `GET /favorites` - 获取收藏列表

### 购物清单接口
- `POST /shopping/generate` - 根据菜谱IDs生成清单
- `GET /shopping` - 获取当前用户购物清单
- `PUT /shopping/:id` - 更新清单项
- `DELETE /shopping` - 清空清单

## 开发说明

当前使用模拟数据进行开发，如需连接真实 API，请取消注释 `src/api/` 目录下相应文件中的 API 调用代码。

### 自定义配置

- 修改 `vite.config.js` 中的代理配置
- 修改 `src/api/index.js` 中的 API 基础 URL

## 浏览器支持

- Chrome >= 87
- Firefox >= 78
- Safari >= 14
- Edge >= 88

## 许可证

MIT License