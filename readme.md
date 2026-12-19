# 八年级复习资料生成器 (Grade 8 Review Material Generator)

一个基于 React + TypeScript + Vite 构建的八年级全科复习与刷题辅助 Web 应用。涵盖语文、数学、英语、物理、历史、地理、生物、道法（政治）八大学科的知识点梳理、专项练习、复习计划及错题本功能。

## ✨ 核心功能

- **全科知识体系**：内置语文、数学、英语、物理、历史、地理、生物、政治八大学科的结构化复习数据。
- **多维度视图浏览**：支持按学科（`SubjectView`）及知识模块（`BlockView`）系统化查阅重点内容。
- **在线测验练习 (`Quiz`)**：支持针对性刷题检测，巩固所学知识点。
- **专属错题本 (`WrongBook`)**：自动收录或管理错题，方便考前集中查漏补缺。
- **复习计划管理 (`Plan`)**：帮助学生合理规划每日与阶段性复习进度。
- **全局快速检索 (`Search`)**：支持跨学科关键词搜索，快速定位概念与考点。

## 🛠️ 技术栈

- **前端框架**：React + TypeScript
- **构建工具**：Vite
- **样式方案**：CSS / Tailwind CSS

## 📁 目录结构

```text
grade-8-review-material-generator/
├── index.html              # 应用入口 HTML
├── package.json            # 项目依赖与脚本配置
├── tsconfig.json           # TypeScript 配置
├── vite.config.ts          # Vite 构建配置
└── src/
    ├── main.tsx            # 应用挂载入口
    ├── App.tsx             # 主应用与路由/状态调度
    ├── index.css           # 全局样式
    ├── store.ts            # 应用状态与本地数据管理
    ├── components/         # 核心功能组件
    │   ├── Home.tsx        # 首页概览
    │   ├── SubjectView.tsx # 学科视图
    │   ├── BlockView.tsx   # 知识块详情视图
    │   ├── Quiz.tsx        # 测验刷题模块
    │   ├── WrongBook.tsx   # 错题本模块
    │   ├── Plan.tsx        # 复习计划模块
    │   └── Search.tsx      # 全局搜索模块
    ├── data/               # 八年级各学科静态题库与知识点数据
    │   ├── index.ts        # 数据统一导出
    │   ├── types.ts        # 数据结构类型定义
    │   ├── chinese.ts      # 语文
    │   ├── math.ts         # 数学
    │   ├── english.ts      # 英语
    │   ├── physics.ts      # 物理
    │   ├── history.ts      # 历史
    │   ├── geography.ts    # 地理
    │   ├── biology.ts      # 生物
    │   └── politics.ts     # 道法/政治
    └── utils/
        └── cn.ts           # 样式类名合并工具
```

## 🚀 本地运行指南

### 环境要求
- [Node.js](https://nodejs.org) (推荐 v18 及以上 LTS 版本)

### 安装与启动

1. **进入项目根目录**：
   ```bash
   cd grade-8-review-material-generator
   ```

2. **安装依赖**：
   ```bash
   npm install
   ```

3. **启动本地开发服务器**：
   ```bash
   npm run dev
   ```

4. **访问应用**：
   启动成功后，在浏览器中打开终端提示的本地地址（通常为 `http://localhost:5173/`）。

### 生产环境打包

如需部署到服务器或静态托管平台，可执行以下命令生成打包文件（默认输出至 `dist/` 目录）：

```bash
npm run build
```

> **Windows PowerShell 用户提示**：若在 PowerShell 中运行 `npm` 提示“禁止运行脚本”，请先输入 `cmd` 切换至命令提示符，再执行上述命令。
