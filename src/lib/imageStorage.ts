import type { GalleryItem } from '../types';

const ASSET_DIR = 'assets';

export async function saveImageToFile(dataUrl: string, filename: string): Promise<string | null> {
  try {
    const api = window.cloudatlas as unknown as {
      saveFileSilent?: (params: { dataUrl?: string; defaultName?: string; format?: string }) => Promise<{ success: boolean; path?: string; error?: string }>;
      saveFile: (params: { dataUrl?: string; defaultName?: string; format?: string }) => Promise<{ success: boolean; path?: string; error?: string }>;
    };
    const result = api.saveFileSilent
      ? await api.saveFileSilent({ dataUrl, defaultName: filename, format: filename.split('.').pop() || 'png' })
      : await api.saveFile({ dataUrl, defaultName: filename, format: filename.split('.').pop() || 'png' });
    return result.success && result.path ? result.path : null;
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

export function ensureGalleryItemSafe(item: GalleryItem): GalleryItem {
  const maxBase64Size = 1024 * 1024;
  const safeItem: GalleryItem = { ...item };
  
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
