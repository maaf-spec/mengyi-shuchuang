import React from 'react';
import { Field, SelectField } from '../../components/forms/FormControls';
import { ImagePicker, LogoPicker, ModelProfilePanel, ModuleShell, ratioOptions, runImageGeneration, useGenerateState } from '../../components/module/ModuleKit';
import { retouchModes } from '../../prompts/catalog';
import { buildGarmentDetailPrompt, buildGarmentFitPrompt, buildRetouchStudioPrompt } from '../../prompts/image';
import { useAppStore } from '../../store';
import type { LogoAsset, Ratio, UploadedImage } from '../../types';

export function RetouchModule() {
  const settings = useAppStore((state) => state.settings);
  const addGalleryItem = useAppStore((state) => state.addGalleryItem);
  const state = useGenerateState();
  const [images, setImages] = React.useState<UploadedImage[]>([]);
  const [modelImages, setModelImages] = React.useState<UploadedImage[]>([]);
  const [logo, setLogo] = React.useState<LogoAsset | null>(null);
  const [mode, setMode] = React.useState('polish');
  const [ratio, setRatio] = React.useState<Ratio>('3:4');
  const [modelProfile, setModelProfile] = React.useState('符合参考图人群段的穿着者，保留原图人物特征、真实身材、自然动作和服装穿着关系，成人不瘦身、儿童青少年成套得体');
  const [poseText, setPoseText] = React.useState('');
  const [expressionText, setExpressionText] = React.useState('');
  const [fitText, setFitText] = React.useState('');
  const [detailText, setDetailText] = React.useState('');
  const [customPrompt, setCustomPrompt] = React.useState('');
  const prompt = buildRetouchStudioPrompt({
    mode,
    ratio,
    poseText,
    expressionText,
    modelProfile,
    customPrompt,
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
    moduleName: '修图工作室',
    filenamePrefix: mode === 'grid9' ? 'retouch_grid9' : mode === 'replace' ? 'replace_model' : 'retouch',
    addGalleryItem,
    message: mode === 'replace' ? '正在执行模特换图...' : mode === 'grid9' ? '正在生成九宫格精修...' : '正在执行商业精修...'
  });

  return (
    <ModuleShell title="修图工作室" moduleName="修图工作室" busy={state.busy} error={state.error} message={state.message} onGenerate={generate} prompt={prompt} images={images} modelImages={modelImages} logo={logo}>
      <ImagePicker images={images} setImages={setImages} targetModule="修图工作室" />
      <LogoPicker logo={logo} setLogo={setLogo} />
      <SelectField label="修图模式" value={mode} options={retouchModes} onChange={setMode} />
      <SelectField label="比例" value={ratio} options={ratioOptions()} onChange={setRatio} />
      <ModelProfilePanel modelProfile={modelProfile} setModelProfile={setModelProfile} fitText={fitText} setFitText={setFitText} modelImages={modelImages} setModelImages={setModelImages} modelReferenceTarget="修图工作室-模特参考" />
      <Field label="模特参数"><textarea value={modelProfile} onChange={(e) => setModelProfile(e.target.value)} /></Field>
      <Field label="动作控制"><input value={poseText} onChange={(e) => setPoseText(e.target.value)} placeholder="例如：成人自然站姿、居家放松坐姿、儿童成套站立、青少年慢走动态" /></Field>
      <Field label="表情控制"><input value={expressionText} onChange={(e) => setExpressionText(e.target.value)} placeholder="例如：自然微笑、好奇观察、放松平静" /></Field>
      <Field label="版型穿着控制"><textarea value={fitText} onChange={(e) => setFitText(e.target.value)} placeholder="例如：精修时保留原本宽松量、衣长、袖长、腰头和裆部活动空间，不要修成紧身或成人比例。" /></Field>
      <Field label="服装细节锁定"><textarea value={detailText} onChange={(e) => setDetailText(e.target.value)} placeholder="说明哪些细节必须保持，哪些问题允许修复。" /></Field>
      <Field label="局部/换图/精修要求"><textarea value={customPrompt} onChange={(e) => setCustomPrompt(e.target.value)} /></Field>
    </ModuleShell>
  );
}
