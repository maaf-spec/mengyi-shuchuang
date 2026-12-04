import React from 'react';
import { Field, SelectField } from '../../components/forms/FormControls';
import { ImagePicker, LogoPicker, ModelProfilePanel, ModuleShell, PromptTemplatePanel, ratioOptions, runImageGeneration, useGenerateState } from '../../components/module/ModuleKit';
import { outdoorSceneOptions, outdoorShotModes, realismOptions, shootCombos } from '../../prompts/catalog';
import { buildGarmentDetailPrompt, buildGarmentFitPrompt, buildOutdoorShootPrompt } from '../../prompts/image';
import { useAppStore } from '../../store';
import type { LogoAsset, Ratio, UploadedImage } from '../../types';

export function OutdoorModule() {
  const settings = useAppStore((state) => state.settings);
  const addGalleryItem = useAppStore((state) => state.addGalleryItem);
  const state = useGenerateState();
  const [images, setImages] = React.useState<UploadedImage[]>([]);
  const [modelImages, setModelImages] = React.useState<UploadedImage[]>([]);
  const [logo, setLogo] = React.useState<LogoAsset | null>(null);
  const [mode, setMode] = React.useState('single');
  const [scene, setScene] = React.useState('street');
  const [realism, setRealism] = React.useState('commercial');
  const [ratio, setRatio] = React.useState<Ratio>('3:4');
  const [modelProfile, setModelProfile] = React.useState('按商品人群段匹配的亚洲穿着者，成人真实身材、儿童/青少年成套得体，动作自然，保持服装版型和松量清晰');
  const [fitText, setFitText] = React.useState('');
  const [detailText, setDetailText] = React.useState('');
  const [customPrompt, setCustomPrompt] = React.useState('');
  const [shootCombo, setShootCombo] = React.useState('');
  const shootComboText = shootCombos.find((combo) => combo.id === shootCombo);
  const prompt = buildOutdoorShootPrompt({
    mode,
    scene,
    ratio,
    modelProfile,
    realism,
    customPrompt: [customPrompt, shootComboText ? `拍摄组合：${shootComboText.label} — ${shootComboText.desc}` : ''].filter(Boolean).join('\n'),
    detailPrompt: buildGarmentDetailPrompt(detailText),
    fitPrompt: buildGarmentFitPrompt(fitText)
  });

  const generate = () => runImageGeneration({
    settings,
    state,
    images,
    modelImages,
    logo,
    prompt,
    ratio,
    moduleName: '室外拍摄',
    filenamePrefix: mode === 'grid9' ? 'outdoor_grid9' : 'outdoor',
    addGalleryItem,
    message: mode === 'grid9' ? '正在生成室外九宫格...' : '正在生成室外拍摄...'
  });

  return (
    <ModuleShell title="室外拍摄" moduleName="室外拍摄" busy={state.busy} error={state.error} message={state.message} onGenerate={generate} prompt={prompt} images={images} modelImages={modelImages} logo={logo}>
      <ImagePicker images={images} setImages={setImages} targetModule="室外拍摄" />
      <LogoPicker logo={logo} setLogo={setLogo} />
      <SelectField label="生成模式" value={mode} options={outdoorShotModes} onChange={setMode} />
      <SelectField label="拍摄组合" value={shootCombo} options={[{ value: '', label: '不指定（按场景自动）' }, ...shootCombos.map((combo) => ({ value: combo.id, label: combo.label }))]} onChange={setShootCombo} />
      <SelectField label="户外场景" value={scene} options={outdoorSceneOptions} onChange={setScene} />
      <SelectField label="真人感逻辑" value={realism} options={realismOptions} onChange={setRealism} />
      <SelectField label="比例" value={ratio} options={ratioOptions()} onChange={setRatio} />
      <ModelProfilePanel modelProfile={modelProfile} setModelProfile={setModelProfile} fitText={fitText} setFitText={setFitText} modelImages={modelImages} setModelImages={setModelImages} modelReferenceTarget="室外拍摄-模特参考" />
      <Field label="模特参数"><textarea value={modelProfile} onChange={(e) => setModelProfile(e.target.value)} /></Field>
      <Field label="版型穿着控制"><textarea value={fitText} onChange={(e) => setFitText(e.target.value)} placeholder="例如：户外动作只允许自然轻微摆动，裤长、衣长、腰头和宽松活动量不能变化。" /></Field>
      <Field label="服装细节锁定"><textarea value={detailText} onChange={(e) => setDetailText(e.target.value)} placeholder="例如：保持原图面料光泽、图案大小、口袋位置和衣摆长度。" /></Field>
      <Field label="附加 AI 指令"><textarea value={customPrompt} onChange={(e) => setCustomPrompt(e.target.value)} /></Field>
      <PromptTemplatePanel scope="室外拍摄" label="服装细节锁定" value={detailText} onApply={setDetailText} secondary={{ label: '附加 AI 指令', value: customPrompt, onApply: setCustomPrompt }} />
    </ModuleShell>
  );
}
