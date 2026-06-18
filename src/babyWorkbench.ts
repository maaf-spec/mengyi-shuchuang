export const babyProductionStandards = ['真实', '柔和', '安全', '细节清楚', '颜色不偏', '版型不变', '方便上架'];

const babyShotList = [
  '白底平铺主图：正面完整、边缘清楚、颜色准确',
  '正面穿着图：宝宝比例自然，版型松量真实',
  '背面穿着图：后领、后片、图案位置不变',
  '侧面穿着图：厚薄、垂感、活动余量清楚',
  '领口细节：柔软包边、不勒脖子',
  '袖口/裤脚细节：弹力和收口不过紧',
  '裆部暗扣/开合细节：方便换尿布，扣位数量不变',
  '面料纹理近景：纯棉、纱布、竹纤维、莫代尔、罗纹等纹理准确',
  '刺绣/印花近景：位置、大小、方向、颜色不变',
  '腰头弹力展示：不压肚子，松紧自然'
];

const babyQualityChecklist = [
  '颜色一致性：奶白、浅粉、浅蓝、米杏、浅黄、豆绿不能偏灰、偏脏、偏荧光',
  '版型一致性：领口、肩宽、袖长、裤长、衣长、腰头、裆部开合不能改款',
  '图案一致性：印花、刺绣、条纹、贴布、扣子数量和位置不能变化',
  '材质真实度：棉感、纱布感、罗纹、绒感、蕾丝、刺绣要有对应纹理',
  '宝宝比例：不能成人化、不能拉长四肢、不能变成大儿童体态',
  '畸形检查：手指、脚趾、脸部、关节、衣服边缘不能异常',
  '安全表达：不能出现尖锐道具、小零件脱落风险、过长抽绳、医疗或绝对安全承诺',
  '电商可用性：主体清楚、背景干净、无水印、无乱码文字、可直接用于主图或详情页'
];

const babyDetailBlocks = [
  '首屏：商品定位、核心卖点、干净主视觉',
  '面料安全：成分、触感、透气/保暖、可接触说明，无法证明的内容标注待确认',
  '柔软亲肤：领口、袖口、腰头、裆部等贴身位置说明',
  '细节工艺：暗扣、拉链、包边、缝线、刺绣、印花、吊牌',
  '穿脱便利：肩扣、侧开、裆扣、换尿布便利性',
  '尺码建议：月龄、身高、体重、实测尺寸、偏宽松/标准/偏修身',
  '洗护说明：机洗/手洗、深浅分洗、晾晒、缩水和色差提示',
  '场景展示：睡觉、居家、爬行、学步、外出、送礼',
  '售后说明：尺码咨询、色差说明、发货检查、客服话术'
];

export function buildBabyProductionWorkbenchText(args: {
  category: string;
  ageRange: string;
  scene: string;
  sku: string;
  productName: string;
  fabric: string;
  colors: string;
  sizes: string;
  season: string;
  sellingPoints: string;
  note: string;
  assetNames: string[];
}): string {
  const productLine = [args.sku, args.productName, args.category, args.colors, args.sizes].filter(Boolean).join(' / ') || '未填写商品基础信息';
  return [
    '# 0-3岁宝宝服饰电商生产工作台',
    '',
    '核心标准：' + babyProductionStandards.join('、'),
    '',
    '## 商品基础',
    `商品：${productLine}`,
    `月龄尺码：${args.ageRange || '按商品实际尺码填写'}`,
    `面料/工艺：${args.fabric || '待填写，以吊牌和检测资料为准'}`,
    `季节：${args.season || '待填写'}`,
    `目标场景：${args.scene || '宝宝房自然光'}`,
    `核心卖点：${args.sellingPoints || '待补充亲肤、柔软、易穿脱、细节工艺、洗护等卖点'}`,
    `参考素材：${args.assetNames.join('；') || '暂无关联素材'}`,
    '',
    '## 一键生产流程',
    '1. 上传商品原图，优先包含正面、背面、细节和吊牌信息。',
    '2. 选择品类、月龄、面料、场景，补齐 SKU、颜色、尺码。',
    '3. 锁定颜色、版型、图案、扣件、面料纹理，禁止模型改款。',
    '4. 先生成白底/平铺主图，再生成穿着图、细节图、详情页和短视频封面。',
    '5. 每张图进入质检：颜色、版型、图案、宝宝比例、清晰度、安全表达。',
    '6. 合格图存入资产库，按 SKU_颜色_尺码_用途_渠道 命名并导出。',
    '',
    '## 推荐镜头清单',
    ...babyShotList.map((item, index) => `${index + 1}. ${item}`),
    '',
    '## 标准生图提示词',
    [
      `Create a realistic ecommerce image for ${args.category || 'baby clothing'}, age range ${args.ageRange || '0-3 years'}.`,
      'Use the uploaded garment reference as the only source of truth.',
      'Soft natural daylight, low contrast shadow, clean white or warm neutral baby-safe background.',
      'Keep exact garment color, silhouette, collar, cuffs, hem, waistband, snaps, zipper, embroidery, print placement, seam lines and fabric texture.',
      'Show baby/toddler proportions as age-appropriate, soft, natural and non-adult.',
      'The fit should look comfortable, slightly roomy, soft, easy to move, not tight or stiff.',
      'No unsafe small detachable props, no sharp objects, no long loose cords, no exaggerated claims, no watermark, no fake UI text.',
      args.note ? `Extra production note: ${args.note}` : ''
    ].filter(Boolean).join(' '),
    '',
    '## 生成后质检表',
    ...babyQualityChecklist.map((item, index) => `${index + 1}. ${item}`),
    '',
    '## 宝宝服饰详情页模板',
    ...babyDetailBlocks.map((item, index) => `${index + 1}. ${item}`),
    '',
    '## 操作者提示',
    '优先保证真实、柔和、安全、细节清楚、颜色不偏、版型不变、方便上架。结果不好时，不要只重试，应先补充锁定信息：颜色、扣子数量、印花位置、领口袖口、裆部开合、面料纹理。'
  ].join('\n');
}
