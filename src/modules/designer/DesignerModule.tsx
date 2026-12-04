import React from 'react';
import { useAppStore } from '../../store';
import type { LogoAsset, Ratio, UploadedImage } from '../../types';
import { assertEndpoint, endpointPayload, ratioToSize } from '../../lib/client';
import { Field, OptionCardGroup, SelectField } from '../../components/forms/FormControls';
import { SizeChartEditor } from '../../components/SizeChartEditor';
import {
  ImagePicker,
  LogoPicker,
  ModelProfilePanel,
  ModuleShell,
  buildLogoContext,
  buildModelReferenceContext,
  buildReferenceImageContext,
  buildSizeChartContext,
  ratioOptions,
  readImageSize,
  useGenerateState,
  withImageConstraints
} from '../../components/module/ModuleKit';
import {
  buildDesigner2Prompt,
  buildDesignerPrompt,
  buildGarmentDetailPrompt,
  buildGarmentFitPrompt
} from '../../prompts/image';
import { designer2PatternVariants, designer2Styles, designerTasks } from '../../prompts/catalog';

type DesignerMode = 'extend' | 'custom';

const batchCountOptions = [
  { value: '1', label: '1 张' },
  { value: '4', label: '4 张' },
  { value: '9', label: '9 张' }
];

function getBatchVariationPrompt(index: number, total: number): string {
  if (total === 1) return '';
  const variations = [
    '保持基础方案，偏稳妥商业款',
    '强调版型变化',
    '强调细节变化',
    '强调配色变化',
    '强调面料变化',
    '强调图案/装饰变化',
    '强调系列感',
    '强调高级感',
    '强调爆款视觉'
  ];
  const variation = variations[index] || variations[index % variations.length];
  return `\n\n[本次生成重点] ${variation}。注意：不要改变品类，不要改变用户上传参考图里的核心衣服结构，不要乱加 Logo，Logo 仍按现有 Logo 规则处理。`;
}

// 设计师（合并版）：原「设计师」的任务延展与原「设计师2」的定制设计共用一个入口。
// - extend 任务延展：爆款延展/系列/灵感/搭配/线稿/面料/辅料/印花提取/四方连续/制版图 + 模特档案 + 版型/细节锁定
// - custom 定制设计：相似度/款式（含自定义）/面料/克重/图案变体（含自定义图案）精细控制
// 两套表单状态并为一套组件状态（images/logo/尺码表/比例/数量/补充要求共享），老数据不迁移。
export function DesignerModule() {
  const settings = useAppStore((state) => state.settings);
  const addGalleryItem = useAppStore((state) => state.addGalleryItem);
  const skuProfiles = useAppStore((state) => state.skuProfiles);
  const sizeColumns = useAppStore((state) => state.sizeColumns);
  const sizeRows = useAppStore((state) => state.sizeRows);
  const updateSizeColumns = useAppStore((state) => state.updateSizeColumns);
  const updateSizeRows = useAppStore((state) => state.updateSizeRows);
  const state = useGenerateState();
  const [mode, setMode] = React.useState<DesignerMode>('extend');
  const [images, setImages] = React.useState<UploadedImage[]>([]);
  const [modelImages, setModelImages] = React.useState<UploadedImage[]>([]);
  const [logo, setLogo] = React.useState<LogoAsset | null>(null);
  const [ratio, setRatio] = React.useState<Ratio>('1:1');
  const [batchCount, setBatchCount] = React.useState('1');
  const [customPrompt, setCustomPrompt] = React.useState('');
  // extend（原设计师）
  const [task, setTask] = React.useState('expand');
  const [category, setCategory] = React.useState('秋衣秋裤套装');
  const [modelProfile, setModelProfile] = React.useState('符合目标人群段与尺码的穿着者，成人XL-4XL真实身材，动作自然，展示基础内衣/家居服的舒适松量和真实穿着效果');
  const [fitText, setFitText] = React.useState('');
  const [detailText, setDetailText] = React.useState('');
  // custom（原设计师2）
  const [similarity, setSimilarity] = React.useState('85');
  const [style, setStyle] = React.useState('thermal_set');
  const [customStyle, setCustomStyle] = React.useState('');
  const [fabric, setFabric] = React.useState('');
  const [fabricWeight, setFabricWeight] = React.useState('');
  const [skuRefId, setSkuRefId] = React.useState('');
  const applySkuProfile = (id: string) => {
    setSkuRefId(id);
    const profile = skuProfiles.find((item) => item.id === id);
    if (!profile) return;
    if (profile.fabric) setFabric(profile.fabric);
    if (profile.fabricWeightValue) setFabricWeight(profile.fabricWeightValue);
  };
  const [patternVariant, setPatternVariant] = React.useState('no_pattern');
  const [customPattern, setCustomPattern] = React.useState('');

  // 模特参考图仅对延展设计的模特类任务生效（爆款延续/系列/灵感/穿搭），与 rar 版条件传递一致
  const modelRelevant = mode === 'extend' && (task === 'expand' || task === 'series' || task === 'inspiration' || task === 'styling');
  const effectiveModelImages = modelRelevant ? modelImages : undefined;

  const sizeChartContext = buildSizeChartContext(sizeColumns, sizeRows);
  const prompt = mode === 'extend'
    ? buildDesignerPrompt({
        task,
        ratio,
        category,
        modelProfile,
        customPrompt,
        detailPrompt: buildGarmentDetailPrompt(detailText),
        fitPrompt: buildGarmentFitPrompt(fitText)
      }) + sizeChartContext
    : buildDesigner2Prompt({
        ratio,
        similarity,
        style,
        customStyle,
        fabric,
        fabricWeight,
        patternVariant,
        customPattern,
        customPrompt
      }) + sizeChartContext;

  const generate = async () => {
    const endpoint = settings.image;
    const endpointError = assertEndpoint(endpoint, '图像模型');
    if (endpointError) return state.setError(endpointError);
    if (images.length === 0) return state.setError('请上传 1-10 张参考图');

    state.setBusy(true);
    state.setError('');

    const isExtract = mode === 'extend' && (task === 'extract4way' || task === 'extract11');
    const outputRatio: Ratio = isExtract ? '1:1' : ratio;
    const call = mode === 'extend' && task === 'extract11' ? window.cloudatlas.editImage : window.cloudatlas.generateImage;
    const targetSize = ratioToSize(outputRatio, settings.imageResolution);
    const referenceImages = [...images.map((img) => img.dataUrl), ...(effectiveModelImages || []).map((img) => img.dataUrl)];
    if (logo?.dataUrl) referenceImages.push(logo.dataUrl);

    let successCount = 0;
    const total = parseInt(batchCount, 10);

    for (let i = 0; i < total; i++) {
      state.setMessage(`正在生成 ${i + 1}/${total}...`);
      const variationPrompt = getBatchVariationPrompt(i, total);
      const finalPrompt = withImageConstraints(prompt + variationPrompt + buildReferenceImageContext(images) + (effectiveModelImages !== undefined ? buildModelReferenceContext(effectiveModelImages) : '') + buildLogoContext(logo) + sizeChartContext, settings);
      try {
        const res = await call({
          ...endpointPayload(endpoint),
          prompt: finalPrompt,
          imageData: images[0]?.dataUrl,
          referenceImages,
          aspectRatio: outputRatio,
          size: targetSize,
          resolution: settings.imageResolution,
          thinkingMode: mode === 'extend' && task === 'extract11' ? 'High' : settings.thinkingMode,
          background: 'opaque',
          outputFormat: 'png'
        });
        if (!res.success || !res.images?.[0]) {
          throw new Error(res.error || '生成失败，接口没有返回图片');
        }
        const size = await readImageSize(res.images[0]).catch(() => null);
        const batchSuffix = total > 1 ? `_batch_${String(i + 1).padStart(2, '0')}` : '';
        const filename = mode === 'extend'
          ? `designer_${task}${batchSuffix}_${Date.now()}.png`
          : `designer2_${style}${batchSuffix}_${Date.now()}.png`;
        await addGalleryItem({
          type: 'image',
          moduleName: '设计师',
          filename,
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
        successCount++;
      } catch (error) {
        state.setBusy(false);
        if (successCount > 0) {
          state.setError(`已完成 ${successCount} 张，第 ${i + 1} 张失败：${error instanceof Error ? error.message : String(error)}`);
        } else {
          state.setError(error instanceof Error ? error.message : String(error));
        }
        return;
      }
    }

    state.setBusy(false);
    state.setMessage(`批量生成完成，共 ${successCount} 张`);
  };

  return (
    <ModuleShell title="设计师" moduleName="设计师" busy={state.busy} error={state.error} message={state.message} onGenerate={generate} prompt={prompt} images={images} modelImages={effectiveModelImages} logo={logo}>
      <ImagePicker images={images} setImages={setImages} targetModule="设计师" />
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
      <OptionCardGroup
        label="设计方式"
        value={mode}
        options={[
          { value: 'extend' as DesignerMode, label: '延展设计', desc: '爆款延展、系列设计、灵感、搭配、线稿、面料/辅料应用、印花提取、四方连续、制版图' },
          { value: 'custom' as DesignerMode, label: '定制设计', desc: '按相似度、款式、面料与克重、图案变体精细控制一款基础内衣/家居款式' }
        ]}
        onChange={setMode}
      />
      {mode === 'extend' && (
        <>
          <SelectField label="任务" value={task} options={designerTasks} onChange={setTask} />
          <Field label="品类"><input value={category} onChange={(e) => setCategory(e.target.value)} /></Field>
          <ModelProfilePanel modelProfile={modelProfile} setModelProfile={setModelProfile} fitText={fitText} setFitText={setFitText} modelImages={modelImages} setModelImages={setModelImages} modelReferenceTarget="设计师-模特参考" />
          <Field label="模特参数"><textarea value={modelProfile} onChange={(e) => setModelProfile(e.target.value)} placeholder="仅对爆款延续、系列、灵感、搭配类任务生效；线稿/印花/制版图不会强行加入模特。" /></Field>
          <Field label="版型控制"><textarea value={fitText} onChange={(e) => setFitText(e.target.value)} placeholder="例如：延续原款廓形和松量，衣长、袖长、腰头与领口罗纹不变，只允许领口/袖口轻微变化。" /></Field>
          <Field label="设计细节锁定"><textarea value={detailText} onChange={(e) => setDetailText(e.target.value)} placeholder="例如：保留原款门襟、裆扣数量、印花位置和面料纹理，不新增尖锐或易脱落的小辅料。" /></Field>
        </>
      )}
      {mode === 'custom' && (
        <>
          {skuProfiles.length > 0 && (
            <SelectField
              label="从SKU档案带入（可选）"
              value={skuRefId}
              options={[{ value: '', label: '不带入（手动填写）' }, ...skuProfiles.map((profile) => ({ value: profile.id, label: `${profile.sku} / ${profile.productName}` }))]}
              onChange={applySkuProfile}
            />
          )}
          <Field label="相似度 (%)"><input value={similarity} onChange={(e) => setSimilarity(e.target.value)} placeholder="输入相似度百分比，如：85" /></Field>
          <SelectField label="款式" value={style} options={designer2Styles} onChange={setStyle} />
          {style === 'custom' && <Field label="自定义款式"><input value={customStyle} onChange={(e) => setCustomStyle(e.target.value)} placeholder="描述自定义款式，如：德绒圆领保暖套装" /></Field>}
          <Field label="面料"><input value={fabric} onChange={(e) => setFabric(e.target.value)} placeholder="例如：纯棉、精梳棉、莫代尔、德绒、加绒" /></Field>
          <Field label="面料克重 (g/m²)"><input value={fabricWeight} onChange={(e) => setFabricWeight(e.target.value)} placeholder="按商品实际克重填写" /></Field>
          <SelectField label="图案变体" value={patternVariant} options={designer2PatternVariants} onChange={setPatternVariant} />
          {patternVariant === 'custom_pattern' && <Field label="自定义图案"><input value={customPattern} onChange={(e) => setCustomPattern(e.target.value)} placeholder="描述自定义图案，如：小面积字母印花" /></Field>}
        </>
      )}
      <SelectField label="比例" value={ratio} options={ratioOptions()} onChange={setRatio} />
      <SelectField label="生成数量" value={batchCount} options={batchCountOptions} onChange={setBatchCount} />
      <Field label="补充要求"><textarea value={customPrompt} onChange={(e) => setCustomPrompt(e.target.value)} /></Field>
    </ModuleShell>
  );
}
