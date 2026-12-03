import { fabricOptions, fabricWeightTiers, familyClothingCategories } from './catalog';

// 文生图（纯文本生图）模板与提示词组装。
// 边界：本模块零图片输入，画面中的服装由文字生成，不保证与实物一致；
// 正式上架图请用产品图走平铺/参考图换衣/室内实拍。品类边界：不含内裤、美背、文胸。

export { fabricOptions, fabricWeightTiers, familyClothingCategories };

export interface Text2ImageTemplate {
  id: string;
  label: string;
  category: string;
  presentation: 'flatlay' | 'worn' | 'still' | 'scene';
  base: string;
}

export const text2imgTemplates: Text2ImageTemplate[] = [
  {
    id: 'thermal_flatlay',
    label: '秋衣秋裤套装 · 平铺',
    category: '秋衣秋裤套装',
    presentation: 'flatlay',
    base: 'Complete thermal underwear set (long-sleeve top and long pants) laid perfectly flat on a clean light background, top above pants, sleeves and legs straightened, ribbed crew collar, ribbed cuffs and ankle bands, elastic waistband visible, neat ecommerce flat-lay photography, soft even lighting, fabric texture and thickness clearly readable.'
  },
  {
    id: 'thermal_worn',
    label: '保暖套装 · 模特上身',
    category: '秋衣秋裤套装',
    presentation: 'worn',
    base: 'Model wearing a complete thermal underwear set (long-sleeve top and long pants) in a warm home setting, natural relaxed standing pose, honest relaxed fit with comfortable ease, ribbed collar and cuffs visible, fabric thickness appropriate for cold weather, realistic everyday basics photography.'
  },
  {
    id: 'summer_flatlay',
    label: '夏季套装 · 平铺',
    category: '夏季短袖短裤套装',
    presentation: 'flatlay',
    base: 'Summer homewear set (short-sleeve tee and shorts) laid flat on a bright clean background, lightweight breathable fabric with soft drape, relaxed home fit, neat ecommerce flat-lay photography, fresh summer daylight feeling.'
  },
  {
    id: 'summer_worn',
    label: '夏季套装 · 上身',
    category: '夏季短袖短裤套装',
    presentation: 'worn',
    base: 'Model wearing a summer homewear set (short-sleeve tee and shorts) in a bright home scene, natural relaxed pose, lightweight breathable fabric, comfortable loose home fit, realistic everyday summer basics photography.'
  },
  {
    id: 'single_tee',
    label: '单T恤 · 静物',
    category: '单T恤',
    presentation: 'still',
    base: 'Single basic T-shirt presented as a clean still-life product photo, gently shaped on an invisible form or neatly folded stack, ribbed collar detail visible, solid color reproduced exactly, soft studio light on a clean background.'
  },
  {
    id: 'fleece_vest',
    label: '加绒背心 · 内里翻开特写',
    category: '加绒背心',
    presentation: 'still',
    base: 'Fleece-lined vest product close-up with the front edge folded open to reveal the plush fleece inner lining, contrast between smooth outer fabric and thick soft fleece inside clearly visible, macro-level texture detail, clean ecommerce detail photography.'
  },
  {
    id: 'thermal_pants',
    label: '单保暖裤 · 平铺',
    category: '单秋裤',
    presentation: 'flatlay',
    base: 'Single pair of thermal pants laid flat on a clean light background, elastic waistband and ribbed ankle cuffs clearly shown, fabric thickness matched to a warm winter tier, neat ecommerce flat-lay photography.'
  },
  {
    id: 'fabric_macro',
    label: '面料微距质感',
    category: '秋衣秋裤套装',
    presentation: 'still',
    base: 'Extreme macro close-up of garment fabric filling the whole frame, weave or knit structure, softness and thickness readable at fiber level, gentle raking light to show texture depth, no garment shape, pure material study for ecommerce detail pages.'
  },
  {
    id: 'multi_color',
    label: '多色同款排列',
    category: '秋衣秋裤套装',
    presentation: 'flatlay',
    base: 'Same garment style arranged in a neat row or fan layout in multiple solid colorways, every piece identical in style and construction, only the color differs, each color reproduced exactly with zero hue shift between pieces, clean ecommerce color-range display photo.'
  },
  {
    id: 'boxed_gift',
    label: '盒装礼盒陈列',
    category: '秋衣秋裤套装',
    presentation: 'still',
    base: 'Premium boxed gift presentation: thermal set neatly folded inside an open elegant gift box with tidy inner packaging, warm family gifting atmosphere suitable for giving to parents and elders, refined but restrained ecommerce gift display photo.'
  },
  {
    id: 'simple_pack',
    label: '简装陈列',
    category: '秋衣秋裤套装',
    presentation: 'still',
    base: 'Simple-packaging presentation: garment set neatly folded in transparent simple packaging, honest value-for-money feeling, clean shelf-ready ecommerce display photo, no luxury props, packaging simple and tidy.'
  },
  {
    id: 'home_scene',
    label: '居家生活场景氛围图',
    category: '夏季短袖短裤套装',
    presentation: 'scene',
    base: 'Warm family home lifestyle scene with the garment naturally present in daily life (worn by a family member or draped in a living room / bedroom setting), cozy daylight, realistic home props, atmosphere-first concept photo for content and planning use.'
  }
];

export const text2imgSegments = [
  { id: 'kids', label: '儿童', prompt: 'a child wearing a complete modest homewear set, age-appropriate, natural and decent presentation' },
  { id: 'teens', label: '青少年', prompt: 'a teenager wearing a complete modest homewear set, age-appropriate, natural and decent presentation' },
  { id: 'female_young', label: '女青年', prompt: 'a young adult woman with a realistic everyday body type' },
  { id: 'female_middle', label: '女中年', prompt: 'a middle-aged woman with a realistic everyday body type' },
  { id: 'female_elder', label: '女中老年', prompt: 'an older woman with a natural realistic body type, comfortable and dignified presentation' },
  { id: 'male_young', label: '男青年', prompt: 'a young adult man with a realistic everyday body type' },
  { id: 'male_middle', label: '男中年', prompt: 'a middle-aged man with a realistic everyday body type' },
  { id: 'male_elder', label: '男中老年', prompt: 'an older man with a natural realistic body type, comfortable and dignified presentation' }
] as const;

export const text2imgPresentations = [
  { id: 'flatlay', label: '平铺' },
  { id: 'worn', label: '模特上身' },
  { id: 'still', label: '静物陈列' },
  { id: 'scene', label: '生活场景' }
] as const;

export const text2imgScenes = [
  { id: 'living_room', label: '居家客厅', prompt: 'cozy family living room, warm daylight, clean home props' },
  { id: 'bedroom', label: '卧室睡前', prompt: 'calm bedroom, soft bedding, gentle warm light' },
  { id: 'white_studio', label: '白底棚拍', prompt: 'clean white studio background, professional product lighting' },
  { id: 'gift_table', label: '送礼桌面', prompt: 'warm gift-giving table scene, neat and festive but restrained' }
] as const;

// 文生图批量变体：作用于画面（构图/景别/陈列），不作用于款式（无原款可锁）。
export const text2imgBatchVariations = [
  '保持基础构图，标准景别',
  '换一个构图角度：轻微俯视',
  '换一个构图角度：平视近景，特写面料与领口细节',
  '拉远景别：完整呈现整套陈列关系',
  '换陈列方式：折叠与展开各半的组合陈列',
  '换镜头距离：中景，突出颜色与版型轮廓',
  '换背景层次：同色系浅色背景，主体更突出',
  '换光线氛围：柔和晨光方向光',
  '换构图：主体居中偏左，留出文案空间'
];

export function buildText2ImagePrompt(args: {
  templateId: string;
  promptText: string;
  category: string;
  segment: string;
  color: string;
  fabric: string;
  fabricWeightTier: string;
  fabricWeightValue: string;
  presentation: string;
  scene: string;
  extraPrompt: string;
  ratio: string;
}): string {
  const template = text2imgTemplates.find((item) => item.id === args.templateId);
  const segment = text2imgSegments.find((item) => item.id === args.segment);
  const tier = fabricWeightTiers.find((item) => item.id === args.fabricWeightTier);
  const sceneOption = text2imgScenes.find((item) => item.id === args.scene);
  const presentation = args.presentation || template?.presentation || 'flatlay';
  const needsPerson = presentation === 'worn' || presentation === 'scene';

  const lines = [
    '[TEXT-TO-IMAGE TASK - NO REFERENCE IMAGE]',
    'Generate the image purely from this text description. There is no reference product photo: the garment is created from text, so keep the design simple, realistic and manufacturable as an everyday family basic.',
    `CATEGORY: ${args.category || template?.category || 'family basics garment'} (family thermal / homewear basics only; never briefs, bras or camisole lingerie).`,
    template ? `TEMPLATE DIRECTION: ${template.base}` : '',
    args.promptText.trim() ? `MAIN DESCRIPTION: ${args.promptText.trim()}` : '',
    needsPerson && segment ? `PERSON: ${segment.prompt}. Adults keep honest relaxed fit (core sizes XL-4XL, never slimmed); children/teens always in complete sets with modest, age-appropriate presentation.` : '',
    args.color.trim() ? `COLOR: ${args.color.trim()} - a solid color that must be reproduced exactly with zero hue shift; garments are mostly solid colors, no invented prints.` : 'COLOR: restrained solid color, reproduced exactly with zero hue shift; no invented prints or patterns.',
    args.fabric.trim() ? `FABRIC: ${args.fabric.trim()}${args.fabricWeightValue.trim() ? `, fabric weight ${args.fabricWeightValue.trim()} g/m² (user-provided value)` : ''}. Fabric texture and thickness must match this description.` : '',
    !args.fabric.trim() && tier ? `FABRIC WEIGHT TIER: ${tier.label} - ${tier.desc}. Show thickness consistent with this tier; do not state any numeric weight in the image.` : '',
    sceneOption && presentation !== 'flatlay' ? `SCENE: ${sceneOption.prompt}.` : '',
    'QUALITY: clean commercial ecommerce photography, sharp fabric texture, realistic construction (ribbed collar/cuffs, elastic waistband where applicable), no text, no logo, no watermark.',
    args.extraPrompt.trim() ? `ADDITIONAL REQUIREMENTS: ${args.extraPrompt.trim()}` : '',
    `Aspect ratio: ${args.ratio}.`
  ].filter(Boolean);
  return lines.join('\n');
}
