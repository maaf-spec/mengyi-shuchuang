import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { AppProjectArchive, AppSettings, ChannelPlan, GalleryItem, LayoutPreferences, LocalEndpointProfile, LocalModelProfile, LocalPromptTemplate, LocalSkuProfile, PendingAssetUse, ProductionTask, SizeChartColumn, SizeChartRow } from './types';
import type { DetailPreset } from './prompts';
import { stripLargeBase64FromGallery, saveImageToFile } from './lib/imageStorage';

const defaultSettings: AppSettings = {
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

function normalizeImageConstraints(value: Partial<NonNullable<AppSettings['imageConstraints']>> | undefined): NonNullable<AppSettings['imageConstraints']> {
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

const builtInModelProfiles: LocalModelProfile[] = [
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

const defaultLayoutPreferences: LayoutPreferences = {
  sidebarCollapsed: false,
  assetPanelCollapsed: false,
  assetPanelWidth: 360
};

const defaultSizeColumns: SizeChartColumn[] = [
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

const defaultSizeRows: SizeChartRow[] = [
  { id: 'row1', values: {} },
  { id: 'row2', values: {} },
  { id: 'row3', values: {} }
];

function normalizeLayoutPreferences(value: Partial<LayoutPreferences> | undefined): LayoutPreferences {
  const width = Number(value?.assetPanelWidth ?? defaultLayoutPreferences.assetPanelWidth);
  return {
    sidebarCollapsed: value?.sidebarCollapsed ?? defaultLayoutPreferences.sidebarCollapsed,
    assetPanelCollapsed: value?.assetPanelCollapsed ?? defaultLayoutPreferences.assetPanelCollapsed,
    assetPanelWidth: Math.min(620, Math.max(280, Number.isFinite(width) ? width : defaultLayoutPreferences.assetPanelWidth))
  };
}

interface AppState {
  settings: AppSettings;
  layout: LayoutPreferences;
  gallery: GalleryItem[];
  pendingAssetUses: PendingAssetUse[];
  customDetailPresets: DetailPreset[];
  modelProfiles: LocalModelProfile[];
  promptTemplates: LocalPromptTemplate[];
  endpointProfiles: LocalEndpointProfile[];
  productionTasks: ProductionTask[];
  skuProfiles: LocalSkuProfile[];
  channelPlans: ChannelPlan[];
  sizeColumns: SizeChartColumn[];
  sizeRows: SizeChartRow[];
  updateSettings: (settings: Partial<AppSettings>) => void;
  updateLayout: (layout: Partial<LayoutPreferences>) => void;
  addGalleryItem: (item: Omit<GalleryItem, 'id' | 'createdAt'>) => Promise<GalleryItem>;
  sendAssetToModule: (targetModule: string, item: GalleryItem) => void;
  consumePendingAssetUses: (targetModule: string) => PendingAssetUse[];
  removeGalleryItem: (itemId: string) => void;
  toggleGalleryFavorite: (itemId: string) => void;
  updateGalleryItemMeta: (itemId: string, patch: Partial<Pick<GalleryItem, 'tags' | 'note' | 'width' | 'height' | 'targetSize' | 'targetResolution'>>) => void;
  clearGallery: () => void;
  addCustomDetailPreset: (preset: DetailPreset) => void;
  removeCustomDetailPreset: (presetId: string) => void;
  addModelProfile: (profile: LocalModelProfile) => void;
  removeModelProfile: (profileId: string) => void;
  addPromptTemplate: (template: LocalPromptTemplate) => void;
  removePromptTemplate: (templateId: string) => void;
  addEndpointProfile: (profile: Omit<LocalEndpointProfile, 'id' | 'createdAt' | 'updatedAt'>) => LocalEndpointProfile;
  removeEndpointProfile: (profileId: string) => void;
  addProductionTask: (task: Omit<ProductionTask, 'id' | 'createdAt' | 'updatedAt'>) => ProductionTask;
  updateProductionTask: (taskId: string, patch: Partial<Omit<ProductionTask, 'id' | 'createdAt'>>) => void;
  removeProductionTask: (taskId: string) => void;
  clearDoneProductionTasks: () => void;
  addSkuProfile: (profile: Omit<LocalSkuProfile, 'id' | 'createdAt' | 'updatedAt'>) => LocalSkuProfile;
  updateSkuProfile: (profileId: string, patch: Partial<Omit<LocalSkuProfile, 'id' | 'createdAt'>>) => void;
  removeSkuProfile: (profileId: string) => void;
  addChannelPlan: (plan: Omit<ChannelPlan, 'id' | 'createdAt' | 'updatedAt'>) => ChannelPlan;
  updateChannelPlan: (planId: string, patch: Partial<Omit<ChannelPlan, 'id' | 'createdAt'>>) => void;
  removeChannelPlan: (planId: string) => void;
  updateSizeColumns: (columns: SizeChartColumn[]) => void;
  updateSizeRows: (rows: SizeChartRow[]) => void;
  exportProjectArchive: () => AppProjectArchive;
  importProjectArchive: (archive: AppProjectArchive) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      settings: defaultSettings,
      layout: defaultLayoutPreferences,
      gallery: [] as GalleryItem[],
      pendingAssetUses: [] as PendingAssetUse[],
      customDetailPresets: [] as DetailPreset[],
      modelProfiles: builtInModelProfiles,
      promptTemplates: [] as LocalPromptTemplate[],
      endpointProfiles: [] as LocalEndpointProfile[],
      productionTasks: [] as ProductionTask[],
      skuProfiles: [] as LocalSkuProfile[],
      channelPlans: [] as ChannelPlan[],
      sizeColumns: defaultSizeColumns,
      sizeRows: defaultSizeRows,
      updateSettings: (patch) => set((state) => ({
        settings: {
          ...state.settings,
          ...patch,
          imageConstraints: normalizeImageConstraints({ ...state.settings.imageConstraints, ...patch.imageConstraints })
        }
      })),
      updateLayout: (patch) => set((state) => ({
        layout: normalizeLayoutPreferences({ ...state.layout, ...patch })
      })),
      addGalleryItem: async (item) => {
        const id = crypto.randomUUID();
        const createdAt = Date.now();
        
        let filePath: string | undefined;
        let sourceImageFilePath: string | undefined;
        
        if (item.dataUrl && item.filename) {
          const savedPath = await saveImageToFile(item.dataUrl, item.filename);
          filePath = savedPath || undefined;
        }
        
        if (item.sourceImageDataUrl && item.sourceImageFilename) {
          const savedPath = await saveImageToFile(item.sourceImageDataUrl, item.sourceImageFilename);
          sourceImageFilePath = savedPath || undefined;
        }
        
        const next: GalleryItem = {
          ...item,
          id,
          createdAt,
          filePath: filePath || item.filePath,
          sourceImageFilePath: sourceImageFilePath || item.sourceImageFilePath
        };
        
        set((state) => ({ gallery: [next, ...state.gallery].slice(0, 100) }));
        return next;
      },
      sendAssetToModule: (targetModule, item) => {
        if (!item.dataUrl || item.type !== 'image') return;
        const next: PendingAssetUse = {
          id: crypto.randomUUID(),
          targetModule,
          filename: item.filename,
          dataUrl: item.dataUrl,
          sourceAssetId: item.id,
          createdAt: Date.now()
        };
        set((state) => ({ pendingAssetUses: [next, ...state.pendingAssetUses].slice(0, 80) }));
      },
      consumePendingAssetUses: (targetModule) => {
        const state = get();
        const matched = state.pendingAssetUses.filter((item) => item.targetModule === targetModule);
        if (matched.length > 0) {
          set((current) => ({
            pendingAssetUses: current.pendingAssetUses.filter((item) => item.targetModule !== targetModule)
          }));
        }
        return matched;
      },
      removeGalleryItem: (itemId) => set((state) => ({
        gallery: state.gallery.filter((item) => item.id !== itemId)
      })),
      toggleGalleryFavorite: (itemId) => set((state) => ({
        gallery: state.gallery.map((item) => item.id === itemId ? { ...item, favorite: !item.favorite } : item)
      })),
      updateGalleryItemMeta: (itemId, patch) => set((state) => ({
        gallery: state.gallery.map((item) => item.id === itemId ? { ...item, ...patch } : item)
      })),
      clearGallery: () => set({ gallery: [] }),
      addCustomDetailPreset: (preset) => set((state) => ({
        customDetailPresets: [preset, ...state.customDetailPresets.filter((item) => item.id !== preset.id)].slice(0, 30)
      })),
      removeCustomDetailPreset: (presetId) => set((state) => ({
        customDetailPresets: state.customDetailPresets.filter((item) => item.id !== presetId)
      })),
      addModelProfile: (profile) => set((state) => ({
        modelProfiles: [profile, ...state.modelProfiles.filter((item) => item.id !== profile.id)].slice(0, 60)
      })),
      removeModelProfile: (profileId) => set((state) => ({
        modelProfiles: state.modelProfiles.filter((item) => item.id !== profileId || item.builtin)
      })),
      addPromptTemplate: (template) => set((state) => ({
        promptTemplates: [template, ...state.promptTemplates.filter((item) => item.id !== template.id)].slice(0, 120)
      })),
      removePromptTemplate: (templateId) => set((state) => ({
        promptTemplates: state.promptTemplates.filter((item) => item.id !== templateId)
      })),
      addEndpointProfile: (profile) => {
        const now = Date.now();
        const next: LocalEndpointProfile = {
          ...profile,
          id: crypto.randomUUID(),
          createdAt: now,
          updatedAt: now
        };
        set((state) => ({ endpointProfiles: [next, ...state.endpointProfiles].slice(0, 30) }));
        return next;
      },
      removeEndpointProfile: (profileId) => set((state) => ({
        endpointProfiles: state.endpointProfiles.filter((profile) => profile.id !== profileId)
      })),
      addProductionTask: (task) => {
        const now = Date.now();
        const next: ProductionTask = {
          ...task,
          id: crypto.randomUUID(),
          createdAt: now,
          updatedAt: now
        };
        set((state) => ({ productionTasks: [next, ...state.productionTasks].slice(0, 160) }));
        return next;
      },
      updateProductionTask: (taskId, patch) => set((state) => ({
        productionTasks: state.productionTasks.map((task) => (
          task.id === taskId ? { ...task, ...patch, updatedAt: Date.now() } : task
        ))
      })),
      removeProductionTask: (taskId) => set((state) => ({
        productionTasks: state.productionTasks.filter((task) => task.id !== taskId)
      })),
      clearDoneProductionTasks: () => set((state) => ({
        productionTasks: state.productionTasks.filter((task) => task.status !== 'done')
      })),
      addSkuProfile: (profile) => {
        const now = Date.now();
        const next: LocalSkuProfile = {
          ...profile,
          id: crypto.randomUUID(),
          createdAt: now,
          updatedAt: now
        };
        set((state) => ({ skuProfiles: [next, ...state.skuProfiles].slice(0, 120) }));
        return next;
      },
      updateSkuProfile: (profileId, patch) => set((state) => ({
        skuProfiles: state.skuProfiles.map((profile) => (
          profile.id === profileId ? { ...profile, ...patch, updatedAt: Date.now() } : profile
        ))
      })),
      removeSkuProfile: (profileId) => set((state) => ({
        skuProfiles: state.skuProfiles.filter((profile) => profile.id !== profileId)
      })),
      addChannelPlan: (plan) => {
        const now = Date.now();
        const next: ChannelPlan = {
          ...plan,
          id: crypto.randomUUID(),
          createdAt: now,
          updatedAt: now
        };
        set((state) => ({ channelPlans: [next, ...state.channelPlans].slice(0, 160) }));
        return next;
      },
      updateChannelPlan: (planId, patch) => set((state) => ({
        channelPlans: state.channelPlans.map((plan) => (
          plan.id === planId ? { ...plan, ...patch, updatedAt: Date.now() } : plan
        ))
      })),
      removeChannelPlan: (planId) => set((state) => ({
        channelPlans: state.channelPlans.filter((plan) => plan.id !== planId)
      })),
      updateSizeColumns: (columns) => set({ sizeColumns: columns }),
      updateSizeRows: (rows) => set({ sizeRows: rows }),
      exportProjectArchive: (): AppProjectArchive => {
        const state = get();
        return {
          version: 1,
          exportedAt: Date.now(),
          settings: state.settings,
          gallery: state.gallery,
          customDetailPresets: state.customDetailPresets,
          modelProfiles: state.modelProfiles,
          promptTemplates: state.promptTemplates,
          endpointProfiles: state.endpointProfiles,
          productionTasks: state.productionTasks,
          skuProfiles: state.skuProfiles,
          channelPlans: state.channelPlans
        };
      },
      importProjectArchive: (archive: AppProjectArchive) => set(() => ({
        settings: {
          ...defaultSettings,
          ...(archive.settings || {}),
          imageConstraints: normalizeImageConstraints(archive.settings?.imageConstraints)
        },
        gallery: Array.isArray(archive.gallery) ? archive.gallery.slice(0, 50) : [],
        customDetailPresets: Array.isArray(archive.customDetailPresets) ? archive.customDetailPresets.slice(0, 30) : [],
        modelProfiles: [
          ...builtInModelProfiles,
          ...(Array.isArray(archive.modelProfiles) ? archive.modelProfiles.filter((profile) => !profile.builtin) : [])
        ].slice(0, 60),
        promptTemplates: Array.isArray(archive.promptTemplates) ? archive.promptTemplates.slice(0, 120) : [],
        endpointProfiles: Array.isArray(archive.endpointProfiles) ? archive.endpointProfiles.slice(0, 30) : [],
        productionTasks: Array.isArray(archive.productionTasks) ? archive.productionTasks.slice(0, 160) : [],
        skuProfiles: Array.isArray(archive.skuProfiles) ? archive.skuProfiles.slice(0, 120) : [],
        channelPlans: Array.isArray(archive.channelPlans) ? archive.channelPlans.slice(0, 160) : []
      }))
    }),
    { 
      name: 'cloudatlas-business-lite',
      serialize: (state: AppState) => {
        return JSON.stringify({
          ...state,
          gallery: stripLargeBase64FromGallery(state.gallery)
        });
      }
    } as any
  )
);

export function getImageEndpoint() {
  return useAppStore.getState().settings.image;
}

export function getVisionEndpoint() {
  return useAppStore.getState().settings.vision;
}

export function getVideoEndpoint() {
  return useAppStore.getState().settings.video;
}
