import type { Ratio } from '../types';

export const ratios: Ratio[] = ['1:1', '3:4', '4:3', '9:16', '16:9'];

export const sceneOptions = [
  { id: 'studio', label: '专业影棚' },
  { id: 'home', label: '室内居家' },
  { id: 'outdoor', label: '户外自然' }
] as const;

export const flatlayModes = [
  { id: 'retouch', label: '原图服装精修' },
  { id: 'flatlay', label: '多角度平铺拍摄' },
  { id: '3d', label: '3D立体悬浮' },
  { id: 'atmosphere', label: '氛围实拍' }
] as const;

export const flatlay3dEffects = [
  { id: 'front_float', label: '正面立体悬浮' },
  { id: 'side_perspective', label: '侧角透视展示' },
  { id: 'back_volume', label: '背面立体呈现' },
  { id: 'tilt45', label: '斜45°专业展示' },
  { id: 'dynamic_air', label: '动感飘逸浮空' }
] as const;

export const flatlayAtmosphereMethods = [
  { id: 'hanging', label: '挂拍' },
  { id: 'flat', label: '平铺' }
] as const;

export const flatlayStyleOptions = [
  '小红书生活摆拍',
  'Instagram高级摆拍',
  '韩系杂志家居',
  '日系自然杂志',
  '法式复古公寓',
  '北欧极简陈列',
  '奶油温柔治愈',
  '多巴胺彩色',
  '美式复古休闲',
  '全家出行编辑',
  '户外露营机能',
  '海岛度假松弛',
  '运动机能潮拍',
  '高级极简',
  '糖果彩色陈列',
  '暗调胶片氛围',
  '电商精品静拍',
  '设计师工作室',
  '家庭空间生活方式',
  '节日礼盒仪式感'
] as const;

export const flatlayLightOptions = [
  '随机光线',
  '自然窗光',
  '清晨柔光',
  '午后斜阳',
  '阴天漫射光',
  '夕阳金色光',
  '高调明亮光',
  '低调暗光',
  '逆光轮廓光',
  '侧逆光',
  '顶部柔光'
] as const;

export const flatlayLampOptions = [
  '随机灯光',
  '柔光箱',
  '大面积强射灯',
  '环形灯',
  '条形轮廓灯',
  '柔光灯',
  '暖色台灯',
  '冷色影棚灯',
  '双灯夹光',
  '顶灯',
  '背景氛围灯'
] as const;

export const flatlayGridOptions = [
  { id: 'none', label: '不使用宫格' },
  { id: '4grid', label: '4宫格' },
  { id: '6grid', label: '6宫格' },
  { id: '9grid', label: '9宫格' }
] as const;

export const flatlayViews = [
  { id: 'front', label: '正面平铺' },
  { id: 'back', label: '背面平铺' },
  { id: 'collar', label: '领口细节' },
  { id: 'cuff', label: '袖口细节' },
  { id: 'hem', label: '下摆细节' },
  { id: 'print', label: '织纹/图案特写' },
  { id: 'fabric', label: '面料特写' }
] as const;

export const designerTasks = [
  { id: 'expand', label: '爆款延续设计' },
  { id: 'series', label: '系列设计' },
  { id: 'inspiration', label: '灵感设计' },
  { id: 'styling', label: '穿搭方案' },
  { id: 'linesketch', label: '线稿生成' },
  { id: 'fabric', label: '面料应用' },
  { id: 'trim', label: '辅料细节' },
  { id: 'extract11', label: '印花提取' },
  { id: 'extract4way', label: '四方连续' },
  { id: 'patternmaking', label: '制版图' }
] as const;

export const designer2Styles = [
  { id: 'thermal_set', label: '秋衣秋裤套装' },
  { id: 'summer_set', label: '夏季短袖短裤套装' },
  { id: 'single_tee', label: '单T恤' },
  { id: 'fleece_vest', label: '加绒背心' },
  { id: 'thermal_pants', label: '单秋裤/单保暖裤' },
  { id: 'custom', label: '自定义' }
] as const;

export const designer2PatternVariants = [
  { id: 'no_pattern', label: '无图案', process: 'none' },
  { id: 'allover_print', label: '满印花', process: 'print', desc: '全幅覆盖印花' },
  { id: 'panel_print', label: '片印花', process: 'print', desc: '局部区域印花' },
  { id: 'cute_cartoon', label: '可爱卡通印花', process: 'print', desc: '卡通图案印花' },
  { id: 'animal', label: '动物印花', process: 'print', desc: '动物图案印花' },
  { id: 'floral', label: '花卉印花', process: 'print', desc: '花卉图案印花' },
  { id: 'geometric', label: '几何印花', process: 'print', desc: '几何图案印花' },
  { id: 'letter', label: '字母印花', process: 'print', desc: '字母图案印花' },
  { id: 'striped', label: '条纹印花', process: 'print', desc: '条纹图案印花' },
  { id: 'polka_dot', label: '波点印花', process: 'print', desc: '波点图案印花' },
  { id: 'embroidery_flat', label: '平面绣花', process: 'embroidery', desc: '平面刺绣图案' },
  { id: 'embroidery_3d', label: '立体绣花', process: 'embroidery', desc: '立体凸起刺绣' },
  { id: 'embroidery_applique', label: '贴布绣花', process: 'embroidery', desc: '贴布绣图案' },
  { id: 'appliques_patch', label: '布贴', process: 'appliques', desc: '布艺贴片装饰' },
  { id: 'appliques_sequins', label: '亮片', process: 'appliques', desc: '亮片装饰' },
  { id: 'appliques_bow', label: '蝴蝶结', process: 'appliques', desc: '蝴蝶结装饰' },
  { id: 'custom_pattern', label: '自定义图案', process: 'custom' }
] as const;

export const posterModes = [
  { id: 'smart', label: '智能海报' },
  { id: 'clone', label: '海报克隆' },
  { id: 'window', label: '橱窗展示' }
] as const;

/**
 * 主图（首图）结构选项：五种首图结构（源自主图点击标准，适配全家基础内衣品类）。
 * 结构按「块的个数」选：块越少越聚焦；生成时作为构图约束注入 buildPosterPrompt。
 * 多色宫格仅当颜色本身是选择点时用（本品类以纯色多色款为主，是常用结构）。
 */
export const mainImageStructures = [
  { id: 'product_only', label: '只有产品', desc: '只有产品区：服装本体撑满画面，无文案无细节格；适合款式/纯色本身就是卖点的单品' },
  { id: 'product_copy', label: '产品+文案', desc: '产品区 + 一块文案区：一句主表达，最常用、适合大多数基础款' },
  { id: 'product_detail', label: '产品+细节', desc: '产品区 + 一块细节区（领口罗纹/加绒内里/面料微距）：面料与工艺是卖点时用' },
  { id: 'product_copy_detail', label: '产品+文案+细节', desc: '三区齐全：同时说清「是什么」和「好在哪」，须严守主次，缩略图下最容易拥挤' },
  { id: 'multi_grid', label: '多色多功能宫格', desc: '同款多色（或多功能点）宫格并列：颜色是选择点时用；每格同角度同光线，格内主体须足够大' }
] as const;

/**
 * 六种拍摄组合口径：按「要表达什么」选组合，不按习惯套模板。
 * 平铺/室内/室外/主图各模块共用同一套说法，生成提示词里以 SHOOT COMBO 规则注入。
 */
export const shootCombos = [
  { id: 'model_scene', label: '模特+场景', desc: '展示上身效果、情感代入时用（成套穿着、居家/户外真实场景）' },
  { id: 'model_plain', label: '模特+纯色', desc: '突出人和款式本身，不让背景抢戏时用' },
  { id: 'product_scene', label: '产品+场景', desc: '无模特、要居家代入感时用（平铺氛围、静物陈列）' },
  { id: 'product_plain', label: '产品+纯色', desc: '突出产品本体与规格：白底/纯色平铺、套装折叠的标准组合' },
  { id: 'detail_scene', label: '细节+场景', desc: '工艺/材质是卖点、又要保留使用语境时用' },
  { id: 'detail_plain', label: '细节+纯色', desc: '参数型卖点（厚薄、克重观感、尺码部位）用纯色底讲清' }
] as const;

export const detailStyles = [
  { name: '极简纯白高级感', desc: 'large white space, low saturation, luxury ecommerce feeling' },
  { name: '法式复古暖棕', desc: 'warm brown oil-painting tone, romantic vintage floral mood' },
  { name: '哑光黑金奢华感', desc: 'black background, gold typography, premium campaign feeling' },
  { name: '小红书真实种草', desc: 'lifestyle, natural light, persuasive social-commerce detail page' },
  { name: '运动科技功能感', desc: 'technical callouts, clean structure, performance-oriented layout' }
] as const;

export interface DetailPresetScreen {
  index: number;
  label: string;
  style: string;
  design: string;
  copywriting: string;
  layout: string;
  displayType: 'model' | 'product' | 'text' | 'graphic' | 'hero' | 'detail' | 'size' | 'styling' | 'brand';
  generationPrompt: string;
  /** 逐屏可调参数：预设编辑器中用户可改的项（版式/人群段/部位/文案覆盖等） */
  params?: string;
  /** 数据槽位：从 SKU/商品资料注入的字段；无数据时渲染占位版式并提醒，禁止模型自行填数 */
  dataSlots?: string;
}

export interface DetailPreset {
  id: string;
  name: string;
  overallStyle: string;
  suitableCategories: string;
  screenCount: number;
  colorPalette: string;
  suggestedRefInfo: string;
  screens: DetailPresetScreen[];
  /** 品类线：thermal_set（保暖套装）| summer_set（夏季套装）| single_item（单品） */
  categoryLine?: string;
  /** 色调皮肤：原风格预设降为皮肤参数，切换皮肤只换色调/字体气质/背景调性，不换屏序骨架 */
  toneSkins?: string[];
  /** 单品皮肤：仅单品预设使用（单T恤/加绒背心/单秋裤/单保暖裤），局部屏按皮肤切换内容 */
  itemSkins?: string[];
}

/**
 * 色调皮肤库：阶段二起详情预设按品类建主预设，原 5 套「按风格分」的预设降为色调皮肤。
 * 皮肤只决定色板、字体气质与背景调性，三套品类预设共用同一套皮肤，视觉不断裂。
 */
export const detailToneSkins = [
  { id: 'warm_cream', name: '暖绒奶油保暖风', desc: '奶白、浅杏、燕麦色、浅咖；柔和冬日窗光，温暖治愈大留白' },
  { id: 'cotton_home', name: '纯棉居家舒适风', desc: '米白、浅灰、雾蓝、豆绿、浅粉；清新明亮居家气息，轻松亲和' },
  { id: 'derong_tech', name: '德绒发热科技风', desc: '深蓝、炭灰、银灰、冰蓝；功能信息图化，理性可信' },
  { id: 'family_value', name: '全家基础简装实惠风', desc: '白、浅蓝、浅灰、正红点缀；明快简洁，高信息密度' },
  { id: 'gift_box', name: '盒装礼盒高端风', desc: '墨黑、深酒红、金、米白；深色高级感，礼盒仪式感，精致克制' }
] as const;

const TONE_SKIN_NAMES = detailToneSkins.map((item) => item.name);

/* ------------------------------------------------------------------ */
/* 通用屏模板：尺码 / 包装 / 洗护售后 / 克重 / 多色，三套预设共用同一模板，  */
/* 实例化时注入预设色板（皮肤）、SKU 数据槽位与品类裁剪。无数据槽位一律占位。 */
/* ------------------------------------------------------------------ */

/** 克重屏：克重·保暖等级·适合温度三联卡。全部数值走占位符，禁止生成模型补数。 */
function makeWeightScreen(index: number, colorPalette: string): DetailPresetScreen {
  return {
    index,
    label: '克重屏 — 克重·保暖等级·适合温度',
    style: '信息图排版，三联信息卡 + 厚薄剖面示意，理性可信',
    design: '标题行 + 三联信息卡 + 厚薄剖面示意图 + 可选档位对比条 + 固定脚注行',
    copywriting: '{{面料名称}} · 克重与保暖说明 / 克重 {{克重数值}} g/㎡（以商品填写为准）/ 保暖等级 {{保暖等级}} / 适合温度 {{适合温度区间}} / 脚注：克重与温度数据以本商品实测/吊牌标注为准',
    layout: '自上而下：标题行、三联信息卡、剖面示意图、档位对比条（可选）、脚注行',
    displayType: 'graphic',
    generationPrompt: 'Composite detail page — fabric weight and warmth information graphic. TITLE ROW: fabric name with a weight-and-warmth heading. THREE INFO CARDS in a row: fabric weight {{克重数值}} gsm (value supplied by product data only), warmth level {{保暖等级}}, suitable temperature range {{适合温度区间}}. BELOW: a fabric thickness cross-section illustration whose apparent thickness matches the supplied weight tier, never exaggerated. OPTIONAL tier comparison strip listing each tier as name — weight — temperature, only when multi-tier data is supplied. FOOTER LINE (exact meaning): weight and temperature data follow this product\'s measured / hangtag values. Any value missing from supplied data must render as an obvious placeholder marked 待填写; NEVER invent gram weights, warmth levels or temperatures.',
    params: '档位对比条开/关（同系列薄/常规/加厚多档对比，需有多档数据才开启）、剖面示意风格、占位文案、色调皮肤',
    dataSlots: '面料名称、克重数值、保暖等级、适合温度区间、多档位对比数据（均取 SKU/商品资料）'
  };
}

/** 尺码屏版本：成人版 / 儿童版 / 双体系版 / 单品裁剪版四种表结构。 */
export type DetailSizeVariant = 'adult' | 'kids' | 'dual' | 'single';

/**
 * 尺码屏某个版本的文案与生成指令（makeSizeScreen 与 builder 的运行时版本覆盖共用同一份内容，
 * 保证预设写死版本与界面覆盖版本产出完全一致的提示词）。
 */
export function getDetailSizeVariantContent(variant: DetailSizeVariant, colorPalette: string): { copywriting: string; generationPrompt: string } {
  const variantCopy: Record<DetailSizeVariant, string> = {
    adult: '成人版：尺码 XL/2XL/3XL/4XL 为主力（S/M/L 可选行）；列：尺码/建议身高/建议体重/胸围或腰围/衣长或裤长；数值以用户实测数据为准',
    kids: '儿童版：身高码 130/140/150/160/170/175/180/185/190；列：码/建议身高/建议体重/衣长或裤长；数值以用户实测数据为准',
    dual: '成人与儿童双体系并置：成人 XL-4XL（S/M/L 可选）+ 儿童青少年身高码 130-190，按商品人群段选用对应表；数值以用户实测数据为准',
    single: '单品裁剪版：T恤/背心显示衣长、胸围列；秋裤/保暖裤显示裤长、腰围列，按单品皮肤裁剪字段；数值以用户实测数据为准'
  };
  const variantPrompt: Record<DetailSizeVariant, string> = {
    adult: 'Render the ADULT table: sizes XL/2XL/3XL/4XL as the core rows with S/M/L as optional rows; columns: size, suggested height, suggested weight, chest or waist, garment length or pants length.',
    kids: 'Render the KIDS/TEENS table: height codes 130/140/150/160/170/175/180/185/190; columns: code, suggested height, suggested weight, garment length or pants length.',
    dual: 'Render TWO blocks: adult sizes XL-4XL core (S/M/L optional) with height/weight/garment measurements, and kids/teens height codes 130-190 with height/weight/length. The block matching the product segment is primary.',
    single: 'Render the SINGLE-ITEM trimmed table: for tees/vests show garment length and chest columns; for pants show pants length and waist columns, chosen by the selected item skin.'
  };
  return {
    copywriting: variantCopy[variant],
    generationPrompt: `Composite size guide screen. ${variantPrompt[variant]} Include a garment measurement diagram and a fit note line （偏大/偏小提示， wording from supplied data). Use ONLY measurements supplied in the product size chart; every missing cell stays an empty placeholder. Never invent numbers. Palette follows the preset skin: ${colorPalette}.`
  };
}

/** 尺码屏：成人版 / 儿童版 / 双体系版 / 单品裁剪版四种表结构，数值全量取用户填写的尺码表。 */
function makeSizeScreen(index: number, variant: DetailSizeVariant, colorPalette: string): DetailPresetScreen {
  const content = getDetailSizeVariantContent(variant, colorPalette);
  return {
    index,
    label: '尺码屏 — 尺码表（通用屏）',
    style: '专业尺码对照，中性简洁，表格清晰易读',
    design: '量衣示意图 + 尺码表 + 偏大偏小提示行',
    copywriting: content.copywriting,
    layout: '上半量衣示意图，下半尺码表，底部提示行',
    displayType: 'size',
    generationPrompt: content.generationPrompt,
    params: '版本切换（成人版/儿童版/双体系/单品裁剪版）、显示列开关（身高/体重/胸围/腰围/衣长/裤长）、偏大偏小提示文案、色调皮肤',
    dataSlots: '尺码表全部数值（用户填写的尺码表）、偏大偏小提示'
  };
}

/** 包装屏：盒装变体（陈列与送礼口径）与简装变体（内容物清单与实惠口径），由 SKU 包装档位自动选，可手动强制。 */
function makePackagingScreen(index: number, colorPalette: string): DetailPresetScreen {
  return {
    index,
    label: '包装屏 — 盒装/简装（通用屏）',
    style: '按包装档位切换：盒装讲价值与仪式感，简装讲实惠与内容物',
    design: '包装实拍大图 + 内容物清单（简装版/可选）+ 一行包装说明',
    copywriting: '盒装版：礼盒陈列 / 内衬与吊牌 / 送礼口径；简装版：简装环保 / 内容物清单（以实物为准）',
    layout: '图占 60%，文字与清单在下方',
    displayType: 'product',
    generationPrompt: 'Composite detail page — packaging screen. Render the variant matching the SKU packaging tier: GIFT BOX variant shows the exact gift box displayed with lid, lining and folded set, gifting tone; SIMPLE variant shows the exact product in its simple bag/bundle packaging with a factual contents list. Packaging form must follow supplied SKU data; never upgrade simple packaging into a gift box or the reverse. Contents list only from supplied data.',
    params: '包装变体（自动按 SKU 档位/强制盒装/强制简装）、是否显示内容物清单、色调皮肤',
    dataSlots: '包装档位（盒装/简装）、内容物清单、包装图'
  };
}

/** 洗护+售后收尾屏：洗护/色差/售后三段信息卡 + 品牌氛围图；保暖版多绒面护理段，夏季版多浅色分洗与晾晒段。 */
function makeCareClosingScreen(index: number, variant: 'thermal' | 'summer', colorPalette: string): DetailPresetScreen {
  const extra = variant === 'thermal'
    ? '保暖版补充：绒面护理提示一段（以洗标为准）'
    : '夏季版补充：浅色与深色分洗、晾晒提示一段（以洗标为准）';
  const extraPrompt = variant === 'thermal'
    ? 'Add one fleece-care note section following the wash label.'
    : 'Add one section on washing light and dark colors separately and air-drying, following the wash label.';
  return {
    index,
    label: '洗护 + 售后 — 收尾屏（通用屏）',
    style: '信任收尾，信息卡清晰，品牌氛围图收束',
    design: '洗护/色差/售后三段信息卡 + 品牌氛围图',
    copywriting: `按洗标洗护 / 深浅分洗 / 色差说明 / 售后服务（以店铺政策原文为准）；${extra}`,
    layout: '上方三段信息卡，下方品牌氛围图',
    displayType: 'brand',
    generationPrompt: `Composite detail page — closing screen. THREE info sections: washing care by label, color difference note, after-sales service (wording exactly from supplied store policy). ${extraPrompt} BOTTOM: wide warm home lifestyle photograph with brand signature typography. Palette follows the preset skin: ${colorPalette}.`,
    params: '三段内容开关、售后文案（店铺政策一次填入、全店预设共用，改一处全套生效）、收尾氛围图场景、色调皮肤',
    dataSlots: '洗标洗护说明、售后政策文本（店铺统一口径）'
  };
}

/** 多色展示屏：纯色款核心转化屏，同款同角度同光线排列，色名取 SKU 色名。 */
function makeMultiColorScreen(index: number, colorPalette: string): DetailPresetScreen {
  return {
    index,
    label: '多色展示 — 纯色排列',
    style: '多色平铺并列，色卡干净准确，同款同角度同光线',
    design: '同款多色平铺横排或矩阵，下方准确色名标注',
    copywriting: '每色的准确色名（取 SKU 色名）+ 一行色差说明：实物颜色以收到为准，已尽量校准',
    layout: '横排或矩阵多色平铺图，每图下方色名文字',
    displayType: 'product',
    generationPrompt: 'Composite detail page. SECTION HEADER: color options. Main: flat lays of the exact same garment in each of its solid colors, arranged in a row or matrix with IDENTICAL angle, folding, lighting and background for every color — this screen is the color-accuracy benchmark. Accurate supplied color name below each; colors must not shift hue between swatches or from the product reference.',
    params: '色数（按 SKU 实际）、排列（横排/矩阵）、背景色、色名标注开关、色调皮肤',
    dataSlots: 'SKU 色名清单、各色产品图'
  };
}

export const detailPresets: DetailPreset[] = [
  {
    id: 'thermal_set_detail',
    name: '保暖套装详情（秋衣秋裤/加绒）',
    overallStyle: '竖版电商详情屏（默认画幅）·保暖套装品类骨架·绒感与克重为信任核心·色调皮肤可切换',
    suitableCategories: '秋衣秋裤套装·加绒保暖套装',
    screenCount: 12,
    colorPalette: '随色调皮肤：默认暖绒奶油（奶白、浅杏、燕麦色、浅咖）',
    suggestedRefInfo: '上传产品正反面·加绒内里翻开图·面料细节·目标人群段穿着图·尺码表·克重与保暖资料（如有）',
    categoryLine: 'thermal_set',
    toneSkins: TONE_SKIN_NAMES,
    screens: [
      { index: 1, label: '首屏 — 保暖主视觉', style: '目标人群居家氛围，柔和窗光，温暖可信', design: '品牌名+系列名居上，细体字，留白压字', copywriting: '品牌名 / 系列名（如暖绒保暖系列，以商品命名为准）/ 一行保暖主张，只写可证明的体感词，不写具体温度承诺', layout: '全幅：模特居家穿着整套，或整套平铺大图（二选一版式）', displayType: 'hero', generationPrompt: 'Composite detail page, vertical ecommerce screen. TOP: family basics brand and warmth collection title in thin elegant typography. MAIN: a wearer from the target segment with realistic body type (adults XL-4XL honest fit) wearing the exact thermal set at home, OR the exact set in a neat flat lay. Soft winter window light. Exact solid color, zero hue shift. Warmth wording only as supplied by product data; no specific temperature promises.', params: '模特人群段（女青年/女中年/女中老年/男青年/男中年/男中老年）、真人图或平铺图版式、背景场景（客厅/卧室/窗边）、主标题与 tagline 文案覆盖、色调皮肤', dataSlots: '品牌名、系列名、品名' },
      { index: 2, label: '卖点总览 — 核心卖点', style: '图文均衡，卖点卡结构清晰', design: '上 40% 穿着图或平铺图，下 60% 三列卖点卡（图标+标题+一行说明）', copywriting: '3 个卖点，默认序：面料亲肤 / 保暖厚实 / 版型松量；每条只写吊牌或实物可确认的信息', layout: '上方图，下方三列卖点卡', displayType: 'graphic', generationPrompt: 'Composite detail page. TOP 40%: wearer photo or flat lay of the exact thermal set. BOTTOM 60%: three feature cards with simple icons: skin-friendly fabric, warmth and thickness, relaxed fit allowance. Only claims supported by the hangtag or the physical product; no invented performance data. A fabric-weight tier badge may appear only when weight data is supplied.', params: '卖点条数（3/4）、卖点排序与文案、图标风格、是否显示克重档位徽标（数值取 SKU 数据）、色调皮肤', dataSlots: '卖点文案、克重档位（如有）' },
      { index: 3, label: '面料特写 — 加绒内里', style: '极近距离绒面微距，斜射柔光显绒高', design: '单图大占幅（图占 2/3），一侧文字块', copywriting: '面料名称 + 绒感/亲肤描述 2–3 行，成分与绒型以吊牌为准，看不到的不写', layout: '图占 2/3，文字块在右侧（可调左/右/下）', displayType: 'product', generationPrompt: 'Composite detail page. MAIN 2/3: extreme macro close-up of the fleece lining flipped open at the collar, cuff or hem of the exact reference product, raking soft light showing plush fiber height; fleece appears only on the inner side, outer surface stays normal woven fabric. SIDE: fabric info text block. Do not invent composition percentages or fabric names beyond supplied label data.', params: '翻开部位（领口/袖口/裤脚/前襟）、微距倍率感（近/极近）、文字块位置（左/右/下）、面料名文案、色调皮肤', dataSlots: '面料名称、成分（吊牌）' },
      makeWeightScreen(4, '随色调皮肤'),
      { index: 5, label: '保暖演示 — 叠穿与场景', style: '打底叠穿或居家场景，生活气息真实', design: '主图叠穿/场景展示 + 右下露边特写小图（可选）', copywriting: '打底不臃肿 / 领口袖口服帖 / 居家外穿两用', layout: '主图占 70%，右下小图露边特写', displayType: 'model', generationPrompt: 'Composite detail page. MAIN: the exact thermal set worn as a base layer under a sweater or coat, collar and cuffs peeking out accurately without bulk; OR a morning/bedtime home scene in the set. INSET (optional): close-up of the collar/cuff edge over the outer layer. Realistic adult fit, no slimming.', params: '场景（叠穿/晨起/睡前/全家同框）、外搭单品类型、是否加露边特写小图、色调皮肤', dataSlots: '无（画面类）' },
      { index: 6, label: '弹力松量 — 活动演示', style: '动作连拍感或面料拉伸特写，事实说话', design: '真人动作画面或面料横向拉伸特写，二选一或拼图', copywriting: '松量余量 / 抬手不拽 / 腰腹不勒；用动作事实说话，不写显瘦', layout: '动作画面横排连拍感，或拉伸特写大图', displayType: 'model', generationPrompt: 'Composite detail page. Show the exact set in motion: wearer raising arms, bending, sitting — relaxed allowance visible, hems stay in place, waistband does not dig in; OR a horizontal fabric stretch close-up showing recovery. Honest XL-4XL fit; never slimming language or body reshaping.', params: '演示形式（真人动作/面料拉伸特写/两者拼图）、动作组选择、人群段、色调皮肤', dataSlots: '无（画面类）' },
      { index: 7, label: '细节工艺 — 罗纹与收口', style: '工艺细节多格，精工感', design: '双图或三格：领口罗纹、袖口收口、裤脚收口/腰头松紧，各带一句话标注', copywriting: '只写可见工艺事实：罗纹密度感、走线平整、松紧回弹观感', layout: '2–4 格横排或网格', displayType: 'detail', generationPrompt: 'Composite detail page. Macro panels of the exact product: collar ribbing, cuff finish, ankle band and waistband elasticity — only details actually present on the product. One short factual Chinese caption per panel: rib density feel, flat stitching, elastic recovery look. No invented construction features.', params: '细节部位多选（领口/袖口/裤脚/腰头/缝线）、格数（2/3/4）、标注文案、色调皮肤', dataSlots: '无（画面类，标注以实物为准）' },
      { index: 8, label: '上身效果 — 分人群实穿', style: '居家实穿大图，人群段匹配', design: '全身居家实穿大图，侧边竖排版型小字；可按人群段换模特重出多版', copywriting: '版型松量 / 穿脱便利 / 与人群段匹配的体感词（中老年强调穿脱与松紧适中）', layout: '全身图主幅，右侧竖排小字', displayType: 'model', generationPrompt: 'Composite detail page. MAIN: full-body home photo of a wearer from the selected segment wearing the exact thermal set, honest relaxed fit for the segment (adults XL-4XL, no slimming; children/teens in complete sets, modest and natural). Side captions describe fit, allowance and easy on/off. Optional two-person version: couple or parent-child in matching sets, fully and modestly dressed.', params: '人群段（8 档模特档案任选）、场景、版型标注条目、是否同屏双人（夫妻/亲子成套）、色调皮肤', dataSlots: '模特档案（人群段）' },
      makeMultiColorScreen(9, '随色调皮肤'),
      makeSizeScreen(10, 'adult', '随色调皮肤'),
      makePackagingScreen(11, '随色调皮肤'),
      makeCareClosingScreen(12, 'thermal', '随色调皮肤')
    ]
  },
  {
    id: 'summer_set_detail',
    name: '夏季套装详情（短袖短裤）',
    overallStyle: '竖版电商详情屏（默认画幅）·夏季套装品类骨架·清爽明亮·透气凉感只写观感词·色调皮肤可切换',
    suitableCategories: '夏季短袖短裤套装·冰丝家居套装·网眼家居套装',
    screenCount: 11,
    colorPalette: '随色调皮肤：默认纯棉居家（米白、浅灰、雾蓝、豆绿、浅粉）',
    suggestedRefInfo: '上传产品正反面·面料纹理图·居家穿着图·多色款图·尺码表',
    categoryLine: 'summer_set',
    toneSkins: TONE_SKIN_NAMES,
    screens: [
      { index: 1, label: '首屏 — 清爽主视觉', style: '明亮居家/阳台场景，自然光，清爽通透', design: '品牌名+系列名居上，标题大字+一行凉感主张', copywriting: '品牌名 / 夏季系列名 / 一行凉感主张（只写体感词，不写降温数值）', layout: '全幅穿着图或平铺图，文字上部叠加', displayType: 'hero', generationPrompt: 'Composite detail page, vertical ecommerce screen. MAIN: bright living-room or balcony photo of a wearer from the target segment in the exact summer short-sleeve and shorts set, natural daylight, relaxed modest pose; children/teens in complete sets. TOP: brand and summer collection title with a one-line cooling-feel claim using sensory words only — never invented temperature-drop numbers. Exact solid color fidelity.', params: '人群段、场景（客厅/阳台/卧室）、版式（真人/平铺）、标题文案、色调皮肤', dataSlots: '品牌名、系列名、品名' },
      { index: 2, label: '卖点总览 — 三大特点', style: '图文均衡，清新排版', design: '上图下三列卖点卡（图标+标题+一行说明）', copywriting: '默认序：透气不闷 / 亲肤柔软 / 好打理；以面料实际为准（纯棉款不写冰感，冰丝款不写纯棉亲肤）', layout: '上方穿着图，下方三列卖点卡', displayType: 'graphic', generationPrompt: 'Composite detail page. TOP: wearer photo in the exact summer set at home. BOTTOM: three factual feature cards: breathable and not stuffy, skin-friendly softness, easy care. Wording must match the actual fabric: no ice-cool claims for cotton, no cotton claims for ice-silk. Only claims supported by product data.', params: '卖点条数与排序、文案、是否带面料名徽标、色调皮肤', dataSlots: '卖点文案、面料名称' },
      { index: 3, label: '面料特写 — 纹理与垂感', style: '全幅面料微距，按面料类型切换拍法', design: '全幅面料图，底部小字说明', copywriting: '面料名称 + 一行触感描述，以吊牌为准', layout: '全幅面料微距，底部文字带', displayType: 'product', generationPrompt: 'Composite detail page. Full-bleed macro of the fabric from the exact reference product, shot by fabric type: cotton shows weave texture, ice-silk shows smooth sheen and drape, mesh shows the open hole structure. BOTTOM BAND: fabric name and one line of tactile description from supplied label data only.', params: '面料类型皮肤（纯棉/冰丝/网眼，决定特写拍法）、文字位置、特写部位（衣身/袖口）、色调皮肤', dataSlots: '面料名称（吊牌）' },
      { index: 4, label: '透气凉感 — 演示屏', style: '结构特写或场景氛围，把透气可视化', design: '网眼款：透光/透孔特写；通用款：轻薄垂坠动态感或居家风感场景', copywriting: '只写透气、轻薄、干爽等观感词，禁止编造凉感温度数值', layout: '特写大图或氛围场景大图，底部小字', displayType: 'graphic', generationPrompt: 'Composite detail page — breathability visualised. For mesh products: backlit close-up showing the open mesh structure. For other fabrics: lightweight drape in motion or a breezy home scene (curtains moving, fan in frame). Sensory wording only: breathable, light, dry-feeling. Never invent cooling temperature values.', params: '演示形式（结构特写/场景氛围）、适用面料限定（网眼结构图仅网眼款可开）、色调皮肤', dataSlots: '面料类型' },
      { index: 5, label: '版型松量 — 居家活动', style: '居家动作画面，松量真实可见', design: '坐姿、伸懒腰、走动等居家动作画面', copywriting: '松量舒适 / 不贴身 / 活动自如；不写显瘦', layout: '动作画面大图 + 侧边小字', displayType: 'model', generationPrompt: 'Composite detail page. MAIN: wearer in the exact summer set doing relaxed home movements — sitting, stretching, walking — showing honest loose fit that does not cling. Adults keep realistic XL-4XL proportions; children/teens in complete sets, natural modest poses. No slimming language.', params: '动作组、人群段、场景、色调皮肤', dataSlots: '模特档案（人群段）' },
      { index: 6, label: '细节工艺 — 领口袖口裤脚', style: '细节双图或三格，干净明亮', design: '圆领罗纹/包边、袖口收口、短裤裤脚与腰头抽绳/松紧，各带标注', copywriting: '可见工艺事实，抽绳、口袋等以实物为准（没有口袋不写口袋）', layout: '2–3 格横排', displayType: 'detail', generationPrompt: 'Composite detail page. Macro panels of the exact product: collar ribbing or binding, cuff finish, shorts hem and waistband (drawstring or elastic only if actually present). One short factual Chinese caption per panel. Never add pockets, drawstrings or trims the product does not have.', params: '细节部位多选、格数、标注文案、色调皮肤', dataSlots: '无（画面类，标注以实物为准）' },
      { index: 7, label: '场景展示 — 全家日常', style: '多场景生活化，自然真实', design: '2–3 图纵排，各配场景小标；可全家分段出镜', copywriting: '场景名 + 一行体感词：居家休闲 / 睡前放松 / 晨起日常', layout: '纵向连续 2–3 图，每图下 1–2 行文字', displayType: 'model', generationPrompt: 'Composite detail page with two or three lifestyle images of the exact same summer set: relaxing at home, bedtime wind-down, morning routine. Wearers match the product segment and may be split across family segments; children and teens in complete sets, modest and natural.', params: '场景组合多选、图数（2/3）、人群段分配（可全家分段出镜）、色调皮肤', dataSlots: '模特档案（人群段）' },
      makeMultiColorScreen(8, '随色调皮肤'),
      makeSizeScreen(9, 'dual', '随色调皮肤'),
      makePackagingScreen(10, '随色调皮肤'),
      makeCareClosingScreen(11, 'summer', '随色调皮肤')
    ]
  },
  {
    id: 'single_item_detail',
    name: '单品详情（T恤/背心/秋裤/保暖裤）',
    overallStyle: '竖版电商详情屏（默认画幅）·单品品类骨架·4 个单品皮肤切换局部屏·包装与收尾合并精简·色调皮肤可切换',
    suitableCategories: '单T恤·加绒背心·单秋裤·单保暖裤',
    screenCount: 11,
    colorPalette: '随色调皮肤：默认全家基础简装实惠（白、浅蓝、浅灰、正红点缀）',
    suggestedRefInfo: '上传单品正反面·面料/加绒内里图·穿着或平铺图·尺码表·克重资料（加绒款如有）',
    categoryLine: 'single_item',
    toneSkins: TONE_SKIN_NAMES,
    itemSkins: ['单T恤', '加绒背心', '单秋裤', '单保暖裤'],
    screens: [
      { index: 1, label: '首屏 — 单品主视觉', style: '单品大图完整主视觉，不做配角图', design: '品牌名+品名居上，标题大字+一行核心卖点', copywriting: '品名 + 一行核心卖点（如百搭打底/加绒保暖，按单品皮肤）', layout: 'T恤/背心：平铺或上身半身图；秋裤/保暖裤：平铺全长图', displayType: 'hero', generationPrompt: 'Composite detail page, vertical ecommerce screen. MAIN: one complete hero presentation of the exact single item by item skin — tee or vest as flat lay or half-body worn shot; thermal pants or warm pants as a full-length flat lay with waistband and ankle bands in frame. TOP: brand and product name with a one-line core selling point. The single item is the hero, never a supporting prop; do not invent matching companion pieces. Exact solid color, zero hue shift.', params: '单品皮肤（单T恤/加绒背心/单秋裤/单保暖裤）、版式（平铺/上身）、标题文案、色调皮肤', dataSlots: '品牌名、品名、单品皮肤' },
      { index: 2, label: '卖点总览 — 单品三卖点', style: '上图下三列卖点卡', design: '上方单品图，下方三列卖点卡', copywriting: '按皮肤默认：T恤=版型/面料/百搭；背心=加绒/叠穿/护腰腹观感（不写医疗功效）；秋裤=贴合/松紧/打底；保暖裤=绒感/克重档位/松量', layout: '上方图，下方三列卖点卡', displayType: 'graphic', generationPrompt: 'Composite detail page. TOP: the exact single item. BOTTOM: three feature cards following the selected item skin defaults (tee: fit / fabric / versatility; fleece vest: fleece warmth / layering / midsection coverage feel — no medical claims; thermal pants: close fit / elastic comfort / base-layer use; warm pants: fleece feel / weight tier / allowance). Only claims supported by product data.', params: '卖点条数、排序、文案、单品皮肤、色调皮肤', dataSlots: '卖点文案、克重档位（保暖裤/背心，如有）' },
      { index: 3, label: '面料特写 — 按皮肤切换', style: '微距质感证明，拍法随单品皮肤', design: '全幅或 2/3 面料微距 + 文字块', copywriting: '面料名 + 触感一行，以吊牌为准', layout: '面料图大占幅，文字在侧边或底部', displayType: 'product', generationPrompt: 'Composite detail page. Macro fabric close-up shot by item skin: tee — cotton weave texture; fleece vest / warm pants — fleece lining flipped open at the hem or waistband showing plush inner side only; thermal pants — elastic knit weave texture. Fabric name and one tactile line from supplied label data only.', params: '皮肤自动匹配拍法、翻开部位（背心下摆/裤腰）、文字位置、色调皮肤', dataSlots: '面料名称（吊牌）、单品皮肤' },
      { index: 4, label: '结构屏 — 克重/透气/弹力（二选一）', style: '按单品类型决定讲厚薄、透气还是弹力', design: '加绒背心/单保暖裤→克重结构；单T恤→轻薄透气；单秋裤→弹力贴合', copywriting: '克重支全占位（{{克重数值}}/{{保暖等级}}/{{适合温度区间}}）；透气/弹力支只写观感词，不编造数值', layout: '信息卡或示意大图 + 说明行', displayType: 'graphic', generationPrompt: 'Composite detail page — structure screen, branch by item skin. FLEECE VEST / WARM PANTS branch: fabric weight infographic with three placeholder cards {{克重数值}} gsm / {{保暖等级}} / {{适合温度区间}} filled only from supplied product data, plus a thickness cross-section matching the supplied tier; missing values render as 待填写 placeholders, never invented. TEE branch: lightweight breathability visual (drape and weave) with sensory wording only. THERMAL PANTS branch: elastic close-fit visual (stretch and recovery) with sensory wording only, no invented stretch ratios.', params: '结构屏类型（克重/透气/弹力，按皮肤默认）、档位对比开关（有数据才开）、色调皮肤', dataSlots: '克重数值、保暖等级、适合温度区间（克重支，取商品资料）' },
      { index: 5, label: '核心工艺 — 按皮肤切换', style: '工艺多格特写，部位组随皮肤', design: 'T恤：领口罗纹+肩线+下摆；背心：领口袖窿包边+下摆；秋裤/保暖裤：腰头松紧+裤脚收口+裆部缝线', copywriting: '可见工艺事实逐项标注', layout: '2–4 格横排或网格', displayType: 'detail', generationPrompt: 'Composite detail page. Macro craft panels of the exact single item using the default panel set of the selected item skin (tee: collar ribbing, shoulder seam, hem; vest: collar and armhole binding, hem; pants: waistband elastic, ankle cuff, crotch seam). Only construction actually present on the product; one short factual Chinese caption per panel.', params: '部位多选（按皮肤给默认组）、格数（2/3/4）、标注文案、色调皮肤', dataSlots: '无（画面类，标注以实物为准）' },
      { index: 6, label: '版型松量 — 标注图', style: '上身或平铺标注版型点位', design: '版型点位引线标注（肩宽/衣长/裤长以尺码数据为准）', copywriting: '松量与版型描述，不写显瘦、不编造尺寸', layout: '标注大图 + 侧边说明', displayType: 'graphic', generationPrompt: 'Composite detail page. Fit annotation visual of the exact single item, worn or flat-laid, with callout lines marking fit points (shoulder width, garment length, pants length as applicable). Measurements come only from the supplied size chart; no invented dimensions and no slimming language.', params: '标注点位开关、版式（上身/平铺标注图）、色调皮肤', dataSlots: '尺码表（点位尺寸）' },
      { index: 7, label: '搭配场景 — 按皮肤切换', style: '单品靠搭配卖，穿法场景化', design: '背心：内搭秋衣外穿/外搭衬衫两穿；秋裤/保暖裤：外裤下打底露边、居家单穿；T恤：单穿+春秋内搭', copywriting: '搭配场景名 + 穿法一句话', layout: '2 图纵排或横排，各配场景小标', displayType: 'styling', generationPrompt: 'Composite detail page — styling scenes by item skin. VEST: layered over a thermal top indoors, and under an open shirt. THERMAL/WARM PANTS: as a base layer under outer pants with the waistband/cuff edge visible, and worn alone at home (complete, modest home presentation). TEE: worn alone in summer, and as a spring/autumn inner layer. The exact single item stays the hero and unchanged in every scene; wearers match the segment with honest fit.', params: '搭配组多选、人群段、场景、单品皮肤、色调皮肤', dataSlots: '模特档案（人群段）' },
      { index: 8, label: '上身效果 — 实穿参考', style: '对应人群段模特实穿', design: '全身或半身实穿大图 + 版型松量小字（裤类可下半身构图，必须完整得体、居家语境）', copywriting: '版型与松量小字', layout: '实穿大图主幅，侧边小字', displayType: 'model', generationPrompt: 'Composite detail page. MAIN: wearer from the selected segment in the exact single item at home, honest fit (adults XL-4XL, no slimming). Pants items may use a lower-body framing but must stay complete, modest and clearly in a home context; children/teens only in complete-set style presentation, never single-item close framing. Side captions on fit and allowance.', params: '人群段、构图（全身/半身）、场景、色调皮肤', dataSlots: '模特档案（人群段）' },
      makeMultiColorScreen(9, '随色调皮肤'),
      makeSizeScreen(10, 'single', '随色调皮肤'),
      { index: 11, label: '包装 + 洗护售后 — 合并收尾屏', style: '单品屏数精简，包装与收尾合一屏', design: '上半包装实拍（盒装/简装按 SKU），下半洗护/色差/售后三段小字', copywriting: '内容物以实物为准；售后以店铺政策为准；按洗标洗护、深浅分洗', layout: '上半包装图，下半三段信息小字', displayType: 'brand', generationPrompt: 'Composite detail page — combined closing screen for single items. UPPER HALF: the exact item in its packaging, gift box or simple packaging strictly following the supplied SKU packaging tier. LOWER HALF: three compact info sections — washing care by label, color difference note, after-sales service from supplied store policy. Contents wording only from supplied data.', params: '包装变体（自动/强制盒装/强制简装）、信息段开关、售后文案、色调皮肤', dataSlots: '包装档位、内容物清单、售后政策文本' }
    ]
  }
];

export function getDetailPreset(presetId: string): DetailPreset {
  return detailPresets.find((item) => item.id === presetId) || detailPresets[0];
}

export function resolveDetailPreset(presetId: string, preset?: DetailPreset): DetailPreset {
  return preset || getDetailPreset(presetId);
}

export const indoorShotModes = [
  { id: 'single', label: '单张精选' },
  { id: 'grid9', label: '九宫格视角' }
] as const;

export const indoorSceneOptions = [
  { id: 'studio', label: '基础内衣商业影棚' },
  { id: 'apartment', label: '居家客厅/卧室' },
  { id: 'showroom', label: '品牌展厅' },
  { id: 'cafe', label: '家庭生活空间' },
  { id: 'kids', label: '儿童/青少年居家场景' }
] as const;

export const outdoorShotModes = [
  { id: 'single', label: '单张精选' },
  { id: 'grid9', label: '九宫格视角' }
] as const;

export const outdoorSceneOptions = [
  { id: 'street', label: '社区街景' },
  { id: 'garden', label: '花园/公园自然光' },
  { id: 'campus', label: '小区庭院/校园门口' },
  { id: 'resort', label: '家庭度假场景' },
  { id: 'trail', label: '公园草地轻户外' }
] as const;

export const realismOptions = [
  { id: 'commercial', label: '商业真实感' },
  { id: 'natural', label: '自然抓拍感' },
  { id: 'editorial', label: '杂志大片感' },
  { id: 'ecommerce', label: '电商可用感' }
] as const;

export const retouchModes = [
  { id: 'polish', label: 'AI 精修' },
  { id: 'replace', label: '模特换图' },
  { id: 'grid9', label: '九宫格精修' },
  { id: 'local', label: '局部重绘' }
] as const;


// ---- 自 prompts/commerce.ts 迁入的共享目录数据（阶段二 commerce 清除前抢救）----
export const familyClothingCategories = [
{ id: 'thermal_set', label: '秋衣秋裤套装'},
{ id: 'summer_set', label: '夏季短袖短裤套装'},
{ id: 'single_tee', label: '单T恤'},
{ id: 'fleece_vest', label: '加绒背心'},
{ id: 'thermal_pants', label: '单秋裤'},
{ id: 'warm_pants', label: '单保暖裤'}
] as const;

export const familySizePresets = [
{ id: 'kids', label: '儿童 / 身高码 130-150', size: '130/140/150', focus: '成套穿着、得体自然、活动余量、柔软不勒'},
{ id: 'teens', label: '青少年 / 身高码 160-190', size: '160/170/175/180/185/190', focus: '身高体重对照、版型合身不紧绷、校园与居家场景'},
{ id: 'adult_core', label: '成人主力 / XL-4XL', size: 'XL/2XL/3XL/4XL', focus: '真实身材松量、腰腹余量、保暖厚薄与克重表达'},
{ id: 'adult_slim', label: '成人可选 / S-M-L', size: 'S/M/L', focus: '合身打底、叠穿不臃肿、领口袖口服帖'},
{ id: 'elder', label: '中老年 / XL-4XL', size: 'XL/2XL/3XL/4XL', focus: '穿脱便利、松紧适中、保暖与送礼（盒装）表达'}
] as const;

export const fabricOptions = [
'纯棉',
'精梳棉',
'莫代尔',
'德绒',
'发热纤维',
'羊毛/蚕丝混纺',
'加绒',
'冰丝/网眼'
] as const;

export const fabricWeightTiers = [
{ id: 'light', label: '薄款', desc: '示例档位：适合春夏或初秋打底；具体克重数值以商品填写为准'},
{ id: 'regular', label: '常规', desc: '示例档位：适合春秋与初冬；具体克重数值以商品填写为准'},
{ id: 'thick', label: '加厚', desc: '示例档位：适合深冬保暖；具体克重数值以商品填写为准'},
{ id: 'fleece', label: '加绒', desc: '示例档位：内里加绒，保暖等级更高；具体克重数值以商品填写为准'}
] as const;
