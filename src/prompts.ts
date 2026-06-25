import type { Ratio } from './types';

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
  '美式复古校园',
  '城市通勤编辑',
  '户外露营机能',
  '海岛度假松弛',
  '运动机能潮拍',
  '高级极简',
  '甜酷少女陈列',
  '暗调胶片氛围',
  '电商精品静拍',
  '设计师工作室',
  '咖啡馆生活方式',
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
  { id: 'print', label: '印花特写' },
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
  { id: 'baby_onesie', label: '宝宝连体衣' },
  { id: 'baby_oblique', label: '宝宝斜襟系带连体衣' },
  { id: 'baby_bodysuit', label: '宝宝包屁衣' },
  { id: 'baby_set', label: '宝宝上衣 裤子套装' },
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
}

export const detailPresets: DetailPreset[] = [
  {
    id: 'golden_field',
    name: '优雅黄金田野风',
    overallStyle: '暖金奶油调·户外自然光·仙女长裙·诗意留白大排版',
    suitableCategories: '连衣裙·礼服·休闲长裙·度假风',
    screenCount: 8,
    colorPalette: '暖金、米白、草绿、天蓝',
    suggestedRefInfo: '上传产品正反面·面料细节·模特穿着图（户外场景）·尺码表图',
    screens: [
      { index: 1, label: '首图 — 全身户外大片', style: '阳光暖金户外风，大面积自然光，诗意田野场景', design: '品牌名+系列名在顶部居中，小号细体英文，留白充裕', copywriting: '品牌名 / 系列标题 / 短tagline 1行', layout: '全幅模特图，文字叠加在上部留白区，底部小字注', displayType: 'model', generationPrompt: 'Composite detail page. TOP: brand name + collection title in thin elegant serif font, centered, small. MAIN: Full body model in an outdoor natural field/meadow setting wearing the exact product. Warm golden sunlight, dreamy soft focus background. Generous white/sky space. Caption text: product name in Chinese thin font at bottom. Warm palette: gold, cream, soft green.' },
      { index: 2, label: '产品特写 — 面料质感', style: '极近距离面料特写，自然光斜射，展现垂感', design: '单图大占幅，一侧少量文字说明', copywriting: '面料名称 + 2-3行面料特点描述', layout: '图占2/3，文字在右侧或下方小块', displayType: 'product', generationPrompt: 'Composite detail page. LEFT 2/3: extreme macro close-up of fabric texture from the reference product, raking side light showing drape and weave. RIGHT 1/3: fabric info text block — "面料" heading, material description. Clean off-white background. Minimal typography.' },
      { index: 3, label: '多角度展示 — 两图左右', style: '简洁双图对比，左全身右细节', design: '两图均等分割，中间细线隔断，各附小标', copywriting: '两图各一个短标题', layout: '2列等宽，各占50%宽度', displayType: 'model', generationPrompt: 'Composite detail page split into TWO equal vertical halves. LEFT: full body frontal model shot in outdoor setting, same product. RIGHT: same garment from side/back angle. Thin vertical dividing line in center. Caption labels below each. Warm cream background.' },
      { index: 4, label: '设计说明 — 图文混排', style: '图文均衡，暖调背景，知性质感', design: '大图上方，产品亮点3点并排图标+描述', copywriting: '3个设计亮点：各一个中文小标题 + 2行描述', layout: '上方40%为模特腰部以上图，下方3列图标+文字', displayType: 'model', generationPrompt: 'Composite detail page. TOP 40%: waist-up editorial model photo. BOTTOM 60%: THREE feature callouts in horizontal row, each with a simple line icon + Chinese heading + 2-line description. Clean cream background, aligned grid layout.' },
      { index: 5, label: '产品信息 — 商品规格表', style: '信息化设计，简洁表格，专业可信', design: 'Section heading + 规范表格，灰边线，交替行色', copywriting: '商品信息表：货号/面料/颜色/版型/季节 各项', layout: '全文字+表格，无主体图片', displayType: 'graphic', generationPrompt: 'Composite detail page — pure information graphic. Section header "商品信息". Below: formatted specs table with rows: 货号、面料成分、颜色、版型 etc. Clean white background, minimal professional design.' },
      { index: 6, label: '尺码表 — 完整规格', style: '专业尺码对照，中性简洁', design: '完整尺码表 + 量衣示意图 + 模特参照卡', copywriting: '尺码: S/M/L/XL 对应 胸围/腰围/臀围/衣长 数值表', layout: '上半量衣示意图，下半标准尺码表', displayType: 'graphic', generationPrompt: 'Composite detail page. Section header "尺码测量". MIDDLE: full size chart table with columns 尺码(S/M/L/XL), 胸围, 腰围, 臀围, 衣长 with cm measurements. BOTTOM: model reference card. Clean white background.' },
      { index: 7, label: '模特展示 — 多场景搭配', style: '户外多场景，生活化穿搭，自然真实', design: '2-3图纵向排布，各配场景小标', copywriting: '各图下方场景描述："度假穿搭" / "日常出行"', layout: '纵向连续3图，每图下有1-2行文字', displayType: 'model', generationPrompt: 'Composite detail page — vertical sequence of 3 model photos. Each showing the same reference product from different angles in outdoor/lifestyle settings. Warm outdoor tones consistent throughout.' },
      { index: 8, label: '品牌结尾 — 品牌故事', style: '温柔叙述，品牌调性收尾，文字为主', design: '大logo居中，段落文字+一张氛围图', copywriting: '品牌理念3-4行 + 客服联系方式 + 品牌tagline', layout: '上方品牌logo，中间文字段落，下方氛围场景图', displayType: 'graphic', generationPrompt: 'Composite detail page — brand closing screen. TOP: brand name in elegant display typography centered. MIDDLE: 3 short paragraphs in small Chinese text — brand story, customer service note. BOTTOM: wide atmospheric outdoor lifestyle photograph. Warm tones, trustworthy.' }
    ]
  },
  {
    id: 'army_green_college',
    name: '军绿复古学院风',
    overallStyle: '军绿卡其·复古美式·机车学院混搭·多色款对比',
    suitableCategories: '卫衣·夹克·外套·卡其休闲',
    screenCount: 7,
    colorPalette: '军绿、卡其、薰衣草紫、米白',
    suggestedRefInfo: '上传产品多色款图·背面图·细节图·尺码面料信息图',
    screens: [
      { index: 1, label: '首图 — 多色款多人展示', style: '复古美式海报感，多人多色款，充满活力', design: '品牌名霸气居中，撞色文字，复古字体', copywriting: '品牌名 + 系列名 + 年份标识 + 口号', layout: '多模特拼贴，文字散点式叠加，版面饱满', displayType: 'model', generationPrompt: 'Composite detail page — energetic opening poster. MULTIPLE models (2-4) wearing different color variants of the reference product, dynamic collage layout. Bold brand name typography. Vintage Americana retro feeling. Saturated earthy color palette: army green, khaki, lavender, cream.' },
      { index: 2, label: '产品详情 — 图文说明', style: '复古卡通感，手写体混合，活泼排版', design: '产品特写 + 手写体英文标注 + 圆形装饰', copywriting: '产品名 + 3-4个特点标注（手写风格）', layout: '图占60%，文字标注从图片引线散出', displayType: 'product', generationPrompt: 'Composite detail page. MAIN CENTER: close-up product photo. AROUND IT: 3-4 callout labels connected by thin lines — handwritten-style text. Retro style decorative circles/stamps. Off-white paper texture background.' },
      { index: 3, label: '尺码信息 — 标准尺码表', style: '复古打字机风格，表格感强', design: '黑白灰信息表，复古打字机字体', copywriting: '尺码对照表 S/M/L 对应女士/男士/身高范围', layout: '两列信息块并排，各含一个对照表', displayType: 'graphic', generationPrompt: 'Composite detail page. LEFT COLUMN: "尺码信息" with a size chart table (columns: 尺码, 胸围, 衣长 — S/M/L rows). RIGHT COLUMN: size variant table or model reference info. Retro typewriter/vintage design feel.' },
      { index: 4, label: '面料信息 — 成分特写', style: '工艺感面料展示，文字信息详实', design: '面料质感特写 + 成分信息块 + icon图标', copywriting: '面料成分% + 洗标说明 + 产地', layout: '左侧大面料图，右侧文字信息框', displayType: 'product', generationPrompt: 'Composite detail page. LEFT HALF: macro close-up of fabric/knit texture. RIGHT HALF: fabric info card — material composition, washing instructions with icons, origin info. Retro americana style, earthy tones.' },
      { index: 5, label: '模特展示 — 全身多动态', style: '活泼多动态，街拍感，真实穿搭', design: '多图动态展示，不规则排列，青春感', copywriting: '场景标注 + Look描述短语', layout: '2-3张图不规则拼组，各带短文字', displayType: 'model', generationPrompt: 'Composite detail page. 2-3 full-body model photos in dynamic asymmetric layout — street photography style, candid poses. Same reference garment, real wearing effect. Youthful energy.' },
      { index: 6, label: '买家须知 — 三段政策', style: '信息清晰，复古排版，权威可信', design: '三段标题+内容，复古边框装饰', copywriting: '关于快递 / 关于售后 / 关于色差 各2-3行', layout: '三段纵排，各有粗体标题，细体内容，边框装饰', displayType: 'text', generationPrompt: 'Composite detail page — policy information screen. THREE sections: "关于快递" shipping text, "关于售后" return policy, "关于色差" color difference note. Each has bold Chinese heading. Retro vintage border decoration.' },
      { index: 7, label: '品牌结语 — 展示收尾', style: '复古海报结尾，品牌log特写', design: '品牌印章感logo + 氛围图', copywriting: '品牌名 + 年份 + 官方语句', layout: '大图打底，文字叠加居中，印章感排版', displayType: 'model', generationPrompt: 'Composite detail page — closing brand screen. Background: large atmospheric lifestyle photo. Centered: brand name in bold vintage display font + year. Small stamp seal element. Vintage americana poster aesthetic.' }
    ]
  },
  {
    id: 'wool_oriental_minimal',
    name: '羊毛绒感东方简雅',
    overallStyle: '橄榄深绿·暖棕简雅·质感面料·知性东方气质',
    suitableCategories: '毛衫·针织·秋冬外搭·羊绒绒衣',
    screenCount: 8,
    colorPalette: '橄榄绿、深棕、米白、暖灰',
    suggestedRefInfo: '上传产品正反面·面料成分标签图·模特穿着图·尺码表',
    screens: [
      { index: 1, label: '首图 — V领针织全身', style: '极简东方气质，自然光棚拍，留白雅致', design: '品牌名+系列名左上角，英文+中文双行', copywriting: 'Brand Name / Sweater / 产品中文名', layout: '全幅模特图，文字左上角小标', displayType: 'model', generationPrompt: 'Composite detail page opener. TOP LEFT: brand name in thin elegant bilingual typography. MAIN: full body female model on clean neutral background wearing the exact reference product. Elegant natural pose, studio lighting. Clean minimal Eastern fashion aesthetic.' },
      { index: 2, label: '产品亮点 — 图文说明三点', style: '知性排版，亮点callout', design: '大图+右侧文字框，三行亮点各一个·符号', copywriting: '产品中文名 + 3行亮点描述', layout: '左图右文，图占60%', displayType: 'model', generationPrompt: 'Composite detail page. LEFT 55%: half-body model photo. RIGHT 45%: product name heading, then 3 bullet features: "· 优质面料", "· 精工剪裁", "· 百搭款式". Off-white background.' },
      { index: 3, label: '面料特写 — 质感大图', style: '极近距离绒感特写', design: '单张超大面料特写，文字极简', copywriting: 'WOOL BLEND + 中文说明一行', layout: '全幅面料图，底部小字说明', displayType: 'product', generationPrompt: 'Composite detail page. Full-bleed macro close-up of fabric texture — extreme detail showing wool/cashmere fibers. BOTTOM OVERLAY: "WOOL BLEND" in large light-weight uppercase letters, small Chinese material description.' },
      { index: 4, label: '尺码信息 — 规格表', style: '专业尺码表，简洁清晰', design: '表格型信息，配产品推荐语', copywriting: '产品信息 / 尺码对照表 S-XL', layout: '上方产品信息栏，下方标准尺码表', displayType: 'graphic', generationPrompt: 'Composite detail page. SECTION HEADER: "产品信息". Specs block: 面料成分、颜色、版型. Full size chart table — columns: 尺码(S/M/L/XL), 胸围, 腰围, 衣长 with cm values. Clean white background.' },
      { index: 5, label: '模特多角度 — 系列展示', style: '棚拍多角度，全身+特写', design: '2-3图排列，各带角度说明文字', copywriting: '各图标注：全身/局部/背面', layout: '3图纵排或2+1 grid', displayType: 'model', generationPrompt: 'Composite detail page. THREE model photos: 1) full frontal body, 2) waist-up 3/4 turn, 3) back view. All on clean neutral studio backdrop, same reference garment. Consistent warm-grey background.' },
      { index: 6, label: '细节特写 — 领口+袖口', style: '工艺细节展示，精工感', design: '两个并排细节图，各带说明文字', copywriting: '各细节标题：V领设计 / 罗纹袖口', layout: '左右各占50%，各有标题描述', displayType: 'product', generationPrompt: 'Composite detail page split into TWO equal halves. LEFT: macro close-up of neckline/collar. Caption "V领剪裁 精致设计". RIGHT: macro close-up of cuff/hem detail, ribbing texture. Caption "罗纹收边". Thin dividing line.' },
      { index: 7, label: '搭配建议 — 穿搭示范', style: '搭配建议图文，生活化穿搭', design: '模特穿搭图+搭配说明块', copywriting: '搭配理念："温柔知性·通勤日常"', layout: '上方模特搭配图，下方搭配描述文字', displayType: 'model', generationPrompt: 'Composite detail page. UPPER 60%: full body model in styled outfit with reference product as hero piece. LOWER 40%: "搭配建议" section and outfit description. Warm elegant palette.' },
      { index: 8, label: '买家须知 — 完整政策', style: '信息页，简洁排版', design: '三段政策文字 + 品牌故事一句', copywriting: '关于品质保证 / 发货时效 / 售后服务', layout: '三段结构，各有加粗标题', displayType: 'text', generationPrompt: 'Composite detail page — buyer information. THREE policy sections: "品质保证", "发货时效", "售后服务". Each with bold heading and 2-3 line body. Bottom: small brand signature. Clean minimal design.' }
    ]
  },
  {
    id: 'sport_lingerie_tech',
    name: '内衣运动高感科技',
    overallStyle: '黑棕简洁·运动科技风·功能标注·女性美体展示',
    suitableCategories: '内衣·运动内衣·文胸·泳衣·底装',
    screenCount: 7,
    colorPalette: '深棕、哑黑、米肤色、天蓝',
    suggestedRefInfo: '上传产品多角度图·侧视结构图·标注图·颜色款式图',
    screens: [
      { index: 1, label: '首图 — 功能标注主图', style: '科技功能感，标注箭头，专业权威', design: '产品大图居中，周围多个引线标注产品功能', copywriting: '产品名 + 3-5个功能点（标注）', layout: '产品居中偏大，功能标注散布四周', displayType: 'product', generationPrompt: 'Composite detail page opener. CENTER: large clear product photo of the reference item on clean background. AROUND IT: 4-5 labeled callout annotations with thin lines: "深V聚拢设计", "防下垂支撑", "透气网面". Bold product name at top. Professional clean aesthetic.' },
      { index: 2, label: '模特展示 — 运动穿着', style: '运动活力感，动态姿势，多角度', design: '多图动态模特展示', copywriting: '产品系列名 + 穿搭场景描述', layout: '3图横排或不规则拼接', displayType: 'model', generationPrompt: 'Composite detail page. Multiple model photos (2-3) in athletic/sporty poses wearing the reference product. Different angles. Dynamic active poses. Caption labels: "运动场景" "日常穿搭". Fresh energetic palette.' },
      { index: 3, label: '科技说明 — 功能信息卡', style: '科技信息图，功能参数，图标强调', design: '图标+文字网格', copywriting: '4个功能模块：各图标+中文标题+2行说明', layout: '2x2网格布局', displayType: 'graphic', generationPrompt: 'Composite detail page — feature info grid. SECTION HEADER: "功能特点". MAIN: 2x2 grid of feature cards. Each card: simple line icon + bold Chinese heading + 2-line description. E.g. "聚拢效果", "无痕设计", "透气面料", "四向弹力". Professional tech-feel layout.' },
      { index: 4, label: '产品细节 — 结构标注图', style: '产品俯视/正视，结构标注详细', design: '产品平铺+结构线段标注', copywriting: '各部位名称：罩杯/肩带/底围/背扣等', layout: '产品居中，四周均匀分布标注文字', displayType: 'product', generationPrompt: 'Composite detail page. CENTER: flat lay of the reference product on clean white surface. LABELED CALLOUTS around it: pointing to each part (罩杯, 肩带, 底围, 背扣). Professional product specification diagram style.' },
      { index: 5, label: '颜色款式 — 多色展示', style: '多色并列，清洁简单', design: '每色一个小图，下方色名', copywriting: '每色的色名', layout: '横排多色小图，每图下方色名文字', displayType: 'product', generationPrompt: 'Composite detail page. SECTION HEADER: "颜色选择". Main: 3-4 product photos in horizontal row, each in a different color. Clean white background, identical angles. Color name label below each.' },
      { index: 6, label: '尺码规范 — 测量指南', style: '测量教程，专业清晰', design: '人体测量示意图 + 尺码对照表', copywriting: '如何测量 + 尺码表(胸围/下胸围对应杯型)', layout: '上方测量图，下方完整尺码表', displayType: 'graphic', generationPrompt: 'Composite detail page — size guide. TOP: simple body measurement diagram. MIDDLE: lingerie size chart — columns: 胸围范围, 下胸围, 杯型, 对应尺码. BOTTOM: fitting tips. Clean professional, trustworthy.' },
      { index: 7, label: '买家须知 — 完整须知', style: '专业须知，卖家信任建立', design: '三段文字+品牌收尾氛围图', copywriting: '关于产品洗护 / 关于退换货 / 联系方式', layout: '上方3段文字，下方品牌收尾图', displayType: 'text', generationPrompt: 'Composite detail page. THREE policy sections: "洗涤说明" care info, "退换须知" return policy, "关于色差" color note. Small product atmosphere photo + brand tagline at bottom.' }
    ]
  },
  {
    id: 'black_street_avant',
    name: '先锋街头全黑暗调',
    overallStyle: '全黑高对比·先锋街头·品牌标识强·多款式陈列',
    suitableCategories: '外套·夹克·裤装·先锋潮牌',
    screenCount: 7,
    colorPalette: '黑、炭灰、米白、卡其',
    suggestedRefInfo: '上传产品正面·背面·侧面图·不同色款·模特穿搭图',
    screens: [
      { index: 1, label: '首图 — 品牌海报大片', style: '全黑背景高对比先锋海报', design: '品牌名居中大字，模特单人大幅', copywriting: '品牌名 [LOGO STYLE] + 年份 + 系列名两行', layout: '全幅暗调模特图，品牌名中上区叠加', displayType: 'model', generationPrompt: 'Composite detail page, avant-garde identity opener. DARK background. MAIN: dramatic fashion model photo, reference product. Strong contrast. TOP/CENTER: brand name in LARGE bold condensed uppercase font. Below: thin collection subtitle. Bottom: small fine print. High-fashion avant-garde streetwear.' },
      { index: 2, label: '系列展示 — 多款横排', style: '多款陈列，系列感强', design: '品牌名+款式文字信息上方，下方多款陈列', copywriting: '品牌名 + 系列名 + 各款简要描述', layout: '上方品牌区，下方3-4款横排', displayType: 'model', generationPrompt: 'Composite detail page. TOP: white header with brand name + bold sans-serif "系列精选 / Collection". BELOW: 3-4 model photos in horizontal row, each wearing a different product variant. Dark-and-white contrast palette.' },
      { index: 3, label: '主款展示 — 全身大图', style: '暗调大图展示，全身专注', design: '全幅单图，minimal白字标标注款式名', copywriting: '款式名+颜色+简介一行', layout: '全幅模特大图，底部文字条', displayType: 'model', generationPrompt: 'Composite detail page. Full-bleed editorial model photograph — dramatic lighting, dark/clean background, full body wearing the exact reference product. Bottom strip: product name + color + one-line description in clean sans-serif. Minimal avant-garde aesthetic.' },
      { index: 4, label: '细节展示 — 局部特写', style: '工艺品质特写，暗调细节感', design: '2-3个细节特写，各带简洁标注', copywriting: '各细节标题：工艺/面料/五金等', layout: '2图横排，各带简短标注', displayType: 'product', generationPrompt: 'Composite detail page. TWO or THREE large macro close-up photos: 1) fabric texture/weave detail, 2) seam/zipper/hardware detail, 3) label/branding tag. Each dramatic. Caption text below each in minimal font. Dark moody aesthetic.' },
      { index: 5, label: '搭配展示 — 全套穿搭', style: '整体搭配展示，从头到脚', design: '上下全身穿搭，搭配单品标注', copywriting: '全套搭配描述 & 单品名', layout: '全身模特图，圆点+线标注各搭配单品', displayType: 'model', generationPrompt: 'Composite detail page. MAIN: full body model with reference product as hero piece. CALLOUT ANNOTATIONS: small dots with thin lines pointing to each clothing item label. Black-and-white palette, editorial street-fashion energy.' },
      { index: 6, label: '尺码+规格 — 完整表格', style: '专业信息页，黑白对比', design: '信息表格+尺码表，暗色设计', copywriting: '产品信息表 + 完整尺码表S-XL', layout: '上方产品信息，下方尺码表', displayType: 'graphic', generationPrompt: 'Composite detail page — product specification screen. "PRODUCT INFO" header. SECTION: specs (面料, 工艺, 版型, 适合季节). MAIN: full size chart table (S/M/L/XL/XXL). Bottom: model reference card. Dark-themed or clean white with black typography.' },
      { index: 7, label: '品牌结语 — 先锋收尾', style: '先锋品牌收尾', design: '品牌印章+年份+氛围大图', copywriting: '品牌官方语 + 年份 + 下一季预告', layout: '大氛围图+文字叠加，印章感排版', displayType: 'model', generationPrompt: 'Composite detail page — closing brand screen. Large atmospheric dark editorial photograph background. Centered text overlay: BRAND NAME in large bold display font + year + closing tagline. Small decorative stamp/seal element. Avant-garde premium streetwear feeling.' }
    ]
  }
];

export function getDetailPreset(presetId: string): DetailPreset {
  return detailPresets.find((item) => item.id === presetId) || detailPresets[0];
}

function resolveDetailPreset(presetId: string, preset?: DetailPreset): DetailPreset {
  return preset || getDetailPreset(presetId);
}

export const indoorShotModes = [
  { id: 'single', label: '单张精选' },
  { id: 'grid9', label: '九宫格视角' }
] as const;

export const indoorSceneOptions = [
  { id: 'studio', label: '商业影棚' },
  { id: 'apartment', label: '居家空间' },
  { id: 'showroom', label: '品牌展厅' },
  { id: 'cafe', label: '生活方式空间' },
  { id: 'kids', label: '童装室内' }
] as const;

export const outdoorShotModes = [
  { id: 'single', label: '单张精选' },
  { id: 'grid9', label: '九宫格视角' }
] as const;

export const outdoorSceneOptions = [
  { id: 'street', label: '城市街拍' },
  { id: 'garden', label: '花园自然光' },
  { id: 'campus', label: '学院通勤' },
  { id: 'resort', label: '度假海岸' },
  { id: 'trail', label: '轻户外场景' }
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

export function buildGarmentDetailPrompt(description: string): string {
  if (!description.trim()) return '';
  return `
[GARMENT DETAIL REFERENCE LOCK - HIGHEST PRIORITY]
Detail placement description: ${description.trim()}
Apply the referenced details to the exact described garment positions only. Preserve the product silhouette and category, but make trims, stitching, print, hardware, texture, pleats, lace, pockets, collar/cuff/hem details, and decorative components match the provided detail references with high fidelity.
Do not move detail positions, simplify construction, invent conflicting trims, or replace the uploaded detail design.`.trim();
}

export function buildGarmentFitPrompt(description: string): string {
  if (!description.trim()) return '';
  return `
[GARMENT FIT & SILHOUETTE CONTROL - HIGH PRIORITY]
Fit and silhouette direction: ${description.trim()}
Use this only to control wearing effect, looseness/tightness, garment length, shoulder width, waist position, hem width, drape, body proportion and movement fit.
Do not copy unrelated colors, prints, trims, logos, decorations or garment details from fit references. Product identity, fabric, pattern and construction details must still come from the main uploaded product reference.`.trim();
}

export function buildFlatlayPrompt(args: {
  mode: string;
  scene: string;
  ratio: Ratio;
  view: string;
  customPrompt: string;
  detailPrompt?: string;
  effect3d?: string;
  atmosphereMethod?: string;
  styleTags?: string[];
  lightTag?: string;
  lampTag?: string;
  gridMode?: string;
}): string {
  const bgMap: Record<string, string> = {
    studio: 'professional studio: seamless smooth light grey cyclorama wall (hex #E8E8E8), even top-down white light, zero shadows, infinity background',
    home: 'clean indoor home surface: marble tabletop or linen bed sheet, soft natural window light from left, minimal lifestyle context',
    outdoor: 'natural outdoor flat surface: textured stone, wooden deck, or linen cloth on grass, gentle even natural daylight'
  };
  const viewMap: Record<string, string> = {
    front: 'Complete front face. Full garment from collar to hem, symmetrically laid, garment facing camera, completely flat and smooth.',
    back: 'Complete back view. Garment face-down, all back panels visible, perfectly spread.',
    collar: 'EXTREME CLOSE-UP of collar/neckline area only. Maximum detail: stitching, construction, fabric weave. Fill frame.',
    cuff: 'EXTREME CLOSE-UP of cuff/sleeve-end only. Show hem finish, fold technique, thread quality. Fill frame.',
    hem: 'EXTREME CLOSE-UP of hemline only. Show edge treatment, stitching, fabric drape at bottom. Fill frame.',
    print: 'EXTREME CLOSE-UP of the print/pattern area. Show exact color accuracy, pattern repeat, line quality, motif details. Fill frame.',
    fabric: 'ULTRA-MACRO of fabric surface texture only. Show weave structure, thread count, surface finish, material quality. Fill frame.'
  };
  const extra = args.customPrompt.trim() ? `\nADDITIONAL: ${args.customPrompt.trim()}` : '';
  const detail = args.detailPrompt ? `\n\n${args.detailPrompt}` : '';
  const effect3d = args.effect3d ? `\n3D DISPLAY EFFECT: ${args.effect3d}.` : '';
  const atmosphereMethod = args.atmosphereMethod === 'flat'
    ? 'Flat-lay atmosphere method: top-down composition, natural garment drape, tasteful small props, no model.'
    : 'Hanging atmosphere method: garment naturally hanging on rack or wall, styled with coordinated props, no visible model.';
  const styleTags = args.styleTags?.length ? `\nSTYLING MOOD: ${args.styleTags.join(' / ')}.` : '';
  const lightTag = args.lightTag ? `\nLIGHT QUALITY: ${args.lightTag}.` : '';
  const lampTag = args.lampTag ? `\nLAMP SETUP: ${args.lampTag}.` : '';
  const grid = args.gridMode && args.gridMode !== 'none'
    ? `\nGRID OUTPUT: create a complete ${args.gridMode} contact sheet with consistent product identity, each panel showing a distinct angle/detail/useful ecommerce view.`
    : '';
  const styleBlock = [styleTags, lightTag, lampTag, grid].filter(Boolean).join('');

  if (args.mode === '3d') {
    return `[GARMENT 3D SHOWCASE PHOTOGRAPHY]
TECHNIQUE: Ghost mannequin / invisible body technique. Garment appears worn and dimensional but NO mannequin visible.
LOOK: Natural garment volume, realistic shoulder and sleeve shape, fabric weight and depth. Soft natural drop shadow beneath garment.
PRODUCT FIDELITY: Reproduce exact fabric texture, color, print pattern, construction details, hardware, seams, topstitching and trims from the reference.
NO human body, NO visible mannequin, NO hands.
BACKGROUND: ${bgMap[args.scene] || bgMap.studio}
QUALITY: Commercial fashion editorial photography. Ultra-sharp product details. 8K equivalent. Color-accurate for ecommerce. Aspect ratio: ${args.ratio}.${effect3d}${styleBlock}${extra}${detail}`;
  }

  if (args.mode === 'atmosphere') {
    return `[GARMENT ATMOSPHERE STILL LIFE PHOTOGRAPHY]
OBJECTIVE: Create an editorial ecommerce atmosphere shot using the uploaded garment as the hero product.
PRODUCT FIDELITY: keep exact garment color, print, fabric texture, silhouette, buttons, zippers, pockets, seams, collar, cuff and hem.
METHOD: ${atmosphereMethod}
BACKGROUND: ${bgMap[args.scene] || bgMap.home}
PROP DISCIPLINE: use only tasteful small props that match the selected mood; props must never cover key garment details.
COMPOSITION: refined commercial styling, clear product readability, enough negative space for ecommerce use.
QUALITY: high-end fashion still life photography, realistic fabric, clean depth and premium visual hierarchy. Aspect ratio: ${args.ratio}.${styleBlock}${extra}${detail}`;
  }

  if (args.mode === 'flatlay') {
    return `[PRODUCT RETOUCHING TASK - FLAT LAY PHOTOGRAPHY]
OBJECTIVE: Extract exact product from reference image. Recreate as flawless flat lay product photograph.
PRODUCT FIDELITY: strictly maintain uploaded reference: exact fabric, color, print, construction, seams, topstitching, hardware and trim details.
RETOUCHING RULES: garment must be completely flat, neat, ironed; remove all wrinkles, creases and fold shadows caused by placement; keep intentional structural pleats only.
VIEW: ${viewMap[args.view] || viewMap.front}
BACKGROUND: ${bgMap[args.scene] || bgMap.studio}
QUALITY: Shot on Hasselblad H6D-400C, 120mm macro lens, studio strobe lighting. Ultra-sharp, perfectly flat and neat e-commerce catalog grade. Aspect ratio: ${args.ratio}.${styleBlock}${extra}${detail}`;
  }

  return `[GARMENT RETOUCHING & PRECISION FLATLAY TASK]
OBJECTIVE: Retouch and precisely flatten the uploaded garment to luxury e-commerce catalog standard.
PRODUCT FIDELITY: garment shape, construction, angle and layout MUST exactly match the reference. Replicate exact weave texture, material weight, sheen, color, print motif, scale and position.
FLATTENING & ALIGNMENT: maximum flatness, professional-grade steam iron effect, remove all wrinkles, creases, fold lines and fabric bunching. Camera exactly 90-degree top-down. Garment perfectly centered and orthogonally aligned.
NO human, NO mannequin, NO hands, NO model.
BACKGROUND: ${bgMap[args.scene] || bgMap.studio}
QUALITY: Shot on Hasselblad H6D-400C, 120mm macro lens, studio strobe lighting. Ultra-sharp, perfectly flat and neat e-commerce catalog grade. Aspect ratio: ${args.ratio}.${styleBlock}${extra}${detail}`;
}

export function buildIndoorShootPrompt(args: {
  mode: string;
  scene: string;
  ratio: Ratio;
  modelProfile: string;
  realism: string;
  customPrompt: string;
  detailPrompt?: string;
  fitPrompt?: string;
}): string {
  const sceneMap: Record<string, string> = {
    studio: 'professional indoor studio, seamless backdrop, softbox key light, controlled fill light, clean commercial set',
    apartment: 'bright apartment interior, soft window light, tasteful modern home styling, realistic living-space depth',
    showroom: 'fashion brand showroom, neat racks, textured wall, premium retail atmosphere, controlled indoor lighting',
    cafe: 'quiet lifestyle cafe or bookstore interior, warm practical lights, natural casual fashion mood',
    kids: 'clean children studio or playful bedroom set, soft safe props, warm daylight, parent-friendly ecommerce tone'
  };
  const realismMap: Record<string, string> = {
    commercial: 'realistic commercial model photography, usable for ecommerce hero images',
    natural: 'natural candid feeling, relaxed body language, real camera imperfections kept subtle',
    editorial: 'fashion editorial mood, refined composition, elevated pose and styling',
    ecommerce: 'clear product-first ecommerce image, garment readability and accurate fit are highest priority'
  };
  const model = args.modelProfile.trim() || 'use a realistic fashion model suitable for the garment category; natural body proportion, believable face and hands';
  const custom = args.customPrompt.trim() ? `\nADDITIONAL DIRECTION: ${args.customPrompt.trim()}` : '';
  const detail = args.detailPrompt ? `\n\n${args.detailPrompt}` : '';
  const fit = args.fitPrompt ? `\n\n${args.fitPrompt}` : '';
  const grid = args.mode === 'grid9'
    ? '\nOUTPUT FORMAT: one single 3x3 grid contact sheet, nine different indoor poses/camera framings in separate panels, same model, same garment, consistent face/body/proportions, no text labels.'
    : '\nOUTPUT FORMAT: one complete high-end indoor fashion photograph.';

  return `[INDOOR REALISTIC FASHION SHOOT TASK]
Use the uploaded garment/product reference as the visual authority.
GARMENT CONSISTENCY: preserve exact category, color, fabric texture, print, pattern scale, silhouette, trims, buttons, zipper, stitching, collar, cuff, hem and all visible construction details.
MODEL CONTROL: ${model}
SCENE: ${sceneMap[args.scene] || sceneMap.studio}
REALISM: ${realismMap[args.realism] || realismMap.commercial}
LIGHTING: realistic indoor lighting, correct shadows, no plastic skin, no distorted hands, no extra limbs, no watermark, no platform logo.
COMPOSITION: garment fit and selling points must be clearly visible; avoid hiding key details with props, hair, hands or extreme crop.
Aspect ratio: ${args.ratio}.${grid}${custom}${fit}${detail}`;
}

export function buildOutdoorShootPrompt(args: {
  mode: string;
  scene: string;
  ratio: Ratio;
  modelProfile: string;
  realism: string;
  customPrompt: string;
  detailPrompt?: string;
  fitPrompt?: string;
}): string {
  const sceneMap: Record<string, string> = {
    street: 'modern city street, clean storefronts, sidewalk depth, natural urban fashion photography',
    garden: 'garden or park path, soft greenery, controlled natural daylight, fresh lifestyle atmosphere',
    campus: 'campus or commute environment, clean architecture, youthful daily-wear styling',
    resort: 'coastal resort walkway or beach-side street, bright relaxed vacation mood, wind controlled naturally',
    trail: 'light outdoor trail, grass/stone/wood texture, active lifestyle context, breathable natural light'
  };
  const realismMap: Record<string, string> = {
    commercial: 'commercial outdoor campaign realism, polished but believable',
    natural: 'natural street-snap feeling, relaxed movement and real-world lighting',
    editorial: 'fashion editorial outdoor story, cinematic depth and refined composition',
    ecommerce: 'product-first outdoor ecommerce image, garment details remain readable'
  };
  const model = args.modelProfile.trim() || 'use a realistic fashion model suitable for the garment category; natural body proportion, believable face and hands';
  const custom = args.customPrompt.trim() ? `\nADDITIONAL DIRECTION: ${args.customPrompt.trim()}` : '';
  const detail = args.detailPrompt ? `\n\n${args.detailPrompt}` : '';
  const fit = args.fitPrompt ? `\n\n${args.fitPrompt}` : '';
  const grid = args.mode === 'grid9'
    ? '\nOUTPUT FORMAT: one single 3x3 grid contact sheet, nine outdoor shot variations with different full-body, half-body and detail framings, same model and garment across all panels, no text labels.'
    : '\nOUTPUT FORMAT: one complete high-end outdoor fashion photograph.';

  return `[OUTDOOR FASHION LOCATION SHOOT TASK]
Use the uploaded garment/product reference as the visual authority.
GARMENT CONSISTENCY: preserve exact category, color, fabric texture, print, pattern scale, silhouette, trims, buttons, zipper, stitching, collar, cuff, hem and all visible construction details.
MODEL CONTROL: ${model}
LOCATION: ${sceneMap[args.scene] || sceneMap.street}
REALISM: ${realismMap[args.realism] || realismMap.commercial}
LIGHTING: believable outdoor light, correct ambient shadows, no over-processed HDR, no distorted hands, no extra limbs, no watermark, no platform logo.
COMPOSITION: show the garment in real wearing conditions while keeping product features clear; avoid excessive blur or crop.
Aspect ratio: ${args.ratio}.${grid}${custom}${fit}${detail}`;
}

export function buildRetouchStudioPrompt(args: {
  mode: string;
  ratio: Ratio;
  poseText: string;
  expressionText: string;
  modelProfile?: string;
  customPrompt: string;
  detailPrompt?: string;
  fitPrompt?: string;
}): string {
  const modeMap: Record<string, string> = {
    polish: 'AI commercial retouching: improve lighting, skin, fabric neatness, color accuracy and product texture while preserving the original subject and garment.',
    replace: 'model replacement / model-worn reconstruction: keep the garment design exactly, place it on a new realistic model while preserving fit logic, seams, print and fabric behavior.',
    grid9: 'nine-grid retouching: generate one 3x3 grid of nine polished commercial variations with consistent garment identity and controlled pose changes.',
    local: 'localized redraw: modify only the requested local area or issue while preserving all unrelated image regions and product details.'
  };
  const pose = args.poseText.trim() ? `\nPOSE CONTROL: ${args.poseText.trim()}` : '';
  const expression = args.expressionText.trim() ? `\nEXPRESSION CONTROL: ${args.expressionText.trim()}` : '';
  const model = args.modelProfile?.trim() ? `\nMODEL / BODY CONTROL: ${args.modelProfile.trim()}. Use this only when a model or body is visible; do not change garment identity or product construction.` : '';
  const custom = args.customPrompt.trim() ? `\nADDITIONAL DIRECTION: ${args.customPrompt.trim()}` : '';
  const detail = args.detailPrompt ? `\n\n${args.detailPrompt}` : '';
  const fit = args.fitPrompt ? `\n\n${args.fitPrompt}` : '';

  return `[RETOUCH STUDIO COMMERCIAL EDIT TASK]
TASK MODE: ${modeMap[args.mode] || modeMap.polish}
PRODUCT LOCK: uploaded garment/product is the authority. Do not change category, color, pattern, fabric texture, construction, trims, logo/print placement, buttons, zippers, pockets, collar, cuff or hem unless explicitly requested.
QUALITY: high-end fashion ecommerce retouching, clean commercial lighting, realistic body anatomy, natural hands, refined fabric drape, no watermark, no platform logo.
EDIT DISCIPLINE: remove obvious defects, wrinkles, noise, bad shadows, distorted fabric and background distractions, but keep intentional garment construction and design features.
Aspect ratio: ${args.ratio}.${model}${pose}${expression}${custom}${fit}${detail}`;
}

export function buildDesignerPrompt(args: {
  task: string;
  ratio: Ratio;
  category: string;
  modelProfile?: string;
  customPrompt: string;
  detailPrompt?: string;
  fitPrompt?: string;
}): string {
  const custom = args.customPrompt.trim() ? `\nAdditional requirements: ${args.customPrompt.trim()}` : '';
  const category = args.category.trim() || 'fashion garment';
  const modelControl = args.modelProfile?.trim()
    ? `[MODEL / WEARING CONTROL]
Preferred model or wearing presentation: ${args.modelProfile.trim()}
Use this only for model-worn concept, styling or series images. Do not inject a model into flat technical drawings, print extraction, seamless patterns or pattern-making diagrams.`
    : '';
  const canUseModelProfile = ['expand', 'series', 'inspiration', 'styling'].includes(args.task);
  const controls = [canUseModelProfile ? modelControl : '', args.fitPrompt, args.detailPrompt].filter(Boolean).join('\n\n');
  const controlBlock = controls ? `\n\n${controls}` : '';

  switch (args.task) {
    case 'series':
      return `Fashion series extension task. Reference garments are provided.
Analyze uploaded references for style DNA, color palette, fabric feeling, silhouette language, decorative elements, pattern motifs, trims, and design vocabulary.
Design a new ${category} that clearly belongs to the same series but is not a direct copy.
STRICT VISUAL MATCHING: if references are flat-lay, output flat-lay; if references show models wearing garments, output model-worn fashion. Do not mix formats.
Keep collection identity, color harmony, material feeling and design language. No text, no labels, no logo, no watermark. Aspect ratio ${args.ratio}.${custom}${controlBlock}`;
    case 'inspiration':
      return `Fashion inspiration design board task. Reference inspiration images are provided.
Extract transferable inspiration: color palette, material texture, shape silhouette, curve rhythm, motifs, structural logic, cultural mood and emotional tone.
Translate these into a NEW original ${category} fashion design instead of copying the source object.
Create a professional concept board: main area with model or product, side modules for inspiration translation, fabric/trim suggestions, color palette and styling suggestions. Use concise Chinese labels only where useful. Aspect ratio ${args.ratio}.${custom}${controlBlock}`;
    case 'styling':
      return `Fashion styling plan generation task. One garment reference is provided.
Create a complete styling outfit around the uploaded garment. The uploaded garment is the hero item and must remain recognizable.
Build a full outfit with matching pieces, shoes, bag/accessories, hair/makeup mood and background. Add clean Chinese graphic copy titled "搭配思路" in 1-2 concise lines. Aspect ratio ${args.ratio}.${custom}${controlBlock}`;
    case 'linesketch':
      return `Fashion technical flat drawing task. Reference garment provided.
STYLE: Clean black vector line drawing on pure white background. No color fill, no shading, no texture.
SHOW: seams, topstitching, darts, collar, cuffs, pockets, buttons or zippers, pleats, and all garment construction details. Front and back flat views side by side when possible. CAD-level precision. Aspect ratio ${args.ratio}.${custom}${controlBlock}`;
    case 'fabric':
      return `Fabric application design task. Apply the exact fabric style, texture, weave and color from the uploaded reference to ${category}.
Keep garment silhouette, cuts, seams, structure and proportions unchanged. Output a clean professional flat-lay image on pure white background. Aspect ratio ${args.ratio}.${custom}${controlBlock}`;
    case 'trim':
      return `Fashion trim application task. A trim or embellishment reference is provided.
Show a detailed flat garment view of ${category} with the trim applied to the most suitable position. The trim must be clearly visible, structurally correct and well integrated. Pure white background. Aspect ratio ${args.ratio}.${custom}${controlBlock}`;
    case 'extract11':
      return `Textile print extraction task. Analyze the uploaded garment image and isolate only the visible print, graphic artwork, text, embroidery motif, patch motif, or decorative pattern. Remove garment body, seams, folds, shadows, background and all non-print content. Rebuild the extracted artwork as a clean standalone design asset on pure white #FFFFFF background. Preserve motif shapes, stroke details, colors, spacing and composition.${custom}${controlBlock}`;
    case 'extract4way':
      return `Seamless repeat pattern task. Reference image provided. Extract the style and color language, then generate a seamless four-way repeat textile pattern. All four edges must tile perfectly with zero visible seams. Aspect ratio 1:1.${custom}${controlBlock}`;
    case 'patternmaking':
      return `[PROFESSIONAL GARMENT PATTERN MAKING DIAGRAM TASK]
Analyze the garment structure, silhouette, style points and construction logic, then generate a professional pattern-making diagram.
Pure white background. Pattern pieces drawn with clean thin black technical lines. Show seam lines, cutting lines with seam allowance, darts, pleats, tucks, notches and grain lines. Use clear Chinese labels for each piece. Keep output highly consistent with uploaded design reference. Aspect ratio ${args.ratio}.${custom}${controlBlock}`;
    default:
      return `Fashion bestseller extension task. Reference garment provided. Maintain about 85% similarity to the original garment and introduce only small creative variations in collar, cuff, pocket, placket, hem or button treatment. White background, clean flat lay, professional fashion design quality. Aspect ratio ${args.ratio}.${custom}${controlBlock}`;
  }
}

export function buildDesigner2Prompt(args: {
  ratio: Ratio;
  similarity: string;
  style: string;
  customStyle: string;
  fabric: string;
  fabricWeight: string;
  patternVariant: string;
  customPattern: string;
  customPrompt: string;
}): string {
  const custom = args.customPrompt.trim() ? `\nAdditional requirements: ${args.customPrompt.trim()}` : '';
  
  const styleMap: Record<string, string> = {
    baby_onesie: 'baby onesie / romper, full body coverage, snap closures at crotch, long sleeves',
    baby_oblique: 'baby oblique opening onesie with tie closure, traditional Chinese style, wrap front design',
    baby_bodysuit: 'baby bodysuit / onesie, short or long sleeves, snap crotch, envelope neckline',
    baby_set: 'baby two-piece set: top and pants, coordinated matching design',
    custom: args.customStyle.trim() || 'baby garment'
  };
  
  const patternMap: Record<string, string> = {
    no_pattern: 'no pattern, solid color only',
    cute_cartoon: 'cute cartoon characters, playful and fun designs',
    animal: 'animal prints and motifs, like bears, rabbits, elephants',
    floral: 'floral patterns, small flowers, delicate botanical designs',
    geometric: 'geometric patterns, circles, triangles, stripes',
    letter: 'letter/alphabet patterns, cute typography',
    striped: 'striped patterns, horizontal or vertical stripes',
    polka_dot: 'polka dot patterns, small or large dots',
    custom_pattern: args.customPattern.trim() || 'custom pattern design'
  };
  
  const similarityPercent = args.similarity.trim() || '85';
  const styleDesc = styleMap[args.style] || styleMap.custom;
  const patternDesc = patternMap[args.patternVariant] || patternMap.custom_pattern;
  const fabricDesc = args.fabric.trim() ? `Fabric: ${args.fabric.trim()}` : '';
  const weightDesc = args.fabricWeight.trim() ? `, Fabric weight: ${args.fabricWeight.trim()}g/m²` : '';
  
  return `[BABY GARMENT DESIGN TASK]
Design a baby garment based on the uploaded reference image.

GARMENT STYLE: ${styleDesc}
${fabricDesc}${weightDesc}
SIMILARITY CONTROL: Maintain approximately ${similarityPercent}% similarity to the original garment design. Introduce creative variations in the remaining ${100 - Number(similarityPercent)}% of details.
PATTERN VARIATION: ${patternDesc}

REFERENCE GUIDELINES:
- Carefully analyze the uploaded reference image for design elements
- Keep key design features that define the original garment
- Introduce creative changes in areas like collar, cuffs, pockets, placket, hem, or decorative elements
- Maintain the overall silhouette and fit of the reference
- Ensure the design is age-appropriate for babies (0-3 years)
- Use soft, gentle colors suitable for baby clothing

OUTPUT REQUIREMENTS:
- Clean professional flat-lay or product photography style
- White or soft neutral background
- High-end baby fashion quality
- No text, no labels, no logo, no watermark
- Aspect ratio ${args.ratio}
${custom}`;
}

export function buildPosterPrompt(args: {
  mode: string;
  ratio: Ratio;
  customPrompt: string;
  holiday?: string;
  language?: string;
  sellingPoints?: string;
}): string {
  const custom = args.customPrompt.trim() ? `\nAdditional requirements: ${args.customPrompt.trim()}` : '';
  const points = (args.sellingPoints || '').trim() ? `\nSelling points to highlight: ${(args.sellingPoints || '').trim()}` : '';
  const langRule = args.language === 'English' 
    ? 'English text only' 
    : args.language === 'Chinese primary + English subtitle'
    ? 'Chinese text with English subtitles'
    : 'Chinese text';
  
  if (args.mode === 'clone') {
    return `You are a world-class fashion brand creative director. Recreate and enhance the reference poster design.
Analyze reference poster visual DNA: layout structure, grid system, color palette, typography hierarchy, design motifs, decorative elements and mood.
Integrate uploaded product image(s) into this recreated design. Preserve layout, composition and visual hierarchy from reference, but write new contextual fashion copy. Language: ${langRule}.${points} Professional poster quality. Aspect ratio ${args.ratio}.${custom}`;
  }
  if (args.mode === 'window') {
    return `[PHYSICAL RETAIL WINDOW DISPLAY DESIGN TASK]
Design an atmospheric and festive physical store window display for: ${args.holiday || 'seasonal campaign'}.
Use real purchasable props, professional visual merchandising composition, clear focal point, layered depth, curated holiday color palette and realistic lighting. If product reference provided, showcase it prominently. ${points} Include holiday-appropriate signs inside the scene. ${langRule} on signage. Photorealistic frontal or bird's-eye complete window display. Aspect ratio ${args.ratio}.${custom}`;
  }
  return `[FASHION COMMERCIAL MAIN IMAGE DESIGN TASK]
Create a professional fashion main image using the uploaded product image(s) as the visual authority.
Product must remain recognizable and consistent. Build a professional composition with clean grid, premium typography, strong visual hierarchy, cinematic lighting, high-end background and elegant commercial aesthetic. ${points} ${langRule} for all text elements. The result must not look like amateur collage. Aspect ratio ${args.ratio}.${custom}`;
}

export function buildDetailPagePrompt(args: {
  styleName: string;
  styleDesc: string;
  ratio: Ratio;
  screenIndex: number;
  totalScreens: number;
  customPrompt: string;
  language: string;
}): string {
  const roles = [
    'Hero banner: full-bleed editorial product/model photo with large headline and tagline overlay.',
    'Style introduction: product story, design concept and three feature points.',
    'Product highlights: macro detail close-ups, callout boxes and feature annotations.',
    'Size/spec guide: clean size table, measurement card and care instruction icons.',
    'Outfit pairing: editorial styling scene, LOOK tag, product item callouts and color swatches.',
    'Brand footer: atmospheric lifestyle photo plus brand story typography block.'
  ];
  const custom = args.customPrompt.trim() ? `\nAdditional requirements: ${args.customPrompt.trim()}` : '';
  return `[CRITICAL PRODUCT CONSISTENCY] The product/garment MUST be 100% identical to the reference image in all details: color, pattern, silhouette, fabric texture and cut.

[TASK] Generate a complete professional Taobao/Tmall ecommerce detail page screen: composite graphic design image with layout, typography, design elements and copy text. It must look like a real Chinese ecommerce detail page, not a plain product photo.

VISUAL STYLE SYSTEM: ${args.styleName}
Style essence: ${args.styleDesc}
Screen ${args.screenIndex + 1} of ${args.totalScreens}. Role: ${roles[args.screenIndex % roles.length]}
LANGUAGE: ${args.language}
QUALITY: aspect ratio ${args.ratio}; include real typographic text elements, clear grid system, professional ecommerce quality, no watermark, no platform logo.${custom}`;
}

export function buildDetailPresetSlidePrompt(args: {
  presetId: string;
  preset?: DetailPreset;
  screenIndex: number;
  ratio: Ratio;
  customPrompt: string;
  language: string;
}): string {
  const preset = resolveDetailPreset(args.presetId, args.preset);
  const screen = preset.screens[args.screenIndex] || preset.screens[0];
  const custom = args.customPrompt.trim() ? `\nAdditional requirements: ${args.customPrompt.trim()}` : '';
  return `
[DETAIL PAGE TEMPLATE GENERATION TASK]
Create one complete ecommerce detail page screen in ${args.language} with aspect ratio ${args.ratio}.

Preset name: ${preset.name}
Overall style: ${preset.overallStyle}
Suitable categories: ${preset.suitableCategories}
Color palette: ${preset.colorPalette}
Reference materials expected: ${preset.suggestedRefInfo}

Screen ${screen.index} / ${preset.screenCount}: ${screen.label}
- Style: ${screen.style}
- Design: ${screen.design}
- Copywriting: ${screen.copywriting}
- Layout: ${screen.layout}
- Display type: ${screen.displayType}

Base visual prompt:
${screen.generationPrompt}

Hard rules:
- The product/garment must stay identical to the uploaded reference.
- Output should look like a real Chinese ecommerce detail page, not a plain product photo.
- Use professional layout, readable text, strong hierarchy and commercial conversion quality.
- No login, cloud backend, membership, recharge, order, machine-code binding, admin panel or update authorization content.
- No watermark, no platform logo, no unreadable filler text.
${custom}
`.trim();
}

export function buildDetailPresetDeckBrief(args: {
  presetId: string;
  preset?: DetailPreset;
  ratio: Ratio;
  pageCount: number;
  customPrompt: string;
}): string {
  const preset = resolveDetailPreset(args.presetId, args.preset);
  const custom = args.customPrompt.trim() ? `\n补充要求：${args.customPrompt.trim()}` : '';
  return `
你是服装详情页设计总监，请基于本地详情页预设输出一份页面生产说明。
预设名称：${preset.name}
整体风格：${preset.overallStyle}
适用品类：${preset.suitableCategories}
色彩系统：${preset.colorPalette}
建议参考素材：${preset.suggestedRefInfo}
输出比例：${args.ratio}
计划页数：${args.pageCount}

请输出：
1. 详情页总主题
2. 页面结构
3. 核心卖点顺序
4. ${Math.max(1, args.pageCount)} 页页面清单，每页写“页面目标 + 关键文案 + 生成注意事项”
5. 需要补充的参考图
6. 风险检查清单
要求：只输出业务详情页内容，不要输出云端后台、会员、余额、订单、机器码或管理后台流程。${custom}
`.trim();
}

export function buildDetailLongImageAnalysisPrompt(): string {
  return `
You are an expert e-commerce visual designer and fashion detail-page template analyst.
Analyze the provided long detail page image slices from top to bottom and extract a reusable business template as strict JSON.

Return this exact JSON object shape:
{
  "name": "A short creative Chinese template name",
  "overallStyle": "Overall visual style in Chinese, 30-60 characters",
  "suitableCategories": "Suitable product categories in Chinese",
  "colorPalette": "Main palette in Chinese",
  "suggestedRefInfo": "Reference materials the user should provide in Chinese",
  "screenCount": 8,
  "screens": [
    {
      "index": 1,
      "label": "Short Chinese page label, e.g. 首图 — 品牌主视觉",
      "style": "Visual style of this screen",
      "design": "Layout, typography, colors, ornaments and visual hierarchy",
      "copywriting": "Copy structure and text placement",
      "layout": "Spatial layout description",
      "displayType": "one of: model | product | text | graphic",
      "generationPrompt": "English prompt for image generation. Start with 'Composite detail page.' and describe layout, text zones, product placement, style and composition precisely."
    }
  ]
}

Rules:
- Analyze each visible screen/section top to bottom; do not invent cloud backend, login, membership, balance, order, machine-code or admin features.
- generationPrompt must be English and production-ready for recreating this template with a new fashion product.
- Keep product replacement logic explicit: a new uploaded product should replace the original product while preserving the template layout.
- displayType must be one of: model, product, text, graphic.
- Return ONLY valid JSON. No markdown, no comments, no trailing explanation.
`.trim();
}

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
    summary: '前三秒抓点，强调上身真实、场景代入和轻转化。',
    mode: 'social',
    ratio: '9:16',
    duration: 15,
    hook: '首帧直接给出最能刺激点击的效果点和穿着结果。',
    structure: '开场钩子 -> 核心卖点 -> 细节特写 -> 场景延展 -> 轻 CTA 收束。',
    camera: '快速推近、手持跟拍、局部特写、轻转场切镜。',
    copy: '适合显瘦、百搭、质感、通勤、拍照出片等高频种草表达。',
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
    copy: '围绕面料、版型、工艺、穿搭价值组织字幕和画面。',
    storyboard: '建议 4-5 格分镜，以广告片节奏表达商业质感。',
    video: '更接近品牌广告片，适合投放、首页和活动主视觉。'
  },
  {
    id: 'lookbook_series',
    label: '系列穿搭',
    title: 'Lookbook 系列短片',
    summary: '连续展示同一系列的不同搭配和风格变化。',
    mode: 'lookbook',
    ratio: '16:9',
    duration: 12,
    hook: '通过造型切换建立系列感和完整搭配逻辑。',
    structure: '封面 look -> look 1 -> look 2 -> look 3 -> 收束。',
    camera: '全身定机位、走动转身、镜头跟随、细节穿插。',
    copy: '字幕突出整套穿搭、上下装搭配和季节场景。',
    storyboard: '建议 5 格左右，重点是造型节奏而不是强硬广告语。',
    video: '保持统一调性，强调搭配逻辑和风格完整度。'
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
    summary: '真实户外光线下的穿着和生活方式感。',
    mode: 'social',
    ratio: '9:16',
    duration: 15,
    hook: '自然环境中的第一印象先建立氛围。',
    structure: '环境进入 -> 上身行走 -> 细节点 -> 场景转化 -> 收尾。',
    camera: '跟拍、侧逆光、步行穿行、环境切镜。',
    copy: '适合通勤、度假、周末、出游等生活方式表达。',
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
你是服装短视频的分镜导演，请基于参考图和下面的案例生成一张可直接给视频模型使用的故事板图片。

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
Use the uploaded storyboard image as the exact visual plan. Generate a polished fashion commercial video with smooth camera movement, product consistency, premium lighting, cinematic pacing, and no distorted text or watermark.

Case: ${selectedCase.title}
Case summary: ${selectedCase.summary}
Mode: ${modeLabel}
Target duration: ${formatVideoDuration(duration)}
Camera language: ${selectedCase.camera}
Editing rhythm: ${selectedCase.video}
Commercial focus: ${selectedCase.copy}

Keep the storyboard composition, shot order, subject identity and commercial intent consistent throughout the full video.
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
你是服装短视频导演和电商内容拆解专家。请基于上传的视频抽帧图片，按时间顺序分析这条短视频的可复用业务结构。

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
你是服装短视频商品替换和复刻执行导演。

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
    id: 'boho_minimal',
    name: '极简波西米亚',
    overallStyle: '米色暖棕、波西米亚、大地色系、自然简约、生活方式视觉',
    suitableCategories: '连衣裙、外套、配饰、生活方式品牌、女装春夏',
    screenCount: 12,
    colorPalette: '米白、暖棕、焦糖、橄榄绿、深棕',
    suggestedRefInfo: '品牌主视觉、产品系列图、模特外景图、灵感情绪板',
    screens: [
      { index: 1, label: '封面 - 品牌主视觉', style: '大气首图，品牌调性强烈，留白优雅', design: '大标题居中，子标题小号，简洁大气', copywriting: '品牌名 + 季节系列名 + 年份 + 一句核心理念', layout: '全幅背景图，文字叠加居中', displayType: 'model', generationPrompt: 'Editorial fashion brand overview slide. Warm earthy tones: cream, brown, tan. Main: full-bleed lifestyle/model photograph, bohemian outdoor aesthetic, natural light. Overlaid text: brand name large centered, collection season small subtitle. Minimal premium typography. Aspect 16:9.' },
      { index: 2, label: '流行趋势 - 大盘分析', style: '数据可视化，信息图表，专业感', design: '趋势图 + 文字分析，色彩饱和度中等', copywriting: '2025 流行趋势分析：波西米亚复兴、大地色回归、手工质感', layout: '左侧趋势图表，右侧文字分析', displayType: 'graphic', generationPrompt: 'Fashion trend analysis slide. Bohemian minimalist aesthetic. LEFT: simple trend direction infographic/chart. RIGHT: trend text analysis in Chinese. Heading: 2025趋势: 极简波西米亚. Include 3-4 bullet points. Earth tone palette, clean typography. Aspect 16:9.' },
      { index: 3, label: '品牌定位 - 核心理念', style: '品牌故事性，情感共鸣，文字为主', design: '一句核心话 + 3 段品牌价值观', copywriting: '品牌核心理念 + 目标消费者画像 + 设计哲学', layout: '上方大号核心话，下方三栏价值观卡片', displayType: 'graphic', generationPrompt: 'Brand positioning slide. TOP: large quotation mark plus Chinese brand philosophy statement. BELOW: 3-column value cards, each with simple icon, heading and two-line description. Earth tones, clean design, premium presentation. Aspect 16:9.' },
      { index: 4, label: '色彩企划 - 主色调板', style: '色彩系统可视化，时尚感强', design: '主色板色块 + 配色说明', copywriting: '主色调命名：奶白、焦糖、橄榄、深棕 + 使用说明', layout: '色块横排，各带色名和色彩说明', displayType: 'graphic', generationPrompt: 'Color palette planning slide. 5-6 color swatches in horizontal or brick layout: cream/off-white, warm tan, caramel brown, olive green, dark brown. Each swatch labeled with Chinese color name plus usage note. Elegant minimal presentation. Aspect 16:9.' },
      { index: 5, label: '面料企划 - 材质说明', style: '面料实物感，质感强调', design: '面料实物图 + 材质名 + 特点描述', copywriting: '主要面料：亚麻、棉麻混纺、手工编织，各自特点', layout: '3-4 个面料图卡横排，各带说明文字', displayType: 'graphic', generationPrompt: 'Fabric planning slide. 3-4 fabric texture close-up photos in clean grid. Under each: fabric name in Chinese plus key characteristics. Linen, cotton-linen blend, hand-woven textures. Natural tactile feeling, earth tone palette. Aspect 16:9.' },
      { index: 6, label: '款式企划 - 上装系列', style: '产品展示清晰，正视图标准', design: '白底产品图，款式名 + 核心描述', copywriting: '3-4 款上装展示，各带简短描述', layout: '3 列产品图网格，各带款式名称标注', displayType: 'product', generationPrompt: 'Product lineup slide for tops collection. White or cream background. 3-4 top garment photos in clean grid layout, same reference product style. Under each: Chinese product name plus brief description. Professional product catalog aesthetic. Aspect 16:9.' },
      { index: 7, label: '款式企划 - 下装系列', style: '产品展示清晰，正视图标准', design: '白底产品图，款式名 + 核心描述', copywriting: '3-4 款下装展示，各带简短描述', layout: '3 列产品图网格，各带款式名称标注', displayType: 'product', generationPrompt: 'Product lineup slide for bottoms and skirts collection. White or cream background. 3-4 bottom garment photos in clean grid. Under each: Chinese product name. Earth tones consistent with the brand. Aspect 16:9.' },
      { index: 8, label: '搭配企划 - Look 展示', style: '穿搭情景化，生活方式感', design: '模特穿搭实拍，情景化场景', copywriting: 'Look 1 / Look 2 / Look 3 搭配方案说明', layout: '3 张 Look 图并排，各带搭配单品说明', displayType: 'model', generationPrompt: 'Complete looks slide. Three model outfits side by side, each showing a complete styled look with the reference product as centrepiece. Bohemian outdoor settings, warm natural light. Caption under each: Look 1 plus styling notes in Chinese. Aspect 16:9.' },
      { index: 9, label: '视觉灵感 - 情绪板', style: '创意拼贴，灵感氛围感强', design: '多张灵感图拼贴，氛围统一', copywriting: '视觉灵感来源：自然、旅行、手工艺', layout: '6-9 张图片拼贴网格，密度适中', displayType: 'graphic', generationPrompt: 'Mood board slide. 6-9 image collage: desert landscape, natural textiles, bohemian jewelry, earthy pottery, outdoor lifestyle photography. All warm earth tones, consistent aesthetic. Organic collage layout. Aspect 16:9.' },
      { index: 10, label: '渠道策略 - 销售规划', style: '商业数据感，专业可信', design: '渠道图标 + 销售比例说明', copywriting: '主要销售渠道：天猫、淘宝、小红书、私域占比', layout: '饼图或条形图 + 各渠道说明文字', displayType: 'graphic', generationPrompt: 'Sales channel strategy slide. Simple pie chart or bar chart showing channel distribution: 天猫旗舰店, 淘宝, 小红书, 私域微信. Each channel with percentage and brief strategy note. Earth tone chart colors, clean professional layout. Aspect 16:9.' },
      { index: 11, label: '营销策略 - 推广计划', style: '营销创意，分层策略', design: '阶段时间线 + 策略说明', copywriting: '新品发布、KOL 合作、节日大促、复购维护计划', layout: '时间线横轴，各阶段策略标注', displayType: 'graphic', generationPrompt: 'Marketing strategy slide. Horizontal timeline showing campaign phases: 新品发布期, KOL种草期, 大促爆发期, 复购维护期. Each phase with key tactics noted. Minimal clean design, warm colors. Aspect 16:9.' },
      { index: 12, label: '总结 - 品牌收尾', style: '品牌感强收尾，有力量感', design: '核心信息重申，品牌视觉再现', copywriting: '核心卖点 3 条总结 + 品牌愿景一句话', layout: '大背景图，品牌核心信息叠加', displayType: 'model', generationPrompt: 'Closing summary slide. Large full-bleed brand lifestyle photograph with warm bohemian outdoor scene and model/product. Overlay: three key selling points in Chinese, large brand tagline. Professional grand finale feeling, earth tones. Aspect 16:9.' }
    ]
  },
  {
    id: 'urban_commute',
    name: '都市通勤轻奢',
    overallStyle: '冷静灰白、城市建筑、利落线条、通勤女装、轻奢商务感',
    suitableCategories: '西装、衬衫、半裙、风衣、通勤套装、职业女装',
    screenCount: 10,
    colorPalette: '雾灰、象牙白、深海军蓝、银灰、黑色',
    suggestedRefInfo: '通勤场景、产品正反面、面料细节、品牌调性参考',
    screens: [
      { index: 1, label: '封面 - 都市主视觉', style: '冷静高级，建筑线条强', design: '全幅城市背景，居中品牌标题', copywriting: '品牌名 + 都市通勤系列 + 核心主张', layout: '模特全身图与建筑纵深结合', displayType: 'model', generationPrompt: 'Urban commute fashion planning cover slide. Full-bleed city architecture background, realistic model wearing refined commute outfit. Large centered Chinese title, small collection subtitle. Cool grey, ivory white, navy and black palette. Premium business fashion mood. Aspect 16:9.' },
      { index: 2, label: '人群洞察 - 通勤女性', style: '理性数据，简洁信息', design: '用户画像卡片 + 场景图标', copywriting: '核心人群、穿着场景、购买动机', layout: '三栏用户画像 + 底部关键词', displayType: 'graphic', generationPrompt: 'Target consumer insight slide for urban professional women. Three clean persona cards with Chinese headings, small icons and short copy. Minimal grid, cool neutral palette, refined typography. Aspect 16:9.' },
      { index: 3, label: '趋势方向 - 利落廓形', style: '趋势板，结构感强', design: '廓形示意 + 趋势关键词', copywriting: '利落肩线、窄长比例、轻量层次', layout: '左侧服装廓形图，右侧趋势说明', displayType: 'graphic', generationPrompt: 'Trend direction slide: sharp tailoring and clean commute silhouettes. Left side: silhouette sketches or product photos. Right side: Chinese trend keywords and short analysis. Cool grey palette, precise grid. Aspect 16:9.' },
      { index: 4, label: '色彩系统 - 冷静中性色', style: '高级色卡，商务感', design: '大色块 + 使用场景说明', copywriting: '主色、辅助色、点缀色与使用比例', layout: '横向色卡 + 场景说明', displayType: 'graphic', generationPrompt: 'Color system slide for premium commute fashion. Large horizontal swatches: fog grey, ivory, navy, silver grey, black. Each with Chinese label and usage ratio. Elegant business presentation. Aspect 16:9.' },
      { index: 5, label: '核心单品 - 西装外套', style: '产品主推，轮廓清晰', design: '白底产品图 + 细节标注', copywriting: '肩线、腰线、面料、通勤场景', layout: '产品大图 + 右侧卖点标注', displayType: 'product', generationPrompt: 'Core product slide: tailored blazer. Large clean product photo on white/grey background, right side with Chinese feature callouts for shoulder line, waist shaping, fabric texture and commute usage. Aspect 16:9.' },
      { index: 6, label: '搭配组合 - 一衣多穿', style: '实用搭配，转化导向', design: '3 套搭配并列', copywriting: '会议、通勤、周末轻商务', layout: '三列 look 展示 + 搭配说明', displayType: 'model', generationPrompt: 'Styling combination slide. Three model looks side by side: meeting, commute, weekend smart casual. Same product series language, cool city background, Chinese captions under each look. Aspect 16:9.' },
      { index: 7, label: '面料企划 - 舒适挺括', style: '材质理性，品质感', design: '面料特写 + 性能说明', copywriting: '垂感、抗皱、亲肤、易打理', layout: '面料细节图卡 + 文字说明', displayType: 'graphic', generationPrompt: 'Fabric planning slide for commute wear. Close-up fabric texture cards with Chinese notes: drape, wrinkle resistance, skin-friendly touch, easy care. Cool neutral professional layout. Aspect 16:9.' },
      { index: 8, label: '视觉拍摄 - 城市场景', style: '外景实拍，真实高级', design: '场景照片 + 镜头规范', copywriting: '办公楼、街区、咖啡、地铁口', layout: '场景网格 + 拍摄说明', displayType: 'graphic', generationPrompt: 'Visual shooting direction slide. Grid of city scene references: office building, clean street, cafe, subway entrance. Chinese notes for lighting, framing and model pose. Premium urban fashion mood. Aspect 16:9.' },
      { index: 9, label: '内容节奏 - 上新推广', style: '营销日历，执行感强', design: '时间轴 + 渠道动作', copywriting: '预热、首发、种草、复购', layout: '横向时间轴 + 渠道标签', displayType: 'graphic', generationPrompt: 'Launch content calendar slide. Horizontal timeline with phases: 预热, 首发, 种草, 复购. Include channel labels: 小红书, 抖音, 天猫, 私域. Clean business presentation, cool neutral colors. Aspect 16:9.' },
      { index: 10, label: '总结 - 系列价值', style: '收束清晰，品牌感', design: '主视觉 + 三条价值总结', copywriting: '利落、舒适、高级、可持续复购', layout: '左侧主视觉，右侧总结', displayType: 'model', generationPrompt: 'Closing slide for urban commute collection. Left: polished model image in city setting. Right: three Chinese value statements with clean typography. Premium understated business fashion mood. Aspect 16:9.' }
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
  const base = `你是资深服装电商商品策划和视觉分析师。请基于上传的商品/模特/细节图片进行判断，不要编造图片中看不到的事实。
输出语言：简体中文。
适用平台：${platform}。
表达风格：${tone}。
请优先描述可从图片中观察到的版型、面料观感、颜色、工艺、细节、穿搭场景和目标人群。`;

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
  const audience = args.audience.trim() || '目标消费人群';
  const tone = args.tone.trim() || '真实、有画面感、有转化力';
  const custom = args.customPrompt.trim() ? `\n补充要求：${args.customPrompt.trim()}` : '';
  const base = `你是资深服装品牌内容运营和新媒体策划。请基于上传的商品图、模特图或细节图，提取真实可见的信息，生成可直接进入内容生产的方案。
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
  const brand = args.brandPositioning.trim() || '中端服装品牌/电商店铺';
  const season = args.season.trim() || '当前上新周期';
  const budget = args.budget.trim() || '轻量拍摄与快速上新预算';
  const custom = args.customPrompt.trim() ? `\n补充业务背景：${args.customPrompt.trim()}` : '';
  const base = `你是服装品牌商品企划和视觉企划负责人。请结合上传参考图和业务背景，输出可执行的企划方案。
品牌/店铺定位：${brand}
季节/周期：${season}
资源约束：${budget}
原则：优先给出能落地的商品、视觉、拍摄和内容生产安排；不要加入会员、后台、充值、机器码等平台系统内容。`;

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
  const brand = args.brandPositioning.trim() || '中端服装品牌/电商店铺';
  const season = args.season.trim() || '当前上新周期';
  const budget = args.budget.trim() || '轻量拍摄与快速上新预算';
  const custom = args.customPrompt.trim() ? `\n补充业务背景：${args.customPrompt.trim()}` : '';

  return `
[FASHION PLANNING SLIDE GENERATION TASK]
Generate one complete 16:9 fashion planning PPT slide image in Simplified Chinese.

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
- Do not include login, cloud backend, membership, balance, recharge, order, machine-code binding, admin panel or update authorization content.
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
  const brand = args.brandPositioning.trim() || '中端服装品牌/电商店铺';
  const season = args.season.trim() || '当前上新周期';
  const budget = args.budget.trim() || '轻量拍摄与快速上新预算';
  const custom = args.customPrompt.trim() ? `\n补充业务背景：${args.customPrompt.trim()}` : '';
  return `
你是服装企划总监，请基于本地企划预设输出一份可执行的企划页生产说明。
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
要求：只输出业务企划内容，不要输出云端后台、会员、余额、订单、机器码或管理后台流程。${custom}
`.trim();
}

export function buildThinkingBrainPrompt(args: {
  task: string;
  objective: string;
  customPrompt: string;
}): string {
  const objective = args.objective.trim() || '分析参考素材并拆解可执行的视觉生产思路';
  const custom = args.customPrompt.trim() ? `\n补充信息：${args.customPrompt.trim()}` : '';
  const base = `你是服装视觉项目的思维分析助手。目标：${objective}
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
  const base = `你是元域工作台的本地业务编排助手。项目：${project}
请把上传素材、业务目标和当前生产模块整理成可执行看板。不要输出云端后台、会员、余额、机器码、订单或管理员流程。`;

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
  { id: '2-4y', label: '2-4岁 / 90-110cm', size: '90/100/110', focus: '幼儿园通勤、运动余量、可机洗耐穿' }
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

export function buildRefClothesSwapPrompt(args: {
  refStrength: string;
  clothesStrictness: string;
  customPrompt: string;
}): string {
  const basePrompt = `You are a professional e-commerce image editor specializing in clothing replacement and fashion photography. Your task is to replace the clothing in the reference image with the product clothing while maintaining the original composition, pose, scene, and atmosphere.

【Core Requirements】
- Only reference the composition, pose, scene, and atmosphere from the reference image
- Replace the clothing with the product clothing from the second image
- Do NOT copy any brand names, text, logos, or unique patterns from the original image
- Preserve the shooting angle and commercial feel of the reference image
- If the product image is a flatlay, accurately reproduce the clothing's silhouette, color, materials, and prints
- Output must look like a real e-commerce product photo, not a simple collage

【Technical Specifications】
- Reference strength: ${args.refStrength} - how closely to follow the reference image's composition and atmosphere
- Clothing strictness: ${args.clothesStrictness} - how strictly to adhere to the product clothing's design
- Maintain professional lighting and shadows consistent with the reference image
- Ensure proper fabric texture and material representation
- Keep natural body proportions and realistic clothing drape

【Quality Standards】
- High-resolution, professional e-commerce quality
- Natural lighting and shadows
- Accurate color reproduction
- Clean background matching the reference style
- No visible artifacts or unnatural transitions

${args.customPrompt ? `【Additional Instructions】\n${args.customPrompt}` : ''}

Generate a high-quality e-commerce clothing image that seamlessly integrates the product clothing into the reference scene.`;

  return basePrompt;
}
