import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { AppProjectArchive, AppSettings, ChannelPlan, GalleryItem, LayoutPreferences, LocalEndpointProfile, LocalModelProfile, LocalPromptTemplate, LocalSkuProfile, PendingAssetUse, ProductionTask, SizeChartColumn, SizeChartRow } from '../types';
import type { DetailPreset } from '../prompts';
import { releaseGalleryItemData, stripLargeBase64FromGallery, saveImageToFile } from '../lib/imageStorage';
import {
  builtInModelProfiles,
  defaultLayoutPreferences,
  defaultSettings,
  defaultSizeColumns,
  defaultSizeRows,
  normalizeImageConstraints,
  normalizeLayoutPreferences,
  normalizeSpeechSettings
} from './defaults';
import { DEFAULT_UI_LANGUAGE, resolvePromptLanguage } from '../lib/language';
import { registerOutputLanguageResolver } from '../lib/client';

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
  /** 全局生成语言（顶栏右上角设置）：uiLanguage 是语言 id，uiLanguageCustom 是选「自定义语言」时自填的语言名 */
  uiLanguage: string;
  uiLanguageCustom: string;
  setUiLanguage: (language: string) => void;
  setUiLanguageCustom: (language: string) => void;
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
      uiLanguage: DEFAULT_UI_LANGUAGE,
      uiLanguageCustom: '',
      setUiLanguage: (language) => set({ uiLanguage: language }),
      setUiLanguageCustom: (language) => set({ uiLanguageCustom: language }),
      updateSettings: (patch) => set((state) => ({
        settings: {
          ...state.settings,
          ...patch,
          imageConstraints: normalizeImageConstraints({ ...state.settings.imageConstraints, ...patch.imageConstraints }),
          speech: normalizeSpeechSettings({ ...normalizeSpeechSettings(state.settings.speech), ...patch.speech })
        }
      })),
      updateLayout: (patch) => set((state) => ({
        layout: normalizeLayoutPreferences({ ...state.layout, ...patch })
      })),
      addGalleryItem: async (item) => {
        const id = crypto.randomUUID();
        const createdAt = Date.now();
        
        let filePath: string | undefined;
        let thumbnailPath: string | undefined;
        let sourceImageFilePath: string | undefined;

        if (item.dataUrl && item.filename) {
          const saved = await saveImageToFile(item.dataUrl, item.filename);
          filePath = saved?.path || undefined;
          thumbnailPath = saved?.thumbnailPath || undefined;
        }

        if (item.sourceImageDataUrl && item.sourceImageFilename) {
          const saved = await saveImageToFile(item.sourceImageDataUrl, item.sourceImageFilename);
          sourceImageFilePath = saved?.path || undefined;
        }

        const next: GalleryItem = {
          ...item,
          id,
          createdAt,
          filePath: filePath || item.filePath,
          thumbnailPath: thumbnailPath || item.thumbnailPath,
          sourceImageFilePath: sourceImageFilePath || item.sourceImageFilePath
        };
        const storedItem = releaseGalleryItemData(next);
        
        set((state) => ({ gallery: [storedItem, ...state.gallery].slice(0, 100) }));
        return storedItem;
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
          imageConstraints: normalizeImageConstraints(archive.settings?.imageConstraints),
          speech: normalizeSpeechSettings(archive.settings?.speech)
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
      name: 'shuyi-business',
      version: 2,
      migrate: (persistedState: any, version: number) => {
        if (!persistedState) return persistedState;
        let nextState = persistedState;

        if (version < 1) {
          const customModelProfiles = Array.isArray(nextState.modelProfiles)
            ? nextState.modelProfiles.filter((profile: LocalModelProfile) => !profile.builtin)
            : [];
          nextState = {
            ...nextState,
            settings: {
              ...defaultSettings,
              ...(nextState.settings || {}),
              imageConstraints: {
                ...normalizeImageConstraints(nextState.settings?.imageConstraints),
                familySafety: true
              }
            },
            modelProfiles: [...builtInModelProfiles, ...customModelProfiles].slice(0, 60)
          };
        }

        if (version < 2) {
          nextState = {
            ...nextState,
            gallery: stripLargeBase64FromGallery(Array.isArray(nextState.gallery) ? nextState.gallery : []),
            pendingAssetUses: []
          };
        }

        return nextState;
      },
      partialize: (state) => ({
        ...state,
        gallery: stripLargeBase64FromGallery(state.gallery),
        pendingAssetUses: []
      })
    }
  )
);

// 把全局语言状态注册给 client 层：所有生成 payload 统一带 outputLanguage（语言不在 settings/接口存档内，套用存档不会覆盖它）
registerOutputLanguageResolver(() => {
  const state = useAppStore.getState();
  return resolvePromptLanguage(state.uiLanguage, state.uiLanguageCustom);
});

export function getImageEndpoint() {
  return useAppStore.getState().settings.image;
}

export function getVisionEndpoint() {
  return useAppStore.getState().settings.vision;
}

export function getVideoEndpoint() {
  return useAppStore.getState().settings.video;
}
