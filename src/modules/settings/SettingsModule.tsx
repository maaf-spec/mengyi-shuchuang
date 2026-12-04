import React from 'react';
import { Field, SelectField } from '../../components/forms/FormControls';
import { ImageConstraintPanel } from '../../components/module/ModuleKit';
import { buildSettingsSummary, cloneSettings, endpointHealth } from '../../lib/generation';
import { UI_LANGUAGE_OPTIONS, uiLanguageLabel } from '../../lib/language';
import { useAppStore } from '../../store';
import { normalizeSpeechSettings } from '../../store/defaults';
import type { AppSettings, SpeechSettings } from '../../types';
import { Eraser, PackageCheck, Save } from 'lucide-react';

export function SettingsModule() {
  const settings = useAppStore((state) => state.settings);
  const updateSettings = useAppStore((state) => state.updateSettings);
  const uiLanguage = useAppStore((state) => state.uiLanguage);
  const uiLanguageCustom = useAppStore((state) => state.uiLanguageCustom);
  const setUiLanguage = useAppStore((state) => state.setUiLanguage);
  const setUiLanguageCustom = useAppStore((state) => state.setUiLanguageCustom);
  const endpointProfiles = useAppStore((state) => state.endpointProfiles);
  const addEndpointProfile = useAppStore((state) => state.addEndpointProfile);
  const removeEndpointProfile = useAppStore((state) => state.removeEndpointProfile);
  const exportProjectArchive = useAppStore((state) => state.exportProjectArchive);
  const importProjectArchive = useAppStore((state) => state.importProjectArchive);
  const [engineStatus, setEngineStatus] = React.useState('');
  const [archiveStatus, setArchiveStatus] = React.useState('');
  const [endpointProfileName, setEndpointProfileName] = React.useState('');
  const [selectedEndpointProfileId, setSelectedEndpointProfileId] = React.useState('');
  const selectedEndpointProfile = endpointProfiles.find((profile) => profile.id === selectedEndpointProfileId);
  const updateEndpoint = (key: 'image' | 'vision' | 'video', patch: Partial<AppSettings['image']>) => {
    updateSettings({ [key]: { ...settings[key], ...patch } } as Partial<AppSettings>);
  };
  const speech = normalizeSpeechSettings(settings.speech);
  const updateSpeech = (patch: Partial<SpeechSettings>) => {
    updateSettings({ speech: { ...speech, ...patch } });
  };
  const updateSpeechField = (key: keyof SpeechSettings) => (event: React.ChangeEvent<HTMLInputElement>) => {
    const nextValue = event.target.value;
    updateSpeech({ [key]: nextValue } as Partial<SpeechSettings>);
  };
  const speechVoiceOptions = ['alloy', 'echo', 'fable', 'onyx', 'nova', 'shimmer'].map((value) => ({ value, label: value }));
  const imagePresets = [
    { value: 'gpt-image-1', label: 'OpenAI 图像默认 gpt-image-1' },
    { value: 'grok-imagine-image-lite', label: 'Grok 生图 grok-imagine-image-lite' },
    { value: 'custom', label: '自定义模型名' }
  ];
  const endpointLabels: Record<'image' | 'vision' | 'video', string> = {
    image: '图像生成/编辑',
    vision: '视觉分析/文本',
    video: '视频生成'
  };
  const summary = buildSettingsSummary(settings, uiLanguageLabel(uiLanguage, uiLanguageCustom));
  const saveEndpointProfile = () => {
    const profile = addEndpointProfile({
      name: endpointProfileName.trim() || `接口配置 ${new Date().toLocaleString()}`,
      settings: cloneSettings(settings),
      note: [
        settings.image.model ? `图像：${settings.image.model}` : '',
        settings.vision.model ? `视觉：${settings.vision.model}` : '',
        settings.video.model ? `视频：${settings.video.model}` : ''
      ].filter(Boolean).join(' / ')
    });
    setSelectedEndpointProfileId(profile.id);
    setEndpointProfileName('');
  };
  const applyEndpointProfile = () => {
    if (!selectedEndpointProfile) return;
    // 全局生成语言是 store 独立状态、不在接口存档（AppSettings）内，套用存档不会覆盖当前语言设置（与自用版一致）
    updateSettings(cloneSettings(selectedEndpointProfile.settings));
  };
  const deleteEndpointProfile = () => {
    if (!selectedEndpointProfile) return;
    removeEndpointProfile(selectedEndpointProfile.id);
    setSelectedEndpointProfileId('');
  };
  const checkEngines = async () => {
    const [upscaleStatus, vectorStatus, ffmpegStatus] = await Promise.all([
      window.cloudatlas.checkUpscaleEngine(),
      window.cloudatlas.checkVectorizer(),
      window.cloudatlas.checkFfmpeg()
    ]);
    setEngineStatus([
      `RealESRGAN: ${upscaleStatus.available ? '可用' : `不可用${upscaleStatus.error ? ` - ${upscaleStatus.error}` : ''}`}`,
      `Vtracer: ${vectorStatus.available ? '可用' : `不可用${vectorStatus.error ? ` - ${vectorStatus.error}` : ''}`}`,
      `FFmpeg: ${ffmpegStatus.available ? '可用' : `不可用${ffmpegStatus.error ? ` - ${ffmpegStatus.error}` : ''}`}`
    ].join('\n'));
  };
  const saveSummary = () => {
    void window.cloudatlas.saveFile({ content: summary, defaultName: `cloudatlas_diagnostics_${Date.now()}.txt` });
  };
  const saveProjectArchive = () => {
    const archive = exportProjectArchive();
    void window.cloudatlas.saveFile({
      content: JSON.stringify(archive, null, 2),
      defaultName: `shuyi_project_archive_${Date.now()}.json`
    });
    setArchiveStatus(`已生成项目归档：${archive.gallery.length} 个资产，${archive.customDetailPresets.length} 个详情页预设，${archive.modelProfiles.length} 个模特档案，${archive.promptTemplates?.length || 0} 条业务指令模板`);
  };
  const restoreProjectArchive = async () => {
    setArchiveStatus('');
    const result = await window.cloudatlas.openProjectArchive();
    if (!result.success || !result.content) {
      if (!result.cancelled) setArchiveStatus(result.error || '项目归档读取失败');
      return;
    }
    try {
      const parsed = JSON.parse(result.content);
      if (parsed?.version !== 1) throw new Error('归档版本不兼容');
      importProjectArchive(parsed);
      setArchiveStatus(`已导入项目归档：${result.filename || 'archive.json'}`);
    } catch (error) {
      setArchiveStatus(error instanceof Error ? error.message : '项目归档解析失败');
    }
  };

  return (
    <div className="module-card settings-grid">
      <h2>本地模型设置</h2>
      <section className="settings-section endpoint-profile-section">
        <h3>接口配置存档</h3>
        <p className="section-note">把当前图像、视觉/文本、视频三组 Base URL、API Key、模型名和通用参数保存为本地档案，后续可一键套用。</p>
        <div className="profile-library-row">
          <input value={endpointProfileName} onChange={(event) => setEndpointProfileName(event.target.value)} placeholder="存档名称，例如：Grok中转 / OpenAI主线 / 备用线路" />
          <button className="btn primary" type="button" onClick={saveEndpointProfile}>
            <Save size={16} /> 保存当前配置
          </button>
        </div>
        <div className="profile-library-row">
          <select
            value={selectedEndpointProfileId}
            onChange={(event) => setSelectedEndpointProfileId(event.target.value)}
          >
            <option value="">选择接口配置存档</option>
            {endpointProfiles.map((profile) => (
              <option key={profile.id} value={profile.id}>{profile.name}</option>
            ))}
          </select>
          <button className="btn" type="button" disabled={!selectedEndpointProfile} onClick={applyEndpointProfile}>
            <PackageCheck size={16} /> 套用存档
          </button>
          <button className="btn ghost" type="button" disabled={!selectedEndpointProfile} onClick={deleteEndpointProfile}>
            <Eraser size={16} /> 删除
          </button>
        </div>
        <div className="endpoint-profile-list">
          {endpointProfiles.slice(0, 6).map((profile) => (
            <button
              className={`endpoint-profile-card ${selectedEndpointProfileId === profile.id ? 'active' : ''}`}
              type="button"
              key={profile.id}
              onClick={() => setSelectedEndpointProfileId(profile.id)}
            >
              <strong>{profile.name}</strong>
              <span>{profile.note || '未填写模型摘要'}</span>
              <small>{new Date(profile.updatedAt).toLocaleString()}</small>
            </button>
          ))}
          {endpointProfiles.length === 0 && (
            <div className="empty inline-empty">
              <b>还没有接口配置存档</b>
              <span>填好接口后点击“保存当前配置”，下次直接套用。</span>
            </div>
          )}
        </div>
      </section>
      {(['image', 'vision', 'video'] as const).map((key) => (
        <section className="settings-section" key={key}>
          <h3>{key === 'image' ? '图像生成/编辑' : key === 'vision' ? '视觉分析/文本' : '视频生成'}</h3>
          {key === 'image' && (
            <SelectField
              label="图像模型预设"
              value={imagePresets.find((item) => item.value === settings.image.model) ? settings.image.model : 'custom'}
              options={imagePresets}
              onChange={(value) => {
                if (value === 'custom') return;
                updateEndpoint('image', { model: value });
              }}
            />
          )}
          <Field label="Base URL"><input value={settings[key].baseUrl} onChange={(e) => updateEndpoint(key, { baseUrl: e.target.value })} placeholder="https://api.example.com/v1" /></Field>
          <Field label="API Key"><input type="password" value={settings[key].apiKey} onChange={(e) => updateEndpoint(key, { apiKey: e.target.value })} /></Field>
          <Field label="模型"><input value={settings[key].model} onChange={(e) => updateEndpoint(key, { model: e.target.value })} /></Field>
        </section>
      ))}
      <section className="settings-section">
        <h3>语音配音（TTS）</h3>
        <p className="section-note">短视频模块的 AI 配音走这里的模型，接口地址与 API Key 复用上方「视觉分析/文本」那一组（OpenAI 兼容口径 /v1/audio/speech）。声音克隆不内置：需要接口商先克隆出音色并提供 voice_id，填到下方后即可在短视频模块的「声音克隆」模式里使用。</p>
        <Field label="TTS 模型"><input value={speech.model} onChange={(e) => updateSpeech({ model: e.target.value })} placeholder="tts-1" /></Field>
        <SelectField
          label="默认音色"
          value={speechVoiceOptions.some((item) => item.value === speech.voice) ? speech.voice : 'custom'}
          options={[...speechVoiceOptions, { value: 'custom', label: '自定义音色名（在下方填写）' }]}
          onChange={(value) => {
            if (value !== 'custom') updateSpeech({ voice: value });
          }}
        />
        <Field label="自定义音色名"><input value={speechVoiceOptions.some((item) => item.value === speech.voice) ? '' : speech.voice} onChange={(e) => updateSpeech({ voice: e.target.value })} placeholder="接口商提供的其他音色名，没有可留空" /></Field>
        <Field label="克隆音色 ID（voice_id）"><input value={speech.cloneVoiceId} onChange={(e) => updateSpeech({ cloneVoiceId: e.target.value })} placeholder="声音克隆需要接口商提供克隆音色 ID，填入后即可用" /></Field>
        <Field label="克隆接口 Base URL"><input value={speech.cloneBaseUrl} onChange={(e) => updateSpeech({ cloneBaseUrl: e.target.value })} placeholder="留空复用视觉/文本接口；克隆服务是独立接口时填这里" /></Field>
        <Field label="克隆接口 API Key"><input type="password" value={speech.cloneApiKey} onChange={updateSpeechField('cloneApiKey')} placeholder="留空复用视觉/文本接口的 API Key" /></Field>
      </section>
      <section className="settings-section">
        <h3>通用参数</h3>
        <SelectField
          label="全项目生成语言"
          value={uiLanguage}
          options={UI_LANGUAGE_OPTIONS.map((item) => ({ value: item.value, label: item.label }))}
          onChange={setUiLanguage}
        />
        {uiLanguage === 'custom' && (
          <Field label="自定义语言名称"><input value={uiLanguageCustom} onChange={(event) => setUiLanguageCustom(event.target.value)} placeholder="例如：菲律宾语、荷兰语、土耳其语" /></Field>
        )}
        <p className="section-note">统一控制所有模块生成的文案、图片中文字、详情页标签和视频字幕；顶部栏也可随时切换。</p>
        <SelectField
          label="图片清晰度"
          value={settings.imageResolution}
          options={[
            { value: '1K', label: '1K' },
            { value: '2K', label: '2K' },
            { value: '4K', label: '4K' },
            { value: '720P', label: '720P' },
            { value: '1080P', label: '1080P' }
          ]}
          onChange={(value) => updateSettings({ imageResolution: value as AppSettings['imageResolution'] })}
        />
        <p className="section-note">1K速度快适合测试，2K推荐日常出图，4K更清晰速度慢，720P/1080P主要用于视频帧或横版图</p>
        <SelectField
          label="思考模式"
          value={settings.thinkingMode}
          options={['Off', 'Low', 'Medium', 'High'].map((value) => ({ value, label: value }))}
          onChange={(value) => updateSettings({ thinkingMode: value as AppSettings['thinkingMode'] })}
        />
      </section>
      <section className="settings-section">
        <h3>全局生图约束</h3>
        <p className="section-note">自动追加到平铺、室内、室外、修图、设计、海报、详情页、企划页和短视频故事板/分镜重绘的生图提示词里。</p>
        <ImageConstraintPanel />
      </section>
      <section className="settings-section">
        <h3>本地项目归档</h3>
        <p className="section-note">导出/导入当前业务数据，包括资产库、商品/SKU档案、发布/渠道计划、详情页自定义预设、模特档案、业务指令模板、生产任务看板和本地模型配置；归档文件保存在本机，可用于项目迁移与恢复。</p>
        <div className="diagnostic-toolbar">
          <button className="btn" type="button" onClick={saveProjectArchive}>
            <Save size={16} /> 导出项目归档
          </button>
          <button className="btn" type="button" onClick={restoreProjectArchive}>
            <PackageCheck size={16} /> 导入项目归档
          </button>
        </div>
        {archiveStatus && <pre className="status-box">{archiveStatus}</pre>}
      </section>
      <section className="settings-section">
        <h3>配置诊断</h3>
        <div className="diagnostic-grid">
          {(['image', 'vision', 'video'] as const).map((key) => {
            const health = endpointHealth(settings[key]);
            return (
              <div className={`diagnostic-card ${health.ready ? 'ready' : ''}`} key={key}>
                <strong>{endpointLabels[key]}</strong>
                <span>Base URL：{health.baseUrl || '未填写'}</span>
                <span>API Key：{health.apiKeyMasked}</span>
                <span>模型：{health.model || '未填写'}</span>
                <b>{health.ready ? '已就绪' : '待配置'}</b>
              </div>
            );
          })}
        </div>
        <div className="diagnostic-toolbar">
          <button className="btn" type="button" onClick={checkEngines}>检测本地引擎</button>
          <button className="btn" type="button" onClick={saveSummary}>保存诊断摘要</button>
        </div>
        {engineStatus && <pre className="status-box">{engineStatus}</pre>}
        <pre className="status-box">{summary}</pre>
      </section>
    </div>
  );
}
