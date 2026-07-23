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
    babySafety: true,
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
    babySafety: value?.babySafety ?? true,
    qualityReport: value?.qualityReport ?? true,
    extraNegative: value?.extraNegative ?? ''
  };
}

export const builtInModelProfiles: LocalModelProfile[] = [
  {
    id: 'builtin_clean_asian_ecom',
    name: '新生儿柔和棚拍',
    modelProfile: '0-6月龄亚洲宝宝，体型与头身比例符合月龄，采用平躺、趴卧或监护人安全托扶姿势，表情自然，适合连体衣、包屁衣和贴身衣展示。',
    fitText: '保持参考商品原本版型和松量；领口、袖口、裆扣、包边、衣长和面料纹理必须准确，不让宝宝站立，不成人化，不使用不安全道具。',
    builtin: true,
    createdAt: 1
  },
  {
    id: 'builtin_editorial_tall',
    name: '爬坐期自然宝宝',
    modelProfile: '6-18月龄亚洲宝宝，头身比例、四肢长度和动作符合爬坐期，表情自然柔和，采用坐姿、爬行或安全扶站姿势，适合居家与影棚电商展示。',
    fitText: '服装应柔软舒适并保留真实活动余量；肩线、衣长、袖长、腰头、裆部开合和图案位置不能改变，不拉长四肢，不生成成人姿态。',
    builtin: true,
    createdAt: 2
  },
  {
    id: 'builtin_relaxed_street',
    name: '学步期活力宝宝',
    modelProfile: '18-36月龄亚洲幼儿，身体比例和步态符合学步期，表情轻松自然，采用慢走、玩耍或亲子陪伴场景，适合公园、社区和生活方式展示。',
    fitText: '动作只允许自然活动，不改变服装颜色、版型、裤长、袖口、腰头和宽松量；避免危险奔跑、攀爬、尖锐道具和成人化造型。',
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
  { id: 'bust', label: '胸宽/胸围' },
  { id: 'waist', label: '腰头平量' },
  { id: 'hip', label: '臀围/裆宽' },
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
