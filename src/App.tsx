import React, { Activity } from 'react';
import { keepAliveModules, moduleLoaders, modules, sidebarGroups } from './app/moduleRegistry';
import type { ModuleId } from './app/moduleRegistry';
import { ResultPanel } from './components/assets/ResultPanel';
import { AppTopBar } from './components/layout/AppTopBar';
import { RuntimeBanner } from './components/layout/RuntimeBanner';
import { WorkspaceHeader } from './components/layout/WorkspaceHeader';
import { useAppStore } from './store';
import { GripVertical, Shirt } from 'lucide-react';

const lazyModuleCache = new Map<ModuleId, React.LazyExoticComponent<React.ComponentType<any>>>();

function getLazyModule(id: ModuleId) {
  let component = lazyModuleCache.get(id);
  if (!component) {
    component = React.lazy(moduleLoaders[id]);
    lazyModuleCache.set(id, component);
  }
  return component;
}

function ModuleView(props: { id: ModuleId; onSelectModule: (id: ModuleId) => void }) {
  const LazyModule = getLazyModule(props.id);
  if (props.id === 'home') return <LazyModule onSelect={props.onSelectModule} />;
  if (props.id === 'text2img') return <LazyModule onSelectModule={props.onSelectModule} />;
  return <LazyModule />;
}

export function App() {
  const [active, setActive] = React.useState<ModuleId>('home');
  const [visited, setVisited] = React.useState<ReadonlySet<ModuleId>>(() => new Set<ModuleId>(['home']));
  const layout = useAppStore((state) => state.layout);
  const updateLayout = useAppStore((state) => state.updateLayout);

  React.useEffect(() => {
    setVisited((prev) => {
      if (prev.has(active)) return prev;
      const next = new Set(prev);
      next.add(active);
      return next;
    });
  }, [active]);

  const shellStyle = {
    '--asset-panel-width': `${layout.assetPanelWidth}px`
  } as React.CSSProperties;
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

  const renderModule = (id: ModuleId) => (
    <React.Suspense fallback={<div className="module-loading status-box">模块加载中…</div>}>
      <ModuleView id={id} onSelectModule={setActive} />
    </React.Suspense>
  );

  return (
    <div
      className={`app-shell ${layout.sidebarCollapsed ? 'sidebar-collapsed' : ''} ${layout.assetPanelCollapsed ? 'asset-panel-collapsed' : ''}`}
      style={shellStyle}
    >
      <AppTopBar
        active={active}
        sidebarCollapsed={layout.sidebarCollapsed}
        assetPanelCollapsed={layout.assetPanelCollapsed}
        onToggleSidebar={() => updateLayout({ sidebarCollapsed: !layout.sidebarCollapsed })}
        onToggleAssetPanel={() => updateLayout({ assetPanelCollapsed: !layout.assetPanelCollapsed })}
        onSelectModule={setActive}
      />
      <nav className="sidebar">
        <div className="brand">
          <div className="brand-mark"><Shirt size={20} /><i /></div>
          <div><b>舒衣数创</b><span>全家基础内衣/家居工作台</span></div>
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
      </nav>
      <main className="main-area">
        <RuntimeBanner />
        <WorkspaceHeader active={active} />
        <div className="module-keepalive-root">
          {modules.map((item) => {
            const id = item.id;
            if (keepAliveModules.includes(id)) {
              // 保活模块：首次访问后挂载，之后用 Activity 隐藏（保留本地过程态，暂停 effect）
              if (!visited.has(id)) return null;
              return (
                <Activity key={id} mode={active === id ? 'visible' : 'hidden'}>
                  <div className={`module-keepalive ${active === id ? 'active' : ''}`} aria-hidden={active !== id}>
                    {renderModule(id)}
                  </div>
                </Activity>
              );
            }
            // 其余模块：只在当前激活时挂载，切走即卸载（状态都在 zustand，不丢数据）
            if (active !== id) return null;
            return (
              <div className="module-keepalive active" key={id}>
                {renderModule(id)}
              </div>
            );
          })}
        </div>
      </main>
      <button className="asset-resizer" type="button" title="拖拽调整资产库宽度" onPointerDown={startAssetResize}>
        <GripVertical size={16} />
      </button>
      <ResultPanel onSelectModule={setActive} />
    </div>
  );
}
