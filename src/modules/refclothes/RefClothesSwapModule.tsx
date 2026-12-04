import React from 'react';
import { Field, SelectField } from '../../components/forms/FormControls';
import type { Option } from '../../components/forms/FormControls';
import { ImagePicker, ModuleShell, ratioOptions, readImageSize, useGenerateState, withImageConstraints } from '../../components/module/ModuleKit';
import { assertEndpoint, endpointPayload, ratioToSize } from '../../lib/client';
import { buildRefClothesSwapPrompt } from '../../prompts/reference';
import { useAppStore } from '../../store';
import type { Ratio, UploadedImage } from '../../types';

export const refStrengthOptions: Option[] = [
  { value: 'light', label: '轻参考：只参考氛围和构图' },
  { value: 'medium', label: '中参考：参考构图、姿势和场景' },
  { value: 'strong', label: '强参考：尽量接近参考图画面逻辑，但不能复制品牌和独有图案' }
];

export const clothesStrictnessOptions: Option[] = [
  { value: 'strict', label: '严格保持我的衣服' },
  { value: 'beautify', label: '允许小幅美化' },
  { value: 'optimize', label: '允许适度商品化优化' }
];

export function RefClothesSwapModule() {
  const state = useGenerateState();
  const [refImages, setRefImages] = React.useState<UploadedImage[]>([]);
  const [productImages, setProductImages] = React.useState<UploadedImage[]>([]);
  const [refStrength, setRefStrength] = React.useState('medium');
  const [clothesStrictness, setClothesStrictness] = React.useState('strict');
  const [ratio, setRatio] = React.useState<Ratio>('3:4');
  const [customPrompt, setCustomPrompt] = React.useState('');

  const prompt = buildRefClothesSwapPrompt({
    refStrength,
    clothesStrictness,
    customPrompt
  });

  const generate = async () => {
    state.setError('');
    state.setMessage('');
    if (refImages.length === 0) {
      state.setError('请先上传爆款参考图');
      return;
    }
    if (productImages.length === 0) {
      state.setError('请先上传我的产品图');
      return;
    }

    const settings = useAppStore.getState().settings;
    const endpoint = settings.image;
    const endpointError = assertEndpoint(endpoint, '图像模型');
    if (endpointError) {
      state.setError(endpointError);
      return;
    }

    state.setBusy(true);
    state.setMessage('正在生成换衣图...');

    try {
      // 合并两类图片：先放爆款参考图，再放产品图
      const allImages = [...refImages, ...productImages];
      const referenceImages = allImages.map(img => img.dataUrl);
      
      const finalPrompt = withImageConstraints(prompt, settings);
      const targetSize = ratioToSize(ratio, settings.imageResolution);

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
      
      if (!res.success || !res.images?.[0]) {
        state.setError(res.error || '生成失败，接口没有返回图片');
        return;
      }

      const size = await readImageSize(res.images[0]).catch(() => null);
      const addGalleryItem = useAppStore.getState().addGalleryItem;
      
      await addGalleryItem({
        type: 'image',
        moduleName: '参考图换衣',
        filename: `refclothes_${Date.now()}.png`,
        dataUrl: res.images[0],
        prompt: finalPrompt,
        width: size?.width,
        height: size?.height,
        targetSize,
        targetResolution: settings.imageResolution,
        sourceImageDataUrl: refImages[0].dataUrl,
        sourceImageFilename: refImages[0].filename,
        sourceImageLabel: '爆款参考图'
      });

      state.setMessage('生成完成，已进入右侧资产库');
    } catch (error) {
      state.setBusy(false);
      state.setError(error instanceof Error ? error.message : '生成失败');
    }
  };

  return (
    <ModuleShell title="参考图换衣" moduleName="参考图换衣" busy={state.busy} error={state.error} message={state.message} onGenerate={generate} prompt={prompt} images={refImages}>
      <Field label="爆款参考图">
        <p style={{ fontSize: '12px', color: '#666', marginBottom: '8px' }}>上传同行爆图，只参考构图、姿势、场景和爆款感觉</p>
        <ImagePicker images={refImages} setImages={setRefImages} targetModule="参考图换衣-参考" />
      </Field>
      <Field label="我的产品图">
        <p style={{ fontSize: '12px', color: '#666', marginBottom: '8px' }}>上传自己的衣服，生成结果必须换成这件衣服</p>
        <ImagePicker images={productImages} setImages={setProductImages} targetModule="参考图换衣-产品" />
      </Field>
      <SelectField label="参考强度" value={refStrength} options={refStrengthOptions} onChange={setRefStrength} />
      <SelectField label="换衣严格度" value={clothesStrictness} options={clothesStrictnessOptions} onChange={setClothesStrictness} />
      <SelectField label="输出画幅" value={ratio} options={ratioOptions()} onChange={setRatio} />
      <Field label="补充要求">
        <textarea
          value={customPrompt}
          onChange={(e) => setCustomPrompt(e.target.value)}
          placeholder="例如：保留参考图的拍摄角度和氛围，但衣服必须换成我的产品，不要复制原图品牌、文字和图案。"
        />
      </Field>
    </ModuleShell>
  );
}
