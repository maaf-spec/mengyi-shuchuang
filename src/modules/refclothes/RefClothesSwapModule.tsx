import React from 'react';
import { Field, SelectField } from '../../components/forms/FormControls';
import type { Option } from '../../components/forms/FormControls';
import { ImagePicker, ModuleShell, ratioOptions, readImageSize, useGenerateState, withImageConstraints } from '../../components/module/ModuleKit';
import { assertEndpoint, endpointPayload, ratioToSize } from '../../lib/client';
import { buildRefClothesSwapPrompt } from '../../prompts/reference';
import type { RefClothesGenerationMode, RefClothesImageRole } from '../../prompts/reference';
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

export const generationModeOptions: Option[] = [
  { value: 'single', label: '单花色换衣：只使用第1张产品图' },
  { value: 'multi_group', label: '多花色组图：每张产品图各出现1次' },
  { value: 'batch', label: '逐花色批量生成：每个花色生成1张' }
];

interface ProductEntry {
  image: UploadedImage;
  role: RefClothesImageRole;
}

interface GenerateJob {
  entries: ProductEntry[];
  batchItem?: { current: number; total: number };
  filenamePart: string;
}

export function RefClothesSwapModule() {
  const state = useGenerateState();
  const [refImages, setRefImages] = React.useState<UploadedImage[]>([]);
  const [productImages, setProductImages] = React.useState<UploadedImage[]>([]);
  const [generationMode, setGenerationMode] = React.useState<RefClothesGenerationMode>('multi_group');
  const [refStrength, setRefStrength] = React.useState('medium');
  const [clothesStrictness, setClothesStrictness] = React.useState('strict');
  const [ratio, setRatio] = React.useState<Ratio>('3:4');
  const [customPrompt, setCustomPrompt] = React.useState('');

  const referenceRoles: RefClothesImageRole[] = refImages.map((img, i) => ({
    index: i + 1,
    filename: img.filename,
    label: img.referenceLabel,
    note: img.referenceNote
  }));
  const productEntries: ProductEntry[] = productImages.map((img, i) => ({
    image: img,
    role: { index: i + 1, filename: img.filename, label: img.referenceLabel, note: img.referenceNote }
  }));

  const prompt = buildRefClothesSwapPrompt({
    refStrength,
    clothesStrictness,
    customPrompt,
    generationMode,
    referenceImages: referenceRoles,
    productImages: (generationMode === 'single' ? productEntries.slice(0, 1) : productEntries).map((entry) => entry.role)
  });

  const modeSummary =
    generationMode === 'multi_group'
      ? `${productImages.length} 张产品图 = ${productImages.length} 个独立花色；最终组图每个花色各出现 1 次。`
      : generationMode === 'batch'
        ? `将连续生成 ${productImages.length} 张结果，每张只使用一个产品花色。`
        : `只使用第 1 张产品图；其余 ${Math.max(0, productImages.length - 1)} 张本次不参与生成。`;

  const generate = async () => {
    state.setError('');
    state.setMessage('');
    if (refImages.length === 0) {
      state.setError('请先上传 1 张爆款构图参考图');
      return;
    }
    if (productImages.length === 0) {
      state.setError('请先上传我的产品图');
      return;
    }
    if (generationMode === 'multi_group' && productImages.length < 2) {
      state.setError('多花色组图至少需要 2 张独立产品花色图');
      return;
    }

    const settings = useAppStore.getState().settings;
    const endpoint = settings.image;
    const endpointError = assertEndpoint(endpoint, '图像模型');
    if (endpointError) {
      state.setError(endpointError);
      return;
    }

    const jobs: GenerateJob[] =
      generationMode === 'batch'
        ? productEntries.map((entry, i) => ({
            entries: [entry],
            batchItem: { current: i + 1, total: productEntries.length },
            filenamePart: `batch_${String(i + 1).padStart(2, '0')}`
          }))
        : [
            {
              entries: generationMode === 'single' ? productEntries.slice(0, 1) : productEntries,
              filenamePart: generationMode === 'multi_group' ? 'multi_group' : 'single'
            }
          ];

    state.setBusy(true);
    state.setMessage(
      generationMode === 'multi_group'
        ? `正在生成 ${productImages.length} 花色一一对应组图...`
        : generationMode === 'batch'
          ? `准备逐花色生成，共 ${jobs.length} 张...`
          : '正在生成单花色换衣图...'
    );

    const addGalleryItem = useAppStore.getState().addGalleryItem;
    const targetSize = ratioToSize(ratio, settings.imageResolution);
    let completed = 0;

    try {
      for (const job of jobs) {
        if (job.batchItem) {
          state.setMessage(`正在生成花色 ${job.batchItem.current}/${job.batchItem.total}...`);
        }
        const jobPrompt = buildRefClothesSwapPrompt({
          refStrength,
          clothesStrictness,
          customPrompt,
          generationMode,
          referenceImages: referenceRoles,
          productImages: job.entries.map((entry) => entry.role),
          batchItem: job.batchItem
        });
        const finalPrompt = withImageConstraints(jobPrompt, settings);
        // 输入图片顺序与 IMAGE ROLE MAP 一致：先 R（爆款参考图），后 P（产品图）
        const referenceImageUrls = [...refImages.map((img) => img.dataUrl), ...job.entries.map((entry) => entry.image.dataUrl)];

        const res = await window.cloudatlas.generateImage({
          ...endpointPayload(endpoint),
          prompt: finalPrompt,
          referenceImages: referenceImageUrls,
          aspectRatio: ratio,
          size: targetSize,
          resolution: settings.imageResolution,
          thinkingMode: settings.thinkingMode
        });

        if (!res.success || !res.images?.[0]) {
          throw new Error(res.error || '生成失败，接口没有返回图片');
        }

        const size = await readImageSize(res.images[0]).catch(() => null);
        await addGalleryItem({
          type: 'image',
          moduleName: '参考图换衣',
          filename: `refclothes_${job.filenamePart}_${Date.now()}.png`,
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
        completed += 1;
      }
      state.setMessage(jobs.length > 1 ? `生成完成，共 ${completed} 张，已进入右侧资产库` : '生成完成，已进入右侧资产库');
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : '生成失败';
      state.setError(completed > 0 ? `已完成 ${completed}/${jobs.length} 张，后续生成失败：${errorMessage}` : errorMessage);
    } finally {
      state.setBusy(false);
    }
  };

  return (
    <ModuleShell title="参考图换衣" moduleName="参考图换衣" busy={state.busy} error={state.error} message={state.message} onGenerate={generate} prompt={prompt} images={refImages}>
      <Field label="爆款构图参考图">
        <p style={{ fontSize: '12px', color: '#666', marginBottom: '8px' }}>只上传 1 张；仅参考商品数量、摆放位置、场景、光影和氛围，不复制原图花色。</p>
        <ImagePicker images={refImages} setImages={setRefImages} max={1} label="上传构图参考图" targetModule="参考图换衣-参考" />
      </Field>
      <SelectField label="生成方式" value={generationMode} options={generationModeOptions} onChange={(value) => setGenerationMode(value as RefClothesGenerationMode)} />
      <Field label="我的产品图">
        <p style={{ fontSize: '12px', color: '#666', marginBottom: '8px' }}>多花色模式下，每张图代表一个独立花色；显示顺序即产品 P1、P2、P3……</p>
        <ImagePicker images={productImages} setImages={setProductImages} max={8} label="上传产品花色图" targetModule="参考图换衣-产品" kind="colorway" />
      </Field>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          padding: '8px 10px',
          marginBottom: '12px',
          borderRadius: '8px',
          background: '#f4f1ea',
          fontSize: '12px',
          color: '#555'
        }}
      >
        <strong style={{ color: '#333', whiteSpace: 'nowrap' }}>{generationMode === 'multi_group' ? '一一替换' : generationMode === 'batch' ? '逐张生成' : '只用首张'}</strong>
        <span>{modeSummary}</span>
      </div>
      <SelectField label="参考强度" value={refStrength} options={refStrengthOptions} onChange={setRefStrength} />
      <SelectField label="换衣严格度" value={clothesStrictness} options={clothesStrictnessOptions} onChange={setClothesStrictness} />
      <SelectField label="输出画幅" value={ratio} options={ratioOptions()} onChange={setRatio} />
      <Field label="补充要求">
        <textarea
          value={customPrompt}
          onChange={(e) => setCustomPrompt(e.target.value)}
          placeholder="例如：保留参考图的四件组合构图；产品 P1-P4 各出现一次，不得重复、融合或遗漏。"
        />
      </Field>
    </ModuleShell>
  );
}
