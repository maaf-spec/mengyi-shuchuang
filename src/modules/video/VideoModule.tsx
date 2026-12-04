import React from 'react';
import { ChipGroup, Field, SelectField } from '../../components/forms/FormControls';
import { ImagePicker, LogoPicker, ModuleShell, buildLogoContext, buildReferenceImageContext, ratioOptions, useGenerateState, withImageConstraints } from '../../components/module/ModuleKit';
import { assertEndpoint, endpointPayload, ratioToSize } from '../../lib/client';
import { StoryboardFrame, StoryboardGridId, cutStoryboardIntoFrames, getStoryboardGrid, storyboardGridOptions } from '../../lib/detailAnalysis';
import { assetFileUrl } from '../../lib/imageStorage';
import { extractVideoFrames, saveTextContent } from '../../lib/media';
import { buildVideoFrameAnalysisPrompt, buildVideoMasterStoryboardPrompt, buildVideoMasterVideoPrompt, buildVideoProductAdaptPrompt, storyboardVideoPrompt, videoMasterCases } from '../../prompts/video';
import { useAppStore } from '../../store';
import { normalizeSpeechSettings } from '../../store/defaults';
import type { LogoAsset, PickedVideo, Ratio, UploadedImage } from '../../types';
import { Brain, Clapperboard, Film, Mic, Route, Save, Scissors, Square, Upload, Wand2 } from 'lucide-react';

const speechVoiceOptions = ['alloy', 'echo', 'fable', 'onyx', 'nova', 'shimmer'];

function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(reader.error || new Error('音频读取失败'));
    reader.readAsDataURL(blob);
  });
}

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
  // ===== 视频配音（AI 配音 / 录制声音 / 声音克隆） =====
  const speechConfig = normalizeSpeechSettings(settings.speech);
  const [voiceScript, setVoiceScript] = React.useState('');
  const [voiceMode, setVoiceMode] = React.useState<'ai' | 'record' | 'clone'>('ai');
  const [voiceName, setVoiceName] = React.useState('');
  const [voiceSpeed, setVoiceSpeed] = React.useState(1);
  const [voiceFormat, setVoiceFormat] = React.useState<'mp3' | 'wav'>('mp3');
  const [voiceBusy, setVoiceBusy] = React.useState(false);
  const [voiceMessage, setVoiceMessage] = React.useState('');
  const [voiceError, setVoiceError] = React.useState('');
  const [currentAudio, setCurrentAudio] = React.useState<{ filePath: string; filename: string; source: string } | null>(null);
  const [isRecording, setIsRecording] = React.useState(false);
  const [muxVideoFile, setMuxVideoFile] = React.useState<PickedVideo | null>(null);
  const recorderRef = React.useRef<MediaRecorder | null>(null);
  const recordChunksRef = React.useRef<Blob[]>([]);
  const recordStreamRef = React.useRef<MediaStream | null>(null);
  const audioImportRef = React.useRef<HTMLInputElement | null>(null);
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

  const fillScriptFromCase = () => {
    const shotLines = (selectedCase.shots || []).map((shot) => shot.subtitle?.trim()).filter(Boolean);
    const lines = [selectedCase.copy?.trim(), ...shotLines].filter(Boolean);
    setVoiceScript(Array.from(new Set(lines)).join('\n'));
    setVoiceMessage(`已从「${selectedCase.title}」带入脚本：卖点文案 + ${shotLines.length} 条分镜字幕，可直接修改后合成`);
    setVoiceError('');
  };

  const synthesizeSpeech = async (mode: 'ai' | 'clone') => {
    const text = voiceScript.trim();
    if (!text) return setVoiceError('请先填写配音脚本，或从当前案例带入');
    let endpoint = settings.vision;
    let voice = voiceName || speechConfig.voice;
    if (mode === 'clone') {
      const cloneId = speechConfig.cloneVoiceId.trim();
      if (!cloneId) return setVoiceError('声音克隆需要接口商提供克隆音色 ID：请先到「设置 → 语音配音（TTS）」填入 voice_id，填入后即可用');
      voice = cloneId;
      if (speechConfig.cloneBaseUrl.trim()) {
        endpoint = { ...settings.vision, baseUrl: speechConfig.cloneBaseUrl.trim() };
        const cloneKey = speechConfig.cloneApiKey.trim();
        if (cloneKey) endpoint = { ...endpoint, apiKey: cloneKey };
      }
    }
    const endpointError = assertEndpoint(endpoint, mode === 'clone' && speechConfig.cloneBaseUrl.trim() ? '克隆接口' : '视觉/文本模型');
    if (endpointError) return setVoiceError(endpointError);

    setVoiceBusy(true);
    setVoiceError('');
    setVoiceMessage(mode === 'clone' ? '正在用克隆音色合成配音...' : '正在生成 AI 配音...');
    try {
      const res = await window.cloudatlas.generateSpeech({
        ...endpointPayload(endpoint),
        model: speechConfig.model,
        voice,
        input: text,
        responseFormat: voiceFormat,
        speed: voiceSpeed
      });
      if (!res.success || !res.path) throw new Error(res.error || '配音生成失败');
      const filename = res.filename || `speech_${Date.now()}.${voiceFormat}`;
      setCurrentAudio({ filePath: res.path, filename, source: mode === 'clone' ? '声音克隆' : 'AI 配音' });
      await addGalleryItem({
        type: 'audio',
        moduleName: `视频配音 / ${selectedCase.title}`,
        filename,
        filePath: res.path,
        prompt: text
      });
      setVoiceMessage(`${mode === 'clone' ? '克隆音色配音' : 'AI 配音'}已生成并进入资产库，可试听或继续合成到视频`);
    } catch (error) {
      setVoiceError(error instanceof Error ? error.message : '配音生成失败');
    } finally {
      setVoiceBusy(false);
    }
  };

  const finishRecording = async () => {
    const blob = new Blob(recordChunksRef.current, { type: recorderRef.current?.mimeType || 'audio/webm' });
    recordChunksRef.current = [];
    if (!blob.size) return setVoiceError('录音为空，请重新录制');
    try {
      const dataUrl = await blobToDataUrl(blob);
      const ext = blob.type.includes('mp4') ? 'm4a' : blob.type.includes('ogg') ? 'ogg' : blob.type.includes('wav') ? 'wav' : 'webm';
      const filename = `voice_record_${Date.now()}.${ext}`;
      const item = await addGalleryItem({
        type: 'audio',
        moduleName: `视频配音 / ${selectedCase.title}`,
        filename,
        dataUrl,
        prompt: voiceScript.trim() || '录音配音'
      });
      if (!item.filePath) throw new Error('录音保存失败：未能写入本地资产目录');
      setCurrentAudio({ filePath: item.filePath, filename, source: '录制声音' });
      setVoiceMessage('录音已保存到资产库，可试听或继续合成到视频');
    } catch (error) {
      setVoiceError(error instanceof Error ? error.message : '录音保存失败');
    }
  };

  const startRecording = async () => {
    setVoiceError('');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      recordStreamRef.current = stream;
      const recorder = new MediaRecorder(stream);
      recordChunksRef.current = [];
      recorder.ondataavailable = (event) => {
        if (event.data.size) recordChunksRef.current.push(event.data);
      };
      recorder.onstop = () => {
        recordStreamRef.current?.getTracks().forEach((track) => track.stop());
        recordStreamRef.current = null;
        void finishRecording();
      };
      recorderRef.current = recorder;
      recorder.start();
      setIsRecording(true);
      setVoiceMessage('录音中…说完后点「停止录音」');
    } catch (error) {
      setVoiceError(`无法访问麦克风：${error instanceof Error ? error.message : String(error)}`);
    }
  };

  const stopRecording = () => {
    recorderRef.current?.stop();
    setIsRecording(false);
  };

  const importAudioFile = async (file: File) => {
    setVoiceError('');
    try {
      const dataUrl = await blobToDataUrl(file);
      const item = await addGalleryItem({
        type: 'audio',
        moduleName: `视频配音 / ${selectedCase.title}`,
        filename: file.name,
        dataUrl,
        prompt: voiceScript.trim() || '导入配音'
      });
      if (!item.filePath) throw new Error('音频导入失败：未能写入本地资产目录');
      setCurrentAudio({ filePath: item.filePath, filename: file.name, source: '导入音频' });
      setVoiceMessage('音频已导入资产库，可试听或继续合成到视频');
    } catch (error) {
      setVoiceError(error instanceof Error ? error.message : '音频导入失败');
    }
  };

  const pickMuxVideo = async () => {
    const result = await window.cloudatlas.pickVideos();
    if (!result.success || !result.files?.[0]) {
      if (result.error) setVoiceError(result.error);
      return;
    }
    setMuxVideoFile(result.files[0]);
    setVoiceMessage(`已选择待合成视频：${result.files[0].filename}`);
  };

  const muxCurrentAudio = async () => {
    if (!currentAudio) return setVoiceError('请先生成、录制或导入一段配音');
    if (!muxVideoFile?.path) return setVoiceError('请先选择要合成的视频文件');
    setVoiceBusy(true);
    setVoiceError('');
    setVoiceMessage('正在把配音合成到视频（ffmpeg）...');
    try {
      const res = await window.cloudatlas.muxAudioToVideo({ videoPath: muxVideoFile.path, audioPath: currentAudio.filePath });
      if (!res.success || !res.path) throw new Error(res.error || '配音合成失败');
      const filename = `video_voiced_${selectedCase.id}_${Date.now()}.mp4`;
      await addGalleryItem({
        type: 'video',
        moduleName: `短视频配音合成 / ${selectedCase.title}`,
        filename,
        filePath: res.path,
        prompt: voiceScript.trim() || `${currentAudio.source}合成`
      });
      setVoiceMessage('配音已合成到视频，成片已进入资产库（视频轨不变，音轨为当前配音，时长以较短者为准）');
    } catch (error) {
      setVoiceError(error instanceof Error ? error.message : '配音合成失败');
    } finally {
      setVoiceBusy(false);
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
      <div className="video-analysis-panel voiceover-panel">
        <div className="panel-header compact">
          <strong>视频配音</strong>
          <span>{currentAudio ? `${currentAudio.source} · ${currentAudio.filename}` : 'AI 配音 / 录制声音 / 声音克隆'}</span>
        </div>
        <div className="video-analysis-body">
          <Field label="配音脚本">
            <textarea
              value={voiceScript}
              onChange={(event) => setVoiceScript(event.target.value)}
              placeholder="输入要朗读的口播文案，或点下方按钮从当前案例的卖点文案与分镜字幕带入"
            />
          </Field>
          <div className="actions">
            <button className="btn" type="button" onClick={fillScriptFromCase}>
              <Clapperboard size={17} /> 从当前案例带入脚本
            </button>
          </div>
          <SelectField
            label="配音方式"
            value={voiceMode}
            options={[
              { value: 'ai', label: 'AI 配音' },
              { value: 'record', label: '录制声音' },
              { value: 'clone', label: '声音克隆' }
            ]}
            onChange={setVoiceMode}
          />
          {voiceMode === 'ai' && (
            <>
              <SelectField
                label="音色"
                value={voiceName || '__default'}
                options={[
                  { value: '__default', label: `使用设置默认音色（${speechConfig.voice}）` },
                  ...speechVoiceOptions.map((value) => ({ value, label: value }))
                ]}
                onChange={(value) => setVoiceName(value === '__default' ? '' : value)}
              />
              <Field label="语速（0.5–2）"><input type="number" min={0.5} max={2} step={0.25} value={voiceSpeed} onChange={(e) => setVoiceSpeed(Number(e.target.value) || 1)} /></Field>
              <SelectField
                label="音频格式"
                value={voiceFormat}
                options={[
                  { value: 'mp3', label: 'mp3' },
                  { value: 'wav', label: 'wav' }
                ]}
                onChange={setVoiceFormat}
              />
              <div className="actions">
                <button className="btn primary" type="button" disabled={voiceBusy} onClick={() => void synthesizeSpeech('ai')}>
                  <Mic size={17} /> 生成 AI 配音
                </button>
              </div>
              <pre className="status-box">AI 配音复用「视觉/文本」接口与设置里的 TTS 模型（当前：{speechConfig.model}），生成后音频进入资产库并关联当前视频案例。</pre>
            </>
          )}
          {voiceMode === 'record' && (
            <>
              <div className="actions">
                {!isRecording ? (
                  <button className="btn primary" type="button" disabled={voiceBusy} onClick={() => void startRecording()}>
                    <Mic size={17} /> 开始录音
                  </button>
                ) : (
                  <button className="btn primary" type="button" onClick={stopRecording}>
                    <Square size={17} /> 停止录音
                  </button>
                )}
                <button className="btn" type="button" disabled={voiceBusy || isRecording} onClick={() => audioImportRef.current?.click()}>
                  <Upload size={17} /> 导入音频文件
                </button>
                <input
                  ref={audioImportRef}
                  type="file"
                  accept="audio/*"
                  hidden
                  onChange={(event) => {
                    const file = event.target.files?.[0];
                    event.target.value = '';
                    if (file) void importAudioFile(file);
                  }}
                />
              </div>
              <pre className="status-box">点「开始录音」后用麦克风在本机录制（需要系统麦克风权限），停止后自动保存到资产库，不满意可直接重录覆盖当前配音；也可以导入现成的 mp3 / wav / m4a 配音文件。</pre>
            </>
          )}
          {voiceMode === 'clone' && (
            <>
              {speechConfig.cloneVoiceId.trim() ? (
                <>
                  <pre className="status-box">{`已配置克隆音色 ID：${speechConfig.cloneVoiceId.trim()}\n合成将通过${speechConfig.cloneBaseUrl.trim() ? '设置里配置的克隆接口' : '「视觉/文本」接口'}的 TTS 通道，以该 voice_id 朗读脚本，音频进入资产库并关联当前视频案例。`}</pre>
                  <div className="actions">
                    <button className="btn primary" type="button" disabled={voiceBusy} onClick={() => void synthesizeSpeech('clone')}>
                      <Mic size={17} /> 用克隆音色生成配音
                    </button>
                  </div>
                </>
              ) : (
                <pre className="status-box">声音克隆需要接口商提供克隆音色 ID，填入后即可用。本应用不内置克隆能力：请先在接口商处完成声音克隆、拿到 voice_id，再到「设置 → 语音配音（TTS）」填入克隆音色 ID（克隆服务是独立接口时，一并填写克隆接口 Base URL 与 API Key）。</pre>
              )}
            </>
          )}
          {currentAudio && (
            <>
              <div className="voice-audio-preview">
                <strong>{currentAudio.source} · {currentAudio.filename}</strong>
                <audio controls src={assetFileUrl(currentAudio.filePath)} />
              </div>
              <div className="actions">
                <button className="btn" type="button" disabled={voiceBusy} onClick={() => void pickMuxVideo()}>
                  <Film size={17} /> 选择要合成的视频
                </button>
                <button className="btn primary" type="button" disabled={voiceBusy || !muxVideoFile} onClick={() => void muxCurrentAudio()}>
                  <Clapperboard size={17} /> 把配音合成到视频
                </button>
              </div>
              {muxVideoFile && <pre className="status-box">待合成视频：{muxVideoFile.filename}（合成时视频轨不变，配音作为音轨写入，时长以较短者为准）</pre>}
            </>
          )}
          {voiceMessage && <pre className="status-box">{voiceMessage}</pre>}
          {voiceError && <pre className="status-box">配音提示：{voiceError}</pre>}
        </div>
      </div>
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
