import { imageConstraints } from '../components/module/ModuleKit';
import type { AppSettings } from '../types';
import { hasNativeRuntime } from './client';

export function endpointHealth(endpoint: AppSettings['image']) {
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

export function buildSettingsSummary(settings: AppSettings, languageLabel?: string): string {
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
    ...(languageLabel ? [`全项目生成语言: ${languageLabel}`] : []),
    `配音模型: ${settings.speech?.model || 'tts-1'}（复用视觉/文本接口）`,
    `默认音色: ${settings.speech?.voice || 'alloy'}`,
    `克隆音色 ID: ${settings.speech?.cloneVoiceId ? '已配置' : '未配置'}`,
    '',
    ...sections
  ].join('\n');
}

export function cloneSettings(settings: AppSettings): AppSettings {
  return {
    image: { ...settings.image },
    vision: { ...settings.vision },
    video: { ...settings.video },
    imageResolution: settings.imageResolution,
    thinkingMode: settings.thinkingMode,
    imageConstraints: imageConstraints(settings),
    speech: settings.speech ? { ...settings.speech } : undefined
  };
}


// 结果区模块别名：详情页、这类工作台会生成多个子模块（详情页长图 / 详情页说明 等）
// 短视频工作台会落到 视频大师故事板 / 视频分镜重绘 / 视频逐帧分析 / 视频商品适配 等
