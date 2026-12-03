import React from 'react';
import { ChipGroup, Field, OptionCardGroup, SelectField } from '../../components/forms/FormControls';
import { ImagePicker, LogoPicker, ModuleShell, PromptTemplatePanel, buildLogoContext, buildReferenceImageContext, ratioOptions, readImageSize, useGenerateState, withImageConstraints } from '../../components/module/ModuleKit';
import { assertEndpoint, endpointPayload, ratioToSize } from '../../lib/client';
import { flatlay3dEffects, flatlayAtmosphereMethods, flatlayGridOptions, flatlayLampOptions, flatlayLightOptions, flatlayModes, flatlayStyleOptions, flatlayViews, sceneOptions } from '../../prompts/catalog';
import { buildFlatlayPrompt, buildGarmentDetailPrompt } from '../../prompts/image';
import { useAppStore } from '../../store';
import type { LogoAsset, Ratio, UploadedImage } from '../../types';

export function FlatlayModule() {
  const settings = useAppStore((state) => state.settings);
  const addGalleryItem = useAppStore((state) => state.addGalleryItem);
  const state = useGenerateState();
  const [images, setImages] = React.useState<UploadedImage[]>([]);
  const [logo, setLogo] = React.useState<LogoAsset | null>(null);
  const [mode, setMode] = React.useState('retouch');
  const [view, setView] = React.useState('front');
  const [scene, setScene] = React.useState('studio');
  const [ratio, setRatio] = React.useState<Ratio>('1:1');
  const [effect3d, setEffect3d] = React.useState('front_float');
  const [atmosphereMethod, setAtmosphereMethod] = React.useState('hanging');
  const [styleTags, setStyleTags] = React.useState<string[]>(['日系自然杂志']);
  const [lightTag, setLightTag] = React.useState<string[]>(['随机光线']);
  const [lampTag, setLampTag] = React.useState<string[]>(['随机灯光']);
  const [gridMode, setGridMode] = React.useState('none');
  const [customPrompt, setCustomPrompt] = React.useState('');
  const [detailText, setDetailText] = React.useState('');
  const prompt = buildFlatlayPrompt({
    mode,
    scene,
    ratio,
    view,
    customPrompt,
    detailPrompt: buildGarmentDetailPrompt(detailText),
    effect3d: flatlay3dEffects.find((item) => item.id === effect3d)?.label,
    atmosphereMethod,
    styleTags,
    lightTag: lightTag[0],
    lampTag: lampTag[0],
    gridMode
  });

  const generate = async () => {
    const endpoint = settings.image;
    const endpointError = assertEndpoint(endpoint, '图像模型');
    if (endpointError) return state.setError(endpointError);
    if (images.length === 0) return state.setError('请至少上传一张服装参考图');

    state.setBusy(true);
    state.setError('');
    state.setMessage('正在生成...');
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
      moduleName: '平铺/精修',
      filename: `flatlay_${Date.now()}.png`,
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
    state.setMessage('生成完成');
  };

  return (
    <ModuleShell title="服装平铺/精修" moduleName="平铺/精修" busy={state.busy} error={state.error} message={state.message} onGenerate={generate} prompt={prompt} images={images} logo={logo}>
      <ImagePicker images={images} setImages={setImages} targetModule="平铺摄影" />
      <LogoPicker logo={logo} setLogo={setLogo} />
      <OptionCardGroup
        label="拍摄模式"
        value={mode}
        options={flatlayModes.map((item) => ({
          value: item.id,
          label: item.label,
          desc: item.id === 'retouch'
            ? '上传参考原图，AI直接去褶皱变平整，无需选角度。'
            : item.id === 'flatlay'
              ? '根据参考图生成各角度的平铺照片。'
              : item.id === '3d'
                ? '专业级隐形模特立体展示。'
                : '挂拍或随意平铺摆拍，自动搭配配饰、小物件、光线和背景。'
        }))}
        onChange={setMode}
      />
      {mode === '3d' && (
        <OptionCardGroup
          label="3D展示效果"
          value={effect3d}
          options={flatlay3dEffects.map((item) => ({ value: item.id, label: item.label }))}
          onChange={setEffect3d}
        />
      )}
      {mode === 'atmosphere' && (
        <OptionCardGroup
          label="氛围实拍方式"
          value={atmosphereMethod}
          options={flatlayAtmosphereMethods.map((item) => ({
            value: item.id,
            label: item.label,
            desc: item.id === 'hanging' ? '衣架挂拍服装效果，衣服工整，随机角度，搭配装饰配件。' : '平铺服装拍摄效果，随机角度，搭配陈列小物件。'
          }))}
          onChange={setAtmosphereMethod}
        />
      )}
      {mode !== '3d' && <SelectField label="拍摄视角" value={view} options={flatlayViews} onChange={setView} />}
      <OptionCardGroup label="背景场景" value={scene} options={sceneOptions} onChange={setScene} />
      {mode === 'atmosphere' && (
        <>
          <ChipGroup label="摆拍风格" values={styleTags} options={flatlayStyleOptions} onChange={setStyleTags} multi />
          <ChipGroup label="光线" values={lightTag} options={flatlayLightOptions} onChange={setLightTag} />
          <ChipGroup label="灯光" values={lampTag} options={flatlayLampOptions} onChange={setLampTag} />
        </>
      )}
      <OptionCardGroup label="宫格功能" value={gridMode} options={flatlayGridOptions.map((item) => ({ value: item.id, label: item.label }))} onChange={setGridMode} />
      <SelectField label="比例" value={ratio} options={ratioOptions()} onChange={setRatio} />
      <Field label="细节锁定说明">
        <textarea value={detailText} onChange={(e) => setDetailText(e.target.value)} placeholder="例如：领口保持参考图的柔软包边，裆扣数量、袖口和印花位置不能变化。" />
      </Field>
      <Field label="补充要求"><textarea value={customPrompt} onChange={(e) => setCustomPrompt(e.target.value)} /></Field>
      <PromptTemplatePanel scope="平铺精修" label="平铺细节" value={detailText} onApply={setDetailText} />
      <PromptTemplatePanel scope="平铺精修" label="平铺补充" value={customPrompt} onApply={setCustomPrompt} />
    </ModuleShell>
  );
}
