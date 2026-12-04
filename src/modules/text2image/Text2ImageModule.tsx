import React from 'react';
import { useAppStore } from '../../store';
import type { GalleryItem, Ratio } from '../../types';
import type { ModuleId } from '../../app/moduleRegistry';
import { assertEndpoint, endpointPayload, ratioToSize } from '../../lib/client';
import { Field, SelectField } from '../../components/forms/FormControls';
import { ModuleShell, PromptTemplatePanel, ratioOptions, readImageSize, useGenerateState, withImageConstraints } from '../../components/module/ModuleKit';
import {
  buildText2ImagePrompt,
  fabricOptions,
  fabricWeightTiers,
  familyClothingCategories,
  text2imgBatchVariations,
  text2imgPresentations,
  text2imgScenes,
  text2imgSegments,
  text2imgTemplates
} from '../../prompts/text2image';

const batchCountOptions = [
  { value: '1', label: '1 张' },
  { value: '4', label: '4 张' },
  { value: '9', label: '9 张' }
];

const categoryOptions = [
  ...familyClothingCategories.map((item) => ({ value: item.label, label: item.label })),
  { value: '单保暖裤', label: '单保暖裤' }
];

// 文生图：纯文本生图入口，零图片输入。与「参考图换衣」的边界：
// 文生图 = 无图起图（概念/氛围/陈列/打样）；参考图换衣 = 双图必填（产品图为真源）。
// 生成调用复用现有 window.cloudatlas.generateImage（主进程已支持无参考图纯文本生图），不新增 IPC。
export function Text2ImageModule(props: { onSelectModule?: (id: ModuleId) => void }) {
  const settings = useAppStore((state) => state.settings);
  const addGalleryItem = useAppStore((state) => state.addGalleryItem);
  const gallery = useAppStore((state) => state.gallery);
  const skuProfiles = useAppStore((state) => state.skuProfiles);
  const sendAssetToModule = useAppStore((state) => state.sendAssetToModule);
  const state = useGenerateState();
  const [promptText, setPromptText] = React.useState('');
  const [templateId, setTemplateId] = React.useState('thermal_flatlay');
  const [category, setCategory] = React.useState('秋衣秋裤套装');
  const [segment, setSegment] = React.useState('female_young');
  const [color, setColor] = React.useState('');
  const [fabric, setFabric] = React.useState('');
  const [fabricWeightTier, setFabricWeightTier] = React.useState('');
  const [fabricWeightValue, setFabricWeightValue] = React.useState('');
  const [skuRefId, setSkuRefId] = React.useState('');
  const applySkuProfile = (id: string) => {
    setSkuRefId(id);
    const profile = skuProfiles.find((item) => item.id === id);
    if (!profile) return;
    if (profile.fabric && (fabricOptions as readonly string[]).includes(profile.fabric)) setFabric(profile.fabric);
    if (profile.fabricWeightTier) setFabricWeightTier(profile.fabricWeightTier);
    if (profile.fabricWeightValue) setFabricWeightValue(profile.fabricWeightValue);
  };
  const [presentation, setPresentation] = React.useState('flatlay');
  const [scene, setScene] = React.useState('living_room');
  const [ratio, setRatio] = React.useState<Ratio>('1:1');
  const [batchCount, setBatchCount] = React.useState('1');
  const [extraPrompt, setExtraPrompt] = React.useState('');

  const template = text2imgTemplates.find((item) => item.id === templateId);
  const prompt = buildText2ImagePrompt({
    templateId,
    promptText,
    category,
    segment,
    color,
    fabric,
    fabricWeightTier,
    fabricWeightValue,
    presentation,
    scene,
    extraPrompt,
    ratio
  });

  const latestOwn = React.useMemo(
    () => gallery.find((item) => item.moduleName === '文生图' && item.type === 'image' && item.dataUrl) || null,
    [gallery]
  );

  const applyTemplate = (id: string) => {
    setTemplateId(id);
    const next = text2imgTemplates.find((item) => item.id === id);
    if (next) {
      setCategory(next.category);
      setPresentation(next.presentation);
    }
  };

  const generate = async () => {
    const endpoint = settings.image;
    const endpointError = assertEndpoint(endpoint, '图像模型');
    if (endpointError) return state.setError(endpointError);
    if (templateId === 'free' && !promptText.trim()) return state.setError('自由创作模式下请先填写文字描述');

    state.setBusy(true);
    state.setError('');
    const targetSize = ratioToSize(ratio, settings.imageResolution);
    const total = parseInt(batchCount, 10);
    let successCount = 0;

    for (let i = 0; i < total; i++) {
      state.setMessage(`正在生成 ${i + 1}/${total}...`);
      const variation = total > 1 ? `\n\n[本次画面变体] ${text2imgBatchVariations[i % text2imgBatchVariations.length]}。只变画面构图/景别/陈列，不改变品类、颜色与面料描述。` : '';
      const finalPrompt = withImageConstraints(prompt + variation, settings);
      try {
        const baseParams = {
          ...endpointPayload(endpoint),
          prompt: finalPrompt,
          aspectRatio: ratio,
          size: targetSize,
          resolution: settings.imageResolution,
          thinkingMode: settings.thinkingMode,
          background: 'opaque',
          outputFormat: 'png'
        };
        let res = await window.cloudatlas.generateImage({ ...baseParams });
        // 兜底：muse 系模型无参考图时会落到 /images/generations 端点，该端点是否出图未验证；
        // 若失败且模型名含 muse，强制走 chat/completions 通道重试一次（参数主进程已支持）。
        if ((!res.success || !res.images?.[0]) && /muse/i.test(endpoint.model)) {
          res = await window.cloudatlas.generateImage({ ...baseParams, forceChatCompletions: true });
        }
        if (!res.success || !res.images?.[0]) {
          throw new Error(res.error || '生成失败，接口没有返回图片');
        }
        const size = await readImageSize(res.images[0]).catch(() => null);
        const batchSuffix = total > 1 ? `_batch_${String(i + 1).padStart(2, '0')}` : '';
        await addGalleryItem({
          type: 'image',
          moduleName: '文生图',
          filename: `text2img_${templateId}${batchSuffix}_${Date.now()}.png`,
          dataUrl: res.images[0],
          prompt: finalPrompt,
          width: size?.width,
          height: size?.height,
          targetSize,
          targetResolution: settings.imageResolution,
          sourceImageLabel: '纯文本生成'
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
    state.setMessage(`生成完成，共 ${successCount} 张，已进入右侧资产库`);
  };

  const sendLatest = (targetModule: string, moduleId: ModuleId) => {
    if (!latestOwn) return;
    sendAssetToModule(targetModule, latestOwn as GalleryItem);
    props.onSelectModule?.(moduleId);
  };

  return (
    <ModuleShell title="文生图" moduleName="文生图" busy={state.busy} error={state.error} message={state.message} onGenerate={generate} prompt={prompt}>
      <div className="alert ok">纯文本生图：本模块不需要上传任何图片。生成图由文字描述而来，与实物可能有差异，适合概念图、氛围图、陈列图和打样参考；正式上架图请用产品图走平铺摄影或参考图换衣。</div>
      <SelectField
        label="品类模板"
        value={templateId}
        options={[{ value: 'free', label: '自由创作（只用文字描述）' }, ...text2imgTemplates.map((item) => ({ value: item.id, label: item.label }))]}
        onChange={applyTemplate}
      />
      <Field label="文字描述"><textarea value={promptText} onChange={(e) => setPromptText(e.target.value)} placeholder="用文字描述你想要的画面，例如：一套麻灰色德绒保暖套装，领口和袖口罗纹清晰，厚度适合深冬。" rows={4} /></Field>
      <SelectField label="品类" value={category} options={categoryOptions} onChange={setCategory} />
      <SelectField label="呈现形式" value={presentation} options={text2imgPresentations.map((item) => ({ value: item.id, label: item.label }))} onChange={setPresentation} />
      {(presentation === 'worn' || presentation === 'scene') && (
        <>
          <SelectField label="人群段" value={segment} options={text2imgSegments.map((item) => ({ value: item.id, label: item.label }))} onChange={setSegment} />
          <SelectField label="场景" value={scene} options={text2imgScenes.map((item) => ({ value: item.id, label: item.label }))} onChange={setScene} />
        </>
      )}
      <Field label="颜色"><input value={color} onChange={(e) => setColor(e.target.value)} placeholder="纯色优先，例如：藏青、麻灰、米白（将按零偏色锁定）" /></Field>
      {skuProfiles.length > 0 && (
        <SelectField
          label="从SKU档案带入（可选）"
          value={skuRefId}
          options={[{ value: '', label: '不带入（手动填写）' }, ...skuProfiles.map((profile) => ({ value: profile.id, label: `${profile.sku} / ${profile.productName}` }))]}
          onChange={applySkuProfile}
        />
      )}
      <SelectField
        label="面料"
        value={fabric}
        options={[{ value: '', label: '不指定' }, ...fabricOptions.map((item) => ({ value: item, label: item }))]}
        onChange={setFabric}
      />
      <SelectField
        label="克重档"
        value={fabricWeightTier}
        options={[{ value: '', label: '不指定' }, ...fabricWeightTiers.map((item) => ({ value: item.id, label: item.label }))]}
        onChange={setFabricWeightTier}
      />
      <Field label="实际克重 (g/m²)"><input value={fabricWeightValue} onChange={(e) => setFabricWeightValue(e.target.value)} placeholder="按商品实际克重填写，不填则不写具体数值" /></Field>
      <SelectField label="比例" value={ratio} options={ratioOptions()} onChange={setRatio} />
      <SelectField label="生成数量" value={batchCount} options={batchCountOptions} onChange={setBatchCount} />
      <div className="section-note">分辨率使用全局设置（当前 {settings.imageResolution}），在「设置」里调整。</div>
      <Field label="补充要求"><textarea value={extraPrompt} onChange={(e) => setExtraPrompt(e.target.value)} /></Field>
      <PromptTemplatePanel scope="文生图" label="文生图补充" value={extraPrompt} onApply={setExtraPrompt} />
      {template && <div className="section-note">当前模板：{template.label}</div>}
      <div className="size-chart-section">
        <details>
          <summary>生成后送往下游（用最新一张结果图）</summary>
          <div className="upload-actions">
            <button className="btn" type="button" disabled={!latestOwn} onClick={() => sendLatest('详情页产品图', 'detail')}>送详情页</button>
            <button className="btn" type="button" disabled={!latestOwn} onClick={() => sendLatest('短视频', 'video')}>送短视频</button>
            <button className="btn" type="button" disabled={!latestOwn} onClick={() => sendLatest('修图工作室', 'retouch')}>送修图工作室</button>
          </div>
          <div className="section-note">也可以在右侧资产库对任意结果图点「用于」送往平铺、室内、室外、海报、设计师等模块。</div>
        </details>
      </div>
    </ModuleShell>
  );
}
