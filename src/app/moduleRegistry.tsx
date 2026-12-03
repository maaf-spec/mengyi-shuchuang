import type { ComponentType, ElementType } from 'react';
import {
  Brain,
  ClipboardList,
  Compass,
  Film,
  House,
  ImagePlus,
  Images,
  LayoutDashboard,
  Network,
  PenLine,
  PersonStanding,
  Route,
  Scissors,
  Settings,
  Shirt,
  Sparkles,
  Wand2,
  Wrench
} from 'lucide-react';

export type ModuleId =
  | 'home'
  | 'flatlay'
  | 'text2img'
  | 'refclothes'
  | 'indoor'
  | 'outdoor'
  | 'retouch'
  | 'designer'
  | 'content'
  | 'poster'
  | 'detail'
  | 'copywriting'
  | 'planning'
  | 'thinking'
  | 'workspace'
  | 'video'
  | 'tools'
  | 'settings';

export interface ModuleMeta {
  headline: string;
  summary: string;
  chips: string[];
}

export const modules: Array<{ id: ModuleId; label: string; icon: ElementType }> = [
  { id: 'home', label: '总览', icon: Compass },
  { id: 'flatlay', label: '平铺摄影', icon: Shirt },
  { id: 'text2img', label: '文生图', icon: Wand2 },
  { id: 'refclothes', label: '参考图换衣', icon: Images },
  { id: 'indoor', label: '室内实拍', icon: House },
  { id: 'outdoor', label: '室外拍摄', icon: PersonStanding },
  { id: 'retouch', label: '修图工作室', icon: Scissors },
  { id: 'designer', label: '设计师', icon: Sparkles },
  { id: 'content', label: '内容设计', icon: PenLine },
  { id: 'poster', label: '主图设计', icon: LayoutDashboard },
  { id: 'detail', label: '详情页', icon: ImagePlus },
  { id: 'copywriting', label: '文案', icon: Route },
  { id: 'planning', label: '企划大脑', icon: ClipboardList },
  { id: 'thinking', label: '思维大脑', icon: Brain },
  { id: 'workspace', label: '生产看板', icon: Network },
  { id: 'video', label: '短视频', icon: Film },
  { id: 'tools', label: '本地工具', icon: Wrench },
  { id: 'settings', label: '设置', icon: Settings }
];

export const topWorkflowModules: ModuleId[] = ['flatlay', 'indoor', 'detail', 'video', 'workspace'];

/**
 * 懒加载入口：每个模块一个 dynamic import，启动时不解析未访问模块的代码。
 * 模块均为具名导出，这里统一适配为 React.lazy 需要的 default 形态。
 */
export const moduleLoaders: Record<ModuleId, () => Promise<{ default: ComponentType<any> }>> = {
  home: () => import('../modules/home/HomeModule').then((m) => ({ default: m.HomeModule })),
  flatlay: () => import('../modules/flatlay/FlatlayModule').then((m) => ({ default: m.FlatlayModule })),
  text2img: () => import('../modules/text2image/Text2ImageModule').then((m) => ({ default: m.Text2ImageModule })),
  refclothes: () => import('../modules/refclothes/RefClothesSwapModule').then((m) => ({ default: m.RefClothesSwapModule })),
  indoor: () => import('../modules/indoor/IndoorModule').then((m) => ({ default: m.IndoorModule })),
  outdoor: () => import('../modules/outdoor/OutdoorModule').then((m) => ({ default: m.OutdoorModule })),
  retouch: () => import('../modules/retouch/RetouchModule').then((m) => ({ default: m.RetouchModule })),
  designer: () => import('../modules/designer/DesignerModule').then((m) => ({ default: m.DesignerModule })),
  content: () => import('../modules/content/ContentDesignModule').then((m) => ({ default: m.ContentDesignModule })),
  poster: () => import('../modules/poster/PosterModule').then((m) => ({ default: m.PosterModule })),
  detail: () => import('../modules/detail/DetailModule').then((m) => ({ default: m.DetailModule })),
  copywriting: () => import('../modules/copywriting/CopywritingModule').then((m) => ({ default: m.CopywritingModule })),
  planning: () => import('../modules/planning/PlanningBrainModule').then((m) => ({ default: m.PlanningBrainModule })),
  thinking: () => import('../modules/thinking/ThinkingBrainModule').then((m) => ({ default: m.ThinkingBrainModule })),
  workspace: () => import('../modules/workspace/WorkspaceModule').then((m) => ({ default: m.WorkspaceModule })),
  video: () => import('../modules/video/VideoModule').then((m) => ({ default: m.VideoModule })),
  tools: () => import('../modules/tools/ToolsModule').then((m) => ({ default: m.ToolsModule })),
  settings: () => import('../modules/settings/SettingsModule').then((m) => ({ default: m.SettingsModule }))
};

/**
 * 保活白名单：含未生成上传图、编辑中文本、轮询进度等本地过程态的生成型工作台。
 * 首次访问后用 React Activity 保状态；其余模块状态都在 zustand，切走即真卸载。
 */
export const keepAliveModules: ModuleId[] = ['flatlay', 'refclothes', 'indoor', 'outdoor', 'retouch', 'designer', 'detail', 'video'];

export const sidebarGroups: Array<{ title: string; items: ModuleId[] }> = [
  { title: '生产流程', items: ['home', 'flatlay', 'text2img', 'refclothes', 'indoor', 'outdoor', 'detail', 'video'] },
  { title: '设计与内容', items: ['retouch', 'designer', 'content', 'poster', 'copywriting'] },
  { title: '管理与工具', items: ['planning', 'thinking', 'workspace', 'tools', 'settings'] }
];

export const moduleMeta: Record<ModuleId, ModuleMeta> = {
  home: { headline: '全家基础内衣/家居电商生产台', summary: '围绕6岁到60+全家基础内衣/家居完成主图、场景图、详情页、短视频和上架素材生产。', chips: ['全家基础内衣', '电商上架', '本地资产'] },
  flatlay: { headline: '服装平铺摄影台', summary: '围绕商品图做平铺、细节锁定和电商级质感重建。', chips: ['平铺摄影', '细节锁定', '电商主图'] },
  text2img: { headline: '纯文本生图工作台', summary: '无需任何图片，用文字描述加品类模板直接生成概念图、氛围图和陈列图；与实物可能有差异，打样和企划用，上架图请用产品图走平铺或换衣。', chips: ['纯文本', '品类模板', '一键送下游'] },
  refclothes: { headline: '参考图换衣生成台', summary: '上传爆款参考图和自己的产品图，生成换衣效果图，只参考构图和氛围，不复制品牌。', chips: ['爆款参考', '换衣生成', '风格迁移'] },
  indoor: { headline: '室内实拍生成台', summary: '把服装参考图转成棚拍、居家、展厅等室内真人实拍图，支持单张和九宫格。', chips: ['真人感', '室内场景', '九宫格'] },
  outdoor: { headline: '室外拍摄生成台', summary: '生成社区、花园公园、小区庭院、度假和轻户外场景图，保持人群段、服装和自然光影一致，适合夏季家居套装与打底叠穿。', chips: ['全家外景', '自然光影', '九宫格'] },
  retouch: { headline: '修图工作室', summary: '处理 AI 精修、模特换图、九宫格精修和局部重绘，结果直接进本地资产库。', chips: ['AI 精修', '换图', '局部重绘'] },
  designer: { headline: '款式设计工作台', summary: '一个入口两种设计方式：任务延展（爆款延展、系列设计、印花提取、制版图）与定制设计（相似度、面料与克重、图案变体精细控制）。', chips: ['设计师', '系列化', '面料克重', '印花/制版'] },
  content: { headline: '内容设计工作台', summary: '把商品图拆成小红书、抖音、私域、直播和活动内容包，直接输出可用文案和拍摄建议。', chips: ['内容运营', '种草脚本', '发布节奏'] },
  poster: { headline: '主图设计生成台', summary: '基于产品图快速生成电商主图、活动海报和橱窗展示。', chips: ['主图', '橱窗', '活动图'] },
  detail: { headline: '详情页批量生成台', summary: '按风格系统连续生成详情页屏幕，结果直接进入本地结果库。', chips: ['详情页', '多屏', '电商素材'] },
  copywriting: { headline: '视觉文案生成台', summary: '把商品图直接拆成卖点、标题、详情页文案和短视频脚本。', chips: ['卖点提炼', '标题关键词', '视频脚本'] },
  planning: { headline: '企划大脑', summary: '围绕上新、SKU、视觉路线和拍摄计划输出可执行业务企划。', chips: ['上新企划', 'SKU 矩阵', '拍摄计划'] },
  thinking: { headline: '思维大脑', summary: '对参考图和需求做结构化拆解，生成卖点逻辑、风格 DNA、提示词节点和风险检查。', chips: ['视觉拆解', '提示词节点', '风险检查'] },
  workspace: { headline: '生产看板', summary: '集中整理素材、任务、SKU、生产流程、结果编排和交付说明。', chips: ['素材看板', '任务拆解', '交付说明'] },
  video: { headline: '短视频生产台', summary: '用本地视频大师案例库生成故事板，再提交视频任务并自动轮询结果。', chips: ['案例库', '故事板', '视频轮询'] },
  tools: { headline: '本地文件工具台', summary: '使用本地引擎完成超分、矢量化和视频合并。', chips: ['RealESRGAN', 'Vtracer', 'FFmpeg'] },
  settings: { headline: '模型接口配置', summary: '保存你自己的生图、生视频和视觉分析接口，方便多套配置快速切换。', chips: ['接口存档', '自有中转', '本地保存'] }
};
