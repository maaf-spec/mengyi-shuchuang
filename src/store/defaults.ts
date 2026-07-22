import type {
  AppSettings,
  LayoutPreferences,
  LocalModelProfile,
  SizeChartColumn,
  SizeChartRow
} from '../types';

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
  imageConstraints: {
    enabled: true,
    lockColor: true,
    lockPattern: true,
    lockConstruction: true,
    cleanCommercial: true,
    babySafety: false,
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
    babySafety: value?.babySafety ?? false,
    qualityReport: value?.qualityReport ?? true,
    extraNegative: value?.extraNegative ?? ''
  };
}

export const builtInModelProfiles: LocalModelProfile[] = [
  {
    id: 'builtin_clean_asian_ecom',
    name: '亚洲电商自然模特',
    modelProfile: '年轻自然亚洲服装模特，五官干净，身材比例真实，站姿自然，适合电商主图和详情页展示。',
    fitText: '保持参考商品原本版型，不要过度收腰或拉长；肩线、衣长、袖长、腰线和下摆宽度按商品真实穿着效果呈现。',
    builtin: true,
    createdAt: 1
  },
  {
    id: 'builtin_editorial_tall',
    name: '高挑杂志感模特',
    modelProfile: '高挑时装模特，肩颈线清晰，姿态克制高级，表情冷静，适合杂志大片、海报和品牌视觉。',
    fitText: '允许轻微强化垂坠和线条感，但不能改变服装品类、长度、松紧和关键结构；保持面料真实重量。',
    builtin: true,
    createdAt: 2
  },
  {
    id: 'builtin_relaxed_street',
    name: '松弛街拍模特',
    modelProfile: '真实街拍服装模特，动作松弛，身体比例自然，表情轻松，适合通勤、校园、户外和生活方式场景。',
    fitText: '行走或风吹只允许自然轻微摆动；裙摆、裤长、袖口、腰线和宽松量必须稳定，不能被动作改成另一种版型。',
    builtin: true,
    createdAt: 3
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
  { id: 'bust', label: '胸围' },
  { id: 'waist', label: '腰围' },
  { id: 'hip', label: '臀围' },
  { id: 'sleeve', label: '袖长' },
  { id: 'shoulder', label: '肩宽' },
  { id: 'height', label: '适合身高' },
  { id: 'weight', label: '适合体重' },
  { id: 'age', label: '月龄/年龄' }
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

