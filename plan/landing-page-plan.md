# Landing 页重构方案

## 目标

将现有 Three.js 3D 模板 landing 页重构成一个**中国个人博客首页**，纯 light 模式优先（shadcn CSS 变量自动适配主题，后续可随时切 dark）。

## 核心约束

- **单页设计**：整个 landing 页占满一屏（100vh），无需滚动
- **无 Three.js**：移除所有 3D 场景相关代码
- **无 GSAP / Lenis**：不依赖任何第三方滚动/动画库
- **技术栈**：shadcn 组件 + lucide 图标 + Tailwind CSS 4 + next-intl
- **品牌名**：谷神的技术沙发
- **主题**：纯 light 模式（shadcn CSS 变量已内置 light/dark 两套 token）
---

## I. 设计构图

单屏布局从上到下：

```
┌─────────────────────────────────┐
│         顶部装饰线条/标识          │
│                                 │
│      大标题：谷神的技术沙发          │
│      副标题：一行个人简介           │
│                                 │
│    ┌─────┐  ┌─────┐  ┌─────┐   │
│    │ 技术 │  │ 生活 │  │ 开源 │   │  ← 分类标签
│    └─────┘  └─────┘  └─────┘   │
│                                 │
│    [GitHub] [Twitter] [RSS]     │  ← 社交链接
│                                 │
│          底部版权信息              │
└─────────────────────────────────┘
```

所有内容垂直居中，全屏布局，无需滚动。

---

## II. 文件变更清单

### 删除文件（3 个）

| 文件 | 原因 |
|------|------|
| `components/landing/scene.tsx` | Three.js Canvas 容器，无用 |
| `components/landing/lucky-text.tsx` | 3D 文字渲染，无用 |
| `components/landing/animation-store.ts` | GSAP/Three.js 共享状态，无用 |

### 重写文件（7 个）

| 文件 | 当前功能 | 改为 |
|------|---------|------|
| `components/landing/scroll-overlay.tsx` | GSAP 滚动编排器 | 纯容器组件 `LandingPage`，组装各子 section |
| `components/landing/sections/hero-section.tsx` | 3D scene 配套的 hero | 单页主标题 + 副标题 |
| `components/landing/sections/features-section.tsx` | 3D scene 配套的 feature 卡片 | 分类标签区 |
| `components/landing/sections/cta-section.tsx` | CTA 按钮 | 社交链接 + 版权页脚 |
| `components/landing/sections/story-section.tsx` | 故事介绍 | **删除**（不再需要多屏内容） |
| `components/landing/sections/tech-section.tsx` | 技术栈标签 | **删除**（与分类标签重复） |
| `app/[locale]/page.tsx` | 占位 Home | 引入新的 LandingPage |

### 更新文件（3 个）

| 文件 | 说明 |
|------|------|
| `app/[locale]/layout.tsx` | 去掉 `<html>` 标签上的 `"dark"` class，让 shadcn 走 light 主题 |
| `messages/zh.json` → `Landing` 字段 | 替换为博客风格文案 |
| `messages/en.json` → `Landing` 字段 | 同步英文文案 |

---

## III. 各 Section 详细设计

### 1. LandingPage（容器）

**文件：** `components/landing/scroll-overlay.tsx` → 重命名为保持兼容，或新建 `components/landing/landing-page.tsx`

结构：

```tsx
// 简单的 flex 容器，100vh 垂直居中
<div className="relative flex min-h-screen flex-col items-center justify-center">
  {/* 背景装饰 */}
  <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-zinc-950/50" />
  
  {/* 内容 */}
  <div className="relative z-10 flex flex-col items-center gap-8 px-4">
    <HeroSection />
    <CategoriesSection />
    <FooterSection />
  </div>
</div>
```

### 2. HeroSection

**文件：** `components/landing/sections/hero-section.tsx`

- 顶部：博客名称 "谷神的技术沙发"（`font-heading`，Playfair Display 字体，text-4xl/text-5xl）
- 下方：简短副标题，如 "记录技术，分享思考"（`text-muted-foreground`）
- 可选：一个小装饰分隔线

### 3. CategoriesSection

**文件：** `components/landing/sections/features-section.tsx` 原位重写

- 3~4 个分类标签水平排列
- 每个标签用 lucide 图标 + 文字
- 使用 shadcn `<Badge>` 组件（需添加），variant="outline" 或自定义样式
- 分类示例：技术 (`Terminal`)、生活 (`Heart`)、开源 (`GitFork`)、随笔 (`Feather`)

### 4. FooterSection

**文件：** `components/landing/sections/cta-section.tsx` 原位重写

- 社交链接行：GitHub / Twitter / RSS，用 lucide 图标 + `<Button variant="ghost" size="icon">`
- 底部版权：`© {year} 谷神的技术沙发`

---

## IV. 需要新增的 shadcn 组件

| 组件 | 添加命令 |
|------|---------|
| `Badge` | `npx shadcn@latest add badge` |

---

## V. 动画策略

- **零第三方动画库依赖**
- 全部使用 Tailwind CSS 内置动画：
  - 标题和内容使用 `animate-in fade-in` 类做挂载入场
  - 标签使用 `animate-in fade-in slide-in-from-bottom-2` 交错延迟
  - 社交图标 hover 时用 `transition-colors` + `hover:text-primary`
  - **light 模式下的颜色感受**：背景 `bg-background`（白色）、文字 `text-foreground`（深灰），分类标签 `Badge` 使用 shadcn 默认语义色，整体走干净素雅的中国博客风格

---

## VI. i18n 消息设计（zh.json）

```json
{
  "Landing": {
    "title": "谷神的技术沙发",
    "subtitle": "记录技术，分享思考",
    "category1": "技术",
    "category2": "生活",
    "category3": "开源",
    "category4": "随笔",
    "footerCopyright": "谷神的技术沙发"
  }
}
```

---

## VII. 执行步骤

1. 添加 `Badge` shadcn 组件
2. 删除 3 个 Three.js 相关文件
3. 重写 `sections/hero-section.tsx`
4. 重写 `sections/features-section.tsx` → 改为 CategoriesSection
5. 重写 `sections/cta-section.tsx` → 改为 FooterSection
6. 删除 `sections/story-section.tsx`
7. 删除 `sections/tech-section.tsx`
8. 重写 `scroll-overlay.tsx` → 改为 LandingPage 容器
9. 更新 `app/[locale]/layout.tsx` → 去掉 `"dark"` class
10. 更新 `app/[locale]/page.tsx`
11. 更新 `messages/zh.json` 和 `messages/en.json`
12. 验证编译无报错
