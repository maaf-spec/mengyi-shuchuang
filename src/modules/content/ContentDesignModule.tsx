import React from 'react';
import { Field, SelectField } from '../../components/forms/FormControls';
import type { Option } from '../../components/forms/FormControls';
import { ImagePicker, LogoPicker, PromptPreview, WorkbenchResultArea, buildLogoContext, buildReferenceImageContext, runTextAnalysis, useGenerateState } from '../../components/module/ModuleKit';
import { saveTextContent } from '../../lib/media';
import { buildContentDesignPrompt, contentDesignTasks } from '../../prompts/content';
import { useAppStore } from '../../store';
import type { LogoAsset, UploadedImage } from '../../types';
import { Save, Wand2 } from 'lucide-react';

export function TextBusinessModule(props: {
  title: string;
  taskLabel: string;
  tasks: ReadonlyArray<Option>;
  defaultTask: string;
  defaultValues: Record<string, string>;
  fields: Array<{ key: string; label: string; multiline?: boolean }>;
  buildPrompt: (args: Record<string, string>) => string;
  moduleName: string;
  filenamePrefix: string;
  processSteps: [string, string, string, string];
  requireImages?: boolean;
}) {
  const settings = useAppStore((state) => state.settings);
  const addGalleryItem = useAppStore((state) => state.addGalleryItem);
  const state = useGenerateState();
  const [images, setImages] = React.useState<UploadedImage[]>([]);
  const [logo, setLogo] = React.useState<LogoAsset | null>(null);
  const [task, setTask] = React.useState(props.defaultTask);
  const [values, setValues] = React.useState<Record<string, string>>(props.defaultValues);
  const [resultText, setResultText] = React.useState('');
  const prompt = props.buildPrompt({ ...values, task });

  const updateValue = (key: string, value: string) => setValues((current) => ({ ...current, [key]: value }));
  const generate = () => runTextAnalysis({
    settings,
    state,
    images,
    logo,
    prompt,
    moduleName: props.moduleName,
    filenamePrefix: props.filenamePrefix,
    addGalleryItem,
    setResultText,
    requireImages: props.requireImages,
    message: `正在生成${props.moduleName}...`
  });

  return (
    <div className="workbench">
      <section className="module-card controls">
        <div className="module-title"><h2>{props.title}</h2></div>
        <div className="process-strip" aria-label="业务流程">
          {props.processSteps.map((step, index) => <span key={step}><b>{String(index + 1).padStart(2, '0')}</b> {step}</span>)}
        </div>
        <ImagePicker images={images} setImages={setImages} targetModule="内容设计" />
        <LogoPicker logo={logo} setLogo={setLogo} />
        <SelectField label={props.taskLabel} value={task} options={props.tasks} onChange={setTask} />
        {props.fields.map((field) => (
          <Field key={field.key} label={field.label}>
            {field.multiline
              ? <textarea value={values[field.key] || ''} onChange={(event) => updateValue(field.key, event.target.value)} />
              : <input value={values[field.key] || ''} onChange={(event) => updateValue(field.key, event.target.value)} />}
          </Field>
        ))}
        <div className="actions">
          <button className="btn primary" type="button" disabled={state.busy} onClick={generate}>
            <Wand2 size={17} /> {state.busy ? '生成中...' : '生成方案'}
          </button>
          <button className="btn" type="button" disabled={!resultText} onClick={() => saveTextContent(resultText, `${props.filenamePrefix}_${Date.now()}.txt`)}>
            <Save size={17} /> 保存文本
          </button>
        </div>
        {state.error && <div className="alert error">{state.error}</div>}
        {state.message && <div className="alert ok">{state.message}</div>}
        <details className="prompt-details">
          <summary>查看当前业务指令</summary>
          <PromptPreview prompt={prompt + buildReferenceImageContext(images) + buildLogoContext(logo)} />
        </details>
      </section>
      <WorkbenchResultArea moduleName={props.moduleName} busy={state.busy} message={state.message} liveText={resultText} />
    </div>
  );
}

export function ContentDesignModule() {
  return (
    <TextBusinessModule
      title="内容设计"
      taskLabel="内容任务"
      tasks={contentDesignTasks}
      defaultTask="xiaohongshu"
      defaultValues={{
        platform: '小红书/抖音/微信',
        audience: '全家自用人群、成人大码人群、中老年保暖人群、给父母送礼人群和店铺老客',
        tone: '真实、有画面感、有转化力',
        customPrompt: ''
      }}
      fields={[
        { key: 'platform', label: '发布平台' },
        { key: 'audience', label: '目标人群' },
        { key: 'tone', label: '表达风格' },
        { key: 'customPrompt', label: '补充要求', multiline: true }
      ]}
      buildPrompt={(args) => buildContentDesignPrompt({
        task: args.task,
        platform: args.platform,
        audience: args.audience,
        tone: args.tone,
        customPrompt: args.customPrompt
      })}
      moduleName="内容设计"
      filenamePrefix="content_design"
      processSteps={['商品图', '内容策略', '文案脚本', '入库']}
    />
  );
}
