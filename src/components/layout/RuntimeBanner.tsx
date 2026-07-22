import { AlertTriangle } from 'lucide-react';
import { hasNativeRuntime } from '../../lib/client';

export function RuntimeBanner() {
  if (hasNativeRuntime()) return null;
  return (
    <div className="runtime-banner">
      <AlertTriangle size={16} />
      <span>当前是浏览器预览模式：可检查界面和提示词，文件选择、本地工具、模型生成请用 Electron 完整模式运行。</span>
    </div>
  );
}

