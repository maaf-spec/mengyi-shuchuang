import React from 'react';
import { Field } from '../../components/forms/FormControls';
import { assetFileUrl } from '../../lib/imageStorage';
import { saveTextContent } from '../../lib/media';
import { buildChannelContentBrief, buildChannelPlanManifest, buildSkuChannelPlanPack } from '../../lib/reports/channel';
import { buildBusinessDeliveryAuditReport, buildProductionProgressReport, buildProductionTaskManifest, channelPlanStatusLabels, channelPlanStatusOptions, productionStatusLabels, productionStatusOptions } from '../../lib/reports/production';
import { assetBelongsToSku, buildLaunchWaveReport, buildSkuDeliveryPackage, buildSkuProductionBrief, buildSkuProductionTaskPack, buildSkuProfileManifest, channelPlanBelongsToSku, taskBelongsToSku } from '../../lib/reports/sku';
import { fabricWeightTiers } from '../../prompts/catalog';
import { buildWorkspacePrompt, workspaceTasks } from '../../prompts/content';
import { useAppStore } from '../../store';
import type { ChannelPlan, ChannelPlanStatus, LocalSkuProfile, ProductionTaskStatus } from '../../types';
import { TextBusinessModule } from '../content/ContentDesignModule';
import { AlertTriangle, CheckCircle2, ClipboardList, Eraser, PackageCheck, Route, Sparkles } from 'lucide-react';

export function WorkspaceModule() {
  const gallery = useAppStore((state) => state.gallery);
  const addGalleryItem = useAppStore((state) => state.addGalleryItem);
  const skuProfiles = useAppStore((state) => state.skuProfiles);
  const addSkuProfile = useAppStore((state) => state.addSkuProfile);
  const updateSkuProfile = useAppStore((state) => state.updateSkuProfile);
  const removeSkuProfile = useAppStore((state) => state.removeSkuProfile);
  const channelPlans = useAppStore((state) => state.channelPlans);
  const addChannelPlan = useAppStore((state) => state.addChannelPlan);
  const updateChannelPlan = useAppStore((state) => state.updateChannelPlan);
  const removeChannelPlan = useAppStore((state) => state.removeChannelPlan);
  const productionTasks = useAppStore((state) => state.productionTasks);
  const addProductionTask = useAppStore((state) => state.addProductionTask);
  const updateProductionTask = useAppStore((state) => state.updateProductionTask);
  const removeProductionTask = useAppStore((state) => state.removeProductionTask);
  const clearDoneProductionTasks = useAppStore((state) => state.clearDoneProductionTasks);
  const [sku, setSku] = React.useState('');
  const [productName, setProductName] = React.useState('');
  const [category, setCategory] = React.useState('全家基础内衣/家居');
  const [season, setSeason] = React.useState('');
  const [sellingPoints, setSellingPoints] = React.useState('');
  const [fabric, setFabric] = React.useState('');
  const [fabricWeightTier, setFabricWeightTier] = React.useState('');
  const [fabricWeightValue, setFabricWeightValue] = React.useState('');
  const [packagingTier, setPackagingTier] = React.useState<'' | '盒装' | '简装'>('');
  const [colors, setColors] = React.useState('');
  const [sizes, setSizes] = React.useState('');
  const [priceBand, setPriceBand] = React.useState('');
  const [targetAudience, setTargetAudience] = React.useState('');
  const [styleKeywords, setStyleKeywords] = React.useState('');
  const [skuNote, setSkuNote] = React.useState('');
  const [coverAssetId, setCoverAssetId] = React.useState('');
  const [skuQuery, setSkuQuery] = React.useState('');
  const [launchWaveName, setLaunchWaveName] = React.useState('本地上新批次');
  const [launchDate, setLaunchDate] = React.useState('');
  const [launchSkuQuery, setLaunchSkuQuery] = React.useState('');
  const [channelTitle, setChannelTitle] = React.useState('');
  const [channel, setChannel] = React.useState('小红书');
  const [contentType, setContentType] = React.useState('种草图文');
  const [publishDate, setPublishDate] = React.useState('');
  const [planSkuId, setPlanSkuId] = React.useState('');
  const [planAssetId, setPlanAssetId] = React.useState('');
  const [hook, setHook] = React.useState('');
  const [contentBrief, setContentBrief] = React.useState('');
  const [planNote, setPlanNote] = React.useState('');
  const [channelQuery, setChannelQuery] = React.useState('');
  const [title, setTitle] = React.useState('');
  const [moduleName, setModuleName] = React.useState('详情页');
  const [owner, setOwner] = React.useState('');
  const [dueDate, setDueDate] = React.useState('');
  const [note, setNote] = React.useState('');
  const [linkedAssetId, setLinkedAssetId] = React.useState('');
  const [taskQuery, setTaskQuery] = React.useState('');
  const sourceModules = React.useMemo(() => {
    const values = Array.from(new Set(gallery.map((item) => item.moduleName).filter(Boolean)));
    return values.length ? values : ['平铺摄影', '室内实拍', '室外拍摄', '详情页', '短视频', '海报'];
  }, [gallery]);
  const visibleTasks = React.useMemo(() => {
    const keyword = taskQuery.trim().toLowerCase();
    if (!keyword) return productionTasks;
    return productionTasks.filter((task) => [
      task.title,
      task.moduleName,
      task.owner,
      task.note,
      productionStatusLabels[task.status]
    ].filter(Boolean).join('\n').toLowerCase().includes(keyword));
  }, [productionTasks, taskQuery]);
  const linkedAsset = gallery.find((item) => item.id === linkedAssetId);
  const coverAsset = gallery.find((item) => item.id === coverAssetId);
  const visibleSkuProfiles = React.useMemo(() => {
    const keyword = skuQuery.trim().toLowerCase();
    if (!keyword) return skuProfiles;
    return skuProfiles.filter((profile) => [
      profile.sku,
      profile.productName,
      profile.category,
      profile.season,
      profile.sellingPoints,
      profile.fabric,
      profile.fabricWeightValue,
      fabricWeightTiers.find((item) => item.id === profile.fabricWeightTier)?.label,
      profile.colors,
      profile.sizes,
      profile.priceBand,
      profile.targetAudience,
      profile.styleKeywords,
      profile.note
    ].filter(Boolean).join('\n').toLowerCase().includes(keyword));
  }, [skuProfiles, skuQuery]);
  const visibleChannelPlans = React.useMemo(() => {
    const keyword = channelQuery.trim().toLowerCase();
    if (!keyword) return channelPlans;
    return channelPlans.filter((plan) => {
      const skuProfile = plan.skuProfileId ? skuProfiles.find((item) => item.id === plan.skuProfileId) : null;
      return [
        plan.title,
        plan.channel,
        plan.contentType,
        channelPlanStatusLabels[plan.status],
        plan.hook,
        plan.contentBrief,
        plan.note,
        skuProfile?.sku,
        skuProfile?.productName
      ].filter(Boolean).join('\n').toLowerCase().includes(keyword);
    });
  }, [channelPlans, channelQuery, skuProfiles]);
  const launchWaveProfiles = React.useMemo(() => {
    const keyword = launchSkuQuery.trim().toLowerCase();
    if (!keyword) return skuProfiles;
    return skuProfiles.filter((profile) => [
      profile.sku,
      profile.productName,
      profile.category,
      profile.season,
      profile.sellingPoints,
      profile.priceBand,
      profile.targetAudience,
      profile.styleKeywords,
      profile.note
    ].filter(Boolean).join('\n').toLowerCase().includes(keyword));
  }, [launchSkuQuery, skuProfiles]);
  const launchWaveStats = React.useMemo(() => {
    const assetIds = new Set<string>();
    const taskIds = new Set<string>();
    const planIds = new Set<string>();
    launchWaveProfiles.forEach((profile) => {
      gallery.filter((item) => assetBelongsToSku(item, profile)).forEach((item) => assetIds.add(item.id));
      productionTasks.filter((task) => taskBelongsToSku(task, profile)).forEach((task) => taskIds.add(task.id));
      channelPlans.filter((plan) => channelPlanBelongsToSku(plan, profile)).forEach((plan) => planIds.add(plan.id));
    });
    return {
      assets: assetIds.size,
      tasks: taskIds.size,
      plans: planIds.size,
      missingCover: launchWaveProfiles.filter((profile) => !profile.coverAssetId).length
    };
  }, [channelPlans, gallery, launchWaveProfiles, productionTasks]);
  const taskStats = productionStatusOptions.map((status) => ({
    status: status.value as ProductionTaskStatus,
    label: status.label,
    count: productionTasks.filter((task) => task.status === status.value).length
  }));
  const businessAuditStats = React.useMemo(() => {
    const galleryIds = new Set(gallery.map((item) => item.id));
    const skuIds = new Set(skuProfiles.map((profile) => profile.id));
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const isOverdue = (dueDate?: string) => {
      if (!dueDate) return false;
      const due = new Date(`${dueDate}T00:00:00`);
      return Number.isFinite(due.getTime()) && due < today;
    };
    const unfinishedTasks = productionTasks.filter((task) => task.status !== 'done');
    const pendingChannelPlans = channelPlans.filter((plan) => plan.status !== 'published');
    const assetMetaGaps = gallery.filter((item) => !item.tags?.length || !item.note?.trim()).length;
    const skuGaps = skuProfiles.filter((profile) => {
      return !profile.coverAssetId ||
        !galleryIds.has(profile.coverAssetId) ||
        !profile.sellingPoints?.trim() ||
        !profile.fabric?.trim() ||
        !profile.colors?.trim() ||
        !profile.sizes?.trim() ||
        !profile.targetAudience?.trim() ||
        !profile.styleKeywords?.trim();
    }).length;
    const taskGaps = productionTasks.filter((task) => {
      return task.status !== 'done' ||
        isOverdue(task.dueDate) ||
        !task.owner?.trim() ||
        !task.dueDate ||
        Boolean(task.linkedAssetId && !galleryIds.has(task.linkedAssetId));
    }).length;
    const channelGaps = channelPlans.filter((plan) => {
      return plan.status !== 'published' ||
        !plan.publishDate ||
        !plan.skuProfileId ||
        Boolean(plan.skuProfileId && !skuIds.has(plan.skuProfileId)) ||
        Boolean(plan.linkedAssetId && !galleryIds.has(plan.linkedAssetId));
    }).length;
    return {
      unfinishedTasks: unfinishedTasks.length,
      pendingChannelPlans: pendingChannelPlans.length,
      assetMetaGaps,
      skuGaps,
      taskGaps,
      channelGaps,
      openIssues: assetMetaGaps + skuGaps + taskGaps + channelGaps
    };
  }, [gallery, skuProfiles, productionTasks, channelPlans]);
  const addTask = () => {
    const cleanTitle = title.trim();
    if (!cleanTitle) return;
    addProductionTask({
      title: cleanTitle,
      moduleName,
      owner,
      dueDate,
      note,
      linkedAssetId: linkedAssetId || undefined,
      status: 'todo'
    });
    setTitle('');
    setNote('');
    setLinkedAssetId('');
  };
  const exportTasks = () => {
    saveTextContent(buildProductionTaskManifest(visibleTasks, gallery), `production_tasks_${Date.now()}.txt`);
  };
  const exportProgressReport = () => {
    saveTextContent(buildProductionProgressReport(visibleTasks, gallery), `production_progress_${Date.now()}.txt`);
  };
  const exportBusinessAuditReport = () => {
    saveTextContent(
      buildBusinessDeliveryAuditReport(gallery, skuProfiles, productionTasks, channelPlans),
      `business_delivery_audit_${Date.now()}.txt`
    );
  };
  const addPlan = () => {
    const cleanTitle = channelTitle.trim();
    if (!cleanTitle) return;
    addChannelPlan({
      title: cleanTitle,
      channel,
      contentType,
      publishDate,
      skuProfileId: planSkuId || undefined,
      linkedAssetId: planAssetId || undefined,
      hook,
      contentBrief,
      note: planNote,
      status: 'draft'
    });
    setChannelTitle('');
    setHook('');
    setContentBrief('');
    setPlanNote('');
    setPlanAssetId('');
  };
  const exportChannelPlans = () => {
    saveTextContent(buildChannelPlanManifest(visibleChannelPlans, skuProfiles, gallery), `channel_plans_${Date.now()}.txt`);
  };
  const addChannelBriefToGallery = (plan: ChannelPlan) => {
    const brief = buildChannelContentBrief(plan, skuProfiles, gallery);
    addGalleryItem({
      type: 'text',
      moduleName: '本地渠道内容底稿',
      filename: `channel_brief_${plan.channel}_${Date.now()}.txt`,
      text: brief,
      prompt: `Local channel content brief for ${plan.title}`,
      tags: ['渠道计划', plan.channel, plan.contentType, channelPlanStatusLabels[plan.status]].filter((tag): tag is string => Boolean(tag)),
      note: plan.title
    });
  };
  const addSku = () => {
    const cleanSku = sku.trim();
    const cleanName = productName.trim();
    if (!cleanSku && !cleanName) return;
    addSkuProfile({
      sku: cleanSku || `SKU-${Date.now()}`,
      productName: cleanName || cleanSku,
      category,
      season,
      sellingPoints,
      fabric,
      fabricWeightTier: fabricWeightTier || undefined,
      fabricWeightValue: fabricWeightValue.trim() || undefined,
      packagingTier: packagingTier || undefined,
      colors,
      sizes,
      priceBand,
      targetAudience,
      styleKeywords,
      note: skuNote,
      coverAssetId: coverAssetId || undefined
    });
    setSku('');
    setProductName('');
    setSellingPoints('');
    setSkuNote('');
    setCoverAssetId('');
  };
  const exportSkuProfiles = () => {
    saveTextContent(buildSkuProfileManifest(visibleSkuProfiles, gallery), `sku_profiles_${Date.now()}.txt`);
  };
  const exportSkuDeliveryPackage = () => {
    saveTextContent(buildSkuDeliveryPackage(visibleSkuProfiles, gallery), `sku_delivery_package_${Date.now()}.txt`);
  };
  const addSkuBriefToGallery = (profile: LocalSkuProfile) => {
    const brief = buildSkuProductionBrief(profile, gallery);
    addGalleryItem({
      type: 'text',
      moduleName: '本地SKU业务底稿',
      filename: `sku_brief_${profile.sku || profile.id}_${Date.now()}.txt`,
      text: brief,
      prompt: `Local SKU production brief for ${profile.sku || profile.productName}`,
      tags: ['SKU', '业务底稿', profile.category, profile.season].filter((tag): tag is string => Boolean(tag)),
      note: profile.productName
    });
  };
  const addSkuTaskPack = (profile: LocalSkuProfile) => {
    buildSkuProductionTaskPack(profile).forEach((task) => addProductionTask(task));
  };
  const addSkuChannelPlanPack = (profile: LocalSkuProfile) => {
    buildSkuChannelPlanPack(profile).forEach((plan) => addChannelPlan(plan));
  };
  const createSkuProductionKit = (profile: LocalSkuProfile) => {
    addSkuBriefToGallery(profile);
    addSkuTaskPack(profile);
  };
  const exportLaunchWaveReport = () => {
    saveTextContent(
      buildLaunchWaveReport(launchWaveProfiles, productionTasks, channelPlans, gallery, launchWaveName, launchDate),
      `launch_wave_${Date.now()}.txt`
    );
  };
  const createLaunchWaveTaskPacks = () => {
    launchWaveProfiles.forEach((profile) => addSkuTaskPack(profile));
  };
  const createLaunchWaveChannelPacks = () => {
    launchWaveProfiles.forEach((profile) => addSkuChannelPlanPack(profile));
  };
  const createLaunchWaveProductionKits = () => {
    launchWaveProfiles.forEach((profile) => {
      addSkuBriefToGallery(profile);
      addSkuTaskPack(profile);
      addSkuChannelPlanPack(profile);
    });
  };
  return (
    <>
      <TextBusinessModule
        title="生产看板"
        taskLabel="工作台任务"
        tasks={workspaceTasks}
        defaultTask="asset_board"
        defaultValues={{
          projectName: '服装视觉项目',
          customPrompt: ''
        }}
        fields={[
          { key: 'projectName', label: '项目名称' },
          { key: 'customPrompt', label: '项目补充', multiline: true }
        ]}
        buildPrompt={(args) => buildWorkspacePrompt({
          task: args.task,
          projectName: args.projectName,
          customPrompt: args.customPrompt
        })}
        moduleName="生产看板"
        filenamePrefix="workspace"
        processSteps={['素材', '拆解', '编排', '交付']}
        requireImages={false}
      />
      <section className="module-card audit-board">
        <div className="panel-header">
          <div>
            <span className="eyebrow">Local Delivery Audit</span>
            <strong>本地业务交付总检</strong>
            <p className="section-note">一键检查素材库、SKU档案、生产任务和渠道计划的交付缺口，输出可离线保存的总检报告。</p>
          </div>
          <button className="btn" type="button" onClick={exportBusinessAuditReport}>
            <AlertTriangle size={16} /> 导出总检报告
          </button>
        </div>
        <div className="audit-grid">
          <div className="production-summary">
            <span><b>{gallery.length}</b>本地资产</span>
            <span><b>{skuProfiles.length}</b>SKU档案</span>
            <span><b>{businessAuditStats.unfinishedTasks}</b>未完成任务</span>
            <span><b>{businessAuditStats.pendingChannelPlans}</b>待处理计划</span>
          </div>
          <div className="audit-note-list">
            <span><CheckCircle2 size={15} /> 总待处理问题点：{businessAuditStats.openIssues}</span>
            <span><AlertTriangle size={15} /> 素材标签/备注缺口：{businessAuditStats.assetMetaGaps}</span>
            <span><PackageCheck size={15} /> SKU资料缺口：{businessAuditStats.skuGaps}</span>
            <span><ClipboardList size={15} /> 任务交付缺口：{businessAuditStats.taskGaps}</span>
            <span><Route size={15} /> 渠道发布缺口：{businessAuditStats.channelGaps}</span>
          </div>
        </div>
      </section>
      <section className="module-card launch-wave-board">
        <div className="panel-header">
          <div>
            <span className="eyebrow">Local Launch Wave</span>
            <strong>本地上新批次作战表</strong>
            <p className="section-note">按一批货组织 SKU、素材、任务和渠道计划，适合上新前统一拆任务、排内容和导出交付作战表。</p>
          </div>
          <div className="production-actions">
            <button className="btn" type="button" disabled={launchWaveProfiles.length === 0} onClick={exportLaunchWaveReport}>
              <ClipboardList size={16} /> 导出批次作战表
            </button>
            <button className="btn" type="button" disabled={launchWaveProfiles.length === 0} onClick={createLaunchWaveProductionKits}>
              <Sparkles size={16} /> 生成批次生产套件
            </button>
          </div>
        </div>
        <div className="launch-wave-grid">
          <div className="launch-wave-form">
            <div className="compact-fields two">
              <Field label="批次名称">
                <input value={launchWaveName} onChange={(event) => setLaunchWaveName(event.target.value)} placeholder="例如：秋冬保暖套装上新第一波" />
              </Field>
              <Field label="计划上新日">
                <input type="date" value={launchDate} onChange={(event) => setLaunchDate(event.target.value)} />
              </Field>
            </div>
            <Field label="批次SKU筛选">
              <input value={launchSkuQuery} onChange={(event) => setLaunchSkuQuery(event.target.value)} placeholder="按品类、季节、SKU、商品名、卖点或风格筛选；留空表示全部SKU" />
            </Field>
            <div className="production-actions wave-actions">
              <button className="btn" type="button" disabled={launchWaveProfiles.length === 0} onClick={createLaunchWaveTaskPacks}>
                <CheckCircle2 size={16} /> 批量生成任务包
              </button>
              <button className="btn" type="button" disabled={launchWaveProfiles.length === 0} onClick={createLaunchWaveChannelPacks}>
                <Route size={16} /> 批量生成渠道计划
              </button>
            </div>
          </div>
          <div className="production-summary">
            <span><b>{launchWaveProfiles.length}</b>批次SKU</span>
            <span><b>{launchWaveStats.assets}</b>关联素材</span>
            <span><b>{launchWaveStats.tasks}</b>关联任务</span>
            <span><b>{launchWaveStats.plans}</b>关联计划</span>
          </div>
          <div className="launch-wave-preview">
            <strong>{launchWaveName || '未命名批次'}</strong>
            <span>上新日：{launchDate || '未设置'} · 缺封面SKU：{launchWaveStats.missingCover}</span>
            <p>{launchWaveProfiles.slice(0, 8).map((profile) => profile.sku || profile.productName).filter(Boolean).join('、') || '暂无SKU纳入批次'}</p>
          </div>
        </div>
      </section>
      <section className="module-card sku-board">
        <div className="panel-header">
          <div>
            <span className="eyebrow">Local SKU Library</span>
            <strong>本地商品/SKU档案库</strong>
            <p className="section-note">沉淀商品资料、卖点、面料、颜色尺码和封面素材，后续可作为详情页、文案、短视频和交付资料的业务底稿。</p>
          </div>
          <div className="production-actions">
            <button className="btn" type="button" disabled={visibleSkuProfiles.length === 0} onClick={exportSkuProfiles}>
              <ClipboardList size={16} /> 导出SKU档案
            </button>
            <button className="btn" type="button" disabled={visibleSkuProfiles.length === 0} onClick={exportSkuDeliveryPackage}>
              <PackageCheck size={16} /> 导出SKU交付包
            </button>
          </div>
        </div>
        <div className="sku-grid">
          <div className="sku-form">
            <div className="compact-fields two">
              <Field label="SKU/货号">
                <input value={sku} onChange={(event) => setSku(event.target.value)} placeholder="例如：MY-BABY-26-001" />
              </Field>
              <Field label="商品名称">
                <input value={productName} onChange={(event) => setProductName(event.target.value)} placeholder="例如：A类纯棉长袖连体衣" />
              </Field>
            </div>
            <div className="compact-fields">
              <Field label="品类">
                <input value={category} onChange={(event) => setCategory(event.target.value)} />
              </Field>
              <Field label="季节/波段">
                <input value={season} onChange={(event) => setSeason(event.target.value)} placeholder="春夏/秋冬/上新波段" />
              </Field>
              <Field label="价格带">
                <input value={priceBand} onChange={(event) => setPriceBand(event.target.value)} placeholder="如 199-399" />
              </Field>
            </div>
            <Field label="核心卖点">
              <textarea value={sellingPoints} onChange={(event) => setSellingPoints(event.target.value)} placeholder="版型、场景、上身效果、差异化卖点..." />
            </Field>
            <div className="compact-fields">
              <Field label="面料">
                <input value={fabric} onChange={(event) => setFabric(event.target.value)} placeholder="棉、羊毛、针织、梭织..." />
              </Field>
              <Field label="颜色">
                <input value={colors} onChange={(event) => setColors(event.target.value)} placeholder="黑/米白/军绿" />
              </Field>
              <Field label="尺码">
                <input value={sizes} onChange={(event) => setSizes(event.target.value)} placeholder="59/66/73/80/90" />
              </Field>
            </div>
            <div className="compact-fields">
              <Field label="克重档位">
                <select value={fabricWeightTier} onChange={(event) => setFabricWeightTier(event.target.value)}>
                  <option value="">不指定</option>
                  {fabricWeightTiers.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
                </select>
              </Field>
              <Field label="克重数值 (g/m²)">
                <input type="number" min="0" value={fabricWeightValue} onChange={(event) => setFabricWeightValue(event.target.value)} placeholder="按商品实际克重填写，可空" />
              </Field>
              <Field label="包装档位">
                <select value={packagingTier} onChange={(event) => setPackagingTier(event.target.value as '' | '盒装' | '简装')}>
                  <option value="">不指定</option>
                  <option value="盒装">盒装</option>
                  <option value="简装">简装</option>
                </select>
              </Field>
            </div>
            <div className="compact-fields two">
              <Field label="目标人群">
                <input value={targetAudience} onChange={(event) => setTargetAudience(event.target.value)} placeholder="全家换季囤货、儿童成长期、青少年、中老年保暖、送礼人群..." />
              </Field>
              <Field label="风格关键词">
                <input value={styleKeywords} onChange={(event) => setStyleKeywords(event.target.value)} placeholder="极简、复古、学院、都市..." />
              </Field>
            </div>
            <Field label="封面素材">
              <select value={coverAssetId} onChange={(event) => setCoverAssetId(event.target.value)}>
                <option value="">不关联封面</option>
                {gallery.filter((item) => item.type === 'image' && (item.dataUrl || item.filePath)).slice(0, 100).map((item) => (
                  <option key={item.id} value={item.id}>{item.moduleName} / {item.filename}</option>
                ))}
              </select>
            </Field>
            {coverAsset && (coverAsset.dataUrl || coverAsset.filePath) && (
              <div className="linked-asset-preview">
                <img src={coverAsset.dataUrl || assetFileUrl(coverAsset.filePath!)} alt={coverAsset.filename} />
                <span>{coverAsset.filename}</span>
              </div>
            )}
            <Field label="档案备注">
              <textarea value={skuNote} onChange={(event) => setSkuNote(event.target.value)} placeholder="拍摄注意事项、平台差异、详情页顺序、投放备注..." />
            </Field>
            <button className="btn primary" type="button" disabled={!sku.trim() && !productName.trim()} onClick={addSku}>
              <CheckCircle2 size={17} /> 保存SKU档案
            </button>
          </div>
          <div className="sku-list-area">
            <div className="production-summary sku-summary">
              <span><b>{skuProfiles.length}</b>全部SKU</span>
              <span><b>{skuProfiles.filter((item) => item.coverAssetId).length}</b>已关联封面</span>
              <span><b>{new Set(skuProfiles.map((item) => item.category).filter(Boolean)).size}</b>品类</span>
              <span><b>{visibleSkuProfiles.length}</b>当前筛选</span>
            </div>
            <input value={skuQuery} onChange={(event) => setSkuQuery(event.target.value)} placeholder="搜索 SKU、商品名、卖点、面料、风格" />
            <div className="sku-card-list">
              {visibleSkuProfiles.map((profile) => {
                const cover = profile.coverAssetId ? gallery.find((item) => item.id === profile.coverAssetId) : null;
                return (
                  <article className="sku-card" key={profile.id}>
                    {cover && (cover.dataUrl || cover.filePath) && <img src={cover.dataUrl || assetFileUrl(cover.filePath!)} alt={cover.filename} />}
                    <div className="sku-card-body">
                      <div className="sku-card-head">
                        <div>
                          <strong>{profile.productName}</strong>
                          <span>{profile.sku} · {profile.category || '未填品类'} · {profile.season || '未填季节'}</span>
                        </div>
                        <div className="sku-card-actions">
                          <button className="icon-btn" type="button" title="生成完整SKU生产套件" onClick={() => createSkuProductionKit(profile)}>
                            <Sparkles size={15} />
                          </button>
                          <button className="icon-btn" type="button" title="生成业务底稿到资产库" onClick={() => addSkuBriefToGallery(profile)}>
                            <ClipboardList size={15} />
                          </button>
                          <button className="icon-btn" type="button" title="生成SKU生产任务包" onClick={() => addSkuTaskPack(profile)}>
                            <CheckCircle2 size={15} />
                          </button>
                          <button className="icon-btn" type="button" title="生成渠道发布计划包" onClick={() => addSkuChannelPlanPack(profile)}>
                            <Route size={15} />
                          </button>
                          <button className="icon-btn danger" type="button" title="删除SKU档案" onClick={() => removeSkuProfile(profile.id)}>
                            <Eraser size={15} />
                          </button>
                        </div>
                      </div>
                      <textarea
                        value={profile.sellingPoints || ''}
                        onChange={(event) => updateSkuProfile(profile.id, { sellingPoints: event.target.value })}
                        placeholder="核心卖点"
                      />
                      <div className="sku-inline-edit">
                        <input value={profile.colors || ''} onChange={(event) => updateSkuProfile(profile.id, { colors: event.target.value })} placeholder="颜色" />
                        <input value={profile.sizes || ''} onChange={(event) => updateSkuProfile(profile.id, { sizes: event.target.value })} placeholder="尺码" />
                        <input value={profile.styleKeywords || ''} onChange={(event) => updateSkuProfile(profile.id, { styleKeywords: event.target.value })} placeholder="风格关键词" />
                      </div>
                      <div className="sku-inline-edit">
                        <select value={profile.fabricWeightTier || ''} onChange={(event) => updateSkuProfile(profile.id, { fabricWeightTier: event.target.value || undefined })}>
                          <option value="">克重档位未定</option>
                          {fabricWeightTiers.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
                        </select>
                        <input value={profile.fabricWeightValue || ''} onChange={(event) => updateSkuProfile(profile.id, { fabricWeightValue: event.target.value })} placeholder="克重数值 (g/m²)" />
                        <select value={profile.packagingTier || ''} onChange={(event) => updateSkuProfile(profile.id, { packagingTier: (event.target.value || undefined) as LocalSkuProfile['packagingTier'] })}>
                          <option value="">包装档位未定</option>
                          <option value="盒装">盒装</option>
                          <option value="简装">简装</option>
                        </select>
                      </div>
                      {profile.note && <p>{profile.note}</p>}
                    </div>
                  </article>
                );
              })}
              {skuProfiles.length > 0 && visibleSkuProfiles.length === 0 && (
                <div className="empty empty-assets">
                  <b>没有匹配SKU</b>
                  <span>调整搜索词后继续查看本地商品档案。</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
      <section className="module-card channel-board">
        <div className="panel-header">
          <div>
            <span className="eyebrow">Local Channel Plan</span>
            <strong>本地发布/渠道计划</strong>
            <p className="section-note">把 SKU、素材和内容方向排成小红书、抖音、私域、直播等渠道计划，只做本地运营排期。</p>
          </div>
          <button className="btn" type="button" disabled={visibleChannelPlans.length === 0} onClick={exportChannelPlans}>
            <ClipboardList size={16} /> 导出发布计划
          </button>
        </div>
        <div className="channel-grid">
          <div className="channel-form">
            <Field label="计划标题">
              <input value={channelTitle} onChange={(event) => setChannelTitle(event.target.value)} placeholder="例如：纯棉连体衣小红书育儿种草首发" />
            </Field>
            <div className="compact-fields">
              <Field label="渠道">
                <select value={channel} onChange={(event) => setChannel(event.target.value)}>
                  {['小红书', '抖音', '私域朋友圈', '直播间', '店铺首页', '短信/企微'].map((item) => <option key={item} value={item}>{item}</option>)}
                </select>
              </Field>
              <Field label="内容类型">
                <select value={contentType} onChange={(event) => setContentType(event.target.value)}>
                  {['种草图文', '短视频脚本', '直播话术', '详情页挂载', '活动海报', '私域文案'].map((item) => <option key={item} value={item}>{item}</option>)}
                </select>
              </Field>
              <Field label="发布时间">
                <input type="date" value={publishDate} onChange={(event) => setPublishDate(event.target.value)} />
              </Field>
            </div>
            <div className="compact-fields two">
              <Field label="关联SKU">
                <select value={planSkuId} onChange={(event) => setPlanSkuId(event.target.value)}>
                  <option value="">不关联SKU</option>
                  {skuProfiles.map((profile) => <option key={profile.id} value={profile.id}>{profile.sku} / {profile.productName}</option>)}
                </select>
              </Field>
              <Field label="关联素材">
                <select value={planAssetId} onChange={(event) => setPlanAssetId(event.target.value)}>
                  <option value="">不关联素材</option>
                  {gallery.slice(0, 100).map((item) => <option key={item.id} value={item.id}>{item.moduleName} / {item.filename}</option>)}
                </select>
              </Field>
            </div>
            <Field label="开场钩子">
              <input value={hook} onChange={(event) => setHook(event.target.value)} placeholder="例如：这件连体衣把柔软触感和换尿布便利都照顾到了" />
            </Field>
            <Field label="内容方向">
              <textarea value={contentBrief} onChange={(event) => setContentBrief(event.target.value)} placeholder="要讲的卖点、画面、脚本结构、发布注意事项..." />
            </Field>
            <Field label="备注">
              <textarea value={planNote} onChange={(event) => setPlanNote(event.target.value)} placeholder="达人、直播场次、活动节奏、素材缺口..." />
            </Field>
            <button className="btn primary" type="button" disabled={!channelTitle.trim()} onClick={addPlan}>
              <CheckCircle2 size={17} /> 添加发布计划
            </button>
          </div>
          <div className="channel-list-area">
            <div className="production-summary">
              <span><b>{channelPlans.length}</b>全部计划</span>
              <span><b>{channelPlans.filter((item) => item.status === 'draft').length}</b>草稿</span>
              <span><b>{channelPlans.filter((item) => item.status === 'ready').length}</b>待发布</span>
              <span><b>{channelPlans.filter((item) => item.status === 'published').length}</b>已发布</span>
            </div>
            <input value={channelQuery} onChange={(event) => setChannelQuery(event.target.value)} placeholder="搜索渠道、SKU、标题、内容方向" />
            <div className="channel-card-list">
              {visibleChannelPlans.map((plan) => {
                const skuProfile = plan.skuProfileId ? skuProfiles.find((profile) => profile.id === plan.skuProfileId) : null;
                const asset = plan.linkedAssetId ? gallery.find((item) => item.id === plan.linkedAssetId) : null;
                return (
                  <article className="channel-card" key={plan.id}>
                    <div className="channel-card-head">
                      <div>
                        <strong>{plan.title}</strong>
                        <span>{plan.channel} · {plan.contentType} · {plan.publishDate || '未定日期'}</span>
                      </div>
                      <div className="channel-card-actions">
                        <button className="icon-btn" type="button" title="生成渠道内容底稿到资产库" onClick={() => addChannelBriefToGallery(plan)}>
                          <ClipboardList size={15} />
                        </button>
                        <button className="icon-btn danger" type="button" title="删除发布计划" onClick={() => removeChannelPlan(plan.id)}>
                          <Eraser size={15} />
                        </button>
                      </div>
                    </div>
                    <div className="channel-meta-row">
                      <select value={plan.status} onChange={(event) => updateChannelPlan(plan.id, { status: event.target.value as ChannelPlanStatus })}>
                        {channelPlanStatusOptions.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
                      </select>
                      <input value={plan.publishDate || ''} type="date" onChange={(event) => updateChannelPlan(plan.id, { publishDate: event.target.value })} />
                    </div>
                    {skuProfile && <p>关联SKU：{skuProfile.sku} / {skuProfile.productName}</p>}
                    {asset && <p>关联素材：{asset.filename}</p>}
                    <textarea value={plan.contentBrief || ''} onChange={(event) => updateChannelPlan(plan.id, { contentBrief: event.target.value })} placeholder="内容方向" />
                    {plan.hook && <p>钩子：{plan.hook}</p>}
                    {plan.note && <p>{plan.note}</p>}
                  </article>
                );
              })}
              {channelPlans.length > 0 && visibleChannelPlans.length === 0 && (
                <div className="empty empty-assets">
                  <b>没有匹配发布计划</b>
                  <span>调整搜索词后继续查看本地渠道计划。</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
      <section className="module-card production-board">
        <div className="panel-header">
          <div>
            <span className="eyebrow">Local Production Board</span>
            <strong>本地生产任务看板</strong>
            <p className="section-note">把资产库素材转成实际制作任务，状态、负责人、交付日期和备注都只保存在本地。</p>
          </div>
          <div className="production-actions">
            <button className="btn" type="button" disabled={visibleTasks.length === 0} onClick={exportTasks}>
              <ClipboardList size={16} /> 导出任务清单
            </button>
            <button className="btn" type="button" disabled={visibleTasks.length === 0} onClick={exportProgressReport}>
              <PackageCheck size={16} /> 导出进度报告
            </button>
            <button className="btn ghost" type="button" disabled={!productionTasks.some((task) => task.status === 'done')} onClick={clearDoneProductionTasks}>
              <Eraser size={16} /> 清理已完成
            </button>
          </div>
        </div>
        <div className="production-grid">
          <div className="production-form">
            <Field label="任务标题">
              <input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="例如：保暖套装主图 3 张、尺码屏、短视频封面" />
            </Field>
            <div className="compact-fields">
              <Field label="来源模块">
                <select value={moduleName} onChange={(event) => setModuleName(event.target.value)}>
                  {sourceModules.map((name) => <option key={name} value={name}>{name}</option>)}
                </select>
              </Field>
              <Field label="负责人">
                <input value={owner} onChange={(event) => setOwner(event.target.value)} placeholder="本地记录" />
              </Field>
              <Field label="交付日期">
                <input type="date" value={dueDate} onChange={(event) => setDueDate(event.target.value)} />
              </Field>
            </div>
            <Field label="关联素材">
              <select value={linkedAssetId} onChange={(event) => setLinkedAssetId(event.target.value)}>
                <option value="">不关联素材</option>
                {gallery.slice(0, 80).map((item) => (
                  <option key={item.id} value={item.id}>{item.moduleName} / {item.filename}</option>
                ))}
              </select>
            </Field>
            {linkedAsset?.dataUrl && (
              <div className="linked-asset-preview">
                <img src={linkedAsset.dataUrl} alt={linkedAsset.filename} />
                <span>{linkedAsset.filename}</span>
              </div>
            )}
            <Field label="任务备注">
              <textarea value={note} onChange={(event) => setNote(event.target.value)} placeholder="尺寸、渠道、SKU、需要修改的细节、交付格式..." />
            </Field>
            <button className="btn primary" type="button" disabled={!title.trim()} onClick={addTask}>
              <CheckCircle2 size={17} /> 添加到任务看板
            </button>
          </div>
          <div className="production-list-area">
            <div className="production-summary">
              {taskStats.map((item) => (
                <span key={item.status}><b>{item.count}</b>{item.label}</span>
              ))}
            </div>
            <input value={taskQuery} onChange={(event) => setTaskQuery(event.target.value)} placeholder="搜索任务、模块、负责人、备注" />
            <div className="production-lanes">
              {productionStatusOptions.map((status) => {
                const laneTasks = visibleTasks.filter((task) => task.status === status.value);
                return (
                  <div className="production-lane" key={status.value}>
                    <h3>{status.label}<span>{laneTasks.length}</span></h3>
                    {laneTasks.map((task) => {
                      const asset = task.linkedAssetId ? gallery.find((item) => item.id === task.linkedAssetId) : null;
                      return (
                        <article className="production-task" key={task.id}>
                          <div>
                            <strong>{task.title}</strong>
                            <span>{task.moduleName} · {task.owner || '未指定负责人'}{task.dueDate ? ` · ${task.dueDate}` : ''}</span>
                          </div>
                          {asset && <p>关联素材：{asset.filename}</p>}
                          {task.note && <p>{task.note}</p>}
                          <div className="task-actions">
                            <select value={task.status} onChange={(event) => updateProductionTask(task.id, { status: event.target.value as ProductionTaskStatus })}>
                              {productionStatusOptions.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
                            </select>
                            <button className="icon-btn danger" type="button" title="删除任务" onClick={() => removeProductionTask(task.id)}>
                              <Eraser size={15} />
                            </button>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
