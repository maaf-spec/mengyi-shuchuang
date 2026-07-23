export const babyClothingCategories = [
  { id: 'onesie', label: '连体衣/爬服' },
  { id: 'romper', label: '包屁衣' },
  { id: 'set', label: '套装' },
  { id: 'outerwear', label: '外套/披风' },
  { id: 'sleepwear', label: '睡衣/家居服' },
  { id: 'accessory', label: '帽袜/围兜/配饰' }
] as const;

export const babyAgeSizePresets = [
  { id: '0-3m', label: '0-3个月 / 52-59cm', size: '52/59', focus: '柔软贴身、护肚、换尿布便利' },
  { id: '3-6m', label: '3-6个月 / 59-66cm', size: '59/66', focus: '抱睡活动、肩扣/裆扣便利、安全无硬物' },
  { id: '6-12m', label: '6-12个月 / 66-80cm', size: '66/73/80', focus: '爬行耐磨、活动余量、袖口裤口稳定' },
  { id: '12-24m', label: '12-24个月 / 80-90cm', size: '80/90', focus: '学步活动、耐脏好洗、穿脱效率' },
  { id: '2-3y', label: '2-3岁 / 90-100cm', size: '90/100', focus: '幼儿园活动、运动余量、穿脱练习、日常耐穿' }
] as const;

export const babyFabricSellingPoints = [
  'A类婴幼儿可接触标准表达需以吊牌/检测资料为准',
  '亲肤棉感、柔软不磨皮、透气不闷汗',
  '无骨缝/包边/圆角细节可降低摩擦感',
  '裆部暗扣、肩扣或侧开设计提升穿脱效率',
  '水洗后版型稳定、颜色柔和、适合日常高频换洗'
] as const;

export const babyScenePromptOptions = [
  { id: 'nursery', label: '宝宝房自然光', prompt: 'soft nursery room, warm daylight, clean baby-safe props, parent-friendly ecommerce photography' },
  { id: 'crib', label: '婴儿床/爬行垫', prompt: 'baby crib or crawling mat scene, soft cotton bedding, gentle color palette, no unsafe small parts' },
  { id: 'parent', label: '亲子抱拍', prompt: 'parent holding baby lifestyle shot, gentle interaction, product details visible, safe and calm mood' },
  { id: 'studio', label: '白底商品棚拍', prompt: 'clean white studio product photo for baby clothing, accurate fabric texture, flatlay and detail closeups' },
  { id: 'outing', label: '出门/学步场景', prompt: 'toddler outing scene, natural movement, comfortable fit, realistic ecommerce lifestyle photography' }
] as const;

export const babySafetyChecklist = [
  '不得出现尖锐、硬质、可脱落小配件作为核心卖点',
  '纽扣、拉链、绳带、抽绳、装饰件需要单独检查固定和误吞风险',
  '文案避免宣称医疗、抑菌、助眠、治疗、绝对安全等无法证明内容',
  '尺码建议必须提示以宝宝身高体重和商品实测为准',
  '面料等级、执行标准、检测报告只能基于真实吊牌或检测资料填写'
] as const;

export const platformListingChannels = [
  { id: 'taobao', label: '淘宝/天猫' },
  { id: 'xiaohongshu', label: '小红书' },
  { id: 'douyin', label: '抖音' },
  { id: 'wechat', label: '私域/朋友圈' }
] as const;

export const detailBlockTemplates = [
  '首屏：商品定位、主卖点、核心场景图',
  '卖点：3-5个可证明利益点，配对应细节图',
  '面料：成分、触感、透气/保暖/弹力等真实表达',
  '细节：领口、袖口、裆扣、缝线、印花、包边',
  '尺码：月龄/身高/体重建议、实测表、测量方式',
  '洗护：机洗/手洗、晾晒、深浅分洗、护理注意',
  '场景：居家、睡眠、爬行、出门、幼儿园',
  '售后：色差、尺码咨询、发货检查、客服话术'
] as const;

export const mainImageShotSpecs = [
  '白底主图：正面完整、商品不变形、颜色准确、无多余道具',
  '场景主图：宝宝房/亲子/出门场景，商品轮廓清楚，不遮挡卖点',
  '平铺图：正面、背面、侧面、扣位、领口、袖口、面料特写',
  '细节图：缝线、包边、暗扣、拉链、印花、吊牌信息分开拍',
  '一致性：颜色、图案、版型、扣件数量、左右结构与原图一致'
] as const;

export function buildBabyClothingPrompt(args: {
  category: string;
  ageRange: string;
  fabric: string;
  season: string;
  scene: string;
  productInfo: string;
  safetyFocus: string;
}): string {
  const category = args.category || '婴幼儿服装';
  const age = babyAgeSizePresets.find((item) => item.id === args.ageRange);
  const scene = babyScenePromptOptions.find((item) => item.id === args.scene);
  return [
    '# 婴幼儿服装专项模式',
    `品类：${category}`,
    `月龄尺码：${age?.label || args.ageRange || '未指定'}，建议尺码段：${age?.size || '按商品实测填写'}`,
    `季节：${args.season || '未指定'}`,
    `面料/工艺：${args.fabric || '以吊牌和实测为准'}`,
    `商品补充：${args.productInfo || '未填写'}`,
    '',
    '## 商品图分析输出',
    '1. 判断品类、版型、颜色、图案、开合方式、关键细节。',
    '2. 标注是否适合新生儿、爬行期、学步期或幼儿园场景。',
    '3. 无法从图片确认的信息必须写“待确认”。',
    '',
    '## 宝宝场景生图提示词',
    `${scene?.prompt || 'clean baby clothing ecommerce scene, soft daylight, safe props, accurate product details'}. Keep the exact garment color, silhouette, closure, print, seams and fabric texture. Avoid unsafe small detachable props, medical claims and exaggerated body proportions.`,
    '',
    '## 详情页卖点结构',
    babyFabricSellingPoints.map((item, index) => `${index + 1}. ${item}`).join('\n'),
    '',
    '## 安全检查',
    babySafetyChecklist.map((item, index) => `${index + 1}. ${item}`).join('\n'),
    args.safetyFocus ? `补充检查：${args.safetyFocus}` : '',
    '',
    '## 上架文案方向',
    '标题围绕“品类 + 月龄/尺码 + 面料触感 + 场景 + 季节”组合；卖点表达以亲肤、便利、安全检查、易洗护和真实细节为主。'
  ].filter(Boolean).join('\n');
}

export function buildPlatformListingPack(args: {
  channel: string;
  sku: string;
  productName: string;
  category: string;
  sellingPoints: string;
  fabric: string;
  colors: string;
  sizes: string;
  audience: string;
}): string {
  const channel = platformListingChannels.find((item) => item.id === args.channel)?.label || args.channel || '电商平台';
  const base = `${args.productName || args.sku || '未命名商品'} / ${args.category || '未填品类'} / ${args.fabric || '未填面料'} / ${args.colors || '未填颜色'} / ${args.sizes || '未填尺码'}`;
  return [
    `# ${channel} 上架资料包`,
    `商品基础：${base}`,
    `目标人群：${args.audience || '未填写'}`,
    `核心卖点：${args.sellingPoints || '待补充'}`,
    '',
    '## 标题',
    '1. 品类关键词 + 核心卖点 + 场景 + 季节',
    '2. 面料/触感 + 月龄/尺码 + 款式特征',
    '3. 场景痛点 + 商品解决点 + 品类词',
    '',
    '## 商品属性',
    `SKU/货号：${args.sku || '待填'}`,
    `品类：${args.category || '待填'}`,
    `颜色：${args.colors || '待填'}`,
    `尺码：${args.sizes || '待填'}`,
    `面料：${args.fabric || '待填'}`,
    '',
    '## 五条卖点',
    '1. 版型和穿着场景',
    '2. 面料触感和季节适配',
    '3. 细节工艺和便利性',
    '4. 颜色/尺码选择',
    '5. 洗护和日常使用',
    '',
    '## 客服话术',
    '尺码咨询：建议提供宝宝身高体重，按商品实测表选择。',
    '面料咨询：以吊牌成分和检测资料为准，避免夸大功能。',
    '色差说明：不同屏幕和光线存在轻微色差，以实物为准。',
    '',
    '## 发布文案',
    channel === '小红书' ? '用真实妈妈视角写场景痛点、上身/使用感、图片顺序和话题标签。' :
      channel === '抖音' ? '按3秒钩子、细节展示、尺码提醒、下单引导组织短视频脚本。' :
        '按平台商品页结构组织标题、属性、主图顺序、详情页卖点和客服答疑。'
  ].join('\n');
}

export function buildDeliveryGapReport(args: {
  sku: string;
  productName: string;
  assetNames: string[];
  channelNames: string[];
}): string {
  const assets = args.assetNames.join('\n') || '暂无关联素材';
  const channels = args.channelNames.join('、') || '暂无渠道计划';
  return [
    `# ${args.productName || args.sku || '当前商品'} 电商交付缺口检查`,
    `SKU：${args.sku || '未填写'}`,
    `渠道计划：${channels}`,
    '',
    '## 当前素材',
    assets,
    '',
    '## 必备交付项',
    '主图：白底主图、场景主图、平铺图、细节图',
    '详情页：首屏、卖点、面料、细节、尺码、洗护、售后',
    '视频：封面、15秒脚本、30秒脚本、商品细节镜头',
    '文案：标题、属性、卖点、客服话术、渠道发布文案',
    '',
    '## 命名建议',
    `${args.sku || 'SKU'}_main_01.png`,
    `${args.sku || 'SKU'}_white_01.png`,
    `${args.sku || 'SKU'}_detail_01.png`,
    `${args.sku || 'SKU'}_video_cover_01.png`,
    `${args.sku || 'SKU'}_listing_copy.txt`
  ].join('\n');
}

export function buildDetailBlockLibraryText(args: {
  productName: string;
  category: string;
  sellingPoints: string;
  fabric: string;
  sizes: string;
}): string {
  return [
    `# ${args.productName || '商品'} 详情页区块库`,
    `品类：${args.category || '未填写'}`,
    `卖点：${args.sellingPoints || '待补充'}`,
    `面料：${args.fabric || '待补充'}`,
    `尺码：${args.sizes || '待补充'}`,
    '',
    ...detailBlockTemplates.map((item, index) => `${index + 1}. ${item}`),
    '',
    '每个区块可单独生成、编辑、替换素材，再拼接为详情页长图。'
  ].join('\n');
}

export function buildMainImageShotSpecText(args: { productName: string; sku: string; colors: string; referenceNotes: string }): string {
  return [
    `# ${args.productName || args.sku || '商品'} 主图拍摄规范模板`,
    `SKU：${args.sku || '未填写'}`,
    `颜色：${args.colors || '未填写'}`,
    `参考备注：${args.referenceNotes || '无'}`,
    '',
    ...mainImageShotSpecs.map((item, index) => `${index + 1}. ${item}`)
  ].join('\n');
}

export function buildConsistencyCheckText(args: { productName: string; referenceNotes: string }): string {
  return [
    `# ${args.productName || '生成结果'} 一致性检查`,
    `参考备注：${args.referenceNotes || '请对照原图和SKU档案'}`,
    '',
    '1. 颜色是否偏离原图。',
    '2. 图案、印花、口袋、扣子、拉链数量是否变化。',
    '3. 版型、长度、松量、领型、袖型是否变化。',
    '4. 面料纹理、厚薄、垂坠感是否合理。',
    '5. 人体姿态、手部、宝宝道具是否影响商品识别。',
    '6. 文案是否出现无法证明的功能、标准或夸大承诺。'
  ].join('\n');
}

export function buildSkuColorSizeMatrixText(args: { sku: string; productName: string; colors: string; sizes: string; priceBand: string; note: string }): string {
  const colors = args.colors.split(/[，,、/\s]+/).map((item) => item.trim()).filter(Boolean);
  const sizes = args.sizes.split(/[，,、/\s]+/).map((item) => item.trim()).filter(Boolean);
  const rows = (colors.length ? colors : ['待填颜色']).flatMap((color) => (sizes.length ? sizes : ['待填尺码']).map((size) => `| ${args.sku || 'SKU'} | ${color} | ${size} | ${args.priceBand || '待填'} | 主图待关联 | 库存/备注待填 |`));
  return [
    `# ${args.productName || args.sku || '商品'} SKU颜色尺码矩阵`,
    '| SKU | 颜色 | 尺码 | 价格带 | 主图对应 | 库存备注 |',
    '|---|---|---|---|---|---|',
    ...rows,
    '',
    `备注：${args.note || '无'}`
  ].join('\n');
}

export function buildArtMaterialReviewBoardText(args: { productName: string; assetNames: string[]; note: string }): string {
  return [
    `# ${args.productName || '商品'} 美工素材对照板`,
    '阶段：原图 / AI图 / 修图后 / 最终图',
    '',
    '## 已纳入素材',
    args.assetNames.map((name, index) => `${index + 1}. ${name}`).join('\n') || '暂无素材',
    '',
    '## 审核点',
    '颜色、图案、版型、面料、细节、文字、平台尺寸、是否可直接交付。',
    '',
    `备注：${args.note || '无'}`
  ].join('\n');
}

export function buildChannelPublishingCalendarText(args: { title: string; sku: string; channels: string; startDate: string; cadence: string; contentBrief: string }): string {
  const channels = args.channels.split(/[，,、/\s]+/).map((item) => item.trim()).filter(Boolean);
  const list = channels.length ? channels : ['小红书', '抖音', '私域', '直播'];
  return [
    `# ${args.title || '渠道发布日历'}`,
    `SKU：${args.sku || '未关联'}`,
    `起始日期：${args.startDate || '未设置'}`,
    `发布节奏：${args.cadence || '预热-首发-种草-复盘'}`,
    `内容方向：${args.contentBrief || '待补充'}`,
    '',
    '| 阶段 | 渠道 | 内容类型 | 关键素材 | 状态 |',
    '|---|---|---|---|---|',
    ...list.map((channel, index) => `| 第${index + 1}轮 | ${channel} | ${index % 2 === 0 ? '图文/短视频' : '直播/私域'} | 主图、详情页、卖点文案 | 草稿 |`)
  ].join('\n');
}

export function buildDetailAiAnalysisPrompt(args: {
  presetName: string;
  presetScreens: Array<{ index: number; label: string; displayType: string }>;
}): string {
  const screensSummary = args.presetScreens.map(s => `${s.index}. ${s.label} (${s.displayType})`).join('\n');
  return `
你是一位资深的电商详情页策划专家。请根据提供的产品参考图、Logo、尺码表等信息，为我制定一份完整的详情页生成方案。

【分析目标】
- 产品：根据参考图识别产品品类、风格、特点
- 目标：给出适合该产品的详情页生成策略和建议
- 输出：结构化的分析报告 + 可直接使用的详情页模板 JSON

【当前详情页预设】
预设名称：${args.presetName}
屏幕结构：
${screensSummary}

【分析任务】
请按以下结构输出分析结果：

一、产品核心判断
- 品类：识别产品属于哪一类（服装/鞋包/家居等）
- 风格：整体设计风格（简约/复古/运动/甜美等）
- 目标人群：适合的年龄层、性别、消费场景
- 主要卖点：从参考图中提取的核心卖点
- 适合强调的细节：哪些细节值得在详情页中突出展示

二、推荐详情页结构
- 首屏应该讲什么：如何吸引用户点击和停留
- 面料/细节屏应该讲什么：如何展示产品品质
- 尺码屏应该怎么呈现：如何让用户快速找到合适尺码
- 场景/上身效果是否需要：是否需要模特上身展示
- 结尾转化屏应该讲什么：如何促进用户下单

三、图片生成建议
- 哪些图适合生成平铺：展示产品版型和细节
- 哪些图适合生成模特图：展示穿着效果
- 哪些图适合做细节特写：突出工艺和质感
- 每张参考图该怎么被使用：给出具体使用建议

四、素材缺口
- 还缺什么图：当前素材缺少哪些角度或场景
- 哪些角度不够：哪些部位需要补充拍摄
- 尺码表是否完整：现有尺码数据是否充足
- Logo 是否适合放入成品：Logo 尺寸和风格是否匹配

五、可直接用于详情页生成的补充提示词
- 针对不同屏幕类型的补充提示词
- 风格统一的提示词建议
- 避免的常见错误提示

【输出格式要求】
1. 第一部分：分析说明（给用户看）
   - 使用清晰的 Markdown 格式
   - 语言简洁专业
   - 基于提供的参考图进行分析，不要凭空想象

2. 第二部分：详情页模板 JSON（必须在最后输出）
   - JSON 必须用以下标记精确包裹：
     DETAIL_TEMPLATE_JSON_START
     { ...JSON内容... }
     DETAIL_TEMPLATE_JSON_END
   - JSON 字段必须完整，不能缺失
   - displayType 只能使用以下值之一：model, product, text, graphic, hero, detail, size, styling, brand

【JSON 模板结构】
必须包含以下字段：
{
  "name": "AI生成模板名称",
  "overallStyle": "整体视觉风格描述",
  "suitableCategories": "适用品类",
  "colorPalette": "色彩系统描述",
  "suggestedRefInfo": "建议参考素材",
  "screens": [
    {
      "index": 1,
      "label": "屏幕名称",
      "style": "本屏视觉风格",
      "design": "设计说明",
      "copywriting": "本屏文案内容",
      "layout": "布局说明",
      "displayType": "hero",
      "generationPrompt": "本屏图片生成提示词，包含详细的视觉描述"
    }
  ]
}

【注意事项】
- 必须生成 6-10 个屏幕，覆盖首屏、产品展示、细节特写、尺码表、场景穿搭、品牌结尾等
- generationPrompt 要详细，能直接用于 AI 图片生成
- JSON 必须是有效的，不能有语法错误
- 如果无法生成有效 JSON，请在分析说明中明确说明

开始分析：
`.trim();
}
