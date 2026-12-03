import React from 'react';
import { ChipGroup, Field, SelectField } from '../../components/forms/FormControls';
import { ImagePicker, LogoPicker, ModuleShell, buildLogoContext, buildReferenceImageContext, ratioOptions, useGenerateState, withImageConstraints } from '../../components/module/ModuleKit';
import { assertEndpoint, endpointPayload, ratioToSize } from '../../lib/client';
import { StoryboardFrame, StoryboardGridId, cutStoryboardIntoFrames, getStoryboardGrid, storyboardGridOptions } from '../../lib/detailAnalysis';
import { extractVideoFrames, saveTextContent } from '../../lib/media';
import { buildVideoFrameAnalysisPrompt, buildVideoMasterStoryboardPrompt, buildVideoMasterVideoPrompt, buildVideoProductAdaptPrompt, storyboardVideoPrompt, videoMasterCases } from '../../prompts/video';
import { useAppStore } from '../../store';
import type { LogoAsset, PickedVideo, Ratio, UploadedImage } from '../../types';
import { Brain, Film, Route, Save, Scissors, Wand2 } from 'lucide-react';

export function VideoModule() {
  const settings = useAppStore((state) => state.settings);
  const addGalleryItem = useAppStore((state) => state.addGalleryItem);
  const state = useGenerateState();
  const defaultVideoCase = videoMasterCases[0];
  const [images, setImages] = React.useState<UploadedImage[]>([]);
  const [logo, setLogo] = React.useState<LogoAsset | null>(null);
  const [caseId, setCaseId] = React.useState(defaultVideoCase.id);
  const [mode, setMode] = React.useState(defaultVideoCase.mode);
  const [ratio, setRatio] = React.useState<Ratio>(defaultVideoCase.ratio);
  const [customPrompt, setCustomPrompt] = React.useState('');
  const [duration, setDuration] = React.useState(defaultVideoCase.duration);
  const [storyboardImage, setStoryboardImage] = React.useState('');
  const [storyboardGrid, setStoryboardGrid] = React.useState<StoryboardGridId>('3x2');
  const [storyboardFrames, setStoryboardFrames] = React.useState<StoryboardFrame[]>([]);
  const [selectedFrameId, setSelectedFrameId] = React.useState('');
  const [analysisVideo, setAnalysisVideo] = React.useState<PickedVideo | null>(null);
  const [analysisFrames, setAnalysisFrames] = React.useState<string[]>([]);
  const [analysisText, setAnalysisText] = React.useState('');
  const [adaptText, setAdaptText] = React.useState('');
  const [adaptDirective, setAdaptDirective] = React.useState('');
  const [productAttrs, setProductAttrs] = React.useState<string[]>([]);
  const selectedCase = videoMasterCases.find((item) => item.id === caseId) || defaultVideoCase;
  // 案例适用限定（requires 数据标记）：未勾选对应商品属性时置灰并给出提示
  const caseRequirementLabel = (item: (typeof videoMasterCases)[number]) =>
    item.requires === 'fleece' ? '加绒款' : item.requires === 'gift_box' ? '盒装 SKU' : '';
  const caseApplicable = (item: (typeof videoMasterCases)[number]) => {
    const need = caseRequirementLabel(item);
    return !need || productAttrs.includes(need);
  };
  const selectedCaseBlocked = !caseApplicable(selectedCase);
  const selectedGrid = getStoryboardGrid(storyboardGrid);
  const prompt = [
    buildVideoMasterStoryboardPrompt({ caseId, mode, ratio, duration, customPrompt }),
    '',
    '[STORYBOARD CONTACT SHEET LAYOUT]',
    `Use an exact ${selectedGrid.cols} columns x ${selectedGrid.rows} rows grid with ${selectedGrid.panels} clean panels.`,
    'Each panel must have thin visible borders, readable Chinese shot notes, and a distinct shot intention.',
    'Keep the same product, model identity, garment details, lighting logic and commercial story across all panels.'
  ].join('\n');
  const videoPrompt = buildVideoMasterVideoPrompt({ caseId, mode, ratio, duration, customPrompt });
  const selectedFrame = storyboardFrames.find((frame) => frame.id === selectedFrameId) || null;

  const pickAnalysisVideo = async () => {
    const result = await window.cloudatlas.pickVideos();
    if (!result.success || !result.files?.[0]) {
      if (result.error) state.setError(result.error);
      return;
    }
    setAnalysisVideo(result.files[0]);
    setAnalysisFrames([]);
    setAnalysisText('');
    setAdaptText('');
    state.setMessage(`已选择分析视频：${result.files[0].filename}`);
  };

  const changeCase = (nextCaseId: string) => {
    const nextCase = videoMasterCases.find((item) => item.id === nextCaseId) || defaultVideoCase;
    setCaseId(nextCase.id);
    setMode(nextCase.mode);
    setRatio(nextCase.ratio);
    setDuration(nextCase.duration);
    setStoryboardImage('');
    setStoryboardFrames([]);
    setSelectedFrameId('');
  };

  const generateStoryboard = async () => {
    const endpoint = settings.image;
    const endpointError = assertEndpoint(endpoint, '图像模型');
    if (endpointError) return state.setError(endpointError);
    if (images.length === 0) return state.setError('请上传产品或风格参考图');

    state.setBusy(true);
    state.setError('');
    state.setMessage('正在生成故事板...');
    setStoryboardImage('');
    setStoryboardFrames([]);
    setSelectedFrameId('');
    try {
      const finalPrompt = withImageConstraints(prompt + buildReferenceImageContext(images) + buildLogoContext(logo), settings);
      const referenceImages = [...images.map((img) => img.dataUrl)];
      if (logo?.dataUrl) referenceImages.push(logo.dataUrl);
      const res = await window.cloudatlas.generateImage({
        ...endpointPayload(endpoint),
        prompt: finalPrompt,
        referenceImages,
        aspectRatio: ratio,
        size: ratioToSize(ratio, settings.imageResolution),
        resolution: settings.imageResolution,
        thinkingMode: settings.thinkingMode
      });
      if (!res.success || !res.images?.[0]) throw new Error(res.error || '故事板生成失败');
      setStoryboardImage(res.images[0]);
      addGalleryItem({ type: 'image', moduleName: `视频大师故事板 / ${selectedCase.title}`, filename: `storyboard_${selectedCase.id}_${Date.now()}.png`, dataUrl: res.images[0], prompt: finalPrompt, targetSize: ratioToSize(ratio, settings.imageResolution), targetResolution: settings.imageResolution, sourceImageDataUrl: images[0]?.dataUrl, sourceImageFilename: images[0]?.filename, sourceImageLabel: '原始参考图' });
      state.setMessage('故事板完成，正在切割分镜...');
      const frames = await cutStoryboardIntoFrames(res.images[0], storyboardGrid, selectedCase.title, ratio);
      setStoryboardFrames(frames);
      setSelectedFrameId(frames[0]?.id || '');
      state.setMessage(`故事板完成，已切出 ${frames.length} 个分镜`);
    } catch (error) {
      state.setError(error instanceof Error ? error.message : '故事板生成失败');
    } finally {
      state.setBusy(false);
    }
  };

  const cutCurrentStoryboard = async () => {
    if (!storyboardImage) return state.setError('请先生成故事板');
    state.setBusy(true);
    state.setError('');
    state.setMessage('正在切割故事板...');
    try {
      const frames = await cutStoryboardIntoFrames(storyboardImage, storyboardGrid, selectedCase.title, ratio);
      setStoryboardFrames(frames);
      setSelectedFrameId(frames[0]?.id || '');
      state.setMessage(`已按 ${selectedGrid.label} 切出 ${frames.length} 个分镜`);
    } catch (error) {
      state.setError(error instanceof Error ? error.message : '故事板切割失败');
    } finally {
      state.setBusy(false);
    }
  };

  const redrawSelectedFrame = async () => {
    const endpoint = settings.image;
    const endpointError = assertEndpoint(endpoint, '图像模型');
    if (endpointError) return state.setError(endpointError);
    if (!selectedFrame) return state.setError('请先选择一个分镜');

    const redrawPrompt = `
Redraw this single storyboard frame as a standalone high-quality fashion video source frame.
Case: ${selectedCase.title}
Frame: ${selectedFrame.index}
Camera language: ${selectedCase.camera}
Commercial focus: ${selectedCase.copy}

Rules:
- Keep the same product, garment details, subject identity, composition and shot intention from the selected frame.
- Improve clarity, lighting, product readability and video-ready production quality.
- Do not change the product design, do not invent unrelated props, do not add watermark or backend/member/order/admin content.
- Output one polished ${ratio} image ready for image-to-video generation.
${customPrompt.trim() ? `Additional direction: ${customPrompt.trim()}` : ''}
`.trim();

    state.setBusy(true);
    state.setError('');
    state.setMessage(`正在重绘第 ${selectedFrame.index} 个分镜...`);
    try {
      const finalPrompt = withImageConstraints(redrawPrompt + buildReferenceImageContext(images) + buildLogoContext(logo), settings);
      const referenceImages = [selectedFrame.dataUrl, ...images.map((img) => img.dataUrl)];
      if (logo?.dataUrl) referenceImages.push(logo.dataUrl);
      const res = await window.cloudatlas.generateImage({
        ...endpointPayload(endpoint),
        prompt: finalPrompt,
        referenceImages,
        aspectRatio: ratio,
        size: ratioToSize(ratio, settings.imageResolution),
        resolution: settings.imageResolution,
        thinkingMode: settings.thinkingMode
      });
      if (!res.success || !res.images?.[0]) throw new Error(res.error || '分镜重绘失败');
      setStoryboardFrames((frames) => frames.map((frame) => frame.id === selectedFrame.id ? { ...frame, dataUrl: res.images[0], prompt: finalPrompt, redrawn: true } : frame));
      addGalleryItem({ type: 'image', moduleName: `视频分镜重绘 / ${selectedCase.title}`, filename: `storyboard_frame_${selectedCase.id}_${selectedFrame.index}_${Date.now()}.png`, dataUrl: res.images[0], prompt: finalPrompt, targetSize: ratioToSize(ratio, settings.imageResolution), targetResolution: settings.imageResolution, sourceImageDataUrl: images[0]?.dataUrl, sourceImageFilename: images[0]?.filename, sourceImageLabel: '原始参考图' });
      state.setMessage(`第 ${selectedFrame.index} 个分镜已重绘，可继续生成视频`);
    } catch (error) {
      state.setError(error instanceof Error ? error.message : '分镜重绘失败');
    } finally {
      state.setBusy(false);
    }
  };

  const generateVideo = async (sourceMode: 'storyboard' | 'frame' = 'storyboard') => {
    const endpoint = settings.video;
    const endpointError = assertEndpoint(endpoint, '视频模型');
    if (endpointError) return state.setError(endpointError);
    const sourceFrame = sourceMode === 'frame' ? selectedFrame : null;
    const sourceImage = sourceFrame?.dataUrl || storyboardImage || images[0]?.dataUrl;
    if (!sourceImage) return state.setError(sourceMode === 'frame' ? '请先选择一个分镜' : '请先生成故事板，或上传一张故事板/产品参考图');
    const submitPrompt = (sourceFrame ? `${sourceFrame.prompt}\n\n${videoPrompt}` : (videoPrompt || storyboardVideoPrompt)) + buildReferenceImageContext(images) + buildLogoContext(logo);
    const sourceLabel = sourceFrame ? `分镜 ${sourceFrame.index}` : '故事板';

    state.setBusy(true);
    state.setError('');
    state.setMessage(`正在用${sourceLabel}提交视频任务...`);
    let res = await window.cloudatlas.generateVideo({
      ...endpointPayload(endpoint),
      prompt: submitPrompt,
      imageData: sourceImage,
      durationSeconds: duration,
      aspectRatio: ratio,
      resolution: '1080P'
    });
    if (res.success && res.operationName) {
      for (let i = 0; i < 60; i += 1) {
        state.setMessage(`视频渲染中... ${i + 1}/60`);
        await new Promise((resolve) => setTimeout(resolve, 5000));
        res = await window.cloudatlas.pollVideo({ ...endpointPayload(endpoint), operationName: res.operationName });
        if (!res.success || res.videoUrl || res.done) break;
      }
    }
    state.setBusy(false);
    if (!res.success) return state.setError(res.error || '视频生成失败');
    if (!res.videoUrl) return state.setError('视频任务完成但没有返回视频地址');
    addGalleryItem({ type: 'video', moduleName: `短视频 / ${selectedCase.title}`, filename: `video_${selectedCase.id}_${sourceFrame ? `frame_${sourceFrame.index}_` : ''}${Date.now()}.mp4`, dataUrl: res.videoUrl, prompt: submitPrompt });
    state.setMessage(`${sourceLabel}视频生成完成`);
  };

  const analyzeVideo = async () => {
    const endpoint = settings.vision;
    const endpointError = assertEndpoint(endpoint, '视觉/文本模型');
    if (endpointError) return state.setError(endpointError);
    if (!analysisVideo?.dataUrl) return state.setError('请先上传一个可分析的视频文件');

    const analysisPrompt = buildVideoFrameAnalysisPrompt({ caseTitle: selectedCase.title, customPrompt });
    state.setBusy(true);
    state.setError('');
    state.setMessage('正在抽取视频关键帧...');
    try {
      const frames = await extractVideoFrames(analysisVideo.dataUrl, 8);
      setAnalysisFrames(frames);
      state.setMessage(`已抽取 ${frames.length} 帧，正在提交视觉分析...`);
      const res = await window.cloudatlas.analyzeImage({
        ...endpointPayload(endpoint),
        prompt: analysisPrompt,
        images: frames,
        temperature: 0.35
      });
      if (!res.success || !res.text?.trim()) throw new Error(res.error || '视频分析没有返回内容');
      setAnalysisText(res.text);
      setAdaptText('');
      addGalleryItem({
        type: 'text',
        moduleName: `视频逐帧分析 / ${selectedCase.title}`,
        filename: `video_analysis_${selectedCase.id}_${Date.now()}.txt`,
        text: res.text,
        prompt: analysisPrompt
      });
      state.setMessage('视频逐帧分析完成，结果已进入资产库');
    } catch (error) {
      state.setError(error instanceof Error ? error.message : '视频分析失败');
    } finally {
      state.setBusy(false);
    }
  };

  const adaptVideoToProduct = async () => {
    const endpoint = settings.vision;
    const endpointError = assertEndpoint(endpoint, '视觉/文本模型');
    if (endpointError) return state.setError(endpointError);
    if (!analysisText.trim()) return state.setError('请先完成视频逐帧分析');
    if (images.length === 0) return state.setError('请上传要适配的新商品参考图');

    const adaptPrompt = buildVideoProductAdaptPrompt({ analysisText, directive: adaptDirective });
    state.setBusy(true);
    state.setError('');
    state.setMessage('正在生成商品适配方案...');
    try {
      const res = await window.cloudatlas.analyzeImage({
        ...endpointPayload(endpoint),
        prompt: adaptPrompt + buildReferenceImageContext(images),
        images: images.map((img) => img.dataUrl),
        temperature: 0.35
      });
      if (!res.success || !res.text?.trim()) throw new Error(res.error || '商品适配没有返回内容');
      setAdaptText(res.text);
      addGalleryItem({
        type: 'text',
        moduleName: `视频商品适配 / ${selectedCase.title}`,
        filename: `video_adapt_${selectedCase.id}_${Date.now()}.txt`,
        text: res.text,
        prompt: adaptPrompt
      });
      state.setMessage('商品适配方案生成完成，结果已进入资产库');
    } catch (error) {
      state.setError(error instanceof Error ? error.message : '商品适配失败');
    } finally {
      state.setBusy(false);
    }
  };

  return (
    <ModuleShell
      title="短视频"
      moduleName="短视频"
      busy={state.busy}
      error={state.error}
      message={state.message}
      onGenerate={generateStoryboard}
      secondaryAction={{ label: '用故事板/首图生成视频', onClick: () => void generateVideo('storyboard') }}
      prompt={prompt + buildLogoContext(logo)}
      images={images}
      logo={logo}
    >
      <ImagePicker images={images} setImages={setImages} targetModule="短视频" />
      <LogoPicker logo={logo} setLogo={setLogo} />
      <ChipGroup label="商品属性" values={productAttrs} options={['加绒款', '盒装 SKU']} onChange={setProductAttrs} multi />
      <SelectField
        label="视频大师案例"
        value={caseId}
        options={videoMasterCases.map((item) => ({
          value: item.id,
          label: caseApplicable(item) ? `${item.label} · ${item.title}` : `${item.label} · ${item.title}（需${caseRequirementLabel(item)}）`,
          disabled: !caseApplicable(item)
        }))}
        onChange={changeCase}
      />
      {selectedCaseBlocked && (
        <pre className="status-box">{`当前案例仅适用于${caseRequirementLabel(selectedCase)}商品。请在上方「商品属性」勾选「${caseRequirementLabel(selectedCase)}」，或更换其他案例。`}</pre>
      )}
      <pre className="status-box">
        {[
          selectedCase.summary,
          `结构：${selectedCase.structure}`,
          `镜头：${selectedCase.camera}`,
          `节奏：${selectedCase.video}`,
          `分镜网格：${selectedGrid.label}`
        ].join('\n')}
      </pre>
      {storyboardImage && <pre className="status-box">已生成故事板，生成视频时将优先使用该故事板作为视觉计划。</pre>}
      <SelectField
        label="故事板网格"
        value={storyboardGrid}
        options={storyboardGridOptions}
        onChange={(value) => {
          setStoryboardGrid(value);
          setStoryboardFrames([]);
          setSelectedFrameId('');
        }}
      />
      <SelectField
        label="类型"
        value={mode}
        options={[
          { value: 'social', label: '种草短视频' },
          { value: 'product', label: '产品广告' },
          { value: 'lookbook', label: 'Lookbook' }
        ]}
        onChange={setMode}
      />
      <SelectField label="比例" value={ratio} options={ratioOptions()} onChange={setRatio} />
      <Field label="时长"><input type="number" min={3} max={15} value={duration} onChange={(e) => setDuration(Number(e.target.value))} /></Field>
      <Field label="导演补充"><textarea value={customPrompt} onChange={(e) => setCustomPrompt(e.target.value)} /></Field>
      <div className="actions">
        <button className="btn" type="button" disabled={state.busy || !storyboardImage} onClick={cutCurrentStoryboard}>
          <Scissors size={17} /> 切割故事板
        </button>
        <button className="btn" type="button" disabled={state.busy || !selectedFrame} onClick={redrawSelectedFrame}>
          <Wand2 size={17} /> 重绘选中分镜
        </button>
        <button className="btn" type="button" disabled={state.busy || !selectedFrame} onClick={() => void generateVideo('frame')}>
          <Film size={17} /> 用选中分镜生成视频
        </button>
      </div>
      {storyboardImage && (
        <div className="storyboard-preview">
          <img src={storyboardImage} alt="故事板预览" />
        </div>
      )}
      {storyboardFrames.length > 0 && (
        <div className="storyboard-frame-panel">
          <div className="panel-header compact">
            <strong>分镜切割</strong>
            <span>{storyboardFrames.length} 格</span>
          </div>
          <div className="storyboard-frame-grid">
            {storyboardFrames.map((frame) => (
              <button
                className={`storyboard-frame ${selectedFrameId === frame.id ? 'selected' : ''}`}
                type="button"
                key={frame.id}
                onClick={() => setSelectedFrameId(frame.id)}
              >
                <img src={frame.dataUrl} alt={`分镜 ${frame.index}`} />
                <span>{frame.redrawn ? `重绘 ${frame.index}` : `分镜 ${frame.index}`}</span>
              </button>
            ))}
          </div>
        </div>
      )}
      <div className="video-analysis-panel">
        <div className="panel-header compact">
          <strong>视频逐帧分析</strong>
          <span>{analysisFrames.length > 0 ? `${analysisFrames.length} 帧` : '本地抽帧'}</span>
        </div>
        <div className="video-analysis-body">
          <div className="actions">
            <button className="btn" type="button" disabled={state.busy} onClick={pickAnalysisVideo}>
              <Film size={17} /> 上传分析视频
            </button>
            <button className="btn" type="button" disabled={state.busy || !analysisVideo} onClick={analyzeVideo}>
              <Brain size={17} /> AI 逐帧分析
            </button>
            <button className="btn" type="button" disabled={state.busy || !analysisText || images.length === 0} onClick={adaptVideoToProduct}>
              <Route size={17} /> 生成商品适配方案
            </button>
            <button className="btn" type="button" disabled={!analysisText && !adaptText} onClick={() => saveTextContent(adaptText || analysisText, `video_analysis_${Date.now()}.txt`)}>
              <Save size={17} /> 保存分析文本
            </button>
          </div>
          {analysisVideo && <pre className="status-box">已选择：{analysisVideo.filename}</pre>}
          {analysisFrames.length > 0 && (
            <div className="video-frame-strip">
              {analysisFrames.map((frame, index) => <img key={`${frame.slice(0, 32)}_${index}`} src={frame} alt={`视频抽帧 ${index + 1}`} />)}
            </div>
          )}
          <Field label="商品适配补充">
            <textarea value={adaptDirective} onChange={(event) => setAdaptDirective(event.target.value)} placeholder="例如：改成保暖套装卖点、强调德绒面料和罗纹工艺、压缩成15秒抖音口播节奏..." />
          </Field>
          <Field label="分析/适配结果">
            <textarea
              className="text-output"
              value={adaptText || analysisText}
              readOnly
              placeholder="视频逐帧分析和商品适配方案会显示在这里，并自动进入右侧资产库。"
            />
          </Field>
        </div>
      </div>
    </ModuleShell>
  );
}
