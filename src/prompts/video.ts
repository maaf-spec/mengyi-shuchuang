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

export interface VideoShot {
  start: number;
  end: number;
  visual: string;
  subtitle: string;
}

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
  /** 可调时长范围（秒）：案例只给默认时长与推荐画幅，用户可在范围内改 */
  durationRange?: [number, number];
  /** 字幕口径：该类型的字幕样式规范 */
  subtitleStyle?: string;
  /** 秒级分镜表：起止秒、画面、字幕；旧案例可不填 */
  shots?: VideoShot[];
  /** 适用限定标记（供类型选择器置灰）：fleece=仅加绒款，gift_box=仅盒装 SKU */
  requires?: 'fleece' | 'gift_box';
}

/** 字幕通用规范（全类型共用）：简体中文、单行 ≤12 字、关键词强调色高亮、下方安全区（竖版避开底部 20% 平台 UI 区）；价格/活动信息只走用户填写值，不出现价格以外的促销承诺；无口播轨时字幕承担全部信息。 */
export const videoSubtitleGuideline = '字幕通用规范：简体中文，单行不超过 12 字，面料名/卖点词等关键词用强调色高亮，字幕位于画面下方安全区（竖版避开底部 20% 平台 UI 区）；不出现价格以外的促销承诺，价格/活动信息只走用户填写值；无口播轨时字幕承担全部信息。';

export const videoMasterCases: VideoMasterCase[] = [
  {
    id: 'social_hook',
    label: '种草转化',
    title: '抖音/小红书种草短片',
    summary: '前三秒抓点，强调全家真实穿着、居家场景代入和轻转化。',
    mode: 'social',
    ratio: '9:16',
    duration: 15,
    durationRange: [10, 30],
    subtitleStyle: '钩子型：前 3 秒字幕先给效果点，单行 ≤12 字，轻 CTA 收尾',
    hook: '首帧直接给出最能刺激点击的效果点和穿着结果。',
    structure: '开场钩子 -> 核心卖点 -> 细节特写 -> 场景延展 -> 轻 CTA 收束。',
    camera: '快速推近、手持跟拍、局部特写、轻转场切镜。',
    copy: '适合亲肤舒适观感、纯色锁色、保暖克重、罗纹工艺、穿脱便利等全家基础内衣种草表达。',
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
    durationRange: [6, 20],
    subtitleStyle: '广告型：字幕克制，每镜一条核心卖点，收尾帧出品牌名+系列名',
    hook: '首帧直接建立品牌主视觉和商品识别度。',
    structure: '主视觉 -> 卖点拆解 -> 细节特写 -> 场景应用 -> 品牌收束。',
    camera: '稳定慢推、横移、微距扫细节、干净收尾。',
    copy: '围绕面料触感、克重档位、宽松版型、领口罗纹/包边工艺、人群尺码适配和穿脱便利组织字幕与画面。',
    storyboard: '建议 4-5 格分镜，以广告片节奏表达商业质感。',
    video: '更接近品牌广告片，适合投放、首页和活动主视觉。'
  },
  {
    id: 'lookbook_series',
    label: '系列穿搭',
    title: '全家场景系列短片',
    summary: '连续展示同一系列在居家、睡眠、叠穿和全家日常中的搭配变化。',
    mode: 'lookbook',
    ratio: '16:9',
    duration: 12,
    durationRange: [8, 30],
    subtitleStyle: '系列说明型：每镜一条场景/版型短句，人群段不同文案不同',
    hook: '通过人群场景和套装切换建立系列感与全家陪伴感。',
    structure: '封面场景 -> 居家 -> 睡眠/晨起 -> 打底叠穿 -> 收束。',
    camera: '稳定机位、自然生活动作跟随、面料和领口罗纹细节穿插。',
    copy: '字幕突出整套搭配、柔软松量、易活动和季节场景。',
    storyboard: '建议 5 格左右，重点是全家自然状态和商品细节，儿童/青少年成套得体出镜。',
    video: '保持统一调性，强调人群适配、搭配逻辑和真实家庭生活感。'
  },
  {
    id: 'campaign_event',
    label: '活动广告',
    title: '节日活动短广告',
    summary: '快速表达活动利益点和促销氛围。',
    mode: 'product',
    ratio: '16:9',
    duration: 8,
    durationRange: [5, 15],
    subtitleStyle: '活动型：利益点只走用户填写值，不出现价格以外的促销承诺',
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
    durationRange: [5, 15],
    subtitleStyle: '工艺说明型：只写可见工艺与面料事实，克重只引用商品填写值',
    hook: '微距开场，直接进入材质与工艺。',
    structure: '细节开场 -> 工艺点 -> 面料纹理 -> 版型收束。',
    camera: 'macro sweep、rack focus、静态 hero close-up。',
    copy: '字幕突出面料、克重档位（以商品资料为准）、垂感、走线、耐穿。',
    storyboard: '建议 3-4 格分镜，画面要干净、准确、克制。',
    video: '适合高客单和强调品质的商品。'
  },
  {
    id: 'outdoor_story',
    label: '户外场景',
    title: '自然场景种草短片',
    summary: '真实户外光线下的夏季家居套装/单T恤穿着和家庭生活方式感。',
    mode: 'social',
    ratio: '9:16',
    duration: 15,
    durationRange: [10, 30],
    subtitleStyle: '生活方式型：场景词+体感词短句，不写功效承诺',
    hook: '自然环境中的第一印象先建立氛围。',
    structure: '环境进入 -> 自然行走/日常动作 -> 细节点 -> 家庭场景 -> 收尾。',
    camera: '低机位跟拍、侧逆光、自然慢走、环境切镜。',
    copy: '适合公园、社区、家庭度假、周末出游等全家生活方式表达。',
    storyboard: '建议 5-6 格分镜，把场景和商品同时讲清楚。',
    video: '偏生活方式表达，兼顾场景和商品识别。'
  },
  {
    id: 'main_video',
    label: '电商主图视频',
    title: '电商主图视频（商品全貌+卖点快览）',
    summary: '平台主图位短视频：全貌、面料、细节、上身、多色一屏讲完，无声自动播放也能看懂。',
    mode: 'product',
    ratio: '1:1',
    duration: 15,
    durationRange: [10, 30],
    subtitleStyle: '极简型：每镜 1 条卖点短词（≤8 字），无口播句；收尾帧出品名+系列名',
    hook: '首帧即商品全貌：整套平铺或模特全身定帧，品名同帧出现。',
    structure: '商品全貌 -> 面料缓推近 -> 领口/袖口/裤脚细节三连切 -> 上身动态 -> 多色一闪排列 -> 品牌收尾定帧。',
    camera: '定帧开场、缓慢推近、细节三连切、轻转身、多色闪切、定帧收尾。',
    copy: '字幕只出卖点短词：面料名、版型松量、罗纹工艺、多色可选；画幅跟随主图（默认 1:1，可选 3:4/9:16），默认时长 15s（主图视频时长上限按主投平台口径，待店铺确认后固化）。',
    storyboard: '建议 5-6 格分镜，每格对应一个秒级镜头；开场格必须是商品全貌+品名。',
    video: '节奏平稳偏快，无声可懂，适合淘宝/抖音小店等主图位自动播放。',
    shots: [
      { start: 0, end: 3, visual: '整套平铺或模特全身定帧，商品全貌+品名同帧', subtitle: '品名（取商品命名）' },
      { start: 3, end: 6, visual: '缓推近到面料表面，织纹/绒感清晰', subtitle: '面料名（以吊牌为准）' },
      { start: 6, end: 9, visual: '领口、袖口、裤脚细节三连切', subtitle: '罗纹收口 · 走线平整' },
      { start: 9, end: 12, visual: '上身动态：转身、抬手，松量可见', subtitle: '松量舒适 · 活动自如' },
      { start: 12, end: 15, visual: '多色一闪排列 + 收尾定帧（品牌名）', subtitle: '多色可选（色名取 SKU）' }
    ]
  },
  {
    id: 'fabric_stretch',
    label: '面料弹力演示',
    title: '面料弹力与回弹演示短片',
    summary: '双手拉伸+回弹复原，把松量和弹力讲成看得见的事实，打消大码人群紧勒顾虑。',
    mode: 'product',
    ratio: '9:16',
    duration: 10,
    durationRange: [6, 15],
    subtitleStyle: '数据克制型：只写弹力松量/回弹等观感词，禁止编造弹力倍数、拉伸百分比',
    hook: '首帧面料静态特写，织纹/绒面先建立质感。',
    structure: '面料特写 -> 双手横向拉伸 -> 罗纹拉伸回弹特写 -> 平整复原定帧。',
    camera: '微距固定机位、拉伸慢动作感、回弹瞬间特写。',
    copy: '只写观感词：弹力松量、回弹、贴合不紧绷；不出现任何弹力倍数或百分比数字。',
    storyboard: '建议 4 格分镜，拉伸部位在分镜中标明（衣身/腰头/袖口/裤脚）。',
    video: '适合详情页嵌入与卖点解释，节奏慢而清楚。',
    shots: [
      { start: 0, end: 2, visual: '面料静态特写，织纹/绒面质感', subtitle: '面料名（以吊牌为准）' },
      { start: 2, end: 5, visual: '双手横向拉伸衣身或裤腰，展示弹力与回弹', subtitle: '弹力松量 · 不紧绷' },
      { start: 5, end: 7, visual: '袖口/裤脚罗纹拉伸回弹特写', subtitle: '罗纹回弹 · 不易松垮' },
      { start: 7, end: 10, visual: '拉伸后平整复原定帧 + 卖点字幕', subtitle: '松量余量 · 穿着自如' }
    ]
  },
  {
    id: 'fleece_reveal',
    label: '加绒翻看演示',
    title: '加绒内里翻看演示短片',
    summary: '手翻领口露绒的核心镜头证明绒的真实质感；仅加绒款可选，非加绒款应置灰。',
    mode: 'product',
    ratio: '9:16',
    duration: 12,
    durationRange: [8, 20],
    subtitleStyle: '质感型：面料名+绒感描述（以吊牌为准）；克重只引用商品填写值，无数据则不出克重字幕',
    requires: 'fleece',
    hook: '首帧整套平铺全貌，先认商品再翻绒。',
    structure: '平铺全貌 -> 手翻领口露绒（慢动作感） -> 手指拂过绒面 -> 袖口/裤脚第二视角翻看 -> 合上复原收尾。',
    camera: '俯拍平铺、翻开慢推近、绒面微距、复原定帧。',
    copy: '绒感描述以吊牌为准；绒只出现在内里与翻边处，外表面保持正常织面；克重字幕只引用填写值。',
    storyboard: '建议 5 格分镜，翻开部位组（领口/袖口/裤脚/下摆）在分镜中标明。',
    video: '保暖款的信任核心短片，适合秋冬主推与详情页嵌入。',
    shots: [
      { start: 0, end: 3, visual: '整套平铺全貌', subtitle: '品名（取商品命名）' },
      { start: 3, end: 6, visual: '手翻开领口露出加绒内里，慢动作感（核心镜头）', subtitle: '加绒内里 · 绒感细密' },
      { start: 6, end: 8, visual: '手指轻压/拂过绒面，显绒高', subtitle: '亲肤绒感（以吊牌为准）' },
      { start: 8, end: 10, visual: '袖口或裤脚内里翻看，第二视角', subtitle: '袖口裤脚 · 同样加绒' },
      { start: 10, end: 12, visual: '合上复原 + 保暖卖点收尾帧', subtitle: '保暖卖点（以商品资料为准）' }
    ]
  },
  {
    id: 'onbody_show',
    label: '上身展示',
    title: '分人群上身展示短片',
    summary: '按模特档案出镜的真实上身展示：正面、转身、日常动作、随动细节、生活收尾。',
    mode: 'lookbook',
    ratio: '9:16',
    duration: 15,
    durationRange: [10, 30],
    subtitleStyle: '版型说明型：每镜一条版型/体感短句；人群段不同文案不同（中老年强调穿脱便利，儿童只写成套与活动量）',
    hook: '首帧模特全身正面，居家场景先立人设与版型。',
    structure: '全身正面 -> 侧面/转身看松量 -> 日常动作 -> 领口袖口随动近景 -> 生活状态收尾。',
    camera: '稳定机位全身、缓转身、动作跟随、近景细节、自然收尾。',
    copy: '版型与体感短句按人群段写：成人真实身材与松量，中老年穿脱便利，儿童/青少年只写成套与活动量。',
    storyboard: '建议 5 格分镜，人群段（8 档模特档案）在分镜说明中锁定，单人/双人（夫妻或亲子成套）可选。',
    video: '适合种草与详情页上身屏联动，调性真实生活化。',
    shots: [
      { start: 0, end: 3, visual: '模特全身正面，居家场景', subtitle: '版型松量（按人群段）' },
      { start: 3, end: 6, visual: '侧面/转身，展示松量与垂感', subtitle: '不贴身 · 不紧绷' },
      { start: 6, end: 9, visual: '日常动作：坐下、抬手、弯腰', subtitle: '活动自如' },
      { start: 9, end: 12, visual: '近景：领口袖口随动作的服帖细节', subtitle: '领口袖口 · 服帖不卷边' },
      { start: 12, end: 15, visual: '自然生活状态收尾（看书/喝茶等）', subtitle: '居家舒适（体感词）' }
    ]
  },
  {
    id: 'gift_unboxing',
    label: '盒装开箱',
    title: '盒装礼盒开箱短片',
    summary: '礼盒陈列、开盖、内衬、展开、吊牌、合盖收尾的仪式感开箱；仅盒装 SKU 可选，简装应置灰并提示改用电商主图视频。',
    mode: 'product',
    ratio: '9:16',
    duration: 20,
    durationRange: [15, 30],
    subtitleStyle: '仪式感型：字少、行距大；只写系列名与送礼场景词，不写价格、不堆砌“高端”等空泛词',
    requires: 'gift_box',
    hook: '首帧礼盒整体陈列定帧，盒型+品牌面先出。',
    structure: '礼盒陈列 -> 开盖（俯拍） -> 内衬与折叠套装全貌 -> 取出一件展开 -> 吊牌/内衬特写 -> 合盖收尾。',
    camera: '俯拍开箱、45° 陈列、展开定帧、特写慢推、合盖定帧。',
    copy: '只写系列名与送礼场景词；是否出现手部为可调参数（默认手部出镜、不露脸，店铺如有只拍物规范可关闭，待确认后固化）。',
    storyboard: '建议 6 格分镜，展开件数（1 件/整套）与开箱视角（俯拍/45°）在分镜中标明。',
    video: '送礼内容主投社媒（默认 9:16），也可改 16:9 用于详情页。',
    shots: [
      { start: 0, end: 3, visual: '礼盒整体陈列定帧（盒型+品牌面）', subtitle: '系列名（取商品命名）' },
      { start: 3, end: 7, visual: '开盖过程，俯拍', subtitle: '（无字幕，留白）' },
      { start: 7, end: 11, visual: '内衬陈列与折叠整齐的套装全貌', subtitle: '内衬陈列 · 折叠整齐' },
      { start: 11, end: 15, visual: '取出一件展开（上衣展开定帧）', subtitle: '展开看全貌' },
      { start: 15, end: 18, visual: '吊牌/内衬细节特写（吊牌文字不生成具体数值）', subtitle: '细节做工' },
      { start: 18, end: 20, visual: '合盖收尾 + 送礼场景字幕帧', subtitle: '送礼场景词（可编辑）' }
    ]
  },
  {
    id: 'gifting_scene',
    label: '送礼场景',
    title: '送礼场景情感短片',
    summary: '子女送父母、长辈实穿、全家同框的生活瞬间；情感克制，节日文案留占位。',
    mode: 'social',
    ratio: '9:16',
    duration: 15,
    durationRange: [10, 20],
    subtitleStyle: '情感克制型：短句、不用煽情套话；节日文案位留 {{节日}} 占位，不预设具体节日促销信息（节日文案包待店铺确认）',
    hook: '首帧钩子：子女手持礼盒进门/父母接过礼盒的生活瞬间。',
    structure: '钩子帧 -> 父母开盒展开 -> 长辈上身实穿 -> 全家同框日常 -> 礼盒+送礼文案收尾帧。',
    camera: '生活化跟拍、自然光、开盒俯拍穿插、上身稳定机位、收尾定帧。',
    copy: '短句克制，不用煽情套话；可与盒装开箱串联成 30s 长版；节日只留 {{节日}} 占位。',
    storyboard: '建议 5 格分镜，送礼关系（子女送父母/长辈互赠/节日家庭礼）在分镜说明中标明。',
    video: '适合节日节点与日常送礼种草，社媒竖版为主。',
    shots: [
      { start: 0, end: 3, visual: '钩子帧：子女手持礼盒进门/父母接过礼盒', subtitle: '{{节日}} · 给爸妈的保暖套装' },
      { start: 3, end: 7, visual: '父母打开盒装、展开套装', subtitle: '打开看看' },
      { start: 7, end: 11, visual: '长辈上身实穿，体面温暖、自然笑', subtitle: '穿上合身 · 松紧适中' },
      { start: 11, end: 13, visual: '全家同框日常', subtitle: '一家人 · 都暖和' },
      { start: 13, end: 15, visual: '收尾帧：礼盒 + 一句送礼文案', subtitle: '送礼文案（可编辑占位）' }
    ]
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
你是全家基础内衣/家居短视频的分镜导演，请基于参考图和下面的案例生成一张可直接给视频模型使用的故事板图片。

案例名称：${selectedCase.title}
案例定位：${selectedCase.summary}
案例结构：${selectedCase.structure}
案例卖点：${selectedCase.copy}
案例镜头：${selectedCase.camera}
案例节奏：${selectedCase.video}
${selectedCase.durationRange ? `可调时长范围：${selectedCase.durationRange[0]}-${selectedCase.durationRange[1]} 秒（当前目标时长在此范围内）` : ''}
${selectedCase.subtitleStyle ? `本案例字幕口径：${selectedCase.subtitleStyle}` : ''}
${videoSubtitleGuideline}
${selectedCase.requires === 'fleece' ? '适用限定：本案例仅适用于加绒款商品。' : ''}${selectedCase.requires === 'gift_box' ? '适用限定：本案例仅适用于盒装 SKU 商品。' : ''}
${selectedCase.shots?.length ? `秒级分镜表（严格按此表出格）：${selectedCase.shots.map((shot) => `\n- ${shot.start}-${shot.end}s：${shot.visual}｜字幕：${shot.subtitle}`).join('')}` : ''}

当前模式：${modeLabel}
目标时长：${formatVideoDuration(duration)}
建议分镜：${panelCount} 格
横向比例：${args.ratio}

硬性要求：
- 输出必须是一张 ${args.ratio} 中文故事板图片，适合15秒以内短视频。
- 保留原项目视频大师质量标准：输出必须是一张 16:9 横版中文故事板图片，适合15秒以内短视频。画面清晰、排版专业、文字可读、商业广告质感。不要生成漫画风、不要粗糙草图风。
- 如果当前画幅不是 16:9，请把上述质量标准等比例适配到 ${args.ratio}，不要擅自改回 16:9。
- 保持服装/商品识别度、版型一致、卖点顺序清楚。
- 出镜人物必须与人群段匹配：成人按真实身材（XL-4XL为主）展示松量；儿童/青少年成套穿着、年龄适配、姿势自然得体；不设计贴身单品化或性感化镜头。
- 每个分镜都要写出镜头意图、字幕关键词和转场意图。
- 画面内容只围绕当前全家基础内衣/家居商品、使用场景、核心卖点和品牌表达；克重与保暖表述以商品资料为准，不编造数值。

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
Use the uploaded storyboard image as the exact visual plan. Generate a polished family basics (thermal underwear / homewear) commercial video with smooth camera movement, product consistency, realistic body types per segment (adults XL-4XL honest fit; children/teens in complete sets, modest and age-appropriate), premium soft lighting, cinematic pacing, and no distorted text or watermark.

Case: ${selectedCase.title}
Case summary: ${selectedCase.summary}
Mode: ${modeLabel}
Target duration: ${formatVideoDuration(duration)}
Camera language: ${selectedCase.camera}
Editing rhythm: ${selectedCase.video}
Commercial focus: ${selectedCase.copy}
${selectedCase.subtitleStyle ? `Subtitle style for this case: ${selectedCase.subtitleStyle}` : ''}
Subtitle guideline: Simplified Chinese, one line of at most 12 characters, key selling words highlighted, placed in the bottom safe area (for vertical video keep clear of the bottom 20% platform UI zone); prices and promotion details only from user-supplied values, no other promotional promises; subtitles carry all information since there is no voiceover track.
${selectedCase.shots?.length ? `Second-accurate shot plan to follow: ${selectedCase.shots.map((shot) => `${shot.start}-${shot.end}s ${shot.visual}`).join('; ')}` : ''}

Keep the storyboard composition, shot order, wearer identity, garment details and commercial intent consistent throughout the full video. Keep solid colors exact with zero hue shift; never slim adult bodies or present children/teens in a tight or lingerie-like way.
Keep the full video focused on the product, family scenes, selling points and brand expression.
${custom}
`.trim();
}

export function buildVideoFrameAnalysisPrompt(args: {
  caseTitle: string;
  customPrompt: string;
}): string {
  const custom = args.customPrompt.trim() ? `\n补充分析要求：${args.customPrompt.trim()}` : '';
  return `
你是全家基础内衣/家居短视频导演和电商内容拆解专家。请基于上传的视频抽帧图片，按时间顺序分析这条短视频的可复用业务结构。

视频案例：${args.caseTitle}

请输出：
1. 视频总定位：商品类型、目标人群、平台适配、小红书/抖音/详情页可用价值
2. 分镜拆解表：逐帧/逐段写清楚画面内容、镜头运动、主体动作、字幕/口播、商品卖点、转场方式
3. 爆款原因：前3秒钩子、商品露出、情绪价值、节奏密度、信任建立
4. 可复用脚本骨架：按 6-8 个镜头写出可直接复刻的拍摄脚本
5. 生成模型提示词建议：分别给出故事板提示词、单帧重绘提示词、图生视频提示词
6. 风险检查：哪些点不能照搬，哪些点需要根据新商品调整

要求：
- 只分析短视频中的画面、商品、镜头、节奏、文案和转场信息。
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
你是全家基础内衣/家居短视频商品替换和复刻执行导演。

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
- 复用镜头时必须重新检查人群段匹配：成人身材真实度、儿童/青少年成套得体程度；任何贴身单品化或不适配的镜头都必须改成得体自然的表现。
- 只保留适合当前商品的可复用视频结构、镜头节奏和卖点表达。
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
