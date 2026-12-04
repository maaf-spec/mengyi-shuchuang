import React from 'react';
import { Field, SelectField } from '../../components/forms/FormControls';
import { ImagePicker, LogoPicker, ModelProfilePanel, ModuleShell, PromptTemplatePanel, ratioOptions, runImageGeneration, useGenerateState } from '../../components/module/ModuleKit';
import { indoorSceneOptions, indoorShotModes, realismOptions, shootCombos } from '../../prompts/catalog';
import { buildGarmentDetailPrompt, buildGarmentFitPrompt, buildIndoorShootPrompt } from '../../prompts/image';
import { useAppStore } from '../../store';
import type { LogoAsset, Ratio, UploadedImage } from '../../types';

export function IndoorModule() {
  const settings = useAppStore((state) => state.settings);
  const addGalleryItem = useAppStore((state) => state.addGalleryItem);
  const state = useGenerateState();
  const [images, setImages] = React.useState<UploadedImage[]>([]);
  const [modelImages, setModelImages] = React.useState<UploadedImage[]>([]);
  const [logo, setLogo] = React.useState<LogoAsset | null>(null);
  const [mode, setMode] = React.useState('single');
  const [scene, setScene] = React.useState('studio');
  const [realism, setRealism] = React.useState('commercial');
  const [ratio, setRatio] = React.useState<Ratio>('3:4');
  const [modelProfile, setModelProfile] = React.useState('按商品人群段匹配的亚洲穿着者：成人XL-4XL真实身材、松量自然；儿童/青少年成套穿着、得体自然，适合全家基础内衣/家居电商展示');
  const [fitText, setFitText] = React.useState('');
  const [detailText, setDetailText] = React.useState('');
  const [customPrompt, setCustomPrompt] = React.useState('');
  const [shootCombo, setShootCombo] = React.useState('');
  const shootComboText = shootCombos.find((combo) => combo.id === shootCombo);
  const prompt = buildIndoorShootPrompt({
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
    moduleName: '室内实拍',
    filenamePrefix: mode === 'grid9' ? 'indoor_grid9' : 'indoor',
    addGalleryItem,
    message: mode === 'grid9' ? '正在生成室内九宫格...' : '正在生成室内实拍...'
  });

  return (
    <ModuleShell title="室内实拍" moduleName="室内实拍" busy={state.busy} error={state.error} message={state.message} onGenerate={generate} prompt={prompt} images={images} modelImages={modelImages} logo={logo}>
      <ImagePicker images={images} setImages={setImages} targetModule="室内实拍" />
      <LogoPicker logo={logo} setLogo={setLogo} />
      <SelectField label="生成模式" value={mode} options={indoorShotModes} onChange={setMode} />
      <SelectField label="拍摄组合" value={shootCombo} options={[{ value: '', label: '不指定（按场景自动）' }, ...shootCombos.map((combo) => ({ value: combo.id, label: combo.label }))]} onChange={setShootCombo} />
      <SelectField label="室内场景" value={scene} options={indoorSceneOptions} onChange={setScene} />
      <SelectField label="真人感逻辑" value={realism} options={realismOptions} onChange={setRealism} />
      <SelectField label="比例" value={ratio} options={ratioOptions()} onChange={setRatio} />
      <ModelProfilePanel modelProfile={modelProfile} setModelProfile={setModelProfile} fitText={fitText} setFitText={setFitText} modelImages={modelImages} setModelImages={setModelImages} modelReferenceTarget="室内实拍-模特参考" />
      <Field label="模特参数"><textarea value={modelProfile} onChange={(e) => setModelProfile(e.target.value)} /></Field>
      <Field label="版型穿着控制"><textarea value={fitText} onChange={(e) => setFitText(e.target.value)} placeholder="例如：保持服装原有宽松量，领口不勒、腰腹不收紧，衣长裤长和罗纹结构不能变化。" /></Field>
      <Field label="服装细节锁定"><textarea value={detailText} onChange={(e) => setDetailText(e.target.value)} placeholder="例如：领口、袖口、印花位置、扣子和面料纹理必须严格参考上传图。" /></Field>
      <Field label="附加 AI 指令"><textarea value={customPrompt} onChange={(e) => setCustomPrompt(e.target.value)} /></Field>
      <PromptTemplatePanel scope="室内实拍" label="服装细节锁定" value={detailText} onApply={setDetailText} secondary={{ label: '附加 AI 指令', value: customPrompt, onApply: setCustomPrompt }} />
    </ModuleShell>
  );
}

// 参考图换衣模块 - 任务19.1 新增
