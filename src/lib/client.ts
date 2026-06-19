import type { CloudAtlasApi, Ratio, UploadedImage } from '../types';

const previewRuntimeMessage = '当前是浏览器预览模式，本地工具和模型调用需要在 Electron 完整模式中运行。';
let previewFallbackInstalled = false;

function failedImageResult() {
  return Promise.resolve({ success: false, images: [], error: previewRuntimeMessage });
}

function failedTextResult() {
  return Promise.resolve({ success: false, text: '', error: previewRuntimeMessage });
}

function failedVideoResult() {
  return Promise.resolve({ success: false, error: previewRuntimeMessage });
}

function saveInBrowser(params: any): Promise<{ success: boolean; path?: string; error?: string }> {
  const defaultName = params?.defaultName || `cloudatlas_${Date.now()}.txt`;
  const content = params?.content ?? params?.dataUrl ?? '';
  const blob = String(content).startsWith('data:')
    ? undefined
    : new Blob([String(content)], { type: 'text/plain;charset=utf-8' });
  const url = blob ? URL.createObjectURL(blob) : String(content);
  const link = document.createElement('a');
  link.href = url;
  link.download = defaultName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  if (blob) URL.revokeObjectURL(url);
  return Promise.resolve({ success: true, path: defaultName });
}

function readBrowserFile(file: File): Promise<UploadedImage> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve({
      id: crypto.randomUUID(),
      filename: file.name,
      dataUrl: String(reader.result || '')
    });
    reader.onerror = () => reject(reader.error || new Error('图片读取失败'));
    reader.readAsDataURL(file);
  });
}

function openImagesInBrowser(): Promise<{ success: boolean; cancelled?: boolean; files?: UploadedImage[]; error?: string }> {
  return new Promise((resolve) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.multiple = true;
    input.style.display = 'none';
    input.onchange = async () => {
      const files = Array.from(input.files || []);
      input.remove();
      if (files.length === 0) {
        resolve({ success: false, cancelled: true });
        return;
      }
      try {
        resolve({ success: true, files: await Promise.all(files.map(readBrowserFile)) });
      } catch (error) {
        resolve({ success: false, error: error instanceof Error ? error.message : String(error) });
      }
    };
    document.body.appendChild(input);
    input.click();
  });
}

function createPreviewFallback(): CloudAtlasApi {
  return {
    generateImage: failedImageResult,
    editImage: failedImageResult,
    generateText: failedTextResult,
    analyzeImage: failedTextResult,
    generateVideo: failedVideoResult,
    pollVideo: failedVideoResult,
    openImages: openImagesInBrowser,
    openProjectArchive: () => Promise.resolve({ success: false, cancelled: true, error: previewRuntimeMessage }),
    saveFile: saveInBrowser,
    exportAssetPack: () => Promise.resolve({ success: false, error: previewRuntimeMessage }),
    exportPsdAsset: () => Promise.resolve({ success: false, error: previewRuntimeMessage }),
    downloadVideo: () => Promise.resolve({ success: false, error: previewRuntimeMessage }),
    pickVideos: () => Promise.resolve({ success: false, cancelled: true, error: previewRuntimeMessage }),
    mergeVideos: () => Promise.resolve({ success: false, error: previewRuntimeMessage }),
    checkFfmpeg: () => Promise.resolve({ success: false, available: false, error: previewRuntimeMessage }),
    checkUpscaleEngine: () => Promise.resolve({ success: false, available: false, error: previewRuntimeMessage }),
    upscaleImage: () => Promise.resolve({ success: false, error: previewRuntimeMessage }),
    checkVectorizer: () => Promise.resolve({ success: false, available: false, error: previewRuntimeMessage }),
    vectorizeToSvg: () => Promise.resolve({ success: false, error: previewRuntimeMessage })
  };
}

export function ensureCloudAtlasRuntime(): void {
  if (!window.cloudatlas) {
    window.cloudatlas = createPreviewFallback();
    previewFallbackInstalled = true;
  }
}

export function hasNativeRuntime(): boolean {
  return Boolean(window.cloudatlas) && !previewFallbackInstalled;
}

ensureCloudAtlasRuntime();

export async function pickImages(): Promise<UploadedImage[]> {
  const result = await window.cloudatlas.openImages();
  if (!result.success || !result.files) return [];
  return result.files.map((file) => ({ ...file, id: crypto.randomUUID() }));
}

export function endpointPayload(endpoint: { apiKey: string; baseUrl: string; model: string }) {
  return {
    apiKey: endpoint.apiKey.trim(),
    baseUrl: endpoint.baseUrl.trim().replace(/\/+$/, ''),
    model: endpoint.model.trim()
  };
}

export function assertEndpoint(endpoint: { apiKey: string; baseUrl: string; model: string }, label: string): string | null {
  if (!endpoint.apiKey.trim()) return `请先配置${label} API Key`;
  if (!endpoint.baseUrl.trim()) return `请先配置${label} Base URL`;
  if (!endpoint.model.trim()) return `请先配置${label}模型名称`;
  return null;
}

export function ratioToSize(ratio: Ratio, resolution: string = '1K'): string {
  const longEdgeMap: Record<string, number> = {
    '720P': 720,
    '1080P': 1080,
    '1K': 1024,
    '2K': 2048,
    '4K': 4096
  };
  const longEdge = longEdgeMap[resolution] || 1024;
  const dimensions: Record<Ratio, [number, number]> = {
    '1:1': [longEdge, longEdge],
    '3:4': [Math.round(longEdge * 3 / 4), longEdge],
    '4:3': [longEdge, Math.round(longEdge * 3 / 4)],
    '9:16': [Math.round(longEdge * 9 / 16), longEdge],
    '16:9': [longEdge, Math.round(longEdge * 9 / 16)]
  };
  const [width, height] = dimensions[ratio];
  return `${width}x${height}`;
}

export function downloadGalleryItem(dataUrl: string | undefined, filename: string): void {
  if (!dataUrl) return;
  void window.cloudatlas.saveFile({ dataUrl, defaultName: filename, format: filename.split('.').pop() || 'png' });
}
