/**
 * 全局界面/生成语言选项（顶栏右上角统一设置，存 zustand 并持久化）。
 * value 是稳定的语言 id，label 是下拉里给用户看的名称；
 * resolvePromptLanguage 把 id 解析成提示词里使用的语言名（英文名，模型最稳）。
 * 'custom' 时用用户自填的语言名原文。
 */
export interface UiLanguageOption {
  value: string;
  label: string;
  /** 提示词里使用的语言名；custom 无固定值，用用户自填文本 */
  promptName?: string;
}

export const UI_LANGUAGE_OPTIONS: UiLanguageOption[] = [
  { value: 'zh-Hans', label: '简体中文', promptName: 'Simplified Chinese' },
  { value: 'zh-Hant', label: '繁體中文', promptName: 'Traditional Chinese' },
  { value: 'en', label: '英语', promptName: 'English' },
  { value: 'ja', label: '日语', promptName: 'Japanese' },
  { value: 'ko', label: '韩语', promptName: 'Korean' },
  { value: 'es', label: '西班牙语', promptName: 'Spanish' },
  { value: 'fr', label: '法语', promptName: 'French' },
  { value: 'de', label: '德语', promptName: 'German' },
  { value: 'pt', label: '葡萄牙语', promptName: 'Portuguese' },
  { value: 'ru', label: '俄语', promptName: 'Russian' },
  { value: 'ar', label: '阿拉伯语', promptName: 'Arabic' },
  { value: 'th', label: '泰语', promptName: 'Thai' },
  { value: 'vi', label: '越南语', promptName: 'Vietnamese' },
  { value: 'id', label: '印度尼西亚语', promptName: 'Indonesian' },
  { value: 'ms', label: '马来语', promptName: 'Malay' },
  { value: 'bilingual', label: '中英双语', promptName: 'Chinese primary + English subtitle' },
  { value: 'custom', label: '自定义语言' }
];

export const DEFAULT_UI_LANGUAGE = 'zh-Hans';

export function uiLanguageLabel(language: string, customLanguage?: string): string {
  if (language === 'custom') {
    const custom = customLanguage?.trim();
    return custom ? `自定义语言（${custom}）` : '自定义语言';
  }
  return UI_LANGUAGE_OPTIONS.find((item) => item.value === language)?.label || '简体中文';
}

/** 把全局语言 id 解析为提示词使用的语言名；custom 用自填文本，未填时回落简体中文。 */
export function resolvePromptLanguage(language: string, customLanguage?: string): string {
  if (language === 'custom') {
    return customLanguage?.trim() || 'Simplified Chinese';
  }
  return UI_LANGUAGE_OPTIONS.find((item) => item.value === language)?.promptName || 'Simplified Chinese';
}
