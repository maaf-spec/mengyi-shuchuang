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

export function resolveDetailPreset(presetId: string, preset?: DetailPreset): DetailPreset {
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
