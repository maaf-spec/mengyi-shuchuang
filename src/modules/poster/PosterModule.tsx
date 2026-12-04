import React from 'react';
import { Field, SelectField } from '../../components/forms/FormControls';
import { ImagePicker, LogoPicker, ModuleShell, buildLogoContext, buildReferenceImageContext, ratioOptions, readImageSize, useGenerateState, withImageConstraints } from '../../components/module/ModuleKit';
import { assertEndpoint, endpointPayload, ratioToSize } from '../../lib/client';
import { mainImageStructures, posterModes } from '../../prompts/catalog';
import { buildPosterPrompt } from '../../prompts/image';
import { resolvePromptLanguage, uiLanguageLabel } from '../../lib/language';
import { useAppStore } from '../../store';
import type { LogoAsset, Ratio, UploadedImage } from '../../types';

export function PosterModule() {
  const settings = useAppStore((state) => state.settings);
  const addGalleryItem = useAppStore((state) => state.addGalleryItem);
  const uiLanguage = useAppStore((state) => state.uiLanguage);
  const uiLanguageCustom = useAppStore((state) => state.uiLanguageCustom);
  const state = useGenerateState();
  const [images, setImages] = React.useState<UploadedImage[]>([]);
  const [logo, setLogo] = React.useState<LogoAsset | null>(null);
  const [mode, setMode] = React.useState('smart');
  const [ratio, setRatio] = React.useState<Ratio>('3:4');
  const [holiday, setHoliday] = React.useState('五一劳动节');
  const [customPrompt, setCustomPrompt] = React.useState('');
  const [sellingPoints, setSellingPoints] = React.useState('');
  // 语言读全局值（顶栏右上角统一设置），本模块不再单独维护语言状态
  const language = resolvePromptLanguage(uiLanguage, uiLanguageCustom);
  const [structure, setStructure] = React.useState('product_copy');
  const prompt = buildPosterPrompt({ mode, ratio, customPrompt, holiday, language, sellingPoints, structure });

  const generate = async () => {
    const endpoint = settings.image;
    const endpointError = assertEndpoint(endpoint, '图像模型');
    if (endpointError) return state.setError(endpointError);
    if (mode !== 'window' && images.length === 0) return state.setError('请上传产品图或主图参考图');

    state.setBusy(true);
    state.setError('');
    state.setMessage('正在生成主图...');
    const finalPrompt = withImageConstraints(prompt + buildReferenceImageContext(images) + buildLogoContext(logo), settings);
    const targetSize = ratioToSize(ratio, settings.imageResolution);
    const referenceImages = [...images.map((img) => img.dataUrl)];
    if (logo?.dataUrl) referenceImages.push(logo.dataUrl);
    const res = await window.cloudatlas.generateImage({
      ...endpointPayload(endpoint),
      prompt: finalPrompt,
      referenceImages,
      aspectRatio: ratio,
      size: targetSize,
      resolution: settings.imageResolution,
      thinkingMode: settings.thinkingMode
    });
    state.setBusy(false);
    if (!res.success || !res.images?.[0]) return state.setError(res.error || '生成失败，接口没有返回图片');
    const size = await readImageSize(res.images[0]).catch(() => null);
    await addGalleryItem({
      type: 'image',
      moduleName: '主图设计',
      filename: `poster_${Date.now()}.png`,
      dataUrl: res.images[0],
      prompt: finalPrompt,
      width: size?.width,
      height: size?.height,
      targetSize,
      targetResolution: settings.imageResolution,
      sourceImageDataUrl: images[0]?.dataUrl,
      sourceImageFilename: images[0]?.filename,
      sourceImageLabel: '原始参考图'
    });
    state.setMessage('主图生成完成');
  };

  return (
    <ModuleShell title="主图设计" moduleName="主图设计" busy={state.busy} error={state.error} message={state.message} onGenerate={generate} prompt={prompt} images={images} logo={logo}>
      <ImagePicker images={images} setImages={setImages} targetModule="主图设计" />
      <LogoPicker logo={logo} setLogo={setLogo} />
      <SelectField label="模式" value={mode} options={posterModes} onChange={setMode} />
      <SelectField label="首图结构" value={structure} options={mainImageStructures.map((item) => ({ value: item.id, label: item.label }))} onChange={setStructure} />
      <SelectField label="比例" value={ratio} options={ratioOptions()} onChange={setRatio} />
      <Field label="节日/主题"><input value={holiday} onChange={(e) => setHoliday(e.target.value)} /></Field>
      <Field label="卖点"><input value={sellingPoints} onChange={(e) => setSellingPoints(e.target.value)} placeholder="例如：柔软棉感、宽松好活动、裆扣方便穿脱" /></Field>
      <Field label="语言（全局设置，见右上角）"><input value={uiLanguageLabel(uiLanguage, uiLanguageCustom)} disabled /></Field>
      <Field label="补充要求"><textarea value={customPrompt} onChange={(e) => setCustomPrompt(e.target.value)} /></Field>
    </ModuleShell>
  );
}
