import type { DetailPreset } from './prompts';

export type Ratio = '1:1' | '3:4' | '4:3' | '9:16' | '16:9';

export interface ModelEndpoint {
  apiKey: string;
  baseUrl: string;
  model: string;
}

export interface SpeechSettings {
  /** TTS 模型名，默认 tts-1；合成走视觉/文本接口的 Base URL 与 API Key */
  model: string;
  /** 默认音色（OpenAI 兼容口径常用音色名，或接口商自定义音色名） */
  voice: string;
  /** 声音克隆音色 ID：由克隆服务/接口商提供，本应用不内置克隆能力，留空表示未配置 */
  cloneVoiceId: string;
  /** 克隆服务独立 Base URL，留空复用视觉/文本接口 */
  cloneBaseUrl: string;
  /** 克隆服务独立 API Key，留空复用视觉/文本接口 */
  cloneApiKey: string;
}

export interface AppSettings {
  image: ModelEndpoint;
  vision: ModelEndpoint;
  video: ModelEndpoint;
  imageResolution: '1K' | '2K' | '4K' | '720P' | '1080P';
  thinkingMode: 'Off' | 'Low' | 'Medium' | 'High';
  imageConstraints?: ImageConstraintSettings;
  speech?: SpeechSettings;
}

export interface ImageConstraintSettings {
  enabled: boolean;
  lockColor: boolean;
  lockPattern: boolean;
  lockConstruction: boolean;
  cleanCommercial: boolean;
  familySafety: boolean;
  qualityReport: boolean;
  extraNegative: string;
}

export interface LayoutPreferences {
  sidebarCollapsed: boolean;
  assetPanelCollapsed: boolean;
  assetPanelWidth: number;
}

export interface UploadedImage {
  id: string;
  filename: string;
  dataUrl: string;
  referenceLabel?: string;
  referenceNote?: string;
}

export type LogoPlacement = 'none' | 'top_left' | 'top_right' | 'bottom_left' | 'bottom_right' | 'top_center' | 'bottom_center';

export interface LogoAsset {
  id: string;
  filename: string;
  dataUrl: string;
  placement: LogoPlacement;
}

export interface SizeChartColumn {
  id: string;
  label: string;
}

export interface SizeChartRow {
  id: string;
  values: Record<string, string>;
}

export interface PendingAssetUse {
  id: string;
  targetModule: string;
  filename: string;
  dataUrl: string;
  sourceAssetId: string;
  createdAt: number;
}

export interface PickedVideo {
  path: string;
  filename: string;
  dataUrl?: string;
}

export interface GalleryItem {
  id: string;
  type: 'image' | 'video' | 'text' | 'audio';
  moduleName: string;
  filename: string;
  dataUrl?: string;
  filePath?: string;
  thumbnailPath?: string;
  text?: string;
  prompt: string;
  favorite?: boolean;
  tags?: string[];
  note?: string;
  width?: number;
  height?: number;
  targetSize?: string;
  targetResolution?: AppSettings['imageResolution'];
  sourceImageDataUrl?: string;
  sourceImageFilename?: string;
  sourceImageLabel?: string;
  sourceImageFilePath?: string;
  createdAt: number;
}

export interface LocalModelProfile {
  id: string;
  name: string;
  modelProfile: string;
  fitText: string;
  builtin?: boolean;
  createdAt: number;
}

export interface LocalPromptTemplate {
  id: string;
  name: string;
  scope: string;
  content: string;
  createdAt: number;
}

export interface LocalEndpointProfile {
  id: string;
  name: string;
  settings: AppSettings;
  note?: string;
  createdAt: number;
  updatedAt: number;
}

export type ProductionTaskStatus = 'todo' | 'doing' | 'review' | 'done';

export interface ProductionTask {
  id: string;
  title: string;
  moduleName: string;
  owner?: string;
  dueDate?: string;
  note?: string;
  status: ProductionTaskStatus;
  linkedAssetId?: string;
  createdAt: number;
  updatedAt: number;
}

export interface LocalSkuProfile {
  id: string;
  sku: string;
  productName: string;
  category?: string;
  season?: string;
  sellingPoints?: string;
  fabric?: string;
  fabricWeightTier?: string;
  fabricWeightValue?: string;
  /** 包装档位：详情页包装屏按此走盒装/简装变体，不再靠模型猜 */
  packagingTier?: '盒装' | '简装';
  colors?: string;
  sizes?: string;
  priceBand?: string;
  targetAudience?: string;
  styleKeywords?: string;
  note?: string;
  coverAssetId?: string;
  createdAt: number;
  updatedAt: number;
}

export type ChannelPlanStatus = 'draft' | 'ready' | 'published';

export interface ChannelPlan {
  id: string;
  title: string;
  channel: string;
  contentType: string;
  publishDate?: string;
  status: ChannelPlanStatus;
  skuProfileId?: string;
  linkedAssetId?: string;
  hook?: string;
  contentBrief?: string;
  note?: string;
  createdAt: number;
  updatedAt: number;
}

export interface AppProjectArchive {
  version: 1;
  exportedAt: number;
  settings: AppSettings;
  gallery: GalleryItem[];
  customDetailPresets: DetailPreset[];
  modelProfiles: LocalModelProfile[];
  promptTemplates?: LocalPromptTemplate[];
  endpointProfiles?: LocalEndpointProfile[];
  productionTasks?: ProductionTask[];
  skuProfiles?: LocalSkuProfile[];
  channelPlans?: ChannelPlan[];
}

export interface AiImageResult {
  success: boolean;
  images: string[];
  text?: string;
  error?: string;
  /** 被 ai:cancelImageGeneration 取消时为 true */
  cancelled?: boolean;
  raw?: unknown;
}

export interface AiTextResult {
  success: boolean;
  text: string;
  error?: string;
  raw?: unknown;
}

export interface AiVideoResult {
  success: boolean;
  videoUrl?: string;
  operationName?: string;
  done?: boolean;
  error?: string;
  raw?: unknown;
}

export interface AiSpeechResult {
  success: boolean;
  path?: string;
  fileUrl?: string;
  filename?: string;
  error?: string;
  raw?: unknown;
}

export interface CloudAtlasApi {
  generateSpeech(params: unknown): Promise<AiSpeechResult>;
  generateImage(params: unknown): Promise<AiImageResult>;
  cancelImageGeneration(params: unknown): Promise<{ success: boolean; cancelled?: boolean; requestId?: string }>;
  editImage(params: unknown): Promise<AiImageResult>;
  generateText(params: unknown): Promise<AiTextResult>;
  analyzeImage(params: unknown): Promise<AiTextResult>;
  generateVideo(params: unknown): Promise<AiVideoResult>;
  pollVideo(params: unknown): Promise<AiVideoResult>;
  openImages(): Promise<{ success: boolean; cancelled?: boolean; files?: UploadedImage[]; error?: string }>;
  openProjectArchive(): Promise<{ success: boolean; cancelled?: boolean; filename?: string; content?: string; error?: string }>;
  saveFile(params: unknown): Promise<{ success: boolean; cancelled?: boolean; path?: string; error?: string }>;
  saveFileSilent?(params: { dataUrl?: string; defaultName?: string; format?: string; content?: string }): Promise<{ success: boolean; path?: string; thumbnailPath?: string; error?: string }>;
  saveAssetFile(params: unknown): Promise<any>;
  readAssetFile(params: { filePath?: string; path?: string; mimeType?: string }): Promise<{ success: boolean; dataUrl?: string; error?: string }>;
  getAssetInfo(params: { filePath?: string; path?: string; mimeType?: string }): Promise<any>;
  migrateAssetFiles(params: unknown): Promise<any>;
  exportAssetPack(params: unknown): Promise<{ success: boolean; cancelled?: boolean; path?: string; count?: number; error?: string }>;
  exportPsdAsset(params: unknown): Promise<{ success: boolean; cancelled?: boolean; path?: string; layers?: number; error?: string }>;
  downloadVideo(params: unknown): Promise<{ success: boolean; path?: string; dataUrl?: string; error?: string }>;
  pickVideos(): Promise<{ success: boolean; cancelled?: boolean; files?: PickedVideo[]; error?: string }>;
  mergeVideos(params: unknown): Promise<{ success: boolean; path?: string; dataUrl?: string; error?: string }>;
  muxAudioToVideo(params: unknown): Promise<{ success: boolean; path?: string; error?: string }>;
  checkFfmpeg(): Promise<{ success: boolean; available: boolean; exe?: string; error?: string }>;
  checkUpscaleEngine(): Promise<{ success: boolean; available: boolean; exe?: string; models?: string; error?: string }>;
  upscaleImage(params: unknown): Promise<{ success: boolean; dataUrl?: string; path?: string; error?: string }>;
  checkVectorizer(): Promise<{ success: boolean; available: boolean; exe?: string; error?: string }>;
  vectorizeToSvg(params: unknown): Promise<{ success: boolean; svg?: string; path?: string; error?: string }>;
}
