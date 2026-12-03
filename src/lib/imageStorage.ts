import type { GalleryItem } from '../types';

const ASSET_DIR = 'assets';

export interface SavedImageFile {
  path: string;
  thumbnailPath?: string;
}

export async function saveImageToFile(dataUrl: string, filename: string): Promise<SavedImageFile | null> {
  try {
    const api = window.cloudatlas as unknown as {
      saveFileSilent?: (params: { dataUrl?: string; defaultName?: string; format?: string }) => Promise<{ success: boolean; path?: string; thumbnailPath?: string; error?: string }>;
      saveFile: (params: { dataUrl?: string; defaultName?: string; format?: string }) => Promise<{ success: boolean; path?: string; thumbnailPath?: string; error?: string }>;
    };
    const result = api.saveFileSilent
      ? await api.saveFileSilent({ dataUrl, defaultName: filename, format: filename.split('.').pop() || 'png' })
      : await api.saveFile({ dataUrl, defaultName: filename, format: filename.split('.').pop() || 'png' });
    return result.success && result.path ? { path: result.path, thumbnailPath: result.thumbnailPath } : null;
  } catch {
    return null;
  }
}

export async function loadImageFromFile(path: string): Promise<string | null> {
  try {
    const result = await window.cloudatlas.readAssetFile({ path });
    return result.success && result.dataUrl ? result.dataUrl : null;
  } catch {
    return null;
  }
}

export function assetFileUrl(path: string): string {
  const bytes = new TextEncoder().encode(path);
  let binary = '';
  const chunkSize = 0x8000;
  for (let index = 0; index < bytes.length; index += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(index, index + chunkSize));
  }
  const encoded = btoa(binary)
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/g, '');
  return `shuyi-asset://file/${encoded}`;
}

export function releaseGalleryItemData(item: GalleryItem): GalleryItem {
  const safeItem: GalleryItem = { ...item };

  if (safeItem.filePath) {
    safeItem.dataUrl = undefined;
  }

  if (safeItem.sourceImageFilePath) {
    safeItem.sourceImageDataUrl = undefined;
  }

  return safeItem;
}

export function ensureGalleryItemSafe(item: GalleryItem): GalleryItem {
  const maxBase64Size = 1024 * 1024;
  const safeItem = releaseGalleryItemData(item);
  
  if (safeItem.dataUrl && safeItem.dataUrl.length > maxBase64Size) {
    safeItem.dataUrl = undefined;
  }
  
  if (safeItem.sourceImageDataUrl && safeItem.sourceImageDataUrl.length > maxBase64Size) {
    safeItem.sourceImageDataUrl = undefined;
  }
  
  return safeItem;
}

export function stripLargeBase64FromGallery(items: GalleryItem[]): GalleryItem[] {
  return items.map(ensureGalleryItemSafe);
}
