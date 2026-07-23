import type { Ratio } from '../types';

export function buildVideoStoryboardPrompt(args: {
  mode: string;
  ratio: Ratio;
  customPrompt: string;
}): string {
  return buildVideoMasterStoryboardPrompt({
    caseId: videoMasterCases[0].id,
    mode: args.mode,
    ratio: args.ratio,
    duration: 10,
    customPrompt: args.customPrompt
  });
}

export type VideoMasterMode = 'social' | 'product' | 'lookbook';

export interface VideoMasterCase {
  id: string;
  label: string;
  title: string;
  summary: string;
  mode: VideoMasterMode;
  ratio: Ratio;
  duration: number;
  hook: string;
  structure: string;
  camera: string;
  copy: string;
  storyboard: string;
  video: string;
}

export const videoMasterCases: VideoMasterCase[] = [
  {
    id: 'social_hook',
    label: '种草转化',
    title: '抖音/小红书种草短片',
    summary: '前三秒抓点，强调宝宝真实穿着、亲子场景代入和轻转化。',
    mode: 'social',
    ratio: '9:16',
    duration: 15,
    hook: '首帧直接给出最能刺激点击的效果点和穿着结果。',
    structure: '开场钩子 -> 核心卖点 -> 细节特写 -> 场景延展 -> 轻 CTA 收束。',
    camera: '快速推近、手持跟拍、局部特写、轻转场切镜。',
    copy: '适合柔软亲肤观感、穿脱便利、活动余量、月龄场景和拍照记录等宝宝服饰种草表达。',
    storyboard: '建议 5-6 格分镜，开场必须先给识别点，再展开卖点与场景。',
    video: '节奏偏快，字幕短，适合社媒种草和评论区转化。'
  },
  {
    id: 'product_launch',
    label: '产品首发',
    title: '新品发布产品广告',
    summary: '突出单品 hero shot、光影质感和品牌高级感。',
    mode: 'product',
    ratio: '16:9',
    duration: 10,
    hook: '首帧直接建立品牌主视觉和商品识别度。',
    structure: '主视觉 -> 卖点拆解 -> 细节特写 -> 场景应用 -> 品牌收束。',
    camera: '稳定慢推、横移、微距扫细节、干净收尾。',
    copy: '围绕面料触感、宽松版型、裆扣/包边工艺、月龄适配和穿脱便利组织字幕与画面。',
    storyboard: '建议 4-5 格分镜，以广告片节奏表达商业质感。',
    video: '更接近品牌广告片，适合投放、首页和活动主视觉。'
  },
  {
    id: 'lookbook_series',
    label: '系列穿搭',
    title: '宝宝成长场景系列短片',
    summary: '连续展示同一系列在居家、爬行、学步和亲子出行中的搭配变化。',
    mode: 'lookbook',
    ratio: '16:9',
    duration: 12,
    hook: '通过月龄场景和套装切换建立系列感与成长陪伴感。',
    structure: '封面场景 -> 居家 -> 爬行/玩耍 -> 亲子出行 -> 收束。',
    camera: '安全定机位、坐姿/爬行/慢走跟随、面料和裆扣细节穿插。',
    copy: '字幕突出整套搭配、柔软松量、易活动和季节场景。',
    storyboard: '建议 5 格左右，重点是宝宝自然状态和商品细节，不设计危险动作。',
    video: '保持统一调性，强调月龄适配、搭配逻辑和真实亲子生活感。'
  },
  {
    id: 'campaign_event',
    label: '活动广告',
    title: '节日活动短广告',
    summary: '快速表达活动利益点和促销氛围。',
    mode: 'product',
    ratio: '16:9',
    duration: 8,
    hook: '首帧必须出现活动氛围和明确利益点。',
    structure: '活动氛围 -> 核心利益 -> 爆品卖点 -> 行动号召。',
    camera: '快切、字幕冲击、局部闪现、收尾 CTA。',
    copy: '适合限时、上新、福利、到手价、热卖等表达。',
    storyboard: '建议 4 格左右，信息密度高，节奏压缩。',
    video: '适合活动页、投放和节点促销。'
  },
  {
    id: 'detail_texture',
    label: '细节卖点',
    title: '面料工艺细节短片',
    summary: '专注面料、做工、纹理、五金和版型细节。',
    mode: 'product',
    ratio: '16:9',
    duration: 6,
    hook: '微距开场，直接进入材质与工艺。',
    structure: '细节开场 -> 工艺点 -> 面料纹理 -> 版型收束。',
    camera: 'macro sweep、rack focus、静态 hero close-up。',
    copy: '字幕突出面料、克重、垂感、走线、耐穿。',
    storyboard: '建议 3-4 格分镜，画面要干净、准确、克制。',
    video: '适合高客单和强调品质的商品。'
  },
  {
    id: 'outdoor_story',
    label: '户外场景',
    title: '自然场景种草短片',
    summary: '真实户外光线下的宝宝穿着和亲子生活方式感。',
    mode: 'social',
    ratio: '9:16',
    duration: 15,
    hook: '自然环境中的第一印象先建立氛围。',
    structure: '环境进入 -> 安全坐姿/慢走 -> 细节点 -> 亲子场景 -> 收尾。',
    camera: '低机位跟拍、侧逆光、安全慢走或玩耍、环境切镜。',
    copy: '适合公园、社区、亲子度假、周末出游等宝宝生活方式表达。',
    storyboard: '建议 5-6 格分镜，把场景和商品同时讲清楚。',
    video: '偏生活方式表达，兼顾场景和商品识别。'
  }
];

export function getVideoMasterCase(caseId: string): VideoMasterCase {
  return videoMasterCases.find((item) => item.id === caseId) || videoMasterCases[0];
}

function formatVideoDuration(duration: number): string {
  const value = Number.isFinite(duration) ? Math.max(3, Math.round(duration)) : 10;
  return `${value} 秒`;
}

function videoModeLabel(mode: string): string {
  if (mode === 'product') return '产品广告';
  if (mode === 'lookbook') return 'Lookbook';
  return '种草短视频';
}

export function buildVideoMasterStoryboardPrompt(args: {
  caseId: string;
  mode: string;
  ratio: Ratio;
  duration: number;
  customPrompt: string;
}): string {
  const selectedCase = getVideoMasterCase(args.caseId);
  const duration = Math.max(3, Math.round(args.duration || selectedCase.duration));
  const modeLabel = videoModeLabel(args.mode || selectedCase.mode);
  const panelCount = Math.max(4, Math.min(8, Math.round(duration / 2.5)));
  const custom = args.customPrompt.trim() ? `\n附加要求：${args.customPrompt.trim()}` : '';
  return `
你是0-3岁宝宝服饰短视频的分镜导演，请基于参考图和下面的案例生成一张可直接给视频模型使用的故事板图片。

案例名称：${selectedCase.title}
案例定位：${selectedCase.summary}
案例结构：${selectedCase.structure}
案例卖点：${selectedCase.copy}
案例镜头：${selectedCase.camera}
案例节奏：${selectedCase.video}

当前模式：${modeLabel}
目标时长：${formatVideoDuration(duration)}
建议分镜：${panelCount} 格
横向比例：${args.ratio}

硬性要求：
- 输出必须是一张 ${args.ratio} 中文故事板图片，适合15秒以内短视频。
- 保留原项目视频大师质量标准：输出必须是一张 16:9 横版中文故事板图片，适合15秒以内短视频。画面清晰、排版专业、文字可读、商业广告质感。不要生成漫画风、不要粗糙草图风。
- 如果当前画幅不是 16:9，请把上述质量标准等比例适配到 ${args.ratio}，不要擅自改回 16:9。
- 保持服装/商品识别度、版型一致、卖点顺序清楚。
- 所有宝宝/幼儿的体型、动作和姿势必须符合月龄；新生儿不得站立，不设计奔跑、攀爬、临街或接触尖锐/细小道具的危险镜头。
- 每个分镜都要写出镜头意图、字幕关键词和转场意图。
- 不要加入云端后台、会员、余额、订单、机器码或管理后台相关内容。

分镜建议：
1. 开场钩子
2. 核心卖点
3. 细节特写
4. 场景/穿着展示
5. 转化收束
${selectedCase.storyboard}${custom}
`.trim();
}

export function buildVideoMasterVideoPrompt(args: {
  caseId: string;
  mode: string;
  ratio: Ratio;
  duration: number;
  customPrompt: string;
}): string {
  const selectedCase = getVideoMasterCase(args.caseId);
  const duration = Math.max(3, Math.round(args.duration || selectedCase.duration));
  const modeLabel = videoModeLabel(args.mode || selectedCase.mode);
  const custom = args.customPrompt.trim() ? `\nAdditional direction: ${args.customPrompt.trim()}` : '';
  return `
Use the uploaded storyboard image as the exact visual plan. Generate a polished 0-3-year-old baby apparel commercial video with smooth camera movement, product consistency, age-appropriate baby/toddler anatomy and action, premium soft lighting, cinematic pacing, and no distorted text or watermark.

Case: ${selectedCase.title}
Case summary: ${selectedCase.summary}
Mode: ${modeLabel}
Target duration: ${formatVideoDuration(duration)}
Camera language: ${selectedCase.camera}
Editing rhythm: ${selectedCase.video}
Commercial focus: ${selectedCase.copy}

Keep the storyboard composition, shot order, baby/toddler identity, garment details and commercial intent consistent throughout the full video. Never adultize the child or introduce unsafe movement, props or scenes.
Do not introduce cloud backend content, membership flows, balance systems, order pages or machine-code binding.
${custom}
`.trim();
}

export function buildVideoFrameAnalysisPrompt(args: {
  caseTitle: string;
  customPrompt: string;
}): string {
  const custom = args.customPrompt.trim() ? `\n补充分析要求：${args.customPrompt.trim()}` : '';
  return `
你是0-3岁宝宝服饰短视频导演和电商内容拆解专家。请基于上传的视频抽帧图片，按时间顺序分析这条短视频的可复用业务结构。

视频案例：${args.caseTitle}

请输出：
1. 视频总定位：商品类型、目标人群、平台适配、小红书/抖音/详情页可用价值
2. 分镜拆解表：逐帧/逐段写清楚画面内容、镜头运动、主体动作、字幕/口播、商品卖点、转场方式
3. 爆款原因：前3秒钩子、商品露出、情绪价值、节奏密度、信任建立
4. 可复用脚本骨架：按 6-8 个镜头写出可直接复刻的拍摄脚本
5. 生成模型提示词建议：分别给出故事板提示词、单帧重绘提示词、图生视频提示词
6. 风险检查：哪些点不能照搬，哪些点需要根据新商品调整

要求：
- 只分析短视频业务内容，不要输出登录、云后台、会员、余额、订单、机器码或管理后台流程。
- 如果抽帧不连续，请基于画面合理推断，但要标注“推断”。
- 输出中文，结构清晰，可直接给运营/视觉/剪辑使用。${custom}
`.trim();
}

export function buildVideoProductAdaptPrompt(args: {
  analysisText: string;
  directive: string;
}): string {
  const directive = args.directive.trim() ? `\n额外适配要求：${args.directive.trim()}` : '';
  return `
你是0-3岁宝宝服饰短视频商品替换和复刻执行导演。

下面是已分析的视频结构：
${args.analysisText}

现在请基于上传的新商品参考图，把上述视频结构改写成“适配当前商品”的可执行方案。

请输出：
1. 当前商品适配判断：适合复用哪些镜头，不适合复用哪些镜头
2. 新商品卖点重排：前3秒钩子、核心卖点、细节证明、场景收束
3. 逐镜头替换方案：每个镜头写“画面、动作、字幕、运镜、商品展示重点”
4. 可直接生成故事板的中文提示词
5. 可直接图生视频的英文提示词，强调商品一致性、镜头运动和节奏
6. 拍摄/生成注意事项：避免变款、变色、换面料、主体漂移、文字乱码

硬性要求：
- 新商品必须以上传参考图为准，不能复制原视频商品。
- 复用镜头时必须重新检查月龄比例、动作能力和场景安全；任何成人化造型或危险动作都必须改成宝宝可安全完成的表现。
- 只保留可复用的视频结构和节奏，不要输出云后台、会员、余额、订单、机器码或管理后台内容。
- 输出中文为主，图生视频提示词可以英文。${directive}
`.trim();
}

export const storyboardVideoPrompt = buildVideoMasterVideoPrompt({
  caseId: videoMasterCases[0].id,
  mode: videoMasterCases[0].mode,
  ratio: '16:9',
  duration: videoMasterCases[0].duration,
  customPrompt: ''
});
