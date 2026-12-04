import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const requiredFiles = [
  'package.json',
  'electron/main.ts',
  'electron/preload.ts',
  'src/main.tsx',
  'src/lib/reports/production.ts',
  'src/lib/reports/sku.ts',
  'src/lib/reports/channel.ts',
  'src/lib/media.ts',
  'src/lib/detailAnalysis.ts',
  'src/lib/generation.ts',
  'src/components/assets/AssetThumbnail.tsx',
  'src/components/assets/ResultPanel.tsx',
  'src/modules/tools/ToolsModule.tsx',
  'src/modules/thinking/ThinkingBrainModule.tsx',
  'src/modules/content/ContentDesignModule.tsx',
  'src/modules/poster/PosterModule.tsx',
  'src/modules/copywriting/CopywritingModule.tsx',
  'src/modules/indoor/IndoorModule.tsx',
  'src/modules/outdoor/OutdoorModule.tsx',
  'src/modules/retouch/RetouchModule.tsx',
  'src/modules/flatlay/FlatlayModule.tsx',
  'src/modules/refclothes/RefClothesSwapModule.tsx',
  'src/modules/planning/PlanningBrainModule.tsx',
  'src/modules/settings/SettingsModule.tsx',
  'src/modules/video/VideoModule.tsx',
  'src/modules/detail/DetailModule.tsx',
  'src/lib/language.ts',
  'src/modules/workspace/WorkspaceModule.tsx',
  'src/App.tsx',
  'src/familyWorkbench.ts',
  'src/components/AssetLocalEditor.tsx',
  'src/components/RuntimeErrorBoundary.tsx',
  'src/lib/imageStorage.ts',
  'src/prompts.ts',
  'src/prompts/catalog.ts',
  'src/store/index.ts',
  'src/types.ts',
  'src/styles.css',
  'scripts/make-portable.mjs',
  'README.md'
];

const promptChecks = [
  'GARMENT RETOUCHING & PRECISION FLATLAY TASK',
  'INDOOR REALISTIC FAMILY BASICS SHOOT TASK',
  'OUTDOOR FAMILY BASICS LOCATION SHOOT TASK',
  'RETOUCH STUDIO COMMERCIAL EDIT TASK',
  'Family basics bestseller extension task',
  'FAMILY BASICS COMMERCIAL MAIN IMAGE DESIGN TASK',
  'CRITICAL PRODUCT CONSISTENCY',
  'GARMENT FIT & SILHOUETTE CONTROL',
  'buildGarmentFitPrompt',
  'MODEL / BODY CONTROL',
  'MODEL / WEARING CONTROL',
  'buildContentDesignPrompt',
  'buildPlanningPrompt',
  'planningPresets',
  'buildPlanningPresetSlidePrompt',
  'buildPlanningPresetDeckBrief',
  '全家暖调家居企划',
  'detailPresets',
  'buildDetailPresetSlidePrompt',
  'buildDetailPresetDeckBrief',
  'buildDetailLongImageAnalysisPrompt',
  '暖绒奶油保暖风',
  '纯棉居家舒适风',
  '德绒发热科技风',
  '全家基础简装实惠风',
  '盒装礼盒高端风',
  'buildThinkingBrainPrompt',
  'buildWorkspacePrompt',
  'videoMasterCases',
  'buildVideoMasterStoryboardPrompt',
  'buildVideoMasterVideoPrompt',
  'buildVideoFrameAnalysisPrompt',
  'buildVideoProductAdaptPrompt',
  '输出必须是一张',
  'storyboard image',
  // 阶段二 B 波新增标记：详情按品类预设 / 视频 12 类 / 平铺与参考图要点
  '保暖套装详情（秋衣秋裤/加绒）',
  '夏季套装详情（短袖短裤）',
  '单品详情（T恤/背心/秋裤/保暖裤）',
  'detailToneSkins',
  '{{克重数值}}',
  'main_video',
  'fabric_stretch',
  'fleece_reveal',
  'onbody_show',
  'gift_unboxing',
  'gifting_scene',
  'durationRange',
  'subtitleStyle',
  'videoSubtitleGuideline',
  'FLATLAY PRODUCT ACCURACY',
  'buildRefClothesSwapPrompt',
  'FIXED NEGATIVE TAIL',
  // 主图点击标准并入（点击率提升大师口径，适配舒衣品类）：首图结构/拍摄组合/手机端可读/配色与文案
  'mainImageStructures',
  'shootCombos',
  'MAIN IMAGE CLICK STANDARD',
  '200PX READABILITY VETO',
  'MAIN-IMAGE / FIRST-SCREEN CONSISTENCY',
  'COPY & NUMBERS RULE',
  'SHOOT COMBO',
  // 详情页接线修复：色调皮肤/单品类型由界面选中值贯通 builder，不再让模型自选
  'Selected tone skin',
  'Selected item skin',
  'resolveDetailToneSkin',
  'getDetailSizeVariantContent',
  'resolveDetailSizeVariant',
  'Packaging tier (from the linked SKU profile)',
  // 批量生成台对齐：已确认面料/材质贯通（确认时唯一依据、未确认时禁止猜测成分）
  'Confirmed fabric/material (user-verified from the wash label)',
  'Fabric/material is NOT user-confirmed: never guess',
  'confirmedFabric'
];

const roadmapPromptChecks = [
  'familyClothingCategories',
  'familySizePresets',
  'fabricOptions',
  'fabricWeightTiers',
  'buildDetailAiAnalysisPrompt',
  'text2imgTemplates',
  'buildText2ImagePrompt'
];

const familyWorkbenchChecks = [
  'familyProductionStandards',
  '白底平铺主图',
  '颜色一致性',
  '首屏：商品定位',
  '颜色不偏',
  '版型不变',
  '方便上架',
  // 主图点击标准并入：质检否决项/结构配色/主图详情一致/文案规范/拍摄组合
  '主图手机端可读性',
  '200px',
  '70:25:5',
  '图骗点击',
  '文案规范',
  '五种首图结构',
  '拍摄组合覆盖'
];

const mainChecks = [
  'endpointCandidates',
  'requestJsonCandidates',
  'parseSseResponseText',
  'stream: false',
  'generateImage',
  'generateImageViaChatCompletions',
  'usesChatImageGeneration',
  'generateVideo',
  'pollVideo',
  'generateSpeech',
  'ai:generateSpeech',
  'ai:cancelImageGeneration',
  'activeImageGenerationControllers',
  'cancelled: true',
  'withProjectOutputLanguage',
  'outputLanguageNames',
  'PROJECT OUTPUT LANGUAGE',
  'muxAudioToVideo',
  'video:muxAudio',
  'file:save',
  'file:openProjectArchive',
  'file:exportAssetPack',
  'file:exportPsdAsset',
  'realesrgan:upscale',
  'vectorize:svg',
  'video:download',
  'video:pickVideos',
  'video:mergeVideos',
  'ffmpeg:check',
  'render-process-gone',
  'appendRuntimeLog',
  'corsEnabled',
  'asset-file-read-failed',
  'resourcePathWithCandidates',
  'process.resourcesPath',
  'originalResourcesDir',
  'realesrgan-ncnn-vulkan.exe',
  'vtracer.exe',
  'ffmpeg.exe'
];

const rendererChecks = [
  '室内实拍',
  '室外拍摄',
  '修图工作室',
  'detail-compact-section',
  '从详情长图识别预设（可选）',
  '重新拼接详情页长图',
  '取消批量生成',
  'cancelImageGeneration',
  '全项目生成语言',
  'appendProjectOutputLanguage',
  'registerOutputLanguageResolver',
  'outputLanguage',
  '本地模特档案',
  'modelProfiles',
  'profile-library',
  '模特参数',
  '版型穿着控制',
  '设计细节锁定',
  'buildIndoorShootPrompt',
  'buildOutdoorShootPrompt',
  '色调皮肤',
  '单品类型',
  '尺码屏版本',
  '自定义语言',
  'resolvePromptLanguage',
  'packagingTier',
  '包装档位',
  'buildRetouchStudioPrompt',
  '本地工具',
  'upscaleImage',
  'vectorizeToSvg',
  'mergeVideos',
  'pickVideos',
  'RuntimeBanner',
  'RuntimeErrorBoundary',
  'assetFileUrl',
  'AppTopBar',
  'topWorkflowModules',
  'top-workflow-tabs',
  'sidebarGroups',
  'sidebar-group',
  'assetPanelWidth',
  'asset-resizer',
  'assetViewMode',
  'resolutionStatus',
  'readImageSize',
  'sidebar-collapsed',
  'asset-panel-collapsed',
  '配置诊断',
  'buildSettingsSummary',
  '接口配置存档',
  'endpointProfiles',
  'addEndpointProfile',
  'removeEndpointProfile',
  '保存当前配置',
  '套用存档',
  'endpoint-profile-card',
  '本地项目归档',
  '导出项目归档',
  '导入项目归档',
  'openProjectArchive',
  '本地业务指令模板',
  'PromptTemplatePanel',
  'promptTemplates',
  'removeGalleryItem',
  'toggleGalleryFavorite',
  'updateGalleryItemMeta',
  'asset-context-menu',
  'asset-context-menu-info',
  'asset-export-menu',
  'exportImageAsFormat',
  'data:image/webp',
  'displayedGallery',
  'displayCount',
  'asset-preview-modal',
  'asset-preview-trigger',
  'asset-action-btn',
  '点击放大预览',
  '保存到本地',
  'sendAssetToModule',
  'consumePendingAssetUses',
  '引用到：',
  '引用到当前模块',
  '标签：',
  'buildAssetDeliveryManifest',
  '导出交付清单',
  '导出素材包',
  'exportAssetPack',
  'exportPsdAsset',
  'CloudAtlas 本地资产交付清单',
  '只看精选',
  '取消收藏',
  '收藏',
  '导入图片',
  '本地导入图片',
  '从资产库加入',
  'asset-picker',
  'asset-tools',
  'asset-tools-stats',
  '更多操作',
  'asset-load-more',
  '加载更多',
  'result-list',
  'asset-grid-mode',
  'app-shell',
  'workbench',
  'uploader',
  'result-card',
  'asset-picker-grid',
  'result-area',
  'result-area-foot',
  'WORKBENCH_RESULT_ALIASES',
  'matchesResultArea',
  'result-area-foot-hint',
  '视觉文案',
  'copywritingTasks',
  'buildCopywritingPrompt',
  '内容设计',
  'contentDesignTasks',
  'buildContentDesignPrompt',
  '详情页预设',
  '分析长图生成预设',
  '商品信息',
  '已确认面料/材质',
  '批量生成全套并拼长图',
  '生成详情页说明',
  '识别模板可编辑区',
  '保存预设修改',
  'detail-preset-editor',
  '删除自定义预设',
  '生成当前屏',
  '拼接详情页长图',
  'stitchDetailLongImage',
  '详情页长图',
  '上新企划',
  'planningTasks',
  'planningPresets',
  '生成当前企划页',
  '批量生成全套',
  'buildPlanningPrompt',
  '思维大脑',
  'thinkingTasks',
  'buildThinkingBrainPrompt',
  '生产看板',
  'workspaceTasks',
  'buildWorkspacePrompt',
  '本地商品/SKU档案库',
  'skuProfiles',
  'addSkuProfile',
  'buildSkuProfileManifest',
  'buildSkuProductionBrief',
  'buildSkuProductionTaskPack',
  'buildSkuChannelPlanPack',
  'buildSkuDeliveryPackage',
  'createSkuProductionKit',
  '本地SKU业务底稿',
  '生成业务底稿到资产库',
  '生成SKU生产任务包',
  '生成渠道发布计划包',
  '生成完整SKU生产套件',
  '导出SKU档案',
  '导出SKU交付包',
  '本地发布/渠道计划',
  'channelPlans',
  'addChannelPlan',
  'buildChannelPlanManifest',
  'buildChannelContentBrief',
  '本地渠道内容底稿',
  '生成渠道内容底稿到资产库',
  '导出发布计划',
  '本地生产任务看板',
  'productionTasks',
  'addProductionTask',
  'buildProductionTaskManifest',
  'buildProductionProgressReport',
  '本地业务交付总检',
  'buildBusinessDeliveryAuditReport',
  '导出总检报告',
  'business_delivery_audit',
  '本地上新批次作战表',
  'buildLaunchWaveReport',
  '导出批次作战表',
  'launch_wave',
  '生成批次生产套件',
  '导出任务清单',
  '导出进度报告',
  'grok-imagine-image-lite',
  '视频大师案例',
  'videoMasterCases',
  '故事板网格',
  '切割故事板',
  '重绘选中分镜',
  '用选中分镜生成视频',
  'cutStoryboardIntoFrames',
  '视频逐帧分析',
  'AI 逐帧分析',
  '视频配音',
  'AI 配音',
  '录制声音',
  '声音克隆',
  'generateSpeech',
  'muxAudioToVideo',
  '从当前案例带入脚本',
  '把配音合成到视频',
  '语音配音（TTS）',
  '克隆音色 ID',
  'normalizeSpeechSettings',
  '生成商品适配方案',
  'extractVideoFrames',
  'module-keepalive-root'
];

const imageConstraintChecks = [
  'ImageConstraintPanel',
  'withImageConstraints',
  'imageConstraints',
  'lockColor',
  'lockPattern',
  'lockConstruction',
  '全局生图约束',
  '颜色锁定',
  '图案/印花锁定',
  '结构件锁定',
  '全家穿着得体与安全',
  'extraNegative',
  'GLOBAL IMAGE GENERATION CONSTRAINTS'
];



const preloadChecks = [
  'generateSpeech',
  'cancelImageGeneration',
  'muxAudioToVideo',
  'openProjectArchive',
  'exportAssetPack',
  'exportPsdAsset',
  'checkFfmpeg',
  'pickVideos',
  'mergeVideos',
  'checkUpscaleEngine',
  'upscaleImage',
  'checkVectorizer',
  'vectorizeToSvg'
];

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

function read(file) {
  return fs.readFileSync(path.join(root, file), 'utf8');
}

function readTree(dir) {
  const entries = fs.readdirSync(path.join(root, dir), { withFileTypes: true });
  return entries.map((entry) => {
    const relative = path.join(dir, entry.name);
    if (entry.isDirectory()) return readTree(relative);
    return /\.(ts|tsx)$/.test(entry.name) ? read(relative) : '';
  }).join('\n');
}

for (const file of requiredFiles) {
  assert(fs.existsSync(path.join(root, file)), `missing file: ${file}`);
}

const prompts = `${read('src/prompts.ts')}\n${readTree('src/prompts')}`;
for (const needle of promptChecks) {
  assert(prompts.includes(needle), `missing prompt marker: ${needle}`);
}
for (const needle of roadmapPromptChecks) {
  assert(prompts.includes(needle), `missing roadmap prompt marker: ${needle}`);
}
for (const forbidden of [
  '登录', '会员', '余额', '订单', '充值', '机器码', '云端后台', '云后台', '管理后台', '管理员流程',
  'cloud backend', 'membership', 'balance system', 'recharge', 'machine-code', 'admin panel'
]) {
  assert(!prompts.includes(forbidden), `business prompt contains unrelated platform-system wording: ${forbidden}`);
}

const familyWorkbench = read('src/familyWorkbench.ts');
for (const needle of familyWorkbenchChecks) {
  assert(familyWorkbench.includes(needle), `missing family workbench marker: ${needle}`);
}

const main = read('electron/main.ts');
for (const needle of mainChecks) {
  assert(main.includes(needle), `missing main marker: ${needle}`);
}

const renderer = readTree('src');
for (const needle of rendererChecks) {
  assert(renderer.includes(needle), `missing renderer marker: ${needle}`);
}
for (const needle of imageConstraintChecks) {
  assert(renderer.includes(needle), `missing image constraint marker: ${needle}`);
}
for (const needle of ['AssetLocalEditor', 'maskData', 'maskGuideData', '资产库 / 局部修改', '生成局部修改']) {
  assert(renderer.includes(needle), `missing local asset edit marker: ${needle}`);
}

const preload = read('electron/preload.ts');
for (const needle of preloadChecks) {
  assert(preload.includes(needle), `missing preload marker: ${needle}`);
}

const client = read('src/lib/client.ts');
for (const needle of ['ensureCloudAtlasRuntime', 'createPreviewFallback', 'hasNativeRuntime']) {
  assert(client.includes(needle), `missing client runtime marker: ${needle}`);
}

const store = readTree('src/store');
for (const needle of ['customDetailPresets', 'addCustomDetailPreset', 'removeCustomDetailPreset', 'promptTemplates', 'addPromptTemplate', 'removePromptTemplate', 'endpointProfiles', 'addEndpointProfile', 'removeEndpointProfile', 'pendingAssetUses', 'sendAssetToModule', 'consumePendingAssetUses', 'updateGalleryItemMeta', 'width', 'height', 'targetSize', 'layout', 'updateLayout', 'normalizeLayoutPreferences', 'productionTasks', 'addProductionTask', 'updateProductionTask', 'skuProfiles', 'addSkuProfile', 'updateSkuProfile', 'channelPlans', 'addChannelPlan', 'updateChannelPlan', 'exportProjectArchive', 'importProjectArchive', 'uiLanguage', 'uiLanguageCustom', 'setUiLanguage', 'setUiLanguageCustom']) {
  assert(store.includes(needle), `missing store marker: ${needle}`);
}
for (const needle of ['imageConstraints', 'normalizeImageConstraints', 'lockConstruction', 'familySafety']) {
  assert(store.includes(needle), `missing image constraint store marker: ${needle}`);
}
for (const needle of ['partialize', 'stripLargeBase64FromGallery', 'releaseGalleryItemData', 'version: 2']) {
  assert(store.includes(needle), `missing runtime stability store marker: ${needle}`);
}
assert(!store.includes('serialize:'), 'obsolete Zustand persist serialize option must not be used');

const viteConfig = read('vite.config.ts');
assert(viteConfig.includes("base: './'"), 'vite base must be relative for Electron file:// builds');

const html = read('index.html');
assert(html.includes('shuyi-asset:'), 'local asset protocol must be allowed by the content security policy');

const styles = read('src/styles.css');
for (const needle of [
  'grid-auto-rows: max-content',
  'flex: 1 1 0',
  'aspect-ratio: 1 / 1',
  'img.asset-preview-image-fit',
  'img.asset-preview-image-actual',
  'grid-template-rows: minmax(0, 1fr)',
  '.main-area:has(.module-keepalive.active > .workbench)',
  '.module-keepalive.active > .workbench > .controls',
  '.module-keepalive.active > .workbench > .result-area',
  '.uploader .upload-actions .btn',
  'grid-template-columns: 54px minmax(0, 1fr)',
  '.asset-local-editor',
  '.asset-local-editor-canvas',
  '.asset-local-editor-panel'
]) {
  assert(styles.includes(needle), `missing workspace layout guard: ${needle}`);
}

const pkg = JSON.parse(read('package.json'));
for (const script of ['dev:web', 'dev', 'typecheck', 'build', 'start', 'make:portable']) {
  assert(pkg.scripts?.[script], `missing npm script: ${script}`);
}

const makePortable = read('scripts/make-portable.mjs');
const makePortableChecks = [
  'realesrgan',
  'vtracer',
  'ffmpeg-static',
  'appResourcesDir',
  'sourceResourcesDir',
  'copyIfExists'
];
for (const needle of makePortableChecks) {
  assert(makePortable.includes(needle), `missing make-portable marker: ${needle}`);
}

const rendererDist = path.join(root, 'dist-renderer/index.html');
const electronDist = path.join(root, 'dist-electron/main.js');
if (fs.existsSync(rendererDist) && fs.existsSync(electronDist)) {
  console.log('dist: present');
} else {
  console.log('dist: not built yet');
}

console.log('selfcheck: ok');
