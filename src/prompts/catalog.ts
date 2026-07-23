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
  '美式复古童趣',
  '宝宝出行编辑',
  '户外露营机能',
  '海岛度假松弛',
  '运动机能潮拍',
  '高级极简',
  '糖果童趣陈列',
  '暗调胶片氛围',
  '电商精品静拍',
  '设计师工作室',
  '亲子空间生活方式',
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
    name: '宝宝暖金田野风',
    overallStyle: '暖金奶油调·户外自然光·宝宝安全草地·诗意留白大排版',
    suitableCategories: '连体衣·爬服·宝宝裙装·轻薄外套·亲子出行',
    screenCount: 8,
    colorPalette: '暖金、米白、草绿、天蓝',
    suggestedRefInfo: '上传产品正反面·面料细节·符合月龄的宝宝穿着图·月龄尺码表图',
    screens: [
      { index: 1, label: '首图 — 宝宝户外主视觉', style: '阳光暖金户外风，大面积自然光，安全草地场景', design: '品牌名+系列名在顶部居中，小号细体英文，留白充裕', copywriting: '品牌名 / 宝宝成长系列 / 短tagline 1行', layout: '全幅宝宝图，文字叠加在上部留白区，底部小字注', displayType: 'model', generationPrompt: 'Composite detail page. TOP: baby apparel brand and collection title in thin elegant typography. MAIN: age-appropriate 0-3 baby or toddler in a safe flat meadow setting wearing the exact product. Warm golden sunlight, soft background and natural child posture. No adult styling or unsafe props.' },
      { index: 2, label: '产品特写 — 面料质感', style: '极近距离面料特写，自然光斜射，展现垂感', design: '单图大占幅，一侧少量文字说明', copywriting: '面料名称 + 2-3行面料特点描述', layout: '图占2/3，文字在右侧或下方小块', displayType: 'product', generationPrompt: 'Composite detail page. LEFT 2/3: extreme macro close-up of fabric texture from the reference product, raking side light showing drape and weave. RIGHT 1/3: fabric info text block — "面料" heading, material description. Clean off-white background. Minimal typography.' },
      { index: 3, label: '多角度展示 — 两图左右', style: '简洁双图对比，左全身右细节', design: '两图均等分割，中间细线隔断，各附小标', copywriting: '正面穿着 / 背面或侧面细节', layout: '2列等宽，各占50%宽度', displayType: 'model', generationPrompt: 'Composite detail page split into two halves. LEFT: age-appropriate baby/toddler frontal wearing view in a safe outdoor setting. RIGHT: side or back garment detail. Same child and exact product, warm cream background.' },
      { index: 4, label: '设计说明 — 图文混排', style: '图文均衡，暖调背景，温柔可信', design: '大图上方，产品亮点3点并排图标+描述', copywriting: '柔软包边 / 易穿脱 / 活动余量等可见亮点', layout: '上方40%为宝宝穿着图，下方3列图标+文字', displayType: 'model', generationPrompt: 'Composite detail page. TOP 40%: age-appropriate baby/toddler wearing photo. BOTTOM 60%: three visible garment feature callouts such as soft binding, easy closure and movement allowance. Avoid unverified safety or material claims.' },
      { index: 5, label: '产品信息 — 商品规格表', style: '信息化设计，简洁表格，专业可信', design: 'Section heading + 规范表格，灰边线，交替行色', copywriting: '商品信息表：货号/面料/颜色/版型/季节 各项', layout: '全文字+表格，无主体图片', displayType: 'graphic', generationPrompt: 'Composite detail page — pure information graphic. Section header "商品信息". Below: formatted specs table with rows: 货号、面料成分、颜色、版型 etc. Clean white background, minimal professional design.' },
      { index: 6, label: '月龄尺码 — 完整规格', style: '专业宝宝尺码对照，中性简洁', design: '量衣示意图 + 月龄/身高/体重/衣长/胸宽表', copywriting: '尺码 59/66/73/80/90；以用户实测数据为准', layout: '上半量衣示意图，下半宝宝尺码表', displayType: 'graphic', generationPrompt: 'Composite baby apparel size guide. Use only supplied measurements. Columns: 尺码(59/66/73/80/90), 建议月龄, 建议身高, 建议体重, 衣长, 胸宽. Add a garment measurement diagram and a clear note that age is reference only.' },
      { index: 7, label: '宝宝展示 — 多成长场景', style: '户外多场景，亲子生活化，自然真实', design: '2-3图纵向排布，各配场景小标', copywriting: '居家玩耍 / 公园慢走 / 亲子出行', layout: '纵向连续3图，每图下有1-2行文字', displayType: 'model', generationPrompt: 'Composite detail page with three safe baby/toddler lifestyle images showing the same product: home play, flat park lawn and parent-child outing. Match every action to the child development stage.' },
      { index: 8, label: '品牌结尾 — 品牌故事', style: '温柔叙述，品牌调性收尾，文字为主', design: '大logo居中，段落文字+一张氛围图', copywriting: '品牌理念3-4行 + 客服联系方式 + 品牌tagline', layout: '上方品牌logo，中间文字段落，下方氛围场景图', displayType: 'graphic', generationPrompt: 'Composite detail page — brand closing screen. TOP: brand name in elegant display typography centered. MIDDLE: 3 short paragraphs in small Chinese text — brand story, customer service note. BOTTOM: wide atmospheric outdoor lifestyle photograph. Warm tones, trustworthy.' }
    ]
  },
  {
    id: 'army_green_college',
    name: '童趣复古学院风',
    overallStyle: '军绿卡其·复古童趣·亲子学院感·多色款对比',
    suitableCategories: '宝宝卫衣·夹克·外套·休闲套装',
    screenCount: 7,
    colorPalette: '军绿、卡其、薰衣草紫、米白',
    suggestedRefInfo: '上传产品多色款图·背面图·细节图·尺码面料信息图',
    screens: [
      { index: 1, label: '首图 — 宝宝多色款展示', style: '复古童趣海报感，多色款，充满活力', design: '品牌名居中，撞色文字，复古字体', copywriting: '品牌名 + 宝宝学院系列 + 年份 + 口号', layout: '宝宝/产品拼贴，文字散点式叠加，版面饱满', displayType: 'model', generationPrompt: 'Composite baby apparel opening poster. Two or three age-appropriate toddlers wearing different color variants of the exact product in safe seated or standing poses. Vintage Americana child-friendly feeling, earthy army green, khaki, lavender and cream.' },
      { index: 2, label: '产品详情 — 图文说明', style: '复古卡通感，手写体混合，活泼排版', design: '产品特写 + 手写体英文标注 + 圆形装饰', copywriting: '产品名 + 3-4个特点标注（手写风格）', layout: '图占60%，文字标注从图片引线散出', displayType: 'product', generationPrompt: 'Composite detail page. MAIN CENTER: close-up product photo. AROUND IT: 3-4 callout labels connected by thin lines — handwritten-style text. Retro style decorative circles/stamps. Off-white paper texture background.' },
      { index: 3, label: '月龄尺码 — 标准尺码表', style: '复古打字机风格，表格感强', design: '黑白灰宝宝信息表，复古打字机字体', copywriting: '尺码 66/73/80/90/100 对应月龄、身高、体重和衣长', layout: '两列信息块并排：商品实测 + 选码提示', displayType: 'graphic', generationPrompt: 'Composite baby size guide. LEFT: supplied garment measurements for sizes 66/73/80/90/100. RIGHT: suggested age, height and weight reference plus fit note. Never invent numbers or use adult S/M/L sizing.' },
      { index: 4, label: '面料信息 — 成分特写', style: '工艺感面料展示，文字信息详实', design: '面料质感特写 + 成分信息块 + icon图标', copywriting: '面料成分% + 洗标说明 + 产地', layout: '左侧大面料图，右侧文字信息框', displayType: 'product', generationPrompt: 'Composite detail page. LEFT HALF: macro close-up of fabric/knit texture. RIGHT HALF: fabric info card — material composition, washing instructions with icons, origin info. Retro americana style, earthy tones.' },
      { index: 5, label: '宝宝展示 — 安全多动态', style: '活泼自然，亲子街拍感，真实穿着', design: '多图安全动作展示，不规则排列', copywriting: '坐姿 / 玩耍 / 慢走等月龄场景', layout: '2-3张宝宝图不规则拼组，各带短文字', displayType: 'model', generationPrompt: 'Composite detail page with 2-3 age-appropriate baby/toddler photos in a lively asymmetric layout: seated play, supported standing or slow walking according to age. Same product, safe surroundings, no adult poses.' },
      { index: 6, label: '买家须知 — 三段政策', style: '信息清晰，复古排版，权威可信', design: '三段标题+内容，复古边框装饰', copywriting: '关于快递 / 关于售后 / 关于色差 各2-3行', layout: '三段纵排，各有粗体标题，细体内容，边框装饰', displayType: 'text', generationPrompt: 'Composite detail page — policy information screen. THREE sections: "关于快递" shipping text, "关于售后" return policy, "关于色差" color difference note. Each has bold Chinese heading. Retro vintage border decoration.' },
      { index: 7, label: '品牌结语 — 展示收尾', style: '复古海报结尾，品牌log特写', design: '品牌印章感logo + 氛围图', copywriting: '品牌名 + 年份 + 官方语句', layout: '大图打底，文字叠加居中，印章感排版', displayType: 'model', generationPrompt: 'Composite detail page — closing brand screen. Background: large atmospheric lifestyle photo. Centered: brand name in bold vintage display font + year. Small stamp seal element. Vintage americana poster aesthetic.' }
    ]
  },
  {
    id: 'wool_oriental_minimal',
    name: '宝宝针织东方简雅',
    overallStyle: '橄榄深绿·暖棕简雅·柔软针织·温暖童真气质',
    suitableCategories: '宝宝毛衫·针织开衫·秋冬外套·针织套装',
    screenCount: 8,
    colorPalette: '橄榄绿、深棕、米白、暖灰',
    suggestedRefInfo: '上传产品正反面·面料成分标签图·模特穿着图·尺码表',
    screens: [
      { index: 1, label: '首图 — 圆领针织宝宝全身', style: '极简东方童真气质，自然光棚拍，留白雅致', design: '品牌名+系列名左上角，英文+中文双行', copywriting: 'Brand Name / Baby Knit / 产品中文名', layout: '全幅宝宝图，文字左上角小标', displayType: 'model', generationPrompt: 'Composite baby knitwear detail page opener. MAIN: age-appropriate 0-3 baby or toddler on a clean neutral background wearing the exact product, natural safe pose and soft studio light. Thin bilingual brand typography, minimal Eastern aesthetic.' },
      { index: 2, label: '产品亮点 — 图文说明三点', style: '温柔排版，亮点callout', design: '大图+右侧文字框，三行亮点各一个·符号', copywriting: '产品中文名 + 领口/开合/活动余量等可见亮点', layout: '左图右文，图占60%', displayType: 'model', generationPrompt: 'Composite detail page. LEFT: age-appropriate baby/toddler wearing photo. RIGHT: product name and three visible feature callouts for neckline, closure and movement allowance. Do not invent fiber or safety claims.' },
      { index: 3, label: '面料特写 — 质感大图', style: '极近距离绒感特写', design: '单张超大面料特写，文字极简', copywriting: 'WOOL BLEND + 中文说明一行', layout: '全幅面料图，底部小字说明', displayType: 'product', generationPrompt: 'Composite detail page. Full-bleed macro close-up of fabric texture — extreme detail showing wool/cashmere fibers. BOTTOM OVERLAY: "WOOL BLEND" in large light-weight uppercase letters, small Chinese material description.' },
      { index: 4, label: '月龄尺码 — 规格表', style: '专业宝宝尺码表，简洁清晰', design: '商品信息 + 月龄尺码与实测数据', copywriting: '尺码 59/66/73/80/90；月龄/身高/体重仅供参考', layout: '上方产品信息栏，下方宝宝尺码表', displayType: 'graphic', generationPrompt: 'Composite baby apparel product information and size guide. Use supplied size 59/66/73/80/90 measurements with suggested age, height, weight, garment length and chest width. Never invent values.' },
      { index: 5, label: '宝宝多角度 — 系列展示', style: '棚拍多角度，全身+特写', design: '2-3图排列，各带角度说明文字', copywriting: '各图标注：正面/局部/背面', layout: '3图纵排或2+1 grid', displayType: 'model', generationPrompt: 'Composite detail page. Three age-appropriate baby/toddler photos: frontal wearing view, garment detail and supported side/back view. Clean neutral studio backdrop, same child and exact product.' },
      { index: 6, label: '细节特写 — 领口+袖口', style: '宝宝工艺细节展示，精工感', design: '两个并排细节图，各带说明文字', copywriting: '圆领/包边设计 / 罗纹袖口', layout: '左右各占50%，各有标题描述', displayType: 'product', generationPrompt: 'Composite detail page split into two halves. LEFT: macro neckline and soft binding detail. RIGHT: cuff or hem ribbing detail. Use concise Chinese captions and only visible facts.' },
      { index: 7, label: '搭配建议 — 成长场景', style: '宝宝搭配建议图文，生活化穿着', design: '宝宝穿着图+场景说明块', copywriting: '居家保暖 / 亲子出行 / 换季叠穿', layout: '上方宝宝穿着图，下方搭配描述', displayType: 'model', generationPrompt: 'Composite detail page. UPPER: age-appropriate baby/toddler wearing the knitwear in a safe home or family outing scene. LOWER: Chinese baby layering and seasonal scene suggestions.' },
      { index: 8, label: '买家须知 — 完整政策', style: '信息页，简洁排版', design: '三段政策文字 + 品牌故事一句', copywriting: '关于品质保证 / 发货时效 / 售后服务', layout: '三段结构，各有加粗标题', displayType: 'text', generationPrompt: 'Composite detail page — buyer information. THREE policy sections: "品质保证", "发货时效", "售后服务". Each with bold heading and 2-3 line body. Bottom: small brand signature. Clean minimal design.' }
    ]
  },
  {
    id: 'baby_base_layer_safe',
    name: '新生儿贴身衣安心说明',
    overallStyle: '奶油米白·柔和洁净·结构标注·新生儿贴身细节展示',
    suitableCategories: '包屁衣·连体衣·和尚服·家居服·打底衣',
    screenCount: 7,
    colorPalette: '奶白、浅杏、浅粉、浅蓝、豆绿',
    suggestedRefInfo: '上传产品正反面·裆扣/侧开细节·洗标吊牌·实测尺码·多色款图',
    screens: [
      { index: 1, label: '首图 — 贴身衣结构主图', style: '柔和洁净，标注清晰，专业可信', design: '产品大图居中，周围引线标注可见结构', copywriting: '产品名 + 领口/包边/开合/裆扣等可见细节', layout: '产品居中偏大，结构标注散布四周', displayType: 'product', generationPrompt: 'Composite baby apparel detail page opener. Center: exact bodysuit or romper flat lay. Callouts point to visible neckline, soft binding, side opening, crotch snaps and seams. Use factual Chinese labels only; no unverified medical or absolute safety claims.' },
      { index: 2, label: '宝宝展示 — 月龄姿势', style: '柔和自然，多角度安全展示', design: '新生儿平躺/趴卧或安全托扶图', copywriting: '月龄参考 + 穿着效果 + 活动余量', layout: '3图横排，各写明姿势与展示重点', displayType: 'model', generationPrompt: 'Composite detail page with 2-3 age-appropriate newborn or young baby views wearing the exact product: lying, tummy-time only when developmentally appropriate, or safely supported. Never standing. Soft stable surface and no loose props.' },
      { index: 3, label: '贴身细节 — 信息卡', style: '柔和信息图，重点清楚', design: '图标+文字网格', copywriting: '领口包边、裆部开合、缝线、活动余量等可见信息', layout: '2x2网格布局', displayType: 'graphic', generationPrompt: 'Composite baby apparel feature grid. Four factual cards for neckline binding, crotch opening, seam finish and movement allowance. Mark material composition or functional claims as pending unless supported by a real label.' },
      { index: 4, label: '产品细节 — 结构标注图', style: '产品正反面，结构标注详细', design: '产品平铺+结构线段标注', copywriting: '各部位：领口/肩扣或侧开/袖口/裆扣/包边', layout: '产品居中，四周均匀分布标注文字', displayType: 'product', generationPrompt: 'Composite baby garment specification diagram. Center: front and back flat lay. Callouts: neckline, shoulder or side opening, cuffs, crotch snaps, binding and seams. Preserve exact snap count and placement.' },
      { index: 5, label: '颜色款式 — 多色展示', style: '多色并列，清洁简单', design: '每色一个小图，下方色名', copywriting: '每色的色名', layout: '横排多色小图，每图下方色名文字', displayType: 'product', generationPrompt: 'Composite detail page. SECTION HEADER: "颜色选择". Main: 3-4 product photos in horizontal row, each in a different color. Clean white background, identical angles. Color name label below each.' },
      { index: 6, label: '月龄尺码 — 测量指南', style: '宝宝量衣教程，专业清晰', design: '服装测量示意图 + 月龄尺码表', copywriting: '尺码52/59/66/73；月龄/身高/体重与衣长仅按实测填写', layout: '上方量衣图，下方完整宝宝尺码表', displayType: 'graphic', generationPrompt: 'Composite newborn apparel size guide. Top: garment measurement diagram. Middle: supplied size 52/59/66/73 table with suggested age, height, weight, garment length and chest width. Bottom: fit advice; never invent data.' },
      { index: 7, label: '洗护与购买须知', style: '专业须知，建立家庭信任', design: '洗护/色差/尺码/售后四段信息', copywriting: '按洗标洗护 / 深浅分洗 / 尺码咨询 / 售后说明', layout: '上方信息卡，下方品牌收尾图', displayType: 'text', generationPrompt: 'Composite baby apparel care and buyer information. Sections: wash-label care, color difference, size consultation and after-sales. Do not claim antibacterial, therapy, sleep improvement or absolute safety without proof.' }
    ]
  },
  {
    id: 'baby_street_play',
    name: '宝宝活力街头',
    overallStyle: '炭灰高对比·童趣街头·品牌标识清楚·多款式陈列',
    suitableCategories: '宝宝外套·夹克·卫衣·裤装·运动套装',
    screenCount: 7,
    colorPalette: '黑、炭灰、米白、卡其',
    suggestedRefInfo: '上传产品正面·背面·侧面图·不同色款·模特穿搭图',
    screens: [
      { index: 1, label: '首图 — 宝宝街头海报', style: '炭灰背景高对比童趣海报', design: '品牌名居中大字，宝宝主视觉大幅', copywriting: '品牌名 + 宝宝活力系列 + 年份', layout: '全幅宝宝暗调图，品牌名中上区叠加', displayType: 'model', generationPrompt: 'Composite baby streetwear detail page. Dark charcoal clean background, age-appropriate toddler wearing the exact product in a safe standing or seated pose. Strong contrast with playful premium typography, never adultized.' },
      { index: 2, label: '系列展示 — 多款横排', style: '多款陈列，宝宝系列感强', design: '品牌名+款式信息在上，下方多款陈列', copywriting: '品牌名 + 系列名 + 月龄/场景简述', layout: '上方品牌区，下方3-4款横排', displayType: 'model', generationPrompt: 'Composite baby apparel collection page. Top: Chinese brand header. Below: 3-4 age-appropriate toddler or product views with different variants. Same child-friendly charcoal and cream palette.' },
      { index: 3, label: '主款展示 — 宝宝全身图', style: '暗调大图展示，服装主体清楚', design: '全幅单图，白字标注款式名', copywriting: '款式名+颜色+月龄场景一行', layout: '全幅宝宝图，底部文字条', displayType: 'model', generationPrompt: 'Composite detail page. Full-bleed age-appropriate toddler photo on a dark clean background, wearing the exact product in a safe natural pose. Bottom strip: product name, color and age scene.' },
      { index: 4, label: '细节展示 — 局部特写', style: '工艺品质特写，暗调细节感', design: '2-3个细节特写，各带简洁标注', copywriting: '各细节标题：工艺/面料/五金等', layout: '2图横排，各带简短标注', displayType: 'product', generationPrompt: 'Composite detail page. TWO or THREE large macro close-up photos: 1) fabric texture/weave detail, 2) seam/zipper/hardware detail, 3) label/branding tag. Each dramatic. Caption text below each in minimal font. Dark moody aesthetic.' },
      { index: 5, label: '搭配展示 — 宝宝全套穿着', style: '整体搭配展示，活动余量清楚', design: '宝宝全身图，搭配单品标注', copywriting: '上衣/裤装/外套搭配与场景', layout: '宝宝全身图，圆点+线标注各单品', displayType: 'model', generationPrompt: 'Composite detail page. Main: age-appropriate toddler with exact hero product. Callouts identify baby top, pants and outerwear. Safe natural pose, no adult accessories or styling.' },
      { index: 6, label: '月龄尺码+规格', style: '专业宝宝信息页，黑白对比', design: '商品信息+月龄尺码表，暗色设计', copywriting: '产品信息 + 尺码73/80/90/100实测表', layout: '上方产品信息，下方宝宝尺码表', displayType: 'graphic', generationPrompt: 'Composite baby apparel specification screen. Product information plus supplied size 73/80/90/100 table with age, height, weight, garment length and chest width. Never use S/M/L or invent measurements.' },
      { index: 7, label: '品牌结语 — 活力收尾', style: '宝宝街头品牌收尾', design: '品牌印章+年份+亲子氛围大图', copywriting: '品牌官方语 + 年份 + 下一季预告', layout: '大氛围图+文字叠加，印章感排版', displayType: 'model', generationPrompt: 'Composite baby apparel closing screen. Large safe parent-child lifestyle background with age-appropriate toddler. Centered brand name, year and warm closing tagline. Premium playful street style.' }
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
  { id: 'studio', label: '宝宝商业影棚' },
  { id: 'apartment', label: '宝宝房/居家空间' },
  { id: 'showroom', label: '童装品牌展厅' },
  { id: 'cafe', label: '亲子生活空间' },
  { id: 'kids', label: '童趣室内场景' }
] as const;

export const outdoorShotModes = [
  { id: 'single', label: '单张精选' },
  { id: 'grid9', label: '九宫格视角' }
] as const;

export const outdoorSceneOptions = [
  { id: 'street', label: '亲子社区街景' },
  { id: 'garden', label: '花园/公园自然光' },
  { id: 'campus', label: '幼儿园/亲子庭院' },
  { id: 'resort', label: '亲子度假场景' },
  { id: 'trail', label: '安全草地轻户外' }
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
