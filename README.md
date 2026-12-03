# 舒衣数创

面向全家基础内衣/家居（6 岁到 60+）电商的本地 AI 生产工作台：秋衣秋裤套装、夏季短袖短裤家居套装与单T恤、加绒背心、单秋裤、单保暖裤等基础单品，聚焦商品视觉、内容生产、素材管理和交付协作。

## 当前能力

- 商品图：平铺、室内、外景、换装、修图和款式设计。
- 电商内容：海报、详情页、商品文案、种草内容和视频故事板。
- 业务管理：素材库、SKU、生产任务、渠道计划、交付检查和批量导出。
- 本地工具：RealESRGAN 超分、Vtracer 矢量化、FFmpeg 视频处理。
- 接口配置：保存多套 OpenAI-compatible 图像、视觉/文本和视频接口。

## 项目约定

- 根目录是唯一有效源码，不在项目内维护第二份源码副本。
- `src/`、`electron/`、`resources/`、`scripts/` 和 `docs/` 属于正式项目内容。
- `node_modules/`、`dist-*`、`releases/` 和便携包均为可重建产物，不提交到 Git。
- 萌衣数创时期的历史版本索引见 [docs/08-历史版本索引.md](docs/08-历史版本索引.md)；舒衣数创归档目录另行约定。

## 本地运行

```bash
npm ci
npm run dev
```

常用命令：

```bash
npm run dev:web
npm run selfcheck
npm run typecheck
npm run build
npm run make:portable
```

`npm run dev` 用于完整 Electron 测试；`npm run dev:web` 只适合查看界面，不能使用本地文件和工具能力。

## 文档入口

- [产品说明](docs/01-产品说明.md)
- [功能模块清单](docs/02-功能模块清单.md)
- [项目结构](docs/03-项目结构.md)
- [开发运行说明](docs/04-开发运行说明.md)
- [数据保存说明](docs/05-数据保存说明.md)
- [接口调用说明](docs/06-接口调用说明.md)
- [版本发布流程](docs/07-版本发布流程.md)
- [历史版本索引](docs/08-历史版本索引.md)
