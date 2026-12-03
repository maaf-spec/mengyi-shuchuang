import React from 'react';
import { Field, SelectField } from '../../components/forms/FormControls';
import { ImagePicker, LogoPicker, PromptPreview, WorkbenchResultArea, buildLogoContext, buildReferenceImageContext, runTextAnalysis, useGenerateState, withImageConstraints } from '../../components/module/ModuleKit';
import { assertEndpoint, endpointPayload, ratioToSize } from '../../lib/client';
import { saveTextContent } from '../../lib/media';
import { buildPlanningPresetDeckBrief, buildPlanningPresetSlidePrompt, buildPlanningPrompt, planningPresets, planningTasks } from '../../prompts/content';
import { useAppStore } from '../../store';
import type { LogoAsset, UploadedImage } from '../../types';
import { ImagePlus, LayoutDashboard, Save, Wand2 } from 'lucide-react';

export function PlanningBrainModule() {
  const settings = useAppStore((state) => state.settings);
  const addGalleryItem = useAppStore((state) => state.addGalleryItem);
  const state = useGenerateState();
  const [images, setImages] = React.useState<UploadedImage[]>([]);
  const [logo, setLogo] = React.useState<LogoAsset | null>(null);
  const [task, setTask] = React.useState('campaign_plan');
  const [brandPositioning, setBrandPositioning] = React.useState('中端服装品牌/电商店铺');
  const [season, setSeason] = React.useState('当前上新周期');
  const [budget, setBudget] = React.useState('轻量拍摄与快速上新预算');
  const [customPrompt, setCustomPrompt] = React.useState('');
  const [presetId, setPresetId] = React.useState(planningPresets[0].id);
  const [screenNumber, setScreenNumber] = React.useState('1');
  const [resultText, setResultText] = React.useState('');
  const selectedPreset = planningPresets.find((preset) => preset.id === presetId) || planningPresets[0];
  const screenIndex = Math.max(0, Math.min(selectedPreset.screens.length - 1, Number(screenNumber) - 1 || 0));
  const selectedScreen = selectedPreset.screens[screenIndex] || selectedPreset.screens[0];
  const baseArgs = { brandPositioning, season, budget, customPrompt };
  const textPrompt = [
    buildPlanningPrompt({ task, ...baseArgs }),
    buildPlanningPresetDeckBrief({ presetId, ...baseArgs })
  ].join('\n\n--- 本地企划预设说明 ---\n');
  const slidePrompt = buildPlanningPresetSlidePrompt({ presetId, screenIndex, ...baseArgs });
  const prompt = `${textPrompt}\n\n--- 当前企划页生图指令 ---\n${slidePrompt}`;

  const generateTextPlan = () => runTextAnalysis({
    settings,
    state,
    images,
    logo,
    prompt: textPrompt,
    moduleName: '企划大脑',
    filenamePrefix: 'planning_brain',
    addGalleryItem,
    setResultText,
    requireImages: false,
    message: '正在生成企划方案...'
  });

  const generateSlides = async (indexes: number[]) => {
    const endpoint = settings.image;
    const endpointError = assertEndpoint(endpoint, '图像模型');
    if (endpointError) {
      state.setError(endpointError);
      return;
    }

    state.setBusy(true);
    state.setError('');
    for (let index = 0; index < indexes.length; index += 1) {
      const pageIndex = indexes[index];
      const screen = selectedPreset.screens[pageIndex] || selectedPreset.screens[0];
      const pagePrompt = buildPlanningPresetSlidePrompt({ presetId, screenIndex: pageIndex, ...baseArgs });
      const finalPrompt = withImageConstraints(pagePrompt + buildReferenceImageContext(images) + buildLogoContext(logo), settings);
      state.setMessage(`正在生成企划页 ${index + 1}/${indexes.length}：${screen.label}`);
      const referenceImages = [...images.map((img) => img.dataUrl)];
      if (logo?.dataUrl) referenceImages.push(logo.dataUrl);
      const res = await window.cloudatlas.generateImage({
        ...endpointPayload(endpoint),
        prompt: finalPrompt,
        referenceImages,
        aspectRatio: '16:9',
        size: ratioToSize('16:9', settings.imageResolution),
        resolution: settings.imageResolution,
        thinkingMode: settings.thinkingMode
      });
      if (!res.success || !res.images?.[0]) {
        state.setBusy(false);
        state.setError(res.error || `第 ${screen.index} 页生成失败`);
        return;
      }
      await addGalleryItem({
        type: 'image',
        moduleName: `企划大脑 / ${selectedPreset.name}`,
        filename: `planning_${selectedPreset.id}_${String(screen.index).padStart(2, '0')}_${Date.now()}.png`,
        dataUrl: res.images[0],
        prompt: finalPrompt,
        targetSize: ratioToSize('16:9', settings.imageResolution),
        targetResolution: settings.imageResolution,
        sourceImageDataUrl: images[0]?.dataUrl,
        sourceImageFilename: images[0]?.filename,
        sourceImageLabel: '原始参考图'
      });
    }
    state.setBusy(false);
    state.setMessage(indexes.length > 1 ? '企划页批量生成完成，已进入右侧资产库' : '企划页生成完成，已进入右侧资产库');
  };

  return (
    <div className="workbench">
      <section className="module-card controls">
        <div className="module-title"><h2>企划大脑</h2></div>
        <div className="process-strip" aria-label="业务流程">
          <span><b>01</b> 参考素材</span>
          <span><b>02</b> 本地预设</span>
          <span><b>03</b> 企划页</span>
          <span><b>04</b> 入库</span>
        </div>
        <ImagePicker images={images} setImages={setImages} targetModule="企划大脑" />
        <LogoPicker logo={logo} setLogo={setLogo} />
        <SelectField label="企划任务" value={task} options={planningTasks} onChange={setTask} />
        <SelectField
          label="本地企划预设"
          value={presetId}
          options={planningPresets.map((preset) => ({ value: preset.id, label: `${preset.name} · ${preset.screenCount}页` }))}
          onChange={(value) => {
            setPresetId(value);
            setScreenNumber('1');
          }}
        />
        <pre className="status-box">
          {[
            `整体风格：${selectedPreset.overallStyle}`,
            `适用品类：${selectedPreset.suitableCategories}`,
            `色彩系统：${selectedPreset.colorPalette}`,
            `参考素材：${selectedPreset.suggestedRefInfo}`,
            `当前页面：${selectedScreen.index}. ${selectedScreen.label}`,
            `页面结构：${selectedScreen.layout}`
          ].join('\n')}
        </pre>
        <SelectField
          label="企划页"
          value={String(selectedScreen.index)}
          options={selectedPreset.screens.map((screen) => ({ value: String(screen.index), label: `${screen.index}. ${screen.label}` }))}
          onChange={setScreenNumber}
        />
        <Field label="品牌/店铺定位"><input value={brandPositioning} onChange={(event) => setBrandPositioning(event.target.value)} /></Field>
        <Field label="季节/周期"><input value={season} onChange={(event) => setSeason(event.target.value)} /></Field>
        <Field label="资源约束"><input value={budget} onChange={(event) => setBudget(event.target.value)} /></Field>
        <Field label="业务背景"><textarea value={customPrompt} onChange={(event) => setCustomPrompt(event.target.value)} /></Field>
        <div className="actions">
          <button className="btn primary" type="button" disabled={state.busy} onClick={generateTextPlan}>
            <Wand2 size={17} /> {state.busy ? '生成中...' : '生成企划说明'}
          </button>
          <button className="btn" type="button" disabled={state.busy} onClick={() => void generateSlides([screenIndex])}>
            <ImagePlus size={17} /> 生成当前企划页
          </button>
          <button className="btn" type="button" disabled={state.busy} onClick={() => void generateSlides(selectedPreset.screens.map((_, index) => index))}>
            <LayoutDashboard size={17} /> 批量生成全套
          </button>
          <button className="btn" type="button" disabled={!resultText} onClick={() => saveTextContent(resultText, `planning_brain_${Date.now()}.txt`)}>
            <Save size={17} /> 保存文本
          </button>
        </div>
        {state.error && <div className="alert error">{state.error}</div>}
        {state.message && <div className="alert ok">{state.message}</div>}
        <details className="prompt-details">
          <summary>查看当前企划指令</summary>
          <PromptPreview prompt={prompt + buildReferenceImageContext(images) + buildLogoContext(logo)} />
        </details>
      </section>
      <WorkbenchResultArea moduleName="企划大脑" busy={state.busy} message={state.message} liveText={resultText} />
    </div>
  );
}
