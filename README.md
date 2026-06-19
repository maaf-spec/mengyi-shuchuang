# 萌衣数创

0-3 岁宝宝服饰电商 AI 生产工作台。项目只保留本地个人业务功能：生图、生视频、详情页、资产库、SKU、上架资料、交付检查、本地工具和中转接口配置。

不包含登录、会员、余额、订单、机器码、云后台或管理员系统。

## 当前能力

- 宝宝服饰主图生产：平铺主图、场景图、外景图、修图处理、款式辅助。
- 电商内容生产：详情页、上架文案、活动海报、种草内容、短视频故事板。
- 本地资产库：图片/视频/文本入库、预览、筛选、下载、PSD 导出、素材包导出、跨模块引用。
- 宝宝服饰专项：品类、月龄尺码、面料卖点、安全检查、宝宝场景提示词。
- 质量控制：颜色/版型/图案/结构锁定，生成后像素、清晰度和电商可用性检查。
- SKU 与交付：SKU 档案、颜色尺码矩阵、平台上架资料包、交付缺口检查、批量命名建议。
- 本地工具：RealESRGAN 超分、Vtracer 矢量化、FFmpeg 视频合并。
- 接口存档：可保存多套图像、视觉/文本、视频模型中转配置。

## 运行源码

```bash
npm install
npm run dev
```

常用命令：

```bash
npm run selfcheck
npm run typecheck
npm run build
npm run make:portable
npm run start
```

说明：

- `npm run dev` 会启动 Vite 和 Electron，适合完整测试文件选择、保存、生图、生视频和本地工具。
- `npm run dev:web` 只启动浏览器预览，适合看界面；浏览器预览不能直接使用 Electron 本地能力。
- `npm run make:portable` 会生成可双击运行的 Windows 便携测试包。

## 便携包

构建后便携包位置：

```text
dist-portable/MengYi-ShuChuang-Test/萌衣数创.exe
```

GitHub 普通代码仓库不能直接提交超过 100MB 的程序文件，因此便携包建议作为 GitHub Release 附件发布。

## 中转接口

程序按 OpenAI-compatible 风格调用你的中转接口：

- 图像生成：`/v1/images/generations`、`/images/generations`
- 图像带参考图/编辑：`/v1/chat/completions`、`/chat/completions`、`/api/v1/chat/completions`
- 视觉/文本：`/v1/chat/completions`、`/chat/completions`、`/api/v1/chat/completions`
- 视频提交：`/v1/video/create`、`/video/create`、`/v1/videos`、`/videos`、`/v2/videos/generations`
- 视频轮询：支持常见任务 ID、轮询 URL 和 `/tasks/:id` 形式

密钥不会写死在源码里，只保存在本机应用数据中。

## 最近验证

- `npm run typecheck`：通过
- `npm run selfcheck`：通过
- `npm run build`：通过
- `npm run make:portable`：通过
