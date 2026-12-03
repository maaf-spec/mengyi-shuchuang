import React from 'react';
import { ImagePicker, WorkbenchResultArea, useGenerateState } from '../../components/module/ModuleKit';
import { useAppStore } from '../../store';
import type { PickedVideo, UploadedImage } from '../../types';
import { Save } from 'lucide-react';

export function ToolsModule() {
  const addGalleryItem = useAppStore((state) => state.addGalleryItem);
  const state = useGenerateState();
  const [images, setImages] = React.useState<UploadedImage[]>([]);
  const [videos, setVideos] = React.useState<PickedVideo[]>([]);
  const [engineStatus, setEngineStatus] = React.useState('');
  const [svgText, setSvgText] = React.useState('');

  const checkEngines = async () => {
    state.setError('');
    const [upscaleStatus, vectorStatus, ffmpegStatus] = await Promise.all([
      window.cloudatlas.checkUpscaleEngine(),
      window.cloudatlas.checkVectorizer(),
      window.cloudatlas.checkFfmpeg()
    ]);
    setEngineStatus(`RealESRGAN: ${upscaleStatus.available ? '可用' : '不可用'}\nVtracer: ${vectorStatus.available ? '可用' : '不可用'}\nFFmpeg: ${ffmpegStatus.available ? '可用' : '不可用'}`);
  };

  const upscale = async () => {
    const source = images[0]?.dataUrl;
    if (!source) return state.setError('请先上传一张图片');
    state.setBusy(true);
    state.setError('');
    state.setMessage('正在调用本地超分引擎...');
    const res = await window.cloudatlas.upscaleImage({ dataUrl: source, scale: 4, model: 'realesrgan-x4plus' });
    state.setBusy(false);
    if (!res.success || !res.dataUrl) return state.setError(res.error || '超分失败');
    addGalleryItem({ type: 'image', moduleName: '本地超分', filename: `upscale_${Date.now()}.png`, dataUrl: res.dataUrl, prompt: 'local realesrgan upscale' });
    state.setMessage('超分完成');
  };

  const vectorize = async () => {
    const source = images[0]?.dataUrl;
    if (!source) return state.setError('请先上传一张图片');
    state.setBusy(true);
    state.setError('');
    state.setMessage('正在调用本地矢量化引擎...');
    const res = await window.cloudatlas.vectorizeToSvg({ dataUrl: source });
    state.setBusy(false);
    if (!res.success || !res.svg) return state.setError(res.error || '矢量化失败');
    setSvgText(res.svg);
    addGalleryItem({ type: 'text', moduleName: 'SVG 矢量化', filename: `vector_${Date.now()}.svg`, text: res.svg, prompt: 'local vtracer vectorize' });
    state.setMessage('矢量化完成');
  };

  const chooseVideos = async () => {
    state.setError('');
    const res = await window.cloudatlas.pickVideos();
    if (res.success && res.files) setVideos(res.files);
  };

  const mergeSelectedVideos = async () => {
    if (videos.length < 2) return state.setError('请至少选择两个视频');
    state.setBusy(true);
    state.setError('');
    state.setMessage('正在调用 FFmpeg 合并视频...');
    const res = await window.cloudatlas.mergeVideos({ files: videos });
    state.setBusy(false);
    if (!res.success || !res.dataUrl) return state.setError(res.error || '视频合并失败');
    addGalleryItem({ type: 'video', moduleName: '视频合并', filename: `merged_${Date.now()}.mp4`, dataUrl: res.dataUrl, prompt: 'local ffmpeg merge' });
    state.setMessage('视频合并完成');
  };

  return (
    <div className="workbench">
      <section className="module-card controls">
        <div className="module-title"><h2>本地工具</h2></div>
        <ImagePicker images={images} setImages={setImages} max={1} targetModule="本地工具" />
        <div className="actions">
          <button className="btn" type="button" onClick={checkEngines}>检测引擎</button>
          <button className="btn primary" type="button" disabled={state.busy} onClick={upscale}>图片超分</button>
          <button className="btn" type="button" disabled={state.busy} onClick={vectorize}>矢量化 SVG</button>
          <button className="btn" type="button" disabled={state.busy} onClick={chooseVideos}>选择视频</button>
          <button className="btn" type="button" disabled={state.busy || videos.length < 2} onClick={mergeSelectedVideos}>合并视频</button>
        </div>
        {videos.length > 0 && <pre className="status-box">{videos.map((video) => video.filename).join('\n')}</pre>}
        {engineStatus && <pre className="status-box">{engineStatus}</pre>}
        {state.error && <div className="alert error">{state.error}</div>}
        {state.message && <div className="alert ok">{state.message}</div>}
        <div className="actions">
          <button className="btn" type="button" onClick={() => void window.cloudatlas.saveFile({ content: svgText, defaultName: `vector_${Date.now()}.svg` })}>
            <Save size={15} /> 保存 SVG
          </button>
        </div>
      </section>
      <WorkbenchResultArea busy={state.busy} message={state.message} liveText={svgText} />
    </div>
  );
}
