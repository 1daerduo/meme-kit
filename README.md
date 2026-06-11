# BarcodeForge — 免费在线条码生成器

专业的条码生成工具，支持 20+ 种条码格式，100% 浏览器端处理，无需上传服务器。

## ✨ 功能特性

### 🔤 20+ 条码格式
- **零售**: CODE128、EAN-13、EAN-8、UPC-A、UPC-E、EAN-5、EAN-2、CODE128A/B/C、MSI 系列
- **物流**: ITF-14、ITF
- **工业**: Code 39
- **医药**: Pharmacode
- **其他**: Codabar

### 🖥️ 实时预览
输入数据 → 选择格式 → 实时生成预览，所见即所得

### 📥 多格式导出
- **SVG 矢量**：印刷级质量，适合产品包装
- **PNG/JPEG 下载**：可选分辨率 (1x/2x/3x/4x)

### 🎨 自定义选项
- 尺寸（宽度/高度）
- 颜色（前景色/背景色）
- 是否显示文字
- 字体大小、边距等

### 📦 批量生成
- CSV 导入（Excel 可编辑）
- 支持每行指定不同格式
- 批量下载 ZIP 压缩包

### 🏷️ 电商标签模板
- Amazon FNSKU 标签（30/44 张 A4）
- Walmart GTIN 标签（ITF-14，4 张 A4）
- Shopify 产品标签（24 张 A4）
- 打印级排版，直接打印

### 🌐 双语支持
- 默认中文
- `/en` 路径为英文版
- 每个格式独立 SEO 页面

## 🛠️ 技术栈

- **框架**: Next.js 14 (App Router) + TypeScript
- **样式**: Tailwind CSS
- **条码生成**: JsBarcode (纯前端)
- **导出**: JSZip + FileSaver.js
- **CSV 解析**: Papa Parse
- **部署**: Cloudflare Pages (SSG 静态导出)

## 🚀 本地开发

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建静态导出
npm run build

# 输出在 out/ 目录
```

## 📦 部署到 Cloudflare Pages

1. 将代码推送到 GitHub
2. 在 Cloudflare Pages 中连接仓库
3. 构建设置：
   - **构建命令**: `npm run build`
   - **输出目录**: `out`
   - **Node.js 版本**: 18+（推荐 22）
4. 添加环境变量（可选）：
   - `NODE_VERSION`: `22.22.2`

### 手动部署

```bash
# 构建
npm run build

# 使用 wrangler 部署
npx wrangler pages deploy out
```

## 📁 项目结构

```
barcode-forge/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # 根布局（中/英文）
│   │   ├── page.tsx            # 中文首页
│   │   ├── globals.css         # 全局样式
│   │   ├── sitemap.ts         # SEO 站点地图
│   │   ├── robots.ts          # 搜索引擎爬虫规则
│   │   ├── barcode/[format]/  # 条码格式动态页
│   │   ├── batch/page.tsx     # 批量生成页
│   │   ├── labels/page.tsx    # 标签模板页
│   │   └── en/               # 英文版对应页面
│   ├── components/
│   │   ├── Header.tsx         # 导航栏
│   │   ├── Footer.tsx         # 页脚
│   │   ├── BarcodeGenerator.tsx  # 核心条码生成器
│   │   ├── BatchGenerator.tsx    # 批量生成组件
│   │   └── LabelTemplate.tsx     # 标签模板组件
│   └── lib/
│       ├── types.ts           # TypeScript 类型定义
│       └── barcode-formats.ts # 条码格式配置
├── public/                   # 静态资源
├── next.config.mjs            # Next.js 配置（SSG 导出）
├── tailwind.config.ts        # Tailwind 配置
├── tsconfig.json             # TypeScript 配置
└── package.json
```

## 🔒 隐私承诺

所有条码生成过程 **100% 在浏览器端完成**，您的数据不会上传到任何服务器。关闭标签页后，所有数据立即清除。

## 📄 许可证

MIT License

---

由 [WorkBuddy](https://cnb.cool) 构建 ❤️
