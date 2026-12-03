export const copywritingTasks = [
  { id: 'product_analysis', label: '商品图分析' },
  { id: 'selling_points', label: '卖点提炼' },
  { id: 'title_bundle', label: '标题/关键词' },
  { id: 'detail_copy', label: '详情页文案' },
  { id: 'video_script', label: '短视频脚本' }
] as const;

export const contentDesignTasks = [
  { id: 'xiaohongshu', label: '小红书种草' },
  { id: 'douyin', label: '抖音短视频' },
  { id: 'wechat', label: '私域朋友圈' },
  { id: 'live', label: '直播讲解卡' },
  { id: 'campaign', label: '活动内容包' }
] as const;

export const planningTasks = [
  { id: 'campaign_plan', label: '整季企划' },
  { id: 'launch_plan', label: '新品上市' },
  { id: 'sku_matrix', label: 'SKU 矩阵' },
  { id: 'visual_route', label: '视觉路线' },
  { id: 'shooting_plan', label: '拍摄企划' }
] as const;

export interface PlanningPresetScreen {
  index: number;
  label: string;
  style: string;
  design: string;
  copywriting: string;
  layout: string;
  displayType: 'model' | 'product' | 'text' | 'graphic';
  generationPrompt: string;
}

export interface PlanningPreset {
  id: string;
  name: string;
  overallStyle: string;
  suitableCategories: string;
  screenCount: number;
  colorPalette: string;
  suggestedRefInfo: string;
  screens: PlanningPresetScreen[];
}

export const planningPresets: PlanningPreset[] = [
  {
    id: 'family_warm_home',
    name: '全家暖调家居企划',
    overallStyle: '米色暖棕、自然棉感、大地色系、柔和简约、全家家居生活视觉',
    suitableCategories: '秋衣秋裤套装、纯棉家居套装、加绒保暖套装、单T恤、全家基础系列',
    screenCount: 12,
    colorPalette: '米白、暖棕、焦糖、橄榄绿、深棕',
    suggestedRefInfo: '品牌主视觉、产品系列图、全家居家场景图、面料细节和灵感情绪板',
    screens: [
      { index: 1, label: '封面 - 品牌主视觉', style: '柔和首图，全家基础内衣品牌调性明确，留白舒适', design: '大标题居中，子标题小号，简洁温暖', copywriting: '品牌名 + 全家基础系列名 + 季节 + 一句核心理念', layout: '全幅居家/产品背景图，文字叠加居中', displayType: 'model', generationPrompt: 'Family basics brand overview slide. Warm earthy tones: cream, brown, tan. Main: full-bleed home lifestyle photograph of family wearers in thermal or homewear basics, modest and natural. Overlaid Chinese brand name centered and collection subtitle. Soft premium typography. Aspect 16:9.' },
      { index: 2, label: '流行趋势 - 基础内衣分析', style: '数据可视化，信息图表，专业感', design: '趋势图 + 文字分析，色彩柔和', copywriting: '基础内衣趋势：纯色大地色、克重分级、保暖分层、全家一站购齐', layout: '左侧趋势图表，右侧文字分析', displayType: 'graphic', generationPrompt: 'Family basics trend analysis slide. Left: simple trend infographic. Right: Chinese analysis for solid earth colors, fabric-weight tiers, warmth layering and one-stop family basics. Clean warm typography. Aspect 16:9.' },
      { index: 3, label: '品牌定位 - 核心理念', style: '品牌故事性，情感共鸣，文字为主', design: '一句核心话 + 3 段品牌价值观', copywriting: '品牌核心理念 + 目标消费者画像 + 设计哲学', layout: '上方大号核心话，下方三栏价值观卡片', displayType: 'graphic', generationPrompt: 'Brand positioning slide. TOP: large quotation mark plus Chinese brand philosophy statement. BELOW: 3-column value cards, each with simple icon, heading and two-line description. Earth tones, clean design, premium presentation. Aspect 16:9.' },
      { index: 4, label: '色彩企划 - 主色调板', style: '色彩系统可视化，纯色为主', design: '主色板色块 + 配色说明', copywriting: '主色调命名：藏青、麻灰、肤色、米白、黑色 + 使用说明（纯色锁色要求）', layout: '色块横排，各带色名和色彩说明', displayType: 'graphic', generationPrompt: 'Color palette planning slide. 5-6 solid color swatches in horizontal or brick layout: navy, heather grey, skin tone, cream white, black, light pink. Each swatch labeled with Chinese color name plus usage note emphasizing exact color fidelity. Elegant minimal presentation. Aspect 16:9.' },
      { index: 5, label: '面料企划 - 面料与克重', style: '面料实物感，质感与厚薄强调', design: '面料实物图 + 材质名 + 克重档位说明', copywriting: '纯棉、莫代尔、德绒、加绒、冰丝等面料的触感、克重档位和季节建议（数值以商品为准）', layout: '3-4 个面料图卡横排，各带说明文字', displayType: 'graphic', generationPrompt: 'Family basics fabric planning slide. 3-4 fabric texture close-ups in a clean grid: cotton, modal, brushed thermal fabric, fleece lining. Chinese labels for touch, fabric-weight tier and season, with unverified claims marked pending. Warm natural palette. Aspect 16:9.' },
      { index: 6, label: '款式企划 - 套装系列', style: '产品展示清晰，正视图标准', design: '白底产品图，款式名 + 尺码段建议', copywriting: '3-4 款秋衣秋裤套装、夏季家居套装', layout: '3 列产品图网格，各带款式和尺码段标注', displayType: 'product', generationPrompt: 'Product lineup slide for family thermal sets and summer homewear sets. White or cream background. 3-4 flat-lay products in a clean grid with Chinese product and size-range labels (adult XL-4XL core, kids height codes). Aspect 16:9.' },
      { index: 7, label: '款式企划 - 单品系列', style: '产品展示清晰，正视图标准', design: '白底产品图，款式名 + 场景描述', copywriting: '3-4 款单T恤、加绒背心、单秋裤、单保暖裤', layout: '3 列产品图网格，各带款式名称标注', displayType: 'product', generationPrompt: 'Product lineup slide for family basic singles: tees, fleece vests, thermal pants. White or cream background. 3-4 flat-lay products in a clean grid with Chinese labels. Warm home basics aesthetic. Aspect 16:9.' },
      { index: 8, label: '场景企划 - 全家人群展示', style: '穿着情景化，真实家庭生活感', design: '分人群段穿着实拍', copywriting: '儿童青少年成套 / 成人居家 / 中老年保暖搭配说明', layout: '3 张场景图并排，各带人群段与单品说明', displayType: 'model', generationPrompt: 'Family segment scene slide. Three wearer images side by side: child/teen in a complete set at home, adult relaxing in homewear, elder in a warm thermal set. Same product series, natural light, modest natural poses. Chinese captions. Aspect 16:9.' },
      { index: 9, label: '视觉灵感 - 家居情绪板', style: '创意拼贴，温暖家居氛围', design: '多张织物与家居场景图拼贴', copywriting: '视觉灵感：温暖、柔软织物、全家陪伴、冬日居家', layout: '6-9 张图片拼贴网格，密度适中', displayType: 'graphic', generationPrompt: 'Family basics mood board. 6-9 image collage: soft home textiles, warm living-room daylight, folded thermal sets, gift boxes, family moments and cozy bedroom textures. Warm premium feeling. Aspect 16:9.' },
      { index: 10, label: '渠道策略 - 销售规划', style: '商业数据感，专业可信', design: '渠道图标 + 销售比例说明', copywriting: '主要销售渠道：天猫、淘宝、小红书、私域占比', layout: '饼图或条形图 + 各渠道说明文字', displayType: 'graphic', generationPrompt: 'Sales channel strategy slide. Simple pie chart or bar chart showing channel distribution: 天猫旗舰店, 淘宝, 小红书, 私域微信. Each channel with percentage and brief strategy note. Earth tone chart colors, clean professional layout. Aspect 16:9.' },
      { index: 11, label: '营销策略 - 推广计划', style: '营销创意，分层策略', design: '阶段时间线 + 策略说明', copywriting: '换季上新、达人种草、节日大促、复购维护计划', layout: '时间线横轴，各阶段策略标注', displayType: 'graphic', generationPrompt: 'Marketing strategy slide. Horizontal timeline showing campaign phases: 换季上新期, 达人种草期, 大促爆发期, 复购维护期. Each phase with key tactics noted. Minimal clean design, warm colors. Aspect 16:9.' },
      { index: 12, label: '总结 - 品牌收尾', style: '全家品牌温暖收尾', design: '核心信息重申，品牌视觉再现', copywriting: '真实、舒适、颜色准、版型稳 4 条总结 + 品牌愿景', layout: '大背景图，品牌核心信息叠加', displayType: 'model', generationPrompt: 'Closing family basics brand slide. Large warm home lifestyle image with family wearers in the exact products. Overlay Chinese value points and brand tagline. No medical or absolute warmth claims. Aspect 16:9.' }
    ]
  },
  {
    id: 'family_city_daily',
    name: '全家城市日常企划',
    overallStyle: '柔和灰白、城市生活空间、清爽线条、日常基础款、品质生活感',
    suitableCategories: '夏季短袖短裤套装、单T恤、打底秋衣秋裤、轻薄家居服',
    screenCount: 10,
    colorPalette: '雾灰、象牙白、深海军蓝、银灰、黑色',
    suggestedRefInfo: '城市日常场景、产品正反面、面料细节、成人与儿童尺码资料和品牌调性参考',
    screens: [
      { index: 1, label: '封面 - 城市日常主视觉', style: '清爽高级，空间线条柔和', design: '全幅城市生活背景，居中品牌标题', copywriting: '品牌名 + 全家日常基础系列 + 核心主张', layout: '穿着全身图与空间纵深结合', displayType: 'model', generationPrompt: 'Family city-daily collection cover. Full-bleed community or family lifestyle space, realistic wearers in summer homewear sets or tees. Soft grey, ivory, navy palette and centered Chinese title. Aspect 16:9.' },
      { index: 2, label: '人群洞察 - 全家画像', style: '理性数据，简洁信息', design: '人群画像卡片 + 场景图标', copywriting: '儿童青少年、成人大码、中老年三类家庭的穿着场景和购买关注', layout: '三栏人群画像 + 底部关键词', displayType: 'graphic', generationPrompt: 'Target audience insight slide for a family basics brand. Three clean Chinese persona cards: kids/teens family, plus-size adult buyer, elder warmth buyer. Include scene, concern and buying motivation. Aspect 16:9.' },
      { index: 3, label: '趋势方向 - 舒适松量', style: '趋势板，柔和结构感', design: '基础款廓形示意 + 趋势关键词', copywriting: '真实松量、罗纹耐穿、纯色百搭、分层叠穿', layout: '左侧基础款廓形图，右侧趋势说明', displayType: 'graphic', generationPrompt: 'Family basics trend direction slide: honest relaxed fit, durable ribbing, versatile solid colors and layering. Left: basics garment silhouettes; right: Chinese trend keywords. Cool soft palette. Aspect 16:9.' },
      { index: 4, label: '色彩系统 - 中性纯色', style: '高级纯色卡，清爽温和', design: '大色块 + 场景说明', copywriting: '主色、辅助色、点缀色与使用比例（纯色为主）', layout: '横向色卡 + 场景说明', displayType: 'graphic', generationPrompt: 'Family basics color system slide. Large solid swatches: fog grey, ivory, navy, black, heather grey. Chinese labels and usage ratios. Clean presentation emphasizing color accuracy. Aspect 16:9.' },
      { index: 5, label: '核心单品 - 夏季家居套装', style: '产品主推，轮廓清晰', design: '白底产品图 + 细节标注', copywriting: '领口、袖口、裤脚、面料、松量', layout: '产品大图 + 右侧卖点标注', displayType: 'product', generationPrompt: 'Core summer homewear set slide. Large clean flat-lay product on white/grey background. Chinese callouts for collar, cuff, hem, fabric and relaxed fit. Aspect 16:9.' },
      { index: 6, label: '搭配组合 - 多场景穿着', style: '实用搭配，转化导向', design: '3 套全家搭配并列', copywriting: '居家、社区日常、周末出行', layout: '三列场景展示 + 搭配说明', displayType: 'model', generationPrompt: 'Three family outfit scenes side by side: at home, community daily life, weekend outing. Same product series, natural modest poses, soft city background and Chinese captions. Aspect 16:9.' },
      { index: 7, label: '面料企划 - 凉感与易打理', style: '材质理性，可信表达', design: '面料特写 + 可确认信息', copywriting: '冰丝/网眼凉感观感、透气场景、洗护提示，未证实项待确认', layout: '面料细节图卡 + 文字说明', displayType: 'graphic', generationPrompt: 'Family basics fabric planning slide. Close-up texture cards (ice-silk, mesh, cotton) with Chinese notes for visible hand feel, seasonal use and care. Mark unverified fiber or functional claims as pending confirmation. Aspect 16:9.' },
      { index: 8, label: '视觉拍摄 - 城市日常', style: '外景实拍，真实柔和', design: '场景照片 + 镜头规范', copywriting: '社区庭院、居家空间、公园步道、家庭度假', layout: '场景网格 + 人群段与动作说明', displayType: 'graphic', generationPrompt: 'Visual direction slide for family basics. Grid of everyday scenes: community courtyard, home space, park path, family resort garden. Chinese notes for soft light, natural poses per segment and modest presentation. Aspect 16:9.' },
      { index: 9, label: '内容节奏 - 上新推广', style: '营销日历，执行感强', design: '时间轴 + 渠道动作', copywriting: '预热、首发、种草、复购', layout: '横向时间轴 + 渠道标签', displayType: 'graphic', generationPrompt: 'Launch content calendar slide. Horizontal timeline with phases: 预热, 首发, 种草, 复购. Include channel labels: 小红书, 抖音, 天猫, 私域. Clean business presentation, cool neutral colors. Aspect 16:9.' },
      { index: 10, label: '总结 - 系列价值', style: '收束清晰，全家品牌感', design: '主视觉 + 三条价值总结', copywriting: '真实、舒适、颜色准、好搭配', layout: '左侧主视觉，右侧总结', displayType: 'model', generationPrompt: 'Closing slide for a family city-daily basics collection. Left: family wearers in an everyday city-home setting. Right: three Chinese value statements for realism, comfort and accurate color. Aspect 16:9.' }
    ]
  }
];

export function getPlanningPreset(presetId: string): PlanningPreset {
  return planningPresets.find((item) => item.id === presetId) || planningPresets[0];
}

export const thinkingTasks = [
  { id: 'image_debrief', label: '参考图拆解' },
  { id: 'selling_logic', label: '卖点逻辑' },
  { id: 'style_dna', label: '风格 DNA' },
  { id: 'prompt_nodes', label: '提示词节点' },
  { id: 'risk_review', label: '生成风险检查' }
] as const;

export const workspaceTasks = [
  { id: 'asset_board', label: '素材看板' },
  { id: 'task_breakdown', label: '任务拆解' },
  { id: 'production_flow', label: '生产流程' },
  { id: 'result_layout', label: '结果编排' },
  { id: 'handoff_note', label: '交付说明' }
] as const;

export function buildCopywritingPrompt(args: {
  task: string;
  platform: string;
  tone: string;
  customPrompt: string;
}): string {
  const platform = args.platform.trim() || '电商平台';
  const tone = args.tone.trim() || '专业、准确、有转化力';
  const custom = args.customPrompt.trim() ? `\n额外要求：${args.customPrompt.trim()}` : '';
  const base = `你是资深全家基础内衣/家居电商商品策划和视觉分析师。请基于上传的商品、穿着模特和细节图片进行判断，不要编造图片中看不到的事实。
输出语言：简体中文。
适用平台：${platform}。
表达风格：${tone}。
请优先描述可从图片中观察到的版型、面料观感、纯色颜色、克重厚薄观感、工艺、领口罗纹、袖口裤脚、腰头松紧、尺码段（成人XL-4XL为主/儿童身高码130-190）、穿着场景和目标人群；材质、克重数值或功效无法从图片确认时必须标注待确认。`;

  switch (args.task) {
    case 'selling_points':
      return `${base}

任务：提炼可直接用于商品页和客服话术的卖点。
输出格式：
1. 商品定位：一句话
2. 核心卖点：5-8 条，每条包含“卖点标题 + 解释”
3. 适合人群：3 条
4. 场景建议：3 条
5. 避免夸大：列出图片中无法确认、不能写死的内容${custom}`;
    case 'title_bundle':
      return `${base}

任务：生成标题、关键词和搜索词包。
输出格式：
1. 主标题：5 条，控制在电商标题长度内
2. 短标题：8 条，适合海报或详情页小标题
3. 搜索关键词：20 个，按“款式/面料/场景/人群/季节”分组
4. 禁用词提醒：列出不建议使用的夸大或无法证实词${custom}`;
    case 'detail_copy':
      return `${base}

任务：生成详情页文案结构。
输出格式：
1. 首屏主标题和副标题
2. 设计亮点模块：3 屏
3. 面料/工艺模块：2 屏
4. 穿搭/场景模块：2 屏
5. 尺码/护理提示：简洁说明
6. 每屏给出“画面建议 + 文案”${custom}`;
    case 'video_script':
      return `${base}

任务：生成短视频脚本。
输出格式：
1. 15 秒脚本：镜头编号、画面、旁白/字幕、节奏
2. 30 秒脚本：镜头编号、画面、旁白/字幕、节奏
3. 首帧标题：5 条
4. 拍摄注意：商品一致性、细节展示、避免失真${custom}`;
    default:
      return `${base}

任务：做完整商品图分析。
输出格式：
1. 商品类别与版型判断
2. 颜色/图案/面料观感
3. 工艺与细节
4. 风格定位
5. 目标人群
6. 适合场景
7. 可用于生图/详情页/海报的提示词要点
8. 图片中无法确认的信息${custom}`;
  }
}

export function buildContentDesignPrompt(args: {
  task: string;
  platform: string;
  audience: string;
  tone: string;
  customPrompt: string;
}): string {
  const platform = args.platform.trim() || '小红书/抖音/微信';
  const audience = args.audience.trim() || '全家自用人群、成人大码人群、中老年保暖人群和给父母送礼人群';
  const tone = args.tone.trim() || '真实、有画面感、有转化力';
  const custom = args.customPrompt.trim() ? `\n补充要求：${args.customPrompt.trim()}` : '';
  const base = `你是资深全家基础内衣/家居品牌内容运营和新媒体策划。请基于上传的商品图、穿着图或细节图，提取真实可见的信息，生成可直接进入内容生产的方案。
适用平台：${platform}
目标人群：${audience}
表达风格：${tone}
要求：不要编造图片中无法确认的材质、功能、价格、品牌和功效；需要把视觉观察转成内容钩子、拍摄画面和发布文案。`;

  switch (args.task) {
    case 'douyin':
      return `${base}

任务：生成抖音短视频内容方案。
输出格式：
1. 3 个 3 秒开头钩子
2. 15 秒脚本：镜头、画面、字幕、口播、节奏
3. 30 秒脚本：镜头、画面、字幕、口播、节奏
4. 首帧标题 8 条
5. 拍摄重点：版型、面料、细节、上身氛围
6. 禁止夸大的表述${custom}`;
    case 'wechat':
      return `${base}

任务：生成私域朋友圈内容包。
输出格式：
1. 朋友圈长文 2 条
2. 朋友圈短文 6 条
3. 配图顺序建议：主图、细节、上身、场景
4. 客服跟进话术 5 条
5. 适合搭配的发布时段和人群切入点${custom}`;
    case 'live':
      return `${base}

任务：生成直播间讲解卡。
输出格式：
1. 商品开场 30 秒话术
2. 版型讲解
3. 面料/工艺讲解
4. 试穿展示顺序
5. 常见问题回答
6. 成交引导话术
7. 不确定信息提醒${custom}`;
    case 'campaign':
      return `${base}

任务：生成活动内容包。
输出格式：
1. 活动主题 5 个
2. 海报主标题/副标题 8 组
3. 商品页内容模块
4. 短视频选题 6 个
5. 社媒发布节奏
6. 视觉物料清单${custom}`;
    default:
      return `${base}

任务：生成小红书种草内容。
输出格式：
1. 笔记标题 10 条
2. 开头种草钩子 5 条
3. 正文 3 版：理性版、生活方式版、穿搭建议版
4. 图片发布顺序和每张图说明
5. 话题标签 20 个
6. 避免夸大和无法证实的信息${custom}`;
  }
}

export function buildPlanningPrompt(args: {
  task: string;
  brandPositioning: string;
  season: string;
  budget: string;
  customPrompt: string;
}): string {
  const brand = args.brandPositioning.trim() || '全家基础内衣/家居品牌/电商店铺';
  const season = args.season.trim() || '当前上新周期';
  const budget = args.budget.trim() || '轻量拍摄与快速上新预算';
  const custom = args.customPrompt.trim() ? `\n补充业务背景：${args.customPrompt.trim()}` : '';
  const base = `你是全家基础内衣/家居品牌商品企划和视觉企划负责人。请结合上传参考图和业务背景，输出可执行的企划方案。
品牌/店铺定位：${brand}
季节/周期：${season}
资源约束：${budget}
原则：聚焦商品、视觉、拍摄和内容生产，输出能直接执行的业务安排。`;

  switch (args.task) {
    case 'launch_plan':
      return `${base}

任务：新品上市企划。
输出格式：
1. 新品定位一句话
2. 首发卖点金字塔
3. 主图/详情页/海报/短视频物料清单
4. 上新前 7 天内容节奏
5. 上新当天转化动作
6. 上新后复盘指标${custom}`;
    case 'sku_matrix':
      return `${base}

任务：SKU 矩阵规划。
输出格式：
1. 核心款、引流款、利润款、形象款划分
2. 颜色/尺码/场景矩阵
3. 每类 SKU 的视觉拍摄重点
4. 页面排序建议
5. 组合搭配和连带销售建议${custom}`;
    case 'visual_route':
      return `${base}

任务：视觉路线规划。
输出格式：
1. 视觉关键词
2. 主色与材质氛围
3. 模特/场景/光线/构图规范
4. 平铺、室内、室外、详情页、海报的分工
5. 每个模块的生成提示词方向
6. 风险和一致性检查${custom}`;
    case 'shooting_plan':
      return `${base}

任务：拍摄企划。
输出格式：
1. 拍摄目标
2. 镜头清单：主图、细节、上身、场景、短视频
3. 场景和道具建议
4. 模特姿态和表情要求
5. 后期修图要求
6. 可直接复制给生图模块的提示词${custom}`;
    default:
      return `${base}

任务：整季企划。
输出格式：
1. 季度主题
2. 商品结构
3. 核心人群和场景
4. 视觉系统
5. 内容节奏
6. 详情页和海报模板方向
7. 执行排期
8. 风险点和复盘指标${custom}`;
  }
}

export function buildPlanningPresetSlidePrompt(args: {
  presetId: string;
  screenIndex: number;
  brandPositioning: string;
  season: string;
  budget: string;
  customPrompt: string;
}): string {
  const preset = getPlanningPreset(args.presetId);
  const screen = preset.screens[args.screenIndex] || preset.screens[0];
  const brand = args.brandPositioning.trim() || '全家基础内衣/家居品牌/电商店铺';
  const season = args.season.trim() || '当前上新周期';
  const budget = args.budget.trim() || '轻量拍摄与快速上新预算';
  const custom = args.customPrompt.trim() ? `\n补充业务背景：${args.customPrompt.trim()}` : '';

  return `
[FAMILY BASICS PLANNING SLIDE GENERATION TASK]
Generate one complete 16:9 planning PPT slide image for a family thermal underwear / homewear basics business in Simplified Chinese.

Project context:
- Brand/store positioning: ${brand}
- Season/cycle: ${season}
- Resource constraint: ${budget}
- Planning preset: ${preset.name}
- Overall style: ${preset.overallStyle}
- Suitable categories: ${preset.suitableCategories}
- Color palette: ${preset.colorPalette}
- Reference materials expected: ${preset.suggestedRefInfo}

Slide ${screen.index} / ${preset.screenCount}: ${screen.label}
- Visual style: ${screen.style}
- Design characteristics: ${screen.design}
- Copywriting structure: ${screen.copywriting}
- Layout: ${screen.layout}
- Display type: ${screen.displayType}

Base visual prompt:
${screen.generationPrompt}

Output requirements:
- 16:9 horizontal PPT slide, not a plain product photo.
- Use professional fashion planning presentation layout, readable Chinese text, clean hierarchy and commercial brand quality.
- If reference images are provided, keep product/category/style cues consistent with them.
- Wearers must match their segment: adults with realistic body types, children/teens in complete sets with modest, age-appropriate presentation.
- Keep every slide focused on family basics planning, product strategy, visual direction, shooting and content execution.
- No watermark, no fake platform logo, no unreadable placeholder gibberish.
${custom}
`.trim();
}

export function buildPlanningPresetDeckBrief(args: {
  presetId: string;
  brandPositioning: string;
  season: string;
  budget: string;
  customPrompt: string;
}): string {
  const preset = getPlanningPreset(args.presetId);
  const brand = args.brandPositioning.trim() || '全家基础内衣/家居品牌/电商店铺';
  const season = args.season.trim() || '当前上新周期';
  const budget = args.budget.trim() || '轻量拍摄与快速上新预算';
  const custom = args.customPrompt.trim() ? `\n补充业务背景：${args.customPrompt.trim()}` : '';
  return `
你是全家基础内衣/家居企划总监，请基于本地企划预设输出一份可执行的企划页生产说明。
品牌/店铺定位：${brand}
季节/周期：${season}
资源约束：${budget}

预设名称：${preset.name}
整体风格：${preset.overallStyle}
适用品类：${preset.suitableCategories}
色彩系统：${preset.colorPalette}
建议参考素材：${preset.suggestedRefInfo}

请输出：
1. 企划主题
2. 目标人群与场景
3. 商品结构
4. 视觉路线
5. ${preset.screenCount} 页页面清单，每页写“页面目标 + 关键文案 + 生成注意事项”
6. 需要补充的参考图
7. 风险检查清单
要求：聚焦商品企划、视觉路线和页面生产，所有建议必须能直接用于当前全家基础内衣/家居项目；克重与保暖数据只能引用商品已填写资料。${custom}
`.trim();
}

export function buildThinkingBrainPrompt(args: {
  task: string;
  objective: string;
  customPrompt: string;
}): string {
  const objective = args.objective.trim() || '分析参考素材并拆解可执行的视觉生产思路';
  const custom = args.customPrompt.trim() ? `\n补充信息：${args.customPrompt.trim()}` : '';
  const base = `你是全家基础内衣/家居视觉项目的思维分析助手。目标：${objective}
请基于上传素材和文字需求做结构化推理，输出可执行的节点，不要写空泛建议。
输出语言：简体中文。`;

  switch (args.task) {
    case 'selling_logic':
      return `${base}

任务：卖点逻辑拆解。
输出格式：
1. 可观察事实
2. 可转化卖点
3. 对应用户痛点
4. 视觉证明方式
5. 文案表达方式
6. 不能确认的信息${custom}`;
    case 'style_dna':
      return `${base}

任务：风格 DNA 提取。
输出格式：
1. 廓形语言
2. 色彩和材质语言
3. 细节/工艺/图案语言
4. 模特气质和场景语言
5. 可延展设计方向
6. 不应改变的核心元素${custom}`;
    case 'prompt_nodes':
      return `${base}

任务：提示词节点拆解。
输出格式：
1. 主体锁定词
2. 服装一致性词
3. 场景词
4. 光线/镜头词
5. 负面约束
6. 可直接给平铺、室内、室外、海报、详情页模块使用的提示词片段${custom}`;
    case 'risk_review':
      return `${base}

任务：生成风险检查。
输出格式：
1. 容易被模型改错的服装细节
2. 容易失真的人体/手部/面料问题
3. 容易出现的文案误导
4. 参考图不足之处
5. 生成前补充素材建议
6. 最终检查清单${custom}`;
    default:
      return `${base}

任务：参考图拆解。
输出格式：
1. 图像事实
2. 商品/风格判断
3. 设计细节
4. 视觉方向
5. 生图模块建议
6. 内容和企划建议
7. 下一步执行节点${custom}`;
  }
}

export function buildWorkspacePrompt(args: {
  task: string;
  projectName: string;
  customPrompt: string;
}): string {
  const project = args.projectName.trim() || '服装视觉项目';
  const custom = args.customPrompt.trim() ? `\n项目补充：${args.customPrompt.trim()}` : '';
  const base = `你是舒衣数创的业务编排助手。项目：${project}
请把上传素材、业务目标和当前生产模块整理成可执行的项目看板。`;

  switch (args.task) {
    case 'task_breakdown':
      return `${base}

任务：任务拆解。
输出格式：
1. 目标拆解
2. 素材准备
3. 生图任务
4. 文案/企划任务
5. 后处理任务
6. 验收标准
7. 任务优先级${custom}`;
    case 'production_flow':
      return `${base}

任务：生产流程编排。
输出格式：
1. 从参考图到主图的流程
2. 从主图到详情页的流程
3. 从详情页到海报/短视频的流程
4. 每一步输入、输出、使用模块
5. 失败重试策略
6. 最终交付清单${custom}`;
    case 'result_layout':
      return `${base}

任务：结果编排。
输出格式：
1. 资产分类
2. 推荐排序
3. 哪些图用于主图/详情/海报/短视频
4. 文件命名规范
5. 缺失素材提醒
6. 下一轮生成建议${custom}`;
    case 'handoff_note':
      return `${base}

任务：交付说明。
输出格式：
1. 项目摘要
2. 已生成资产说明
3. 使用到的模型/模块
4. 提示词摘要
5. 待补素材和风险
6. 给运营/设计/拍摄的交付备注${custom}`;
    default:
      return `${base}

任务：素材看板整理。
输出格式：
1. 当前素材盘点
2. 可直接使用的素材
3. 需要生成的素材
4. 推荐模块顺序
5. 每个模块的输入输出
6. 本地资产库命名建议${custom}`;
  }
}
