import React from 'react';
import { Eraser, Film, ImagePlus, PackageCheck, Save, Sparkles, Trash2, Wand2 } from 'lucide-react';
import { useAppStore } from '../../store';
import type { AppSettings, GalleryItem, ImageConstraintSettings, LocalModelProfile, LocalPromptTemplate, LogoAsset, LogoPlacement, Ratio, SizeChartColumn, SizeChartRow, UploadedImage } from '../../types';
import { assertEndpoint, endpointPayload, pickImages, ratioToSize } from '../../lib/client';
import { appendProjectOutputLanguage } from '../../lib/language';
import { assetFileUrl, loadImageFromFile } from '../../lib/imageStorage';
import { Field, type Option } from '../forms/FormControls';
import { ratios } from '../../prompts/catalog';

// 模块共享组件与生成辅助：原位于 main.tsx，阶段二起抽出供各模块文件复用。
export function ratioOptions(): Array<Option<Ratio>> {
  return ratios.map((value) => ({ value, label: value }));
}

export function ModelProfilePanel(props: {
  modelProfile: string;
  setModelProfile: (value: string) => void;
  fitText: string;
  setFitText: (value: string) => void;
  modelImages?: UploadedImage[];
  setModelImages?: (images: UploadedImage[]) => void;
  modelReferenceTarget?: string;
}) {
  const modelProfiles = useAppStore((state) => state.modelProfiles);
  const addModelProfile = useAppStore((state) => state.addModelProfile);
  const removeModelProfile = useAppStore((state) => state.removeModelProfile);
  const [selectedProfileId, setSelectedProfileId] = React.useState('');
  const [profileName, setProfileName] = React.useState('');
  const selectedProfile = modelProfiles.find((profile) => profile.id === selectedProfileId);

  const applyProfile = (profile: LocalModelProfile) => {
    props.setModelProfile(profile.modelProfile);
    props.setFitText(profile.fitText);
  };

  const saveProfile = () => {
    const name = profileName.trim() || `模特档案 ${new Date().toLocaleString()}`;
    const profile: LocalModelProfile = {
      id: crypto.randomUUID(),
      name,
      modelProfile: props.modelProfile.trim(),
      fitText: props.fitText.trim(),
      createdAt: Date.now()
    };
    addModelProfile(profile);
    setSelectedProfileId(profile.id);
    setProfileName('');
  };

  const deleteSelected = () => {
    if (!selectedProfile || selectedProfile.builtin) return;
    removeModelProfile(selectedProfile.id);
    setSelectedProfileId('');
  };

  return (
    <div className="profile-library">
      <div className="profile-library-head">
        <strong>本地模特档案</strong>
        <span>{modelProfiles.length} 个档案</span>
      </div>
      <div className="profile-library-row">
        <select
          value={selectedProfileId}
          onChange={(event) => {
            const profile = modelProfiles.find((item) => item.id === event.target.value);
            setSelectedProfileId(event.target.value);
            if (profile) applyProfile(profile);
          }}
        >
          <option value="">选择模特/版型档案</option>
          {modelProfiles.map((profile) => (
            <option key={profile.id} value={profile.id}>
              {profile.builtin ? '内置 / ' : ''}{profile.name}
            </option>
          ))}
        </select>
        <button className="btn" type="button" disabled={!selectedProfile} onClick={() => selectedProfile && applyProfile(selectedProfile)}>
          <PackageCheck size={16} /> 套用
        </button>
      </div>
      <div className="profile-library-row">
        <input value={profileName} onChange={(event) => setProfileName(event.target.value)} placeholder="保存为档案名称" />
        <button className="btn" type="button" disabled={!props.modelProfile.trim()} onClick={saveProfile}>
          <Save size={16} /> 保存当前
        </button>
        <button className="btn ghost" type="button" disabled={!selectedProfile || selectedProfile.builtin} onClick={deleteSelected}>
          <Eraser size={16} /> 删除
        </button>
      </div>
      {props.setModelImages && (
        <details className="model-reference-picker">
          <summary>
            <span>模特参考图（可选）</span>
            <small>{(props.modelImages?.length || 0) > 0 ? '已上传 1 张' : '未上传时使用文字档案'}</small>
          </summary>
          <div className="model-reference-picker-body">
            <p>只参考模特的脸型、发型、肤色和体型，不复制参考图原本穿着的衣服。</p>
            <ImagePicker
              images={props.modelImages || []}
              setImages={props.setModelImages}
              max={1}
              label="上传模特图片"
              targetModule={props.modelReferenceTarget}
              kind="model"
            />
          </div>
        </details>
      )}
    </div>
  );
}

export function PromptTemplatePanel(props: {
  scope: string;
  value: string;
  onApply: (value: string) => void;
  label?: string;
  secondary?: { label: string; value: string; onApply: (value: string) => void };
}) {
  const promptTemplates = useAppStore((state) => state.promptTemplates);
  const addPromptTemplate = useAppStore((state) => state.addPromptTemplate);
  const removePromptTemplate = useAppStore((state) => state.removePromptTemplate);
  const [templateName, setTemplateName] = React.useState('');
  const [selectedId, setSelectedId] = React.useState('');
  const [targetPosition, setTargetPosition] = React.useState<'primary' | 'secondary'>('primary');
  const scopedTemplates = promptTemplates.filter((item) => item.scope === props.scope || item.scope === '通用业务指令');
  const selectedTemplate = scopedTemplates.find((item) => item.id === selectedId);
  const activeTarget = targetPosition === 'secondary' && props.secondary
    ? props.secondary
    : { label: props.label || props.scope, value: props.value, onApply: props.onApply };

  const saveTemplate = () => {
    const content = activeTarget.value.trim();
    if (!content) return;
    const template: LocalPromptTemplate = {
      id: crypto.randomUUID(),
      name: templateName.trim() || `${activeTarget.label} ${new Date().toLocaleString()}`,
      scope: props.scope,
      content,
      createdAt: Date.now()
    };
    addPromptTemplate(template);
    setSelectedId(template.id);
    setTemplateName('');
  };

  return (
    <div className="prompt-template-library">
      <div className="profile-library-head">
        <strong>本地业务指令模板</strong>
        {props.secondary && (
          <label className="prompt-template-target" title="选择模板保存和套用的位置">
            <select
              aria-label="模板保存和套用位置"
              value={targetPosition}
              onChange={(event) => setTargetPosition(event.target.value as 'primary' | 'secondary')}
            >
              <option value="primary">目标：{props.label || '主要要求'}</option>
              <option value="secondary">目标：{props.secondary.label}</option>
            </select>
          </label>
        )}
        <span>{scopedTemplates.length} 条</span>
      </div>
      <div className="profile-library-row">
        <select
          value={selectedId}
          onChange={(event) => {
            const template = scopedTemplates.find((item) => item.id === event.target.value);
            setSelectedId(event.target.value);
            if (template) activeTarget.onApply(template.content);
          }}
        >
          <option value="">选择可复用指令</option>
          {scopedTemplates.map((template) => (
            <option key={template.id} value={template.id}>{template.scope} / {template.name}</option>
          ))}
        </select>
        <button className="btn" type="button" disabled={!selectedTemplate} onClick={() => selectedTemplate && activeTarget.onApply(selectedTemplate.content)}>
          <PackageCheck size={16} /> 套用
        </button>
      </div>
      <div className="profile-library-row">
        <input value={templateName} onChange={(event) => setTemplateName(event.target.value)} placeholder={`保存${activeTarget.label}模板名`} />
        <button className="btn" type="button" disabled={!activeTarget.value.trim()} onClick={saveTemplate}>
          <Save size={16} /> 保存当前
        </button>
        <button className="btn ghost" type="button" disabled={!selectedTemplate} onClick={() => {
          if (!selectedTemplate) return;
          removePromptTemplate(selectedTemplate.id);
          setSelectedId('');
        }}>
          <Eraser size={16} /> 删除
        </button>
      </div>
    </div>
  );
}

export const REFERENCE_LABEL_SUGGESTIONS = ['正面', '背面', '侧面', '领口', '袖口', '裆部', '脚口', '面料', '印花', '吊牌'];
export const MODEL_LABEL_SUGGESTIONS = ['正脸', '半身', '全身', '发型', '肤色', '体型'];

export function ImagePicker(props: { images: UploadedImage[]; setImages: (images: UploadedImage[]) => void; max?: number; label?: string; targetModule?: string; kind?: 'model' }) {
  const max = props.max ?? 10;
  const gallery = useAppStore((state) => state.gallery);
  const pendingAssetUses = useAppStore((state) => state.pendingAssetUses);
  const consumePendingAssetUses = useAppStore((state) => state.consumePendingAssetUses);
  const targetModule = props.targetModule || props.label || '通用参考图';
  const labelSuggestions = props.kind === 'model' ? MODEL_LABEL_SUGGESTIONS : REFERENCE_LABEL_SUGGESTIONS;
  const galleryImages = React.useMemo(
    () => gallery.filter((item) => item.type === 'image' && (item.dataUrl || item.filePath)).slice(0, 24),
    [gallery]
  );
  const [assetsOpen, setAssetsOpen] = React.useState(false);
  const setLimitedImages = (images: UploadedImage[]) => {
    const withDefaults = props.kind === 'model'
      ? images.map((image) => ({ ...image, referenceLabel: image.referenceLabel?.trim() || '模特身份参考' }))
      : images;
    const deduped = withDefaults.filter((image, index, list) => list.findIndex((item) => item.dataUrl === image.dataUrl) === index);
    props.setImages(deduped.slice(-max));
  };
  const add = async () => {
    const picked = await pickImages();
    setLimitedImages([...props.images, ...picked]);
  };
  const addFromGallery = async (item: GalleryItem) => {
    const dataUrl = item.dataUrl || (item.filePath ? await loadImageFromFile(item.filePath) : null);
    if (!dataUrl) return;
    setLimitedImages([
      ...props.images.filter((image) => image.dataUrl !== dataUrl),
      { 
        id: crypto.randomUUID(), 
        filename: item.filename, 
        dataUrl,
        referenceNote: item.note
      }
    ]);
  };
  const updateImageField = (id: string, field: 'referenceLabel' | 'referenceNote', value: string) => {
    props.setImages(props.images.map((img) => 
      img.id === id ? { ...img, [field]: value } : img
    ));
  };
  const removeImage = (id: string) => {
    props.setImages(props.images.filter((img) => img.id !== id));
  };
  React.useEffect(() => {
    const pending = consumePendingAssetUses(targetModule);
    if (pending.length === 0) return;
    setLimitedImages([
      ...props.images,
      ...pending.map((item) => ({ id: crypto.randomUUID(), filename: item.filename, dataUrl: item.dataUrl }))
    ]);
  }, [pendingAssetUses, targetModule, consumePendingAssetUses, props.images]);
  return (
    <div className="uploader">
      <div className="upload-actions">
        <button className="btn" type="button" onClick={add}>
          <ImagePlus size={16} /> {props.label || '上传参考图'}
        </button>
        <button className="btn ghost" type="button" disabled={galleryImages.length === 0} onClick={() => setAssetsOpen((open) => !open)}>
          <PackageCheck size={16} /> 从资产库加入
        </button>
        <button className="btn ghost" type="button" onClick={() => props.setImages([])}>
          <Eraser size={16} /> 清空
        </button>
      </div>
      <div className="reference-card-list">
        {props.images.map((img, idx) => (
          <div key={img.id} className="reference-card">
            <div className="reference-card-thumb">
              <img src={img.dataUrl} alt={img.filename} />
            </div>
            <div className="reference-card-body">
              <div className="reference-card-name">{idx + 1}. {img.filename}</div>
              <div className="reference-card-fields">
                <div className="reference-card-field">
                  <label>{props.kind === 'model' ? '模特特征' : '角度/部位'}</label>
                  <input
                    type="text"
                    value={img.referenceLabel || ''}
                    onChange={(e) => updateImageField(img.id, 'referenceLabel', e.target.value)}
                    placeholder={props.kind === 'model' ? '正脸/全身/发型...' : '正面/背面/侧面...'}
                  />
                </div>
                <div className="reference-card-field">
                  <label>备注</label>
                  <textarea
                    value={img.referenceNote || ''}
                    onChange={(e) => updateImageField(img.id, 'referenceNote', e.target.value)}
                    placeholder="补充说明..."
                    rows={1}
                  />
                </div>
                <div className="reference-label-suggestions">
                  {labelSuggestions.map((label) => (
                    <button
                      key={label}
                      type="button"
                      className="reference-label-suggestion"
                      onClick={() => updateImageField(img.id, 'referenceLabel', label)}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="reference-card-actions">
              <button
                type="button"
                className="reference-card-delete"
                onClick={() => removeImage(img.id)}
                title="删除这张参考图"
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
      {assetsOpen && (
        <div className="asset-picker">
          <div className="asset-picker-grid">
            {galleryImages.map((item) => (
              <button className="asset-pick-card" type="button" key={item.id} onClick={() => addFromGallery(item)} title={`${item.moduleName} / ${item.filename}`}>
                <img src={item.dataUrl || assetFileUrl(item.filePath!)} alt={item.filename} loading="lazy" />
                <span>{item.moduleName}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function LogoPicker(props: { logo: LogoAsset | null; setLogo: (logo: LogoAsset | null) => void }) {
  const handleUpload = async () => {
    const picked = await pickImages();
    if (picked.length > 0) {
      const file = picked[0];
      props.setLogo({
        id: crypto.randomUUID(),
        filename: file.filename,
        dataUrl: file.dataUrl,
        placement: 'top_right'
      });
    }
  };
  const handlePlacementChange = (placement: LogoPlacement) => {
    if (props.logo) {
      props.setLogo({ ...props.logo, placement });
    }
  };
  const handleDelete = () => {
    props.setLogo(null);
  };
  return (
    <div className="logo-picker">
      <div className="logo-picker-header">
        <span className="logo-picker-title">品牌 Logo</span>
      </div>
      {props.logo ? (
        <div className="logo-picker-content">
          <div className="logo-thumb">
            <img src={props.logo.dataUrl} alt={props.logo.filename} />
          </div>
          <div className="logo-fields">
            <div className="logo-filename">{props.logo.filename}</div>
            <select
              className="logo-placement-select"
              value={props.logo.placement}
              onChange={(e) => handlePlacementChange(e.target.value as LogoPlacement)}
            >
              {Object.entries(LOGO_PLACEMENT_LABELS).map(([value, label]) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
          </div>
          <div className="logo-actions">
            <button type="button" className="logo-delete-btn" onClick={handleDelete} title="删除 Logo">
              <Trash2 size={14} />
            </button>
          </div>
        </div>
      ) : (
        <button type="button" className="logo-upload-btn" onClick={handleUpload}>
          <ImagePlus size={14} /> 上传 Logo
        </button>
      )}
    </div>
  );
}

export function PromptPreview({ prompt }: { prompt: string }) {
  return <textarea className="prompt-preview" value={prompt} readOnly />;
}

export function buildReferenceImageContext(images: UploadedImage[]): string {
  if (!images || images.length === 0) return '';
  let result = '\n\n参考图说明：';
  images.forEach((img, idx) => {
    const label = img.referenceLabel?.trim() || '未指定';
    const note = img.referenceNote?.trim() || '未指定';
    result += `\n${idx + 1}. ${img.filename}\n   角度/部位：${label}\n   备注：${note}`;
  });
  return result;
}

export function buildModelReferenceContext(modelImages?: UploadedImage[]): string {
  if (!modelImages || modelImages.length === 0) {
    return '\n\n模特使用规则：\n- 本次没有上传模特参考图，按文字模特档案生成符合所选人群段的模特。';
  }
  const items = modelImages.map((img, idx) => {
    const label = img.referenceLabel?.trim() || '模特身份参考';
    const note = img.referenceNote?.trim() || '未补充';
    return `${idx + 1}. ${img.filename}；参考特征：${label}；备注：${note}`;
  });
  return `

[MODEL REFERENCE IMAGE - IDENTITY ONLY]
模特参考图：
${items.join(' ')}

严格角色隔离：
- 商品参考图是服装颜色、图案、版型、面料和结构的唯一依据。
- 模特参考图只控制脸型、发型、肤色、年龄感、体型和整体人物气质。
- 严禁复制模特参考图里原本穿着的衣服、鞋帽、配饰、品牌、文字或背景。
- 最终必须给模特换上商品参考图中的准确服装。
- 最终人物必须符合文字模特档案所选人群段的真实身材比例、年龄感与得体姿势；如果模特参考图的人群段与文字档案不符，不得复制不符的体型和姿态。`;
}

export const LOGO_PLACEMENT_LABELS: Record<LogoPlacement, string> = {
  none: '不放置',
  top_left: '左上角',
  top_right: '右上角',
  bottom_left: '左下角',
  bottom_right: '右下角',
  top_center: '顶部居中',
  bottom_center: '底部居中'
};

export function buildLogoContext(logo: LogoAsset | null): string {
  if (!logo || logo.placement === 'none') return '';
  const placementLabel = LOGO_PLACEMENT_LABELS[logo.placement];
  return `

品牌 Logo 要求：
- Logo 文件：${logo.filename}
- 放置位置：${placementLabel}
- Logo 只作为小型品牌标识，不要变成衣服图案，不要大面积铺满，不要影响商品主体。`;
}

export function buildSizeChartContext(columns: SizeChartColumn[], rows: SizeChartRow[]): string {
  if (!columns || columns.length === 0 || !rows || rows.length === 0) return '';
  let hasData = false;
  rows.forEach(row => {
    columns.forEach(col => {
      if (row.values[col.id]?.trim()) hasData = true;
    });
  });
  if (!hasData) return '';
  let result = '\n\n尺码表参考：\n';
  result += '| ' + columns.map(col => col.label).join(' | ') + ' |\n';
  result += '| ' + columns.map(() => '-').join(' | ') + ' |\n';
  rows.forEach(row => {
    result += '| ' + columns.map(col => row.values[col.id]?.trim() || '-').join(' | ') + ' |\n';
  });
  result += '\n提示：尺码表只作为详情页内容参考，必须尊重用户填写的数据，不要自行编造尺码。';
  return result;
}

export const defaultImageConstraints: ImageConstraintSettings = {
  enabled: true,
  lockColor: true,
  lockPattern: true,
  lockConstruction: true,
  cleanCommercial: true,
  familySafety: true,
  qualityReport: true,
  extraNegative: ''
};

export function imageConstraints(settings: AppSettings): ImageConstraintSettings {
  return { ...defaultImageConstraints, ...settings.imageConstraints };
}

export function withImageConstraints(prompt: string, settings: AppSettings): string {
  const constraints = imageConstraints(settings);
  // 全项目生成语言（第二层）：所有生图 prompt 末尾统一追加输出语言块，与主进程兜底注入靠标记去重
  const { uiLanguage, uiLanguageCustom } = useAppStore.getState();
  if (!constraints.enabled) return appendProjectOutputLanguage(prompt, uiLanguage, uiLanguageCustom);
  const lines = [
    '',
    '[GLOBAL IMAGE GENERATION CONSTRAINTS - APPLY TO THIS TASK]',
    'Use the uploaded reference product as the source of truth and keep the output focused on the requested commercial ecommerce image task.',
    '- Clarity: the final image must be sharp and crystal clear, with clean crisp edges, preserved fine texture and fabric weave details, fully readable in-image text, no compression artifacts, no softness or blurry edges anywhere.',
    constraints.lockColor ? '- Color lock: preserve the exact garment/product color family, saturation, contrast and color blocking from the reference. Do not drift to another color.' : '',
    constraints.lockPattern ? '- Pattern lock: preserve prints, embroidery, logos, graphics, motifs, stripe/check direction, placement, scale and count. Do not remove, mirror, duplicate or simplify them.' : '',
    constraints.lockConstruction ? '- Construction lock: preserve collar, neckline, sleeves, cuffs, hem, waistband, pockets, buttons, zippers, snaps, drawstrings, placket, seams, pleats, trims and closure method.' : '',
    constraints.cleanCommercial ? '- Clean ecommerce output: no watermark, no fake platform UI, no fake brand logo, no QR code, no unreadable gibberish text, no overdecorated border unless explicitly requested.' : '',
    constraints.familySafety ? '- Family fit & modesty mode: adults must keep realistic body types (core sizes XL-4XL) with honest relaxed fit, never slimmed or tightened; children/teens wear complete sets with age-appropriate, modest presentation. Category boundary: no briefs, bras or camisole lingerie. Avoid medical claims and absolute warmth/health claims unless proven by real label information.' : '',
    constraints.extraNegative.trim() ? `- Extra negative constraints: ${constraints.extraNegative.trim()}` : '',
    constraints.qualityReport ? '- After the image instruction, internally check: color drift, pattern loss, changed hardware, changed silhouette, immodest or segment-mismatched presentation, unreadable text and platform suitability before finalizing.' : ''
  ].filter(Boolean);
  return appendProjectOutputLanguage(`${prompt}\n${lines.join('\n')}`, uiLanguage, uiLanguageCustom);
}

export function ImageConstraintPanel() {
  const settings = useAppStore((state) => state.settings);
  const updateSettings = useAppStore((state) => state.updateSettings);
  const constraints = imageConstraints(settings);
  const updateConstraint = (patch: Partial<ImageConstraintSettings>) => {
    updateSettings({ imageConstraints: { ...constraints, ...patch } });
  };
  return (
    <details className="constraint-panel">
      <summary>全局生图约束</summary>
      <div className="constraint-grid">
        <label><input type="checkbox" checked={constraints.enabled} onChange={(event) => updateConstraint({ enabled: event.target.checked })} /> 启用</label>
        <label><input type="checkbox" checked={constraints.lockColor} onChange={(event) => updateConstraint({ lockColor: event.target.checked })} /> 颜色锁定</label>
        <label><input type="checkbox" checked={constraints.lockPattern} onChange={(event) => updateConstraint({ lockPattern: event.target.checked })} /> 图案/印花锁定</label>
        <label><input type="checkbox" checked={constraints.lockConstruction} onChange={(event) => updateConstraint({ lockConstruction: event.target.checked })} /> 结构件锁定</label>
        <label><input type="checkbox" checked={constraints.cleanCommercial} onChange={(event) => updateConstraint({ cleanCommercial: event.target.checked })} /> 平台干净图</label>
        <label><input type="checkbox" checked={constraints.familySafety} onChange={(event) => updateConstraint({ familySafety: event.target.checked })} /> 全家穿着得体与安全</label>
        <label><input type="checkbox" checked={constraints.qualityReport} onChange={(event) => updateConstraint({ qualityReport: event.target.checked })} /> 生成前质检</label>
      </div>
      <Field label="额外负面词">
        <textarea value={constraints.extraNegative} onChange={(event) => updateConstraint({ extraNegative: event.target.value })} placeholder="例如：no extra buttons, no missing snaps, no unsafe small objects..." />
      </Field>
    </details>
  );
}

export function readImageSize(dataUrl: string): Promise<{ width: number; height: number }> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve({ width: image.naturalWidth || image.width, height: image.naturalHeight || image.height });
    image.onerror = () => reject(new Error('图片尺寸读取失败'));
    image.src = dataUrl;
  });
}

export function useGenerateState() {
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState('');
  const [message, setMessage] = React.useState('');
  return { busy, setBusy, error, setError, message, setMessage };
}

export async function runImageGeneration(args: {
  settings: AppSettings;
  state: ReturnType<typeof useGenerateState>;
  images: UploadedImage[];
  modelImages?: UploadedImage[];
  logo?: LogoAsset | null;
  prompt: string;
  ratio: Ratio;
  moduleName: string;
  filenamePrefix: string;
  addGalleryItem: (item: Omit<GalleryItem, 'id' | 'createdAt'>) => Promise<GalleryItem>;
  requireImages?: boolean;
  message?: string;
}) {
  const endpoint = args.settings.image;
  const endpointError = assertEndpoint(endpoint, '图像模型');
  if (endpointError) {
    args.state.setError(endpointError);
    return;
  }
  if (args.requireImages !== false && args.images.length === 0) {
    args.state.setError('请至少上传一张服装或场景参考图');
    return;
  }

  args.state.setBusy(true);
  args.state.setError('');
  args.state.setMessage(args.message || '正在生成...');
  const modelContext = args.modelImages !== undefined ? buildModelReferenceContext(args.modelImages) : '';
  const finalPrompt = withImageConstraints(args.prompt + buildReferenceImageContext(args.images) + modelContext + buildLogoContext(args.logo || null), args.settings);
  const targetSize = ratioToSize(args.ratio, args.settings.imageResolution);
  const referenceImages = [...args.images.map((img) => img.dataUrl), ...(args.modelImages || []).map((img) => img.dataUrl)];
  if (args.logo?.dataUrl) referenceImages.push(args.logo.dataUrl);
  const res = await window.cloudatlas.generateImage({
    ...endpointPayload(endpoint),
    prompt: finalPrompt,
    referenceImages,
    aspectRatio: args.ratio,
    size: targetSize,
    resolution: args.settings.imageResolution,
    thinkingMode: args.settings.thinkingMode
  });
  args.state.setBusy(false);
  if (!res.success || !res.images?.[0]) {
    args.state.setError(res.error || '生成失败，接口没有返回图片');
    return;
  }
  const size = await readImageSize(res.images[0]).catch(() => null);
  await args.addGalleryItem({
    type: 'image',
    moduleName: args.moduleName,
    filename: `${args.filenamePrefix}_${Date.now()}.png`,
    dataUrl: res.images[0],
    prompt: finalPrompt,
    width: size?.width,
    height: size?.height,
    targetSize,
    targetResolution: args.settings.imageResolution,
    sourceImageDataUrl: args.images[0]?.dataUrl,
    sourceImageFilename: args.images[0]?.filename,
    sourceImageLabel: '原始参考图'
  });
  args.state.setMessage('生成完成，已进入右侧资产库');
}

export async function runTextAnalysis(args: {
  settings: AppSettings;
  state: ReturnType<typeof useGenerateState>;
  images: UploadedImage[];
  logo?: LogoAsset | null;
  sizeColumns?: SizeChartColumn[];
  sizeRows?: SizeChartRow[];
  prompt: string;
  moduleName: string;
  filenamePrefix: string;
  addGalleryItem: (item: Omit<GalleryItem, 'id' | 'createdAt'>) => Promise<GalleryItem>;
  setResultText: (text: string) => void;
  requireImages?: boolean;
  message?: string;
}) {
  const endpoint = args.settings.vision;
  const endpointError = assertEndpoint(endpoint, '视觉/文本模型');
  if (endpointError) {
    args.state.setError(endpointError);
    return;
  }
  if (args.requireImages !== false && args.images.length === 0) {
    args.state.setError('请至少上传一张商品、参考或场景图片');
    return;
  }

  args.state.setBusy(true);
  args.state.setError('');
  args.state.setMessage(args.message || '正在分析并生成文本...');
  const sizeContext = buildSizeChartContext(args.sizeColumns || [], args.sizeRows || []);
  const finalPrompt = args.prompt + buildReferenceImageContext(args.images) + buildLogoContext(args.logo || null) + sizeContext;
  const referenceImages = [...args.images.map((img) => img.dataUrl)];
  if (args.logo?.dataUrl) referenceImages.push(args.logo.dataUrl);
  const res = await window.cloudatlas.analyzeImage({
    ...endpointPayload(endpoint),
    prompt: finalPrompt,
    referenceImages,
    images: referenceImages,
    temperature: 0.35
  });
  args.state.setBusy(false);
  if (!res.success || !res.text?.trim()) {
    args.state.setError(res.error || '文本生成失败，接口没有返回内容');
    return;
  }
  args.setResultText(res.text);
  args.addGalleryItem({
    type: 'text',
    moduleName: args.moduleName,
    filename: `${args.filenamePrefix}_${Date.now()}.txt`,
    text: res.text,
    prompt: finalPrompt
  });
  args.state.setMessage(`${args.moduleName}已生成，并进入右侧资产库`);
}

export function ModuleShell(props: {
  title: string;
  moduleName: string;
  busy: boolean;
  error: string;
  message: string;
  prompt: string;
  images?: UploadedImage[];
  modelImages?: UploadedImage[];
  logo?: LogoAsset | null;
  onGenerate: () => void;
  secondaryAction?: { label: string; onClick: () => void };
  children: React.ReactNode;
}) {
  const savePrompt = () => {
    void window.cloudatlas.saveFile({ content: props.prompt, defaultName: `prompt_${Date.now()}.txt` });
  };

  return (
    <div className="workbench">
      <section className="module-card controls">
        <div className="module-title"><h2>{props.title}</h2></div>
        <div className="process-strip" aria-label="业务流程">
          <span><b>01</b> 素材</span>
          <span><b>02</b> 指令</span>
          <span><b>03</b> 生成</span>
          <span><b>04</b> 入库</span>
        </div>
        {props.children}
        <ImageConstraintPanel />
        <div className="actions">
          <button className="btn primary" type="button" disabled={props.busy} onClick={props.onGenerate}>
            <Wand2 size={17} /> {props.busy ? '处理中...' : '立即生成'}
          </button>
          {props.secondaryAction && (
            <button className="btn" type="button" disabled={props.busy} onClick={props.secondaryAction.onClick}>
              <Film size={17} /> {props.secondaryAction.label}
            </button>
          )}
        </div>
        {props.error && <div className="alert error">{props.error}</div>}
        {props.message && <div className="alert ok">{props.message}</div>}
        <details className="prompt-details">
          <summary>查看当前生成指令</summary>
          <PromptPreview prompt={withImageConstraints(props.prompt + buildReferenceImageContext(props.images || []) + (props.modelImages !== undefined ? buildModelReferenceContext(props.modelImages) : '') + buildLogoContext(props.logo || null), useAppStore.getState().settings)} />
        </details>
      </section>
      <WorkbenchResultArea moduleName={props.moduleName} busy={props.busy} message={props.message} />
    </div>
  );
}

export const WORKBENCH_RESULT_ALIASES: Record<string, string[]> = {
  '设计师': ['设计师', '设计师2'],
  '详情页': ['详情页', '详情页长图', '详情页说明', '详情页自定义预设'],
  '短视频': ['短视频', '视频大师故事板', '视频分镜重绘', '视频逐帧分析', '视频商品适配'],
  '服装文案': ['服装文案', '视觉文案'],
  '企划大脑': ['企划大脑']
};

export function matchesResultArea(itemModule: string | undefined, propModule: string): boolean {
  if (!itemModule) return false;
  if (itemModule === propModule) return true;
  if (itemModule.startsWith(propModule + ' /')) return true;
  const aliases = WORKBENCH_RESULT_ALIASES[propModule];
  if (aliases) {
    for (const alias of aliases) {
      if (itemModule === alias) return true;
      if (itemModule.startsWith(alias + ' /')) return true;
    }
  }
  return false;
}

export function WorkbenchResultArea(props: {
  moduleName?: string;
  busy?: boolean;
  message?: string;
  liveText?: string;
  children?: React.ReactNode;
}) {
  const gallery = useAppStore((state) => state.gallery);
  const items = React.useMemo(() => {
    if (!props.moduleName) return [];
    return gallery
      .filter((item) => matchesResultArea(item.moduleName, props.moduleName!))
      .sort((a, b) => b.createdAt - a.createdAt);
  }, [gallery, props.moduleName]);
  const latestImage = items.find((item) => item.type === 'image' && (item.dataUrl || item.filePath)) || null;
  const latestVideo = items.find((item) => item.type === 'video' && (item.dataUrl || item.filePath)) || null;
  const latestText = items.find((item) => item.type === 'text' && item.text) || null;
  // 优先：图片 > 视频 > 文本
  const latest = latestImage || latestVideo || latestText || null;
  const hasAny = items.length > 0;

  return (
    <section className="result-area" aria-label="生成结果预览">
      <div className="result-area-head">
        <h2>
          {props.busy ? <span className="pulse-dot" aria-hidden /> : null}
          生成结果
        </h2>
        <div className="meta">
          {latest ? (
            <>
              <b>{latest.filename}</b>
              {latest.type === 'image' && latest.width && latest.height ? (
                <span>· {latest.width}×{latest.height}</span>
              ) : null}
              {latest.type === 'video' ? <span>· 视频</span> : null}
              {latest.type === 'text' ? <span>· 文本</span> : null}
            </>
          ) : (
            <span>等待生成</span>
          )}
        </div>
      </div>
      <div className="result-area-body">
        {props.children}
        {!props.children && latestImage ? (
          <img src={latestImage.dataUrl || assetFileUrl(latestImage.filePath!)} alt={latestImage.filename} />
        ) : null}
        {!props.children && !latestImage && latestVideo ? (
          <video src={latestVideo.dataUrl || assetFileUrl(latestVideo.filePath!)} controls autoPlay />
        ) : null}
        {!props.children && !latestImage && !latestVideo && latestText ? (
          <pre>{latestText.text}</pre>
        ) : null}
        {!props.children && !latest && props.liveText ? <pre>{props.liveText}</pre> : null}
        {!props.children && !latest && !props.liveText && !props.busy ? (
          <div className="result-area-empty">
            <div className="ring">
              <Wand2 size={28} />
            </div>
            <b>等待首次生成</b>
            <p>完成左侧操作后，生成结果会出现在这里，并自动进入右侧资产库。</p>
          </div>
        ) : null}
        {!props.children && !latest && !props.liveText && props.busy ? (
          <div className="result-area-empty">
            <div className="ring">
              <Sparkles size={28} />
            </div>
            <b>正在生成</b>
            <p>{props.message || '请稍候，AI 正在处理请求...'}</p>
          </div>
        ) : null}
      </div>
      {latest ? (
        <div className="result-area-foot">
          <div className="meta">
            <b>{latest.moduleName}</b>
            {latest.targetSize ? <span> · {latest.targetSize}</span> : null}
            {latest.targetResolution ? <span> · {latest.targetResolution}</span> : null}
          </div>
          {!latestImage && !latestVideo && hasAny ? (
            <span className="result-area-foot-hint">提示：图片结果会优先显示</span>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}
