import type { ElementType } from 'react';
import {
  Brain,
  CheckCircle2,
  ClipboardList,
  Film,
  House,
  ImagePlus,
  LayoutDashboard,
  Network,
  PackageCheck,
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
import type { ModuleId } from '../../app/moduleRegistry';
import { useAppStore } from '../../store';
import type { AppSettings } from '../../types';

interface WorkflowItem {
  id: ModuleId;
  step: string;
  title: string;
  text: string;
  icon: ElementType;
}

const workflow: WorkflowItem[] = [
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
  { id: 'tools', step: '15', title: '本地后处理工具', text: '使用 RealESRGAN 超分、Vtracer 矢量化和 FFmpeg 视频处理提升交付素材质量。', icon: Wrench }
];

export function HomeModule({ onSelect }: { onSelect: (id: ModuleId) => void }) {
  const gallery = useAppStore((state) => state.gallery);
  const settings = useAppStore((state) => state.settings);
  const endpointReady = (endpoint: AppSettings['image']) => Boolean(endpoint.apiKey.trim() && endpoint.baseUrl.trim() && endpoint.model.trim());
  const readyCount = [settings.image, settings.vision, settings.video].filter(endpointReady).length;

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
          <span className="eyebrow">Production Flow</span>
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
          <span className="eyebrow">Quality Focus</span>
          <h2>宝宝服饰重点检查</h2>
        </div>
        <div className="quality-list">
          <span>颜色不偏</span>
          <span>版型不变</span>
          <span>细节清楚</span>
          <span>安全表达</span>
        </div>
      </section>
    </div>
  );
}
