import type {
  AppSettings,
  LayoutPreferences,
  LocalModelProfile,
  SizeChartColumn,
  SizeChartRow,
  SpeechSettings
} from '../types';

export const defaultSpeechSettings: SpeechSettings = {
  model: 'tts-1',
  voice: 'alloy',
  cloneVoiceId: '',
  cloneBaseUrl: '',
  cloneApiKey: ''
};

export function normalizeSpeechSettings(value: Partial<SpeechSettings> | undefined): SpeechSettings {
  const merged: SpeechSettings = { ...defaultSpeechSettings, ...(value || {}) };
  return {
    ...merged,
    model: merged.model?.trim() || defaultSpeechSettings.model,
    voice: merged.voice?.trim() || defaultSpeechSettings.voice,
    cloneVoiceId: merged.cloneVoiceId ?? '',
    cloneBaseUrl: merged.cloneBaseUrl ?? ''
  };
}

export const defaultSettings: AppSettings = {
  image: {
    apiKey: '',
    baseUrl: '',
    model: 'gpt-image-1'
  },
  vision: {
    apiKey: '',
    baseUrl: '',
    model: 'gpt-4o'
  },
  video: {
    apiKey: '',
    baseUrl: '',
    model: 'veo_3_1-fast'
  },
  imageResolution: '2K',
  thinkingMode: 'Medium',
  speech: { ...defaultSpeechSettings },
  imageConstraints: {
    enabled: true,
    lockColor: true,
    lockPattern: true,
    lockConstruction: true,
    cleanCommercial: true,
    familySafety: true,
    qualityReport: true,
    extraNegative: ''
  }
};

export function normalizeImageConstraints(
  value: Partial<NonNullable<AppSettings['imageConstraints']>> | undefined
): NonNullable<AppSettings['imageConstraints']> {
  return {
    enabled: value?.enabled ?? true,
    lockColor: value?.lockColor ?? true,
    lockPattern: value?.lockPattern ?? true,
    lockConstruction: value?.lockConstruction ?? true,
    cleanCommercial: value?.cleanCommercial ?? true,
    familySafety: value?.familySafety ?? true,
    qualityReport: value?.qualityReport ?? true,
    extraNegative: value?.extraNegative ?? ''
  };
}

export const builtInModelProfiles: LocalModelProfile[] = [
  {
    id: 'builtin_kids_home',
    name: '儿童居家（身高码130-150）',
    modelProfile: '6-12岁亚洲儿童，身高体型与年龄相符，身高码130/140/150，成套穿着秋衣秋裤或夏季家居套装，姿势自然得体，适合居家与影棚电商展示。',
    fitText: '保持参考商品原本版型和活动余量；领口罗纹、袖口、裤脚、腰头松紧、衣长裤长和面料纹理必须准确；必须成套穿着，不贴身单品化，不成人化造型。',
    builtin: true,
    createdAt: 1
  },
  {
    id: 'builtin_teens_daily',
    name: '青少年日常（身高码160-190）',
    modelProfile: '13-18岁亚洲青少年，身高体型与年龄相符，身高码160/170/175/180/185/190，成套穿着基础内衣或家居服，表情自然，适合居家、校园日常与影棚展示。',
    fitText: '版型合身但不紧绷，保留真实松量；领口、袖口、裤脚和腰头结构不能改变；成套穿着、得体自然，不做贴身或性感化呈现。',
    builtin: true,
    createdAt: 2
  },
  {
    id: 'builtin_women_young',
    name: '女青年居家（XL-2XL）',
    modelProfile: '25-35岁亚洲女性，身材真实自然，常穿XL-2XL，穿着秋衣秋裤套装或夏季家居套装，气质亲和，适合居家、睡眠与打底叠穿场景。',
    fitText: '按XL-2XL真实身材展示松量，不收腰不紧绷；纯色颜色准确不偏色，领口罗纹、袖口和腰头松紧与原图一致，厚薄与克重档位相符。',
    builtin: true,
    createdAt: 3
  },
  {
    id: 'builtin_women_middle',
    name: '女中年居家（2XL-3XL）',
    modelProfile: '40-55岁亚洲女性，身材真实丰润，常穿2XL-3XL，穿着保暖套装或家居套装，气质温和体面，适合居家保暖与送礼场景展示。',
    fitText: '按2XL-3XL真实身材展示腰腹余量，不勒不紧；版型、罗纹结构和面料垂感保持原样，得体实穿，不用瘦模特冒充大码。',
    builtin: true,
    createdAt: 4
  },
  {
    id: 'builtin_women_elder',
    name: '女中老年保暖（3XL-4XL）',
    modelProfile: '56岁以上亚洲女性，身材真实，常穿3XL-4XL，穿着加绒/德绒保暖套装，面容慈和，适合居家保暖、盒装送礼场景。',
    fitText: '按3XL-4XL真实身材展示宽松舒适的松量，穿脱便利；领口袖口松紧适中，厚薄与克重档位相符，得体温暖，不紧绷。',
    builtin: true,
    createdAt: 5
  },
  {
    id: 'builtin_men_young',
    name: '男青年打底（XL-2XL）',
    modelProfile: '25-35岁亚洲男性，身材真实匀称偏壮，常穿XL-2XL，穿着秋衣秋裤打底或夏季家居套装，适合打底叠穿与居家场景。',
    fitText: '按XL-2XL真实身材展示松量，打底时领口袖口露边准确；纯色不偏色，罗纹与腰头结构不变，厚薄与克重档位相符。',
    builtin: true,
    createdAt: 6
  },
  {
    id: 'builtin_men_middle',
    name: '男中年居家（2XL-3XL）',
    modelProfile: '40-55岁亚洲男性，身材真实、有自然腰腹，常穿2XL-3XL，穿着保暖套装或家居套装，气质沉稳，适合居家与保暖场景。',
    fitText: '按2XL-3XL真实身材展示腰腹余量，不紧绷不勒腰；版型、领口罗纹、袖口裤脚与原图一致，得体实穿。',
    builtin: true,
    createdAt: 7
  },
  {
    id: 'builtin_men_elder',
    name: '男中老年保暖（3XL-4XL）',
    modelProfile: '56岁以上亚洲男性，身材真实，常穿3XL-4XL，穿着加绒/德绒保暖套装，气质慈祥稳重，适合居家保暖与盒装送礼场景。',
    fitText: '按3XL-4XL真实身材展示宽松松量，穿脱便利、松紧适中；厚薄与克重档位相符，颜色准确，得体温暖。',
    builtin: true,
    createdAt: 8
  }
];

export const defaultLayoutPreferences: LayoutPreferences = {
  sidebarCollapsed: false,
  assetPanelCollapsed: false,
  assetPanelWidth: 360
};

export const defaultSizeColumns: SizeChartColumn[] = [
  { id: 'size', label: '尺码' },
  { id: 'length', label: '衣长' },
  { id: 'bust', label: '胸宽/胸围' },
  { id: 'waist', label: '腰头平量' },
  { id: 'hip', label: '臀围' },
  { id: 'sleeve', label: '袖长' },
  { id: 'shoulder', label: '肩宽' },
  { id: 'height', label: '适合身高' },
  { id: 'weight', label: '适合体重' }
];

export const defaultSizeRows: SizeChartRow[] = [
  { id: 'row1', values: {} },
  { id: 'row2', values: {} },
  { id: 'row3', values: {} }
];

export function normalizeLayoutPreferences(value: Partial<LayoutPreferences> | undefined): LayoutPreferences {
  const width = Number(value?.assetPanelWidth ?? defaultLayoutPreferences.assetPanelWidth);
  return {
    sidebarCollapsed: value?.sidebarCollapsed ?? defaultLayoutPreferences.sidebarCollapsed,
    assetPanelCollapsed: value?.assetPanelCollapsed ?? defaultLayoutPreferences.assetPanelCollapsed,
    assetPanelWidth: Math.min(620, Math.max(280, Number.isFinite(width) ? width : defaultLayoutPreferences.assetPanelWidth))
  };
}
