import React from 'react';
import { SizeChartEditor } from '../../components/SizeChartEditor';
import { Field, SelectField } from '../../components/forms/FormControls';
import { ImagePicker, LogoPicker, PromptPreview, PromptTemplatePanel, WorkbenchResultArea, buildLogoContext, buildReferenceImageContext, buildSizeChartContext, ratioOptions, runTextAnalysis, useGenerateState, withImageConstraints } from '../../components/module/ModuleKit';
import { assertEndpoint, endpointPayload, ratioToSize } from '../../lib/client';
import { createDetailPresetFromAnalysis, normalizeDetailDisplayType, splitDetailLongImage, stitchDetailLongImage } from '../../lib/detailAnalysis';
import { parseJsonObject, saveTextContent } from '../../lib/media';
import { detailPresets, detailToneSkins, fabricWeightTiers } from '../../prompts/catalog';
import type { DetailPreset, DetailPresetScreen } from '../../prompts/catalog';
import { buildDetailAiAnalysisPrompt, buildDetailLongImageAnalysisPrompt, buildDetailPresetDeckBrief, buildDetailPresetSlidePrompt } from '../../prompts/image';
import type { DetailProductData } from '../../prompts/image';
import { resolvePromptLanguage, uiLanguageLabel } from '../../lib/language';
import { useAppStore } from '../../store';
import type { LogoAsset, Ratio, UploadedImage } from '../../types';
import { Brain, Eraser, ImagePlus, LayoutDashboard, Plus, Save, Sparkles, Wand2, X } from 'lucide-react';

type DetailSlideImage = { screenIndex: number; label: string; dataUrl: string; filename: string };

export function DetailModule() {
  const settings = useAppStore((state) => state.settings);
  const addGalleryItem = useAppStore((state) => state.addGalleryItem);
  const customDetailPresets = useAppStore((state) => state.customDetailPresets);
  const addCustomDetailPreset = useAppStore((state) => state.addCustomDetailPreset);
  const removeCustomDetailPreset = useAppStore((state) => state.removeCustomDetailPreset);
  const state = useGenerateState();
  const [images, setImages] = React.useState<UploadedImage[]>([]);
  const [logo, setLogo] = React.useState<LogoAsset | null>(null);
  const [templateImages, setTemplateImages] = React.useState<UploadedImage[]>([]);
  const [presetId, setPresetId] = React.useState(detailPresets[0].id);
  const [screenNumber, setScreenNumber] = React.useState('1');
  const [ratio, setRatio] = React.useState<Ratio>('9:16');
  const uiLanguage = useAppStore((state) => state.uiLanguage);
  const uiLanguageCustom = useAppStore((state) => state.uiLanguageCustom);
  // 文字语言读全局值（顶栏右上角统一设置），本模块不再单独维护语言状态
  const language = resolvePromptLanguage(uiLanguage, uiLanguageCustom);
  const [customPrompt, setCustomPrompt] = React.useState('');
  const [resultText, setResultText] = React.useState('');
  const [detailSlideImages, setDetailSlideImages] = React.useState<DetailSlideImage[]>([]);
  // 批量生成进度与取消（与自用版同机制）：进度状态驱动「取消批量生成（x/y）」按钮，ref 供循环内同步读取
  const [batchProgress, setBatchProgress] = React.useState<{ completed: number; total: number; cancelRequested: boolean } | null>(null);
  const batchCancelRequestedRef = React.useRef(false);
  const currentDetailRequestIdRef = React.useRef<string | null>(null);
  // 商品信息区（批量生成台布局）：已确认面料/材质手填值（尺码表只用表格编辑器，与自用版一致）
  const [confirmedFabric, setConfirmedFabric] = React.useState('');
  const confirmedFabricAutoRef = React.useRef('');
  const [presetEditor, setPresetEditor] = React.useState<DetailPreset | null>(null);
  const skuProfiles = useAppStore((state) => state.skuProfiles);
  const [detailSkuId, setDetailSkuId] = React.useState('');
  const [toneSkinId, setToneSkinId] = React.useState<string>(detailToneSkins[0].id);
  const [itemSkin, setItemSkin] = React.useState('');
  const [sizeVariant, setSizeVariant] = React.useState<'auto' | 'adult' | 'kids' | 'dual' | 'single'>('auto');
  const sizeColumns = useAppStore((state) => state.sizeColumns);
  const sizeRows = useAppStore((state) => state.sizeRows);
  const updateSizeColumns = useAppStore((state) => state.updateSizeColumns);
  const updateSizeRows = useAppStore((state) => state.updateSizeRows);
  const BLANK_PRESET_ID = 'blank_custom';
  
  const blankPreset: DetailPreset = {
    id: BLANK_PRESET_ID,
    name: '空白自定义',
    overallStyle: '',
    suitableCategories: '',
    screenCount: 1,
    colorPalette: '',
    suggestedRefInfo: '',
    screens: [
      {
        index: 1,
        label: '首屏',
        style: '',
        design: '',
        copywriting: '',
        layout: '',
        displayType: 'hero',
        generationPrompt: ''
      }
    ]
  };
  
  const allDetailPresets = React.useMemo(() => [blankPreset, ...customDetailPresets, ...detailPresets], [customDetailPresets]);
  const selectedPreset = allDetailPresets.find((preset) => preset.id === presetId) || allDetailPresets[0] || detailPresets[0];
  const selectedIsCustom = customDetailPresets.some((preset) => preset.id === selectedPreset.id) || presetId === BLANK_PRESET_ID;
  const screenIndex = Math.max(0, Math.min(selectedPreset.screens.length - 1, Number(screenNumber) - 1 || 0));
  const selectedScreen = selectedPreset.screens[screenIndex] || selectedPreset.screens[0];
  const linkedSkuProfile = skuProfiles.find((profile) => profile.id === detailSkuId);
  // 关联 SKU 后：材质框为空、或仍是上一个 SKU 自动带入的值时，预填 SKU 面料；用户手改过的值不覆盖（手改优先，可再手改）
  React.useEffect(() => {
    const skuFabric = linkedSkuProfile?.fabric?.trim() || '';
    if (!skuFabric) return;
    setConfirmedFabric((current) => {
      if (current.trim() === '' || current === confirmedFabricAutoRef.current) {
        confirmedFabricAutoRef.current = skuFabric;
        return skuFabric;
      }
      return current;
    });
  }, [detailSkuId, linkedSkuProfile?.fabric]);
  const detailProductData: DetailProductData = {
    fabricName: linkedSkuProfile?.fabric?.trim() || undefined,
    confirmedFabric: confirmedFabric.trim() || undefined,
    fabricWeightTierLabel: fabricWeightTiers.find((item) => item.id === linkedSkuProfile?.fabricWeightTier)?.label,
    fabricWeightValue: linkedSkuProfile?.fabricWeightValue?.trim() || undefined,
    audienceText: linkedSkuProfile?.targetAudience?.trim() || undefined,
    packagingTier: linkedSkuProfile?.packagingTier || undefined
  };
  // 尺码表只用表格编辑器（SizeChartEditor）数据生成上下文，逐屏生图/AI 分析/说明三条路径统一走这一份。
  const sizeChartContext = buildSizeChartContext(sizeColumns, sizeRows);
  const presetHasSizeScreen = selectedPreset.screens.some((screen) => screen.displayType === 'size');
  const presetHasToneSkins = Boolean(selectedPreset.toneSkins?.length);
  const selectedToneSkin = presetHasToneSkins ? detailToneSkins.find((item) => item.id === toneSkinId) || detailToneSkins[0] : undefined;
  const effectiveItemSkin = selectedPreset.itemSkins?.includes(itemSkin) ? itemSkin : selectedPreset.itemSkins?.[0];
  const deckBriefPrompt = buildDetailPresetDeckBrief({
    presetId,
    preset: selectedPreset,
    ratio,
    pageCount: selectedPreset.screenCount,
    customPrompt,
    productData: detailProductData,
    toneSkin: selectedToneSkin?.id,
    itemSkin: effectiveItemSkin,
    sizeVariant
  });
  const slidePrompt = buildDetailPresetSlidePrompt({
    presetId,
    preset: selectedPreset,
    screenIndex,
    ratio,
    customPrompt,
    language,
    productData: detailProductData,
    toneSkin: selectedToneSkin?.id,
    itemSkin: effectiveItemSkin,
    sizeVariant
  });
  const prompt = `${deckBriefPrompt}\n\n--- 当前详情页生图指令 ---\n${slidePrompt}`;

  React.useEffect(() => {
    setPresetEditor(JSON.parse(JSON.stringify(selectedPreset)) as DetailPreset);
  }, [selectedPreset.id]);

  const editedScreen = presetEditor?.screens[screenIndex] || selectedScreen;
  const updatePresetEditor = (patch: Partial<DetailPreset>) => {
    setPresetEditor((current) => current ? { ...current, ...patch } : current);
  };
  const updatePresetScreenEditor = (patch: Partial<DetailPreset['screens'][number]>) => {
    setPresetEditor((current) => {
      if (!current) return current;
      const screens = current.screens.map((screen, index) => index === screenIndex ? { ...screen, ...patch } : screen);
      return { ...current, screens };
    });
  };

  const addScreen = () => {
    setPresetEditor((current) => {
      if (!current) return current;
      const newIndex = current.screens.length + 1;
      const newScreen: DetailPresetScreen = {
        index: newIndex,
        label: `第${newIndex}屏`,
        style: '',
        design: '',
        copywriting: '',
        layout: '',
        displayType: 'product',
        generationPrompt: ''
      };
      return { ...current, screens: [...current.screens, newScreen], screenCount: current.screens.length + 1 };
    });
  };

  const removeScreen = (index: number) => {
    setPresetEditor((current) => {
      if (!current || current.screens.length <= 1) return current;
      const newScreens = current.screens.filter((_, i) => i !== index);
      const renumberedScreens = newScreens.map((screen, i) => ({ ...screen, index: i + 1 }));
      return { ...current, screens: renumberedScreens, screenCount: renumberedScreens.length };
    });
    const screenLen = presetEditor?.screens.length || 1;
    if (screenIndex >= screenLen - 1) {
      setScreenNumber(String(Math.max(1, screenLen - 1)));
    }
  };

  const saveEditedDetailPreset = () => {
    if (!presetEditor) return;
    const now = Date.now();
    const nextPreset: DetailPreset = {
      ...presetEditor,
      id: selectedIsCustom ? presetEditor.id : `custom_detail_edit_${now}`,
      name: presetEditor.name.trim() || `自定义详情页预设 ${new Date().toLocaleString()}`,
      screenCount: presetEditor.screens.length
    };
    addCustomDetailPreset(nextPreset);
    setPresetId(nextPreset.id);
    setResultText(`已保存详情页预设：${nextPreset.name}\n页面数量：${nextPreset.screenCount}`);
    state.setMessage(selectedIsCustom ? '已保存自定义详情页预设修改' : '已另存为自定义详情页预设');
  };

  const generateBrief = () => runTextAnalysis({
    settings,
    state,
    images,
    logo,
    sizeColumns,
    sizeRows,
    prompt: deckBriefPrompt,
    moduleName: `详情页说明 / ${selectedPreset.name}`,
    filenamePrefix: `detail_brief_${selectedPreset.id}`,
    addGalleryItem,
    setResultText,
    requireImages: false,
    message: '正在生成详情页生产说明...'
  });

  const analyzeProductPlan = async () => {
    if (!images || images.length === 0) {
      state.setError('请先上传产品参考图，再进行 AI 分析。');
      return;
    }
    state.setBusy(true);
    state.setError('');
    state.setMessage('正在进行 AI 产品方案分析...');
    try {
      const analysisPrompt = buildDetailAiAnalysisPrompt({
        presetName: selectedPreset.name,
        presetScreens: selectedPreset.screens.map(s => ({
          index: s.index,
          label: s.label,
          displayType: s.displayType
        }))
      });
      const finalPrompt = analysisPrompt + buildReferenceImageContext(images) + buildLogoContext(logo) + sizeChartContext;
      const referenceImages = [...images.map((img) => img.dataUrl)];
      if (logo?.dataUrl) referenceImages.push(logo.dataUrl);
      const res = await window.cloudatlas.analyzeImage({
        ...endpointPayload(settings.vision),
        prompt: finalPrompt,
        referenceImages,
        images: referenceImages
      });
      
      if (!res.success || !res.text?.trim()) {
        throw new Error(res.error || 'AI 分析没有返回内容');
      }
      
      const resultText = res.text;

      let templateParseSuccess = false;
      let templateName = '';
      let templateScreenCount = 0;
      let templateScreenLabels: string[] = [];

      const jsonStart = resultText.indexOf('DETAIL_TEMPLATE_JSON_START');
      const jsonEnd = resultText.indexOf('DETAIL_TEMPLATE_JSON_END');
      if (jsonStart !== -1 && jsonEnd !== -1 && jsonEnd > jsonStart) {
        try {
          const jsonStr = resultText.substring(jsonStart + 'DETAIL_TEMPLATE_JSON_START'.length, jsonEnd).trim();
          const templateData = JSON.parse(jsonStr);
          
          if (templateData && templateData.screens && Array.isArray(templateData.screens)) {
            const nextPreset: DetailPreset = {
              id: `ai_detail_${Date.now()}`,
              name: templateData.name || `AI生成模板 ${new Date().toLocaleString()}`,
              overallStyle: templateData.overallStyle || '',
              suitableCategories: templateData.suitableCategories || '',
              colorPalette: templateData.colorPalette || '',
              suggestedRefInfo: templateData.suggestedRefInfo || '',
              screenCount: templateData.screens.length,
              screens: templateData.screens.map((screen: any, idx: number) => ({
                index: screen.index || idx + 1,
                label: screen.label || `屏幕 ${idx + 1}`,
                style: screen.style || '',
                design: screen.design || '',
                copywriting: screen.copywriting || '',
                layout: screen.layout || '',
                displayType: normalizeDetailDisplayType(screen.displayType),
                generationPrompt: screen.generationPrompt || ''
              }))
            };

            addCustomDetailPreset(nextPreset);
            setPresetId(nextPreset.id);
            setScreenNumber('1');
            
            templateParseSuccess = true;
            templateName = nextPreset.name;
            templateScreenCount = nextPreset.screenCount;
            templateScreenLabels = nextPreset.screens.map(s => s.label);
          }
        } catch (parseErr) {
          console.warn('AI 模板 JSON 解析失败:', parseErr);
        }
      }

      let displayText = resultText;
      if (jsonStart !== -1 && jsonEnd !== -1) {
        displayText = resultText.substring(0, jsonStart).trim();
      }

      if (templateParseSuccess) {
        displayText += `\n\n---\n\n【AI 生成详情页模板】\n模板名称：${templateName}\n屏幕数量：${templateScreenCount}\n屏幕列表：\n${templateScreenLabels.map((label, idx) => `${idx + 1}. ${label}`).join('\n')}`;
      } else if (jsonStart !== -1) {
        displayText += `\n\n---\n\n【提示】AI 已完成分析，但模板结构解析失败，请重新分析或手动复制方案。`;
      }

      setResultText(displayText);
      addGalleryItem({
        type: 'text',
        moduleName: '详情页 AI 分析',
        filename: `detail_ai_plan_${Date.now()}.txt`,
        text: resultText,
        prompt: finalPrompt,
        tags: ['详情页', 'AI分析']
      });
      state.setMessage(templateParseSuccess ? `AI 产品方案分析完成，已生成模板：${templateName}` : 'AI 产品方案分析完成');
    } catch (err) {
      state.setError(err instanceof Error ? err.message : String(err));
    } finally {
      state.setBusy(false);
    }
  };

  const analyzeTemplateImage = async () => {
    const endpoint = settings.vision;
    const endpointError = assertEndpoint(endpoint, '视觉/文本模型');
    if (endpointError) {
      state.setError(endpointError);
      return;
    }
    if (templateImages.length === 0) {
      state.setError('请先上传一张详情页长图模板');
      return;
    }

    state.setBusy(true);
    state.setError('');
    const analysisPrompt = buildDetailLongImageAnalysisPrompt();
    try {
      state.setMessage('正在切分详情页长图...');
      const slices = await splitDetailLongImage(templateImages[0].dataUrl);
      state.setMessage(`已切分 ${slices.length} 段，正在分析模板结构...`);
      const res = await window.cloudatlas.analyzeImage({
        ...endpointPayload(endpoint),
        prompt: analysisPrompt,
        images: slices,
        temperature: 0.2
      });
      if (!res.success || !res.text?.trim()) {
        throw new Error(res.error || '视觉模型没有返回模板结构');
      }
      const parsed = parseJsonObject<any>(res.text);
      const nextPreset = createDetailPresetFromAnalysis(parsed);
      addCustomDetailPreset(nextPreset);
      setPresetId(nextPreset.id);
      setScreenNumber('1');
      const summary = [
        `已创建自定义详情页预设：${nextPreset.name}`,
        `页面数量：${nextPreset.screenCount}`,
        `整体风格：${nextPreset.overallStyle}`,
        `适用品类：${nextPreset.suitableCategories}`,
        `色彩系统：${nextPreset.colorPalette}`,
        '',
        ...nextPreset.screens.map((screen) => `${screen.index}. ${screen.label} - ${screen.layout}`)
      ].join('\n');
      setResultText(summary);
      addGalleryItem({
        type: 'text',
        moduleName: '详情页自定义预设',
        filename: `detail_preset_${nextPreset.id}_${Date.now()}.json`,
        text: JSON.stringify(nextPreset, null, 2),
        prompt: analysisPrompt
      });
      state.setMessage(`自定义预设「${nextPreset.name}」已创建，可直接生成当前屏或全套`);
    } catch (error) {
      state.setError(error instanceof Error ? error.message : '详情页长图分析失败');
    } finally {
      state.setBusy(false);
    }
  };

  /** 生成指定屏并合并进待拼接列表；返回合并后的全部已生成屏与是否被取消，失败返回 null（错误已写入 state） */
  const generateSlides = async (indexes: number[]): Promise<{ slides: DetailSlideImage[]; cancelled: boolean } | null> => {
    const endpoint = settings.image;
    const endpointError = assertEndpoint(endpoint, '图像模型');
    if (endpointError) {
      state.setError(endpointError);
      return null;
    }
    if (images.length === 0) {
      state.setError('请上传产品参考图');
      return null;
    }

    const isBatch = indexes.length > 1;
    state.setBusy(true);
    state.setError('');
    if (isBatch) {
      // 批量生成从空白待拼接列表开始（与自用版一致），逐屏增量写入，已完成屏在取消/中断时保留
      batchCancelRequestedRef.current = false;
      currentDetailRequestIdRef.current = null;
      setDetailSlideImages([]);
      setBatchProgress({ completed: 0, total: indexes.length, cancelRequested: false });
    }
    const collected: DetailSlideImage[] = [];
    let cancelled = false;
    try {
      for (let index = 0; index < indexes.length; index += 1) {
        if (isBatch && batchCancelRequestedRef.current) {
          cancelled = true;
          break;
        }
        const pageIndex = indexes[index];
        const screen = selectedPreset.screens[pageIndex] || selectedPreset.screens[0];
        const pagePrompt = buildDetailPresetSlidePrompt({
          presetId,
          preset: selectedPreset,
          screenIndex: pageIndex,
          ratio,
          customPrompt,
          language,
          productData: detailProductData,
          toneSkin: selectedToneSkin?.id,
          itemSkin: effectiveItemSkin,
          sizeVariant
        });
        const finalPrompt = withImageConstraints(pagePrompt + buildReferenceImageContext(images) + buildLogoContext(logo) + sizeChartContext, settings);
        state.setMessage(`正在生成详情页 ${index + 1}/${indexes.length}：${screen.label}`);
        const referenceImages = [...images.map((img) => img.dataUrl)];
        if (logo?.dataUrl) referenceImages.push(logo.dataUrl);
        const requestId = `detail_${Date.now()}_${crypto.randomUUID()}`;
        currentDetailRequestIdRef.current = requestId;
        const res = await window.cloudatlas.generateImage({
          ...endpointPayload(endpoint),
          requestId,
          prompt: finalPrompt,
          referenceImages,
          aspectRatio: ratio,
          size: ratioToSize(ratio, settings.imageResolution),
          resolution: settings.imageResolution,
          thinkingMode: settings.thinkingMode
        });
        currentDetailRequestIdRef.current = null;
        if (!res.success || !res.images?.[0]) {
          if (isBatch && (batchCancelRequestedRef.current || res.cancelled)) {
            cancelled = true;
            break;
          }
          state.setError(res.error || `第 ${screen.index} 屏生成失败`);
          return null;
        }
        const filename = `detail_${selectedPreset.id}_${String(screen.index).padStart(2, '0')}_${Date.now()}.png`;
        await addGalleryItem({
          type: 'image',
          moduleName: `详情页 / ${selectedPreset.name}`,
          filename,
          dataUrl: res.images[0],
          prompt: finalPrompt,
          targetSize: ratioToSize(ratio, settings.imageResolution),
          targetResolution: settings.imageResolution,
          sourceImageDataUrl: images[0]?.dataUrl,
          sourceImageFilename: images[0]?.filename,
          sourceImageLabel: '原始参考图'
        });
        collected.push({
          screenIndex: pageIndex,
          label: `${screen.index}. ${screen.label}`,
          dataUrl: res.images[0],
          filename
        });
        if (isBatch) {
          setDetailSlideImages([...collected].sort((a, b) => a.screenIndex - b.screenIndex));
          setBatchProgress({ completed: collected.length, total: indexes.length, cancelRequested: batchCancelRequestedRef.current });
          if (batchCancelRequestedRef.current) {
            cancelled = true;
            break;
          }
        }
      }
    } finally {
      currentDetailRequestIdRef.current = null;
      if (isBatch) setBatchProgress(null);
      state.setBusy(false);
    }
    const baseSlides = isBatch ? [] : detailSlideImages;
    const mergedSlides = [
      ...baseSlides.filter((item) => !collected.some((slide) => slide.screenIndex === item.screenIndex)),
      ...collected
    ].sort((a, b) => a.screenIndex - b.screenIndex);
    setDetailSlideImages(mergedSlides);
    if (cancelled) {
      state.setMessage(`已取消批量生成，已完成并保留 ${collected.length}/${indexes.length} 屏${collected.length >= 2 ? '，可手动拼接已完成部分' : ''}`);
    } else {
      state.setMessage(indexes.length > 1 ? '详情页全套生成完成，已进入右侧资产库' : '当前详情页生成完成，已进入右侧资产库');
    }
    return { slides: mergedSlides, cancelled };
  };

  /** 取消批量生成：先置取消标记（循环在当前屏结束后停批），再中止在途的图像生成请求 */
  const cancelBatchGeneration = async () => {
    batchCancelRequestedRef.current = true;
    setBatchProgress((current) => current ? { ...current, cancelRequested: true } : current);
    state.setMessage('正在取消批量生成，已完成的页面会保留...');
    const requestId = currentDetailRequestIdRef.current;
    if (requestId) {
      try {
        await window.cloudatlas.cancelImageGeneration({ requestId });
      } catch (error) {
        console.warn('取消当前详情页生成请求失败，将在当前屏结束后停止:', error);
      }
    }
  };

  /** 把给定屏图拼成详情页长图并入库（手动拼接与「批量生成全套并拼长图」一键流程共用） */
  const stitchSlides = async (slides: DetailSlideImage[]) => {
    if (slides.length < 2) {
      state.setError('请先生成至少 2 屏详情页图片');
      return;
    }
    state.setBusy(true);
    state.setError('');
    state.setMessage('正在拼接详情页长图...');
    try {
      const dataUrl = await stitchDetailLongImage(slides.map((slide) => slide.dataUrl));
      await addGalleryItem({
        type: 'image',
        moduleName: `详情页长图 / ${selectedPreset.name}`,
        filename: `detail_long_${selectedPreset.id}_${Date.now()}.png`,
        dataUrl,
        prompt: deckBriefPrompt
      });
      state.setMessage('详情页长图已拼接完成，并进入右侧本地资产库');
    } catch (error) {
      state.setError(error instanceof Error ? error.message : '详情页长图拼接失败');
    } finally {
      state.setBusy(false);
    }
  };

  const stitchGeneratedSlides = () => void stitchSlides(detailSlideImages);

  /** 一键流程：全套逐屏生成 → 全部成功后立即把本套全部屏图拼成长图（被取消时不自动拼，保留已完成屏供手动拼接） */
  const generateAllAndStitch = async () => {
    const result = await generateSlides(selectedPreset.screens.map((_, index) => index));
    if (result && !result.cancelled && result.slides.length >= 2) {
      await stitchSlides(result.slides);
    }
  };

  return (
    <div className="workbench">
      <section className="module-card controls">
        <div className="module-title"><h2>详情页批量生成台</h2></div>
        <p className="section-note">按预设系统连续生成详情页屏幕，结果直接进入本地结果库。</p>
        <div className="process-strip" aria-label="业务流程">
          <span><b>01</b> 产品图</span>
          <span><b>02</b> 原项目预设</span>
          <span><b>03</b> 单页/全套</span>
          <span><b>04</b> 入库</span>
        </div>
        <ImagePicker images={images} setImages={setImages} label="上传产品参考图" targetModule="详情页产品图" />
        <SelectField
          label="详情页预设"
          value={presetId}
          options={allDetailPresets.map((preset) => ({
            value: preset.id,
            label: `${customDetailPresets.some((item) => item.id === preset.id) ? '自定义 · ' : ''}${preset.name} · ${preset.screenCount}屏`
          }))}
          onChange={(value) => {
            setPresetId(value);
            setScreenNumber('1');
          }}
        />
        <div className="detail-editor-grid detail-top-grid">
          <SelectField
            label="当前屏"
            value={String(selectedScreen.index)}
            options={selectedPreset.screens.map((screen) => ({ value: String(screen.index), label: `${screen.index}. ${screen.label}` }))}
            onChange={setScreenNumber}
          />
          <SelectField
            label="输出比例"
            value={ratio}
            options={ratioOptions()}
            onChange={setRatio}
          />
        </div>
        <Field label="卖点/补充要求"><textarea value={customPrompt} onChange={(event) => setCustomPrompt(event.target.value)} /></Field>
        <PromptTemplatePanel scope="详情页" label="详情页补充" value={customPrompt} onApply={setCustomPrompt} />
        <details className="detail-compact-section" open>
          <summary>商品信息（Logo / 尺码 / 材质）</summary>
          <div className="detail-compact-body">
            <p className="section-note">材质依据洗标确认，留空时 AI 禁止猜测成分。</p>
            <LogoPicker logo={logo} setLogo={setLogo} />
            <div className="size-chart-section">
              <details>
                <summary>尺码表</summary>
                <SizeChartEditor
                  columns={sizeColumns}
                  rows={sizeRows}
                  onColumnsChange={updateSizeColumns}
                  onRowsChange={updateSizeRows}
                />
              </details>
            </div>
            <Field label="已确认面料/材质（选填）">
              <textarea value={confirmedFabric} onChange={(event) => setConfirmedFabric(event.target.value)} placeholder="例如：95%棉、5%氨纶（依据洗标）。留空时 AI 禁止猜测成分。" />
            </Field>
          </div>
        </details>
        <details className="detail-compact-section" open>
          <summary>AI 产品方案与预设说明</summary>
          <div className="detail-compact-body">
            <p className="section-note">AI 分析生成的模板会另存为自定义预设。</p>
            <div className="field">
              <button type="button" onClick={analyzeProductPlan} className="btn primary">
                <Sparkles size={14} /> AI 分析产品方案
              </button>
            </div>
            <pre className="status-box">
              {[
                `整体风格：${selectedPreset.overallStyle}`,
                `适用品类：${selectedPreset.suitableCategories}`,
                `色彩系统：${selectedToneSkin ? `${selectedToneSkin.name}（${selectedToneSkin.desc}）` : selectedPreset.colorPalette}`,
                `参考素材：${selectedPreset.suggestedRefInfo}`,
                `当前页面：${selectedScreen.index}. ${selectedScreen.label}`,
                `页面结构：${selectedScreen.layout}`,
                `文案槽位：${selectedScreen.copywriting}`
              ].join('\n')}
            </pre>
          </div>
        </details>
        <details className="detail-compact-section">
          <summary>从详情长图识别预设（可选）</summary>
          <div className="detail-compact-body">
            <div className="field">
              <span>详情页长图模板（可选）</span>
              <ImagePicker images={templateImages} setImages={setTemplateImages} max={1} label="上传详情页长图" targetModule="详情页长图模板" />
            </div>
            <div className="actions">
              <button className="btn" type="button" disabled={state.busy || templateImages.length === 0} onClick={analyzeTemplateImage}>
                <Brain size={17} /> 分析长图生成预设
              </button>
            </div>
          </div>
        </details>
        <div className="actions">
          <button className="btn primary" type="button" disabled={state.busy} onClick={generateBrief}>
            <Wand2 size={17} /> {state.busy ? '生成中...' : '生成详情页说明'}
          </button>
          <button className="btn" type="button" disabled={state.busy} onClick={() => void generateSlides([screenIndex])}>
            <ImagePlus size={17} /> 生成当前屏
          </button>
          <button className="btn" type="button" disabled={state.busy} onClick={() => void generateAllAndStitch()}>
            <LayoutDashboard size={17} /> 批量生成全套并拼长图
          </button>
          {batchProgress && (
            <button className="btn" type="button" onClick={() => void cancelBatchGeneration()}>
              <X size={17} /> {batchProgress.cancelRequested ? `正在取消（${batchProgress.completed}/${batchProgress.total}）` : `取消批量生成（${batchProgress.completed}/${batchProgress.total}）`}
            </button>
          )}
          <button className="btn" type="button" disabled={!resultText} onClick={() => saveTextContent(resultText, `detail_brief_${selectedPreset.id}_${Date.now()}.txt`)}>
            <Save size={17} /> 保存文本
          </button>
          {selectedIsCustom && (
            <button className="btn ghost" type="button" disabled={state.busy} onClick={() => {
              removeCustomDetailPreset(selectedPreset.id);
              setPresetId(detailPresets[0].id);
              setScreenNumber('1');
            }}>
              <Eraser size={17} /> 删除自定义预设
            </button>
          )}
        </div>
        {detailSlideImages.length > 0 && (
          <div className="detail-stitch-panel">
            <div className="panel-header compact">
              <strong>已生成详情页屏幕</strong>
              <span>{detailSlideImages.length} 屏</span>
            </div>
            <div className="detail-slide-strip">
              {detailSlideImages.map((slide) => (
                <button className="detail-slide-card" type="button" key={`${slide.screenIndex}_${slide.filename}`} title={slide.filename}>
                  <img src={slide.dataUrl} alt={slide.label} />
                  <span>{slide.label}</span>
                </button>
              ))}
            </div>
            <div className="actions">
              <button className="btn" type="button" disabled={state.busy || detailSlideImages.length < 2} onClick={stitchGeneratedSlides}>
                <LayoutDashboard size={17} /> 重新拼接详情页长图
              </button>
              <button className="btn ghost" type="button" disabled={state.busy} onClick={() => setDetailSlideImages([])}>
                <Eraser size={17} /> 清空待拼接
              </button>
            </div>
          </div>
        )}
        <div className="panel-header compact detail-section-head">
          <strong>识别模板与附加设置</strong>
          <span>色调皮肤、单品类型、尺码屏版本与关联 SKU 在此设置</span>
        </div>
        {presetHasToneSkins && (
          <SelectField
            label="色调皮肤"
            value={selectedToneSkin?.id || toneSkinId}
            options={detailToneSkins.map((item) => ({ value: item.id, label: item.name }))}
            onChange={setToneSkinId}
          />
        )}
        {selectedPreset.itemSkins?.length ? (
          <SelectField
            label="单品类型"
            value={effectiveItemSkin || ''}
            options={selectedPreset.itemSkins.map((item) => ({ value: item, label: item }))}
            onChange={setItemSkin}
          />
        ) : null}
        <SelectField
          label="关联SKU档案（可选，带入面料/克重/包装）"
          value={detailSkuId}
          options={[{ value: '', label: '不关联（克重等数据留占位）' }, ...skuProfiles.map((profile) => ({ value: profile.id, label: `${profile.sku} / ${profile.productName}` }))]}
          onChange={setDetailSkuId}
        />
        {presetHasSizeScreen && (
          <SelectField
            label="尺码屏版本"
            value={sizeVariant}
            options={[
              { value: 'auto', label: '自动（关联SKU人群段优先，否则预设默认）' },
              { value: 'adult', label: '成人版' },
              { value: 'kids', label: '儿童版' },
              { value: 'dual', label: '双体系版' },
              { value: 'single', label: '单品裁剪版' }
            ]}
            onChange={(value) => setSizeVariant(value as typeof sizeVariant)}
          />
        )}
        <Field label="文字语言（全局设置，见右上角）"><input value={uiLanguageLabel(uiLanguage, uiLanguageCustom)} disabled /></Field>
        {presetEditor && (
          <div className="detail-preset-editor">
            <div className="panel-header compact">
              <strong>识别模板可编辑区</strong>
              <span>{selectedIsCustom ? '保存后覆盖当前自定义预设' : '内置预设会另存为自定义预设'}</span>
            </div>
            <div className="detail-editor-grid">
              <Field label="预设名称">
                <input value={presetEditor.name} onChange={(event) => updatePresetEditor({ name: event.target.value })} />
              </Field>
              <Field label="适用品类">
                <input value={presetEditor.suitableCategories} onChange={(event) => updatePresetEditor({ suitableCategories: event.target.value })} />
              </Field>
            </div>
            <Field label="整体风格">
              <textarea value={presetEditor.overallStyle} onChange={(event) => updatePresetEditor({ overallStyle: event.target.value })} />
            </Field>
            <div className="detail-editor-grid">
              <Field label="色彩系统">
                <input value={presetEditor.colorPalette} onChange={(event) => updatePresetEditor({ colorPalette: event.target.value })} />
              </Field>
              <Field label="参考素材建议">
                <input value={presetEditor.suggestedRefInfo} onChange={(event) => updatePresetEditor({ suggestedRefInfo: event.target.value })} />
              </Field>
            </div>
            <div className="detail-editor-grid">
              <Field label="当前页标题">
                <input value={editedScreen.label} onChange={(event) => updatePresetScreenEditor({ label: event.target.value })} />
              </Field>
              <Field label="展示类型">
                <select value={editedScreen.displayType} onChange={(event) => updatePresetScreenEditor({ displayType: event.target.value as DetailPreset['screens'][number]['displayType'] })}>
                  {['model', 'product', 'text', 'graphic', 'hero', 'detail', 'size', 'styling', 'brand'].map((value) => <option key={value} value={value}>{value}</option>)}
                </select>
              </Field>
            </div>
            <Field label="当前页版式结构">
              <textarea value={editedScreen.layout} onChange={(event) => updatePresetScreenEditor({ layout: event.target.value })} />
            </Field>
            <Field label="当前页文案槽位">
              <textarea value={editedScreen.copywriting} onChange={(event) => updatePresetScreenEditor({ copywriting: event.target.value })} />
            </Field>
            <Field label="当前页生图指令">
              <textarea value={editedScreen.generationPrompt} onChange={(event) => updatePresetScreenEditor({ generationPrompt: event.target.value })} />
            </Field>
            <div className="detail-screen-actions">
              <button className="btn" type="button" onClick={addScreen}>
                <Plus size={16} /> 新增屏幕
              </button>
              {presetEditor && presetEditor.screens.length > 1 && (
                <button className="btn ghost" type="button" onClick={() => removeScreen(screenIndex)}>
                  <X size={16} /> 删除当前屏幕
                </button>
              )}
            </div>
            <button className="btn" type="button" onClick={saveEditedDetailPreset}>
              <Save size={16} /> 保存预设修改
            </button>
          </div>
        )}
        {state.error && <div className="alert error">{state.error}</div>}
        {state.message && <div className="alert ok">{state.message}</div>}
        <details className="prompt-details">
          <summary>查看当前详情页指令</summary>
          <PromptPreview prompt={prompt + buildReferenceImageContext(images) + buildLogoContext(logo) + sizeChartContext} />
        </details>
      </section>
      <WorkbenchResultArea moduleName="详情页" busy={state.busy} message={state.message} liveText={resultText} />
    </div>
  );
}
