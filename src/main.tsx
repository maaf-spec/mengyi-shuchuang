import React from 'react';
import ReactDOM from 'react-dom/client';
import {
  AlertTriangle,
  Brain,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Compass,
  Download,
  Eraser,
  Film,
  GripVertical,
  House,
  ImagePlus,
  LayoutDashboard,
  Layers,
  Menu,
  Network,
  PackageCheck,
  PanelRightClose,
  PanelRightOpen,
  PenLine,
  PersonStanding,
  Scissors,
  Route,
  Save,
  Settings,
  Shirt,
  Sparkles,
  Star,
  SunMoon,
  Wrench,
  Wand2
} from 'lucide-react';
import { useAppStore } from './store';
import type { AppSettings, ChannelPlan, ChannelPlanStatus, GalleryItem, ImageConstraintSettings, LocalModelProfile, LocalPromptTemplate, LocalSkuProfile, PickedVideo, ProductionTask, ProductionTaskStatus, Ratio, UploadedImage } from './types';
import { assertEndpoint, downloadGalleryItem, endpointPayload, hasNativeRuntime, pickImages, ratioToSize } from './lib/client';
import { buildBabyProductionWorkbenchText } from './babyWorkbench';
import {
  buildDetailLongImageAnalysisPrompt,
  buildDetailPresetDeckBrief,
  buildDetailPresetSlidePrompt,
  buildContentDesignPrompt,
  buildCopywritingPrompt,
  buildArtMaterialReviewBoardText,
  buildBabyClothingPrompt,
  buildChannelPublishingCalendarText,
  buildConsistencyCheckText,
  buildDeliveryGapReport,
  buildDetailBlockLibraryText,
  buildDesignerPrompt,
  buildFlatlayPrompt,
  buildGarmentDetailPrompt,
  buildGarmentFitPrompt,
  buildIndoorShootPrompt,
  buildMainImageShotSpecText,
  buildOutdoorShootPrompt,
  buildPlanningPrompt,
  buildPlanningPresetDeckBrief,
  buildPlanningPresetSlidePrompt,
  buildPosterPrompt,
  buildRetouchStudioPrompt,
  buildPlatformListingPack,
  buildSkuColorSizeMatrixText,
  buildThinkingBrainPrompt,
  buildVideoMasterStoryboardPrompt,
  buildVideoMasterVideoPrompt,
  buildVideoFrameAnalysisPrompt,
  buildVideoProductAdaptPrompt,
  buildWorkspacePrompt,
  contentDesignTasks,
  copywritingTasks,
  designerTasks,
  detailPresets,
  flatlay3dEffects,
  flatlayAtmosphereMethods,
  flatlayGridOptions,
  flatlayLampOptions,
  flatlayLightOptions,
  flatlayModes,
  flatlayStyleOptions,
  flatlayViews,
  indoorSceneOptions,
  indoorShotModes,
  outdoorSceneOptions,
  outdoorShotModes,
  planningPresets,
  planningTasks,
  posterModes,
  ratios,
  realismOptions,
  retouchModes,
  sceneOptions,
  storyboardVideoPrompt,
  thinkingTasks,
  videoMasterCases,
  workspaceTasks,
  babyAgeSizePresets,
  babyClothingCategories,
  babyScenePromptOptions,
  platformListingChannels,
  type DetailPreset,
  type DetailPresetScreen
} from './prompts';
import './styles.css';

type ModuleId = 'home' | 'flatlay' | 'indoor' | 'outdoor' | 'retouch' | 'designer' | 'content' | 'poster' | 'detail' | 'copywriting' | 'planning' | 'thinking' | 'workspace' | 'commerce' | 'video' | 'tools' | 'settings';
type Option<T extends string = string> = { id?: T; value?: T; label: string; name?: string };
type StoryboardGridId = '2x2' | '3x2' | '3x3';

interface StoryboardFrame {
  id: string;
  index: number;
  dataUrl: string;
  prompt: string;
  redrawn?: boolean;
}

const storyboardGridOptions: Array<Option<StoryboardGridId> & { rows: number; cols: number; panels: number }> = [
  { value: '2x2', label: '2x2 · 4格', rows: 2, cols: 2, panels: 4 },
  { value: '3x2', label: '3x2 · 6格', rows: 2, cols: 3, panels: 6 },
  { value: '3x3', label: '3x3 · 9格', rows: 3, cols: 3, panels: 9 }
];

const modules: Array<{ id: ModuleId; label: string; icon: React.ElementType }> = [
  { id: 'home', label: '一键生产', icon: Compass },
  { id: 'flatlay', label: '平铺主图', icon: Shirt },
  { id: 'indoor', label: '场景图', icon: House },
  { id: 'outdoor', label: '外景图', icon: PersonStanding },
  { id: 'retouch', label: '修图处理', icon: Scissors },
  { id: 'designer', label: '款式辅助', icon: Sparkles },
  { id: 'content', label: '种草内容', icon: PenLine },
  { id: 'poster', label: '活动海报', icon: LayoutDashboard },
  { id: 'detail', label: '详情页', icon: ImagePlus },
  { id: 'copywriting', label: '上架文案', icon: Route },
  { id: 'planning', label: '拍摄企划', icon: ClipboardList },
  { id: 'thinking', label: '图文分析', icon: Brain },
  { id: 'workspace', label: '交付检查', icon: Network },
  { id: 'commerce', label: '宝宝服饰专项', icon: PackageCheck },
  { id: 'video', label: '短视频', icon: Film },
  { id: 'tools', label: '本地工具', icon: Wrench },
  { id: 'settings', label: '接口设置', icon: Settings }
];

const topWorkflowModules: ModuleId[] = ['home', 'flatlay', 'indoor', 'detail', 'video', 'commerce'];

const sidebarGroups: Array<{ title: string; items: ModuleId[] }> = [
  { title: '常用生产', items: ['home', 'flatlay', 'indoor', 'detail', 'video'] },
  { title: '商品资料', items: ['commerce', 'copywriting', 'planning', 'thinking'] },
  { title: '素材管理', items: ['retouch', 'designer', 'content', 'poster', 'outdoor', 'workspace'] },
  { title: '系统', items: ['settings', 'tools'] }
];

const moduleMeta: Record<ModuleId, { headline: string; summary: string; chips: string[] }> = {
  home: { headline: '宝宝服饰电商生产台', summary: '围绕0-3岁宝宝服饰完成主图、场景图、详情页、短视频和上架素材生产。', chips: ['宝宝服饰', '电商上架', '本地资产'] },
  flatlay: { headline: '服装平铺摄影台', summary: '围绕商品图做平铺、细节锁定和电商级质感优化。', chips: ['平铺摄影', '细节锁定', '电商主图'] },
  indoor: { headline: '室内实拍生成台', summary: '把服装参考图转成棚拍、居家、展厅等室内真人实拍图，支持单张和九宫格。', chips: ['真人感', '室内场景', '九宫格'] },
  outdoor: { headline: '室外拍摄生成台', summary: '生成街拍、花园、通勤、度假和轻户外场景图，保持服装一致性和自然光影。', chips: ['外景光影', '街拍', '九宫格'] },
  retouch: { headline: '修图工作室', summary: '处理 AI 精修、模特换图、九宫格精修和局部重绘，结果直接进本地资产库。', chips: ['AI 精修', '换图', '局部重绘'] },
  designer: { headline: '款式设计工作台', summary: '把爆款延展、系列设计、印花提取和制版图集中到一个流程里。', chips: ['设计师', '系列化', '印花/制版'] },
  content: { headline: '内容设计工作台', summary: '把商品图拆成小红书、抖音、私域、直播和活动内容包，直接输出可用文案和拍摄建议。', chips: ['内容运营', '种草脚本', '发布节奏'] },
  poster: { headline: '商业海报生成台', summary: '基于产品图快速生成活动海报、橱窗展示和参考海报复刻。', chips: ['海报', '橱窗', '活动图'] },
  detail: { headline: '详情页批量生成台', summary: '按风格系统连续生成详情页屏幕，结果直接进入本地结果库。', chips: ['详情页', '多屏', '电商素材'] },
  copywriting: { headline: '视觉文案生成台', summary: '把商品图直接拆成卖点、标题、详情页文案和短视频脚本。', chips: ['卖点提炼', '标题关键词', '视频脚本'] },
  planning: { headline: '企划大脑', summary: '围绕上新、SKU、视觉路线和拍摄计划输出业务企划，资料都保存在本机。', chips: ['上新企划', 'SKU 矩阵', '拍摄计划'] },
  thinking: { headline: '思维大脑', summary: '对参考图和需求做结构化拆解，生成卖点逻辑、风格 DNA、提示词节点和风险检查。', chips: ['视觉拆解', '提示词节点', '风险检查'] },
  workspace: { headline: '生产看板', summary: '集中整理素材、任务、SKU、生产流程、结果编排和交付说明。', chips: ['素材看板', '任务拆解', '交付说明'] },
  commerce: { headline: '服装电商业务增强', summary: '按 1.0.2-1.0.9 路线补齐婴幼儿服装、上架资料、交付检查、详情区块、主图规范、SKU矩阵、美工审核和发布日历。', chips: ['婴幼儿专项', '交付资料包', '版本路线'] },
  video: { headline: '短视频生产台', summary: '用本地视频大师案例库生成故事板，再提交视频任务并自动轮询结果。', chips: ['案例库', '故事板', '视频轮询'] },
  tools: { headline: '本地文件工具台', summary: '超分、矢量化和视频合并直接走本地引擎，处理结果进入本地资产库。', chips: ['RealESRGAN', 'Vtracer', 'FFmpeg'] },
  settings: { headline: '模型接口配置', summary: '保存你自己的生图、生视频和视觉分析接口，方便多套配置快速切换。', chips: ['接口存档', '自有中转', '本地保存'] }
};

type ModuleGuide = {
  process: string[];
  tips: string[];
  progress: string[];
};

const defaultModuleGuide: ModuleGuide = {
  process: ['上传商品图', '选择参数', '生成素材', '质检入库'],
  tips: [
    '先上传清晰商品图，颜色、图案和扣子要看得清。',
    '生成前确认比例、场景和颜色/版型锁定。',
    '生成后重点检查色差、版型变化、畸形和实际像素。'
  ],
  progress: ['读取参考图', '锁定颜色和版型', '调用模型生成', '检测像素并入库']
};

const moduleGuides: Partial<Record<ModuleId, ModuleGuide>> = {
  flatlay: {
    process: ['上传平铺图', '锁定细节', '生成主图', '检查像素'],
    tips: ['优先上传正面平铺图，衣领、袖口、裤脚不要被遮挡。', '宝宝服饰主图建议白底或浅色背景，避免复杂道具。', '出图后检查颜色、印花、扣子数量和面料纹理。'],
    progress: ['分析平铺参考图', '锁定颜色/版型/图案', '生成电商主图', '检测清晰度并入库']
  },
  indoor: {
    process: ['上传商品图', '选择室内场景', '生成穿着图', '复核自然度'],
    tips: ['宝宝场景建议柔和自然光、干净床品或婴儿房。', '避免成人化姿势和过度商业大片光影。', '重点检查宝宝比例、手脚、衣服上身松量。'],
    progress: ['读取商品和场景要求', '建立宝宝穿着关系', '生成室内场景图', '检查人物比例并入库']
  },
  outdoor: {
    process: ['上传商品图', '选择外景', '生成外拍图', '复核光影'],
    tips: ['外景图要保持服装主体清楚，不让背景抢画面。', '浅色宝宝服饰注意不要偏灰、偏脏或过曝。', '检查衣长、袖长、裤长有没有被动作改掉。'],
    progress: ['分析服装主体', '匹配自然光外景', '生成外拍画面', '检查光影和版型']
  },
  retouch: {
    process: ['上传待修图', '选择修图方式', '生成精修图', '对照检查'],
    tips: ['修图只做干净、清晰、质感增强，不改变款式。', '宝宝服饰不要过度锐化，面料要保留柔软感。', '修完对照原图检查色差、图案和结构。'],
    progress: ['读取原图', '执行局部优化', '保留结构和颜色', '输出精修结果']
  },
  designer: {
    process: ['上传灵感图', '选择设计任务', '生成方案', '保存款式'],
    tips: ['设计延展要明确保留点和可变化点。', '0-3岁款式优先安全、易穿脱、亲肤和活动方便。', '生成方案后记录面料、月龄、颜色和工艺。'],
    progress: ['提取款式元素', '匹配宝宝服饰规则', '生成设计方案', '保存设计资产']
  },
  poster: {
    process: ['上传商品图', '选择活动主题', '生成海报', '检查文字'],
    tips: ['宝宝服饰海报背景要干净，文字不要压住商品细节。', '活动氛围可以柔和，但不要牺牲颜色准确度。', '导出前检查平台比例和主视觉主体大小。'],
    progress: ['读取商品主体', '匹配活动主题', '生成海报画面', '检查构图和文字空间']
  },
  video: {
    process: ['上传主图', '选择镜头方案', '生成视频', '检查封面'],
    tips: ['视频建议先做5-8秒短展示，再做15秒种草版。', '镜头运动要慢，突出柔软、亲肤、穿脱便利。', '生成后检查衣服是否变形、颜色是否跳变。'],
    progress: ['分析商品主图', '组织镜头节奏', '调用视频模型', '生成视频资产']
  }
};

function getModuleGuide(moduleId?: ModuleId): ModuleGuide {
  return moduleId ? moduleGuides[moduleId] || defaultModuleGuide : defaultModuleGuide;
}

function optionValue<T extends string>(option: Option<T>): T {
  return (option.value ?? option.id ?? option.name ?? option.label) as T;
}

function ratioOptions(): Array<Option<Ratio>> {
  return ratios.map((value) => ({ value, label: value }));
}

function Field(props: { label: string; children: React.ReactNode }) {
  return (
    <label className="field">
      <span>{props.label}</span>
      {props.children}
    </label>
  );
}

function SelectField<T extends string>(props: {
  label: string;
  value: T;
  options: ReadonlyArray<Option<T>>;
  onChange: (value: T) => void;
}) {
  return (
    <Field label={props.label}>
      <select value={props.value} onChange={(event) => props.onChange(event.target.value as T)}>
        {props.options.map((option) => {
          const value = optionValue(option);
          return (
            <option key={value} value={value}>
              {option.label || option.name}
            </option>
          );
        })}
      </select>
    </Field>
  );
}

function OptionCardGroup<T extends string>(props: {
  label: string;
  value: T;
  options: ReadonlyArray<Option<T> & { desc?: string }>;
  onChange: (value: T) => void;
}) {
  return (
    <section className="option-section">
      <span className="option-section-title">{props.label}</span>
      <div className="option-card-list">
        {props.options.map((option) => {
          const value = optionValue(option);
          return (
            <button className={`option-card ${props.value === value ? 'active' : ''}`} type="button" key={value} onClick={() => props.onChange(value)}>
              <strong>{option.label}</strong>
              {option.desc && <span>{option.desc}</span>}
            </button>
          );
        })}
      </div>
    </section>
  );
}

function ChipGroup(props: {
  label: string;
  values: string[];
  options: readonly string[];
  onChange: (values: string[]) => void;
  multi?: boolean;
}) {
  const toggle = (option: string) => {
    if (!props.multi) {
      props.onChange([option]);
      return;
    }
    props.onChange(props.values.includes(option) ? props.values.filter((item) => item !== option) : [...props.values, option]);
  };
  return (
    <section className="chip-section">
      <span className="option-section-title">{props.label}</span>
      <div className="chip-list">
        {props.options.map((option) => (
          <button className={`choice-chip ${props.values.includes(option) ? 'active' : ''}`} type="button" key={option} onClick={() => toggle(option)}>
            {option}
          </button>
        ))}
      </div>
    </section>
  );
}

function ModelProfilePanel(props: {
  modelProfile: string;
  setModelProfile: (value: string) => void;
  fitText: string;
  setFitText: (value: string) => void;
}) {
  const modelProfiles = useAppStore((state) => state.modelProfiles);
  const addModelProfile = useAppStore((state) => state.addModelProfile);
  const removeModelProfile = useAppStore((state) => state.removeModelProfile);
  const [selectedProfileId, setSelectedProfileId] = React.useState('');
  const [profileName, setProfileName] = React.useState('');
  const selectedProfile = modelProfiles.find((profile) => profile.id === selectedProfileId);

  const applyProfile = (profile: LocalModelProfile) => {
    props.setModelProfile(profile.modelProfile);
    props.setFitText(profile.fitText);
  };

  const saveProfile = () => {
    const name = profileName.trim() || `模特档案 ${new Date().toLocaleString()}`;
    const profile: LocalModelProfile = {
      id: crypto.randomUUID(),
      name,
      modelProfile: props.modelProfile.trim(),
      fitText: props.fitText.trim(),
      createdAt: Date.now()
    };
    addModelProfile(profile);
    setSelectedProfileId(profile.id);
    setProfileName('');
  };

  const deleteSelected = () => {
    if (!selectedProfile || selectedProfile.builtin) return;
    removeModelProfile(selectedProfile.id);
    setSelectedProfileId('');
  };

  return (
    <div className="profile-library">
      <div className="profile-library-head">
        <strong>本地模特档案</strong>
        <span>{modelProfiles.length} 个档案</span>
      </div>
      <div className="profile-library-row">
        <select
          value={selectedProfileId}
          onChange={(event) => {
            const profile = modelProfiles.find((item) => item.id === event.target.value);
            setSelectedProfileId(event.target.value);
            if (profile) applyProfile(profile);
          }}
        >
          <option value="">选择模特/版型档案</option>
          {modelProfiles.map((profile) => (
            <option key={profile.id} value={profile.id}>
              {profile.builtin ? '内置 / ' : ''}{profile.name}
            </option>
          ))}
        </select>
        <button className="btn" type="button" disabled={!selectedProfile} onClick={() => selectedProfile && applyProfile(selectedProfile)}>
          <PackageCheck size={16} /> 套用
        </button>
      </div>
      <div className="profile-library-row">
        <input value={profileName} onChange={(event) => setProfileName(event.target.value)} placeholder="保存为档案名称" />
        <button className="btn" type="button" disabled={!props.modelProfile.trim()} onClick={saveProfile}>
          <Save size={16} /> 保存当前
        </button>
        <button className="btn ghost" type="button" disabled={!selectedProfile || selectedProfile.builtin} onClick={deleteSelected}>
          <Eraser size={16} /> 删除
        </button>
      </div>
    </div>
  );
}

function PromptTemplatePanel(props: {
  scope: string;
  value: string;
  onApply: (value: string) => void;
  label?: string;
}) {
  const promptTemplates = useAppStore((state) => state.promptTemplates);
  const addPromptTemplate = useAppStore((state) => state.addPromptTemplate);
  const removePromptTemplate = useAppStore((state) => state.removePromptTemplate);
  const [templateName, setTemplateName] = React.useState('');
  const [selectedId, setSelectedId] = React.useState('');
  const scopedTemplates = promptTemplates.filter((item) => item.scope === props.scope || item.scope === '通用业务指令');
  const selectedTemplate = scopedTemplates.find((item) => item.id === selectedId);

  const saveTemplate = () => {
    const content = props.value.trim();
    if (!content) return;
    const template: LocalPromptTemplate = {
      id: crypto.randomUUID(),
      name: templateName.trim() || `${props.label || props.scope} ${new Date().toLocaleString()}`,
      scope: props.scope,
      content,
      createdAt: Date.now()
    };
    addPromptTemplate(template);
    setSelectedId(template.id);
    setTemplateName('');
  };

  return (
    <div className="prompt-template-library">
      <div className="profile-library-head">
        <strong>本地业务指令模板</strong>
        <span>{scopedTemplates.length} 条</span>
      </div>
      <div className="profile-library-row">
        <select
          value={selectedId}
          onChange={(event) => {
            const template = scopedTemplates.find((item) => item.id === event.target.value);
            setSelectedId(event.target.value);
            if (template) props.onApply(template.content);
          }}
        >
          <option value="">选择可复用指令</option>
          {scopedTemplates.map((template) => (
            <option key={template.id} value={template.id}>{template.scope} / {template.name}</option>
          ))}
        </select>
        <button className="btn" type="button" disabled={!selectedTemplate} onClick={() => selectedTemplate && props.onApply(selectedTemplate.content)}>
          <PackageCheck size={16} /> 套用
        </button>
      </div>
      <div className="profile-library-row">
        <input value={templateName} onChange={(event) => setTemplateName(event.target.value)} placeholder="保存为模板名称" />
        <button className="btn" type="button" disabled={!props.value.trim()} onClick={saveTemplate}>
          <Save size={16} /> 保存当前
        </button>
        <button className="btn ghost" type="button" disabled={!selectedTemplate} onClick={() => {
          if (!selectedTemplate) return;
          removePromptTemplate(selectedTemplate.id);
          setSelectedId('');
        }}>
          <Eraser size={16} /> 删除
        </button>
      </div>
    </div>
  );
}

function ImagePicker(props: { images: UploadedImage[]; setImages: (images: UploadedImage[]) => void; max?: number; label?: string; targetModule?: string }) {
  const max = props.max ?? 10;
  const gallery = useAppStore((state) => state.gallery);
  const pendingAssetUses = useAppStore((state) => state.pendingAssetUses);
  const consumePendingAssetUses = useAppStore((state) => state.consumePendingAssetUses);
  const targetModule = props.targetModule || props.label || '通用参考图';
  const galleryImages = React.useMemo(
    () => gallery.filter((item) => item.type === 'image' && item.dataUrl).slice(0, 24),
    [gallery]
  );
  const [assetsOpen, setAssetsOpen] = React.useState(false);
  const setLimitedImages = (images: UploadedImage[]) => {
    const deduped = images.filter((image, index, list) => list.findIndex((item) => item.dataUrl === image.dataUrl) === index);
    props.setImages(deduped.slice(-max));
  };
  const removeImage = (imageId: string) => {
    props.setImages(props.images.filter((image) => image.id !== imageId));
  };
  const add = async () => {
    const picked = await pickImages();
    setLimitedImages([...props.images, ...picked]);
  };
  const addFromGallery = (item: GalleryItem) => {
    if (!item.dataUrl) return;
    setLimitedImages([
      ...props.images.filter((image) => image.dataUrl !== item.dataUrl),
      { id: crypto.randomUUID(), filename: item.filename, dataUrl: item.dataUrl }
    ]);
  };
  React.useEffect(() => {
    const pending = consumePendingAssetUses(targetModule);
    if (pending.length === 0) return;
    setLimitedImages([
      ...props.images,
      ...pending.map((item) => ({ id: crypto.randomUUID(), filename: item.filename, dataUrl: item.dataUrl }))
    ]);
  }, [pendingAssetUses, targetModule, consumePendingAssetUses, props.images]);
  return (
    <div className="uploader">
      <div className="uploader-head">
        <div>
          <strong>参考素材</strong>
          <span>{targetModule} · 已选 {props.images.length}/{max}</span>
        </div>
        <b className={props.images.length > 0 ? 'ok' : ''}>{props.images.length > 0 ? '已就绪' : '待上传'}</b>
      </div>
      <div className="upload-actions">
        <button className="btn" type="button" onClick={add}>
          <ImagePlus size={16} /> {props.label || '上传参考图'}
        </button>
        <button className="btn ghost" type="button" disabled={galleryImages.length === 0} onClick={() => setAssetsOpen((open) => !open)}>
          <PackageCheck size={16} /> 从资产库加入
        </button>
        <button className="btn ghost" type="button" onClick={() => props.setImages([])}>
          <Eraser size={16} /> 清空
        </button>
      </div>
      {props.images.length === 0 ? (
        <div className="uploader-empty">
          <b>先放入商品参考图</b>
          <span>建议上传正面平铺、细节局部或你想保持版型和颜色一致的商品图。生成结果会更稳定。</span>
          <div className="empty-tiles">{Array.from({ length: 6 }).map((_, index) => <i key={index} />)}</div>
        </div>
      ) : (
        <div className="thumb-grid">
          {props.images.map((img) => (
            <button className="thumb-card" key={img.id} type="button" title={`移除 ${img.filename}`} onClick={() => removeImage(img.id)}>
              <img src={img.dataUrl} alt={img.filename} />
              <span>{img.filename}</span>
            </button>
          ))}
        </div>
      )}
      {assetsOpen && (
        <div className="asset-picker">
          <div className="asset-picker-head">
            <strong>从本地资产库加入</strong>
            <span>可选 {galleryImages.length} 张</span>
          </div>
          <div className="asset-picker-grid">
            {galleryImages.map((item) => (
              <button className="asset-pick-card" type="button" key={item.id} onClick={() => addFromGallery(item)} title={`${item.moduleName} / ${item.filename}`}>
                <img src={item.dataUrl} alt={item.filename} />
                <span>{item.moduleName}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function PromptPreview({ prompt }: { prompt: string }) {
  return <textarea className="prompt-preview" value={prompt} readOnly />;
}

const defaultImageConstraints: ImageConstraintSettings = {
  enabled: true,
  lockColor: true,
  lockPattern: true,
  lockConstruction: true,
  cleanCommercial: true,
  babySafety: false,
  qualityReport: true,
  extraNegative: ''
};

function imageConstraints(settings: AppSettings): ImageConstraintSettings {
  return { ...defaultImageConstraints, ...settings.imageConstraints };
}

function withImageConstraints(prompt: string, settings: AppSettings): string {
  const constraints = imageConstraints(settings);
  if (!constraints.enabled) return prompt;
  const lines = [
    '',
    '[GLOBAL IMAGE GENERATION CONSTRAINTS - APPLY TO THIS TASK]',
    'Use the uploaded reference product as the source of truth. Keep commercial ecommerce realism and do not invent unrelated backend, membership, balance, order, machine-code or admin interface content.',
    constraints.lockColor ? '- Color lock: preserve the exact garment/product color family, saturation, contrast and color blocking from the reference. Do not drift to another color.' : '',
    constraints.lockPattern ? '- Pattern lock: preserve prints, embroidery, logos, graphics, motifs, stripe/check direction, placement, scale and count. Do not remove, mirror, duplicate or simplify them.' : '',
    constraints.lockConstruction ? '- Construction lock: preserve collar, neckline, sleeves, cuffs, hem, waistband, pockets, buttons, zippers, snaps, drawstrings, placket, seams, pleats, trims and closure method.' : '',
    constraints.cleanCommercial ? '- Clean ecommerce output: no watermark, no fake platform UI, no fake brand logo, no QR code, no unreadable gibberish text, no overdecorated border unless explicitly requested.' : '',
    constraints.babySafety ? '- Baby/kids mode: baby/toddler body proportions must be age-appropriate and non-adult. Use soft safe props only. Avoid sharp objects, tiny detachable parts, unsafe cords/drawstrings, medical claims, sleep/therapy/antibacterial claims unless proven by real label information.' : '',
    constraints.extraNegative.trim() ? `- Extra negative constraints: ${constraints.extraNegative.trim()}` : '',
    constraints.qualityReport ? '- After the image instruction, internally check: color drift, pattern loss, changed hardware, changed silhouette, unsafe baby props, unreadable text and platform suitability before finalizing.' : ''
  ].filter(Boolean);
  return `${prompt}\n${lines.join('\n')}`;
}

function withWorkflowHint(prompt: string, moduleId: ModuleId, hint = useAppStore.getState().activeWorkflowHint): string {
  if (!hint || hint.targetModule !== moduleId) return prompt;
  return [
    prompt,
    '',
    '[CURRENT WORKFLOW STEP - APPLY TO THIS TASK]',
    `Source: ${hint.source}`,
    `Step: ${hint.title}`,
    `Operator brief: ${hint.detail}`,
    'Use this brief as the current production context. Keep the baby clothing product true to reference, soft, safe, color-accurate, construction-locked and ecommerce-ready.'
  ].join('\n');
}

function markWorkflowStepReady(moduleId: ModuleId, linkedAssetId?: string) {
  const store = useAppStore.getState();
  const hint = store.activeWorkflowHint;
  if (!hint || hint.targetModule !== moduleId || !hint.taskId) return;
  store.updateProductionTask(hint.taskId, { status: 'review', linkedAssetId });
  store.setActiveWorkflowHint({
    targetModule: hint.targetModule,
    title: hint.title,
    source: hint.source,
    taskId: hint.taskId,
    detail: `${hint.detail}；结果已生成，任务已进入待审核。`
  });
}

function ImageConstraintPanel() {
  const settings = useAppStore((state) => state.settings);
  const updateSettings = useAppStore((state) => state.updateSettings);
  const constraints = imageConstraints(settings);
  const updateConstraint = (patch: Partial<ImageConstraintSettings>) => {
    updateSettings({ imageConstraints: { ...constraints, ...patch } });
  };
  const applyBabyPreset = () => {
    updateConstraint({
      enabled: true,
      lockColor: true,
      lockPattern: true,
      lockConstruction: true,
      cleanCommercial: true,
      babySafety: true,
      qualityReport: true,
      extraNegative: [
        'no color shift, no changed pattern, no changed garment structure',
        'no extra buttons, no missing snaps, no unsafe small accessories',
        'no adult-like baby pose, no stretched body proportion, no distorted hands or feet',
        'no dirty background, no over-saturated fluorescent color, no harsh shadow'
      ].join(', ')
    });
  };
  const applyFaithfulPreset = () => {
    updateConstraint({
      enabled: true,
      lockColor: true,
      lockPattern: true,
      lockConstruction: true,
      cleanCommercial: true,
      babySafety: constraints.babySafety,
      qualityReport: true,
      extraNegative: [
        'strictly preserve original color, silhouette, fabric texture, print and trims',
        'no redesign, no style change, no extra decoration, no missing garment detail',
        'no blur, no low resolution, no watermark, no text artifacts'
      ].join(', ')
    });
  };
  const presetScore = [
    constraints.enabled,
    constraints.lockColor,
    constraints.lockPattern,
    constraints.lockConstruction,
    constraints.cleanCommercial,
    constraints.babySafety,
    constraints.qualityReport
  ].filter(Boolean).length;
  return (
    <details className="constraint-panel">
      <summary>全局生图约束</summary>
      <div className="constraint-presets">
        <button className="asset-action-btn" type="button" onClick={applyBabyPreset}>
          宝宝服饰电商预设
        </button>
        <button className="asset-action-btn" type="button" onClick={applyFaithfulPreset}>
          高保真复核预设
        </button>
        <span><b>{presetScore}/7</b> 当前约束已开启</span>
      </div>
      <div className="constraint-grid">
        <label><input type="checkbox" checked={constraints.enabled} onChange={(event) => updateConstraint({ enabled: event.target.checked })} /> 启用</label>
        <label><input type="checkbox" checked={constraints.lockColor} onChange={(event) => updateConstraint({ lockColor: event.target.checked })} /> 颜色锁定</label>
        <label><input type="checkbox" checked={constraints.lockPattern} onChange={(event) => updateConstraint({ lockPattern: event.target.checked })} /> 图案/印花锁定</label>
        <label><input type="checkbox" checked={constraints.lockConstruction} onChange={(event) => updateConstraint({ lockConstruction: event.target.checked })} /> 结构件锁定</label>
        <label><input type="checkbox" checked={constraints.cleanCommercial} onChange={(event) => updateConstraint({ cleanCommercial: event.target.checked })} /> 平台干净图</label>
        <label><input type="checkbox" checked={constraints.babySafety} onChange={(event) => updateConstraint({ babySafety: event.target.checked })} /> 婴幼儿/童装安全</label>
        <label><input type="checkbox" checked={constraints.qualityReport} onChange={(event) => updateConstraint({ qualityReport: event.target.checked })} /> 生成前质检</label>
      </div>
      <Field label="额外负面词">
        <textarea value={constraints.extraNegative} onChange={(event) => updateConstraint({ extraNegative: event.target.value })} placeholder="例如：no extra buttons, no missing snaps, no unsafe small objects..." />
      </Field>
    </details>
  );
}

function saveTextContent(text: string | undefined, filename: string) {
  if (!text) return;
  void window.cloudatlas.saveFile({ content: text, defaultName: filename });
}

function loadImageData(dataUrl: string): Promise<ImageData> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = image.naturalWidth || image.width;
      canvas.height = image.naturalHeight || image.height;
      const context = canvas.getContext('2d', { willReadFrequently: true });
      if (!context) {
        reject(new Error('无法创建 PSD 画布'));
        return;
      }
      context.drawImage(image, 0, 0);
      resolve(context.getImageData(0, 0, canvas.width, canvas.height));
    };
    image.onerror = () => reject(new Error('图片读取失败，无法生成 PSD'));
    image.src = dataUrl;
  });
}

function readImageSize(dataUrl: string): Promise<{ width: number; height: number }> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve({ width: image.naturalWidth || image.width, height: image.naturalHeight || image.height });
    image.onerror = () => reject(new Error('图片尺寸读取失败'));
    image.src = dataUrl;
  });
}

function parseSizeValue(size?: string): { width: number; height: number } | null {
  const match = String(size || '').match(/^(\d+)x(\d+)$/);
  if (!match) return null;
  return { width: Number(match[1]), height: Number(match[2]) };
}

function resolutionStatus(item: GalleryItem): string {
  if (!item.width || !item.height) return '未检测像素';
  const actual = `${item.width}x${item.height}`;
  const target = parseSizeValue(item.targetSize);
  if (!target) return actual;
  const ok = item.width >= target.width && item.height >= target.height;
  return `${actual} / ${ok ? '达标' : `低于${item.targetResolution || '目标'}`}`;
}

function assetResolutionLevel(item: GalleryItem): QualityLevel {
  if (item.type !== 'image') return 'warn';
  if (!item.width || !item.height) return 'warn';
  const target = parseSizeValue(item.targetSize);
  if (!target) return 'ok';
  return item.width >= target.width && item.height >= target.height ? 'ok' : 'bad';
}

function assetResolutionAdvice(item: GalleryItem): string {
  const level = assetResolutionLevel(item);
  if (level === 'ok') return '可用于当前目标规格';
  if (level === 'bad') return '建议重生成或超分放大';
  return '等待检测真实像素';
}

function buildBabyAssetReviewNote(args: {
  moduleId: ModuleId;
  moduleName: string;
  ratio: Ratio;
  targetSize: string;
  width?: number;
  height?: number;
  settings: AppSettings;
  prompt: string;
}): string {
  const target = parseSizeValue(args.targetSize);
  const pixelOk = Boolean(args.width && args.height && target && args.width >= target.width && args.height >= target.height);
  const constraints = imageConstraints(args.settings);
  const moduleChecks: Partial<Record<ModuleId, string[]>> = {
    flatlay: ['白底/浅底是否干净', '领口/袖口/裤脚是否与原图一致', '印花、扣子、包边数量是否变化'],
    indoor: ['宝宝比例是否自然', '姿势是否非成人化', '服装松量是否真实舒适'],
    outdoor: ['自然光是否柔和', '背景是否抢主体', '浅色衣服是否偏灰或过曝'],
    retouch: ['是否只做精修不改款', '面料柔软感是否保留', '颜色是否偏离原图'],
    designer: ['是否保留安全结构', '是否方便穿脱和活动', '工艺变化是否适合0-3岁'],
    poster: ['文字是否遮挡商品', '主体是否足够清楚', '活动氛围是否影响真实颜色'],
    video: ['前后帧颜色是否跳变', '衣服结构是否变形', '封面是否能看清主商品']
  };
  const checks = [
    `像素：${args.width && args.height ? `${args.width}x${args.height}` : '未检测'} / 目标 ${args.targetSize}${pixelOk ? '，达标' : '，需复核'}`,
    `锁定：${constraints.enabled && constraints.lockColor ? '颜色' : '未锁色'}、${constraints.lockPattern ? '图案' : '未锁图案'}、${constraints.lockConstruction ? '版型' : '未锁版型'}`,
    '宝宝安全：检查小零件、暗扣/拉链、领口袖口是否有勒感或尖锐风险',
    '材质细节：检查纯棉/纱布/针织/蕾丝/刺绣/印花纹理是否清楚',
    ...(moduleChecks[args.moduleId] || [])
  ];
  if (/宝宝|婴幼儿|0-3|月龄|亲肤|安全/.test(args.prompt)) {
    checks.push('提示词已包含宝宝服饰语境，仍需人工复核色差和结构。');
  } else {
    checks.push('提示词缺少宝宝服饰语境，建议补月龄、亲肤、安全、版型锁定。');
  }
  return [`${args.moduleName} 生成后复核`, ...checks.map((item) => `- ${item}`)].join('\n');
}

function babyAssetTags(moduleId: ModuleId, settings: AppSettings): string[] {
  const constraints = imageConstraints(settings);
  return [
    '宝宝服饰',
    '待复核',
    constraints.lockColor ? '锁色' : '未锁色',
    constraints.lockConstruction ? '锁版型' : '未锁版型',
    constraints.babySafety ? '安全约束' : '补安全约束',
    moduleId
  ];
}

function estimateDataUrlBytes(dataUrl?: string): number | null {
  if (!dataUrl) return null;
  const base64 = dataUrl.split(',')[1] || '';
  if (!base64) return null;
  const padding = base64.endsWith('==') ? 2 : base64.endsWith('=') ? 1 : 0;
  return Math.max(0, Math.floor(base64.length * 0.75) - padding);
}

function formatFileSize(bytes: number | null): string {
  if (bytes === null) return '未知大小';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
}

function formatAssetTime(value: number): string {
  return new Date(value).toLocaleString('zh-CN', {
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  });
}

function promptSummary(prompt: string): string {
  const normalized = prompt.replace(/\s+/g, ' ').trim();
  return normalized.length > 80 ? `${normalized.slice(0, 80)}...` : normalized || '无提示词记录';
}

type QualityLevel = 'ok' | 'warn' | 'bad';

interface QualityCheckItem {
  label: string;
  level: QualityLevel;
  detail: string;
}

interface AssetQualityAuditRow {
  item: GalleryItem;
  checks: QualityCheckItem[];
  score: number;
  riskCount: number;
  warnCount: number;
  issueCount: number;
  pixelLevel: QualityLevel;
}

function qualityLevelText(level: QualityLevel): string {
  if (level === 'ok') return '通过';
  if (level === 'warn') return '待补';
  return '风险';
}

function pixelTargetSummary(settings: AppSettings, ratio: Ratio = '1:1'): string {
  return `${settings.imageResolution} / ${ratioToSize(ratio, settings.imageResolution)}`;
}

function buildBabyQualityChecks(args: {
  settings: AppSettings;
  gallery?: GalleryItem[];
  referenceCount?: number;
  sku?: string;
  productName?: string;
  category?: string;
  fabric?: string;
  colors?: string;
  sizes?: string;
  sellingPoints?: string;
  note?: string;
  ratio?: Ratio;
}): QualityCheckItem[] {
  const constraints = imageConstraints(args.settings);
  const gallery = args.gallery || [];
  const imageAssets = gallery.filter((item) => item.type === 'image');
  const latestImage = [...imageAssets].sort((a, b) => b.createdAt - a.createdAt)[0];
  const target = parseSizeValue(latestImage?.targetSize || ratioToSize(args.ratio || '1:1', args.settings.imageResolution));
  const actualOk = Boolean(latestImage?.width && latestImage?.height && target && latestImage.width >= target.width && latestImage.height >= target.height);
  const hasProductBase = Boolean((args.productName || args.sku || '').trim());
  const hasCategory = Boolean((args.category || '').trim());
  const hasFabric = Boolean((args.fabric || '').trim());
  const hasColors = Boolean((args.colors || '').trim());
  const hasSizes = Boolean((args.sizes || '').trim());
  const safetyText = `${args.sellingPoints || ''}\n${args.note || ''}`;
  const hasSafety = /安全|A类|亲肤|柔软|透气|不勒|暗扣|无骨|无荧光|无小零件|换尿布|裆部/.test(safetyText);
  const referenceCount = args.referenceCount ?? 0;
  return [
    {
      label: '商品资料',
      level: hasProductBase && hasCategory ? 'ok' : 'warn',
      detail: hasProductBase && hasCategory ? '已填写商品名/SKU和品类。' : '建议补商品名、SKU或品类，避免生成结果无法归档。'
    },
    {
      label: '面料与颜色',
      level: hasFabric && hasColors ? 'ok' : 'warn',
      detail: hasFabric && hasColors ? '已提供面料和颜色，适合锁定质感与色差。' : '建议补面料和颜色，宝宝服饰浅色系容易偏灰或偏荧光。'
    },
    {
      label: '尺码/月龄',
      level: hasSizes ? 'ok' : 'warn',
      detail: hasSizes ? '已有尺码信息，可用于详情页和上架资料。' : '建议补 0-3岁月龄或尺码段，减少客服咨询成本。'
    },
    {
      label: '参考图',
      level: referenceCount > 0 || imageAssets.length > 0 ? 'ok' : 'bad',
      detail: referenceCount > 0 || imageAssets.length > 0 ? `已有 ${referenceCount || imageAssets.length} 个参考素材。` : '缺少参考图时，颜色、版型、图案一致性不可控。'
    },
    {
      label: '颜色/版型锁定',
      level: constraints.enabled && constraints.lockColor && constraints.lockPattern && constraints.lockConstruction ? 'ok' : 'bad',
      detail: constraints.enabled && constraints.lockColor && constraints.lockPattern && constraints.lockConstruction ? '全局锁色、锁图案、锁结构已开启。' : '建议开启全局锁色、锁图案、锁结构，避免 AI 改款。'
    },
    {
      label: '宝宝安全表达',
      level: constraints.babySafety && hasSafety ? 'ok' : 'warn',
      detail: constraints.babySafety && hasSafety ? '宝宝安全约束和安全卖点都已覆盖。' : '建议开启宝宝安全约束，并补亲肤、不勒、暗扣、换尿布等真实卖点。'
    },
    {
      label: '实际像素',
      level: latestImage ? (actualOk ? 'ok' : 'bad') : 'warn',
      detail: latestImage
        ? `${latestImage.filename}：${resolutionStatus(latestImage)}`
        : `当前目标 ${pixelTargetSummary(args.settings, args.ratio || '1:1')}，生成后会显示真实像素。`
    }
  ];
}

function buildBabyAssetQualityChecks(item: GalleryItem, settings: AppSettings): QualityCheckItem[] {
  const constraints = imageConstraints(settings);
  const target = parseSizeValue(item.targetSize || item.targetResolution || ratioToSize('1:1', settings.imageResolution));
  const actualOk = item.type !== 'image' || Boolean(item.width && item.height && target && item.width >= target.width && item.height >= target.height);
  const searchable = [item.filename, item.moduleName, item.prompt, item.note, item.tags?.join(' ')].filter(Boolean).join('\n');
  const hasBabyContext = /宝宝|婴幼儿|婴儿|0-3|月龄|亲肤|安全/.test(searchable);
  const hasLockContext = /颜色不偏|版型不变|锁色|锁版型|锁图案|锁结构|不改变|一致/.test(searchable);
  const hasDetailContext = /细节|领口|袖口|裆部|暗扣|扣子|拉链|刺绣|蕾丝|面料|纹理|印花/.test(searchable);
  const hasSafetyContext = /安全|亲肤|柔软|透气|不勒|无骨|暗扣|换尿布|无荧光|无小零件/.test(searchable);
  const hasReviewNote = /质检|复核|检查|颜色|版型|像素/.test(item.note || '');
  return [
    {
      label: '实际像素',
      level: item.type === 'image' ? (actualOk ? 'ok' : 'bad') : 'warn',
      detail: item.type === 'image'
        ? `${resolutionStatus(item)}；目标 ${target ? `${target.width} x ${target.height}` : item.targetResolution || settings.imageResolution}`
        : '非图片素材无需像素检查，发布前请检查平台格式。'
    },
    {
      label: '宝宝服饰语境',
      level: hasBabyContext ? 'ok' : 'warn',
      detail: hasBabyContext ? '素材记录包含宝宝服饰、月龄或安全相关信息。' : '建议补宝宝服饰、月龄或使用场景标签，方便后续检索和复核。'
    },
    {
      label: '颜色/版型一致',
      level: constraints.lockColor && constraints.lockConstruction && hasLockContext ? 'ok' : 'warn',
      detail: constraints.lockColor && constraints.lockConstruction && hasLockContext ? '锁色、锁版型信息已覆盖。' : '建议检查是否改色、改版型、改印花，并在备注里写明复核结论。'
    },
    {
      label: '关键细节',
      level: hasDetailContext ? 'ok' : 'warn',
      detail: hasDetailContext ? '已包含领口、袖口、面料、扣子或工艺细节线索。' : '建议补领口、袖口、裆部暗扣、面料纹理等细节图或备注。'
    },
    {
      label: '安全卖点',
      level: constraints.babySafety && hasSafetyContext ? 'ok' : 'warn',
      detail: constraints.babySafety && hasSafetyContext ? '宝宝安全约束和安全卖点已覆盖。' : '建议补亲肤、不勒、透气、暗扣、方便换尿布等家长关心点。'
    },
    {
      label: '复核记录',
      level: hasReviewNote ? 'ok' : 'warn',
      detail: hasReviewNote ? '已有质检或复核备注。' : '建议生成后记录色差、畸形、模糊、扣子/印花是否变化。'
    }
  ];
}

function buildBabyAssetQualityReport(rows: AssetQualityAuditRow[], scope: string): string {
  const riskyRows = rows.filter((row) => row.riskCount > 0);
  const warningRows = rows.filter((row) => row.warnCount > 0);
  const passedRows = rows.filter((row) => row.issueCount === 0);
  const lines = [
    '萌衣数创生成结果质检报告',
    `范围：${scope}`,
    `生成时间：${new Date().toLocaleString('zh-CN')}`,
    '',
    `素材数量：${rows.length}`,
    `风险素材：${riskyRows.length}`,
    `待补素材：${warningRows.length}`,
    `通过素材：${passedRows.length}`,
    ''
  ];
  rows.forEach((row, index) => {
    lines.push(`## ${index + 1}. ${row.item.filename}`);
    lines.push(`模块：${row.item.moduleName || '未记录'}`);
    lines.push(`类型：${row.item.type}`);
    lines.push(`像素：${resolutionStatus(row.item)}`);
    lines.push(`文件大小：${formatFileSize(estimateDataUrlBytes(row.item.dataUrl))}`);
    lines.push(`质检得分：${row.score}分`);
    lines.push(`风险/待补：${row.riskCount}/${row.warnCount}`);
    row.checks.forEach((check) => {
      lines.push(`- ${check.label}【${qualityLevelText(check.level)}】：${check.detail}`);
    });
    if (row.item.note) lines.push(`备注：${row.item.note}`);
    lines.push('');
  });
  lines.push('返修建议：优先处理风险素材，再补齐待补素材的备注、标签、像素或宝宝服饰安全信息。');
  return lines.join('\n');
}

function BabyQualityPanel(props: {
  title?: string;
  checks: QualityCheckItem[];
  compact?: boolean;
}) {
  const score = props.checks.length
    ? Math.round((props.checks.filter((item) => item.level === 'ok').length / props.checks.length) * 100)
    : 0;
  const riskCount = props.checks.filter((item) => item.level === 'bad').length;
  return (
    <section className={`baby-quality-panel ${props.compact ? 'compact' : ''}`}>
      <div className="baby-quality-head">
        <div>
          <span className="eyebrow">本地质检</span>
          <strong>{props.title || '宝宝服饰生成检查'}</strong>
        </div>
        <b className={riskCount > 0 ? 'warn' : 'ok'}>{score}分</b>
      </div>
      <div className="baby-quality-grid">
        {props.checks.map((item) => (
          <div className={`baby-quality-item ${item.level}`} key={item.label}>
            {item.level === 'ok' ? <CheckCircle2 size={16} /> : <AlertTriangle size={16} />}
            <div>
              <strong>{item.label}<span>{qualityLevelText(item.level)}</span></strong>
              <p>{item.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

const babyFlowStepKeywords = ['平铺白底主图', '宝宝场景图', '细节镜头', '详情页区块', '平台上架文案', '生成结果质检'];
const babyFlowStepTargets: Record<string, ModuleId> = {
  平铺白底主图: 'flatlay',
  宝宝场景图: 'indoor',
  细节镜头: 'flatlay',
  详情页区块: 'detail',
  平台上架文案: 'copywriting',
  生成结果质检: 'workspace'
};
const babyFlowAssetTypes: Record<string, Array<GalleryItem['type']>> = {
  平铺白底主图: ['image'],
  宝宝场景图: ['image'],
  细节镜头: ['image'],
  详情页区块: ['image', 'text'],
  平台上架文案: ['text'],
  生成结果质检: ['text']
};

function nextProductionStatus(status: ProductionTaskStatus): ProductionTaskStatus {
  if (status === 'todo') return 'doing';
  if (status === 'doing') return 'review';
  if (status === 'review') return 'done';
  return 'done';
}

function AssetPreviewModal(props: { item: GalleryItem; items?: GalleryItem[]; onSelect?: (item: GalleryItem) => void; onClose: () => void }) {
  const settings = useAppStore((state) => state.settings);
  const fileSize = formatFileSize(estimateDataUrlBytes(props.item.dataUrl));
  const resolution = props.item.width && props.item.height ? `${props.item.width} x ${props.item.height}` : '未检测';
  const ratio = props.item.width && props.item.height ? (props.item.width / props.item.height).toFixed(2) : '未知';
  const qualityChecks = buildBabyAssetQualityChecks(props.item, settings);
  const items = props.items?.length ? props.items : [props.item];
  const previewIndex = Math.max(0, items.findIndex((item) => item.id === props.item.id));
  const previewCount = items.length;
  const switchPreview = React.useCallback((direction: -1 | 1) => {
    if (!props.onSelect || previewCount <= 1) return;
    const nextIndex = (previewIndex + direction + previewCount) % previewCount;
    props.onSelect(items[nextIndex]);
  }, [items, previewCount, previewIndex, props.onSelect]);
  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') props.onClose();
      if (event.key === 'ArrowLeft') switchPreview(-1);
      if (event.key === 'ArrowRight') switchPreview(1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [props.onClose, switchPreview]);
  return (
    <div className="asset-preview-modal" role="dialog" aria-modal="true" onClick={props.onClose}>
      <div className="asset-preview-shell" onClick={(event) => event.stopPropagation()}>
        <div className="asset-preview-head">
          <div>
            <strong>{props.item.filename}</strong>
            <span>{props.item.moduleName} · {previewIndex + 1}/{previewCount}</span>
          </div>
          <button className="btn ghost" type="button" onClick={props.onClose}>关闭</button>
        </div>
        <div className="asset-preview-body">
          {previewCount > 1 && (
            <button className="asset-preview-nav prev" type="button" title="上一张" onClick={() => switchPreview(-1)}>
              <ChevronLeft size={24} />
            </button>
          )}
          {props.item.type === 'image' && props.item.dataUrl && <img src={props.item.dataUrl} alt={props.item.filename} />}
          {props.item.type === 'video' && props.item.dataUrl && <video src={props.item.dataUrl} controls autoPlay />}
          {props.item.text && <pre>{props.item.text}</pre>}
          {previewCount > 1 && (
            <button className="asset-preview-nav next" type="button" title="下一张" onClick={() => switchPreview(1)}>
              <ChevronRight size={24} />
            </button>
          )}
        </div>
        <div className="asset-preview-info">
          <span><b>分辨率</b>{resolution}</span>
          <span><b>比例</b>{ratio}</span>
          <span><b>文件大小</b>{fileSize}</span>
          <span><b>类型</b>{props.item.type}</span>
          <span><b>生成时间</b>{formatAssetTime(props.item.createdAt)}</span>
          <span><b>目标</b>{props.item.targetResolution || props.item.targetSize || '未指定'}</span>
          <p><b>提示词摘要</b>{promptSummary(props.item.prompt)}</p>
        </div>
        <div className="asset-preview-quality">
          <BabyQualityPanel title="当前素材质检" checks={qualityChecks} compact />
        </div>
      </div>
    </div>
  );
}

function BabyFlowQueuePanel(props: {
  tasks: ProductionTask[];
  gallery: GalleryItem[];
  updateTask: (taskId: string, patch: Partial<ProductionTask>) => void;
  createFlow: () => void;
  saveReport?: () => void;
  exportPack?: () => void;
  approveReady?: () => void;
  onSelectModule?: (moduleId: ModuleId) => void;
  onEnterStep?: (step: string, task?: ProductionTask) => void;
}) {
  const [previewAsset, setPreviewAsset] = React.useState<GalleryItem | null>(null);
  const [showOnlyGaps, setShowOnlyGaps] = React.useState(false);
  const flowTasks = babyFlowStepKeywords.map((keyword) => {
    const task = props.tasks.find((item) => item.title.includes(keyword) || item.note?.includes(keyword));
    const bindableAssets = props.gallery
      .filter((asset) => (babyFlowAssetTypes[keyword] || ['image', 'text', 'video']).includes(asset.type))
      .slice(0, 80);
    const linkedAsset = task?.linkedAssetId ? props.gallery.find((asset) => asset.id === task.linkedAssetId) : undefined;
    const requiredTypes = babyFlowAssetTypes[keyword] || ['image', 'text', 'video'];
    const gapReason = !task
      ? '缺任务'
      : !task.linkedAssetId
        ? requiredTypes.includes('image') && !requiredTypes.includes('text')
          ? '缺图片'
          : requiredTypes.includes('text') && !requiredTypes.includes('image')
            ? '缺文案'
            : '缺产出'
        : task.status === 'review'
          ? '待复核'
          : task.status === 'done'
            ? '已完成'
            : '待推进';
    return { keyword, task, bindableAssets, linkedAsset, gapReason };
  });
  const existingCount = flowTasks.filter((item) => item.task).length;
  const doneCount = flowTasks.filter((item) => item.task?.status === 'done').length;
  const linkedCount = flowTasks.filter((item) => Boolean(item.task?.linkedAssetId)).length;
  const reviewCount = flowTasks.filter((item) => item.task?.status === 'review').length;
  const missingCount = flowTasks.filter((item) => !item.task || !item.task.linkedAssetId).length;
  const visibleFlowTasks = showOnlyGaps ? flowTasks.filter((item) => item.gapReason !== '已完成') : flowTasks;
  const previewAssets = flowTasks.map((item) => item.linkedAsset).filter((item): item is GalleryItem => Boolean(item));
  return (
    <section className="baby-flow-queue">
      <div className="baby-quality-head">
        <div>
          <span className="eyebrow">执行队列</span>
          <strong>宝宝服饰一键生产流</strong>
        </div>
        <b className={doneCount === flowTasks.length ? 'ok' : 'warn'}>{doneCount}/{flowTasks.length}</b>
      </div>
      <div className="baby-flow-summary">
        <span><b>{existingCount}</b>已建任务</span>
        <span><b>{linkedCount}</b>已绑产出</span>
        <span><b>{reviewCount}</b>待审核</span>
        <span><b>{missingCount}</b>缺口</span>
        <button className={`asset-action-btn ${showOnlyGaps ? 'active' : ''}`} type="button" onClick={() => setShowOnlyGaps((value) => !value)}>
          {showOnlyGaps ? '显示全部' : '只看缺口'}
        </button>
        {props.saveReport && (
          <button className="asset-action-btn" type="button" onClick={props.saveReport}>
            导出检查
          </button>
        )}
        {props.exportPack && (
          <button className="asset-action-btn" type="button" disabled={linkedCount === 0} onClick={props.exportPack}>
            导出产出包
          </button>
        )}
        {props.approveReady && (
          <button className="asset-action-btn" type="button" disabled={reviewCount === 0} onClick={props.approveReady}>
            复核通过
          </button>
        )}
      </div>
      <div className="baby-flow-steps">
        {visibleFlowTasks.map((item, index) => (
          <div className={`baby-flow-step ${item.task?.status || 'missing'}`} key={item.keyword}>
            <span>{String(index + 1).padStart(2, '0')}</span>
            <div>
              <strong>{item.keyword}</strong>
              <p>{item.task ? item.task.note || '已加入生产任务。' : '还没有创建任务，点击一键生产流即可生成。'}</p>
              <div className="baby-flow-gap-row">
                <em className={`baby-flow-gap ${item.gapReason === '已完成' ? 'ok' : item.gapReason === '待复核' ? 'review' : 'warn'}`}>{item.gapReason}</em>
                {item.linkedAsset && <small>{item.linkedAsset.filename}</small>}
              </div>
            </div>
            {item.task ? (
              <div className="baby-flow-actions">
                <select value={item.task.status} onChange={(event) => props.updateTask(item.task!.id, { status: event.target.value as ProductionTaskStatus })}>
                  {productionStatusOptions.map((status) => <option key={status.value} value={status.value}>{status.label}</option>)}
                </select>
                <select
                  value={item.task.linkedAssetId || ''}
                  onChange={(event) => props.updateTask(item.task!.id, { linkedAssetId: event.target.value || undefined })}
                  title="手动绑定已有产出"
                >
                  <option value="">绑定产出</option>
                  {item.bindableAssets.length === 0 && <option value="" disabled>暂无合适产出</option>}
                  {item.bindableAssets.map((asset) => (
                    <option key={asset.id} value={asset.id}>{asset.filename}</option>
                  ))}
                </select>
                <button className="asset-action-btn" type="button" onClick={() => {
                  props.onEnterStep?.(item.keyword, item.task);
                  props.onSelectModule?.(babyFlowStepTargets[item.keyword]);
                }}>
                  进入
                </button>
                <button
                  className="asset-action-btn"
                  type="button"
                  disabled={!item.task.linkedAssetId}
                  onClick={() => {
                    const asset = props.gallery.find((candidate) => candidate.id === item.task?.linkedAssetId);
                    if (asset) setPreviewAsset(asset);
                  }}
                >
                  预览
                </button>
                <button className="asset-action-btn" type="button" disabled={item.task.status === 'done'} onClick={() => props.updateTask(item.task!.id, { status: nextProductionStatus(item.task!.status) })}>
                  推进
                </button>
              </div>
            ) : (
              <button className="asset-action-btn" type="button" onClick={props.createFlow}>创建</button>
            )}
          </div>
        ))}
      </div>
      {showOnlyGaps && visibleFlowTasks.length === 0 && (
        <p className="section-note">当前没有缺口，所有环节都可以进入最终交付检查。</p>
      )}
      {existingCount === 0 && (
        <p className="section-note">这组队列会把主图、场景图、细节图、详情页、上架文案和质检串起来，适合每天按步骤继续处理。</p>
      )}
      {previewAsset && (
        <AssetPreviewModal item={previewAsset} items={previewAssets} onSelect={setPreviewAsset} onClose={() => setPreviewAsset(null)} />
      )}
    </section>
  );
}

function WorkflowHintBanner(props: { moduleId: ModuleId }) {
  const activeWorkflowHint = useAppStore((state) => state.activeWorkflowHint);
  const clearActiveWorkflowHint = useAppStore((state) => state.clearActiveWorkflowHint);
  if (activeWorkflowHint?.targetModule !== props.moduleId) return null;
  return (
    <div className="workflow-hint-card">
      <div>
        <span>{activeWorkflowHint.source}</span>
        <strong>{activeWorkflowHint.title}</strong>
        <p>{activeWorkflowHint.detail}</p>
      </div>
      <button className="asset-action-btn" type="button" onClick={clearActiveWorkflowHint}>关闭</button>
    </div>
  );
}

function buildAssetDeliveryManifest(items: GalleryItem[], scope: string): string {
  const lines = [
    `萌衣数创本地资产交付清单`,
    `范围：${scope}`,
    `导出时间：${new Date().toLocaleString()}`,
    `资产数量：${items.length}`,
    ''
  ];
  items.forEach((item, index) => {
    lines.push(`## ${index + 1}. ${item.filename}`);
    lines.push(`类型：${item.type}`);
    lines.push(`来源模块：${item.moduleName}`);
    lines.push(`精选：${item.favorite ? '是' : '否'}`);
    lines.push(`标签：${item.tags?.length ? item.tags.join('，') : '无'}`);
    lines.push(`备注：${item.note || '无'}`);
    lines.push(`创建时间：${new Date(item.createdAt).toLocaleString()}`);
    if (item.prompt) {
      lines.push('');
      lines.push('提示词/处理说明：');
      lines.push(item.prompt);
    }
    if (item.text) {
      lines.push('');
      lines.push('文本内容：');
      lines.push(item.text.length > 4000 ? `${item.text.slice(0, 4000)}\n...（已截断，完整内容请单独保存该文本资产）` : item.text);
    }
    lines.push('');
  });
  return lines.join('\n');
}

const productionStatusLabels: Record<ProductionTaskStatus, string> = {
  todo: '待处理',
  doing: '制作中',
  review: '待审核',
  done: '已完成'
};

const productionStatusOptions: Array<Option<ProductionTaskStatus>> = [
  { value: 'todo', label: '待处理' },
  { value: 'doing', label: '制作中' },
  { value: 'review', label: '待审核' },
  { value: 'done', label: '已完成' }
];

const channelPlanStatusLabels: Record<ChannelPlanStatus, string> = {
  draft: '草稿',
  ready: '待发布',
  published: '已发布'
};

const channelPlanStatusOptions: Array<Option<ChannelPlanStatus>> = [
  { value: 'draft', label: '草稿' },
  { value: 'ready', label: '待发布' },
  { value: 'published', label: '已发布' }
];

function buildProductionTaskManifest(tasks: ProductionTask[], gallery: GalleryItem[]): string {
  const galleryMap = new Map(gallery.map((item) => [item.id, item]));
  const lines = [
    '萌衣数创本地生产任务交付清单',
    `导出时间：${new Date().toLocaleString()}`,
    `任务数量：${tasks.length}`,
    ''
  ];
  tasks.forEach((task, index) => {
    const asset = task.linkedAssetId ? galleryMap.get(task.linkedAssetId) : null;
    lines.push(`## ${index + 1}. ${task.title}`);
    lines.push(`状态：${productionStatusLabels[task.status]}`);
    lines.push(`模块：${task.moduleName || '未指定'}`);
    lines.push(`负责人：${task.owner || '未指定'}`);
    lines.push(`交付日期：${task.dueDate || '未指定'}`);
    lines.push(`关联素材：${asset ? `${asset.moduleName} / ${asset.filename}` : '未关联'}`);
    lines.push(`备注：${task.note || '无'}`);
    lines.push(`创建时间：${new Date(task.createdAt).toLocaleString()}`);
    lines.push(`更新时间：${new Date(task.updatedAt).toLocaleString()}`);
    lines.push('');
  });
  return lines.join('\n');
}

function buildProductionProgressReport(tasks: ProductionTask[], gallery: GalleryItem[]): string {
  const galleryMap = new Map(gallery.map((item) => [item.id, item]));
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const byStatus = productionStatusOptions.map((status) => ({
    status: status.value as ProductionTaskStatus,
    label: status.label,
    tasks: tasks.filter((task) => task.status === status.value)
  }));
  const moduleNames = Array.from(new Set(tasks.map((task) => task.moduleName || '未指定模块')));
  const doneCount = tasks.filter((task) => task.status === 'done').length;
  const overdueTasks = tasks.filter((task) => {
    if (!task.dueDate || task.status === 'done') return false;
    const due = new Date(`${task.dueDate}T00:00:00`);
    return Number.isFinite(due.getTime()) && due < today;
  });
  const upcomingTasks = tasks.filter((task) => {
    if (!task.dueDate || task.status === 'done') return false;
    const due = new Date(`${task.dueDate}T00:00:00`);
    if (!Number.isFinite(due.getTime())) return false;
    const diffDays = Math.ceil((due.getTime() - today.getTime()) / 86400000);
    return diffDays >= 0 && diffDays <= 7;
  });
  const lines = [
    '萌衣数创本地生产进度报告',
    `生成时间：${new Date().toLocaleString()}`,
    `任务总数：${tasks.length}`,
    `完成数量：${doneCount}`,
    `完成率：${tasks.length ? Math.round((doneCount / tasks.length) * 100) : 0}%`,
    `逾期未完成：${overdueTasks.length}`,
    `7天内待交付：${upcomingTasks.length}`,
    '',
    '## 状态统计'
  ];
  byStatus.forEach((group) => {
    lines.push(`- ${group.label}：${group.tasks.length}`);
  });
  lines.push('');
  lines.push('## 模块统计');
  moduleNames.forEach((moduleName) => {
    const moduleTasks = tasks.filter((task) => (task.moduleName || '未指定模块') === moduleName);
    const moduleDone = moduleTasks.filter((task) => task.status === 'done').length;
    lines.push(`- ${moduleName}：${moduleTasks.length} 项，已完成 ${moduleDone} 项`);
  });
  const appendTaskList = (title: string, list: ProductionTask[]) => {
    lines.push('');
    lines.push(title);
    if (list.length === 0) {
      lines.push('无');
      return;
    }
    list.forEach((task, index) => {
      const asset = task.linkedAssetId ? galleryMap.get(task.linkedAssetId) : null;
      lines.push(`### ${index + 1}. ${task.title}`);
      lines.push(`状态：${productionStatusLabels[task.status]}`);
      lines.push(`模块：${task.moduleName || '未指定'}`);
      lines.push(`负责人：${task.owner || '未指定'}`);
      lines.push(`交付日期：${task.dueDate || '未指定'}`);
      lines.push(`关联素材：${asset ? `${asset.moduleName} / ${asset.filename}` : '未关联'}`);
      lines.push(`备注：${task.note || '无'}`);
      lines.push('');
    });
  };
  appendTaskList('## 逾期未完成任务', overdueTasks);
  appendTaskList('## 7天内待交付任务', upcomingTasks);
  appendTaskList('## 待审核任务', tasks.filter((task) => task.status === 'review'));
  appendTaskList('## 制作中任务', tasks.filter((task) => task.status === 'doing'));
  return lines.join('\n');
}

function buildBusinessDeliveryAuditReport(
  gallery: GalleryItem[],
  skuProfiles: LocalSkuProfile[],
  productionTasks: ProductionTask[],
  channelPlans: ChannelPlan[]
): string {
  const galleryMap = new Map(gallery.map((item) => [item.id, item]));
  const skuMap = new Map(skuProfiles.map((profile) => [profile.id, profile]));
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const isOverdue = (dueDate?: string) => {
    if (!dueDate) return false;
    const due = new Date(`${dueDate}T00:00:00`);
    return Number.isFinite(due.getTime()) && due < today;
  };
  const assetCounts = {
    image: gallery.filter((item) => item.type === 'image').length,
    video: gallery.filter((item) => item.type === 'video').length,
    text: gallery.filter((item) => item.type === 'text').length,
    favorite: gallery.filter((item) => item.favorite).length
  };
  const untaggedAssets = gallery.filter((item) => !item.tags?.length);
  const assetsWithoutNote = gallery.filter((item) => !item.note?.trim());
  const skuMissingCover = skuProfiles.filter((profile) => !profile.coverAssetId || !galleryMap.has(profile.coverAssetId));
  const skuMissingSellingPoints = skuProfiles.filter((profile) => !profile.sellingPoints?.trim());
  const skuMissingProductBase = skuProfiles.filter((profile) => !profile.fabric?.trim() || !profile.colors?.trim() || !profile.sizes?.trim());
  const skuMissingAudience = skuProfiles.filter((profile) => !profile.targetAudience?.trim() || !profile.styleKeywords?.trim());
  const unfinishedTasks = productionTasks.filter((task) => task.status !== 'done');
  const overdueTasks = productionTasks.filter((task) => task.status !== 'done' && isOverdue(task.dueDate));
  const tasksWithoutOwner = productionTasks.filter((task) => !task.owner?.trim());
  const tasksWithoutDueDate = productionTasks.filter((task) => !task.dueDate);
  const tasksWithBrokenAsset = productionTasks.filter((task) => task.linkedAssetId && !galleryMap.has(task.linkedAssetId));
  const draftPlans = channelPlans.filter((plan) => plan.status === 'draft');
  const readyPlans = channelPlans.filter((plan) => plan.status === 'ready');
  const plansWithoutPublishDate = channelPlans.filter((plan) => !plan.publishDate);
  const plansWithoutSku = channelPlans.filter((plan) => !plan.skuProfileId);
  const plansWithBrokenSku = channelPlans.filter((plan) => plan.skuProfileId && !skuMap.has(plan.skuProfileId));
  const plansWithBrokenAsset = channelPlans.filter((plan) => plan.linkedAssetId && !galleryMap.has(plan.linkedAssetId));
  const openIssues =
    untaggedAssets.length +
    assetsWithoutNote.length +
    skuMissingCover.length +
    skuMissingSellingPoints.length +
    skuMissingProductBase.length +
    skuMissingAudience.length +
    unfinishedTasks.length +
    overdueTasks.length +
    tasksWithoutOwner.length +
    tasksWithoutDueDate.length +
    tasksWithBrokenAsset.length +
    draftPlans.length +
    readyPlans.length +
    plansWithoutPublishDate.length +
    plansWithoutSku.length +
    plansWithBrokenSku.length +
    plansWithBrokenAsset.length;
  const lines = [
    '萌衣数创本地业务交付总检报告',
    `生成时间：${new Date().toLocaleString()}`,
    '报告范围：本地资产库、商品/SKU档案、生产任务看板、发布/渠道计划',
    '说明：本报告用于检查本地素材、SKU、任务和发布计划，帮助完成宝宝服饰电商交付。',
    '',
    '## 总览',
    `资产总数：${gallery.length}（图片 ${assetCounts.image} / 视频 ${assetCounts.video} / 文本 ${assetCounts.text} / 精选 ${assetCounts.favorite}）`,
    `SKU档案：${skuProfiles.length}`,
    `生产任务：${productionTasks.length}（未完成 ${unfinishedTasks.length} / 逾期 ${overdueTasks.length}）`,
    `渠道计划：${channelPlans.length}（草稿 ${draftPlans.length} / 待发布 ${readyPlans.length}）`,
    `待处理问题点：${openIssues}`,
    ''
  ];
  const appendList = <T,>(title: string, list: T[], render: (item: T, index: number) => string) => {
    lines.push(title);
    if (list.length === 0) {
      lines.push('无');
      lines.push('');
      return;
    }
    list.forEach((item, index) => lines.push(render(item, index)));
    lines.push('');
  };
  appendList('## 素材库质量检查 - 未打标签素材', untaggedAssets, (item, index) => {
    return `${index + 1}. ${item.moduleName} / ${item.filename}`;
  });
  appendList('## 素材库质量检查 - 缺少备注素材', assetsWithoutNote, (item, index) => {
    return `${index + 1}. ${item.moduleName} / ${item.filename}`;
  });
  appendList('## SKU检查 - 缺封面或封面失效', skuMissingCover, (profile, index) => {
    return `${index + 1}. ${profile.sku || '未填写SKU'} / ${profile.productName || '未填写商品名'}`;
  });
  appendList('## SKU检查 - 缺核心卖点', skuMissingSellingPoints, (profile, index) => {
    return `${index + 1}. ${profile.sku || '未填写SKU'} / ${profile.productName || '未填写商品名'}`;
  });
  appendList('## SKU检查 - 面料/颜色/尺码不完整', skuMissingProductBase, (profile, index) => {
    return `${index + 1}. ${profile.sku || '未填写SKU'} / ${profile.productName || '未填写商品名'}（面料：${profile.fabric || '缺'}，颜色：${profile.colors || '缺'}，尺码：${profile.sizes || '缺'}）`;
  });
  appendList('## SKU检查 - 目标人群/风格关键词不完整', skuMissingAudience, (profile, index) => {
    return `${index + 1}. ${profile.sku || '未填写SKU'} / ${profile.productName || '未填写商品名'}（目标人群：${profile.targetAudience || '缺'}，风格关键词：${profile.styleKeywords || '缺'}）`;
  });
  appendList('## 生产任务检查 - 未完成任务', unfinishedTasks, (task, index) => {
    return `${index + 1}. ${task.title}（${productionStatusLabels[task.status]} / ${task.moduleName || '未指定模块'} / ${task.dueDate || '未定日期'}）`;
  });
  appendList('## 生产任务检查 - 逾期未完成', overdueTasks, (task, index) => {
    return `${index + 1}. ${task.title}（交付日期：${task.dueDate} / 负责人：${task.owner || '未指定'}）`;
  });
  appendList('## 生产任务检查 - 缺负责人', tasksWithoutOwner, (task, index) => {
    return `${index + 1}. ${task.title}（${productionStatusLabels[task.status]} / ${task.moduleName || '未指定模块'}）`;
  });
  appendList('## 生产任务检查 - 缺交付日期', tasksWithoutDueDate, (task, index) => {
    return `${index + 1}. ${task.title}（${productionStatusLabels[task.status]} / ${task.moduleName || '未指定模块'}）`;
  });
  appendList('## 生产任务检查 - 关联素材失效', tasksWithBrokenAsset, (task, index) => {
    return `${index + 1}. ${task.title}（素材ID：${task.linkedAssetId}）`;
  });
  appendList('## 渠道计划检查 - 草稿计划', draftPlans, (plan, index) => {
    return `${index + 1}. ${plan.title}（${plan.channel || '未指定渠道'} / ${plan.contentType || '未指定内容类型'}）`;
  });
  appendList('## 渠道计划检查 - 待发布计划', readyPlans, (plan, index) => {
    return `${index + 1}. ${plan.title}（发布时间：${plan.publishDate || '未定'}）`;
  });
  appendList('## 渠道计划检查 - 缺发布时间', plansWithoutPublishDate, (plan, index) => {
    return `${index + 1}. ${plan.title}（${channelPlanStatusLabels[plan.status]} / ${plan.channel || '未指定渠道'}）`;
  });
  appendList('## 渠道计划检查 - 未关联SKU', plansWithoutSku, (plan, index) => {
    return `${index + 1}. ${plan.title}（${plan.channel || '未指定渠道'} / ${plan.contentType || '未指定内容类型'}）`;
  });
  appendList('## 渠道计划检查 - 关联SKU失效', plansWithBrokenSku, (plan, index) => {
    return `${index + 1}. ${plan.title}（SKU ID：${plan.skuProfileId}）`;
  });
  appendList('## 渠道计划检查 - 关联素材失效', plansWithBrokenAsset, (plan, index) => {
    return `${index + 1}. ${plan.title}（素材ID：${plan.linkedAssetId}）`;
  });
  lines.push('## 建议下一步');
  const recommendations = [
    untaggedAssets.length ? `先给 ${untaggedAssets.length} 个素材补标签，便于按模块、SKU和渠道筛选交付。` : '',
    assetsWithoutNote.length ? `给 ${assetsWithoutNote.length} 个素材补备注，明确用途、版本和修改记录。` : '',
    skuMissingCover.length ? `为 ${skuMissingCover.length} 个SKU补封面素材，保证后续任务包和渠道计划能追踪主视觉。` : '',
    skuMissingSellingPoints.length || skuMissingProductBase.length ? '优先补齐SKU卖点、面料、颜色和尺码，再批量生成详情页、文案和短视频任务。' : '',
    overdueTasks.length ? `处理 ${overdueTasks.length} 个逾期任务，必要时调整交付日期或拆分任务。` : '',
    tasksWithoutOwner.length || tasksWithoutDueDate.length ? '给任务补负责人和交付日期，便于导出进度报告和交付排期。' : '',
    draftPlans.length || readyPlans.length ? '把草稿/待发布渠道计划补齐发布时间、关联SKU和素材，发布后切换为已发布。' : '',
    plansWithBrokenSku.length || plansWithBrokenAsset.length || tasksWithBrokenAsset.length ? '清理失效关联，重新选择本地SKU或资产库素材。' : ''
  ].filter(Boolean);
  if (recommendations.length === 0) {
    lines.push('当前本地业务数据没有明显缺口，可以导出素材包、SKU交付包和发布计划进入交付。');
  } else {
    recommendations.forEach((item, index) => lines.push(`${index + 1}. ${item}`));
  }
  return lines.join('\n');
}

function skuSearchKeys(profile: LocalSkuProfile): string[] {
  return [profile.sku, profile.productName].map((value) => value?.trim()).filter((value): value is string => Boolean(value));
}

function assetBelongsToSku(item: GalleryItem, profile: LocalSkuProfile): boolean {
  if (profile.coverAssetId && item.id === profile.coverAssetId) return true;
  const keys = skuSearchKeys(profile);
  if (keys.length === 0) return false;
  const haystack = [item.moduleName, item.filename, item.prompt, item.text, item.note, item.tags?.join(' ')]
    .filter(Boolean)
    .join('\n')
    .toLowerCase();
  return keys.some((key) => haystack.includes(key.toLowerCase()));
}

function taskBelongsToSku(task: ProductionTask, profile: LocalSkuProfile): boolean {
  if (profile.coverAssetId && task.linkedAssetId === profile.coverAssetId) return true;
  const keys = skuSearchKeys(profile);
  if (keys.length === 0) return false;
  const haystack = [task.title, task.moduleName, task.note].filter(Boolean).join('\n').toLowerCase();
  return keys.some((key) => haystack.includes(key.toLowerCase()));
}

function channelPlanBelongsToSku(plan: ChannelPlan, profile: LocalSkuProfile): boolean {
  if (plan.skuProfileId === profile.id) return true;
  if (profile.coverAssetId && plan.linkedAssetId === profile.coverAssetId) return true;
  const keys = skuSearchKeys(profile);
  if (keys.length === 0) return false;
  const haystack = [plan.title, plan.channel, plan.contentType, plan.hook, plan.contentBrief, plan.note].filter(Boolean).join('\n').toLowerCase();
  return keys.some((key) => haystack.includes(key.toLowerCase()));
}

function buildLaunchWaveReport(
  profiles: LocalSkuProfile[],
  productionTasks: ProductionTask[],
  channelPlans: ChannelPlan[],
  gallery: GalleryItem[],
  waveName: string,
  launchDate: string
): string {
  const cleanWaveName = waveName.trim() || '未命名上新批次';
  const totalTasks = profiles.flatMap((profile) => productionTasks.filter((task) => taskBelongsToSku(task, profile)));
  const totalPlans = profiles.flatMap((profile) => channelPlans.filter((plan) => channelPlanBelongsToSku(plan, profile)));
  const uniqueTaskIds = new Set(totalTasks.map((task) => task.id));
  const uniquePlanIds = new Set(totalPlans.map((plan) => plan.id));
  const uniqueAssetIds = new Set(
    profiles.flatMap((profile) => gallery.filter((item) => assetBelongsToSku(item, profile)).map((item) => item.id))
  );
  const doneTaskIds = new Set(totalTasks.filter((task) => task.status === 'done').map((task) => task.id));
  const publishedPlanIds = new Set(totalPlans.filter((plan) => plan.status === 'published').map((plan) => plan.id));
  const lines = [
    '萌衣数创本地上新批次作战表',
    `批次名称：${cleanWaveName}`,
    `计划上新日：${launchDate || '未设置'}`,
    `导出时间：${new Date().toLocaleString()}`,
    '说明：本作战表基于本地SKU档案、资产库、生产任务和渠道计划生成，不包含平台账号或交易数据。',
    '',
    '## 批次总览',
    `SKU数量：${profiles.length}`,
    `关联素材：${uniqueAssetIds.size}`,
    `关联生产任务：${uniqueTaskIds.size}（已完成 ${doneTaskIds.size}）`,
    `关联渠道计划：${uniquePlanIds.size}（已发布 ${publishedPlanIds.size}）`,
    ''
  ];
  if (profiles.length === 0) {
    lines.push('当前没有纳入批次的SKU。请先建立SKU档案，或调整批次SKU筛选条件。');
    return lines.join('\n');
  }
  lines.push('## SKU交付矩阵');
  profiles.forEach((profile, index) => {
    const assets = gallery.filter((item) => assetBelongsToSku(item, profile));
    const tasks = productionTasks.filter((task) => taskBelongsToSku(task, profile));
    const plans = channelPlans.filter((plan) => channelPlanBelongsToSku(plan, profile));
    const doneCount = tasks.filter((task) => task.status === 'done').length;
    const publishedCount = plans.filter((plan) => plan.status === 'published').length;
    const missingFields = [
      !profile.coverAssetId ? '封面素材' : '',
      !profile.sellingPoints?.trim() ? '核心卖点' : '',
      !profile.fabric?.trim() ? '面料' : '',
      !profile.colors?.trim() ? '颜色' : '',
      !profile.sizes?.trim() ? '尺码' : '',
      !profile.targetAudience?.trim() ? '目标人群' : '',
      !profile.styleKeywords?.trim() ? '风格关键词' : ''
    ].filter(Boolean);
    lines.push(`### ${index + 1}. ${profile.sku || '未填写SKU'} / ${profile.productName || '未填写商品名'}`);
    lines.push(`品类/季节：${profile.category || '未填品类'} / ${profile.season || '未填季节'}`);
    lines.push(`价格带：${profile.priceBand || '未填写'}`);
    lines.push(`核心卖点：${profile.sellingPoints || '未填写'}`);
    lines.push(`面料/颜色/尺码：${[profile.fabric, profile.colors, profile.sizes].filter(Boolean).join(' / ') || '未填写'}`);
    lines.push(`目标人群/风格：${[profile.targetAudience, profile.styleKeywords].filter(Boolean).join(' / ') || '未填写'}`);
    lines.push(`关联素材：${assets.length}`);
    lines.push(`生产任务：${tasks.length}（已完成 ${doneCount} / 未完成 ${tasks.length - doneCount}）`);
    lines.push(`渠道计划：${plans.length}（已发布 ${publishedCount} / 待处理 ${plans.length - publishedCount}）`);
    lines.push(`资料缺口：${missingFields.length ? missingFields.join('、') : '无'}`);
    if (tasks.length > 0) {
      lines.push('任务明细：');
      tasks.forEach((task) => {
        lines.push(`- ${productionStatusLabels[task.status]}｜${task.title}｜${task.dueDate || '未定日期'}｜${task.owner || '未指定负责人'}`);
      });
    }
    if (plans.length > 0) {
      lines.push('渠道明细：');
      plans.forEach((plan) => {
        lines.push(`- ${channelPlanStatusLabels[plan.status]}｜${plan.channel || '未指定渠道'}｜${plan.title}｜${plan.publishDate || '未定日期'}`);
      });
    }
    lines.push('');
  });
  lines.push('## 批次执行建议');
  lines.push('1. 先补齐缺封面、缺卖点、缺面料/颜色/尺码的SKU，再批量生成视觉和详情页任务。');
  lines.push('2. 对未完成任务补负责人和交付日期，按上新日倒排主图、详情页、文案、短视频和交付检查。');
  lines.push('3. 每个SKU至少准备小红书、抖音、私域/直播或店铺首页中的核心渠道计划，并关联主视觉素材。');
  lines.push('4. 批次交付前导出本地业务交付总检报告，清理失效关联和未发布计划。');
  return lines.join('\n');
}

function buildChannelPlanManifest(plans: ChannelPlan[], skuProfiles: LocalSkuProfile[], gallery: GalleryItem[]): string {
  const skuMap = new Map(skuProfiles.map((profile) => [profile.id, profile]));
  const galleryMap = new Map(gallery.map((item) => [item.id, item]));
  const lines = [
    '萌衣数创本地发布/渠道计划清单',
    `导出时间：${new Date().toLocaleString()}`,
    `计划数量：${plans.length}`,
    ''
  ];
  plans.forEach((plan, index) => {
    const sku = plan.skuProfileId ? skuMap.get(plan.skuProfileId) : null;
    const asset = plan.linkedAssetId ? galleryMap.get(plan.linkedAssetId) : null;
    lines.push(`## ${index + 1}. ${plan.title}`);
    lines.push(`渠道：${plan.channel || '未指定'}`);
    lines.push(`内容类型：${plan.contentType || '未指定'}`);
    lines.push(`状态：${channelPlanStatusLabels[plan.status]}`);
    lines.push(`发布时间：${plan.publishDate || '未指定'}`);
    lines.push(`关联SKU：${sku ? `${sku.sku} / ${sku.productName}` : '未关联'}`);
    lines.push(`关联素材：${asset ? `${asset.moduleName} / ${asset.filename}` : '未关联'}`);
    lines.push(`开场钩子：${plan.hook || '未填写'}`);
    lines.push(`内容方向：${plan.contentBrief || '未填写'}`);
    lines.push(`备注：${plan.note || '无'}`);
    lines.push(`更新时间：${new Date(plan.updatedAt).toLocaleString()}`);
    lines.push('');
  });
  return lines.join('\n');
}

function buildChannelContentBrief(plan: ChannelPlan, skuProfiles: LocalSkuProfile[], gallery: GalleryItem[]): string {
  const sku = plan.skuProfileId ? skuProfiles.find((profile) => profile.id === plan.skuProfileId) : null;
  const asset = plan.linkedAssetId ? gallery.find((item) => item.id === plan.linkedAssetId) : null;
  const productName = sku?.productName || plan.title;
  const sellingPoints = sku?.sellingPoints || plan.contentBrief || '围绕商品核心卖点展开';
  return [
    `# ${plan.title} 渠道内容底稿`,
    '',
    '## 发布计划',
    `渠道：${plan.channel || '未指定'}`,
    `内容类型：${plan.contentType || '未指定'}`,
    `发布时间：${plan.publishDate || '未指定'}`,
    `状态：${channelPlanStatusLabels[plan.status]}`,
    `关联素材：${asset ? `${asset.moduleName} / ${asset.filename}` : '未关联'}`,
    '',
    '## 关联商品',
    `SKU：${sku?.sku || '未关联'}`,
    `商品名称：${productName}`,
    `品类：${sku?.category || '未填写'}`,
    `价格带：${sku?.priceBand || '未填写'}`,
    `目标人群：${sku?.targetAudience || '未填写'}`,
    `风格关键词：${sku?.styleKeywords || '未填写'}`,
    `面料/颜色/尺码：${[sku?.fabric, sku?.colors, sku?.sizes].filter(Boolean).join(' / ') || '未填写'}`,
    '',
    '## 内容骨架',
    `开场钩子：${plan.hook || `为什么这件${productName}适合现在入手？`}`,
    `核心卖点：${sellingPoints}`,
    `内容方向：${plan.contentBrief || '围绕商品场景、上身效果、细节卖点和购买理由组织内容。'}`,
    '',
    '## 渠道执行稿',
    `标题建议：${productName}｜${plan.channel || '渠道'} ${plan.contentType || '内容'}发布`,
    '正文结构：',
    '1. 用场景痛点开头，说明目标人群为什么需要这件商品。',
    '2. 展示版型、面料、颜色和上身/使用效果。',
    '3. 补充搭配建议、适用场景和购买理由。',
    '4. 收尾引导收藏、咨询、进店或直播间查看。',
    '',
    '## 画面/素材建议',
    asset
      ? `优先使用关联素材“${asset.filename}”，根据渠道裁切成主图、封面或分镜画面。`
      : '优先从资产库选择主图、详情页图、短视频分镜或海报素材作为发布画面。',
    '需要补齐：首图/封面、细节图、上身图、场景图、卖点字幕或详情页挂载入口。',
    '',
    '## 本地备注',
    plan.note || '无'
  ].join('\n');
}

function buildSkuChannelPlanPack(profile: LocalSkuProfile): Array<Omit<ChannelPlan, 'id' | 'createdAt' | 'updatedAt'>> {
  const sku = profile.sku || '未填写SKU';
  const name = profile.productName || sku;
  const audience = profile.targetAudience || '目标用户';
  const sellingPoints = profile.sellingPoints || '商品核心卖点';
  const linkedAssetId = profile.coverAssetId;
  const baseBrief = [
    `SKU：${sku}`,
    `商品：${name}`,
    profile.category ? `品类：${profile.category}` : '',
    profile.priceBand ? `价格带：${profile.priceBand}` : '',
    profile.styleKeywords ? `风格关键词：${profile.styleKeywords}` : '',
    `核心卖点：${sellingPoints}`
  ].filter(Boolean).join('\n');
  return [
    {
      title: `${sku} 小红书种草图文`,
      channel: '小红书',
      contentType: '种草图文',
      status: 'draft',
      skuProfileId: profile.id,
      linkedAssetId,
      hook: `${audience}为什么会需要这件${name}？`,
      contentBrief: `${baseBrief}\n\n方向：用真实穿搭场景开头，讲上身效果、细节质感、搭配建议和收藏理由。`,
      note: '适合搭配主图、细节图、场景图发布。'
    },
    {
      title: `${sku} 抖音短视频脚本`,
      channel: '抖音',
      contentType: '短视频脚本',
      status: 'draft',
      skuProfileId: profile.id,
      linkedAssetId,
      hook: `3秒讲清这件${name}值不值得入手`,
      contentBrief: `${baseBrief}\n\n方向：开场痛点、上身展示、细节特写、搭配变化、结尾转化。`,
      note: '可衔接短视频模块生成分镜或视频。'
    },
    {
      title: `${sku} 私域朋友圈文案`,
      channel: '私域朋友圈',
      contentType: '私域文案',
      status: 'draft',
      skuProfileId: profile.id,
      linkedAssetId,
      hook: `${name}今日上新，适合${audience}`,
      contentBrief: `${baseBrief}\n\n方向：少广告感，先讲使用场景，再讲卖点，最后引导咨询尺码/颜色。`,
      note: '适合搭配 3-6 张图发朋友圈或企微群。'
    },
    {
      title: `${sku} 直播间讲解话术`,
      channel: '直播间',
      contentType: '直播话术',
      status: 'draft',
      skuProfileId: profile.id,
      linkedAssetId,
      hook: `这件${name}先看版型和面料`,
      contentBrief: `${baseBrief}\n\n方向：按痛点、版型、面料、颜色尺码、搭配建议、下单提醒组织讲解。`,
      note: '适合主播口播和场控提示。'
    },
    {
      title: `${sku} 店铺首页/详情挂载`,
      channel: '店铺首页',
      contentType: '详情页挂载',
      status: 'draft',
      skuProfileId: profile.id,
      linkedAssetId,
      hook: `${name}主推视觉入口`,
      contentBrief: `${baseBrief}\n\n方向：准备首页坑位图、详情页入口文案、卖点短句和跳转说明。`,
      note: '适合与详情页长图、海报和资产包一起交付。'
    }
  ];
}

function buildSkuProfileManifest(profiles: LocalSkuProfile[], gallery: GalleryItem[]): string {
  const galleryMap = new Map(gallery.map((item) => [item.id, item]));
  const lines = [
    '萌衣数创本地商品/SKU档案清单',
    `导出时间：${new Date().toLocaleString()}`,
    `商品数量：${profiles.length}`,
    ''
  ];
  profiles.forEach((profile, index) => {
    const cover = profile.coverAssetId ? galleryMap.get(profile.coverAssetId) : null;
    lines.push(`## ${index + 1}. ${profile.productName || profile.sku}`);
    lines.push(`SKU：${profile.sku || '未填写'}`);
    lines.push(`品类：${profile.category || '未填写'}`);
    lines.push(`季节/波段：${profile.season || '未填写'}`);
    lines.push(`卖点：${profile.sellingPoints || '未填写'}`);
    lines.push(`面料：${profile.fabric || '未填写'}`);
    lines.push(`颜色：${profile.colors || '未填写'}`);
    lines.push(`尺码：${profile.sizes || '未填写'}`);
    lines.push(`价格带：${profile.priceBand || '未填写'}`);
    lines.push(`目标人群：${profile.targetAudience || '未填写'}`);
    lines.push(`风格关键词：${profile.styleKeywords || '未填写'}`);
    lines.push(`封面素材：${cover ? `${cover.moduleName} / ${cover.filename}` : '未关联'}`);
    lines.push(`备注：${profile.note || '无'}`);
    lines.push(`更新时间：${new Date(profile.updatedAt).toLocaleString()}`);
    lines.push('');
  });
  return lines.join('\n');
}

function buildSkuProductionBrief(profile: LocalSkuProfile, gallery: GalleryItem[]): string {
  const cover = profile.coverAssetId ? gallery.find((item) => item.id === profile.coverAssetId) : null;
  return [
    `# ${profile.productName || profile.sku} 本地业务生产底稿`,
    '',
    '## 商品基础信息',
    `SKU/货号：${profile.sku || '未填写'}`,
    `商品名称：${profile.productName || '未填写'}`,
    `品类：${profile.category || '未填写'}`,
    `季节/波段：${profile.season || '未填写'}`,
    `价格带：${profile.priceBand || '未填写'}`,
    `封面素材：${cover ? `${cover.moduleName} / ${cover.filename}` : '未关联'}`,
    '',
    '## 商品约束',
    `面料：${profile.fabric || '未填写'}`,
    `颜色：${profile.colors || '未填写'}`,
    `尺码：${profile.sizes || '未填写'}`,
    `目标人群：${profile.targetAudience || '未填写'}`,
    `风格关键词：${profile.styleKeywords || '未填写'}`,
    '',
    '## 核心卖点',
    profile.sellingPoints || '未填写',
    '',
    '## 可直接用于详情页的要求',
    `围绕“${profile.productName || profile.sku}”生成电商详情页内容，必须保留 SKU、品类、颜色、面料、尺码和核心卖点，不要改成其他款式。`,
    '详情页建议覆盖：首屏利益点、面料细节、版型/上身效果、场景搭配、颜色尺码、卖点总结。',
    '',
    '## 可直接用于视觉生图的要求',
    `生成服装商业图时保持商品真实结构，优先表现：${profile.sellingPoints || '商品核心卖点'}。`,
    `视觉风格关键词：${profile.styleKeywords || '按商品定位保持真实电商质感'}。`,
    `目标人群与场景：${profile.targetAudience || '按商品定位选择合适场景'}。`,
    '',
    '## 可直接用于文案/短视频的要求',
    '输出文案时先讲用户场景，再讲版型和面料，最后给出购买理由；短视频脚本需要包含开场钩子、上身展示、细节特写、搭配建议和收尾转化。',
    '',
    '## 本地备注',
    profile.note || '无'
  ].join('\n');
}

function buildSkuProductionTaskPack(profile: LocalSkuProfile): Array<Omit<ProductionTask, 'id' | 'createdAt' | 'updatedAt'>> {
  const name = profile.productName || profile.sku || '未命名商品';
  const sku = profile.sku || '未填写SKU';
  const baseNote = [
    `SKU：${sku}`,
    `商品：${name}`,
    profile.category ? `品类：${profile.category}` : '',
    profile.season ? `季节/波段：${profile.season}` : '',
    profile.sellingPoints ? `核心卖点：${profile.sellingPoints}` : '',
    profile.fabric ? `面料：${profile.fabric}` : '',
    profile.colors ? `颜色：${profile.colors}` : '',
    profile.sizes ? `尺码：${profile.sizes}` : '',
    profile.styleKeywords ? `风格关键词：${profile.styleKeywords}` : ''
  ].filter(Boolean).join('\n');
  const linkedAssetId = profile.coverAssetId;
  return [
    {
      title: `${sku} 主图/平铺图生产`,
      moduleName: '平铺/精修',
      status: 'todo',
      linkedAssetId,
      note: `${baseNote}\n\n目标：生成可上架主图，锁定商品结构、颜色、面料和版型，不改变款式。`
    },
    {
      title: `${sku} 模特场景图生产`,
      moduleName: '室内/室外实拍',
      status: 'todo',
      linkedAssetId,
      note: `${baseNote}\n\n目标：生成适合目标人群的穿搭场景图，突出上身效果和核心卖点。`
    },
    {
      title: `${sku} 详情页长图内容`,
      moduleName: '详情页',
      status: 'todo',
      linkedAssetId,
      note: `${baseNote}\n\n目标：拆分首屏、面料、版型、颜色尺码、场景搭配和卖点总结，最终可拼接详情页长图。`
    },
    {
      title: `${sku} 商品文案与标题关键词`,
      moduleName: '视觉文案',
      status: 'todo',
      linkedAssetId,
      note: `${baseNote}\n\n目标：输出标题、卖点、详情页文案、平台种草文案和搜索关键词。`
    },
    {
      title: `${sku} 短视频脚本/分镜`,
      moduleName: '短视频',
      status: 'todo',
      linkedAssetId,
      note: `${baseNote}\n\n目标：输出开场钩子、上身展示、细节特写、搭配建议、转化收尾的短视频脚本。`
    },
    {
      title: `${sku} 交付检查与素材打包`,
      moduleName: '生产看板',
      status: 'todo',
      linkedAssetId,
      note: `${baseNote}\n\n目标：检查主图、详情页、文案、短视频素材是否齐全，补标签/备注后导出素材包。`
    }
  ];
}

function buildSkuDeliveryPackage(profiles: LocalSkuProfile[], gallery: GalleryItem[]): string {
  const lines = [
    '萌衣数创本地SKU批量交付包',
    `导出时间：${new Date().toLocaleString()}`,
    `SKU数量：${profiles.length}`,
    '',
    '## 批量生产说明',
    '本文件用于离线交接商品资料、视觉生产底稿和标准任务计划；不包含平台账号或交易数据。',
    ''
  ];
  profiles.forEach((profile, index) => {
    lines.push(`# ${index + 1}. ${profile.productName || profile.sku}`);
    lines.push('');
    lines.push('## 商品档案');
    lines.push(buildSkuProfileManifest([profile], gallery));
    lines.push('## 业务生产底稿');
    lines.push(buildSkuProductionBrief(profile, gallery));
    lines.push('');
    lines.push('## 标准生产任务包');
    buildSkuProductionTaskPack(profile).forEach((task, taskIndex) => {
      lines.push(`### ${taskIndex + 1}. ${task.title}`);
      lines.push(`模块：${task.moduleName}`);
      lines.push(`状态：${productionStatusLabels[task.status]}`);
      lines.push(`备注：${task.note || '无'}`);
      lines.push('');
    });
    lines.push('---');
    lines.push('');
  });
  return lines.join('\n');
}

function parseJsonObject<T>(raw: string): T {
  let text = raw.trim();
  if (text.startsWith('```')) {
    text = text.replace(/^```[a-zA-Z]*\s*/, '').replace(/\s*```$/, '').trim();
  }
  const first = text.indexOf('{');
  const last = text.lastIndexOf('}');
  if (first < 0 || last <= first) throw new Error('AI 返回内容不是有效 JSON');
  return JSON.parse(text.slice(first, last + 1)) as T;
}

function loadBrowserImage(dataUrl: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('图片读取失败'));
    img.src = dataUrl;
  });
}

async function splitDetailLongImage(dataUrl: string): Promise<string[]> {
  const img = await loadBrowserImage(dataUrl);
  const scaledWidth = Math.min(900, img.naturalWidth || img.width);
  const scaledHeight = Math.max(1, Math.round((img.naturalHeight || img.height) * (scaledWidth / (img.naturalWidth || img.width))));
  const analysisCanvas = document.createElement('canvas');
  analysisCanvas.width = scaledWidth;
  analysisCanvas.height = scaledHeight;
  const analysisContext = analysisCanvas.getContext('2d', { willReadFrequently: true });
  if (!analysisContext) throw new Error('无法创建图片分析画布');
  analysisContext.drawImage(img, 0, 0, scaledWidth, scaledHeight);
  const pixels = analysisContext.getImageData(0, 0, scaledWidth, scaledHeight).data;
  const sampleStep = Math.max(1, Math.floor(scaledWidth / 180));

  const rowVariance = (row: number) => {
    let r = 0;
    let g = 0;
    let b = 0;
    let count = 0;
    for (let x = 0; x < scaledWidth; x += sampleStep) {
      const offset = (row * scaledWidth + x) * 4;
      r += pixels[offset];
      g += pixels[offset + 1];
      b += pixels[offset + 2];
      count += 1;
    }
    const mr = r / count;
    const mg = g / count;
    const mb = b / count;
    let variance = 0;
    for (let x = 0; x < scaledWidth; x += sampleStep) {
      const offset = (row * scaledWidth + x) * 4;
      variance += Math.abs(pixels[offset] - mr) + Math.abs(pixels[offset + 1] - mg) + Math.abs(pixels[offset + 2] - mb);
    }
    return variance;
  };

  const chunks: string[] = [];
  const targetHeight = scaledWidth * (16 / 9);
  let currentY = 0;
  while (currentY < scaledHeight - 40 && chunks.length < 20) {
    const targetCut = currentY + targetHeight;
    let cutY = Math.min(scaledHeight, Math.round(targetCut));
    if (targetCut < scaledHeight) {
      const radius = Math.floor(targetHeight * 0.35);
      const searchStart = Math.max(currentY + 80, Math.floor(targetCut - radius));
      const searchEnd = Math.min(scaledHeight - 8, Math.floor(targetCut + radius));
      let bestScore = Number.POSITIVE_INFINITY;
      for (let row = searchStart; row <= searchEnd; row += 2) {
        const score = rowVariance(row) + Math.abs(row - targetCut) * 0.35;
        if (score < bestScore) {
          bestScore = score;
          cutY = row;
        }
      }
    }
    if (cutY <= currentY + 30) break;

    const sourceY = Math.round((currentY / scaledHeight) * (img.naturalHeight || img.height));
    const sourceH = Math.max(1, Math.round(((cutY - currentY) / scaledHeight) * (img.naturalHeight || img.height)));
    const sliceW = Math.min(768, img.naturalWidth || img.width);
    const sliceH = Math.max(1, Math.round(sourceH * (sliceW / (img.naturalWidth || img.width))));
    const sliceCanvas = document.createElement('canvas');
    sliceCanvas.width = sliceW;
    sliceCanvas.height = sliceH;
    const sliceContext = sliceCanvas.getContext('2d');
    if (!sliceContext) throw new Error('无法创建切片画布');
    sliceContext.fillStyle = '#ffffff';
    sliceContext.fillRect(0, 0, sliceW, sliceH);
    sliceContext.drawImage(img, 0, sourceY, img.naturalWidth || img.width, sourceH, 0, 0, sliceW, sliceH);
    chunks.push(sliceCanvas.toDataURL('image/jpeg', 0.82));
    currentY = cutY;
  }

  return chunks.length > 0 ? chunks : [dataUrl];
}

async function stitchDetailLongImage(slides: string[]): Promise<string> {
  if (slides.length < 2) {
    throw new Error('详情页长图拼接至少需要 2 张已生成页面');
  }
  const images = await Promise.all(slides.map((slide) => loadBrowserImage(slide)));
  const targetWidth = Math.min(1080, ...images.map((img) => img.naturalWidth || img.width));
  const scaled = images.map((img) => {
    const width = img.naturalWidth || img.width;
    const height = img.naturalHeight || img.height;
    return {
      img,
      width: targetWidth,
      height: Math.max(1, Math.round(height * (targetWidth / width)))
    };
  });
  const totalHeight = scaled.reduce((sum, item) => sum + item.height, 0);
  const canvas = document.createElement('canvas');
  canvas.width = targetWidth;
  canvas.height = totalHeight;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('无法创建详情页长图画布');
  context.fillStyle = '#ffffff';
  context.fillRect(0, 0, canvas.width, canvas.height);
  let y = 0;
  for (const item of scaled) {
    context.drawImage(item.img, 0, y, item.width, item.height);
    y += item.height;
  }
  return canvas.toDataURL('image/png', 1);
}

function normalizeDetailDisplayType(value: unknown): DetailPresetScreen['displayType'] {
  const normalized = String(value || '').trim();
  if (['model', 'product', 'text', 'graphic'].includes(normalized)) {
    return normalized as DetailPresetScreen['displayType'];
  }
  return 'graphic';
}

function createDetailPresetFromAnalysis(parsed: any): DetailPreset {
  const rawScreens = Array.isArray(parsed?.screens) ? parsed.screens : [];
  const screens = rawScreens.slice(0, 20).map((screen: any, index: number): DetailPresetScreen => ({
    index: index + 1,
    label: String(screen?.label || `页面 ${index + 1}`),
    style: String(screen?.style || '原长图视觉风格'),
    design: String(screen?.design || '沿用参考长图版式、字体、色彩和装饰元素'),
    copywriting: String(screen?.copywriting || '按当前商品重新生成对应页面文案'),
    layout: String(screen?.layout || '保持参考长图的空间结构和图文比例'),
    displayType: normalizeDetailDisplayType(screen?.displayType),
    generationPrompt: String(screen?.generationPrompt || 'Composite detail page. Recreate the analyzed ecommerce detail page layout with a new fashion product, preserving typography zones, product placement, color palette and commercial hierarchy.')
  }));
  if (screens.length === 0) throw new Error('AI 没有返回可用页面结构');
  return {
    id: `custom_detail_${Date.now()}`,
    name: String(parsed?.name || `自定义详情页预设 ${new Date().toLocaleTimeString()}`),
    overallStyle: String(parsed?.overallStyle || '由详情页长图分析得到的自定义视觉风格'),
    suitableCategories: String(parsed?.suitableCategories || '服装电商详情页'),
    screenCount: screens.length,
    colorPalette: String(parsed?.colorPalette || '参考长图主色系统'),
    suggestedRefInfo: String(parsed?.suggestedRefInfo || '产品正反面、细节图、模特图、尺码表'),
    screens
  };
}

function getStoryboardGrid(gridId: StoryboardGridId) {
  return storyboardGridOptions.find((item) => item.value === gridId) || storyboardGridOptions[0];
}

async function cutStoryboardIntoFrames(dataUrl: string, gridId: StoryboardGridId, caseTitle: string, ratio: Ratio): Promise<StoryboardFrame[]> {
  const grid = getStoryboardGrid(gridId);
  const img = await loadBrowserImage(dataUrl);
  const cellW = Math.floor((img.naturalWidth || img.width) / grid.cols);
  const cellH = Math.floor((img.naturalHeight || img.height) / grid.rows);
  const frames: StoryboardFrame[] = [];
  for (let row = 0; row < grid.rows; row += 1) {
    for (let col = 0; col < grid.cols; col += 1) {
      const index = row * grid.cols + col;
      const canvas = document.createElement('canvas');
      canvas.width = cellW;
      canvas.height = cellH;
      const context = canvas.getContext('2d');
      if (!context) continue;
      context.drawImage(img, col * cellW, row * cellH, cellW, cellH, 0, 0, cellW, cellH);
      frames.push({
        id: `storyboard_frame_${index}_${Date.now()}`,
        index: index + 1,
        dataUrl: canvas.toDataURL('image/png', 1),
        prompt: `Storyboard frame ${index + 1} for ${caseTitle}. Use this frame as the exact visual source for image-to-video generation. Preserve subject, garment, composition, shot intention and commercial rhythm. Target video aspect ratio ${ratio}.`
      });
    }
  }
  return frames;
}

function seekVideo(video: HTMLVideoElement, time: number): Promise<void> {
  return new Promise((resolve, reject) => {
    const cleanup = () => {
      video.removeEventListener('seeked', onSeeked);
      video.removeEventListener('error', onError);
    };
    const onSeeked = () => {
      cleanup();
      resolve();
    };
    const onError = () => {
      cleanup();
      reject(new Error('视频定位失败'));
    };
    video.addEventListener('seeked', onSeeked, { once: true });
    video.addEventListener('error', onError, { once: true });
    video.currentTime = time;
  });
}

function loadVideoMetadata(video: HTMLVideoElement, src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const cleanup = () => {
      video.removeEventListener('loadedmetadata', onLoaded);
      video.removeEventListener('error', onError);
    };
    const onLoaded = () => {
      cleanup();
      resolve();
    };
    const onError = () => {
      cleanup();
      reject(new Error('视频读取失败，请确认文件格式可播放'));
    };
    video.addEventListener('loadedmetadata', onLoaded, { once: true });
    video.addEventListener('error', onError, { once: true });
    video.src = src;
    video.load();
  });
}

async function extractVideoFrames(dataUrl: string, maxFrames = 8): Promise<string[]> {
  const video = document.createElement('video');
  video.muted = true;
  video.preload = 'metadata';
  video.crossOrigin = 'anonymous';
  await loadVideoMetadata(video, dataUrl);
  const duration = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 1;
  const width = video.videoWidth || 720;
  const height = video.videoHeight || 1280;
  const scale = Math.min(1, 720 / Math.max(width, height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(width * scale));
  canvas.height = Math.max(1, Math.round(height * scale));
  const context = canvas.getContext('2d');
  if (!context) throw new Error('无法创建视频抽帧画布');
  const count = Math.max(3, Math.min(maxFrames, Math.ceil(duration / 2)));
  const frames: string[] = [];
  for (let index = 0; index < count; index += 1) {
    const ratio = count === 1 ? 0 : index / (count - 1);
    const time = Math.min(Math.max(0, duration * ratio), Math.max(0, duration - 0.08));
    await seekVideo(video, time);
    context.drawImage(video, 0, 0, canvas.width, canvas.height);
    frames.push(canvas.toDataURL('image/jpeg', 0.82));
  }
  video.removeAttribute('src');
  video.load();
  return frames;
}

const assetUseTargets: Array<{ value: string; label: string; moduleId: ModuleId }> = [
  { value: '平铺摄影', label: '平铺摄影', moduleId: 'flatlay' },
  { value: '室内实拍', label: '室内实拍', moduleId: 'indoor' },
  { value: '室外拍摄', label: '室外拍摄', moduleId: 'outdoor' },
  { value: '修图工作室', label: '修图工作室', moduleId: 'retouch' },
  { value: '设计师', label: '设计师', moduleId: 'designer' },
  { value: '海报', label: '海报', moduleId: 'poster' },
  { value: '详情页产品图', label: '详情页产品图', moduleId: 'detail' },
  { value: '详情页长图模板', label: '详情页长图模板', moduleId: 'detail' },
  { value: '文案', label: '文案', moduleId: 'copywriting' },
  { value: '内容设计', label: '内容设计', moduleId: 'content' },
  { value: '企划大脑', label: '企划大脑', moduleId: 'planning' },
  { value: '业务增强', label: '业务增强', moduleId: 'commerce' },
  { value: '短视频', label: '短视频', moduleId: 'video' },
  { value: '本地工具', label: '本地工具', moduleId: 'tools' }
];

function ResultPanel(props: { onSelectModule: (moduleId: ModuleId) => void }) {
  const gallery = useAppStore((state) => state.gallery);
  const settings = useAppStore((state) => state.settings);
  const addGalleryItem = useAppStore((state) => state.addGalleryItem);
  const sendAssetToModule = useAppStore((state) => state.sendAssetToModule);
  const removeGalleryItem = useAppStore((state) => state.removeGalleryItem);
  const toggleGalleryFavorite = useAppStore((state) => state.toggleGalleryFavorite);
  const updateGalleryItemMeta = useAppStore((state) => state.updateGalleryItemMeta);
  const clearGallery = useAppStore((state) => state.clearGallery);
  const [assetType, setAssetType] = React.useState<'all' | GalleryItem['type']>('all');
  const [moduleFilter, setModuleFilter] = React.useState('all');
  const [query, setQuery] = React.useState('');
  const [favoriteOnly, setFavoriteOnly] = React.useState(false);
  const [assetViewMode, setAssetViewMode] = React.useState<'grid' | 'list'>('grid');
  const [previewItem, setPreviewItem] = React.useState<GalleryItem | null>(null);
  const [assetUseTarget, setAssetUseTarget] = React.useState(assetUseTargets[6].value);
  const [psdBusyId, setPsdBusyId] = React.useState('');
  const [psdStatus, setPsdStatus] = React.useState('');
  const resultListRef = React.useRef<HTMLDivElement | null>(null);
  const imageCount = gallery.filter((item) => item.type === 'image').length;
  const videoCount = gallery.filter((item) => item.type === 'video').length;
  const textCount = gallery.filter((item) => item.type === 'text').length;
  const favoriteCount = gallery.filter((item) => item.favorite).length;
  const modules = React.useMemo(() => Array.from(new Set(gallery.map((item) => item.moduleName))).filter(Boolean), [gallery]);
  const filteredGallery = gallery.filter((item) => {
    const normalizedQuery = query.trim().toLowerCase();
    const matchesType = assetType === 'all' || item.type === assetType;
    const matchesModule = moduleFilter === 'all' || item.moduleName === moduleFilter;
    const matchesFavorite = !favoriteOnly || item.favorite;
    const searchable = [item.moduleName, item.filename, item.prompt, item.text, item.note, item.tags?.join(' ')].filter(Boolean).join('\n').toLowerCase();
    const matchesQuery = !normalizedQuery || searchable.includes(normalizedQuery);
    return matchesType && matchesModule && matchesFavorite && matchesQuery;
  });
  React.useEffect(() => {
    const missing = gallery.filter((item) => item.type === 'image' && item.dataUrl && (!item.width || !item.height)).slice(0, 8);
    for (const item of missing) {
      readImageSize(item.dataUrl!)
        .then((size) => updateGalleryItemMeta(item.id, size))
        .catch(() => undefined);
    }
  }, [gallery, updateGalleryItemMeta]);
  const importLocalImages = async () => {
    const picked = await pickImages();
    for (const image of picked) {
      addGalleryItem({
        type: 'image',
        moduleName: '本地导入图片',
        filename: image.filename,
        dataUrl: image.dataUrl,
        prompt: 'local image imported into asset library'
      });
    }
    if (picked.length > 0) {
      setAssetType('image');
      setModuleFilter('all');
      setQuery('');
    }
  };
  const exportDeliveryManifest = () => {
    const scope = [
      favoriteOnly ? '精选资产' : '当前筛选资产',
      assetType !== 'all' ? `类型=${assetType}` : '',
      moduleFilter !== 'all' ? `模块=${moduleFilter}` : '',
      query.trim() ? `搜索=${query.trim()}` : ''
    ].filter(Boolean).join(' / ');
    const manifest = buildAssetDeliveryManifest(filteredGallery, scope || '当前筛选资产');
    saveTextContent(manifest, `asset_delivery_manifest_${Date.now()}.txt`);
  };
  const exportAssetPack = async () => {
    const scope = favoriteOnly ? '精选素材包' : '当前筛选素材包';
    const manifest = buildAssetDeliveryManifest(filteredGallery, scope);
    await window.cloudatlas.exportAssetPack({
      items: filteredGallery,
      manifest,
      folderName: `mengyi_asset_pack_${favoriteOnly ? 'favorite' : 'filtered'}_${Date.now()}`
    });
  };
  const saveAsset = (item: GalleryItem) => {
    if (item.text) {
      saveTextContent(item.text, item.filename);
      return;
    }
    if (item.dataUrl) {
      downloadGalleryItem(item.dataUrl, item.filename);
    }
  };
  const exportPsdAsset = async (item: GalleryItem) => {
    if (!item.dataUrl || item.type !== 'image') return;
    try {
      setPsdBusyId(item.id);
      setPsdStatus('正在生成 PSD 图层文件...');
      const imageData = await loadImageData(item.dataUrl);
      const result = await window.cloudatlas.exportPsdAsset({
        filename: item.filename,
        moduleName: item.moduleName,
        prompt: item.prompt,
        tags: item.tags,
        note: item.note,
        width: imageData.width,
        height: imageData.height,
        imageData: {
          width: imageData.width,
          height: imageData.height,
          data: imageData.data
        }
      });
      if (result.success) setPsdStatus(`PSD 已生成：${result.path || item.filename}`);
      else if (!result.cancelled) setPsdStatus(result.error || 'PSD 生成失败');
      else setPsdStatus('');
    } catch (error) {
      setPsdStatus(error instanceof Error ? error.message : String(error));
    } finally {
      setPsdBusyId('');
    }
  };
  const useAssetInModule = (item: GalleryItem) => {
    const target = assetUseTargets.find((option) => option.value === assetUseTarget) || assetUseTargets[0];
    sendAssetToModule(target.value, item);
    props.onSelectModule(target.moduleId);
  };
  const handleAssetWheel = (event: React.WheelEvent<HTMLElement>) => {
    const list = resultListRef.current;
    if (!list) return;
    event.preventDefault();
    event.stopPropagation();
    if (list.scrollHeight > list.clientHeight) {
      list.scrollBy({ top: event.deltaY, behavior: 'auto' });
    }
  };
  const selectedAssetTarget = assetUseTargets.find((target) => target.value === assetUseTarget) || assetUseTargets[0];
  return (
    <aside className="right-panel" onWheel={handleAssetWheel}>
      <div className="asset-head">
        <div>
          <span className="eyebrow">生成结果</span>
          <h2>本地资产库</h2>
          <p>图片、视频、文案会按九宫格沉淀到这里，可滚动预览、放大、下载和引用。</p>
        </div>
        <div className="asset-head-actions">
          <button className="btn" type="button" onClick={importLocalImages}>
            <ImagePlus size={16} /> 导入图片
          </button>
          <button className="btn ghost" type="button" onClick={clearGallery}>清空</button>
        </div>
      </div>
      <div className="asset-stats">
        <span><b>{gallery.length}</b> 全部</span>
        <span><b>{imageCount}</b> 图片</span>
        <span><b>{videoCount}</b> 视频</span>
        <span><b>{favoriteCount}</b> 精选</span>
      </div>
      <div className="asset-quick-bar">
        <span className="mode-pill"><Route size={14} /> 当前引用到 {selectedAssetTarget.label}</span>
        <span className="mode-pill"><Layers size={14} /> {assetViewMode === 'grid' ? '九宫格查看' : '列表查看'}</span>
      </div>
      <div className="asset-tools">
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="搜索素材、模块、提示词" />
        <div className="asset-filter-row">
          {([
            ['all', `全部 ${gallery.length}`],
            ['image', `图片 ${imageCount}`],
            ['video', `视频 ${videoCount}`],
            ['text', `文本 ${textCount}`]
          ] as const).map(([value, label]) => (
            <button className={`asset-filter ${assetType === value ? 'active' : ''}`} type="button" key={value} onClick={() => setAssetType(value)}>
              {label}
            </button>
          ))}
        </div>
        <div className="asset-filter-row compact">
          <button className={`asset-filter ${assetViewMode === 'grid' ? 'active' : ''}`} type="button" onClick={() => setAssetViewMode('grid')}>
            大图网格
          </button>
          <button className={`asset-filter ${assetViewMode === 'list' ? 'active' : ''}`} type="button" onClick={() => setAssetViewMode('list')}>
            紧凑列表
          </button>
        </div>
        <select value={moduleFilter} onChange={(event) => setModuleFilter(event.target.value)}>
          <option value="all">全部模块</option>
          {modules.map((moduleName) => <option key={moduleName} value={moduleName}>{moduleName}</option>)}
        </select>
        <select value={assetUseTarget} onChange={(event) => setAssetUseTarget(event.target.value)}>
          {assetUseTargets.map((target) => <option key={target.value} value={target.value}>引用到：{target.label}</option>)}
        </select>
        <button className={`asset-favorite-filter ${favoriteOnly ? 'active' : ''}`} type="button" onClick={() => setFavoriteOnly((value) => !value)}>
          <Star size={15} /> {favoriteOnly ? '正在查看精选' : `只看精选 ${favoriteCount}`}
        </button>
        <button className="asset-favorite-filter" type="button" disabled={filteredGallery.length === 0} onClick={exportDeliveryManifest}>
          <ClipboardList size={15} /> 导出交付清单
        </button>
        <button className="asset-favorite-filter" type="button" disabled={filteredGallery.length === 0} onClick={() => void exportAssetPack()}>
          <PackageCheck size={15} /> 导出素材包
        </button>
      </div>
      {psdStatus && <div className="status-box compact">{psdStatus}</div>}
      <div className={`result-list ${assetViewMode === 'grid' ? 'asset-grid-mode' : 'asset-list-mode'}`} ref={resultListRef}>
        {gallery.length === 0 && (
          <div className="empty empty-assets">
            <b>还没有生成结果</b>
            <span>上传素材并运行任意业务模块后，结果会自动进入资产库，支持保存到本地。</span>
            <div className="empty-tiles">{Array.from({ length: 9 }).map((_, index) => <i key={index} />)}</div>
          </div>
        )}
        {gallery.length > 0 && filteredGallery.length === 0 && (
          <div className="empty empty-assets">
            <b>没有匹配素材</b>
            <span>调整搜索词、类型或模块筛选后继续查看。</span>
          </div>
        )}
        {filteredGallery.map((item) => (
          <div className="result-card" key={item.id}>
            {(() => {
              const checks = buildBabyAssetQualityChecks(item, settings);
              const passed = checks.filter((check) => check.level === 'ok').length;
              const risk = checks.some((check) => check.level === 'bad');
              return (
                <div className={`asset-quality-badge ${risk ? 'warn' : 'ok'}`}>
                  <CheckCircle2 size={13} />
                  <span>质检 {passed}/{checks.length}</span>
                </div>
              );
            })()}
            {item.type === 'image' && item.dataUrl && (
              <button className="asset-preview-trigger" type="button" onClick={() => setPreviewItem(item)} title="点击放大预览">
                <img src={item.dataUrl} alt={item.filename} />
              </button>
            )}
            {item.type === 'video' && item.dataUrl && (
              <button className="asset-preview-trigger" type="button" onClick={() => setPreviewItem(item)} title="点击放大预览">
                <video src={item.dataUrl} muted />
              </button>
            )}
            {item.text && (
              <button className="asset-preview-trigger asset-text-preview" type="button" onClick={() => setPreviewItem(item)} title="点击放大预览">
                <pre>{item.text}</pre>
              </button>
            )}
            {item.type === 'image' && item.dataUrl && (
              <div className={`asset-dimension-row ${assetResolutionLevel(item)}`}>
                <span>{resolutionStatus(item)}</span>
                {item.targetResolution && <b>{item.targetResolution}</b>}
                <em>{assetResolutionAdvice(item)}</em>
              </div>
            )}
            {(item.tags?.length || item.note) && (
              <div className="asset-card-note">
                {item.tags?.length ? <div className="asset-tag-row">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div> : null}
                {item.note && <p>{item.note.length > 240 ? `${item.note.slice(0, 240)}...` : item.note}</p>}
              </div>
            )}
            <div className="asset-meta-editor">
              <input
                value={item.tags?.join(', ') || ''}
                onChange={(event) => updateGalleryItemMeta(item.id, {
                  tags: event.target.value.split(',').map((tag) => tag.trim()).filter(Boolean),
                  note: item.note
                })}
                placeholder="标签，用逗号分隔"
              />
              <input
                value={item.note || ''}
                onChange={(event) => updateGalleryItemMeta(item.id, { tags: item.tags || [], note: event.target.value })}
                placeholder="备注/SKU/用途"
              />
            </div>
            <div className="result-meta">
              <span>{item.moduleName}</span>
              <div className="result-actions">
                <button
                  className="asset-action-btn"
                  type="button"
                  title="保存到本地"
                  onClick={() => saveAsset(item)}
                >
                  <Download size={14} /> 保存
                </button>
                {(((item.type === 'image' || item.type === 'video') && item.dataUrl) || item.type === 'text') && (
                  <button className="asset-action-btn" type="button" title="放大预览" onClick={() => setPreviewItem(item)}>
                    <ImagePlus size={14} /> 预览
                  </button>
                )}
                {item.type === 'image' && item.dataUrl && (
                  <>
                    <button className="asset-action-btn" type="button" title="生成 Photoshop PSD 图层文件" disabled={psdBusyId === item.id} onClick={() => exportPsdAsset(item)}>
                      <Layers size={14} /> {psdBusyId === item.id ? '生成中' : 'PSD'}
                    </button>
                    <button className="asset-action-btn" type="button" title="引用到当前选择的功能页" onClick={() => useAssetInModule(item)}>
                      <Route size={14} /> 引用
                    </button>
                  </>
                )}
                <button
                  className={`icon-btn favorite ${item.favorite ? 'active' : ''}`}
                  type="button"
                  title={item.favorite ? '取消精选' : '标为精选'}
                  onClick={() => toggleGalleryFavorite(item.id)}
                >
                  <Star size={15} />
                </button>
                <button className="icon-btn danger" type="button" title="删除素材" onClick={() => removeGalleryItem(item.id)}>
                  <Eraser size={15} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      {previewItem && <AssetPreviewModal item={previewItem} items={filteredGallery} onSelect={setPreviewItem} onClose={() => setPreviewItem(null)} />}
    </aside>
  );
}

function useGenerateState() {
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState('');
  const [message, setMessage] = React.useState('');
  return { busy, setBusy, error, setError, message, setMessage };
}

function OperationStatusPanel(props: {
  busy: boolean;
  error: string;
  message: string;
  idleText: string;
  busyTitle?: string;
  successTitle?: string;
  progressSteps?: string[];
}) {
  const [copied, setCopied] = React.useState(false);
  const title = props.busy ? (props.busyTitle || '正在处理') : props.error ? '出现问题' : props.message ? (props.successTitle || '处理完成') : '等待开始';
  const badge = props.busy ? '处理中' : props.error ? '查看详情' : props.message ? '已完成' : '未开始';
  const copyError = async () => {
    if (!props.error) return;
    try {
      await navigator.clipboard.writeText(props.error);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 900);
    } catch {
      saveTextContent(props.error, `error_detail_${Date.now()}.txt`);
    }
  };
  return (
    <div className={`generation-status-card ${props.busy ? 'is-loading' : ''} ${props.error ? 'is-error' : ''} ${props.message && !props.busy && !props.error ? 'is-success' : ''}`}>
      <div className="generation-status-head">
        <span>{title}</span>
        <b>{badge}</b>
      </div>
      {props.busy && (
        <div className="skeleton-stack" aria-label="处理进度">
          <i /><i /><i />
        </div>
      )}
      {props.progressSteps?.length ? (
        <div className={`generation-progress-steps ${props.busy ? 'is-running' : ''}`}>
          {props.progressSteps.map((step, index) => (
            <span key={`${step}-${index}`} className={props.busy && index === 2 ? 'active' : props.message && !props.error ? 'done' : ''}>
              <b>{String(index + 1).padStart(2, '0')}</b>{step}
            </span>
          ))}
        </div>
      ) : null}
      {props.error && (
        <>
          <pre className="generation-error-detail">{props.error}</pre>
          <button className="asset-action-btn generation-error-copy" type="button" onClick={copyError}>
            <ClipboardList size={14} /> {copied ? '已复制' : '复制错误详情'}
          </button>
        </>
      )}
      {!props.error && props.message && <p>{props.message}</p>}
      {!props.busy && !props.error && !props.message && <p>{props.idleText}</p>}
    </div>
  );
}

function TextOutputPanel(props: {
  title: string;
  text: string;
  emptyTitle: string;
  emptyText: string;
  filename: string;
  prompt?: string;
  promptLabel?: string;
  assetModuleName?: string;
  assetNote?: string;
  assetTags?: string[];
  embedded?: boolean;
}) {
  const [copied, setCopied] = React.useState(false);
  const [savedToAsset, setSavedToAsset] = React.useState(false);
  const addGalleryItem = useAppStore((state) => state.addGalleryItem);
  const PanelTag = props.embedded ? 'div' : 'section';
  React.useEffect(() => setSavedToAsset(false), [props.text]);
  const copyText = async () => {
    if (!props.text) return;
    try {
      await navigator.clipboard.writeText(props.text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 900);
    } catch {
      saveTextContent(props.text, props.filename);
    }
  };
  const saveTextToAsset = () => {
    if (!props.text) return;
    addGalleryItem({
      type: 'text',
      moduleName: props.assetModuleName || props.title,
      filename: props.filename,
      text: props.text,
      prompt: props.prompt || props.title,
      tags: ['文本输出', props.title, ...(props.assetTags || [])],
      note: props.assetNote || '从结果面板手动存入资产库'
    });
    setSavedToAsset(true);
  };
  return (
    <PanelTag className={`${props.embedded ? '' : 'module-card '}prompt-card output-panel`}>
      <div className="panel-header">
        <strong>{props.title}</strong>
        <div className="result-actions compact-actions">
          <button className="asset-action-btn" type="button" disabled={!props.text} onClick={copyText}>
            <ClipboardList size={14} /> {copied ? '已复制' : '复制'}
          </button>
          <button className="asset-action-btn" type="button" disabled={!props.text} onClick={() => saveTextContent(props.text, props.filename)}>
            <Save size={14} /> 保存
          </button>
          <button className={`asset-action-btn ${savedToAsset ? 'active' : ''}`} type="button" disabled={!props.text} onClick={saveTextToAsset}>
            <PackageCheck size={14} /> {savedToAsset ? '已入库' : '入库'}
          </button>
        </div>
      </div>
      {props.text ? (
        <>
          <div className="output-meta">
            <span><b>{props.text.length}</b> 字符</span>
            <span>{props.filename}</span>
          </div>
          <textarea className="prompt-preview text-output" value={props.text} readOnly />
        </>
      ) : (
        <div className="empty-output-state">
          <b>{props.emptyTitle}</b>
          <span>{props.emptyText}</span>
          <div className="skeleton-stack" aria-hidden="true"><i /><i /><i /></div>
        </div>
      )}
      {props.prompt && (
        <details className="prompt-details">
          <summary>{props.promptLabel || '查看当前指令'}</summary>
          <PromptPreview prompt={props.prompt} />
        </details>
      )}
    </PanelTag>
  );
}

async function runImageGeneration(args: {
  settings: AppSettings;
  state: ReturnType<typeof useGenerateState>;
  images: UploadedImage[];
  prompt: string;
  ratio: Ratio;
  moduleId: ModuleId;
  moduleName: string;
  filenamePrefix: string;
  addGalleryItem: (item: Omit<GalleryItem, 'id' | 'createdAt'>) => GalleryItem;
  requireImages?: boolean;
  message?: string;
}) {
  const endpoint = args.settings.image;
  const endpointError = assertEndpoint(endpoint, '图像模型');
  if (endpointError) {
    args.state.setError(endpointError);
    return;
  }
  if (args.requireImages !== false && args.images.length === 0) {
    args.state.setError('请至少上传一张服装或场景参考图');
    return;
  }

  args.state.setBusy(true);
  args.state.setError('');
  args.state.setMessage(args.message || '正在生成...');
  const finalPrompt = withImageConstraints(args.prompt, args.settings);
  const targetSize = ratioToSize(args.ratio, args.settings.imageResolution);
  const res = await window.cloudatlas.generateImage({
    ...endpointPayload(endpoint),
    prompt: finalPrompt,
    referenceImages: args.images.map((img) => img.dataUrl),
    aspectRatio: args.ratio,
    size: targetSize,
    resolution: args.settings.imageResolution,
    thinkingMode: args.settings.thinkingMode
  });
  args.state.setBusy(false);
  if (!res.success || !res.images?.[0]) {
    args.state.setError(res.error || '生成失败，接口没有返回图片');
    return;
  }
  const size = await readImageSize(res.images[0]).catch(() => null);
  const reviewNote = buildBabyAssetReviewNote({
    moduleId: args.moduleId,
    moduleName: args.moduleName,
    ratio: args.ratio,
    targetSize,
    width: size?.width,
    height: size?.height,
    settings: args.settings,
    prompt: finalPrompt
  });
  const item = args.addGalleryItem({
    type: 'image',
    moduleName: args.moduleName,
    filename: `${args.filenamePrefix}_${Date.now()}.png`,
    dataUrl: res.images[0],
    prompt: finalPrompt,
    note: reviewNote,
    tags: babyAssetTags(args.moduleId, args.settings),
    width: size?.width,
    height: size?.height,
    targetSize,
    targetResolution: args.settings.imageResolution
  });
  markWorkflowStepReady(args.moduleId, item.id);
  args.state.setMessage('生成完成，已进入右侧资产库');
}

async function runTextAnalysis(args: {
  settings: AppSettings;
  state: ReturnType<typeof useGenerateState>;
  images: UploadedImage[];
  prompt: string;
  moduleName: string;
  filenamePrefix: string;
  addGalleryItem: (item: Omit<GalleryItem, 'id' | 'createdAt'>) => GalleryItem;
  setResultText: (text: string) => void;
  requireImages?: boolean;
  message?: string;
}) {
  const endpoint = args.settings.vision;
  const endpointError = assertEndpoint(endpoint, '视觉/文本模型');
  if (endpointError) {
    args.state.setError(endpointError);
    return false;
  }
  if (args.requireImages !== false && args.images.length === 0) {
    args.state.setError('请至少上传一张商品、参考或场景图片');
    return false;
  }

  args.state.setBusy(true);
  args.state.setError('');
  args.state.setMessage(args.message || '正在分析并生成文本...');
  const res = await window.cloudatlas.analyzeImage({
    ...endpointPayload(endpoint),
    prompt: args.prompt,
    referenceImages: args.images.map((img) => img.dataUrl),
    images: args.images.map((img) => img.dataUrl),
    temperature: 0.35
  });
  args.state.setBusy(false);
  if (!res.success || !res.text?.trim()) {
    args.state.setError(res.error || '文本生成失败，接口没有返回内容');
    return false;
  }
  args.setResultText(res.text);
  const item = args.addGalleryItem({
    type: 'text',
    moduleName: args.moduleName,
    filename: `${args.filenamePrefix}_${Date.now()}.txt`,
    text: res.text,
    prompt: args.prompt
  });
  args.state.setMessage(`${args.moduleName}已生成，并进入右侧资产库`);
  return item;
}

function endpointHealth(endpoint: AppSettings['image']) {
  const baseUrl = endpoint.baseUrl.trim();
  const apiKey = endpoint.apiKey.trim();
  const model = endpoint.model.trim();
  return {
    baseUrl,
    apiKeyMasked: apiKey ? `${apiKey.slice(0, 4)}***${apiKey.slice(-2)}` : '未填写',
    model,
    ready: Boolean(baseUrl && apiKey && model)
  };
}

function buildSettingsSummary(settings: AppSettings): string {
  const sections = ([
    ['图像生成/编辑', settings.image],
    ['视觉分析/文本', settings.vision],
    ['视频生成', settings.video]
  ] as const).map(([label, endpoint]) => {
    const health = endpointHealth(endpoint);
    return [
      `${label}`,
      `  Base URL: ${health.baseUrl || '未填写'}`,
      `  API Key: ${health.apiKeyMasked}`,
      `  模型: ${health.model || '未填写'}`,
      `  状态: ${health.ready ? '可用' : '未就绪'}`
    ].join('\n');
  });
  return [
    `运行模式: ${hasNativeRuntime() ? 'Electron 完整模式' : '浏览器预览模式'}`,
    `图像分辨率: ${settings.imageResolution}`,
    `思考模式: ${settings.thinkingMode}`,
    '',
    ...sections
  ].join('\n');
}

function cloneSettings(settings: AppSettings): AppSettings {
  return {
    image: { ...settings.image },
    vision: { ...settings.vision },
    video: { ...settings.video },
    imageResolution: settings.imageResolution,
    thinkingMode: settings.thinkingMode,
    imageConstraints: imageConstraints(settings)
  };
}

function ModuleShell(props: {
  moduleId?: ModuleId;
  title: string;
  busy: boolean;
  error: string;
  message: string;
  prompt: string;
  onGenerate: () => void;
  secondaryAction?: { label: string; onClick: () => void };
  children: React.ReactNode;
}) {
  const activeWorkflowHint = useAppStore((state) => state.activeWorkflowHint);
  const clearActiveWorkflowHint = useAppStore((state) => state.clearActiveWorkflowHint);
  const visibleHint = props.moduleId && activeWorkflowHint?.targetModule === props.moduleId ? activeWorkflowHint : null;
  const guide = getModuleGuide(props.moduleId);
  const savePrompt = () => {
    void window.cloudatlas.saveFile({ content: props.prompt, defaultName: `prompt_${Date.now()}.txt` });
  };

  return (
    <div className="workbench">
      <section className="module-card controls">
        <div className="module-title"><h2>{props.title}</h2></div>
        {visibleHint && (
          <div className="workflow-hint-card">
            <div>
              <span>{visibleHint.source}</span>
              <strong>{visibleHint.title}</strong>
              <p>{visibleHint.detail}</p>
            </div>
            <button className="asset-action-btn" type="button" onClick={clearActiveWorkflowHint}>关闭</button>
          </div>
        )}
        <div className="process-strip" aria-label="业务流程">
          {guide.process.map((step, index) => <span key={step}><b>{String(index + 1).padStart(2, '0')}</b> {step}</span>)}
        </div>
        <div className="operator-guide-panel">
          <strong>操作提示</strong>
          <div>
            {guide.tips.map((tip) => <span key={tip}>{tip}</span>)}
          </div>
        </div>
        {props.children}
        <ImageConstraintPanel />
        <div className="actions">
          <button className="btn primary" type="button" disabled={props.busy} onClick={props.onGenerate}>
            <Wand2 size={17} /> {props.busy ? '处理中...' : '立即生成'}
          </button>
          {props.secondaryAction && (
            <button className="btn" type="button" disabled={props.busy} onClick={props.secondaryAction.onClick}>
              <Film size={17} /> {props.secondaryAction.label}
            </button>
          )}
        </div>
        <OperationStatusPanel
          busy={props.busy}
          error={props.error}
          message={props.message}
          busyTitle="正在生成"
          successTitle="已完成"
          progressSteps={guide.progress}
          idleText="设置好商品图、场景、尺寸和锁定项后，点击生成。结果会自动进入右侧资产库。"
        />
      </section>
      <section className="module-card prompt-card">
        <div className="panel-header">
          <strong>提示词工程</strong>
          <button className="icon-btn" type="button" title="保存提示词" onClick={savePrompt}>
            <Save size={15} />
          </button>
        </div>
        <details className="prompt-details">
          <summary>查看当前生成指令</summary>
          <PromptPreview prompt={withImageConstraints(props.prompt, useAppStore.getState().settings)} />
        </details>
      </section>
    </div>
  );
}

function WorkspaceHeader({ active }: { active: ModuleId }) {
  const meta = moduleMeta[active];
  return (
    <section className="workspace-header">
      <div>
        <span className="eyebrow">萌衣数创</span>
        <h1>{meta.headline}</h1>
        <p>{meta.summary}</p>
      </div>
      <div className="status-pills">
        {meta.chips.map((chip) => <span key={chip}>{chip}</span>)}
      </div>
    </section>
  );
}

function RuntimeBanner() {
  if (hasNativeRuntime()) return null;
  return (
    <div className="runtime-banner">
      <AlertTriangle size={16} />
      <span>当前是浏览器预览模式：可检查界面和提示词，文件选择、本地工具、模型生成请用 Electron 完整模式运行。</span>
    </div>
  );
}

function AppTopBar(props: {
  active: ModuleId;
  sidebarCollapsed: boolean;
  assetPanelCollapsed: boolean;
  theme: 'light' | 'dark';
  onToggleSidebar: () => void;
  onToggleAssetPanel: () => void;
  onToggleTheme: () => void;
  onSelectModule: (id: ModuleId) => void;
}) {
  const gallery = useAppStore((state) => state.gallery);
  const settings = useAppStore((state) => state.settings);
  const meta = moduleMeta[props.active];
  const endpointReady = [settings.image, settings.vision, settings.video]
    .filter((endpoint) => endpoint.apiKey.trim() && endpoint.baseUrl.trim() && endpoint.model.trim()).length;
  const activeModule = modules.find((item) => item.id === props.active);
  return (
    <header className="app-topbar">
      <div className="topbar-left">
        <button className="icon-btn topbar-toggle" type="button" title={props.sidebarCollapsed ? '展开模块导航' : '收起模块导航'} onClick={props.onToggleSidebar}>
          <Menu size={18} />
        </button>
        <div className="topbar-title">
          <span className="eyebrow">萌衣数创</span>
          <strong>{meta.headline}</strong>
          <small className="topbar-subtitle">{meta.summary}</small>
        </div>
      </div>
      <nav className="top-workflow-tabs" aria-label="核心生产流程">
        {topWorkflowModules.map((moduleId) => {
          const item = modules.find((module) => module.id === moduleId);
          if (!item) return null;
          const Icon = item.icon;
          return (
            <button className={`top-workflow-tab ${props.active === moduleId ? 'active' : ''}`} type="button" key={moduleId} onClick={() => props.onSelectModule(moduleId)}>
              <Icon size={15} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
      <div className="topbar-status">
        <span className="mode-pill">
          <Sparkles size={14} />
          {activeModule?.label || '模块'}
        </span>
        <span>{gallery.length} 素材</span>
        <span>{endpointReady}/3 模型</span>
        <button className="asset-dock-toggle theme-toggle" type="button" onClick={props.onToggleTheme}>
          <SunMoon size={16} />
          {props.theme === 'light' ? '日间' : '夜间'}
        </button>
        <button className="asset-dock-toggle" type="button" onClick={props.onToggleAssetPanel}>
          {props.assetPanelCollapsed ? <PanelRightOpen size={16} /> : <PanelRightClose size={16} />}
          {props.assetPanelCollapsed ? '展开资产库' : '收起资产库'}
        </button>
      </div>
    </header>
  );
}

function HomeModule({ onSelect }: { onSelect: (id: ModuleId) => void }) {
  const gallery = useAppStore((state) => state.gallery);
  const settings = useAppStore((state) => state.settings);
  const endpointReady = (endpoint: AppSettings['image']) => Boolean(endpoint.apiKey.trim() && endpoint.baseUrl.trim() && endpoint.model.trim());
  const readyCount = [settings.image, settings.vision, settings.video].filter(endpointReady).length;
  const homeQualityChecks = buildBabyQualityChecks({
    settings,
    gallery,
    referenceCount: gallery.filter((item) => item.type === 'image').length,
    category: '0-3岁宝宝服饰',
    note: '首页总览',
    ratio: '1:1'
  });
  const workflow: Array<{ id: ModuleId; step: string; title: string; text: string; icon: React.ElementType }> = [
    { id: 'flatlay', step: '01', title: '平铺摄影', text: '上传服装参考图，锁定衣领、袖口、材质和版型，生成可上架的主图素材。', icon: Shirt },
    { id: 'indoor', step: '02', title: '室内实拍', text: '生成棚拍、居家、展厅和生活方式室内模特图，支持单张精选和九宫格。', icon: House },
    { id: 'outdoor', step: '03', title: '室外拍摄', text: '生成街拍、自然光、通勤、度假和轻户外场景图，保持服装一致性。', icon: PersonStanding },
    { id: 'retouch', step: '04', title: '修图工作室', text: '补齐 AI 精修、模特换图、九宫格精修和局部重绘的业务入口。', icon: Scissors },
    { id: 'designer', step: '05', title: '款式设计扩展', text: '把爆款延展、系列化设计、印花提取和制版图放进同一条设计链路。', icon: Sparkles },
    { id: 'content', step: '06', title: '内容设计', text: '从商品图生成小红书、抖音、私域、直播和活动内容包。', icon: PenLine },
    { id: 'poster', step: '07', title: '活动海报生产', text: '基于产品图生成节日、橱窗、品牌 campaign 海报，结果直接进入资产库。', icon: LayoutDashboard },
    { id: 'detail', step: '08', title: '详情页批量出图', text: '按风格和屏数连续生成详情页长图素材，适合电商页面快速搭建。', icon: ImagePlus },
    { id: 'copywriting', step: '09', title: '视觉文案生成', text: '读取商品图，生成卖点、标题关键词、详情页文案和短视频脚本。', icon: Route },
    { id: 'planning', step: '10', title: '企划大脑', text: '围绕上新、SKU、视觉路线和拍摄计划输出业务企划。', icon: ClipboardList },
    { id: 'thinking', step: '11', title: '思维大脑', text: '拆解参考图、卖点逻辑、风格 DNA、提示词节点和生成风险。', icon: Brain },
    { id: 'workspace', step: '12', title: '生产看板', text: '整理素材看板、任务拆解、生产流程、结果编排和交付说明。', icon: Network },
    { id: 'commerce', step: '13', title: '业务增强路线', text: '按 1.0.2 到 1.0.9 逐项补齐婴幼儿专项、上架资料、交付检查、详情区块和发布日历。', icon: PackageCheck },
    { id: 'video', step: '14', title: '短视频故事板', text: '按本地视频大师案例生成故事板，再把故事板或首图提交到你自己的视频模型中转接口。', icon: Film },
    { id: 'tools', step: '15', title: '本地后处理工具', text: 'RealESRGAN 超分、Vtracer 矢量化、FFmpeg 合并视频，结果直接进入资产库。', icon: Wrench }
  ];

  return (
    <div className="home-grid">
      <section className="home-hero">
        <div>
          <span className="eyebrow">宝宝服饰电商生产</span>
          <h2>从商品图到上架素材一站完成</h2>
          <p>围绕0-3岁宝宝服饰的真实拍摄感、柔和光影、安全表达、细节清楚、颜色不偏和版型不变，生产主图、场景图、详情页、短视频和平台文案。</p>
        </div>
        <div className="hero-actions">
          <button className="btn primary" type="button" onClick={() => onSelect('flatlay')}>
            <Wand2 size={17} /> 开始平铺精修
          </button>
          <button className="btn" type="button" onClick={() => onSelect('settings')}>
            <Settings size={17} /> 配置中转模型
          </button>
        </div>
      </section>

      <section className="ops-panel">
        <div className="ops-metric">
          <PackageCheck size={20} />
          <div><b>{gallery.length}</b><span>本地资产</span></div>
        </div>
        <div className="ops-metric">
          <Route size={20} />
          <div><b>15</b><span>业务模块</span></div>
        </div>
        <div className="ops-metric">
          <CheckCircle2 size={20} />
          <div><b>{readyCount}/3</b><span>模型端点</span></div>
        </div>
      </section>

      <section className="workflow-board">
        <div className="section-title">
          <span className="eyebrow">生产流程</span>
          <h2>素材生产入口</h2>
        </div>
        <div className="workflow-grid">
          {workflow.map((item) => {
            const Icon = item.icon;
            return (
              <button className="workflow-card" key={item.id} type="button" onClick={() => onSelect(item.id)}>
                <span className="workflow-step">{item.step}</span>
                <Icon size={22} />
                <strong>{item.title}</strong>
                <p>{item.text}</p>
              </button>
            );
          })}
        </div>
      </section>

      <section className="handoff-panel">
        <div className="section-title">
          <span className="eyebrow">质量重点</span>
          <h2>宝宝服饰重点检查</h2>
        </div>
        <div className="quality-list">
          <span>颜色不偏</span>
          <span>版型不变</span>
          <span>细节清楚</span>
          <span>安全表达</span>
        </div>
      </section>

      <BabyQualityPanel title="当前工作台准备度" checks={homeQualityChecks} />
    </div>
  );
}

function FlatlayModule() {
  const settings = useAppStore((state) => state.settings);
  const activeWorkflowHint = useAppStore((state) => state.activeWorkflowHint);
  const addGalleryItem = useAppStore((state) => state.addGalleryItem);
  const state = useGenerateState();
  const [images, setImages] = React.useState<UploadedImage[]>([]);
  const [mode, setMode] = React.useState('retouch');
  const [view, setView] = React.useState('front');
  const [scene, setScene] = React.useState('studio');
  const [ratio, setRatio] = React.useState<Ratio>('1:1');
  const [effect3d, setEffect3d] = React.useState('front_float');
  const [atmosphereMethod, setAtmosphereMethod] = React.useState('hanging');
  const [styleTags, setStyleTags] = React.useState<string[]>(['日系自然杂志']);
  const [lightTag, setLightTag] = React.useState<string[]>(['随机光线']);
  const [lampTag, setLampTag] = React.useState<string[]>(['随机灯光']);
  const [gridMode, setGridMode] = React.useState('none');
  const [customPrompt, setCustomPrompt] = React.useState('');
  const [detailText, setDetailText] = React.useState('');
  const prompt = withWorkflowHint(buildFlatlayPrompt({
    mode,
    scene,
    ratio,
    view,
    customPrompt,
    detailPrompt: buildGarmentDetailPrompt(detailText),
    effect3d: flatlay3dEffects.find((item) => item.id === effect3d)?.label,
    atmosphereMethod,
    styleTags,
    lightTag: lightTag[0],
    lampTag: lampTag[0],
    gridMode
  }), 'flatlay', activeWorkflowHint);

  const generate = async () => {
    const endpoint = settings.image;
    const endpointError = assertEndpoint(endpoint, '图像模型');
    if (endpointError) return state.setError(endpointError);
    if (images.length === 0) return state.setError('请至少上传一张服装参考图');

    state.setBusy(true);
    state.setError('');
    state.setMessage('正在生成...');
    const finalPrompt = withImageConstraints(prompt, settings);
    const targetSize = ratioToSize(ratio, settings.imageResolution);
    const res = await window.cloudatlas.generateImage({
      ...endpointPayload(endpoint),
      prompt: finalPrompt,
      referenceImages: images.map((img) => img.dataUrl),
      aspectRatio: ratio,
      size: targetSize,
      resolution: settings.imageResolution,
      thinkingMode: settings.thinkingMode
    });
    state.setBusy(false);
    if (!res.success || !res.images?.[0]) return state.setError(res.error || '生成失败，接口没有返回图片');
    const size = await readImageSize(res.images[0]).catch(() => null);
    const moduleName = '平铺/精修';
    const item = addGalleryItem({
      type: 'image',
      moduleName,
      filename: `flatlay_${Date.now()}.png`,
      dataUrl: res.images[0],
      prompt: finalPrompt,
      note: buildBabyAssetReviewNote({
        moduleId: 'flatlay',
        moduleName,
        ratio,
        targetSize,
        width: size?.width,
        height: size?.height,
        settings,
        prompt: finalPrompt
      }),
      tags: babyAssetTags('flatlay', settings),
      width: size?.width,
      height: size?.height,
      targetSize,
      targetResolution: settings.imageResolution
    });
    markWorkflowStepReady('flatlay', item.id);
    state.setMessage('生成完成');
  };

  return (
    <ModuleShell moduleId="flatlay" title="服装平铺/精修" busy={state.busy} error={state.error} message={state.message} onGenerate={generate} prompt={prompt}>
      <ImagePicker images={images} setImages={setImages} targetModule="平铺摄影" />
      <OptionCardGroup
        label="拍摄模式"
        value={mode}
        options={flatlayModes.map((item) => ({
          value: item.id,
          label: item.label,
          desc: item.id === 'retouch'
            ? '上传参考原图，AI直接去褶皱变平整，无需选角度。'
            : item.id === 'flatlay'
              ? '根据参考图生成各角度的平铺照片。'
              : item.id === '3d'
                ? '专业级隐形模特立体展示。'
                : '挂拍或随意平铺摆拍，自动搭配配饰、小物件、光线和背景。'
        }))}
        onChange={setMode}
      />
      {mode === '3d' && (
        <OptionCardGroup
          label="3D展示效果"
          value={effect3d}
          options={flatlay3dEffects.map((item) => ({ value: item.id, label: item.label }))}
          onChange={setEffect3d}
        />
      )}
      {mode === 'atmosphere' && (
        <OptionCardGroup
          label="氛围实拍方式"
          value={atmosphereMethod}
          options={flatlayAtmosphereMethods.map((item) => ({
            value: item.id,
            label: item.label,
            desc: item.id === 'hanging' ? '衣架挂拍服装效果，衣服工整，随机角度，搭配装饰配件。' : '平铺服装拍摄效果，随机角度，搭配陈列小物件。'
          }))}
          onChange={setAtmosphereMethod}
        />
      )}
      {mode !== '3d' && <SelectField label="拍摄视角" value={view} options={flatlayViews} onChange={setView} />}
      <OptionCardGroup label="背景场景" value={scene} options={sceneOptions} onChange={setScene} />
      {mode === 'atmosphere' && (
        <>
          <ChipGroup label="摆拍风格" values={styleTags} options={flatlayStyleOptions} onChange={setStyleTags} multi />
          <ChipGroup label="光线" values={lightTag} options={flatlayLightOptions} onChange={setLightTag} />
          <ChipGroup label="灯光" values={lampTag} options={flatlayLampOptions} onChange={setLampTag} />
        </>
      )}
      <OptionCardGroup label="宫格功能" value={gridMode} options={flatlayGridOptions.map((item) => ({ value: item.id, label: item.label }))} onChange={setGridMode} />
      <SelectField label="比例" value={ratio} options={ratioOptions()} onChange={setRatio} />
      <Field label="细节锁定说明">
        <textarea value={detailText} onChange={(e) => setDetailText(e.target.value)} placeholder="例如：领口使用参考图里的蕾丝边，袖口保持金属扣。" />
      </Field>
      <Field label="补充要求"><textarea value={customPrompt} onChange={(e) => setCustomPrompt(e.target.value)} /></Field>
      <PromptTemplatePanel scope="平铺精修" label="平铺细节" value={detailText} onApply={setDetailText} />
      <PromptTemplatePanel scope="平铺精修" label="平铺补充" value={customPrompt} onApply={setCustomPrompt} />
    </ModuleShell>
  );
}

function IndoorModule() {
  const settings = useAppStore((state) => state.settings);
  const activeWorkflowHint = useAppStore((state) => state.activeWorkflowHint);
  const addGalleryItem = useAppStore((state) => state.addGalleryItem);
  const state = useGenerateState();
  const [images, setImages] = React.useState<UploadedImage[]>([]);
  const [mode, setMode] = React.useState('single');
  const [scene, setScene] = React.useState('studio');
  const [realism, setRealism] = React.useState('commercial');
  const [ratio, setRatio] = React.useState<Ratio>('3:4');
  const [modelProfile, setModelProfile] = React.useState('年轻自然亚洲模特，身材比例真实，表情干净，适合服装电商展示');
  const [fitText, setFitText] = React.useState('');
  const [detailText, setDetailText] = React.useState('');
  const [customPrompt, setCustomPrompt] = React.useState('');
  const prompt = withWorkflowHint(buildIndoorShootPrompt({
    mode,
    scene,
    ratio,
    modelProfile,
    realism,
    customPrompt,
    detailPrompt: buildGarmentDetailPrompt(detailText),
    fitPrompt: buildGarmentFitPrompt(fitText)
  }), 'indoor', activeWorkflowHint);

  const generate = () => runImageGeneration({
    settings,
    state,
    images,
    prompt,
    ratio,
    moduleId: 'indoor',
    moduleName: '室内实拍',
    filenamePrefix: mode === 'grid9' ? 'indoor_grid9' : 'indoor',
    addGalleryItem,
    message: mode === 'grid9' ? '正在生成室内九宫格...' : '正在生成室内实拍...'
  });

  return (
    <ModuleShell moduleId="indoor" title="室内实拍" busy={state.busy} error={state.error} message={state.message} onGenerate={generate} prompt={prompt}>
      <ImagePicker images={images} setImages={setImages} targetModule="室内实拍" />
      <SelectField label="生成模式" value={mode} options={indoorShotModes} onChange={setMode} />
      <SelectField label="室内场景" value={scene} options={indoorSceneOptions} onChange={setScene} />
      <SelectField label="真人感逻辑" value={realism} options={realismOptions} onChange={setRealism} />
      <SelectField label="比例" value={ratio} options={ratioOptions()} onChange={setRatio} />
      <ModelProfilePanel modelProfile={modelProfile} setModelProfile={setModelProfile} fitText={fitText} setFitText={setFitText} />
      <Field label="模特参数"><textarea value={modelProfile} onChange={(e) => setModelProfile(e.target.value)} /></Field>
      <Field label="版型穿着控制"><textarea value={fitText} onChange={(e) => setFitText(e.target.value)} placeholder="例如：保持微宽松直筒版型，肩线自然下落，衣长到胯部，不能变成紧身款。" /></Field>
      <Field label="服装细节锁定"><textarea value={detailText} onChange={(e) => setDetailText(e.target.value)} placeholder="例如：领口、袖口、印花位置、扣子和面料纹理必须严格参考上传图。" /></Field>
      <Field label="附加 AI 指令"><textarea value={customPrompt} onChange={(e) => setCustomPrompt(e.target.value)} /></Field>
      <PromptTemplatePanel scope="室内实拍" label="室内细节" value={detailText} onApply={setDetailText} />
      <PromptTemplatePanel scope="室内实拍" label="室内补充" value={customPrompt} onApply={setCustomPrompt} />
    </ModuleShell>
  );
}

function OutdoorModule() {
  const settings = useAppStore((state) => state.settings);
  const activeWorkflowHint = useAppStore((state) => state.activeWorkflowHint);
  const addGalleryItem = useAppStore((state) => state.addGalleryItem);
  const state = useGenerateState();
  const [images, setImages] = React.useState<UploadedImage[]>([]);
  const [mode, setMode] = React.useState('single');
  const [scene, setScene] = React.useState('street');
  const [realism, setRealism] = React.useState('commercial');
  const [ratio, setRatio] = React.useState<Ratio>('3:4');
  const [modelProfile, setModelProfile] = React.useState('真实服装模特，身材比例自然，街拍动作松弛，保持服装版型清晰');
  const [fitText, setFitText] = React.useState('');
  const [detailText, setDetailText] = React.useState('');
  const [customPrompt, setCustomPrompt] = React.useState('');
  const prompt = withWorkflowHint(buildOutdoorShootPrompt({
    mode,
    scene,
    ratio,
    modelProfile,
    realism,
    customPrompt,
    detailPrompt: buildGarmentDetailPrompt(detailText),
    fitPrompt: buildGarmentFitPrompt(fitText)
  }), 'outdoor', activeWorkflowHint);

  const generate = () => runImageGeneration({
    settings,
    state,
    images,
    prompt,
    ratio,
    moduleId: 'outdoor',
    moduleName: '室外拍摄',
    filenamePrefix: mode === 'grid9' ? 'outdoor_grid9' : 'outdoor',
    addGalleryItem,
    message: mode === 'grid9' ? '正在生成室外九宫格...' : '正在生成室外拍摄...'
  });

  return (
    <ModuleShell moduleId="outdoor" title="室外拍摄" busy={state.busy} error={state.error} message={state.message} onGenerate={generate} prompt={prompt}>
      <ImagePicker images={images} setImages={setImages} targetModule="室外拍摄" />
      <SelectField label="生成模式" value={mode} options={outdoorShotModes} onChange={setMode} />
      <SelectField label="户外场景" value={scene} options={outdoorSceneOptions} onChange={setScene} />
      <SelectField label="真人感逻辑" value={realism} options={realismOptions} onChange={setRealism} />
      <SelectField label="比例" value={ratio} options={ratioOptions()} onChange={setRatio} />
      <ModelProfilePanel modelProfile={modelProfile} setModelProfile={setModelProfile} fitText={fitText} setFitText={setFitText} />
      <Field label="模特参数"><textarea value={modelProfile} onChange={(e) => setModelProfile(e.target.value)} /></Field>
      <Field label="版型穿着控制"><textarea value={fitText} onChange={(e) => setFitText(e.target.value)} placeholder="例如：风中只允许轻微摆动，裙摆长度保持到小腿，腰线位置不能上移。" /></Field>
      <Field label="服装细节锁定"><textarea value={detailText} onChange={(e) => setDetailText(e.target.value)} placeholder="例如：保持原图面料光泽、图案大小、口袋位置和衣摆长度。" /></Field>
      <Field label="附加 AI 指令"><textarea value={customPrompt} onChange={(e) => setCustomPrompt(e.target.value)} /></Field>
      <PromptTemplatePanel scope="室外拍摄" label="室外细节" value={detailText} onApply={setDetailText} />
      <PromptTemplatePanel scope="室外拍摄" label="室外补充" value={customPrompt} onApply={setCustomPrompt} />
    </ModuleShell>
  );
}

function RetouchModule() {
  const settings = useAppStore((state) => state.settings);
  const activeWorkflowHint = useAppStore((state) => state.activeWorkflowHint);
  const addGalleryItem = useAppStore((state) => state.addGalleryItem);
  const state = useGenerateState();
  const [images, setImages] = React.useState<UploadedImage[]>([]);
  const [mode, setMode] = React.useState('polish');
  const [ratio, setRatio] = React.useState<Ratio>('3:4');
  const [modelProfile, setModelProfile] = React.useState('真实服装模特，身材比例自然，保留原图人物气质和服装上身关系');
  const [poseText, setPoseText] = React.useState('');
  const [expressionText, setExpressionText] = React.useState('');
  const [fitText, setFitText] = React.useState('');
  const [detailText, setDetailText] = React.useState('');
  const [customPrompt, setCustomPrompt] = React.useState('');
  const prompt = withWorkflowHint(buildRetouchStudioPrompt({
    mode,
    ratio,
    poseText,
    expressionText,
    modelProfile,
    customPrompt,
    detailPrompt: buildGarmentDetailPrompt(detailText),
    fitPrompt: buildGarmentFitPrompt(fitText)
  }), 'retouch', activeWorkflowHint);

  const generate = () => runImageGeneration({
    settings,
    state,
    images,
    prompt,
    ratio,
    moduleId: 'retouch',
    moduleName: '修图工作室',
    filenamePrefix: mode === 'grid9' ? 'retouch_grid9' : mode === 'replace' ? 'replace_model' : 'retouch',
    addGalleryItem,
    message: mode === 'replace' ? '正在执行模特换图...' : mode === 'grid9' ? '正在生成九宫格精修...' : '正在执行商业精修...'
  });

  return (
    <ModuleShell moduleId="retouch" title="修图工作室" busy={state.busy} error={state.error} message={state.message} onGenerate={generate} prompt={prompt}>
      <ImagePicker images={images} setImages={setImages} targetModule="修图工作室" />
      <SelectField label="修图模式" value={mode} options={retouchModes} onChange={setMode} />
      <SelectField label="比例" value={ratio} options={ratioOptions()} onChange={setRatio} />
      <ModelProfilePanel modelProfile={modelProfile} setModelProfile={setModelProfile} fitText={fitText} setFitText={setFitText} />
      <Field label="模特参数"><textarea value={modelProfile} onChange={(e) => setModelProfile(e.target.value)} /></Field>
      <Field label="动作控制"><input value={poseText} onChange={(e) => setPoseText(e.target.value)} placeholder="例如：自然站姿、侧身回眸、走动抓拍" /></Field>
      <Field label="表情控制"><input value={expressionText} onChange={(e) => setExpressionText(e.target.value)} placeholder="例如：自然微笑、清冷高级、无表情" /></Field>
      <Field label="版型穿着控制"><textarea value={fitText} onChange={(e) => setFitText(e.target.value)} placeholder="例如：精修时保留原本宽松量、肩宽、衣长和下摆弧度，不要修成紧身。" /></Field>
      <Field label="服装细节锁定"><textarea value={detailText} onChange={(e) => setDetailText(e.target.value)} placeholder="说明哪些细节必须保持，哪些问题允许修复。" /></Field>
      <Field label="局部/换图/精修要求"><textarea value={customPrompt} onChange={(e) => setCustomPrompt(e.target.value)} /></Field>
    </ModuleShell>
  );
}

function DesignerModule() {
  const settings = useAppStore((state) => state.settings);
  const activeWorkflowHint = useAppStore((state) => state.activeWorkflowHint);
  const addGalleryItem = useAppStore((state) => state.addGalleryItem);
  const state = useGenerateState();
  const [images, setImages] = React.useState<UploadedImage[]>([]);
  const [task, setTask] = React.useState('expand');
  const [ratio, setRatio] = React.useState<Ratio>('1:1');
  const [category, setCategory] = React.useState('女装上衣');
  const [modelProfile, setModelProfile] = React.useState('真实服装模特，身材比例自然，展示新款设计的真实上身效果');
  const [fitText, setFitText] = React.useState('');
  const [detailText, setDetailText] = React.useState('');
  const [customPrompt, setCustomPrompt] = React.useState('');
  const prompt = withWorkflowHint(buildDesignerPrompt({
    task,
    ratio,
    category,
    modelProfile,
    customPrompt,
    detailPrompt: buildGarmentDetailPrompt(detailText),
    fitPrompt: buildGarmentFitPrompt(fitText)
  }), 'designer', activeWorkflowHint);

  const generate = async () => {
    const endpoint = settings.image;
    const endpointError = assertEndpoint(endpoint, '图像模型');
    if (endpointError) return state.setError(endpointError);
    if (images.length === 0) return state.setError('请上传 1-10 张参考图');

    state.setBusy(true);
    state.setError('');
    state.setMessage('正在生成设计...');
    const outputRatio: Ratio = task === 'extract4way' || task === 'extract11' ? '1:1' : ratio;
    const call = task === 'extract11' ? window.cloudatlas.editImage : window.cloudatlas.generateImage;
    const finalPrompt = withImageConstraints(prompt, settings);
    const targetSize = ratioToSize(outputRatio, settings.imageResolution);
    const res = await call({
      ...endpointPayload(endpoint),
      prompt: finalPrompt,
      imageData: images[0]?.dataUrl,
      referenceImages: images.map((img) => img.dataUrl),
      aspectRatio: outputRatio,
      size: targetSize,
      resolution: settings.imageResolution,
      thinkingMode: task === 'extract11' ? 'High' : settings.thinkingMode,
      background: 'opaque',
      outputFormat: 'png'
    });
    state.setBusy(false);
    if (!res.success || !res.images?.[0]) return state.setError(res.error || '生成失败，接口没有返回图片');
    const label = designerTasks.find((item) => item.id === task)?.label || '设计师';
    const size = await readImageSize(res.images[0]).catch(() => null);
    const item = addGalleryItem({
      type: 'image',
      moduleName: '设计师',
      filename: `designer_${task}_${Date.now()}.png`,
      dataUrl: res.images[0],
      prompt: finalPrompt,
      note: buildBabyAssetReviewNote({
        moduleId: 'designer',
        moduleName: '设计师',
        ratio: outputRatio,
        targetSize,
        width: size?.width,
        height: size?.height,
        settings,
        prompt: finalPrompt
      }),
      tags: babyAssetTags('designer', settings),
      width: size?.width,
      height: size?.height,
      targetSize,
      targetResolution: settings.imageResolution
    });
    markWorkflowStepReady('designer', item.id);
    state.setMessage(`${label}完成，已进入右侧资产库`);
  };

  return (
    <ModuleShell moduleId="designer" title="设计师" busy={state.busy} error={state.error} message={state.message} onGenerate={generate} prompt={prompt}>
      <ImagePicker images={images} setImages={setImages} targetModule="设计师" />
      <SelectField label="任务" value={task} options={designerTasks} onChange={setTask} />
      <Field label="品类"><input value={category} onChange={(e) => setCategory(e.target.value)} /></Field>
      <SelectField label="比例" value={ratio} options={ratioOptions()} onChange={setRatio} />
      <ModelProfilePanel modelProfile={modelProfile} setModelProfile={setModelProfile} fitText={fitText} setFitText={setFitText} />
      <Field label="模特参数"><textarea value={modelProfile} onChange={(e) => setModelProfile(e.target.value)} placeholder="仅对爆款延续、系列、灵感、搭配类任务生效；线稿/印花/制版图不会强行加入模特。" /></Field>
      <Field label="版型控制"><textarea value={fitText} onChange={(e) => setFitText(e.target.value)} placeholder="例如：延续原款廓形，肩宽和衣长不变，只允许袖口/领口做轻微变化。" /></Field>
      <Field label="设计细节锁定"><textarea value={detailText} onChange={(e) => setDetailText(e.target.value)} placeholder="例如：保留原款门襟结构、口袋位置和面料纹理，新增辅料只能放在袖口。" /></Field>
      <Field label="补充要求"><textarea value={customPrompt} onChange={(e) => setCustomPrompt(e.target.value)} /></Field>
    </ModuleShell>
  );
}

function PosterModule() {
  const settings = useAppStore((state) => state.settings);
  const activeWorkflowHint = useAppStore((state) => state.activeWorkflowHint);
  const addGalleryItem = useAppStore((state) => state.addGalleryItem);
  const state = useGenerateState();
  const [images, setImages] = React.useState<UploadedImage[]>([]);
  const [mode, setMode] = React.useState('smart');
  const [ratio, setRatio] = React.useState<Ratio>('3:4');
  const [holiday, setHoliday] = React.useState('五一劳动节');
  const [customPrompt, setCustomPrompt] = React.useState('');
  const prompt = withWorkflowHint(buildPosterPrompt({ mode, ratio, customPrompt, holiday, language: 'Simplified Chinese' }), 'poster', activeWorkflowHint);

  const generate = async () => {
    const endpoint = settings.image;
    const endpointError = assertEndpoint(endpoint, '图像模型');
    if (endpointError) return state.setError(endpointError);
    if (mode !== 'window' && images.length === 0) return state.setError('请上传产品图或海报参考图');

    state.setBusy(true);
    state.setError('');
    state.setMessage('正在生成海报...');
    const finalPrompt = withImageConstraints(prompt, settings);
    const targetSize = ratioToSize(ratio, settings.imageResolution);
    const res = await window.cloudatlas.generateImage({
      ...endpointPayload(endpoint),
      prompt: finalPrompt,
      referenceImages: images.map((img) => img.dataUrl),
      aspectRatio: ratio,
      size: targetSize,
      resolution: settings.imageResolution,
      thinkingMode: settings.thinkingMode
    });
    state.setBusy(false);
    if (!res.success || !res.images?.[0]) return state.setError(res.error || '生成失败，接口没有返回图片');
    const size = await readImageSize(res.images[0]).catch(() => null);
    const item = addGalleryItem({
      type: 'image',
      moduleName: '海报',
      filename: `poster_${Date.now()}.png`,
      dataUrl: res.images[0],
      prompt: finalPrompt,
      note: buildBabyAssetReviewNote({
        moduleId: 'poster',
        moduleName: '海报',
        ratio,
        targetSize,
        width: size?.width,
        height: size?.height,
        settings,
        prompt: finalPrompt
      }),
      tags: babyAssetTags('poster', settings),
      width: size?.width,
      height: size?.height,
      targetSize,
      targetResolution: settings.imageResolution
    });
    markWorkflowStepReady('poster', item.id);
    state.setMessage('海报生成完成，已进入右侧资产库');
  };

  return (
    <ModuleShell moduleId="poster" title="海报设计" busy={state.busy} error={state.error} message={state.message} onGenerate={generate} prompt={prompt}>
      <ImagePicker images={images} setImages={setImages} targetModule="海报" />
      <SelectField label="模式" value={mode} options={posterModes} onChange={setMode} />
      <SelectField label="比例" value={ratio} options={ratioOptions()} onChange={setRatio} />
      <Field label="节日/主题"><input value={holiday} onChange={(e) => setHoliday(e.target.value)} /></Field>
      <Field label="补充要求"><textarea value={customPrompt} onChange={(e) => setCustomPrompt(e.target.value)} /></Field>
    </ModuleShell>
  );
}

function DetailModule() {
  const settings = useAppStore((state) => state.settings);
  const activeWorkflowHint = useAppStore((state) => state.activeWorkflowHint);
  const addGalleryItem = useAppStore((state) => state.addGalleryItem);
  const customDetailPresets = useAppStore((state) => state.customDetailPresets);
  const addCustomDetailPreset = useAppStore((state) => state.addCustomDetailPreset);
  const removeCustomDetailPreset = useAppStore((state) => state.removeCustomDetailPreset);
  const state = useGenerateState();
  const [images, setImages] = React.useState<UploadedImage[]>([]);
  const [templateImages, setTemplateImages] = React.useState<UploadedImage[]>([]);
  const [presetId, setPresetId] = React.useState(detailPresets[0].id);
  const [screenNumber, setScreenNumber] = React.useState('1');
  const [ratio, setRatio] = React.useState<Ratio>('9:16');
  const [language, setLanguage] = React.useState('Simplified Chinese');
  const [customPrompt, setCustomPrompt] = React.useState('');
  const [resultText, setResultText] = React.useState('');
  const [detailSlideImages, setDetailSlideImages] = React.useState<Array<{ screenIndex: number; label: string; dataUrl: string; filename: string }>>([]);
  const [presetEditor, setPresetEditor] = React.useState<DetailPreset | null>(null);
  const allDetailPresets = React.useMemo(() => [...customDetailPresets, ...detailPresets], [customDetailPresets]);
  const selectedPreset = allDetailPresets.find((preset) => preset.id === presetId) || allDetailPresets[0] || detailPresets[0];
  const selectedIsCustom = customDetailPresets.some((preset) => preset.id === selectedPreset.id);
  const screenIndex = Math.max(0, Math.min(selectedPreset.screens.length - 1, Number(screenNumber) - 1 || 0));
  const selectedScreen = selectedPreset.screens[screenIndex] || selectedPreset.screens[0];
  const deckBriefPrompt = buildDetailPresetDeckBrief({
    presetId,
    preset: selectedPreset,
    ratio,
    pageCount: selectedPreset.screenCount,
    customPrompt
  });
  const slidePrompt = buildDetailPresetSlidePrompt({
    presetId,
    preset: selectedPreset,
    screenIndex,
    ratio,
    customPrompt,
    language
  });
  const prompt = withWorkflowHint(`${deckBriefPrompt}\n\n--- 当前详情页生图指令 ---\n${slidePrompt}`, 'detail', activeWorkflowHint);
  const deckBriefPromptWithWorkflow = withWorkflowHint(deckBriefPrompt, 'detail', activeWorkflowHint);

  React.useEffect(() => {
    setPresetEditor(JSON.parse(JSON.stringify(selectedPreset)) as DetailPreset);
  }, [selectedPreset.id]);

  const editedScreen = presetEditor?.screens[screenIndex] || selectedScreen;
  const updatePresetEditor = (patch: Partial<DetailPreset>) => {
    setPresetEditor((current) => current ? { ...current, ...patch } : current);
  };
  const updatePresetScreenEditor = (patch: Partial<DetailPreset['screens'][number]>) => {
    setPresetEditor((current) => {
      if (!current) return current;
      const screens = current.screens.map((screen, index) => index === screenIndex ? { ...screen, ...patch } : screen);
      return { ...current, screens };
    });
  };
  const saveEditedDetailPreset = () => {
    if (!presetEditor) return;
    const now = Date.now();
    const nextPreset: DetailPreset = {
      ...presetEditor,
      id: selectedIsCustom ? presetEditor.id : `custom_detail_edit_${now}`,
      name: presetEditor.name.trim() || `自定义详情页预设 ${new Date().toLocaleString()}`,
      screenCount: presetEditor.screens.length
    };
    addCustomDetailPreset(nextPreset);
    setPresetId(nextPreset.id);
    setResultText(`已保存详情页预设：${nextPreset.name}\n页面数量：${nextPreset.screenCount}`);
    state.setMessage(selectedIsCustom ? '已保存自定义详情页预设修改' : '已另存为自定义详情页预设');
  };

  const generateBrief = async () => {
    const item = await runTextAnalysis({
      settings,
      state,
      images,
      prompt: deckBriefPromptWithWorkflow,
      moduleName: `详情页说明 / ${selectedPreset.name}`,
      filenamePrefix: `detail_brief_${selectedPreset.id}`,
      addGalleryItem,
      setResultText,
      requireImages: false,
      message: '正在生成详情页生产说明...'
    });
    if (item) markWorkflowStepReady('detail', item.id);
  };

  const analyzeTemplateImage = async () => {
    const endpoint = settings.vision;
    const endpointError = assertEndpoint(endpoint, '视觉/文本模型');
    if (endpointError) {
      state.setError(endpointError);
      return;
    }
    if (templateImages.length === 0) {
      state.setError('请先上传一张详情页长图模板');
      return;
    }

    state.setBusy(true);
    state.setError('');
    const analysisPrompt = buildDetailLongImageAnalysisPrompt();
    try {
      state.setMessage('正在切分详情页长图...');
      const slices = await splitDetailLongImage(templateImages[0].dataUrl);
      state.setMessage(`已切分 ${slices.length} 段，正在分析模板结构...`);
      const res = await window.cloudatlas.analyzeImage({
        ...endpointPayload(endpoint),
        prompt: analysisPrompt,
        images: slices,
        temperature: 0.2
      });
      if (!res.success || !res.text?.trim()) {
        throw new Error(res.error || '视觉模型没有返回模板结构');
      }
      const parsed = parseJsonObject<any>(res.text);
      const nextPreset = createDetailPresetFromAnalysis(parsed);
      addCustomDetailPreset(nextPreset);
      setPresetId(nextPreset.id);
      setScreenNumber('1');
      const summary = [
        `已创建自定义详情页预设：${nextPreset.name}`,
        `页面数量：${nextPreset.screenCount}`,
        `整体风格：${nextPreset.overallStyle}`,
        `适用品类：${nextPreset.suitableCategories}`,
        `色彩系统：${nextPreset.colorPalette}`,
        '',
        ...nextPreset.screens.map((screen) => `${screen.index}. ${screen.label} - ${screen.layout}`)
      ].join('\n');
      setResultText(summary);
      addGalleryItem({
        type: 'text',
        moduleName: '详情页自定义预设',
        filename: `detail_preset_${nextPreset.id}_${Date.now()}.json`,
        text: JSON.stringify(nextPreset, null, 2),
        prompt: analysisPrompt
      });
      state.setMessage(`自定义预设「${nextPreset.name}」已创建，可直接生成当前屏或全套`);
    } catch (error) {
      state.setError(error instanceof Error ? error.message : '详情页长图分析失败');
    } finally {
      state.setBusy(false);
    }
  };

  const generateSlides = async (indexes: number[]) => {
    const endpoint = settings.image;
    const endpointError = assertEndpoint(endpoint, '图像模型');
    if (endpointError) {
      state.setError(endpointError);
      return;
    }
    if (images.length === 0) {
      state.setError('请上传产品参考图');
      return;
    }

    state.setBusy(true);
    state.setError('');
    const nextSlides: Array<{ screenIndex: number; label: string; dataUrl: string; filename: string }> = [];
    let lastGalleryItem: GalleryItem | null = null;
    for (let index = 0; index < indexes.length; index += 1) {
      const pageIndex = indexes[index];
      const screen = selectedPreset.screens[pageIndex] || selectedPreset.screens[0];
      const pagePrompt = buildDetailPresetSlidePrompt({
        presetId,
        preset: selectedPreset,
        screenIndex: pageIndex,
        ratio,
        customPrompt,
        language
      });
      const finalPrompt = withImageConstraints(withWorkflowHint(pagePrompt, 'detail', activeWorkflowHint), settings);
      state.setMessage(`正在生成详情页 ${index + 1}/${indexes.length}：${screen.label}`);
      const res = await window.cloudatlas.generateImage({
        ...endpointPayload(endpoint),
        prompt: finalPrompt,
        referenceImages: images.map((img) => img.dataUrl),
        aspectRatio: ratio,
        size: ratioToSize(ratio, settings.imageResolution),
        resolution: settings.imageResolution,
        thinkingMode: settings.thinkingMode
      });
      if (!res.success || !res.images?.[0]) {
        state.setBusy(false);
        state.setError(res.error || `第 ${screen.index} 屏生成失败`);
        return;
      }
      const filename = `detail_${selectedPreset.id}_${String(screen.index).padStart(2, '0')}_${Date.now()}.png`;
      const targetSize = ratioToSize(ratio, settings.imageResolution);
      const size = await readImageSize(res.images[0]).catch(() => null);
      lastGalleryItem = addGalleryItem({
        type: 'image',
        moduleName: `详情页 / ${selectedPreset.name}`,
        filename,
        dataUrl: res.images[0],
        prompt: finalPrompt,
        note: buildBabyAssetReviewNote({
          moduleId: 'detail',
          moduleName: `详情页 / ${selectedPreset.name}`,
          ratio,
          targetSize,
          width: size?.width,
          height: size?.height,
          settings,
          prompt: finalPrompt
        }),
        tags: babyAssetTags('detail', settings),
        width: size?.width,
        height: size?.height,
        targetSize,
        targetResolution: settings.imageResolution
      });
      nextSlides.push({
        screenIndex: pageIndex,
        label: `${screen.index}. ${screen.label}`,
        dataUrl: res.images[0],
        filename
      });
    }
    setDetailSlideImages((current) => {
      const merged = [
        ...current.filter((item) => !nextSlides.some((slide) => slide.screenIndex === item.screenIndex)),
        ...nextSlides
      ];
      return merged.sort((a, b) => a.screenIndex - b.screenIndex);
    });
    markWorkflowStepReady('detail', lastGalleryItem?.id);
    state.setBusy(false);
    state.setMessage(indexes.length > 1 ? '详情页全套生成完成，已进入右侧资产库' : '当前详情页生成完成，已进入右侧资产库');
  };

  const stitchGeneratedSlides = async () => {
    if (detailSlideImages.length < 2) {
      state.setError('请先生成至少 2 屏详情页图片');
      return;
    }
    state.setBusy(true);
    state.setError('');
    state.setMessage('正在拼接详情页长图...');
    try {
      const dataUrl = await stitchDetailLongImage(detailSlideImages.map((slide) => slide.dataUrl));
      const size = await readImageSize(dataUrl).catch(() => null);
      const item = addGalleryItem({
        type: 'image',
        moduleName: `详情页长图 / ${selectedPreset.name}`,
        filename: `detail_long_${selectedPreset.id}_${Date.now()}.png`,
        dataUrl,
        prompt: deckBriefPrompt,
        note: [
          '详情页长图复核',
          '- 检查每一屏之间是否断层或重复。',
          '- 检查面料、安全、尺码、洗护、售后区块是否完整。',
          '- 检查750宽详情页裁切后文字和商品细节是否清楚。',
          `- 当前长图尺寸：${size?.width && size?.height ? `${size.width}x${size.height}` : '未检测'}`
        ].join('\n'),
        tags: ['宝宝服饰', '详情页长图', '待复核'],
        width: size?.width,
        height: size?.height,
        targetResolution: settings.imageResolution
      });
      markWorkflowStepReady('detail', item.id);
      state.setMessage('详情页长图已拼接完成，并进入右侧本地资产库');
    } catch (error) {
      state.setError(error instanceof Error ? error.message : '详情页长图拼接失败');
    } finally {
      state.setBusy(false);
    }
  };

  return (
    <div className="workbench">
      <section className="module-card controls">
        <div className="module-title"><h2>详情页</h2></div>
        <WorkflowHintBanner moduleId="detail" />
        <div className="process-strip" aria-label="业务流程">
          <span><b>01</b> 产品图</span>
          <span><b>02</b> 原项目预设</span>
          <span><b>03</b> 单页/全套</span>
          <span><b>04</b> 入库</span>
        </div>
        <ImagePicker images={images} setImages={setImages} label="上传产品参考图" targetModule="详情页产品图" />
        <div className="field">
          <span>详情页长图模板（可选）</span>
          <ImagePicker images={templateImages} setImages={setTemplateImages} max={1} label="上传详情页长图" targetModule="详情页长图模板" />
        </div>
        <SelectField
          label="详情页预设"
          value={presetId}
          options={allDetailPresets.map((preset) => ({
            value: preset.id,
            label: `${customDetailPresets.some((item) => item.id === preset.id) ? '自定义 · ' : ''}${preset.name} · ${preset.screenCount}屏`
          }))}
          onChange={(value) => {
            setPresetId(value);
            setScreenNumber('1');
          }}
        />
        <pre className="status-box">
          {[
            `整体风格：${selectedPreset.overallStyle}`,
            `适用品类：${selectedPreset.suitableCategories}`,
            `色彩系统：${selectedPreset.colorPalette}`,
            `参考素材：${selectedPreset.suggestedRefInfo}`,
            `当前页面：${selectedScreen.index}. ${selectedScreen.label}`,
            `页面结构：${selectedScreen.layout}`,
            `文案槽位：${selectedScreen.copywriting}`
          ].join('\n')}
        </pre>
        {presetEditor && (
          <div className="detail-preset-editor">
            <div className="panel-header compact">
              <strong>识别模板可编辑区</strong>
              <span>{selectedIsCustom ? '保存后覆盖当前自定义预设' : '内置预设会另存为自定义预设'}</span>
            </div>
            <div className="detail-editor-grid">
              <Field label="预设名称">
                <input value={presetEditor.name} onChange={(event) => updatePresetEditor({ name: event.target.value })} />
              </Field>
              <Field label="适用品类">
                <input value={presetEditor.suitableCategories} onChange={(event) => updatePresetEditor({ suitableCategories: event.target.value })} />
              </Field>
            </div>
            <Field label="整体风格">
              <textarea value={presetEditor.overallStyle} onChange={(event) => updatePresetEditor({ overallStyle: event.target.value })} />
            </Field>
            <div className="detail-editor-grid">
              <Field label="色彩系统">
                <input value={presetEditor.colorPalette} onChange={(event) => updatePresetEditor({ colorPalette: event.target.value })} />
              </Field>
              <Field label="参考素材建议">
                <input value={presetEditor.suggestedRefInfo} onChange={(event) => updatePresetEditor({ suggestedRefInfo: event.target.value })} />
              </Field>
            </div>
            <div className="detail-editor-grid">
              <Field label="当前页标题">
                <input value={editedScreen.label} onChange={(event) => updatePresetScreenEditor({ label: event.target.value })} />
              </Field>
              <Field label="展示类型">
                <select value={editedScreen.displayType} onChange={(event) => updatePresetScreenEditor({ displayType: event.target.value as DetailPreset['screens'][number]['displayType'] })}>
                  {['model', 'product', 'text', 'graphic', 'hero', 'detail', 'size', 'styling', 'brand'].map((value) => <option key={value} value={value}>{value}</option>)}
                </select>
              </Field>
            </div>
            <Field label="当前页版式结构">
              <textarea value={editedScreen.layout} onChange={(event) => updatePresetScreenEditor({ layout: event.target.value })} />
            </Field>
            <Field label="当前页文案槽位">
              <textarea value={editedScreen.copywriting} onChange={(event) => updatePresetScreenEditor({ copywriting: event.target.value })} />
            </Field>
            <Field label="当前页生图指令">
              <textarea value={editedScreen.generationPrompt} onChange={(event) => updatePresetScreenEditor({ generationPrompt: event.target.value })} />
            </Field>
            <button className="btn" type="button" onClick={saveEditedDetailPreset}>
              <Save size={16} /> 保存预设修改
            </button>
          </div>
        )}
        <SelectField
          label="详情页屏幕"
          value={String(selectedScreen.index)}
          options={selectedPreset.screens.map((screen) => ({ value: String(screen.index), label: `${screen.index}. ${screen.label}` }))}
          onChange={setScreenNumber}
        />
        <SelectField
          label="输出比例"
          value={ratio}
          options={ratioOptions()}
          onChange={setRatio}
        />
        <SelectField
          label="文字语言"
          value={language}
          options={[
            { value: 'Simplified Chinese', label: '中文' },
            { value: 'English', label: '英文' },
            { value: 'Chinese primary + English subtitle', label: '中英双语' }
          ]}
          onChange={setLanguage}
        />
        <Field label="卖点/补充要求"><textarea value={customPrompt} onChange={(event) => setCustomPrompt(event.target.value)} /></Field>
        <PromptTemplatePanel scope="详情页" label="详情页补充" value={customPrompt} onApply={setCustomPrompt} />
        <div className="actions">
          <button className="btn" type="button" disabled={state.busy || templateImages.length === 0} onClick={analyzeTemplateImage}>
            <Brain size={17} /> 分析长图生成预设
          </button>
          <button className="btn primary" type="button" disabled={state.busy} onClick={generateBrief}>
            <Wand2 size={17} /> {state.busy ? '生成中...' : '生成详情页说明'}
          </button>
          <button className="btn" type="button" disabled={state.busy} onClick={() => void generateSlides([screenIndex])}>
            <ImagePlus size={17} /> 生成当前屏
          </button>
          <button className="btn" type="button" disabled={state.busy} onClick={() => void generateSlides(selectedPreset.screens.map((_, index) => index))}>
            <LayoutDashboard size={17} /> 批量生成全套
          </button>
          <button className="btn" type="button" disabled={!resultText} onClick={() => saveTextContent(resultText, `detail_brief_${selectedPreset.id}_${Date.now()}.txt`)}>
            <Save size={17} /> 保存文本
          </button>
          {selectedIsCustom && (
            <button className="btn ghost" type="button" disabled={state.busy} onClick={() => {
              removeCustomDetailPreset(selectedPreset.id);
              setPresetId(detailPresets[0].id);
              setScreenNumber('1');
            }}>
              <Eraser size={17} /> 删除自定义预设
            </button>
          )}
        </div>
        {detailSlideImages.length > 0 && (
          <div className="detail-stitch-panel">
            <div className="panel-header compact">
              <strong>已生成详情页屏幕</strong>
              <span>{detailSlideImages.length} 屏</span>
            </div>
            <div className="detail-slide-strip">
              {detailSlideImages.map((slide) => (
                <button className="detail-slide-card" type="button" key={`${slide.screenIndex}_${slide.filename}`} title={slide.filename}>
                  <img src={slide.dataUrl} alt={slide.label} />
                  <span>{slide.label}</span>
                </button>
              ))}
            </div>
            <div className="actions">
              <button className="btn" type="button" disabled={state.busy || detailSlideImages.length < 2} onClick={stitchGeneratedSlides}>
                <LayoutDashboard size={17} /> 拼接详情页长图
              </button>
              <button className="btn ghost" type="button" disabled={state.busy} onClick={() => setDetailSlideImages([])}>
                <Eraser size={17} /> 清空待拼接
              </button>
            </div>
          </div>
        )}
        <OperationStatusPanel
          busy={state.busy}
          error={state.error}
          message={state.message}
          busyTitle="正在生成详情页"
          successTitle="详情页已完成"
          progressSteps={['分析商品图', '生成详情页文案', '输出详情页画面', '保存到资产库']}
          idleText="选择详情页模板、上传商品图并填写卖点后，可生成生产说明、单屏详情图或批量详情页。"
        />
      </section>
      <TextOutputPanel
        title="详情页输出"
        text={resultText}
        emptyTitle="还没有详情页说明"
        emptyText="生成详情页生产说明或详情页图片后，说明文本会显示在这里，图片会进入右侧资产库。"
        filename={`detail_brief_${selectedPreset.id}_${Date.now()}.txt`}
        prompt={prompt}
        promptLabel="查看当前详情页指令"
      />
    </div>
  );
}

function CopywritingModule() {
  const settings = useAppStore((state) => state.settings);
  const activeWorkflowHint = useAppStore((state) => state.activeWorkflowHint);
  const addGalleryItem = useAppStore((state) => state.addGalleryItem);
  const state = useGenerateState();
  const [images, setImages] = React.useState<UploadedImage[]>([]);
  const [task, setTask] = React.useState('product_analysis');
  const [platform, setPlatform] = React.useState('淘宝/天猫/小红书');
  const [tone, setTone] = React.useState('专业、准确、有转化力');
  const [customPrompt, setCustomPrompt] = React.useState('');
  const [resultText, setResultText] = React.useState('');
  const prompt = withWorkflowHint(buildCopywritingPrompt({ task, platform, tone, customPrompt }), 'copywriting', activeWorkflowHint);

  const generate = async () => {
    const endpoint = settings.vision;
    const endpointError = assertEndpoint(endpoint, '视觉/文本模型');
    if (endpointError) return state.setError(endpointError);
    if (images.length === 0) return state.setError('请至少上传一张商品、模特或细节参考图');

    state.setBusy(true);
    state.setError('');
    state.setMessage('正在分析商品图并生成文案...');
    const res = await window.cloudatlas.analyzeImage({
      ...endpointPayload(endpoint),
      prompt,
      referenceImages: images.map((img) => img.dataUrl),
      images: images.map((img) => img.dataUrl),
      temperature: 0.35
    });
    state.setBusy(false);
    if (!res.success || !res.text?.trim()) return state.setError(res.error || '文案生成失败，接口没有返回文本');
    setResultText(res.text);
    const label = copywritingTasks.find((item) => item.id === task)?.label || '视觉文案';
    const item = addGalleryItem({ type: 'text', moduleName: label, filename: `copywriting_${task}_${Date.now()}.txt`, text: res.text, prompt });
    markWorkflowStepReady('copywriting', item.id);
    state.setMessage(`${label}已生成，并进入右侧资产库`);
  };

  return (
    <div className="workbench">
      <section className="module-card controls">
        <div className="module-title"><h2>视觉文案</h2></div>
        <WorkflowHintBanner moduleId="copywriting" />
        <div className="process-strip" aria-label="业务流程">
          <span><b>01</b> 商品图</span>
          <span><b>02</b> 分析</span>
          <span><b>03</b> 文案</span>
          <span><b>04</b> 入库</span>
        </div>
        <ImagePicker images={images} setImages={setImages} targetModule="文案" />
        <SelectField label="文案任务" value={task} options={copywritingTasks} onChange={setTask} />
        <Field label="适用平台"><input value={platform} onChange={(e) => setPlatform(e.target.value)} /></Field>
        <Field label="表达风格"><input value={tone} onChange={(e) => setTone(e.target.value)} /></Field>
        <Field label="补充要求"><textarea value={customPrompt} onChange={(e) => setCustomPrompt(e.target.value)} /></Field>
        <div className="actions">
          <button className="btn primary" type="button" disabled={state.busy} onClick={generate}>
            <Wand2 size={17} /> {state.busy ? '分析中...' : '生成文案'}
          </button>
          <button className="btn" type="button" disabled={!resultText} onClick={() => saveTextContent(resultText, `copywriting_${Date.now()}.txt`)}>
            <Save size={17} /> 保存文本
          </button>
        </div>
        <OperationStatusPanel
          busy={state.busy}
          error={state.error}
          message={state.message}
          busyTitle="正在生成文案"
          successTitle="文案已完成"
          progressSteps={['读取商品图', '提炼核心卖点', '匹配平台语气', '保存文案资产']}
          idleText="上传商品图并选择文案任务后，点击生成文案。结果会显示在右侧文本区，并进入本地资产库。"
        />
      </section>
      <TextOutputPanel
        title="文案结果"
        text={resultText}
        emptyTitle="还没有文案结果"
        emptyText="上传商品图并点击生成后，标题、卖点、详情页文案或短视频脚本会显示在这里。"
        filename={`copywriting_${Date.now()}.txt`}
        prompt={prompt}
        promptLabel="查看当前分析指令"
      />
    </div>
  );
}

function TextBusinessModule(props: {
  title: string;
  taskLabel: string;
  tasks: ReadonlyArray<Option>;
  defaultTask: string;
  defaultValues: Record<string, string>;
  fields: Array<{ key: string; label: string; multiline?: boolean }>;
  buildPrompt: (args: Record<string, string>) => string;
  moduleName: string;
  filenamePrefix: string;
  processSteps: [string, string, string, string];
  requireImages?: boolean;
}) {
  const settings = useAppStore((state) => state.settings);
  const addGalleryItem = useAppStore((state) => state.addGalleryItem);
  const state = useGenerateState();
  const [images, setImages] = React.useState<UploadedImage[]>([]);
  const [task, setTask] = React.useState(props.defaultTask);
  const [values, setValues] = React.useState<Record<string, string>>(props.defaultValues);
  const [resultText, setResultText] = React.useState('');
  const prompt = props.buildPrompt({ ...values, task });

  const updateValue = (key: string, value: string) => setValues((current) => ({ ...current, [key]: value }));
  const generate = () => runTextAnalysis({
    settings,
    state,
    images,
    prompt,
    moduleName: props.moduleName,
    filenamePrefix: props.filenamePrefix,
    addGalleryItem,
    setResultText,
    requireImages: props.requireImages,
    message: `正在生成${props.moduleName}...`
  });

  return (
    <div className="workbench">
      <section className="module-card controls">
        <div className="module-title"><h2>{props.title}</h2></div>
        <div className="process-strip" aria-label="业务流程">
          {props.processSteps.map((step, index) => <span key={step}><b>{String(index + 1).padStart(2, '0')}</b> {step}</span>)}
        </div>
        <ImagePicker images={images} setImages={setImages} targetModule="内容设计" />
        <SelectField label={props.taskLabel} value={task} options={props.tasks} onChange={setTask} />
        {props.fields.map((field) => (
          <Field key={field.key} label={field.label}>
            {field.multiline
              ? <textarea value={values[field.key] || ''} onChange={(event) => updateValue(field.key, event.target.value)} />
              : <input value={values[field.key] || ''} onChange={(event) => updateValue(field.key, event.target.value)} />}
          </Field>
        ))}
        <div className="actions">
          <button className="btn primary" type="button" disabled={state.busy} onClick={generate}>
            <Wand2 size={17} /> {state.busy ? '生成中...' : '生成方案'}
          </button>
          <button className="btn" type="button" disabled={!resultText} onClick={() => saveTextContent(resultText, `${props.filenamePrefix}_${Date.now()}.txt`)}>
            <Save size={17} /> 保存文本
          </button>
        </div>
        <OperationStatusPanel
          busy={state.busy}
          error={state.error}
          message={state.message}
          busyTitle={`正在生成${props.moduleName}`}
          successTitle={`${props.moduleName}已完成`}
          progressSteps={['读取商品素材', '拆解任务要求', '生成图文方案', '保存本地资产']}
          idleText="填写商品信息和任务类型后，点击生成方案。结果会显示在右侧文本区，并自动保存到本地资产库。"
        />
      </section>
      <TextOutputPanel
        title={`${props.moduleName}结果`}
        text={resultText}
        emptyTitle="还没有生成结果"
        emptyText="填写任务信息并点击生成方案后，结果会显示在这里，同时进入右侧本地资产库。"
        filename={`${props.filenamePrefix}_${Date.now()}.txt`}
        prompt={prompt}
        promptLabel="查看当前业务指令"
      />
    </div>
  );
}

function ContentDesignModule() {
  return (
    <TextBusinessModule
      title="内容设计"
      taskLabel="内容任务"
      tasks={contentDesignTasks}
      defaultTask="xiaohongshu"
      defaultValues={{
        platform: '小红书/抖音/微信',
        audience: '女装消费者、店铺老客、内容种草人群',
        tone: '真实、有画面感、有转化力',
        customPrompt: ''
      }}
      fields={[
        { key: 'platform', label: '发布平台' },
        { key: 'audience', label: '目标人群' },
        { key: 'tone', label: '表达风格' },
        { key: 'customPrompt', label: '补充要求', multiline: true }
      ]}
      buildPrompt={(args) => buildContentDesignPrompt({
        task: args.task,
        platform: args.platform,
        audience: args.audience,
        tone: args.tone,
        customPrompt: args.customPrompt
      })}
      moduleName="内容设计"
      filenamePrefix="content_design"
      processSteps={['商品图', '内容策略', '文案脚本', '入库']}
    />
  );
}

function PlanningBrainModule() {
  const settings = useAppStore((state) => state.settings);
  const addGalleryItem = useAppStore((state) => state.addGalleryItem);
  const state = useGenerateState();
  const [images, setImages] = React.useState<UploadedImage[]>([]);
  const [task, setTask] = React.useState('campaign_plan');
  const [brandPositioning, setBrandPositioning] = React.useState('中端服装品牌/电商店铺');
  const [season, setSeason] = React.useState('当前上新周期');
  const [budget, setBudget] = React.useState('轻量拍摄与快速上新预算');
  const [customPrompt, setCustomPrompt] = React.useState('');
  const [presetId, setPresetId] = React.useState(planningPresets[0].id);
  const [screenNumber, setScreenNumber] = React.useState('1');
  const [resultText, setResultText] = React.useState('');
  const selectedPreset = planningPresets.find((preset) => preset.id === presetId) || planningPresets[0];
  const screenIndex = Math.max(0, Math.min(selectedPreset.screens.length - 1, Number(screenNumber) - 1 || 0));
  const selectedScreen = selectedPreset.screens[screenIndex] || selectedPreset.screens[0];
  const baseArgs = { brandPositioning, season, budget, customPrompt };
  const textPrompt = [
    buildPlanningPrompt({ task, ...baseArgs }),
    buildPlanningPresetDeckBrief({ presetId, ...baseArgs })
  ].join('\n\n--- 本地企划预设说明 ---\n');
  const slidePrompt = buildPlanningPresetSlidePrompt({ presetId, screenIndex, ...baseArgs });
  const prompt = `${textPrompt}\n\n--- 当前企划页生图指令 ---\n${slidePrompt}`;

  const generateTextPlan = () => runTextAnalysis({
    settings,
    state,
    images,
    prompt: textPrompt,
    moduleName: '企划大脑',
    filenamePrefix: 'planning_brain',
    addGalleryItem,
    setResultText,
    requireImages: false,
    message: '正在生成企划方案...'
  });

  const generateSlides = async (indexes: number[]) => {
    const endpoint = settings.image;
    const endpointError = assertEndpoint(endpoint, '图像模型');
    if (endpointError) {
      state.setError(endpointError);
      return;
    }

    state.setBusy(true);
    state.setError('');
    for (let index = 0; index < indexes.length; index += 1) {
      const pageIndex = indexes[index];
      const screen = selectedPreset.screens[pageIndex] || selectedPreset.screens[0];
      const pagePrompt = buildPlanningPresetSlidePrompt({ presetId, screenIndex: pageIndex, ...baseArgs });
      const finalPrompt = withImageConstraints(pagePrompt, settings);
      state.setMessage(`正在生成企划页 ${index + 1}/${indexes.length}：${screen.label}`);
      const res = await window.cloudatlas.generateImage({
        ...endpointPayload(endpoint),
        prompt: finalPrompt,
        referenceImages: images.map((img) => img.dataUrl),
        aspectRatio: '16:9',
        size: ratioToSize('16:9', settings.imageResolution),
        resolution: settings.imageResolution,
        thinkingMode: settings.thinkingMode
      });
      if (!res.success || !res.images?.[0]) {
        state.setBusy(false);
        state.setError(res.error || `第 ${screen.index} 页生成失败`);
        return;
      }
      addGalleryItem({
        type: 'image',
        moduleName: `企划大脑 / ${selectedPreset.name}`,
        filename: `planning_${selectedPreset.id}_${String(screen.index).padStart(2, '0')}_${Date.now()}.png`,
        dataUrl: res.images[0],
        prompt: finalPrompt
      });
    }
    state.setBusy(false);
    state.setMessage(indexes.length > 1 ? '企划页批量生成完成，已进入右侧资产库' : '企划页生成完成，已进入右侧资产库');
  };

  return (
    <div className="workbench">
      <section className="module-card controls">
        <div className="module-title"><h2>企划大脑</h2></div>
        <div className="process-strip" aria-label="业务流程">
          <span><b>01</b> 参考素材</span>
          <span><b>02</b> 本地预设</span>
          <span><b>03</b> 企划页</span>
          <span><b>04</b> 入库</span>
        </div>
        <ImagePicker images={images} setImages={setImages} targetModule="企划大脑" />
        <SelectField label="企划任务" value={task} options={planningTasks} onChange={setTask} />
        <SelectField
          label="本地企划预设"
          value={presetId}
          options={planningPresets.map((preset) => ({ value: preset.id, label: `${preset.name} · ${preset.screenCount}页` }))}
          onChange={(value) => {
            setPresetId(value);
            setScreenNumber('1');
          }}
        />
        <pre className="status-box">
          {[
            `整体风格：${selectedPreset.overallStyle}`,
            `适用品类：${selectedPreset.suitableCategories}`,
            `色彩系统：${selectedPreset.colorPalette}`,
            `参考素材：${selectedPreset.suggestedRefInfo}`,
            `当前页面：${selectedScreen.index}. ${selectedScreen.label}`,
            `页面结构：${selectedScreen.layout}`
          ].join('\n')}
        </pre>
        <SelectField
          label="企划页"
          value={String(selectedScreen.index)}
          options={selectedPreset.screens.map((screen) => ({ value: String(screen.index), label: `${screen.index}. ${screen.label}` }))}
          onChange={setScreenNumber}
        />
        <Field label="品牌/店铺定位"><input value={brandPositioning} onChange={(event) => setBrandPositioning(event.target.value)} /></Field>
        <Field label="季节/周期"><input value={season} onChange={(event) => setSeason(event.target.value)} /></Field>
        <Field label="资源约束"><input value={budget} onChange={(event) => setBudget(event.target.value)} /></Field>
        <Field label="业务背景"><textarea value={customPrompt} onChange={(event) => setCustomPrompt(event.target.value)} /></Field>
        <div className="actions">
          <button className="btn primary" type="button" disabled={state.busy} onClick={generateTextPlan}>
            <Wand2 size={17} /> {state.busy ? '生成中...' : '生成企划说明'}
          </button>
          <button className="btn" type="button" disabled={state.busy} onClick={() => void generateSlides([screenIndex])}>
            <ImagePlus size={17} /> 生成当前企划页
          </button>
          <button className="btn" type="button" disabled={state.busy} onClick={() => void generateSlides(selectedPreset.screens.map((_, index) => index))}>
            <LayoutDashboard size={17} /> 批量生成全套
          </button>
          <button className="btn" type="button" disabled={!resultText} onClick={() => saveTextContent(resultText, `planning_brain_${Date.now()}.txt`)}>
            <Save size={17} /> 保存文本
          </button>
        </div>
        <OperationStatusPanel
          busy={state.busy}
          error={state.error}
          message={state.message}
          busyTitle="正在生成企划"
          successTitle="企划已完成"
          progressSteps={['读取参考素材', '套用企划预设', '生成页面内容', '保存企划资产']}
          idleText="选择企划页并填写业务背景后，可生成企划说明或批量生成企划页图片。"
        />
      </section>
      <TextOutputPanel
        title="企划输出"
        text={resultText}
        emptyTitle="还没有企划输出"
        emptyText="生成企划说明或企划页图片后，说明文本会显示在这里，图片会进入右侧资产库。"
        filename={`planning_brain_${Date.now()}.txt`}
        prompt={prompt}
        promptLabel="查看当前企划指令"
      />
    </div>
  );
}

function ThinkingBrainModule() {
  return (
    <TextBusinessModule
      title="思维大脑"
      taskLabel="分析任务"
      tasks={thinkingTasks}
      defaultTask="image_debrief"
      defaultValues={{
        objective: '分析参考素材并拆解可执行的视觉生产思路',
        customPrompt: ''
      }}
      fields={[
        { key: 'objective', label: '分析目标' },
        { key: 'customPrompt', label: '补充信息', multiline: true }
      ]}
      buildPrompt={(args) => buildThinkingBrainPrompt({
        task: args.task,
        objective: args.objective,
        customPrompt: args.customPrompt
      })}
      moduleName="思维大脑"
      filenamePrefix="thinking_brain"
      processSteps={['参考图', '结构拆解', '执行节点', '入库']}
    />
  );
}

function WorkspaceModule() {
  const gallery = useAppStore((state) => state.gallery);
  const settings = useAppStore((state) => state.settings);
  const addGalleryItem = useAppStore((state) => state.addGalleryItem);
  const skuProfiles = useAppStore((state) => state.skuProfiles);
  const addSkuProfile = useAppStore((state) => state.addSkuProfile);
  const updateSkuProfile = useAppStore((state) => state.updateSkuProfile);
  const removeSkuProfile = useAppStore((state) => state.removeSkuProfile);
  const channelPlans = useAppStore((state) => state.channelPlans);
  const addChannelPlan = useAppStore((state) => state.addChannelPlan);
  const updateChannelPlan = useAppStore((state) => state.updateChannelPlan);
  const removeChannelPlan = useAppStore((state) => state.removeChannelPlan);
  const productionTasks = useAppStore((state) => state.productionTasks);
  const addProductionTask = useAppStore((state) => state.addProductionTask);
  const updateProductionTask = useAppStore((state) => state.updateProductionTask);
  const removeProductionTask = useAppStore((state) => state.removeProductionTask);
  const clearDoneProductionTasks = useAppStore((state) => state.clearDoneProductionTasks);
  const [sku, setSku] = React.useState('');
  const [productName, setProductName] = React.useState('');
  const [category, setCategory] = React.useState('女装');
  const [season, setSeason] = React.useState('');
  const [sellingPoints, setSellingPoints] = React.useState('');
  const [fabric, setFabric] = React.useState('');
  const [colors, setColors] = React.useState('');
  const [sizes, setSizes] = React.useState('');
  const [priceBand, setPriceBand] = React.useState('');
  const [targetAudience, setTargetAudience] = React.useState('');
  const [styleKeywords, setStyleKeywords] = React.useState('');
  const [skuNote, setSkuNote] = React.useState('');
  const [coverAssetId, setCoverAssetId] = React.useState('');
  const [skuQuery, setSkuQuery] = React.useState('');
  const [launchWaveName, setLaunchWaveName] = React.useState('本地上新批次');
  const [launchDate, setLaunchDate] = React.useState('');
  const [launchSkuQuery, setLaunchSkuQuery] = React.useState('');
  const [channelTitle, setChannelTitle] = React.useState('');
  const [channel, setChannel] = React.useState('小红书');
  const [contentType, setContentType] = React.useState('种草图文');
  const [publishDate, setPublishDate] = React.useState('');
  const [planSkuId, setPlanSkuId] = React.useState('');
  const [planAssetId, setPlanAssetId] = React.useState('');
  const [hook, setHook] = React.useState('');
  const [contentBrief, setContentBrief] = React.useState('');
  const [planNote, setPlanNote] = React.useState('');
  const [channelQuery, setChannelQuery] = React.useState('');
  const [title, setTitle] = React.useState('');
  const [moduleName, setModuleName] = React.useState('详情页');
  const [owner, setOwner] = React.useState('');
  const [dueDate, setDueDate] = React.useState('');
  const [note, setNote] = React.useState('');
  const [linkedAssetId, setLinkedAssetId] = React.useState('');
  const [taskQuery, setTaskQuery] = React.useState('');
  const [qaQuery, setQaQuery] = React.useState('');
  const [qaFilter, setQaFilter] = React.useState<'all' | 'risk' | 'todo' | 'pixel' | 'note'>('risk');
  const [qaPreviewAsset, setQaPreviewAsset] = React.useState<GalleryItem | null>(null);
  const sourceModules = React.useMemo(() => {
    const values = Array.from(new Set(gallery.map((item) => item.moduleName).filter(Boolean)));
    return values.length ? values : ['平铺摄影', '室内实拍', '室外拍摄', '详情页', '短视频', '海报'];
  }, [gallery]);
  const visibleTasks = React.useMemo(() => {
    const keyword = taskQuery.trim().toLowerCase();
    if (!keyword) return productionTasks;
    return productionTasks.filter((task) => [
      task.title,
      task.moduleName,
      task.owner,
      task.note,
      productionStatusLabels[task.status]
    ].filter(Boolean).join('\n').toLowerCase().includes(keyword));
  }, [productionTasks, taskQuery]);
  const linkedAsset = gallery.find((item) => item.id === linkedAssetId);
  const coverAsset = gallery.find((item) => item.id === coverAssetId);
  const visibleSkuProfiles = React.useMemo(() => {
    const keyword = skuQuery.trim().toLowerCase();
    if (!keyword) return skuProfiles;
    return skuProfiles.filter((profile) => [
      profile.sku,
      profile.productName,
      profile.category,
      profile.season,
      profile.sellingPoints,
      profile.fabric,
      profile.colors,
      profile.sizes,
      profile.priceBand,
      profile.targetAudience,
      profile.styleKeywords,
      profile.note
    ].filter(Boolean).join('\n').toLowerCase().includes(keyword));
  }, [skuProfiles, skuQuery]);
  const visibleChannelPlans = React.useMemo(() => {
    const keyword = channelQuery.trim().toLowerCase();
    if (!keyword) return channelPlans;
    return channelPlans.filter((plan) => {
      const skuProfile = plan.skuProfileId ? skuProfiles.find((item) => item.id === plan.skuProfileId) : null;
      return [
        plan.title,
        plan.channel,
        plan.contentType,
        channelPlanStatusLabels[plan.status],
        plan.hook,
        plan.contentBrief,
        plan.note,
        skuProfile?.sku,
        skuProfile?.productName
      ].filter(Boolean).join('\n').toLowerCase().includes(keyword);
    });
  }, [channelPlans, channelQuery, skuProfiles]);
  const launchWaveProfiles = React.useMemo(() => {
    const keyword = launchSkuQuery.trim().toLowerCase();
    if (!keyword) return skuProfiles;
    return skuProfiles.filter((profile) => [
      profile.sku,
      profile.productName,
      profile.category,
      profile.season,
      profile.sellingPoints,
      profile.priceBand,
      profile.targetAudience,
      profile.styleKeywords,
      profile.note
    ].filter(Boolean).join('\n').toLowerCase().includes(keyword));
  }, [launchSkuQuery, skuProfiles]);
  const launchWaveStats = React.useMemo(() => {
    const assetIds = new Set<string>();
    const taskIds = new Set<string>();
    const planIds = new Set<string>();
    launchWaveProfiles.forEach((profile) => {
      gallery.filter((item) => assetBelongsToSku(item, profile)).forEach((item) => assetIds.add(item.id));
      productionTasks.filter((task) => taskBelongsToSku(task, profile)).forEach((task) => taskIds.add(task.id));
      channelPlans.filter((plan) => channelPlanBelongsToSku(plan, profile)).forEach((plan) => planIds.add(plan.id));
    });
    return {
      assets: assetIds.size,
      tasks: taskIds.size,
      plans: planIds.size,
      missingCover: launchWaveProfiles.filter((profile) => !profile.coverAssetId).length
    };
  }, [channelPlans, gallery, launchWaveProfiles, productionTasks]);
  const taskStats = productionStatusOptions.map((status) => ({
    status: status.value as ProductionTaskStatus,
    label: status.label,
    count: productionTasks.filter((task) => task.status === status.value).length
  }));
  const businessAuditStats = React.useMemo(() => {
    const galleryIds = new Set(gallery.map((item) => item.id));
    const skuIds = new Set(skuProfiles.map((profile) => profile.id));
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const isOverdue = (dueDate?: string) => {
      if (!dueDate) return false;
      const due = new Date(`${dueDate}T00:00:00`);
      return Number.isFinite(due.getTime()) && due < today;
    };
    const unfinishedTasks = productionTasks.filter((task) => task.status !== 'done');
    const pendingChannelPlans = channelPlans.filter((plan) => plan.status !== 'published');
    const assetMetaGaps = gallery.filter((item) => !item.tags?.length || !item.note?.trim()).length;
    const skuGaps = skuProfiles.filter((profile) => {
      return !profile.coverAssetId ||
        !galleryIds.has(profile.coverAssetId) ||
        !profile.sellingPoints?.trim() ||
        !profile.fabric?.trim() ||
        !profile.colors?.trim() ||
        !profile.sizes?.trim() ||
        !profile.targetAudience?.trim() ||
        !profile.styleKeywords?.trim();
    }).length;
    const taskGaps = productionTasks.filter((task) => {
      return task.status !== 'done' ||
        isOverdue(task.dueDate) ||
        !task.owner?.trim() ||
        !task.dueDate ||
        Boolean(task.linkedAssetId && !galleryIds.has(task.linkedAssetId));
    }).length;
    const channelGaps = channelPlans.filter((plan) => {
      return plan.status !== 'published' ||
        !plan.publishDate ||
        !plan.skuProfileId ||
        Boolean(plan.skuProfileId && !skuIds.has(plan.skuProfileId)) ||
        Boolean(plan.linkedAssetId && !galleryIds.has(plan.linkedAssetId));
    }).length;
    return {
      unfinishedTasks: unfinishedTasks.length,
      pendingChannelPlans: pendingChannelPlans.length,
      assetMetaGaps,
      skuGaps,
      taskGaps,
      channelGaps,
      openIssues: assetMetaGaps + skuGaps + taskGaps + channelGaps
    };
  }, [gallery, skuProfiles, productionTasks, channelPlans]);
  const assetQualityRows = React.useMemo<AssetQualityAuditRow[]>(() => {
    return gallery
      .map((item) => {
        const checks = buildBabyAssetQualityChecks(item, settings);
        const okCount = checks.filter((check) => check.level === 'ok').length;
        const riskCount = checks.filter((check) => check.level === 'bad').length;
        const warnCount = checks.filter((check) => check.level === 'warn').length;
        const pixelLevel = checks.find((check) => check.label === '实际像素')?.level || 'warn';
        return {
          item,
          checks,
          score: checks.length ? Math.round((okCount / checks.length) * 100) : 0,
          riskCount,
          warnCount,
          issueCount: riskCount + warnCount,
          pixelLevel
        };
      })
      .sort((a, b) => b.issueCount - a.issueCount || b.item.createdAt - a.item.createdAt);
  }, [gallery, settings]);
  const visibleAssetQualityRows = React.useMemo(() => {
    const keyword = qaQuery.trim().toLowerCase();
    return assetQualityRows.filter((row) => {
      const noteCheck = row.checks.find((check) => check.label === '复核记录');
      const searchable = [
        row.item.filename,
        row.item.moduleName,
        row.item.prompt,
        row.item.note,
        row.item.tags?.join(' '),
        row.checks.map((check) => `${check.label}${check.detail}`).join(' ')
      ].filter(Boolean).join('\n').toLowerCase();
      const matchesKeyword = !keyword || searchable.includes(keyword);
      const matchesFilter =
        qaFilter === 'all' ||
        (qaFilter === 'risk' && row.riskCount > 0) ||
        (qaFilter === 'todo' && row.warnCount > 0) ||
        (qaFilter === 'pixel' && row.pixelLevel !== 'ok') ||
        (qaFilter === 'note' && noteCheck?.level !== 'ok');
      return matchesKeyword && matchesFilter;
    });
  }, [assetQualityRows, qaFilter, qaQuery]);
  const assetQualityStats = React.useMemo(() => {
    return {
      total: assetQualityRows.length,
      risk: assetQualityRows.filter((row) => row.riskCount > 0).length,
      todo: assetQualityRows.filter((row) => row.warnCount > 0).length,
      pixel: assetQualityRows.filter((row) => row.pixelLevel !== 'ok').length,
      pass: assetQualityRows.filter((row) => row.issueCount === 0).length
    };
  }, [assetQualityRows]);
  const assetQualityScope = [
    qaFilter === 'all' ? '全部素材' : qaFilter === 'risk' ? '只看风险' : qaFilter === 'todo' ? '待补信息' : qaFilter === 'pixel' ? '像素不达标' : '缺复核备注',
    qaQuery.trim() ? `搜索：${qaQuery.trim()}` : ''
  ].filter(Boolean).join(' / ');
  const exportAssetQualityReport = () => {
    saveTextContent(
      buildBabyAssetQualityReport(visibleAssetQualityRows, assetQualityScope || '当前筛选结果'),
      `asset_quality_audit_${Date.now()}.txt`
    );
  };
  const createRepairTaskFromAsset = (row: AssetQualityAuditRow) => {
    const issues = row.checks
      .filter((check) => check.level !== 'ok')
      .map((check) => `- ${check.label}：${check.detail}`)
      .join('\n') || '- 人工抽检：复核颜色、版型、清晰度和宝宝服饰安全表达。';
    addProductionTask({
      title: `返修：${row.item.filename}`,
      moduleName: '生成结果质检',
      owner: '',
      dueDate: '',
      note: `质检得分：${row.score}分\n风险/待补：${row.riskCount}/${row.warnCount}\n${issues}`,
      linkedAssetId: row.item.id,
      status: 'todo'
    });
  };
  const createVisibleRepairTasks = () => {
    visibleAssetQualityRows
      .filter((row) => row.issueCount > 0)
      .slice(0, 40)
      .forEach((row) => createRepairTaskFromAsset(row));
  };
  const addTask = () => {
    const cleanTitle = title.trim();
    if (!cleanTitle) return;
    addProductionTask({
      title: cleanTitle,
      moduleName,
      owner,
      dueDate,
      note,
      linkedAssetId: linkedAssetId || undefined,
      status: 'todo'
    });
    setTitle('');
    setNote('');
    setLinkedAssetId('');
  };
  const exportTasks = () => {
    saveTextContent(buildProductionTaskManifest(visibleTasks, gallery), `production_tasks_${Date.now()}.txt`);
  };
  const exportProgressReport = () => {
    saveTextContent(buildProductionProgressReport(visibleTasks, gallery), `production_progress_${Date.now()}.txt`);
  };
  const exportBusinessAuditReport = () => {
    saveTextContent(
      buildBusinessDeliveryAuditReport(gallery, skuProfiles, productionTasks, channelPlans),
      `business_delivery_audit_${Date.now()}.txt`
    );
  };
  const addPlan = () => {
    const cleanTitle = channelTitle.trim();
    if (!cleanTitle) return;
    addChannelPlan({
      title: cleanTitle,
      channel,
      contentType,
      publishDate,
      skuProfileId: planSkuId || undefined,
      linkedAssetId: planAssetId || undefined,
      hook,
      contentBrief,
      note: planNote,
      status: 'draft'
    });
    setChannelTitle('');
    setHook('');
    setContentBrief('');
    setPlanNote('');
    setPlanAssetId('');
  };
  const exportChannelPlans = () => {
    saveTextContent(buildChannelPlanManifest(visibleChannelPlans, skuProfiles, gallery), `channel_plans_${Date.now()}.txt`);
  };
  const addChannelBriefToGallery = (plan: ChannelPlan) => {
    const brief = buildChannelContentBrief(plan, skuProfiles, gallery);
    addGalleryItem({
      type: 'text',
      moduleName: '本地渠道内容底稿',
      filename: `channel_brief_${plan.channel}_${Date.now()}.txt`,
      text: brief,
      prompt: `Local channel content brief for ${plan.title}`,
      tags: ['渠道计划', plan.channel, plan.contentType, channelPlanStatusLabels[plan.status]].filter((tag): tag is string => Boolean(tag)),
      note: plan.title
    });
  };
  const addSku = () => {
    const cleanSku = sku.trim();
    const cleanName = productName.trim();
    if (!cleanSku && !cleanName) return;
    addSkuProfile({
      sku: cleanSku || `SKU-${Date.now()}`,
      productName: cleanName || cleanSku,
      category,
      season,
      sellingPoints,
      fabric,
      colors,
      sizes,
      priceBand,
      targetAudience,
      styleKeywords,
      note: skuNote,
      coverAssetId: coverAssetId || undefined
    });
    setSku('');
    setProductName('');
    setSellingPoints('');
    setSkuNote('');
    setCoverAssetId('');
  };
  const exportSkuProfiles = () => {
    saveTextContent(buildSkuProfileManifest(visibleSkuProfiles, gallery), `sku_profiles_${Date.now()}.txt`);
  };
  const exportSkuDeliveryPackage = () => {
    saveTextContent(buildSkuDeliveryPackage(visibleSkuProfiles, gallery), `sku_delivery_package_${Date.now()}.txt`);
  };
  const addSkuBriefToGallery = (profile: LocalSkuProfile) => {
    const brief = buildSkuProductionBrief(profile, gallery);
    addGalleryItem({
      type: 'text',
      moduleName: '本地SKU业务底稿',
      filename: `sku_brief_${profile.sku || profile.id}_${Date.now()}.txt`,
      text: brief,
      prompt: `Local SKU production brief for ${profile.sku || profile.productName}`,
      tags: ['SKU', '业务底稿', profile.category, profile.season].filter((tag): tag is string => Boolean(tag)),
      note: profile.productName
    });
  };
  const addSkuTaskPack = (profile: LocalSkuProfile) => {
    buildSkuProductionTaskPack(profile).forEach((task) => addProductionTask(task));
  };
  const addSkuChannelPlanPack = (profile: LocalSkuProfile) => {
    buildSkuChannelPlanPack(profile).forEach((plan) => addChannelPlan(plan));
  };
  const createSkuProductionKit = (profile: LocalSkuProfile) => {
    addSkuBriefToGallery(profile);
    addSkuTaskPack(profile);
  };
  const exportLaunchWaveReport = () => {
    saveTextContent(
      buildLaunchWaveReport(launchWaveProfiles, productionTasks, channelPlans, gallery, launchWaveName, launchDate),
      `launch_wave_${Date.now()}.txt`
    );
  };
  const createLaunchWaveTaskPacks = () => {
    launchWaveProfiles.forEach((profile) => addSkuTaskPack(profile));
  };
  const createLaunchWaveChannelPacks = () => {
    launchWaveProfiles.forEach((profile) => addSkuChannelPlanPack(profile));
  };
  const createLaunchWaveProductionKits = () => {
    launchWaveProfiles.forEach((profile) => {
      addSkuBriefToGallery(profile);
      addSkuTaskPack(profile);
      addSkuChannelPlanPack(profile);
    });
  };
  return (
    <>
      <TextBusinessModule
        title="生产看板"
        taskLabel="工作台任务"
        tasks={workspaceTasks}
        defaultTask="asset_board"
        defaultValues={{
          projectName: '服装视觉项目',
          customPrompt: ''
        }}
        fields={[
          { key: 'projectName', label: '项目名称' },
          { key: 'customPrompt', label: '项目补充', multiline: true }
        ]}
        buildPrompt={(args) => buildWorkspacePrompt({
          task: args.task,
          projectName: args.projectName,
          customPrompt: args.customPrompt
        })}
        moduleName="生产看板"
        filenamePrefix="workspace"
        processSteps={['素材', '拆解', '编排', '交付']}
        requireImages={false}
      />
      <section className="module-card audit-board">
        <div className="panel-header">
          <div>
            <span className="eyebrow">Local Delivery Audit</span>
            <strong>本地业务交付总检</strong>
            <p className="section-note">一键检查素材库、SKU档案、生产任务和渠道计划的交付缺口，输出可离线保存的总检报告。</p>
          </div>
          <button className="btn" type="button" onClick={exportBusinessAuditReport}>
            <AlertTriangle size={16} /> 导出总检报告
          </button>
        </div>
        <div className="audit-grid">
          <div className="production-summary">
            <span><b>{gallery.length}</b>本地资产</span>
            <span><b>{skuProfiles.length}</b>SKU档案</span>
            <span><b>{businessAuditStats.unfinishedTasks}</b>未完成任务</span>
            <span><b>{businessAuditStats.pendingChannelPlans}</b>待处理计划</span>
          </div>
          <div className="audit-note-list">
            <span><CheckCircle2 size={15} /> 总待处理问题点：{businessAuditStats.openIssues}</span>
            <span><AlertTriangle size={15} /> 素材标签/备注缺口：{businessAuditStats.assetMetaGaps}</span>
            <span><PackageCheck size={15} /> SKU资料缺口：{businessAuditStats.skuGaps}</span>
            <span><ClipboardList size={15} /> 任务交付缺口：{businessAuditStats.taskGaps}</span>
            <span><Route size={15} /> 渠道发布缺口：{businessAuditStats.channelGaps}</span>
          </div>
        </div>
      </section>
      <section className="module-card asset-qa-board">
        <div className="panel-header">
          <div>
            <span className="eyebrow">生成结果质检</span>
            <strong>宝宝服饰成品复核</strong>
            <p className="section-note">按像素、宝宝服饰语境、颜色版型、关键细节、安全卖点和复核备注检查资产库结果，优先找出需要重生或返修的图片。</p>
          </div>
          <div className="production-actions">
            <button className="btn" type="button" disabled={visibleAssetQualityRows.length === 0} onClick={exportAssetQualityReport}>
              <ClipboardList size={16} /> 导出质检报告
            </button>
            <button className="btn primary" type="button" disabled={!visibleAssetQualityRows.some((row) => row.issueCount > 0)} onClick={createVisibleRepairTasks}>
              <Sparkles size={16} /> 生成返修任务
            </button>
          </div>
        </div>
        <div className="asset-qa-summary">
          <span><b>{assetQualityStats.total}</b>全部素材</span>
          <span><b>{assetQualityStats.risk}</b>风险</span>
          <span><b>{assetQualityStats.todo}</b>待补</span>
          <span><b>{assetQualityStats.pixel}</b>像素待查</span>
          <span><b>{assetQualityStats.pass}</b>通过</span>
        </div>
        <div className="asset-qa-controls">
          <input value={qaQuery} onChange={(event) => setQaQuery(event.target.value)} placeholder="搜索文件名、模块、标签、提示词或复核备注" />
          <div className="asset-qa-filter-row">
            {([
              { value: 'all' as const, label: '全部' },
              { value: 'risk' as const, label: '只看风险' },
              { value: 'todo' as const, label: '待补信息' },
              { value: 'pixel' as const, label: '像素不达标' },
              { value: 'note' as const, label: '缺复核备注' }
            ]).map((option) => (
              <button
                className={`asset-filter ${qaFilter === option.value ? 'active' : ''}`}
                type="button"
                key={option.value}
                onClick={() => setQaFilter(option.value)}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
        {assetQualityRows.length === 0 ? (
          <div className="empty empty-assets asset-qa-empty">
            <b>还没有可质检的生成结果</b>
            <span>先在平铺摄影、宝宝场景图、详情页或短视频模块生成素材，结果会自动进入本地资产库并出现在这里。</span>
          </div>
        ) : visibleAssetQualityRows.length === 0 ? (
          <div className="empty empty-assets asset-qa-empty">
            <b>当前筛选下没有问题素材</b>
            <span>可以切换到“全部”继续抽检，或者更换搜索词查看其它成品。</span>
          </div>
        ) : (
          <div className="asset-qa-grid">
            {visibleAssetQualityRows.map((row) => {
              const item = row.item;
              const state = row.riskCount > 0 ? 'bad' : row.warnCount > 0 ? 'warn' : 'ok';
              return (
                <article className={`asset-qa-card ${state}`} key={item.id}>
                  <button className="asset-qa-thumb" type="button" onClick={() => setQaPreviewAsset(item)} title="查看大图和完整信息">
                    {item.type === 'image' && item.dataUrl ? (
                      <img src={item.dataUrl} alt={item.filename} />
                    ) : item.type === 'video' && item.dataUrl ? (
                      <video src={item.dataUrl} muted playsInline />
                    ) : (
                      <pre>{item.text || item.filename}</pre>
                    )}
                    <span className={`asset-qa-score ${state}`}>{row.score}分</span>
                  </button>
                  <div className="asset-qa-card-body">
                    <div className="asset-qa-card-head">
                      <strong>{item.filename}</strong>
                      <span>{item.moduleName || '未记录模块'}</span>
                    </div>
                    <p>{resolutionStatus(item)} · {formatFileSize(estimateDataUrlBytes(item.dataUrl))}</p>
                    <div className="asset-qa-mini-checks">
                      {row.checks.map((check) => (
                        <span className={check.level} key={check.label}>
                          {check.level === 'ok' ? <CheckCircle2 size={13} /> : <AlertTriangle size={13} />}
                          {check.label}：{qualityLevelText(check.level)}
                        </span>
                      ))}
                    </div>
                    <div className="asset-qa-actions">
                      <button className="asset-action-btn" type="button" onClick={() => setQaPreviewAsset(item)}>
                        查看大图
                      </button>
                      <button className="asset-action-btn" type="button" disabled={row.issueCount === 0} onClick={() => createRepairTaskFromAsset(row)}>
                        返修任务
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
      {qaPreviewAsset && (
        <AssetPreviewModal
          item={qaPreviewAsset}
          items={visibleAssetQualityRows.map((row) => row.item)}
          onSelect={setQaPreviewAsset}
          onClose={() => setQaPreviewAsset(null)}
        />
      )}
      <section className="module-card launch-wave-board">
        <div className="panel-header">
          <div>
            <span className="eyebrow">Local Launch Wave</span>
            <strong>本地上新批次作战表</strong>
            <p className="section-note">按一批货组织 SKU、素材、任务和渠道计划，适合上新前统一拆任务、排内容和导出交付作战表。</p>
          </div>
          <div className="production-actions">
            <button className="btn" type="button" disabled={launchWaveProfiles.length === 0} onClick={exportLaunchWaveReport}>
              <ClipboardList size={16} /> 导出批次作战表
            </button>
            <button className="btn" type="button" disabled={launchWaveProfiles.length === 0} onClick={createLaunchWaveProductionKits}>
              <Sparkles size={16} /> 生成批次生产套件
            </button>
          </div>
        </div>
        <div className="launch-wave-grid">
          <div className="launch-wave-form">
            <div className="compact-fields two">
              <Field label="批次名称">
                <input value={launchWaveName} onChange={(event) => setLaunchWaveName(event.target.value)} placeholder="例如：6月夏装上新第一波" />
              </Field>
              <Field label="计划上新日">
                <input type="date" value={launchDate} onChange={(event) => setLaunchDate(event.target.value)} />
              </Field>
            </div>
            <Field label="批次SKU筛选">
              <input value={launchSkuQuery} onChange={(event) => setLaunchSkuQuery(event.target.value)} placeholder="按品类、季节、SKU、商品名、卖点或风格筛选；留空表示全部SKU" />
            </Field>
            <div className="production-actions wave-actions">
              <button className="btn" type="button" disabled={launchWaveProfiles.length === 0} onClick={createLaunchWaveTaskPacks}>
                <CheckCircle2 size={16} /> 批量生成任务包
              </button>
              <button className="btn" type="button" disabled={launchWaveProfiles.length === 0} onClick={createLaunchWaveChannelPacks}>
                <Route size={16} /> 批量生成渠道计划
              </button>
            </div>
          </div>
          <div className="production-summary">
            <span><b>{launchWaveProfiles.length}</b>批次SKU</span>
            <span><b>{launchWaveStats.assets}</b>关联素材</span>
            <span><b>{launchWaveStats.tasks}</b>关联任务</span>
            <span><b>{launchWaveStats.plans}</b>关联计划</span>
          </div>
          <div className="launch-wave-preview">
            <strong>{launchWaveName || '未命名批次'}</strong>
            <span>上新日：{launchDate || '未设置'} · 缺封面SKU：{launchWaveStats.missingCover}</span>
            <p>{launchWaveProfiles.slice(0, 8).map((profile) => profile.sku || profile.productName).filter(Boolean).join('、') || '暂无SKU纳入批次'}</p>
          </div>
        </div>
      </section>
      <section className="module-card sku-board">
        <div className="panel-header">
          <div>
            <span className="eyebrow">Local SKU Library</span>
            <strong>本地商品/SKU档案库</strong>
            <p className="section-note">沉淀商品资料、卖点、面料、颜色尺码和封面素材，后续可作为详情页、文案、短视频和交付资料的业务底稿。</p>
          </div>
          <div className="production-actions">
            <button className="btn" type="button" disabled={visibleSkuProfiles.length === 0} onClick={exportSkuProfiles}>
              <ClipboardList size={16} /> 导出SKU档案
            </button>
            <button className="btn" type="button" disabled={visibleSkuProfiles.length === 0} onClick={exportSkuDeliveryPackage}>
              <PackageCheck size={16} /> 导出SKU交付包
            </button>
          </div>
        </div>
        <div className="sku-grid">
          <div className="sku-form">
            <div className="compact-fields two">
              <Field label="SKU/货号">
                <input value={sku} onChange={(event) => setSku(event.target.value)} placeholder="例如：CA-SS26-001" />
              </Field>
              <Field label="商品名称">
                <input value={productName} onChange={(event) => setProductName(event.target.value)} placeholder="例如：羊毛绒感短外套" />
              </Field>
            </div>
            <div className="compact-fields">
              <Field label="品类">
                <input value={category} onChange={(event) => setCategory(event.target.value)} />
              </Field>
              <Field label="季节/波段">
                <input value={season} onChange={(event) => setSeason(event.target.value)} placeholder="春夏/秋冬/上新波段" />
              </Field>
              <Field label="价格带">
                <input value={priceBand} onChange={(event) => setPriceBand(event.target.value)} placeholder="如 199-399" />
              </Field>
            </div>
            <Field label="核心卖点">
              <textarea value={sellingPoints} onChange={(event) => setSellingPoints(event.target.value)} placeholder="版型、场景、上身效果、差异化卖点..." />
            </Field>
            <div className="compact-fields">
              <Field label="面料">
                <input value={fabric} onChange={(event) => setFabric(event.target.value)} placeholder="棉、羊毛、针织、梭织..." />
              </Field>
              <Field label="颜色">
                <input value={colors} onChange={(event) => setColors(event.target.value)} placeholder="黑/米白/军绿" />
              </Field>
              <Field label="尺码">
                <input value={sizes} onChange={(event) => setSizes(event.target.value)} placeholder="S/M/L/XL" />
              </Field>
            </div>
            <div className="compact-fields two">
              <Field label="目标人群">
                <input value={targetAudience} onChange={(event) => setTargetAudience(event.target.value)} placeholder="通勤、轻熟、户外..." />
              </Field>
              <Field label="风格关键词">
                <input value={styleKeywords} onChange={(event) => setStyleKeywords(event.target.value)} placeholder="极简、复古、学院、都市..." />
              </Field>
            </div>
            <Field label="封面素材">
              <select value={coverAssetId} onChange={(event) => setCoverAssetId(event.target.value)}>
                <option value="">不关联封面</option>
                {gallery.filter((item) => item.type === 'image' && item.dataUrl).slice(0, 100).map((item) => (
                  <option key={item.id} value={item.id}>{item.moduleName} / {item.filename}</option>
                ))}
              </select>
            </Field>
            {coverAsset?.dataUrl && (
              <div className="linked-asset-preview">
                <img src={coverAsset.dataUrl} alt={coverAsset.filename} />
                <span>{coverAsset.filename}</span>
              </div>
            )}
            <Field label="档案备注">
              <textarea value={skuNote} onChange={(event) => setSkuNote(event.target.value)} placeholder="拍摄注意事项、平台差异、详情页顺序、投放备注..." />
            </Field>
            <button className="btn primary" type="button" disabled={!sku.trim() && !productName.trim()} onClick={addSku}>
              <CheckCircle2 size={17} /> 保存SKU档案
            </button>
          </div>
          <div className="sku-list-area">
            <div className="production-summary sku-summary">
              <span><b>{skuProfiles.length}</b>全部SKU</span>
              <span><b>{skuProfiles.filter((item) => item.coverAssetId).length}</b>已关联封面</span>
              <span><b>{new Set(skuProfiles.map((item) => item.category).filter(Boolean)).size}</b>品类</span>
              <span><b>{visibleSkuProfiles.length}</b>当前筛选</span>
            </div>
            <input value={skuQuery} onChange={(event) => setSkuQuery(event.target.value)} placeholder="搜索 SKU、商品名、卖点、面料、风格" />
            <div className="sku-card-list">
              {visibleSkuProfiles.map((profile) => {
                const cover = profile.coverAssetId ? gallery.find((item) => item.id === profile.coverAssetId) : null;
                return (
                  <article className="sku-card" key={profile.id}>
                    {cover?.dataUrl && <img src={cover.dataUrl} alt={cover.filename} />}
                    <div className="sku-card-body">
                      <div className="sku-card-head">
                        <div>
                          <strong>{profile.productName}</strong>
                          <span>{profile.sku} · {profile.category || '未填品类'} · {profile.season || '未填季节'}</span>
                        </div>
                        <div className="sku-card-actions">
                          <button className="icon-btn" type="button" title="生成完整SKU生产套件" onClick={() => createSkuProductionKit(profile)}>
                            <Sparkles size={15} />
                          </button>
                          <button className="icon-btn" type="button" title="生成业务底稿到资产库" onClick={() => addSkuBriefToGallery(profile)}>
                            <ClipboardList size={15} />
                          </button>
                          <button className="icon-btn" type="button" title="生成SKU生产任务包" onClick={() => addSkuTaskPack(profile)}>
                            <CheckCircle2 size={15} />
                          </button>
                          <button className="icon-btn" type="button" title="生成渠道发布计划包" onClick={() => addSkuChannelPlanPack(profile)}>
                            <Route size={15} />
                          </button>
                          <button className="icon-btn danger" type="button" title="删除SKU档案" onClick={() => removeSkuProfile(profile.id)}>
                            <Eraser size={15} />
                          </button>
                        </div>
                      </div>
                      <textarea
                        value={profile.sellingPoints || ''}
                        onChange={(event) => updateSkuProfile(profile.id, { sellingPoints: event.target.value })}
                        placeholder="核心卖点"
                      />
                      <div className="sku-inline-edit">
                        <input value={profile.colors || ''} onChange={(event) => updateSkuProfile(profile.id, { colors: event.target.value })} placeholder="颜色" />
                        <input value={profile.sizes || ''} onChange={(event) => updateSkuProfile(profile.id, { sizes: event.target.value })} placeholder="尺码" />
                        <input value={profile.styleKeywords || ''} onChange={(event) => updateSkuProfile(profile.id, { styleKeywords: event.target.value })} placeholder="风格关键词" />
                      </div>
                      {profile.note && <p>{profile.note}</p>}
                    </div>
                  </article>
                );
              })}
              {skuProfiles.length > 0 && visibleSkuProfiles.length === 0 && (
                <div className="empty empty-assets">
                  <b>没有匹配SKU</b>
                  <span>调整搜索词后继续查看本地商品档案。</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
      <section className="module-card channel-board">
        <div className="panel-header">
          <div>
            <span className="eyebrow">Local Channel Plan</span>
            <strong>本地发布/渠道计划</strong>
            <p className="section-note">把 SKU、素材和内容方向排成小红书、抖音、私域、直播等渠道计划，只做本地运营排期。</p>
          </div>
          <button className="btn" type="button" disabled={visibleChannelPlans.length === 0} onClick={exportChannelPlans}>
            <ClipboardList size={16} /> 导出发布计划
          </button>
        </div>
        <div className="channel-grid">
          <div className="channel-form">
            <Field label="计划标题">
              <input value={channelTitle} onChange={(event) => setChannelTitle(event.target.value)} placeholder="例如：羊毛短外套小红书种草首发" />
            </Field>
            <div className="compact-fields">
              <Field label="渠道">
                <select value={channel} onChange={(event) => setChannel(event.target.value)}>
                  {['小红书', '抖音', '私域朋友圈', '直播间', '店铺首页', '短信/企微'].map((item) => <option key={item} value={item}>{item}</option>)}
                </select>
              </Field>
              <Field label="内容类型">
                <select value={contentType} onChange={(event) => setContentType(event.target.value)}>
                  {['种草图文', '短视频脚本', '直播话术', '详情页挂载', '活动海报', '私域文案'].map((item) => <option key={item} value={item}>{item}</option>)}
                </select>
              </Field>
              <Field label="发布时间">
                <input type="date" value={publishDate} onChange={(event) => setPublishDate(event.target.value)} />
              </Field>
            </div>
            <div className="compact-fields two">
              <Field label="关联SKU">
                <select value={planSkuId} onChange={(event) => setPlanSkuId(event.target.value)}>
                  <option value="">不关联SKU</option>
                  {skuProfiles.map((profile) => <option key={profile.id} value={profile.id}>{profile.sku} / {profile.productName}</option>)}
                </select>
              </Field>
              <Field label="关联素材">
                <select value={planAssetId} onChange={(event) => setPlanAssetId(event.target.value)}>
                  <option value="">不关联素材</option>
                  {gallery.slice(0, 100).map((item) => <option key={item.id} value={item.id}>{item.moduleName} / {item.filename}</option>)}
                </select>
              </Field>
            </div>
            <Field label="开场钩子">
              <input value={hook} onChange={(event) => setHook(event.target.value)} placeholder="例如：这件短外套解决秋冬显臃肿的问题" />
            </Field>
            <Field label="内容方向">
              <textarea value={contentBrief} onChange={(event) => setContentBrief(event.target.value)} placeholder="要讲的卖点、画面、脚本结构、发布注意事项..." />
            </Field>
            <Field label="备注">
              <textarea value={planNote} onChange={(event) => setPlanNote(event.target.value)} placeholder="达人、直播场次、活动节奏、素材缺口..." />
            </Field>
            <button className="btn primary" type="button" disabled={!channelTitle.trim()} onClick={addPlan}>
              <CheckCircle2 size={17} /> 添加发布计划
            </button>
          </div>
          <div className="channel-list-area">
            <div className="production-summary">
              <span><b>{channelPlans.length}</b>全部计划</span>
              <span><b>{channelPlans.filter((item) => item.status === 'draft').length}</b>草稿</span>
              <span><b>{channelPlans.filter((item) => item.status === 'ready').length}</b>待发布</span>
              <span><b>{channelPlans.filter((item) => item.status === 'published').length}</b>已发布</span>
            </div>
            <input value={channelQuery} onChange={(event) => setChannelQuery(event.target.value)} placeholder="搜索渠道、SKU、标题、内容方向" />
            <div className="channel-card-list">
              {visibleChannelPlans.map((plan) => {
                const skuProfile = plan.skuProfileId ? skuProfiles.find((profile) => profile.id === plan.skuProfileId) : null;
                const asset = plan.linkedAssetId ? gallery.find((item) => item.id === plan.linkedAssetId) : null;
                return (
                  <article className="channel-card" key={plan.id}>
                    <div className="channel-card-head">
                      <div>
                        <strong>{plan.title}</strong>
                        <span>{plan.channel} · {plan.contentType} · {plan.publishDate || '未定日期'}</span>
                      </div>
                      <div className="channel-card-actions">
                        <button className="icon-btn" type="button" title="生成渠道内容底稿到资产库" onClick={() => addChannelBriefToGallery(plan)}>
                          <ClipboardList size={15} />
                        </button>
                        <button className="icon-btn danger" type="button" title="删除发布计划" onClick={() => removeChannelPlan(plan.id)}>
                          <Eraser size={15} />
                        </button>
                      </div>
                    </div>
                    <div className="channel-meta-row">
                      <select value={plan.status} onChange={(event) => updateChannelPlan(plan.id, { status: event.target.value as ChannelPlanStatus })}>
                        {channelPlanStatusOptions.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
                      </select>
                      <input value={plan.publishDate || ''} type="date" onChange={(event) => updateChannelPlan(plan.id, { publishDate: event.target.value })} />
                    </div>
                    {skuProfile && <p>关联SKU：{skuProfile.sku} / {skuProfile.productName}</p>}
                    {asset && <p>关联素材：{asset.filename}</p>}
                    <textarea value={plan.contentBrief || ''} onChange={(event) => updateChannelPlan(plan.id, { contentBrief: event.target.value })} placeholder="内容方向" />
                    {plan.hook && <p>钩子：{plan.hook}</p>}
                    {plan.note && <p>{plan.note}</p>}
                  </article>
                );
              })}
              {channelPlans.length > 0 && visibleChannelPlans.length === 0 && (
                <div className="empty empty-assets">
                  <b>没有匹配发布计划</b>
                  <span>调整搜索词后继续查看本地渠道计划。</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
      <section className="module-card production-board">
        <div className="panel-header">
          <div>
            <span className="eyebrow">Local Production Board</span>
            <strong>本地生产任务看板</strong>
            <p className="section-note">把资产库素材转成实际制作任务，状态、负责人、交付日期和备注都只保存在本地。</p>
          </div>
          <div className="production-actions">
            <button className="btn" type="button" disabled={visibleTasks.length === 0} onClick={exportTasks}>
              <ClipboardList size={16} /> 导出任务清单
            </button>
            <button className="btn" type="button" disabled={visibleTasks.length === 0} onClick={exportProgressReport}>
              <PackageCheck size={16} /> 导出进度报告
            </button>
            <button className="btn ghost" type="button" disabled={!productionTasks.some((task) => task.status === 'done')} onClick={clearDoneProductionTasks}>
              <Eraser size={16} /> 清理已完成
            </button>
          </div>
        </div>
        <div className="production-grid">
          <div className="production-form">
            <Field label="任务标题">
              <input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="例如：女装主图 3 张、详情页第 2 屏、短视频封面" />
            </Field>
            <div className="compact-fields">
              <Field label="来源模块">
                <select value={moduleName} onChange={(event) => setModuleName(event.target.value)}>
                  {sourceModules.map((name) => <option key={name} value={name}>{name}</option>)}
                </select>
              </Field>
              <Field label="负责人">
                <input value={owner} onChange={(event) => setOwner(event.target.value)} placeholder="本地记录" />
              </Field>
              <Field label="交付日期">
                <input type="date" value={dueDate} onChange={(event) => setDueDate(event.target.value)} />
              </Field>
            </div>
            <Field label="关联素材">
              <select value={linkedAssetId} onChange={(event) => setLinkedAssetId(event.target.value)}>
                <option value="">不关联素材</option>
                {gallery.slice(0, 80).map((item) => (
                  <option key={item.id} value={item.id}>{item.moduleName} / {item.filename}</option>
                ))}
              </select>
            </Field>
            {linkedAsset?.dataUrl && (
              <div className="linked-asset-preview">
                <img src={linkedAsset.dataUrl} alt={linkedAsset.filename} />
                <span>{linkedAsset.filename}</span>
              </div>
            )}
            <Field label="任务备注">
              <textarea value={note} onChange={(event) => setNote(event.target.value)} placeholder="尺寸、渠道、SKU、需要修改的细节、交付格式..." />
            </Field>
            <button className="btn primary" type="button" disabled={!title.trim()} onClick={addTask}>
              <CheckCircle2 size={17} /> 添加到任务看板
            </button>
          </div>
          <div className="production-list-area">
            <div className="production-summary">
              {taskStats.map((item) => (
                <span key={item.status}><b>{item.count}</b>{item.label}</span>
              ))}
            </div>
            <input value={taskQuery} onChange={(event) => setTaskQuery(event.target.value)} placeholder="搜索任务、模块、负责人、备注" />
            <div className="production-lanes">
              {productionStatusOptions.map((status) => {
                const laneTasks = visibleTasks.filter((task) => task.status === status.value);
                return (
                  <div className="production-lane" key={status.value}>
                    <h3>{status.label}<span>{laneTasks.length}</span></h3>
                    {laneTasks.map((task) => {
                      const asset = task.linkedAssetId ? gallery.find((item) => item.id === task.linkedAssetId) : null;
                      return (
                        <article className="production-task" key={task.id}>
                          <div>
                            <strong>{task.title}</strong>
                            <span>{task.moduleName} · {task.owner || '未指定负责人'}{task.dueDate ? ` · ${task.dueDate}` : ''}</span>
                          </div>
                          {asset && <p>关联素材：{asset.filename}</p>}
                          {task.note && <p>{task.note}</p>}
                          <div className="task-actions">
                            <select value={task.status} onChange={(event) => updateProductionTask(task.id, { status: event.target.value as ProductionTaskStatus })}>
                              {productionStatusOptions.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
                            </select>
                            <button className="icon-btn danger" type="button" title="删除任务" onClick={() => removeProductionTask(task.id)}>
                              <Eraser size={15} />
                            </button>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

type CommerceFeatureId = 'baby' | 'listing' | 'delivery' | 'detail_blocks' | 'main_specs' | 'sku_matrix' | 'art_board' | 'calendar';

const commerceFeatureOptions: Array<{ id: CommerceFeatureId; version: string; label: string; desc: string }> = [
  { id: 'baby', version: '1.0.2', label: '婴幼儿服装专项模式', desc: '品类模板、月龄尺码、安全检查、面料卖点、宝宝场景提示词' },
  { id: 'listing', version: '1.0.3', label: '平台上架资料包', desc: '淘宝/天猫/小红书/抖音标题、属性、卖点、客服话术、发布文案' },
  { id: 'delivery', version: '1.0.4', label: '交付缺口检查 + 批量命名', desc: '检查主图、详情页、尺码表、视频封面、渠道文案和标准文件名' },
  { id: 'detail_blocks', version: '1.0.5', label: '详情页区块库', desc: '首屏、卖点、面料、细节、尺码、洗护、场景、售后区块复用' },
  { id: 'main_specs', version: '1.0.6', label: '主图规范 + 一致性检查', desc: '主图镜头规范、颜色/图案/版型/细节偏差检查' },
  { id: 'sku_matrix', version: '1.0.7', label: 'SKU颜色尺码矩阵', desc: '颜色、尺码、库存备注、价格带、主图对应关系' },
  { id: 'art_board', version: '1.0.8', label: '美工素材对照板', desc: '原图、AI图、修图后、最终图并排审核' },
  { id: 'calendar', version: '1.0.9', label: '渠道发布日历', desc: '小红书/抖音/私域/直播发布节奏视图' }
];

function CommerceRoadmapModule(props: { onSelectModule?: (moduleId: ModuleId) => void }) {
  const gallery = useAppStore((state) => state.gallery);
  const settings = useAppStore((state) => state.settings);
  const skuProfiles = useAppStore((state) => state.skuProfiles);
  const channelPlans = useAppStore((state) => state.channelPlans);
  const addGalleryItem = useAppStore((state) => state.addGalleryItem);
  const addProductionTask = useAppStore((state) => state.addProductionTask);
  const productionTasks = useAppStore((state) => state.productionTasks);
  const updateProductionTask = useAppStore((state) => state.updateProductionTask);
  const setActiveWorkflowHint = useAppStore((state) => state.setActiveWorkflowHint);
  const addChannelPlan = useAppStore((state) => state.addChannelPlan);
  const [featureId, setFeatureId] = React.useState<CommerceFeatureId>('baby');
  const [images, setImages] = React.useState<UploadedImage[]>([]);
  const [skuProfileId, setSkuProfileId] = React.useState('');
  const [categoryId, setCategoryId] = React.useState('onesie');
  const [ageRange, setAgeRange] = React.useState('6-12m');
  const [babyScene, setBabyScene] = React.useState('nursery');
  const [platformChannel, setPlatformChannel] = React.useState('taobao');
  const [manualSku, setManualSku] = React.useState('');
  const [manualName, setManualName] = React.useState('');
  const [manualCategory, setManualCategory] = React.useState('婴幼儿服装');
  const [manualFabric, setManualFabric] = React.useState('');
  const [manualColors, setManualColors] = React.useState('');
  const [manualSizes, setManualSizes] = React.useState('');
  const [manualPriceBand, setManualPriceBand] = React.useState('');
  const [manualAudience, setManualAudience] = React.useState('0-4岁宝宝家庭、宝妈、送礼人群');
  const [manualSellingPoints, setManualSellingPoints] = React.useState('');
  const [manualSeason, setManualSeason] = React.useState('春夏/秋冬按商品填写');
  const [manualNote, setManualNote] = React.useState('');
  const [calendarTitle, setCalendarTitle] = React.useState('婴幼儿服装上新发布日历');
  const [calendarChannels, setCalendarChannels] = React.useState('小红书、抖音、私域、直播');
  const [calendarStartDate, setCalendarStartDate] = React.useState('');
  const [calendarCadence, setCalendarCadence] = React.useState('预热3天、首发1天、种草7天、复盘2天');
  const [resultText, setResultText] = React.useState('');
  const selectedFeature = commerceFeatureOptions.find((item) => item.id === featureId) || commerceFeatureOptions[0];
  const selectedSku = skuProfileId ? skuProfiles.find((profile) => profile.id === skuProfileId) : null;
  const effectiveSku = selectedSku?.sku || manualSku;
  const effectiveName = selectedSku?.productName || manualName;
  const effectiveCategory = selectedSku?.category || manualCategory;
  const effectiveFabric = selectedSku?.fabric || manualFabric;
  const effectiveColors = selectedSku?.colors || manualColors;
  const effectiveSizes = selectedSku?.sizes || manualSizes;
  const effectivePriceBand = selectedSku?.priceBand || manualPriceBand;
  const effectiveAudience = selectedSku?.targetAudience || manualAudience;
  const effectiveSellingPoints = selectedSku?.sellingPoints || manualSellingPoints;
  const effectiveNote = [selectedSku?.note, manualNote].filter(Boolean).join('\n');
  const linkedAssets = React.useMemo(() => {
    if (!selectedSku) return gallery.filter((item) => images.some((image) => image.filename === item.filename)).slice(0, 20);
    return gallery.filter((item) => assetBelongsToSku(item, selectedSku)).slice(0, 40);
  }, [gallery, images, selectedSku]);
  const assetNames = [
    ...images.map((image) => `上传参考图：${image.filename}`),
    ...linkedAssets.map((item) => `${item.moduleName} / ${item.filename}`)
  ];
  const relatedChannels = selectedSku
    ? channelPlans.filter((plan) => channelPlanBelongsToSku(plan, selectedSku)).map((plan) => `${plan.channel}-${plan.contentType}`)
    : [];
  const skuLabelForTasks = effectiveSku || effectiveName || '';
  const babyFlowTasks = productionTasks.filter((task) => (
    babyFlowStepKeywords.some((keyword) => task.title.includes(keyword) || task.note?.includes(keyword)) &&
    (!skuLabelForTasks || task.title.includes(skuLabelForTasks) || task.note?.includes(skuLabelForTasks))
  ));
  const babyQualityChecks = buildBabyQualityChecks({
    settings,
    gallery: linkedAssets,
    referenceCount: images.length + linkedAssets.length,
    sku: effectiveSku,
    productName: effectiveName,
    category: babyClothingCategories.find((item) => item.id === categoryId)?.label || effectiveCategory,
    fabric: effectiveFabric,
    colors: effectiveColors,
    sizes: effectiveSizes,
    sellingPoints: effectiveSellingPoints,
    note: effectiveNote,
    ratio: '1:1'
  });

  const buildCurrentText = () => {
    if (featureId === 'baby') {
      const category = babyClothingCategories.find((item) => item.id === categoryId)?.label || effectiveCategory;
      const ageLabel = babyAgeSizePresets.find((item) => item.id === ageRange)?.label || ageRange;
      const sceneLabel = babyScenePromptOptions.find((item) => item.id === babyScene)?.label || babyScene;
      return [
        buildBabyProductionWorkbenchText({
          category,
          ageRange: ageLabel,
          scene: sceneLabel,
          sku: effectiveSku,
          productName: effectiveName,
          fabric: effectiveFabric,
          colors: effectiveColors,
          sizes: effectiveSizes,
          season: manualSeason,
          sellingPoints: effectiveSellingPoints,
          note: manualNote,
          assetNames
        }),
        '',
        '---',
        '',
        buildBabyClothingPrompt({
          category,
          ageRange,
          fabric: effectiveFabric,
          season: manualSeason,
          scene: babyScene,
          productInfo: [effectiveSku, effectiveName, effectiveSellingPoints, effectiveColors, effectiveSizes].filter(Boolean).join(' / '),
          safetyFocus: manualNote
        })
      ].join('\n');
    }
    if (featureId === 'listing') {
      return buildPlatformListingPack({
        channel: platformChannel,
        sku: effectiveSku,
        productName: effectiveName,
        category: effectiveCategory,
        sellingPoints: effectiveSellingPoints,
        fabric: effectiveFabric,
        colors: effectiveColors,
        sizes: effectiveSizes,
        audience: effectiveAudience
      });
    }
    if (featureId === 'delivery') {
      return buildDeliveryGapReport({
        sku: effectiveSku,
        productName: effectiveName,
        assetNames,
        channelNames: relatedChannels
      });
    }
    if (featureId === 'detail_blocks') {
      return buildDetailBlockLibraryText({
        productName: effectiveName,
        category: effectiveCategory,
        sellingPoints: effectiveSellingPoints,
        fabric: effectiveFabric,
        sizes: effectiveSizes
      });
    }
    if (featureId === 'main_specs') {
      return [
        buildMainImageShotSpecText({
          productName: effectiveName,
          sku: effectiveSku,
          colors: effectiveColors,
          referenceNotes: effectiveNote
        }),
        '',
        buildConsistencyCheckText({
          productName: effectiveName,
          referenceNotes: effectiveNote
        })
      ].join('\n');
    }
    if (featureId === 'sku_matrix') {
      return buildSkuColorSizeMatrixText({
        sku: effectiveSku,
        productName: effectiveName,
        colors: effectiveColors,
        sizes: effectiveSizes,
        priceBand: effectivePriceBand,
        note: effectiveNote
      });
    }
    if (featureId === 'art_board') {
      return buildArtMaterialReviewBoardText({
        productName: effectiveName,
        assetNames,
        note: effectiveNote
      });
    }
    return buildChannelPublishingCalendarText({
      title: calendarTitle,
      sku: effectiveSku,
      channels: calendarChannels,
      startDate: calendarStartDate,
      cadence: calendarCadence,
      contentBrief: effectiveSellingPoints || manualNote
    });
  };

  const generateBusinessText = () => {
    const text = buildCurrentText();
    setResultText(text);
    addGalleryItem({
      type: 'text',
      moduleName: `业务增强 / ${selectedFeature.version} ${selectedFeature.label}`,
      filename: `commerce_${selectedFeature.version.replace(/\./g, '_')}_${featureId}_${Date.now()}.txt`,
      text,
      prompt: selectedFeature.desc,
      tags: ['业务增强', selectedFeature.version, selectedFeature.label, effectiveSku, effectiveCategory].filter((tag): tag is string => Boolean(tag)),
      note: `来自版本路线 ${selectedFeature.version}`
    });
  };

  const createFeatureTasks = () => {
    const skuLabel = effectiveSku || effectiveName || '未命名商品';
    const baseNote = `版本路线：${selectedFeature.version} ${selectedFeature.label}\n${selectedFeature.desc}`;
    [
      `${skuLabel} ${selectedFeature.label}资料整理`,
      `${skuLabel} ${selectedFeature.label}素材检查`,
      `${skuLabel} ${selectedFeature.label}交付复核`
    ].forEach((title) => addProductionTask({
      title,
      moduleName: '业务增强',
      owner: '',
      dueDate: '',
      note: baseNote,
      status: 'todo',
      linkedAssetId: selectedSku?.coverAssetId
    }));
    if (featureId === 'calendar' || featureId === 'listing') {
      calendarChannels.split(/[，,、/\s]+/).map((item) => item.trim()).filter(Boolean).forEach((channel) => addChannelPlan({
        title: `${skuLabel} ${channel}发布`,
        channel,
        contentType: featureId === 'listing' ? '上架资料' : '发布日历',
        publishDate: calendarStartDate,
        status: 'draft',
        skuProfileId: selectedSku?.id,
        linkedAssetId: selectedSku?.coverAssetId,
        hook: effectiveSellingPoints.split('\n')[0] || selectedFeature.desc,
        contentBrief: resultText || buildCurrentText(),
        note: baseNote
      }));
    }
  };

  const runBabyOneClickFlow = () => {
    const text = buildCurrentText();
    const skuLabel = effectiveSku || effectiveName || '未命名宝宝服饰';
    const category = babyClothingCategories.find((item) => item.id === categoryId)?.label || effectiveCategory || '婴幼儿服装';
    const ageLabel = babyAgeSizePresets.find((item) => item.id === ageRange)?.label || ageRange;
    const sceneLabel = babyScenePromptOptions.find((item) => item.id === babyScene)?.label || babyScene;
    const qualitySummary = babyQualityChecks.map((item) => `${item.label}：${qualityLevelText(item.level)} - ${item.detail}`).join('\n');
    const flowText = [
      text,
      '',
      '---',
      '',
      '# 一键生产流',
      `商品：${skuLabel}`,
      `品类：${category}`,
      `月龄：${ageLabel}`,
      `场景：${sceneLabel}`,
      `目标像素：${pixelTargetSummary(settings, '1:1')}`,
      '',
      '## 本地质检',
      qualitySummary,
      '',
      '## 执行顺序',
      '1. 平铺白底主图：锁定颜色、图案、版型、扣件数量。',
      '2. 场景主图：宝宝房/亲子/爬行垫，主体清楚，背景干净。',
      '3. 细节图：领口、袖口、裆部暗扣、面料纹理、刺绣/印花。',
      '4. 详情页：面料安全、柔软亲肤、穿脱便利、尺码建议、洗护说明。',
      '5. 上架资料：标题、属性、卖点、客服话术、渠道文案。',
      '6. 交付检查：像素、色差、版型、图案、安全表达、命名归档。'
    ].join('\n');
    setResultText(flowText);
    addGalleryItem({
      type: 'text',
      moduleName: '宝宝服饰一键生产流',
      filename: `baby_one_click_flow_${Date.now()}.txt`,
      text: flowText,
      prompt: selectedFeature.desc,
      tags: ['宝宝服饰', '一键生产流', category, ageLabel, effectiveSku].filter((tag): tag is string => Boolean(tag)),
      note: `目标像素：${pixelTargetSummary(settings, '1:1')}`
    });
    [
      { title: `${skuLabel} 平铺白底主图`, moduleName: '平铺主图', note: '锁定颜色、图案、版型、扣件数量；优先生成1:1白底/浅背景主图。' },
      { title: `${skuLabel} 宝宝场景图`, moduleName: '场景图', note: `场景：${sceneLabel}；避免复杂道具，保持商品轮廓清楚。` },
      { title: `${skuLabel} 细节镜头`, moduleName: '平铺主图', note: '领口、袖口、裆部暗扣、面料纹理、刺绣/印花、腰头弹力。' },
      { title: `${skuLabel} 详情页区块`, moduleName: '详情页', note: '面料安全、柔软亲肤、穿脱便利、尺码建议、洗护说明、售后说明。' },
      { title: `${skuLabel} 平台上架文案`, moduleName: '上架文案', note: '淘宝/天猫/小红书/抖音标题、属性、卖点、客服话术。' },
      { title: `${skuLabel} 生成结果质检`, moduleName: '交付检查', note: qualitySummary }
    ].forEach((task) => addProductionTask({
      ...task,
      owner: '',
      dueDate: '',
      status: 'todo',
      linkedAssetId: selectedSku?.coverAssetId
    }));
  };
  const enterBabyFlowStep = (step: string, task?: ProductionTask) => {
    const targetModule = babyFlowStepTargets[step];
    const category = babyClothingCategories.find((item) => item.id === categoryId)?.label || effectiveCategory || '婴幼儿服装';
    const ageLabel = babyAgeSizePresets.find((item) => item.id === ageRange)?.label || ageRange;
    const sceneLabel = babyScenePromptOptions.find((item) => item.id === babyScene)?.label || babyScene;
    setActiveWorkflowHint({
      targetModule,
      title: step,
      source: '宝宝服饰一键生产流',
      taskId: task?.id,
      detail: [
        `商品：${effectiveSku || effectiveName || '未命名宝宝服饰'}`,
        `品类：${category}`,
        `月龄：${ageLabel}`,
        `场景：${sceneLabel}`,
        task?.note ? `任务：${task.note}` : '',
        `目标像素：${pixelTargetSummary(settings, targetModule === 'detail' ? '3:4' : '1:1')}`
      ].filter(Boolean).join('；')
    });
    if (task?.status === 'todo') {
      updateProductionTask(task.id, { status: 'doing' });
    }
  };
  const saveBabyFlowDeliveryReport = () => {
    const assetById = new Map(gallery.map((item) => [item.id, item]));
    const rows = babyFlowStepKeywords.map((step, index) => {
      const task = babyFlowTasks.find((item) => item.title.includes(step) || item.note?.includes(step));
      const asset = task?.linkedAssetId ? assetById.get(task.linkedAssetId) : null;
      return [
        `${index + 1}. ${step}`,
        `状态：${task ? productionStatusLabels[task.status] : '未创建'}`,
        `产出：${asset ? `${asset.filename} / ${asset.moduleName}` : '缺少产出'}`,
        `建议：${task ? (asset ? '进入复核，检查颜色、版型、像素和平台适配。' : '进入对应模块生成素材并绑定产出。') : '先点击一键生产流创建任务。'}`
      ].join('\n');
    });
    const report = [
      '# 宝宝服饰一键生产流交付检查',
      `商品：${effectiveSku || effectiveName || '未命名宝宝服饰'}`,
      `品类：${babyClothingCategories.find((item) => item.id === categoryId)?.label || effectiveCategory || '婴幼儿服装'}`,
      `生成时间：${new Date().toLocaleString()}`,
      '',
      '## 质检摘要',
      babyQualityChecks.map((item) => `- ${item.label}：${qualityLevelText(item.level)}｜${item.detail}`).join('\n'),
      '',
      '## 队列交付状态',
      rows.join('\n\n')
    ].join('\n');
    setResultText(report);
    const item = addGalleryItem({
      type: 'text',
      moduleName: '宝宝服饰交付检查',
      filename: `baby_flow_delivery_check_${Date.now()}.txt`,
      text: report,
      prompt: '宝宝服饰一键生产流交付检查',
      tags: ['宝宝服饰', '交付检查', effectiveSku, effectiveCategory].filter((tag): tag is string => Boolean(tag)),
      note: '本地生产流交付缺口报告'
    });
    saveTextContent(report, item.filename);
  };
  const exportBabyFlowAssetPack = async () => {
    const assetById = new Map(gallery.map((item) => [item.id, item]));
    const items = babyFlowTasks
      .map((task) => task.linkedAssetId ? assetById.get(task.linkedAssetId) : null)
      .filter((item): item is GalleryItem => Boolean(item));
    if (items.length === 0) return;
    const scope = `${effectiveSku || effectiveName || '宝宝服饰'} 一键生产流产出包`;
    const manifest = [
      buildAssetDeliveryManifest(items, scope),
      '',
      '## 队列状态',
      babyFlowStepKeywords.map((step, index) => {
        const task = babyFlowTasks.find((item) => item.title.includes(step) || item.note?.includes(step));
        const asset = task?.linkedAssetId ? assetById.get(task.linkedAssetId) : null;
        return `${index + 1}. ${step}｜${task ? productionStatusLabels[task.status] : '未创建'}｜${asset?.filename || '缺少产出'}`;
      }).join('\n')
    ].join('\n');
    await window.cloudatlas.exportAssetPack({
      items,
      manifest,
      folderName: `mengyi_baby_flow_pack_${Date.now()}`
    });
  };
  const approveReadyBabyFlowTasks = () => {
    babyFlowTasks
      .filter((task) => task.status === 'review' && Boolean(task.linkedAssetId))
      .forEach((task) => updateProductionTask(task.id, { status: 'done' }));
  };

  return (
    <div className="commerce-layout">
      <section className="module-card commerce-board">
        <div className="panel-header">
          <div>
            <span className="eyebrow">Version Roadmap 1.0.2-1.0.9</span>
            <strong>服装电商业务增强工作台</strong>
            <p className="section-note">按版本路线补齐婴幼儿服装、平台上架、交付检查、详情区块、主图规范、SKU矩阵、美工审核和发布日历，全部保存到本地资产库。</p>
          </div>
          <div className="production-actions">
            <button className="btn primary" type="button" onClick={generateBusinessText}>
              <Wand2 size={16} /> 生成资料
            </button>
            {featureId === 'baby' && (
              <button className="btn primary" type="button" onClick={runBabyOneClickFlow}>
                <PackageCheck size={16} /> 一键生产流
              </button>
            )}
            <button className="btn" type="button" disabled={!resultText} onClick={() => saveTextContent(resultText, `commerce_${featureId}_${Date.now()}.txt`)}>
              <Save size={16} /> 保存文本
            </button>
            <button className="btn" type="button" onClick={createFeatureTasks}>
              <CheckCircle2 size={16} /> 生成任务
            </button>
          </div>
        </div>
        <div className="commerce-grid">
          <div className="commerce-form">
            <div className="commerce-feature-list">
              {commerceFeatureOptions.map((item) => (
                <button className={`commerce-feature ${featureId === item.id ? 'active' : ''}`} type="button" key={item.id} onClick={() => setFeatureId(item.id)}>
                  <b>{item.version}</b>
                  <strong>{item.label}</strong>
                  <span>{item.desc}</span>
                </button>
              ))}
            </div>
            <ImagePicker images={images} setImages={setImages} targetModule="业务增强" />
            <Field label="关联SKU档案">
              <select value={skuProfileId} onChange={(event) => setSkuProfileId(event.target.value)}>
                <option value="">不关联，使用手填信息</option>
                {skuProfiles.map((profile) => <option key={profile.id} value={profile.id}>{profile.sku} / {profile.productName}</option>)}
              </select>
            </Field>
            <div className="compact-fields two">
              <Field label="SKU/货号"><input value={manualSku} onChange={(event) => setManualSku(event.target.value)} placeholder="未关联SKU时填写" /></Field>
              <Field label="商品名"><input value={manualName} onChange={(event) => setManualName(event.target.value)} placeholder="例如：A类棉感爬服" /></Field>
            </div>
            <div className="compact-fields">
              <Field label="品类"><input value={manualCategory} onChange={(event) => setManualCategory(event.target.value)} /></Field>
              <Field label="颜色"><input value={manualColors} onChange={(event) => setManualColors(event.target.value)} placeholder="米白、浅粉、浅蓝" /></Field>
              <Field label="尺码"><input value={manualSizes} onChange={(event) => setManualSizes(event.target.value)} placeholder="59、66、73、80" /></Field>
            </div>
            <div className="compact-fields">
              <Field label="面料"><input value={manualFabric} onChange={(event) => setManualFabric(event.target.value)} placeholder="棉、竹纤维、夹棉..." /></Field>
              <Field label="价格带"><input value={manualPriceBand} onChange={(event) => setManualPriceBand(event.target.value)} placeholder="99-159" /></Field>
              <Field label="季节"><input value={manualSeason} onChange={(event) => setManualSeason(event.target.value)} /></Field>
            </div>
            <Field label="核心卖点"><textarea value={manualSellingPoints} onChange={(event) => setManualSellingPoints(event.target.value)} placeholder="亲肤、柔软、裆扣便利、适合爬行..." /></Field>
            <Field label="目标人群"><input value={manualAudience} onChange={(event) => setManualAudience(event.target.value)} /></Field>
            <Field label="备注/审核重点"><textarea value={manualNote} onChange={(event) => setManualNote(event.target.value)} placeholder="安全检查、平台限制、拍摄注意、已有素材说明..." /></Field>
            {featureId === 'baby' && (
              <div className="compact-fields">
                <SelectField label="婴幼儿品类模板" value={categoryId} options={babyClothingCategories.map((item) => ({ value: item.id, label: item.label }))} onChange={setCategoryId} />
                <SelectField label="月龄尺码" value={ageRange} options={babyAgeSizePresets.map((item) => ({ value: item.id, label: item.label }))} onChange={setAgeRange} />
                <SelectField label="宝宝场景" value={babyScene} options={babyScenePromptOptions.map((item) => ({ value: item.id, label: item.label }))} onChange={setBabyScene} />
              </div>
            )}
            {featureId === 'listing' && (
              <SelectField label="上架平台" value={platformChannel} options={platformListingChannels.map((item) => ({ value: item.id, label: item.label }))} onChange={setPlatformChannel} />
            )}
            {featureId === 'calendar' && (
              <>
                <Field label="日历标题"><input value={calendarTitle} onChange={(event) => setCalendarTitle(event.target.value)} /></Field>
                <div className="compact-fields">
                  <Field label="渠道"><input value={calendarChannels} onChange={(event) => setCalendarChannels(event.target.value)} /></Field>
                  <Field label="起始日期"><input type="date" value={calendarStartDate} onChange={(event) => setCalendarStartDate(event.target.value)} /></Field>
                  <Field label="节奏"><input value={calendarCadence} onChange={(event) => setCalendarCadence(event.target.value)} /></Field>
                </div>
              </>
            )}
          </div>
          <div className="commerce-output">
            <div className="production-summary">
              <span><b>{selectedFeature.version}</b>当前版本</span>
              <span><b>{assetNames.length}</b>参考素材</span>
              <span><b>{skuProfiles.length}</b>SKU档案</span>
              <span><b>{channelPlans.length}</b>渠道计划</span>
            </div>
            <TextOutputPanel
              title="资料输出"
              text={resultText}
              emptyTitle="还没有生成资料"
              emptyText="点击生成资料后，业务资料会显示在这里，并自动保存到右侧本地资产库。"
              filename={`${selectedFeature.id}_${Date.now()}.txt`}
              embedded
            />
            <pre className="status-box">
              {[
                `当前功能：${selectedFeature.version} ${selectedFeature.label}`,
                `关联SKU：${selectedSku ? `${selectedSku.sku} / ${selectedSku.productName}` : '未关联'}`,
                `参考素材：${assetNames.slice(0, 8).join('；') || '暂无'}`,
                `说明：此模块用于整理本地业务资料，输出可复制、可保存、可交付的生产内容。`
              ].join('\n')}
            </pre>
            {featureId === 'baby' && <BabyQualityPanel title="宝宝服饰资料完整度" checks={babyQualityChecks} compact />}
            {featureId === 'baby' && (
              <BabyFlowQueuePanel
                tasks={babyFlowTasks}
                gallery={gallery}
                updateTask={updateProductionTask}
                createFlow={runBabyOneClickFlow}
                saveReport={saveBabyFlowDeliveryReport}
                exportPack={exportBabyFlowAssetPack}
                approveReady={approveReadyBabyFlowTasks}
                onSelectModule={props.onSelectModule}
                onEnterStep={enterBabyFlowStep}
              />
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

function VideoModule() {
  const settings = useAppStore((state) => state.settings);
  const addGalleryItem = useAppStore((state) => state.addGalleryItem);
  const state = useGenerateState();
  const defaultVideoCase = videoMasterCases[0];
  const [images, setImages] = React.useState<UploadedImage[]>([]);
  const [caseId, setCaseId] = React.useState(defaultVideoCase.id);
  const [mode, setMode] = React.useState(defaultVideoCase.mode);
  const [ratio, setRatio] = React.useState<Ratio>(defaultVideoCase.ratio);
  const [customPrompt, setCustomPrompt] = React.useState('');
  const [duration, setDuration] = React.useState(defaultVideoCase.duration);
  const [storyboardImage, setStoryboardImage] = React.useState('');
  const [storyboardGrid, setStoryboardGrid] = React.useState<StoryboardGridId>('3x2');
  const [storyboardFrames, setStoryboardFrames] = React.useState<StoryboardFrame[]>([]);
  const [selectedFrameId, setSelectedFrameId] = React.useState('');
  const [analysisVideo, setAnalysisVideo] = React.useState<PickedVideo | null>(null);
  const [analysisFrames, setAnalysisFrames] = React.useState<string[]>([]);
  const [analysisText, setAnalysisText] = React.useState('');
  const [adaptText, setAdaptText] = React.useState('');
  const [adaptDirective, setAdaptDirective] = React.useState('');
  const selectedCase = videoMasterCases.find((item) => item.id === caseId) || defaultVideoCase;
  const selectedGrid = getStoryboardGrid(storyboardGrid);
  const prompt = [
    buildVideoMasterStoryboardPrompt({ caseId, mode, ratio, duration, customPrompt }),
    '',
    '[STORYBOARD CONTACT SHEET LAYOUT]',
    `Use an exact ${selectedGrid.cols} columns x ${selectedGrid.rows} rows grid with ${selectedGrid.panels} clean panels.`,
    'Each panel must have thin visible borders, readable Chinese shot notes, and a distinct shot intention.',
    'Keep the same product, model identity, garment details, lighting logic and commercial story across all panels.'
  ].join('\n');
  const videoPrompt = buildVideoMasterVideoPrompt({ caseId, mode, ratio, duration, customPrompt });
  const selectedFrame = storyboardFrames.find((frame) => frame.id === selectedFrameId) || null;

  const pickAnalysisVideo = async () => {
    const result = await window.cloudatlas.pickVideos();
    if (!result.success || !result.files?.[0]) {
      if (result.error) state.setError(result.error);
      return;
    }
    setAnalysisVideo(result.files[0]);
    setAnalysisFrames([]);
    setAnalysisText('');
    setAdaptText('');
    state.setMessage(`已选择分析视频：${result.files[0].filename}`);
  };

  const changeCase = (nextCaseId: string) => {
    const nextCase = videoMasterCases.find((item) => item.id === nextCaseId) || defaultVideoCase;
    setCaseId(nextCase.id);
    setMode(nextCase.mode);
    setRatio(nextCase.ratio);
    setDuration(nextCase.duration);
    setStoryboardImage('');
    setStoryboardFrames([]);
    setSelectedFrameId('');
  };

  const generateStoryboard = async () => {
    const endpoint = settings.image;
    const endpointError = assertEndpoint(endpoint, '图像模型');
    if (endpointError) return state.setError(endpointError);
    if (images.length === 0) return state.setError('请上传产品或风格参考图');

    state.setBusy(true);
    state.setError('');
    state.setMessage('正在生成故事板...');
    setStoryboardImage('');
    setStoryboardFrames([]);
    setSelectedFrameId('');
    try {
      const finalPrompt = withImageConstraints(prompt, settings);
      const res = await window.cloudatlas.generateImage({
        ...endpointPayload(endpoint),
        prompt: finalPrompt,
        referenceImages: images.map((img) => img.dataUrl),
        aspectRatio: ratio,
        size: ratioToSize(ratio, settings.imageResolution),
        resolution: settings.imageResolution,
        thinkingMode: settings.thinkingMode
      });
      if (!res.success || !res.images?.[0]) throw new Error(res.error || '故事板生成失败');
      setStoryboardImage(res.images[0]);
      const storyboardSize = await readImageSize(res.images[0]).catch(() => null);
      const storyboardTargetSize = ratioToSize(ratio, settings.imageResolution);
      addGalleryItem({
        type: 'image',
        moduleName: `视频大师故事板 / ${selectedCase.title}`,
        filename: `storyboard_${selectedCase.id}_${Date.now()}.png`,
        dataUrl: res.images[0],
        prompt: finalPrompt,
        note: buildBabyAssetReviewNote({
          moduleId: 'video',
          moduleName: `视频大师故事板 / ${selectedCase.title}`,
          ratio,
          targetSize: storyboardTargetSize,
          width: storyboardSize?.width,
          height: storyboardSize?.height,
          settings,
          prompt: finalPrompt
        }),
        tags: babyAssetTags('video', settings),
        width: storyboardSize?.width,
        height: storyboardSize?.height,
        targetSize: storyboardTargetSize,
        targetResolution: settings.imageResolution
      });
      state.setMessage('故事板完成，正在切割分镜...');
      const frames = await cutStoryboardIntoFrames(res.images[0], storyboardGrid, selectedCase.title, ratio);
      setStoryboardFrames(frames);
      setSelectedFrameId(frames[0]?.id || '');
      state.setMessage(`故事板完成，已切出 ${frames.length} 个分镜`);
    } catch (error) {
      state.setError(error instanceof Error ? error.message : '故事板生成失败');
    } finally {
      state.setBusy(false);
    }
  };

  const cutCurrentStoryboard = async () => {
    if (!storyboardImage) return state.setError('请先生成故事板');
    state.setBusy(true);
    state.setError('');
    state.setMessage('正在切割故事板...');
    try {
      const frames = await cutStoryboardIntoFrames(storyboardImage, storyboardGrid, selectedCase.title, ratio);
      setStoryboardFrames(frames);
      setSelectedFrameId(frames[0]?.id || '');
      state.setMessage(`已按 ${selectedGrid.label} 切出 ${frames.length} 个分镜`);
    } catch (error) {
      state.setError(error instanceof Error ? error.message : '故事板切割失败');
    } finally {
      state.setBusy(false);
    }
  };

  const redrawSelectedFrame = async () => {
    const endpoint = settings.image;
    const endpointError = assertEndpoint(endpoint, '图像模型');
    if (endpointError) return state.setError(endpointError);
    if (!selectedFrame) return state.setError('请先选择一个分镜');

    const redrawPrompt = `
Redraw this single storyboard frame as a standalone high-quality fashion video source frame.
Case: ${selectedCase.title}
Frame: ${selectedFrame.index}
Camera language: ${selectedCase.camera}
Commercial focus: ${selectedCase.copy}

Rules:
- Keep the same product, garment details, subject identity, composition and shot intention from the selected frame.
- Improve clarity, lighting, product readability and video-ready production quality.
- Do not change the product design, do not invent unrelated props, do not add watermark or backend/member/order/admin content.
- Output one polished ${ratio} image ready for image-to-video generation.
${customPrompt.trim() ? `Additional direction: ${customPrompt.trim()}` : ''}
`.trim();

    state.setBusy(true);
    state.setError('');
    state.setMessage(`正在重绘第 ${selectedFrame.index} 个分镜...`);
    try {
      const finalPrompt = withImageConstraints(redrawPrompt, settings);
      const res = await window.cloudatlas.generateImage({
        ...endpointPayload(endpoint),
        prompt: finalPrompt,
        referenceImages: [selectedFrame.dataUrl, ...images.map((img) => img.dataUrl)],
        aspectRatio: ratio,
        size: ratioToSize(ratio, settings.imageResolution),
        resolution: settings.imageResolution,
        thinkingMode: settings.thinkingMode
      });
      if (!res.success || !res.images?.[0]) throw new Error(res.error || '分镜重绘失败');
      setStoryboardFrames((frames) => frames.map((frame) => frame.id === selectedFrame.id ? { ...frame, dataUrl: res.images[0], prompt: finalPrompt, redrawn: true } : frame));
      const frameSize = await readImageSize(res.images[0]).catch(() => null);
      const frameTargetSize = ratioToSize(ratio, settings.imageResolution);
      addGalleryItem({
        type: 'image',
        moduleName: `视频分镜重绘 / ${selectedCase.title}`,
        filename: `storyboard_frame_${selectedCase.id}_${selectedFrame.index}_${Date.now()}.png`,
        dataUrl: res.images[0],
        prompt: finalPrompt,
        note: buildBabyAssetReviewNote({
          moduleId: 'video',
          moduleName: `视频分镜重绘 / ${selectedCase.title}`,
          ratio,
          targetSize: frameTargetSize,
          width: frameSize?.width,
          height: frameSize?.height,
          settings,
          prompt: finalPrompt
        }),
        tags: babyAssetTags('video', settings),
        width: frameSize?.width,
        height: frameSize?.height,
        targetSize: frameTargetSize,
        targetResolution: settings.imageResolution
      });
      state.setMessage(`第 ${selectedFrame.index} 个分镜已重绘，可继续生成视频`);
    } catch (error) {
      state.setError(error instanceof Error ? error.message : '分镜重绘失败');
    } finally {
      state.setBusy(false);
    }
  };

  const generateVideo = async (sourceMode: 'storyboard' | 'frame' = 'storyboard') => {
    const endpoint = settings.video;
    const endpointError = assertEndpoint(endpoint, '视频模型');
    if (endpointError) return state.setError(endpointError);
    const sourceFrame = sourceMode === 'frame' ? selectedFrame : null;
    const sourceImage = sourceFrame?.dataUrl || storyboardImage || images[0]?.dataUrl;
    if (!sourceImage) return state.setError(sourceMode === 'frame' ? '请先选择一个分镜' : '请先生成故事板，或上传一张故事板/产品参考图');
    const submitPrompt = sourceFrame ? `${sourceFrame.prompt}\n\n${videoPrompt}` : (videoPrompt || storyboardVideoPrompt);
    const sourceLabel = sourceFrame ? `分镜 ${sourceFrame.index}` : '故事板';

    state.setBusy(true);
    state.setError('');
    state.setMessage(`正在用${sourceLabel}提交视频任务...`);
    let res = await window.cloudatlas.generateVideo({
      ...endpointPayload(endpoint),
      prompt: submitPrompt,
      imageData: sourceImage,
      durationSeconds: duration,
      aspectRatio: ratio,
      resolution: '1080P'
    });
    if (res.success && res.operationName) {
      for (let i = 0; i < 60; i += 1) {
        state.setMessage(`视频渲染中... ${i + 1}/60`);
        await new Promise((resolve) => setTimeout(resolve, 5000));
        res = await window.cloudatlas.pollVideo({ ...endpointPayload(endpoint), operationName: res.operationName });
        if (!res.success || res.videoUrl || res.done) break;
      }
    }
    state.setBusy(false);
    if (!res.success) return state.setError(res.error || '视频生成失败');
    if (!res.videoUrl) return state.setError('视频任务完成但没有返回视频地址');
    addGalleryItem({ type: 'video', moduleName: `短视频 / ${selectedCase.title}`, filename: `video_${selectedCase.id}_${sourceFrame ? `frame_${sourceFrame.index}_` : ''}${Date.now()}.mp4`, dataUrl: res.videoUrl, prompt: submitPrompt });
    state.setMessage(`${sourceLabel}视频生成完成`);
  };

  const analyzeVideo = async () => {
    const endpoint = settings.vision;
    const endpointError = assertEndpoint(endpoint, '视觉/文本模型');
    if (endpointError) return state.setError(endpointError);
    if (!analysisVideo?.dataUrl) return state.setError('请先上传一个可分析的视频文件');

    const analysisPrompt = buildVideoFrameAnalysisPrompt({ caseTitle: selectedCase.title, customPrompt });
    state.setBusy(true);
    state.setError('');
    state.setMessage('正在抽取视频关键帧...');
    try {
      const frames = await extractVideoFrames(analysisVideo.dataUrl, 8);
      setAnalysisFrames(frames);
      state.setMessage(`已抽取 ${frames.length} 帧，正在提交视觉分析...`);
      const res = await window.cloudatlas.analyzeImage({
        ...endpointPayload(endpoint),
        prompt: analysisPrompt,
        images: frames,
        temperature: 0.35
      });
      if (!res.success || !res.text?.trim()) throw new Error(res.error || '视频分析没有返回内容');
      setAnalysisText(res.text);
      setAdaptText('');
      addGalleryItem({
        type: 'text',
        moduleName: `视频逐帧分析 / ${selectedCase.title}`,
        filename: `video_analysis_${selectedCase.id}_${Date.now()}.txt`,
        text: res.text,
        prompt: analysisPrompt
      });
      state.setMessage('视频逐帧分析完成，结果已进入资产库');
    } catch (error) {
      state.setError(error instanceof Error ? error.message : '视频分析失败');
    } finally {
      state.setBusy(false);
    }
  };

  const adaptVideoToProduct = async () => {
    const endpoint = settings.vision;
    const endpointError = assertEndpoint(endpoint, '视觉/文本模型');
    if (endpointError) return state.setError(endpointError);
    if (!analysisText.trim()) return state.setError('请先完成视频逐帧分析');
    if (images.length === 0) return state.setError('请上传要适配的新商品参考图');

    const adaptPrompt = buildVideoProductAdaptPrompt({ analysisText, directive: adaptDirective });
    state.setBusy(true);
    state.setError('');
    state.setMessage('正在生成商品适配方案...');
    try {
      const res = await window.cloudatlas.analyzeImage({
        ...endpointPayload(endpoint),
        prompt: adaptPrompt,
        images: images.map((img) => img.dataUrl),
        temperature: 0.35
      });
      if (!res.success || !res.text?.trim()) throw new Error(res.error || '商品适配没有返回内容');
      setAdaptText(res.text);
      addGalleryItem({
        type: 'text',
        moduleName: `视频商品适配 / ${selectedCase.title}`,
        filename: `video_adapt_${selectedCase.id}_${Date.now()}.txt`,
        text: res.text,
        prompt: adaptPrompt
      });
      state.setMessage('商品适配方案生成完成，结果已进入资产库');
    } catch (error) {
      state.setError(error instanceof Error ? error.message : '商品适配失败');
    } finally {
      state.setBusy(false);
    }
  };

  return (
    <ModuleShell
      title="短视频"
      busy={state.busy}
      error={state.error}
      message={state.message}
      onGenerate={generateStoryboard}
      secondaryAction={{ label: '用故事板/首图生成视频', onClick: () => void generateVideo('storyboard') }}
      prompt={prompt}
    >
      <ImagePicker images={images} setImages={setImages} targetModule="短视频" />
      <SelectField
        label="视频大师案例"
        value={caseId}
        options={videoMasterCases.map((item) => ({ value: item.id, label: `${item.label} · ${item.title}` }))}
        onChange={changeCase}
      />
      <pre className="status-box">
        {[
          selectedCase.summary,
          `结构：${selectedCase.structure}`,
          `镜头：${selectedCase.camera}`,
          `节奏：${selectedCase.video}`,
          `分镜网格：${selectedGrid.label}`
        ].join('\n')}
      </pre>
      {storyboardImage && <pre className="status-box">已生成故事板，生成视频时将优先使用该故事板作为视觉计划。</pre>}
      <SelectField
        label="故事板网格"
        value={storyboardGrid}
        options={storyboardGridOptions}
        onChange={(value) => {
          setStoryboardGrid(value);
          setStoryboardFrames([]);
          setSelectedFrameId('');
        }}
      />
      <SelectField
        label="类型"
        value={mode}
        options={[
          { value: 'social', label: '种草短视频' },
          { value: 'product', label: '产品广告' },
          { value: 'lookbook', label: 'Lookbook' }
        ]}
        onChange={setMode}
      />
      <SelectField label="比例" value={ratio} options={ratioOptions()} onChange={setRatio} />
      <Field label="时长"><input type="number" min={3} max={15} value={duration} onChange={(e) => setDuration(Number(e.target.value))} /></Field>
      <Field label="导演补充"><textarea value={customPrompt} onChange={(e) => setCustomPrompt(e.target.value)} /></Field>
      <div className="actions">
        <button className="btn" type="button" disabled={state.busy || !storyboardImage} onClick={cutCurrentStoryboard}>
          <Scissors size={17} /> 切割故事板
        </button>
        <button className="btn" type="button" disabled={state.busy || !selectedFrame} onClick={redrawSelectedFrame}>
          <Wand2 size={17} /> 重绘选中分镜
        </button>
        <button className="btn" type="button" disabled={state.busy || !selectedFrame} onClick={() => void generateVideo('frame')}>
          <Film size={17} /> 用选中分镜生成视频
        </button>
      </div>
      {storyboardImage && (
        <div className="storyboard-preview">
          <img src={storyboardImage} alt="故事板预览" />
        </div>
      )}
      {storyboardFrames.length > 0 && (
        <div className="storyboard-frame-panel">
          <div className="panel-header compact">
            <strong>分镜切割</strong>
            <span>{storyboardFrames.length} 格</span>
          </div>
          <div className="storyboard-frame-grid">
            {storyboardFrames.map((frame) => (
              <button
                className={`storyboard-frame ${selectedFrameId === frame.id ? 'selected' : ''}`}
                type="button"
                key={frame.id}
                onClick={() => setSelectedFrameId(frame.id)}
              >
                <img src={frame.dataUrl} alt={`分镜 ${frame.index}`} />
                <span>{frame.redrawn ? `重绘 ${frame.index}` : `分镜 ${frame.index}`}</span>
              </button>
            ))}
          </div>
        </div>
      )}
      <div className="video-analysis-panel">
        <div className="panel-header compact">
          <strong>视频逐帧分析</strong>
          <span>{analysisFrames.length > 0 ? `${analysisFrames.length} 帧` : '本地抽帧'}</span>
        </div>
        <div className="video-analysis-body">
          <div className="actions">
            <button className="btn" type="button" disabled={state.busy} onClick={pickAnalysisVideo}>
              <Film size={17} /> 上传分析视频
            </button>
            <button className="btn" type="button" disabled={state.busy || !analysisVideo} onClick={analyzeVideo}>
              <Brain size={17} /> AI 逐帧分析
            </button>
            <button className="btn" type="button" disabled={state.busy || !analysisText || images.length === 0} onClick={adaptVideoToProduct}>
              <Route size={17} /> 生成商品适配方案
            </button>
            <button className="btn" type="button" disabled={!analysisText && !adaptText} onClick={() => saveTextContent(adaptText || analysisText, `video_analysis_${Date.now()}.txt`)}>
              <Save size={17} /> 保存分析文本
            </button>
          </div>
          {analysisVideo && <pre className="status-box">已选择：{analysisVideo.filename}</pre>}
          {analysisFrames.length > 0 && (
            <div className="video-frame-strip">
              {analysisFrames.map((frame, index) => <img key={`${frame.slice(0, 32)}_${index}`} src={frame} alt={`视频抽帧 ${index + 1}`} />)}
            </div>
          )}
          <Field label="商品适配补充">
            <textarea value={adaptDirective} onChange={(event) => setAdaptDirective(event.target.value)} placeholder="例如：改成通勤女装卖点、强调面料质感、压缩成15秒抖音口播节奏..." />
          </Field>
          <Field label="分析/适配结果">
            <textarea
              className="text-output"
              value={adaptText || analysisText}
              readOnly
              placeholder="视频逐帧分析和商品适配方案会显示在这里，并自动进入右侧资产库。"
            />
          </Field>
        </div>
      </div>
    </ModuleShell>
  );
}

function ToolsModule() {
  const addGalleryItem = useAppStore((state) => state.addGalleryItem);
  const state = useGenerateState();
  const [images, setImages] = React.useState<UploadedImage[]>([]);
  const [videos, setVideos] = React.useState<PickedVideo[]>([]);
  const [engineStatus, setEngineStatus] = React.useState('');
  const [svgText, setSvgText] = React.useState('');

  const checkEngines = async () => {
    state.setError('');
    const [upscaleStatus, vectorStatus, ffmpegStatus] = await Promise.all([
      window.cloudatlas.checkUpscaleEngine(),
      window.cloudatlas.checkVectorizer(),
      window.cloudatlas.checkFfmpeg()
    ]);
    setEngineStatus(`RealESRGAN: ${upscaleStatus.available ? '可用' : '不可用'}\nVtracer: ${vectorStatus.available ? '可用' : '不可用'}\nFFmpeg: ${ffmpegStatus.available ? '可用' : '不可用'}`);
  };

  const upscale = async () => {
    const source = images[0]?.dataUrl;
    if (!source) return state.setError('请先上传一张图片');
    state.setBusy(true);
    state.setError('');
    state.setMessage('正在调用本地超分引擎...');
    const res = await window.cloudatlas.upscaleImage({ dataUrl: source, scale: 4, model: 'realesrgan-x4plus' });
    state.setBusy(false);
    if (!res.success || !res.dataUrl) return state.setError(res.error || '超分失败');
    addGalleryItem({ type: 'image', moduleName: '本地超分', filename: `upscale_${Date.now()}.png`, dataUrl: res.dataUrl, prompt: 'local realesrgan upscale' });
    state.setMessage('超分完成');
  };

  const vectorize = async () => {
    const source = images[0]?.dataUrl;
    if (!source) return state.setError('请先上传一张图片');
    state.setBusy(true);
    state.setError('');
    state.setMessage('正在调用本地矢量化引擎...');
    const res = await window.cloudatlas.vectorizeToSvg({ dataUrl: source });
    state.setBusy(false);
    if (!res.success || !res.svg) return state.setError(res.error || '矢量化失败');
    setSvgText(res.svg);
    addGalleryItem({ type: 'text', moduleName: 'SVG 矢量化', filename: `vector_${Date.now()}.svg`, text: res.svg, prompt: 'local vtracer vectorize' });
    state.setMessage('矢量化完成');
  };

  const chooseVideos = async () => {
    state.setError('');
    const res = await window.cloudatlas.pickVideos();
    if (res.success && res.files) setVideos(res.files);
  };

  const mergeSelectedVideos = async () => {
    if (videos.length < 2) return state.setError('请至少选择两个视频');
    state.setBusy(true);
    state.setError('');
    state.setMessage('正在调用 FFmpeg 合并视频...');
    const res = await window.cloudatlas.mergeVideos({ files: videos });
    state.setBusy(false);
    if (!res.success || !res.dataUrl) return state.setError(res.error || '视频合并失败');
    addGalleryItem({ type: 'video', moduleName: '视频合并', filename: `merged_${Date.now()}.mp4`, dataUrl: res.dataUrl, prompt: 'local ffmpeg merge' });
    state.setMessage('视频合并完成');
  };

  return (
    <div className="workbench">
      <section className="module-card controls">
        <div className="module-title"><h2>本地工具</h2></div>
        <ImagePicker images={images} setImages={setImages} max={1} targetModule="本地工具" />
        <div className="actions">
          <button className="btn" type="button" onClick={checkEngines}>检测引擎</button>
          <button className="btn primary" type="button" disabled={state.busy} onClick={upscale}>图片超分</button>
          <button className="btn" type="button" disabled={state.busy} onClick={vectorize}>矢量化 SVG</button>
          <button className="btn" type="button" disabled={state.busy} onClick={chooseVideos}>选择视频</button>
          <button className="btn" type="button" disabled={state.busy || videos.length < 2} onClick={mergeSelectedVideos}>合并视频</button>
        </div>
        {videos.length > 0 && <pre className="status-box">{videos.map((video) => video.filename).join('\n')}</pre>}
        {engineStatus && <pre className="status-box">{engineStatus}</pre>}
        <OperationStatusPanel
          busy={state.busy}
          error={state.error}
          message={state.message}
          busyTitle="本地工具处理中"
          successTitle="本地工具处理完成"
          progressSteps={['读取本地文件', '调用本地引擎', '生成处理结果', '保存到资产库']}
          idleText="上传图片后可做超分或矢量化；选择两个以上视频后可合并。处理结果会自动进入右侧资产库。"
        />
      </section>
      <section className="module-card prompt-card">
        <div className="panel-header"><strong>SVG 预览</strong><button className="icon-btn" type="button" title="保存 SVG" onClick={() => void window.cloudatlas.saveFile({ content: svgText, defaultName: `vector_${Date.now()}.svg` })}><Save size={15} /></button></div>
        <textarea className="prompt-preview" value={svgText} readOnly placeholder="矢量化结果会显示在这里" />
      </section>
    </div>
  );
}

function SettingsModule() {
  const settings = useAppStore((state) => state.settings);
  const updateSettings = useAppStore((state) => state.updateSettings);
  const endpointProfiles = useAppStore((state) => state.endpointProfiles);
  const addEndpointProfile = useAppStore((state) => state.addEndpointProfile);
  const removeEndpointProfile = useAppStore((state) => state.removeEndpointProfile);
  const exportProjectArchive = useAppStore((state) => state.exportProjectArchive);
  const importProjectArchive = useAppStore((state) => state.importProjectArchive);
  const [engineStatus, setEngineStatus] = React.useState('');
  const [archiveStatus, setArchiveStatus] = React.useState('');
  const [endpointProfileName, setEndpointProfileName] = React.useState('');
  const [selectedEndpointProfileId, setSelectedEndpointProfileId] = React.useState('');
  const selectedEndpointProfile = endpointProfiles.find((profile) => profile.id === selectedEndpointProfileId);
  const updateEndpoint = (key: 'image' | 'vision' | 'video', patch: Partial<AppSettings['image']>) => {
    updateSettings({ [key]: { ...settings[key], ...patch } } as Partial<AppSettings>);
  };
  const imagePresets = [
    { value: 'gpt-image-1', label: 'OpenAI 图像默认 gpt-image-1' },
    { value: 'grok-imagine-image-lite', label: 'Grok 生图 grok-imagine-image-lite' },
    { value: 'custom', label: '自定义模型名' }
  ];
  const endpointLabels: Record<'image' | 'vision' | 'video', string> = {
    image: '图像生成/编辑',
    vision: '视觉分析/文本',
    video: '视频生成'
  };
  const summary = buildSettingsSummary(settings);
  const saveEndpointProfile = () => {
    const profile = addEndpointProfile({
      name: endpointProfileName.trim() || `接口配置 ${new Date().toLocaleString()}`,
      settings: cloneSettings(settings),
      note: [
        settings.image.model ? `图像：${settings.image.model}` : '',
        settings.vision.model ? `视觉：${settings.vision.model}` : '',
        settings.video.model ? `视频：${settings.video.model}` : ''
      ].filter(Boolean).join(' / ')
    });
    setSelectedEndpointProfileId(profile.id);
    setEndpointProfileName('');
  };
  const applyEndpointProfile = () => {
    if (!selectedEndpointProfile) return;
    updateSettings(cloneSettings(selectedEndpointProfile.settings));
  };
  const deleteEndpointProfile = () => {
    if (!selectedEndpointProfile) return;
    removeEndpointProfile(selectedEndpointProfile.id);
    setSelectedEndpointProfileId('');
  };
  const checkEngines = async () => {
    const [upscaleStatus, vectorStatus, ffmpegStatus] = await Promise.all([
      window.cloudatlas.checkUpscaleEngine(),
      window.cloudatlas.checkVectorizer(),
      window.cloudatlas.checkFfmpeg()
    ]);
    setEngineStatus([
      `RealESRGAN: ${upscaleStatus.available ? '可用' : `不可用${upscaleStatus.error ? ` - ${upscaleStatus.error}` : ''}`}`,
      `Vtracer: ${vectorStatus.available ? '可用' : `不可用${vectorStatus.error ? ` - ${vectorStatus.error}` : ''}`}`,
      `FFmpeg: ${ffmpegStatus.available ? '可用' : `不可用${ffmpegStatus.error ? ` - ${ffmpegStatus.error}` : ''}`}`
    ].join('\n'));
  };
  const saveSummary = () => {
    void window.cloudatlas.saveFile({ content: summary, defaultName: `mengyi_diagnostics_${Date.now()}.txt` });
  };
  const saveProjectArchive = () => {
    const archive = exportProjectArchive();
    void window.cloudatlas.saveFile({
      content: JSON.stringify(archive, null, 2),
      defaultName: `mengyi_project_archive_${Date.now()}.json`
    });
    setArchiveStatus(`已生成项目归档：${archive.gallery.length} 个资产，${archive.customDetailPresets.length} 个详情页预设，${archive.modelProfiles.length} 个模特档案，${archive.promptTemplates?.length || 0} 条业务指令模板`);
  };
  const restoreProjectArchive = async () => {
    setArchiveStatus('');
    const result = await window.cloudatlas.openProjectArchive();
    if (!result.success || !result.content) {
      if (!result.cancelled) setArchiveStatus(result.error || '项目归档读取失败');
      return;
    }
    try {
      const parsed = JSON.parse(result.content);
      if (parsed?.version !== 1) throw new Error('归档版本不兼容');
      importProjectArchive(parsed);
      setArchiveStatus(`已导入项目归档：${result.filename || 'archive.json'}`);
    } catch (error) {
      setArchiveStatus(error instanceof Error ? error.message : '项目归档解析失败');
    }
  };

  return (
    <div className="module-card settings-grid">
      <h2>本地模型设置</h2>
      <section className="settings-section endpoint-profile-section">
        <h3>接口配置存档</h3>
        <p className="section-note">把当前图像、视觉/文本、视频三组 Base URL、API Key、模型名和通用参数保存为本地档案，后续可一键套用。</p>
        <div className="profile-library-row">
          <input value={endpointProfileName} onChange={(event) => setEndpointProfileName(event.target.value)} placeholder="存档名称，例如：Grok中转 / OpenAI主线 / 备用线路" />
          <button className="btn primary" type="button" onClick={saveEndpointProfile}>
            <Save size={16} /> 保存当前配置
          </button>
        </div>
        <div className="profile-library-row">
          <select
            value={selectedEndpointProfileId}
            onChange={(event) => setSelectedEndpointProfileId(event.target.value)}
          >
            <option value="">选择接口配置存档</option>
            {endpointProfiles.map((profile) => (
              <option key={profile.id} value={profile.id}>{profile.name}</option>
            ))}
          </select>
          <button className="btn" type="button" disabled={!selectedEndpointProfile} onClick={applyEndpointProfile}>
            <PackageCheck size={16} /> 套用存档
          </button>
          <button className="btn ghost" type="button" disabled={!selectedEndpointProfile} onClick={deleteEndpointProfile}>
            <Eraser size={16} /> 删除
          </button>
        </div>
        <div className="endpoint-profile-list">
          {endpointProfiles.slice(0, 6).map((profile) => (
            <button
              className={`endpoint-profile-card ${selectedEndpointProfileId === profile.id ? 'active' : ''}`}
              type="button"
              key={profile.id}
              onClick={() => setSelectedEndpointProfileId(profile.id)}
            >
              <strong>{profile.name}</strong>
              <span>{profile.note || '未填写模型摘要'}</span>
              <small>{new Date(profile.updatedAt).toLocaleString()}</small>
            </button>
          ))}
          {endpointProfiles.length === 0 && (
            <div className="empty inline-empty">
              <b>还没有接口配置存档</b>
              <span>填好接口后点击“保存当前配置”，下次直接套用。</span>
            </div>
          )}
        </div>
      </section>
      {(['image', 'vision', 'video'] as const).map((key) => (
        <section className="settings-section" key={key}>
          <h3>{key === 'image' ? '图像生成/编辑' : key === 'vision' ? '视觉分析/文本' : '视频生成'}</h3>
          {key === 'image' && (
            <SelectField
              label="图像模型预设"
              value={imagePresets.find((item) => item.value === settings.image.model) ? settings.image.model : 'custom'}
              options={imagePresets}
              onChange={(value) => {
                if (value === 'custom') return;
                updateEndpoint('image', { model: value });
              }}
            />
          )}
          <Field label="Base URL"><input value={settings[key].baseUrl} onChange={(e) => updateEndpoint(key, { baseUrl: e.target.value })} placeholder="https://api.example.com/v1" /></Field>
          <Field label="API Key"><input type="password" value={settings[key].apiKey} onChange={(e) => updateEndpoint(key, { apiKey: e.target.value })} /></Field>
          <Field label="模型"><input value={settings[key].model} onChange={(e) => updateEndpoint(key, { model: e.target.value })} /></Field>
        </section>
      ))}
      <section className="settings-section">
        <h3>通用参数</h3>
        <SelectField
          label="图片清晰度"
          value={settings.imageResolution}
          options={['1K', '2K', '4K', '720P', '1080P'].map((value) => ({ value, label: value }))}
          onChange={(value) => updateSettings({ imageResolution: value as AppSettings['imageResolution'] })}
        />
        <SelectField
          label="思考模式"
          value={settings.thinkingMode}
          options={['Off', 'Low', 'Medium', 'High'].map((value) => ({ value, label: value }))}
          onChange={(value) => updateSettings({ thinkingMode: value as AppSettings['thinkingMode'] })}
        />
      </section>
      <section className="settings-section">
        <h3>全局生图约束</h3>
        <p className="section-note">自动追加到平铺、室内、室外、修图、设计、海报、详情页、企划页和短视频故事板/分镜重绘的生图提示词里。</p>
        <ImageConstraintPanel />
      </section>
      <section className="settings-section">
        <h3>本地项目归档</h3>
        <p className="section-note">导出/导入当前业务数据，包括资产库、商品/SKU档案、发布/渠道计划、详情页自定义预设、模特档案、业务指令模板、生产任务看板和本地模型配置。</p>
        <div className="diagnostic-toolbar">
          <button className="btn" type="button" onClick={saveProjectArchive}>
            <Save size={16} /> 导出项目归档
          </button>
          <button className="btn" type="button" onClick={restoreProjectArchive}>
            <PackageCheck size={16} /> 导入项目归档
          </button>
        </div>
        {archiveStatus && <pre className="status-box">{archiveStatus}</pre>}
      </section>
      <section className="settings-section">
        <h3>配置诊断</h3>
        <div className="diagnostic-grid">
          {(['image', 'vision', 'video'] as const).map((key) => {
            const health = endpointHealth(settings[key]);
            return (
              <div className={`diagnostic-card ${health.ready ? 'ready' : ''}`} key={key}>
                <strong>{endpointLabels[key]}</strong>
                <span>Base URL：{health.baseUrl || '未填写'}</span>
                <span>API Key：{health.apiKeyMasked}</span>
                <span>模型：{health.model || '未填写'}</span>
                <b>{health.ready ? '已就绪' : '待配置'}</b>
              </div>
            );
          })}
        </div>
        <div className="diagnostic-toolbar">
          <button className="btn" type="button" onClick={checkEngines}>检测本地引擎</button>
          <button className="btn" type="button" onClick={saveSummary}>保存诊断摘要</button>
        </div>
        {engineStatus && <pre className="status-box">{engineStatus}</pre>}
        <pre className="status-box">{summary}</pre>
      </section>
    </div>
  );
}

function App() {
  const [active, setActive] = React.useState<ModuleId>('home');
  const layout = useAppStore((state) => state.layout);
  const updateLayout = useAppStore((state) => state.updateLayout);
  const moduleViews = React.useMemo<Array<{ id: ModuleId; node: React.ReactNode }>>(() => [
    { id: 'home', node: <HomeModule onSelect={setActive} /> },
    { id: 'flatlay', node: <FlatlayModule /> },
    { id: 'indoor', node: <IndoorModule /> },
    { id: 'outdoor', node: <OutdoorModule /> },
    { id: 'retouch', node: <RetouchModule /> },
    { id: 'designer', node: <DesignerModule /> },
    { id: 'content', node: <ContentDesignModule /> },
    { id: 'poster', node: <PosterModule /> },
    { id: 'detail', node: <DetailModule /> },
    { id: 'copywriting', node: <CopywritingModule /> },
    { id: 'planning', node: <PlanningBrainModule /> },
    { id: 'thinking', node: <ThinkingBrainModule /> },
    { id: 'workspace', node: <WorkspaceModule /> },
    { id: 'commerce', node: <CommerceRoadmapModule onSelectModule={setActive} /> },
    { id: 'video', node: <VideoModule /> },
    { id: 'tools', node: <ToolsModule /> },
    { id: 'settings', node: <SettingsModule /> }
  ], [setActive]);
  const shellStyle = {
    '--asset-panel-width': `${layout.assetPanelWidth}px`
  } as React.CSSProperties;
  const activeMeta = moduleMeta[active];
  const activeGuide = getModuleGuide(active);
  const startAssetResize = (event: React.PointerEvent<HTMLButtonElement>) => {
    event.preventDefault();
    const startX = event.clientX;
    const startWidth = layout.assetPanelWidth;
    const move = (moveEvent: PointerEvent) => {
      const nextWidth = Math.min(620, Math.max(280, startWidth - (moveEvent.clientX - startX)));
      updateLayout({ assetPanelWidth: nextWidth });
    };
    const up = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };

  return (
    <div
      className={`app-shell theme-${layout.theme} ${layout.sidebarCollapsed ? 'sidebar-collapsed' : ''} ${layout.assetPanelCollapsed ? 'asset-panel-collapsed' : ''}`}
      style={shellStyle}
    >
      <AppTopBar
        active={active}
        sidebarCollapsed={layout.sidebarCollapsed}
        assetPanelCollapsed={layout.assetPanelCollapsed}
        theme={layout.theme}
        onToggleSidebar={() => updateLayout({ sidebarCollapsed: !layout.sidebarCollapsed })}
        onToggleAssetPanel={() => updateLayout({ assetPanelCollapsed: !layout.assetPanelCollapsed })}
        onToggleTheme={() => updateLayout({ theme: layout.theme === 'light' ? 'dark' : 'light' })}
        onSelectModule={setActive}
      />
      <nav className="sidebar">
        <button className="sidebar-local-toggle" type="button" title={layout.sidebarCollapsed ? '展开菜单' : '收起菜单'} onClick={() => updateLayout({ sidebarCollapsed: !layout.sidebarCollapsed })}>
          <Menu size={17} />
        </button>
        <div className="brand">
          <div className="brand-mark"><Shirt size={20} /><i /></div>
          <div><b>萌衣数创</b><span>宝宝服饰电商工作台</span></div>
          <button className="side-toggle icon-btn" type="button" title={layout.sidebarCollapsed ? '展开菜单' : '收起菜单'} onClick={() => updateLayout({ sidebarCollapsed: !layout.sidebarCollapsed })}>
            <Menu size={16} />
          </button>
        </div>
        <div className="quick-start">
          <strong>{layout.sidebarCollapsed ? '当前模块' : `当前模块：${activeMeta.headline}`}</strong>
          {!layout.sidebarCollapsed && (
            <>
              <span>{activeMeta.summary}</span>
              <div className="quick-start-steps">
                {activeGuide.process.slice(0, 3).map((step, index) => (
                  <span key={step}><b>{String(index + 1).padStart(2, '0')}</b>{step}</span>
                ))}
              </div>
            </>
          )}
        </div>
        {sidebarGroups.map((group) => (
          <div className="sidebar-group" key={group.title}>
            <span className="sidebar-group-title">{group.title}</span>
            {group.items.map((moduleId) => {
              const item = modules.find((module) => module.id === moduleId);
              if (!item) return null;
              const Icon = item.icon;
              return (
                <button key={item.id} className={`nav-item ${active === item.id ? 'active' : ''}`} type="button" title={item.label} onClick={() => setActive(item.id)}>
                  <Icon size={18} /><span>{item.label}</span>
                </button>
              );
            })}
          </div>
        ))}
        <div className="side-foot">
          <button className="ghost-btn" type="button" onClick={() => setActive('home')}>
            <Compass size={15} /> 总览
          </button>
          <button className="primary-btn" type="button" onClick={() => setActive('settings')}>
            <Settings size={15} /> 设置
          </button>
        </div>
      </nav>
      <main className="main-area">
        <RuntimeBanner />
        <WorkspaceHeader active={active} />
        <div className="module-keepalive-root">
          {moduleViews.map((view) => (
            <div className={`module-keepalive ${active === view.id ? 'active' : ''}`} key={view.id} aria-hidden={active !== view.id}>
              {view.node}
            </div>
          ))}
        </div>
      </main>
      <button className="asset-resizer" type="button" title="拖拽调整资产库宽度" onPointerDown={startAssetResize}>
        <GripVertical size={16} />
      </button>
      <ResultPanel onSelectModule={setActive} />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')!).render(<App />);
