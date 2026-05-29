# QY-ADMIN 协作工作台

基于 Vue 3 + Vite + Element Plus 的前端演示项目，包含协作工作台、文件中心、主题切换等能力。

## 快速开始

```bash
pnpm install
pnpm dev      # http://localhost:9988
pnpm build    # 输出到 dist/
pnpm preview  # 预览构建结果
```

演示登录：任意用户名 + 6 位以上密码。

## 目录结构

```
src/
├── assets/
│   ├── fonts/          # 本地字体（Open Sans、Poppins）
│   └── images/         # 静态图片（登录插画等）
├── components/         # 通用组件
│   ├── AppearanceSwitcher.vue
│   ├── ColorThemePicker.vue
│   ├── LoginBackground.vue
│   ├── PageCard.vue
│   └── ThemeToggle.vue
├── constants/
│   ├── icons.js        # 导航图标映射
│   ├── navigation.js   # 路由 / 侧栏 / 快捷入口配置（单一数据源）
│   └── themeColors.js  # 主题色预设
├── layouts/
│   └── MainLayout.vue  # 后台布局（固定侧栏 + 右侧滚动）
├── pages/              # 页面
├── router/
├── stores/             # Pinia（用户、主题）
└── styles/
    ├── index.css       # 样式入口
    ├── fonts.css
    ├── theme.css       # 明暗结构色
    └── global.css      # 全局与 Element Plus 桥接
public/                 # 静态公共资源
```

## 功能模块

| 模块     | 路径              |
| -------- | ----------------- |
| 工作台   | `/home/dashboard` |
| 团队协作 | `/home/team`      |
| 数据洞察 | `/home/analytics` |
| 文件上传 | `/home/upload`    |
| 文件管理 | `/home/files`     |
| 系统设置 | `/home/settings`  |

## 主题

- **明暗模式**：顶栏切换，或「系统设置 → 外观」
- **主题色**：6 种预设（靛蓝 / 蔚蓝 / 翠绿 / 玫红 / 琥珀 / 紫罗兰）
- 偏好保存在 `localStorage`（`workhub-theme-prefs`）

## 说明

- 字体与图片均使用本地资源，无 Google Fonts 等外链依赖
- 文件上传为前端模拟，未对接真实后端 API
