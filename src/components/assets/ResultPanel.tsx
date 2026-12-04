import React from 'react';
import { modules } from '../../app/moduleRegistry';
import type { ModuleId } from '../../app/moduleRegistry';
import { assertEndpoint, downloadGalleryItem, endpointPayload, pickImages } from '../../lib/client';
import { assetFileUrl, loadImageFromFile } from '../../lib/imageStorage';
import { loadImageData, saveTextContent } from '../../lib/media';
import { buildAssetDeliveryManifest } from '../../lib/reports/production';
import { useAppStore } from '../../store';
import type { GalleryItem } from '../../types';
import { AssetLocalEditor } from '../AssetLocalEditor';
import type { AssetLocalEditPayload } from '../AssetLocalEditor';
import { readImageSize, withImageConstraints } from '../module/ModuleKit';
import { AssetThumbnail, PreviewImageContent } from './AssetThumbnail';
import { ChevronLeft, ChevronRight, ClipboardList, Download, Eraser, Eye, FileImage, ImagePlus, Layers, LayoutGrid, List, Maximize, Minus, MoreHorizontal, PackageCheck, Plus, Route, Save, Scan, Sparkles, Star, Trash2, Wand2, X } from 'lucide-react';

export const assetUseTargets: Array<{ value: string; label: string; moduleId: ModuleId }> = [
  { value: '平铺摄影', label: '平铺摄影', moduleId: 'flatlay' },
  { value: '室内实拍', label: '室内实拍', moduleId: 'indoor' },
  { value: '室外拍摄', label: '室外拍摄', moduleId: 'outdoor' },
  { value: '修图工作室', label: '修图工作室', moduleId: 'retouch' },
  { value: '设计师', label: '设计师', moduleId: 'designer' },
  { value: '海报', label: '海报', moduleId: 'poster' },
  { value: '详情页产品图', label: '详情页产品图', moduleId: 'detail' },
  { value: '详情页长图模板', label: '详情页长图模板', moduleId: 'detail' },
  { value: '文案', label: '文案', moduleId: 'copywriting' },
  { value: '内容设计', label: '内容设计', moduleId: 'content' },
  { value: '企划大脑', label: '企划大脑', moduleId: 'planning' },
  { value: '短视频', label: '短视频', moduleId: 'video' },
  { value: '本地工具', label: '本地工具', moduleId: 'tools' }
];

export const ResultCard = React.memo(function ResultCard(props: {
  item: GalleryItem;
  onPreview: (item: GalleryItem) => void;
  onContextMenu: (event: React.MouseEvent, item: GalleryItem) => void;
}) {
  const { item } = props;
  return (
    <div
      className="result-card"
      onClick={() => props.onPreview(item)}
      onContextMenu={(event) => props.onContextMenu(event, item)}
    >
      {item.type === 'image' && (item.dataUrl || item.filePath) && (
        <AssetThumbnail item={item} onClick={() => props.onPreview(item)} />
      )}
      {item.type === 'video' && (item.dataUrl || item.filePath) && (
        <button className="asset-preview-trigger" type="button" onClick={(event) => { event.stopPropagation(); props.onPreview(item); }} title="点击放大预览">
          <video src={item.dataUrl || assetFileUrl(item.filePath!)} muted preload="none" />
          <span className="asset-filename-overlay" title={item.filename}>{item.filename}</span>
        </button>
      )}
      {item.type === 'audio' && (item.dataUrl || item.filePath) && (
        <div className="asset-preview-trigger" onClick={(event) => { event.stopPropagation(); }}>
          <audio src={item.dataUrl || assetFileUrl(item.filePath!)} controls preload="metadata" />
          <span className="asset-filename-overlay" title={item.filename}>{item.filename}</span>
        </div>
      )}
      {item.text && (
        <div className="asset-preview-trigger" onClick={(event) => { event.stopPropagation(); props.onPreview(item); }}>
          <pre>{item.text.slice(0, 100)}{item.text.length > 100 ? '...' : ''}</pre>
          <span className="asset-filename-overlay" title={item.filename}>{item.filename}</span>
        </div>
      )}
      <div className="asset-card-footer">
        <span className="asset-card-module">{item.moduleName}</span>
        <span className="asset-card-filename">{item.filename}</span>
      </div>
    </div>
  );
});

export function ResultPanel(props: { onSelectModule: (moduleId: ModuleId) => void }) {
  const settings = useAppStore((state) => state.settings);
  const gallery = useAppStore((state) => state.gallery);
  const addGalleryItem = useAppStore((state) => state.addGalleryItem);
  const sendAssetToModule = useAppStore((state) => state.sendAssetToModule);
  const removeGalleryItem = useAppStore((state) => state.removeGalleryItem);
  const toggleGalleryFavorite = useAppStore((state) => state.toggleGalleryFavorite);
  const updateGalleryItemMeta = useAppStore((state) => state.updateGalleryItemMeta);
  const clearGallery = useAppStore((state) => state.clearGallery);
  const [assetType, setAssetType] = React.useState<'all' | GalleryItem['type']>('all');
  const [moduleFilter, setModuleFilter] = React.useState('all');
  const [query, setQuery] = React.useState('');
  const [favoriteOnly, setFavoriteOnly] = React.useState(false);
  const [assetViewMode, setAssetViewMode] = React.useState<'grid' | 'list'>('grid');
  const [previewItem, setPreviewItem] = React.useState<GalleryItem | null>(null);
  const [assetUseTarget, setAssetUseTarget] = React.useState(assetUseTargets[6].value);
  const [psdBusyId, setPsdBusyId] = React.useState('');
  const [psdStatus, setPsdStatus] = React.useState('');
  const [contextMenu, setContextMenu] = React.useState<{ item: GalleryItem; x: number; y: number } | null>(null);
  const [displayCount, setDisplayCount] = React.useState(60);
  const [showMoreOpen, setShowMoreOpen] = React.useState(false);
  
  // 预览弹窗状态
  const [previewIndex, setPreviewIndex] = React.useState(0);
  const [zoomLevel, setZoomLevel] = React.useState(100);
  const [imagePosition, setImagePosition] = React.useState({ x: 0, y: 0 });
  const [fitMode, setFitMode] = React.useState(true);
  const [isDragging, setIsDragging] = React.useState(false);
  const [dragStart, setDragStart] = React.useState({ x: 0, y: 0 });
  const [showExportMenu, setShowExportMenu] = React.useState(false);
  const [compareMode, setCompareMode] = React.useState(false);
  const [upscaleBusyId, setUpscaleBusyId] = React.useState<string | null>(null);
  const [localEditMode, setLocalEditMode] = React.useState(false);
  const [localEditImageData, setLocalEditImageData] = React.useState('');
  const [localEditBusy, setLocalEditBusy] = React.useState(false);
  const [localEditError, setLocalEditError] = React.useState('');
  const imageRef = React.useRef<HTMLImageElement>(null);

  const imageCount = gallery.filter((item) => item.type === 'image').length;
  const videoCount = gallery.filter((item) => item.type === 'video').length;
  const textCount = gallery.filter((item) => item.type === 'text').length;
  const favoriteCount = gallery.filter((item) => item.favorite).length;
  const modules = React.useMemo(() => Array.from(new Set(gallery.map((item) => item.moduleName))).filter(Boolean), [gallery]);
  
  const deferredQuery = React.useDeferredValue(query);
  const filteredGallery = React.useMemo(() => {
    const normalizedQuery = deferredQuery.trim().toLowerCase();
    return gallery.filter((item) => {
      const matchesType = assetType === 'all' || item.type === assetType;
      const matchesModule = moduleFilter === 'all' || item.moduleName === moduleFilter;
      const matchesFavorite = !favoriteOnly || item.favorite;
      const searchable = [item.moduleName, item.filename, item.prompt, item.text, item.note, item.tags?.join(' ')].filter(Boolean).join('\n').toLowerCase();
      const matchesQuery = !normalizedQuery || searchable.includes(normalizedQuery);
      return matchesType && matchesModule && matchesFavorite && matchesQuery;
    });
  }, [gallery, assetType, moduleFilter, favoriteOnly, deferredQuery]);

  const displayedGallery = React.useMemo(() => {
    return filteredGallery.slice(0, displayCount);
  }, [filteredGallery, displayCount]);

  React.useEffect(() => {
    setDisplayCount(60);
  }, [query, assetType, moduleFilter, favoriteOnly]);

  React.useEffect(() => {
    const missing = gallery.filter((item) => item.type === 'image' && (item.dataUrl || item.filePath) && (!item.width || !item.height)).slice(0, 8);
    for (const item of missing) {
      readImageSize(item.dataUrl || assetFileUrl(item.filePath!))
        .then((size) => updateGalleryItemMeta(item.id, size))
        .catch(() => undefined);
    }
  }, [gallery, updateGalleryItemMeta]);

  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (contextMenu && !(event.target as HTMLElement).closest('.asset-context-menu')) {
        setContextMenu(null);
      }
      if (showMoreOpen && !(event.target as HTMLElement).closest('.asset-show-more')) {
        setShowMoreOpen(false);
      }
      if (showExportMenu && !(event.target as HTMLElement).closest('.asset-export-menu-container')) {
        setShowExportMenu(false);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [contextMenu, showMoreOpen, showExportMenu]);

  const getImageDataUrl = React.useCallback(async (item: GalleryItem): Promise<string | undefined> => {
    if (item.dataUrl) {
      return item.dataUrl;
    }
    
    if (!item.filePath) {
      return undefined;
    }
    
    const loadedUrl = await loadImageFromFile(item.filePath);
    return loadedUrl || undefined;
  }, []);

  const importLocalImages = async () => {
    const picked = await pickImages();
    for (const image of picked) {
      await addGalleryItem({
        type: 'image',
        moduleName: '本地导入图片',
        filename: image.filename,
        dataUrl: image.dataUrl,
        prompt: 'local image imported into asset library'
      });
    }
    if (picked.length > 0) {
      setAssetType('image');
      setModuleFilter('all');
      setQuery('');
    }
  };

  const exportDeliveryManifest = () => {
    const scope = [
      favoriteOnly ? '精选资产' : '当前筛选资产',
      assetType !== 'all' ? `类型=${assetType}` : '',
      moduleFilter !== 'all' ? `模块=${moduleFilter}` : '',
      query.trim() ? `搜索=${query.trim()}` : ''
    ].filter(Boolean).join(' / ');
    const manifest = buildAssetDeliveryManifest(filteredGallery, scope || '当前筛选资产');
    saveTextContent(manifest, `asset_delivery_manifest_${Date.now()}.txt`);
  };

  const exportAssetPack = async () => {
    const scope = favoriteOnly ? '精选素材包' : '当前筛选素材包';
    const manifest = buildAssetDeliveryManifest(filteredGallery, scope);
    await window.cloudatlas.exportAssetPack({
      items: filteredGallery,
      manifest,
      folderName: `shuyi_asset_pack_${favoriteOnly ? 'favorite' : 'filtered'}_${Date.now()}`
    });
  };

  const saveAsset = async (item: GalleryItem) => {
    setContextMenu(null);
    if (item.text) {
      saveTextContent(item.text, item.filename);
      return;
    }
    const dataUrl = await getImageDataUrl(item);
    if (dataUrl) {
      downloadGalleryItem(dataUrl, item.filename);
    }
  };

  const exportImageAsFormat = async (item: GalleryItem, format: 'png' | 'jpg' | 'webp') => {
    setContextMenu(null);
    if (item.type !== 'image') return;
    const dataUrl = await getImageDataUrl(item);
    if (!dataUrl) return;

    const image = new Image();
    image.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = image.width;
        canvas.height = image.height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          alert('导出失败，请重试');
          return;
        }

        if (format === 'jpg') {
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }

        ctx.drawImage(image, 0, 0);

        let mimeType: string;
        let quality: number | undefined;
        let ext: string;

        switch (format) {
          case 'png':
            mimeType = 'image/png';
            quality = undefined;
            ext = 'png';
            break;
          case 'jpg':
            mimeType = 'image/jpeg';
            quality = 0.92;
            ext = 'jpg';
            break;
          case 'webp':
            mimeType = 'image/webp';
            quality = 0.92;
            ext = 'webp';
            break;
          default:
            return;
        }

        let dataUrl: string;
        try {
          dataUrl = quality !== undefined ? canvas.toDataURL(mimeType, quality) : canvas.toDataURL(mimeType);
        } catch (e) {
          if (format === 'webp') {
            alert('当前环境不支持 WebP 导出');
          } else {
            alert('导出失败，请重试');
          }
          return;
        }

        if (format === 'webp' && !dataUrl.startsWith('data:image/webp')) {
          alert('当前环境不支持 WebP 导出');
          return;
        }
        
        const baseName = item.filename.replace(/\.[^/.]+$/, '');
        const newFilename = `${baseName}.${ext}`;
        
        downloadGalleryItem(dataUrl, newFilename);
      } catch (error) {
        alert('导出失败，请重试');
      }
    };

    image.onerror = () => {
      alert('导出失败，请重试');
    };

    image.src = dataUrl;
  };

  const exportPsdAsset = async (item: GalleryItem) => {
    setContextMenu(null);
    if (item.type !== 'image') return;
    const dataUrl = await getImageDataUrl(item);
    if (!dataUrl) return;
    try {
      setPsdBusyId(item.id);
      setPsdStatus('正在生成 PSD 图层文件...');
      const imageData = await loadImageData(dataUrl);
      const result = await window.cloudatlas.exportPsdAsset({
        filename: item.filename,
        moduleName: item.moduleName,
        prompt: item.prompt,
        tags: item.tags,
        note: item.note,
        width: imageData.width,
        height: imageData.height,
        imageData: {
          width: imageData.width,
          height: imageData.height,
          data: imageData.data
        }
      });
      if (result.success) setPsdStatus(`PSD 已生成：${result.path || item.filename}`);
      else if (!result.cancelled) setPsdStatus(result.error || 'PSD 生成失败');
      else setPsdStatus('');
    } catch (error) {
      setPsdStatus(error instanceof Error ? error.message : String(error));
    } finally {
      setPsdBusyId('');
    }
  };

  const useAssetInModule = async (item: GalleryItem) => {
    setContextMenu(null);
    const dataUrl = await getImageDataUrl(item);
    if (!dataUrl) return;
    const target = assetUseTargets.find((option) => option.value === assetUseTarget) || assetUseTargets[0];
    sendAssetToModule(target.value, { ...item, dataUrl });
    props.onSelectModule(target.moduleId);
  };

  const handleContextMenu = React.useCallback((event: React.MouseEvent, item: GalleryItem) => {
    event.preventDefault();
    setContextMenu({ item, x: event.clientX, y: event.clientY });
  }, []);

  const handleLoadMore = () => {
    setDisplayCount((prev) => prev + 60);
  };

  const resetLocalEdit = React.useCallback(() => {
    setLocalEditMode(false);
    setLocalEditImageData('');
    setLocalEditBusy(false);
    setLocalEditError('');
  }, []);

  const closePreview = () => {
    if (localEditBusy) return;
    resetLocalEdit();
    setPreviewItem(null);
  };

  const handlePreview = React.useCallback((item: GalleryItem) => {
    setContextMenu(null);
    resetLocalEdit();
    const index = filteredGallery.findIndex((i) => i.id === item.id);
    setPreviewIndex(index >= 0 ? index : 0);
    setPreviewItem(item);
    setZoomLevel(100);
    setImagePosition({ x: 0, y: 0 });
    setFitMode(true);
    setCompareMode(false);
  }, [filteredGallery, resetLocalEdit]);

  const handlePrevPreview = React.useCallback(() => {
    if (!localEditMode && previewIndex > 0) {
      const newIndex = previewIndex - 1;
      resetLocalEdit();
      setPreviewIndex(newIndex);
      setPreviewItem(filteredGallery[newIndex]);
      setZoomLevel(100);
      setImagePosition({ x: 0, y: 0 });
      setFitMode(true);
      setCompareMode(false);
    }
  }, [previewIndex, filteredGallery, localEditMode]);

  const handleNextPreview = React.useCallback(() => {
    if (!localEditMode && previewIndex < filteredGallery.length - 1) {
      const newIndex = previewIndex + 1;
      resetLocalEdit();
      setPreviewIndex(newIndex);
      setPreviewItem(filteredGallery[newIndex]);
      setZoomLevel(100);
      setImagePosition({ x: 0, y: 0 });
      setFitMode(true);
      setCompareMode(false);
    }
  }, [previewIndex, filteredGallery, localEditMode]);

  const handleOpenLocalEdit = async (item: GalleryItem) => {
    setContextMenu(null);
    if (item.type !== 'image') return;
    const dataUrl = await getImageDataUrl(item);
    if (!dataUrl) {
      alert('无法读取这张图片，请重新导入后再试。');
      return;
    }
    const index = filteredGallery.findIndex((candidate) => candidate.id === item.id);
    setPreviewItem(item);
    setPreviewIndex(index >= 0 ? index : 0);
    setZoomLevel(100);
    setImagePosition({ x: 0, y: 0 });
    setFitMode(true);
    setCompareMode(false);
    setLocalEditImageData(dataUrl);
    setLocalEditError('');
    setLocalEditMode(true);
  };

  const handleLocalEditGenerate = async (payload: AssetLocalEditPayload) => {
    if (!previewItem || previewItem.type !== 'image' || !localEditImageData) return;
    const endpointError = assertEndpoint(settings.image, '图像模型');
    if (endpointError) {
      setLocalEditError(endpointError);
      return;
    }

    const originalItem = previewItem;
    const finalPrompt = withImageConstraints([
      '你是专业的全家基础内衣/家居电商图片局部精修师。',
      '第一张输入图是需要修改的原图；第二张输入图是同一张图片的红色选区定位图。',
      '红色区域是本次唯一允许修改的位置，选区外的像素、构图和商品信息保持不变。',
      '修改边缘需要与周围纹理、光影、透视和景深自然衔接，不留下涂抹、拼贴或色差痕迹。',
      '保持人物人群段特征与真实身材，以及服装版型、纯色颜色、面料、罗纹和工艺细节一致。',
      `本次局部修改要求：${payload.instruction}`
    ].join('\n'), settings);

    setLocalEditBusy(true);
    setLocalEditError('');
    try {
      const response = await window.cloudatlas.editImage({
        ...endpointPayload(settings.image),
        prompt: finalPrompt,
        imageData: localEditImageData,
        imageDatas: [payload.maskGuideData],
        maskData: payload.maskData,
        size: `${payload.width}x${payload.height}`,
        resolution: settings.imageResolution,
        thinkingMode: settings.thinkingMode,
        background: 'opaque',
        outputFormat: 'png'
      });
      if (!response.success || !response.images?.[0]) {
        throw new Error(response.error || '图像接口没有返回局部修改结果');
      }

      const resultDataUrl = response.images[0];
      const resultSize = await readImageSize(resultDataUrl).catch(() => ({
        width: payload.width,
        height: payload.height
      }));
      const baseName = originalItem.filename.replace(/\.[^/.]+$/, '');
      const nextItem = await addGalleryItem({
        type: 'image',
        moduleName: '资产库 / 局部修改',
        filename: `${baseName}_局部修改_${Date.now()}.png`,
        dataUrl: resultDataUrl,
        prompt: finalPrompt,
        width: resultSize.width,
        height: resultSize.height,
        targetSize: `${payload.width}x${payload.height}`,
        targetResolution: settings.imageResolution,
        sourceImageDataUrl: originalItem.filePath ? undefined : localEditImageData,
        sourceImageFilePath: originalItem.filePath,
        sourceImageFilename: originalItem.filename,
        sourceImageLabel: '局部修改原图',
        tags: Array.from(new Set([...(originalItem.tags || []), '局部修改'])),
        note: [originalItem.note, `局部修改：${payload.instruction}`].filter(Boolean).join('\n')
      });

      setAssetType('image');
      setModuleFilter('all');
      setFavoriteOnly(false);
      setQuery('');
      setPreviewIndex(0);
      setPreviewItem(nextItem);
      setLocalEditMode(false);
      setLocalEditImageData('');
      setCompareMode(true);
      setFitMode(true);
      setZoomLevel(100);
      setImagePosition({ x: 0, y: 0 });
    } catch (error) {
      setLocalEditError(error instanceof Error ? error.message : '局部修改失败，请重试');
    } finally {
      setLocalEditBusy(false);
    }
  };

  const handleZoomIn = () => {
    setFitMode(false);
    setZoomLevel((prev) => Math.min(400, prev + 25));
  };

  const handleZoomOut = () => {
    setFitMode(false);
    setZoomLevel((prev) => Math.max(25, prev - 25));
  };

  const handleZoomFit = () => {
    setFitMode(true);
    setZoomLevel(100);
    setImagePosition({ x: 0, y: 0 });
  };

  const handleZoom100 = () => {
    setFitMode(false);
    setZoomLevel(100);
    setImagePosition({ x: 0, y: 0 });
  };

  const handleWheel = (event: React.WheelEvent) => {
    if (!localEditMode && previewItem?.type === 'image') {
      event.preventDefault();
      setFitMode(false);
      const delta = event.deltaY > 0 ? -25 : 25;
      setZoomLevel((prev) => Math.max(25, Math.min(400, prev + delta)));
    }
  };

  const handleMouseDown = (event: React.MouseEvent) => {
    if (!fitMode && previewItem?.type === 'image') {
      setIsDragging(true);
      setDragStart({ x: event.clientX - imagePosition.x, y: event.clientY - imagePosition.y });
    }
  };

  const handleMouseMove = (event: React.MouseEvent) => {
    if (isDragging) {
      setImagePosition({
        x: event.clientX - dragStart.x,
        y: event.clientY - dragStart.y
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleCompareMode = () => {
    if (previewItem?.sourceImageDataUrl || previewItem?.sourceImageFilePath) {
      setCompareMode(!compareMode);
      setZoomLevel(100);
      setImagePosition({ x: 0, y: 0 });
      setFitMode(true);
    }
  };

  const handleUpscale = async (item: GalleryItem) => {
    if (item.type !== 'image') return;
    const dataUrl = await getImageDataUrl(item);
    if (!dataUrl) return;
    
    setUpscaleBusyId(item.id);
    try {
      const checkResult = await window.cloudatlas.checkUpscaleEngine();
      if (!checkResult.success || !checkResult.available) {
        alert('本地超分引擎不可用，请检查便携包资源。');
        return;
      }
      
      const res = await window.cloudatlas.upscaleImage({
        dataUrl,
        scale: 4,
        model: 'realesrgan-x4plus'
      });
      
      if (!res.success || !res.dataUrl) {
        throw new Error(res.error || '超分失败');
      }
      
      const baseName = item.filename.replace(/\.[^.]+$/, '');
      await addGalleryItem({
        type: 'image',
        moduleName: `${item.moduleName} / 高清增强`,
        filename: `${baseName}_upscale_${Date.now()}.png`,
        dataUrl: res.dataUrl,
        prompt: 'local realesrgan upscale',
        sourceImageDataUrl: dataUrl,
        sourceImageFilename: item.filename,
        sourceImageLabel: '增强前原图'
      });
    } catch (error) {
      alert('本地超分失败，请检查本地工具是否可用。');
    } finally {
      setUpscaleBusyId(null);
    }
  };

  React.useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!previewItem) return;
      if (localEditBusy) return;
      if (localEditMode) {
        if (event.key === 'Escape') resetLocalEdit();
        return;
      }
      if (event.key === 'ArrowLeft') {
        handlePrevPreview();
      } else if (event.key === 'ArrowRight') {
        handleNextPreview();
      } else if (event.key === 'Escape') {
        closePreview();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [previewItem, previewIndex, localEditMode, localEditBusy]);

  const handleToggleFavorite = (item: GalleryItem) => {
    setContextMenu(null);
    toggleGalleryFavorite(item.id);
  };

  const handleDelete = (item: GalleryItem) => {
    setContextMenu(null);
    removeGalleryItem(item.id);
  };

  return (
    <aside className="right-panel">
      <div className="asset-head">
        <div>
          <span className="eyebrow">生成结果</span>
          <h2>本地资产库</h2>
          <p>图片、视频、音频、文案会沉淀到这里，可滚动预览、局部修改、放大、下载和引用。</p>
        </div>
        <div className="asset-head-actions">
          <button className="btn" type="button" onClick={importLocalImages} title="导入图片">
            <ImagePlus size={16} />
          </button>
          <button className="btn ghost" type="button" onClick={clearGallery} title="清空资产库">
            <Trash2 size={16} />
          </button>
        </div>
      </div>
      <div className="asset-tools">
        <div className="asset-tools-row">
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="搜索素材..." />
          <div className="asset-filter-row">
            {([
              ['all', '全部'],
              ['image', '图片'],
              ['video', '视频'],
              ['audio', '音频'],
              ['text', '文本']
            ] as const).map(([value, label]) => (
              <button className={`asset-filter ${assetType === value ? 'active' : ''}`} type="button" key={value} onClick={() => setAssetType(value)} title={label}>
                {label}
              </button>
            ))}
          </div>
        </div>
        <div className="asset-tools-row">
          <button className={`asset-filter ${assetViewMode === 'grid' ? 'active' : ''}`} type="button" onClick={() => setAssetViewMode('grid')} title="大图网格">
            <LayoutGrid size={14} />
          </button>
          <button className={`asset-filter ${assetViewMode === 'list' ? 'active' : ''}`} type="button" onClick={() => setAssetViewMode('list')} title="紧凑列表">
            <List size={14} />
          </button>
          <button className={`asset-favorite-filter ${favoriteOnly ? 'active' : ''}`} type="button" onClick={() => setFavoriteOnly((value) => !value)} title={favoriteOnly ? '查看全部' : '只看精选'}>
            <Star size={14} />
          </button>
          <div className="asset-show-more">
            <button className="asset-favorite-filter" type="button" onClick={() => setShowMoreOpen(!showMoreOpen)} title="更多操作">
              <MoreHorizontal size={14} />
            </button>
            {showMoreOpen && (
              <div className="asset-show-more-menu">
                <button className="asset-show-more-item" type="button" onClick={exportDeliveryManifest} disabled={filteredGallery.length === 0}>
                  <ClipboardList size={14} /> 导出交付清单
                </button>
                <button className="asset-show-more-item" type="button" onClick={() => void exportAssetPack()} disabled={filteredGallery.length === 0}>
                  <PackageCheck size={14} /> 导出素材包
                </button>
                <select value={moduleFilter} onChange={(event) => setModuleFilter(event.target.value)}>
                  <option value="all">全部模块</option>
                  {modules.map((moduleName) => <option key={moduleName} value={moduleName}>{moduleName}</option>)}
                </select>
                <select value={assetUseTarget} onChange={(event) => setAssetUseTarget(event.target.value)}>
                  {assetUseTargets.map((target) => <option key={target.value} value={target.value}>引用到：{target.label}</option>)}
                </select>
              </div>
            )}
          </div>
          <span className="asset-tools-stats">{displayedGallery.length} / {filteredGallery.length}</span>
        </div>
      </div>
      {psdStatus && <div className="status-box compact">{psdStatus}</div>}
      <div className={`result-list ${assetViewMode === 'grid' ? 'asset-grid-mode' : 'asset-list-mode'}`}>
        {gallery.length === 0 && (
          <div className="empty empty-assets">
            <b>还没有生成结果</b>
            <span>上传素材并运行任意业务模块后，结果会自动进入资产库，支持保存到本地。</span>
            <div className="empty-tiles">{Array.from({ length: 9 }).map((_, index) => <i key={index} />)}</div>
          </div>
        )}
        {gallery.length > 0 && filteredGallery.length === 0 && (
          <div className="empty empty-assets">
            <b>没有匹配素材</b>
            <span>调整搜索词、类型或模块筛选后继续查看。</span>
          </div>
        )}
        {displayedGallery.map((item) => (
          <ResultCard key={item.id} item={item} onPreview={handlePreview} onContextMenu={handleContextMenu} />
        ))}
        {filteredGallery.length > displayCount && (
          <div className="asset-load-more">
            <button className="btn" type="button" onClick={handleLoadMore}>
              加载更多 ({filteredGallery.length - displayCount})
            </button>
          </div>
        )}
      </div>
      {contextMenu && (
        <div className="asset-context-menu" style={{ left: contextMenu.x, top: contextMenu.y }}>
          <div className="asset-context-menu-info">文件名：{contextMenu.item.filename}</div>
          <div className="asset-context-menu-info">来源模块：{contextMenu.item.moduleName}</div>
          {contextMenu.item.width && contextMenu.item.height && (
            <div className="asset-context-menu-info">尺寸：{contextMenu.item.width} × {contextMenu.item.height}</div>
          )}
          {contextMenu.item.tags?.length && (
            <div className="asset-context-menu-info">标签：{contextMenu.item.tags.join(', ')}</div>
          )}
          {contextMenu.item.note && (
            <div className="asset-context-menu-info">备注：{contextMenu.item.note}</div>
          )}
          <div className="asset-context-menu-divider" />
          <button className="asset-context-menu-item" type="button" onClick={() => saveAsset(contextMenu.item)}>
            <Download size={14} className="icon" /> 保存
          </button>
          <button className="asset-context-menu-item" type="button" onClick={() => handlePreview(contextMenu.item)}>
            <ImagePlus size={14} className="icon" /> 预览
          </button>
          {(contextMenu.item.type === 'image' || contextMenu.item.type === 'video') && (contextMenu.item.dataUrl || contextMenu.item.filePath) && (
            <button className="asset-context-menu-item" type="button" onClick={() => useAssetInModule(contextMenu.item)}>
              <Route size={14} className="icon" /> 引用到当前模块
            </button>
          )}
          {contextMenu.item.type === 'image' && (contextMenu.item.dataUrl || contextMenu.item.filePath) && (
            <button className="asset-context-menu-item" type="button" onClick={() => void handleOpenLocalEdit(contextMenu.item)}>
              <Wand2 size={14} className="icon" /> 局部修改
            </button>
          )}
          {contextMenu.item.type === 'image' && (contextMenu.item.dataUrl || contextMenu.item.filePath) && (
            <button className="asset-context-menu-item" type="button" onClick={() => exportPsdAsset(contextMenu.item)} disabled={psdBusyId === contextMenu.item.id}>
              <Layers size={14} className="icon" /> {psdBusyId === contextMenu.item.id ? '生成中' : 'PSD'}
            </button>
          )}
          {contextMenu.item.type === 'image' && (contextMenu.item.dataUrl || contextMenu.item.filePath) && (
            <>
              <div className="asset-context-menu-divider" />
              <button className="asset-context-menu-item" type="button" onClick={() => exportImageAsFormat(contextMenu.item, 'png')}>
                <FileImage size={14} className="icon" /> 导出 PNG
              </button>
              <button className="asset-context-menu-item" type="button" onClick={() => exportImageAsFormat(contextMenu.item, 'jpg')}>
                <FileImage size={14} className="icon" /> 导出 JPG
              </button>
              <button className="asset-context-menu-item" type="button" onClick={() => exportImageAsFormat(contextMenu.item, 'webp')}>
                <FileImage size={14} className="icon" /> 导出 WebP
              </button>
              <div className="asset-context-menu-divider" />
              <button className="asset-context-menu-item" type="button" onClick={() => handleUpscale(contextMenu.item)} disabled={upscaleBusyId === contextMenu.item.id}>
                <Sparkles size={14} className="icon" /> {upscaleBusyId === contextMenu.item.id ? '增强中...' : '高清增强'}
              </button>
            </>
          )}
          <button className="asset-context-menu-item" type="button" onClick={() => handleToggleFavorite(contextMenu.item)}>
            <Star size={14} className="icon" /> {contextMenu.item.favorite ? '取消收藏' : '收藏'}
          </button>
          <div className="asset-context-menu-divider" />
          <button className="asset-context-menu-item danger" type="button" onClick={() => handleDelete(contextMenu.item)}>
            <Eraser size={14} className="icon" /> 删除
          </button>
        </div>
      )}
      {previewItem && (
        <div className="asset-preview-modal" role="dialog" aria-modal="true" onClick={closePreview}>
          <div className="asset-preview-shell" onClick={(event) => event.stopPropagation()} onWheel={handleWheel} onMouseUp={handleMouseUp} onMouseLeave={handleMouseUp} onMouseMove={handleMouseMove}>
            <div className="asset-preview-head">
              <div className="asset-preview-info">
                <button className="asset-preview-nav" type="button" onClick={handlePrevPreview} disabled={localEditMode || previewIndex === 0} title="上一张 (←)">
                  <ChevronLeft size={20} />
                </button>
                <div className="asset-preview-details">
                  <strong>{previewItem.filename}</strong>
                  <span>{previewIndex + 1} / {filteredGallery.length}</span>
                  <span>{previewItem.moduleName}</span>
                </div>
                <button className="asset-preview-nav" type="button" onClick={handleNextPreview} disabled={localEditMode || previewIndex === filteredGallery.length - 1} title="下一张 (→)">
                  <ChevronRight size={20} />
                </button>
              </div>
              <div className="result-actions">
                {previewItem.type === 'image' && !localEditMode && (
                  <>
                    <button className="asset-action-btn" type="button" onClick={handleZoomOut} title="缩小 (-)">
                      <Minus size={14} />
                    </button>
                    <span className="asset-zoom-level">{fitMode ? '适应' : `${zoomLevel}%`}</span>
                    <button className="asset-action-btn" type="button" onClick={handleZoomIn} title="放大 (+)">
                      <Plus size={14} />
                    </button>
                    <button className="asset-action-btn" type="button" onClick={handleZoomFit} title="适应窗口">
                      <Maximize size={14} />
                    </button>
                    <button className="asset-action-btn" type="button" onClick={handleZoom100} title="100%">
                      <Scan size={14} />
                    </button>
                    <button className="asset-action-btn" type="button" disabled={!previewItem.sourceImageDataUrl && !previewItem.sourceImageFilePath} onClick={handleCompareMode} title={!previewItem.sourceImageDataUrl && !previewItem.sourceImageFilePath ? '当前资产没有绑定原图' : compareMode ? '退出对比' : '原图对比'}>
                      <Eye size={14} />
                    </button>
                    <button className="asset-action-btn" type="button" disabled={upscaleBusyId === previewItem.id} onClick={() => handleUpscale(previewItem)} title="高清增强">
                      <Sparkles size={14} />
                    </button>
                    <button className="asset-action-btn asset-local-edit-trigger" type="button" onClick={() => void handleOpenLocalEdit(previewItem)} title="局部修改">
                      <Wand2 size={14} />
                    </button>
                  </>
                )}
                {previewItem.type === 'image' && !localEditMode && (
                  <div className="asset-export-menu-container">
                    <button className="asset-action-btn asset-export-menu-trigger" type="button" onClick={() => setShowExportMenu(!showExportMenu)} title="导出格式">
                      <Save size={14} />
                    </button>
                    {showExportMenu && (
                      <div className="asset-export-menu">
                        <button className="asset-export-menu-item" type="button" onClick={() => { exportImageAsFormat(previewItem, 'png'); setShowExportMenu(false); }}>
                          <FileImage size={14} className="icon" /> PNG
                        </button>
                        <button className="asset-export-menu-item" type="button" onClick={() => { exportImageAsFormat(previewItem, 'jpg'); setShowExportMenu(false); }}>
                          <FileImage size={14} className="icon" /> JPG
                        </button>
                        <button className="asset-export-menu-item" type="button" onClick={() => { exportImageAsFormat(previewItem, 'webp'); setShowExportMenu(false); }}>
                          <FileImage size={14} className="icon" /> WebP
                        </button>
                      </div>
                    )}
                  </div>
                )}
                {previewItem.type === 'image' && !localEditMode && (previewItem.dataUrl || previewItem.filePath) && (
                  <button className="asset-action-btn" type="button" disabled={psdBusyId === previewItem.id} onClick={() => exportPsdAsset(previewItem)} title="PSD">
                    <Layers size={14} />
                  </button>
                )}
                <button className="btn ghost" type="button" onClick={closePreview} disabled={localEditBusy} title="关闭 (ESC)">
                  <X size={14} />
                </button>
              </div>
            </div>
            <div className="asset-preview-body">
              {localEditMode && localEditImageData ? (
                <AssetLocalEditor
                  imageDataUrl={localEditImageData}
                  filename={previewItem.filename}
                  busy={localEditBusy}
                  error={localEditError}
                  onCancel={resetLocalEdit}
                  onGenerate={handleLocalEditGenerate}
                />
              ) : previewItem.type === 'image' && (previewItem.dataUrl || previewItem.filePath) ? (
                <PreviewImageContent
                  item={previewItem}
                  compareMode={compareMode}
                  imageRef={imageRef}
                  zoomLevel={zoomLevel}
                  imagePosition={imagePosition}
                  fitMode={fitMode}
                  isDragging={isDragging}
                  handleMouseDown={handleMouseDown}
                />
              ) : previewItem.type === 'video' && (previewItem.dataUrl || previewItem.filePath) ? (
                <video src={previewItem.dataUrl || assetFileUrl(previewItem.filePath!)} controls autoPlay />
              ) : previewItem.type === 'audio' && (previewItem.dataUrl || previewItem.filePath) ? (
                <audio src={previewItem.dataUrl || assetFileUrl(previewItem.filePath!)} controls autoPlay />
              ) : previewItem.text ? (
                <pre>{previewItem.text}</pre>
              ) : null}
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}
