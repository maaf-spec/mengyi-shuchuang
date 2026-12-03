import React from 'react';
import { Brush, Eraser, RotateCcw, Undo2, Wand2, X } from 'lucide-react';

export interface AssetLocalEditPayload {
  instruction: string;
  maskData: string;
  maskGuideData: string;
  width: number;
  height: number;
}

interface AssetLocalEditorProps {
  imageDataUrl: string;
  filename: string;
  busy: boolean;
  error: string;
  onCancel: () => void;
  onGenerate: (payload: AssetLocalEditPayload) => Promise<void>;
}

type PaintTool = 'brush' | 'eraser';

const editPresets = [
  '去除选区内的杂物或瑕疵',
  '修复选区内的面料褶皱',
  '修复选区内的服装细节',
  '修正选区内的印花或图案',
  '调整选区内的颜色和光影',
  '自然补全选区内的背景'
];

export function AssetLocalEditor(props: AssetLocalEditorProps) {
  const visibleCanvasRef = React.useRef<HTMLCanvasElement>(null);
  const maskCanvasRef = React.useRef<HTMLCanvasElement | null>(null);
  const imageRef = React.useRef<HTMLImageElement | null>(null);
  const drawingRef = React.useRef(false);
  const lastPointRef = React.useRef<{ x: number; y: number } | null>(null);
  const historyRef = React.useRef<Array<{ dataUrl: string; hasMask: boolean }>>([]);
  const [imageSize, setImageSize] = React.useState({ width: 1, height: 1 });
  const [tool, setTool] = React.useState<PaintTool>('brush');
  const [brushSize, setBrushSize] = React.useState(38);
  const [instruction, setInstruction] = React.useState('');
  const [hasMask, setHasMask] = React.useState(false);
  const [canUndo, setCanUndo] = React.useState(false);
  const [loading, setLoading] = React.useState(true);

  const renderComposite = React.useCallback(() => {
    const canvas = visibleCanvasRef.current;
    const maskCanvas = maskCanvasRef.current;
    const image = imageRef.current;
    if (!canvas || !maskCanvas || !image || !image.complete) return;
    const context = canvas.getContext('2d');
    if (!context) return;
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    context.save();
    context.globalAlpha = 0.48;
    context.drawImage(maskCanvas, 0, 0, canvas.width, canvas.height);
    context.restore();
  }, []);

  React.useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setHasMask(false);
    setCanUndo(false);
    historyRef.current = [];
    const image = new Image();
    image.onload = () => {
      if (cancelled) return;
      const width = Math.max(1, image.naturalWidth || image.width);
      const height = Math.max(1, image.naturalHeight || image.height);
      imageRef.current = image;
      const maskCanvas = document.createElement('canvas');
      maskCanvas.width = width;
      maskCanvas.height = height;
      maskCanvasRef.current = maskCanvas;
      setImageSize({ width, height });
      setLoading(false);
      requestAnimationFrame(renderComposite);
    };
    image.onerror = () => {
      if (!cancelled) setLoading(false);
    };
    image.src = props.imageDataUrl;
    return () => {
      cancelled = true;
    };
  }, [props.imageDataUrl, renderComposite]);

  React.useEffect(() => {
    requestAnimationFrame(renderComposite);
  }, [imageSize, renderComposite]);

  const rememberMask = () => {
    const maskCanvas = maskCanvasRef.current;
    if (!maskCanvas) return;
    historyRef.current = [
      ...historyRef.current.slice(-9),
      { dataUrl: maskCanvas.toDataURL('image/png'), hasMask }
    ];
    setCanUndo(true);
  };

  const pointFromEvent = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = visibleCanvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return null;
    return {
      x: (event.clientX - rect.left) * canvas.width / rect.width,
      y: (event.clientY - rect.top) * canvas.height / rect.height,
      scale: canvas.width / rect.width
    };
  };

  const paintTo = (point: { x: number; y: number; scale: number }) => {
    const maskCanvas = maskCanvasRef.current;
    if (!maskCanvas) return;
    const context = maskCanvas.getContext('2d');
    if (!context) return;
    const previous = lastPointRef.current || point;
    context.save();
    context.globalCompositeOperation = tool === 'eraser' ? 'destination-out' : 'source-over';
    context.strokeStyle = '#ff5c4d';
    context.fillStyle = '#ff5c4d';
    context.lineWidth = Math.max(2, brushSize * point.scale);
    context.lineCap = 'round';
    context.lineJoin = 'round';
    context.beginPath();
    context.moveTo(previous.x, previous.y);
    context.lineTo(point.x, point.y);
    context.stroke();
    if (!lastPointRef.current) {
      context.beginPath();
      context.arc(point.x, point.y, context.lineWidth / 2, 0, Math.PI * 2);
      context.fill();
    }
    context.restore();
    lastPointRef.current = point;
    if (tool === 'brush') setHasMask(true);
    renderComposite();
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (props.busy || loading) return;
    const point = pointFromEvent(event);
    if (!point) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    rememberMask();
    drawingRef.current = true;
    lastPointRef.current = null;
    paintTo(point);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return;
    const point = pointFromEvent(event);
    if (point) paintTo(point);
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLCanvasElement>) => {
    drawingRef.current = false;
    lastPointRef.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const clearMask = () => {
    const maskCanvas = maskCanvasRef.current;
    if (!maskCanvas || !hasMask) return;
    rememberMask();
    maskCanvas.getContext('2d')?.clearRect(0, 0, maskCanvas.width, maskCanvas.height);
    setHasMask(false);
    renderComposite();
  };

  const undoMask = () => {
    const maskCanvas = maskCanvasRef.current;
    const snapshot = historyRef.current.pop();
    if (!maskCanvas || !snapshot) return;
    const context = maskCanvas.getContext('2d');
    if (!context) return;
    context.clearRect(0, 0, maskCanvas.width, maskCanvas.height);
    const restore = new Image();
    restore.onload = () => {
      context.drawImage(restore, 0, 0, maskCanvas.width, maskCanvas.height);
      setHasMask(snapshot.hasMask);
      setCanUndo(historyRef.current.length > 0);
      renderComposite();
    };
    restore.src = snapshot.dataUrl;
  };

  const buildEditPayload = (): AssetLocalEditPayload | null => {
    const maskCanvas = maskCanvasRef.current;
    const image = imageRef.current;
    if (!maskCanvas || !image || !hasMask || !instruction.trim()) return null;

    // OpenAI-compatible image edit masks conventionally use transparent pixels
    // for the editable area and opaque pixels for the protected area.
    const apiMask = document.createElement('canvas');
    apiMask.width = maskCanvas.width;
    apiMask.height = maskCanvas.height;
    const apiMaskContext = apiMask.getContext('2d');
    if (!apiMaskContext) return null;
    apiMaskContext.fillStyle = '#ffffff';
    apiMaskContext.fillRect(0, 0, apiMask.width, apiMask.height);
    apiMaskContext.globalCompositeOperation = 'destination-out';
    apiMaskContext.drawImage(maskCanvas, 0, 0);

    // The second reference image is a visual fallback for providers that read
    // multimodal references but ignore the dedicated mask field.
    const maskGuide = document.createElement('canvas');
    maskGuide.width = maskCanvas.width;
    maskGuide.height = maskCanvas.height;
    const maskGuideContext = maskGuide.getContext('2d');
    if (!maskGuideContext) return null;
    maskGuideContext.drawImage(image, 0, 0, maskGuide.width, maskGuide.height);
    maskGuideContext.save();
    maskGuideContext.globalAlpha = 0.58;
    maskGuideContext.drawImage(maskCanvas, 0, 0);
    maskGuideContext.restore();

    return {
      instruction: instruction.trim(),
      maskData: apiMask.toDataURL('image/png'),
      maskGuideData: maskGuide.toDataURL('image/jpeg', 0.88),
      width: maskCanvas.width,
      height: maskCanvas.height
    };
  };

  const generate = async () => {
    const payload = buildEditPayload();
    if (payload) await props.onGenerate(payload);
  };

  return (
    <div className="asset-local-editor">
      <div className="asset-local-editor-main">
        <div className="asset-local-editor-toolbar">
          <div className="asset-local-editor-tool-group">
            <button className={`asset-edit-tool${tool === 'brush' ? ' active' : ''}`} type="button" onClick={() => setTool('brush')} disabled={props.busy}>
              <Brush size={15} /> 画笔
            </button>
            <button className={`asset-edit-tool${tool === 'eraser' ? ' active' : ''}`} type="button" onClick={() => setTool('eraser')} disabled={props.busy}>
              <Eraser size={15} /> 橡皮擦
            </button>
          </div>
          <label className="asset-local-editor-brush-size">
            <span>画笔大小</span>
            <input type="range" min="8" max="110" step="2" value={brushSize} onChange={(event) => setBrushSize(Number(event.target.value))} disabled={props.busy} />
            <strong>{brushSize}</strong>
          </label>
          <div className="asset-local-editor-tool-group">
            <button className="asset-edit-tool" type="button" onClick={undoMask} disabled={!canUndo || props.busy}>
              <Undo2 size={15} /> 撤销
            </button>
            <button className="asset-edit-tool" type="button" onClick={clearMask} disabled={!hasMask || props.busy}>
              <RotateCcw size={15} /> 清空
            </button>
          </div>
        </div>
        <div className="asset-local-editor-stage">
          {loading && <div className="asset-local-editor-loading">正在读取原图...</div>}
          <canvas
            ref={visibleCanvasRef}
            width={imageSize.width}
            height={imageSize.height}
            className="asset-local-editor-canvas"
            aria-label={`局部修改蒙版：${props.filename}`}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onPointerLeave={handlePointerUp}
          />
        </div>
        <div className="asset-local-editor-hint">
          红色区域是本次允许修改的位置；没有涂抹的区域将尽量保持原样。
        </div>
      </div>

      <aside className="asset-local-editor-panel">
        <div className="asset-local-editor-panel-head">
          <div>
            <span>资产局部修改</span>
            <strong title={props.filename}>{props.filename}</strong>
          </div>
          <button className="asset-edit-close" type="button" onClick={props.onCancel} disabled={props.busy} title="退出局部修改">
            <X size={16} />
          </button>
        </div>

        <label className="asset-local-editor-field">
          <span>修改要求</span>
          <textarea
            rows={5}
            value={instruction}
            onChange={(event) => setInstruction(event.target.value)}
            placeholder="例如：去掉选区内的杂物，并自然补全干净的米白色背景。"
            disabled={props.busy}
          />
        </label>

        <div className="asset-local-editor-presets">
          <span>快捷指令</span>
          <div>
            {editPresets.map((preset) => (
              <button key={preset} type="button" onClick={() => setInstruction(preset)} disabled={props.busy}>
                {preset}
              </button>
            ))}
          </div>
        </div>

        <div className="asset-local-editor-rules">
          <strong>自动保护</strong>
          <p>仅修改红色选区，选区外保持不变。</p>
          <p>保持人物、服装版型、纯色颜色、面料质感和商品细节一致。</p>
        </div>

        {props.error && <div className="asset-local-editor-error">{props.error}</div>}

        <button
          className="btn primary asset-local-editor-generate"
          type="button"
          onClick={generate}
          disabled={props.busy || loading || !hasMask || !instruction.trim()}
        >
          <Wand2 size={16} />
          {props.busy ? '正在局部修改...' : '生成局部修改'}
        </button>
        {!hasMask && <small>请先在图片上涂抹需要修改的区域。</small>}
      </aside>
    </div>
  );
}
