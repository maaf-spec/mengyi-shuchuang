import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const requiredFiles = [
  'package.json',
  'electron/main.ts',
  'electron/preload.ts',
  'src/main.tsx',
  'src/babyWorkbench.ts',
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
  'INDOOR REALISTIC BABY APPAREL SHOOT TASK',
  'OUTDOOR BABY APPAREL LOCATION SHOOT TASK',
  'RETOUCH STUDIO COMMERCIAL EDIT TASK',
  'Baby apparel bestseller extension task',
  'BABY APPAREL COMMERCIAL MAIN IMAGE DESIGN TASK',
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
  '宝宝自然原野',
  'detailPresets',
  'buildDetailPresetSlidePrompt',
  'buildDetailPresetDeckBrief',
  'buildDetailLongImageAnalysisPrompt',
  '宝宝暖金田野风',
  '童趣复古学院风',
  '宝宝针织东方简雅',
  '新生儿贴身衣安心说明',
  '宝宝活力街头',
  'buildThinkingBrainPrompt',
  'buildWorkspacePrompt',
  'videoMasterCases',
  'buildVideoMasterStoryboardPrompt',
  'buildVideoMasterVideoPrompt',
  'buildVideoFrameAnalysisPrompt',
  'buildVideoProductAdaptPrompt',
  '输出必须是一张',
  'storyboard image'
];

const roadmapPromptChecks = [
  'babyClothingCategories',
  'babyAgeSizePresets',
  'babySafetyChecklist',
  'buildBabyClothingPrompt',
  'buildPlatformListingPack',
  'buildDeliveryGapReport',
  'buildDetailBlockLibraryText',
  'buildMainImageShotSpecText',
  'buildConsistencyCheckText',
  'buildSkuColorSizeMatrixText',
  'buildArtMaterialReviewBoardText',
  'buildChannelPublishingCalendarText'
];

const babyWorkbenchChecks = [
  '0-3岁宝宝服饰电商生产工作台',
  'buildBabyProductionWorkbenchText',
  '生成后质检表',
  '宝宝服饰详情页模板',
  '颜色不偏',
  '版型不变',
  '方便上架'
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
  '本地模特档案',
  'modelProfiles',
  'profile-library',
  '模特参数',
  '版型穿着控制',
  '设计细节锁定',
  'buildIndoorShootPrompt',
  'buildOutdoorShootPrompt',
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
  '婴幼儿/童装安全',
  'extraNegative',
  'GLOBAL IMAGE GENERATION CONSTRAINTS'
];

const roadmapRendererChecks = [
  'CommerceRoadmapModule',
  'commerceFeatureOptions',
  '婴幼儿服装专项模式',
  '平台上架资料包',
  '交付缺口检查',
  '详情页区块库',
  '主图规范 + 一致性检查',
  'SKU颜色尺码矩阵',
  '美工素材对照板',
  '渠道发布日历',
  '业务增强'
];

const preloadChecks = [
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

const babyWorkbench = read('src/babyWorkbench.ts');
for (const needle of babyWorkbenchChecks) {
  assert(babyWorkbench.includes(needle), `missing baby workbench marker: ${needle}`);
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
for (const needle of roadmapRendererChecks) {
  assert(renderer.includes(needle), `missing roadmap renderer marker: ${needle}`);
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
for (const needle of ['customDetailPresets', 'addCustomDetailPreset', 'removeCustomDetailPreset', 'promptTemplates', 'addPromptTemplate', 'removePromptTemplate', 'endpointProfiles', 'addEndpointProfile', 'removeEndpointProfile', 'pendingAssetUses', 'sendAssetToModule', 'consumePendingAssetUses', 'updateGalleryItemMeta', 'width', 'height', 'targetSize', 'layout', 'updateLayout', 'normalizeLayoutPreferences', 'productionTasks', 'addProductionTask', 'updateProductionTask', 'skuProfiles', 'addSkuProfile', 'updateSkuProfile', 'channelPlans', 'addChannelPlan', 'updateChannelPlan', 'exportProjectArchive', 'importProjectArchive']) {
  assert(store.includes(needle), `missing store marker: ${needle}`);
}
for (const needle of ['imageConstraints', 'normalizeImageConstraints', 'lockConstruction', 'babySafety']) {
  assert(store.includes(needle), `missing image constraint store marker: ${needle}`);
}
for (const needle of ['partialize', 'stripLargeBase64FromGallery', 'releaseGalleryItemData', 'version: 2']) {
  assert(store.includes(needle), `missing runtime stability store marker: ${needle}`);
}
assert(!store.includes('serialize:'), 'obsolete Zustand persist serialize option must not be used');

const viteConfig = read('vite.config.ts');
assert(viteConfig.includes("base: './'"), 'vite base must be relative for Electron file:// builds');

const html = read('index.html');
assert(html.includes('mengyi-asset:'), 'local asset protocol must be allowed by the content security policy');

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
