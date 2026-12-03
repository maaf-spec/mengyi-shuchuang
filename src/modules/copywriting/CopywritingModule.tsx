import React from 'react';
import { Field, SelectField } from '../../components/forms/FormControls';
import { ImagePicker, LogoPicker, PromptPreview, WorkbenchResultArea, buildLogoContext, buildReferenceImageContext, useGenerateState } from '../../components/module/ModuleKit';
import { assertEndpoint, endpointPayload } from '../../lib/client';
import { saveTextContent } from '../../lib/media';
import { buildCopywritingPrompt, copywritingTasks } from '../../prompts/content';
import { useAppStore } from '../../store';
import type { LogoAsset, UploadedImage } from '../../types';
import { Save, Wand2 } from 'lucide-react';

export function CopywritingModule() {
  const settings = useAppStore((state) => state.settings);
  const addGalleryItem = useAppStore((state) => state.addGalleryItem);
  const state = useGenerateState();
  const [images, setImages] = React.useState<UploadedImage[]>([]);
  const [logo, setLogo] = React.useState<LogoAsset | null>(null);
  const [task, setTask] = React.useState('product_analysis');
  const [platform, setPlatform] = React.useState('淘宝/天猫/小红书');
  const [tone, setTone] = React.useState('专业、准确、有转化力');
  const [customPrompt, setCustomPrompt] = React.useState('');
  const [resultText, setResultText] = React.useState('');
  const prompt = buildCopywritingPrompt({ task, platform, tone, customPrompt });

  const generate = async () => {
    const endpoint = settings.vision;
    const endpointError = assertEndpoint(endpoint, '视觉/文本模型');
    if (endpointError) return state.setError(endpointError);
    if (images.length === 0) return state.setError('请至少上传一张商品、模特或细节参考图');

    state.setBusy(true);
    state.setError('');
    state.setMessage('正在分析商品图并生成文案...');
    const finalPrompt = prompt + buildReferenceImageContext(images) + buildLogoContext(logo);
    const referenceImages = [...images.map((img) => img.dataUrl)];
    if (logo?.dataUrl) referenceImages.push(logo.dataUrl);
    const res = await window.cloudatlas.analyzeImage({
      ...endpointPayload(endpoint),
      prompt: finalPrompt,
      referenceImages,
      images: referenceImages,
      temperature: 0.35
    });
    state.setBusy(false);
    if (!res.success || !res.text?.trim()) return state.setError(res.error || '文案生成失败，接口没有返回文本');
    setResultText(res.text);
    const label = copywritingTasks.find((item) => item.id === task)?.label || '视觉文案';
    addGalleryItem({ type: 'text', moduleName: label, filename: `copywriting_${task}_${Date.now()}.txt`, text: res.text, prompt: finalPrompt });
    state.setMessage(`${label}已生成，并进入右侧资产库`);
  };

  return (
    <div className="workbench">
      <section className="module-card controls">
        <div className="module-title"><h2>视觉文案</h2></div>
        <div className="process-strip" aria-label="业务流程">
          <span><b>01</b> 商品图</span>
          <span><b>02</b> 分析</span>
          <span><b>03</b> 文案</span>
          <span><b>04</b> 入库</span>
        </div>
        <ImagePicker images={images} setImages={setImages} targetModule="文案" />
        <LogoPicker logo={logo} setLogo={setLogo} />
        <SelectField label="文案任务" value={task} options={copywritingTasks} onChange={setTask} />
        <Field label="适用平台"><input value={platform} onChange={(e) => setPlatform(e.target.value)} /></Field>
        <Field label="表达风格"><input value={tone} onChange={(e) => setTone(e.target.value)} /></Field>
        <Field label="补充要求"><textarea value={customPrompt} onChange={(e) => setCustomPrompt(e.target.value)} /></Field>
        <div className="actions">
          <button className="btn primary" type="button" disabled={state.busy} onClick={generate}>
            <Wand2 size={17} /> {state.busy ? '分析中...' : '生成文案'}
          </button>
          <button className="btn" type="button" disabled={!resultText} onClick={() => saveTextContent(resultText, `copywriting_${Date.now()}.txt`)}>
            <Save size={17} /> 保存文本
          </button>
        </div>
        {state.error && <div className="alert error">{state.error}</div>}
        {state.message && <div className="alert ok">{state.message}</div>}
        <details className="prompt-details">
          <summary>查看当前分析指令</summary>
          <PromptPreview prompt={prompt + buildReferenceImageContext(images) + buildLogoContext(logo)} />
        </details>
      </section>
      <WorkbenchResultArea moduleName="服装文案" busy={state.busy} message={state.message} liveText={resultText} />
    </div>
  );
}
