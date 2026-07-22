import { Menu, PanelRightClose, PanelRightOpen } from 'lucide-react';
import { moduleMeta, modules, topWorkflowModules, type ModuleId } from '../../app/moduleRegistry';
import { useAppStore } from '../../store';

export interface AppTopBarProps {
  active: ModuleId;
  sidebarCollapsed: boolean;
  assetPanelCollapsed: boolean;
  onToggleSidebar: () => void;
  onToggleAssetPanel: () => void;
  onSelectModule: (id: ModuleId) => void;
}

export function AppTopBar(props: AppTopBarProps) {
  const gallery = useAppStore((state) => state.gallery);
  const settings = useAppStore((state) => state.settings);
  const meta = moduleMeta[props.active];
  const endpointReady = [settings.image, settings.vision, settings.video]
    .filter((endpoint) => endpoint.apiKey.trim() && endpoint.baseUrl.trim() && endpoint.model.trim()).length;
  return (
    <header className="app-topbar">
      <div className="topbar-left">
        <button className="icon-btn topbar-toggle" type="button" title={props.sidebarCollapsed ? '展开模块导航' : '收起模块导航'} onClick={props.onToggleSidebar}>
          <Menu size={18} />
        </button>
        <div className="topbar-title">
          <span className="eyebrow">萌衣数创</span>
          <strong>{meta.headline}</strong>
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
        <span>{modules.find((item) => item.id === props.active)?.label || '模块'}</span>
        <span>{gallery.length} 素材</span>
        <span>{endpointReady}/3 模型</span>
        <button className="asset-dock-toggle" type="button" onClick={props.onToggleAssetPanel}>
          {props.assetPanelCollapsed ? <PanelRightOpen size={16} /> : <PanelRightClose size={16} />}
          {props.assetPanelCollapsed ? '展开资产库' : '收起资产库'}
        </button>
      </div>
    </header>
  );
}

