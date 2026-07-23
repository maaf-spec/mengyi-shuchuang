import type { ElementType } from 'react';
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
  PackageCheck,
  Palette,
  PenLine,
  PersonStanding,
  Route,
  Scissors,
  Settings,
  Shirt,
  Sparkles,
  Wrench
} from 'lucide-react';

export type ModuleId =
  | 'home'
  | 'flatlay'
  | 'refclothes'
  | 'indoor'
  | 'outdoor'
  | 'retouch'
  | 'designer'
  | 'designer2'
  | 'content'
  | 'poster'
  | 'detail'
  | 'copywriting'
  | 'planning'
  | 'thinking'
  | 'workspace'
  | 'commerce'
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
  { id: 'refclothes', label: '参考图换衣', icon: Images },
  { id: 'indoor', label: '室内实拍', icon: House },
  { id: 'outdoor', label: '室外拍摄', icon: PersonStanding },
  { id: 'retouch', label: '修图工作室', icon: Scissors },
  { id: 'designer', label: '设计师', icon: Sparkles },
  { id: 'designer2', label: '设计师2', icon: Palette },
  { id: 'content', label: '内容设计', icon: PenLine },
  { id: 'poster', label: '主图设计', icon: LayoutDashboard },
  { id: 'detail', label: '详情页', icon: ImagePlus },
  { id: 'copywriting', label: '文案', icon: Route },
  { id: 'planning', label: '企划大脑', icon: ClipboardList },
  { id: 'thinking', label: '思维大脑', icon: Brain },
  { id: 'workspace', label: '生产看板', icon: Network },
  { id: 'commerce', label: '业务增强', icon: PackageCheck },
  { id: 'video', label: '短视频', icon: Film },
  { id: 'tools', label: '本地工具', icon: Wrench },
  { id: 'settings', label: '设置', icon: Settings }
];

export const topWorkflowModules: ModuleId[] = ['flatlay', 'indoor', 'detail', 'video', 'workspace'];

export const sidebarGroups: Array<{ title: string; items: ModuleId[] }> = [
  { title: '生产流程', items: ['home', 'flatlay', 'refclothes', 'indoor', 'outdoor', 'detail', 'video'] },
  { title: '设计与内容', items: ['retouch', 'designer', 'designer2', 'content', 'poster', 'copywriting'] },
  { title: '管理与工具', items: ['planning', 'thinking', 'workspace', 'tools', 'settings'] }
];

export const moduleMeta: Record<ModuleId, ModuleMeta> = {
  home: { headline: '宝宝服饰电商生产台', summary: '围绕0-3岁宝宝服饰完成主图、场景图、详情页、短视频和上架素材生产。', chips: ['宝宝服饰', '电商上架', '本地资产'] },
  flatlay: { headline: '服装平铺摄影台', summary: '围绕商品图做平铺、细节锁定和电商级质感重建。', chips: ['平铺摄影', '细节锁定', '电商主图'] },
  refclothes: { headline: '参考图换衣生成台', summary: '上传爆款参考图和自己的产品图，生成换衣效果图，只参考构图和氛围，不复制品牌。', chips: ['爆款参考', '换衣生成', '风格迁移'] },
  indoor: { headline: '室内实拍生成台', summary: '把服装参考图转成棚拍、居家、展厅等室内真人实拍图，支持单张和九宫格。', chips: ['真人感', '室内场景', '九宫格'] },
  outdoor: { headline: '室外拍摄生成台', summary: '生成亲子社区、花园公园、幼儿园庭院、度假和安全轻户外场景图，保持宝宝月龄、服装和自然光影一致。', chips: ['宝宝外景', '自然光影', '九宫格'] },
  retouch: { headline: '修图工作室', summary: '处理 AI 精修、模特换图、九宫格精修和局部重绘，结果直接进本地资产库。', chips: ['AI 精修', '换图', '局部重绘'] },
  designer: { headline: '款式设计工作台', summary: '把爆款延展、系列设计、印花提取和制版图集中到一个流程里。', chips: ['设计师', '系列化', '印花/制版'] },
  designer2: { headline: '宝宝服饰设计工作台', summary: '针对0-3岁宝宝服饰进行款式设计，支持相似度调节、面料选择、图案变体等定制化选项。', chips: ['宝宝服饰', '款式设计', '面料定制'] },
  content: { headline: '内容设计工作台', summary: '把商品图拆成小红书、抖音、私域、直播和活动内容包，直接输出可用文案和拍摄建议。', chips: ['内容运营', '种草脚本', '发布节奏'] },
  poster: { headline: '主图设计生成台', summary: '基于产品图快速生成电商主图、活动海报和橱窗展示。', chips: ['主图', '橱窗', '活动图'] },
  detail: { headline: '详情页批量生成台', summary: '按风格系统连续生成详情页屏幕，结果直接进入本地结果库。', chips: ['详情页', '多屏', '电商素材'] },
  copywriting: { headline: '视觉文案生成台', summary: '把商品图直接拆成卖点、标题、详情页文案和短视频脚本。', chips: ['卖点提炼', '标题关键词', '视频脚本'] },
  planning: { headline: '企划大脑', summary: '围绕上新、SKU、视觉路线和拍摄计划输出业务企划，不依赖云端后台同步。', chips: ['上新企划', 'SKU 矩阵', '拍摄计划'] },
  thinking: { headline: '思维大脑', summary: '对参考图和需求做结构化拆解，生成卖点逻辑、风格 DNA、提示词节点和风险检查。', chips: ['视觉拆解', '提示词节点', '风险检查'] },
  workspace: { headline: '生产看板', summary: '集中整理素材、任务、SKU、生产流程、结果编排和交付说明。', chips: ['素材看板', '任务拆解', '交付说明'] },
  commerce: { headline: '服装电商业务增强', summary: '按 1.0.2-1.0.9 路线补齐婴幼儿服装、上架资料、交付检查、详情区块、主图规范、SKU矩阵、美工审核和发布日历。', chips: ['婴幼儿专项', '交付资料包', '版本路线'] },
  video: { headline: '短视频生产台', summary: '用本地视频大师案例库生成故事板，再提交视频任务并自动轮询结果。', chips: ['案例库', '故事板', '视频轮询'] },
  tools: { headline: '本地文件工具台', summary: '超分、矢量化和视频合并直接走本地引擎，不经过云端后台。', chips: ['RealESRGAN', 'Vtracer', 'FFmpeg'] },
  settings: { headline: '模型接口配置', summary: '保存你自己的生图、生视频和视觉分析接口，方便多套配置快速切换。', chips: ['接口存档', '自有中转', '本地保存'] }
};
