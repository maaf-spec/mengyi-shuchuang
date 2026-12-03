import React from 'react';
import type { Option } from '../../components/forms/FormControls';
import type { ChannelPlan, ChannelPlanStatus, GalleryItem, LocalSkuProfile, ProductionTask, ProductionTaskStatus } from '../../types';

export function buildAssetDeliveryManifest(items: GalleryItem[], scope: string): string {
  const lines = [
    `CloudAtlas 本地资产交付清单`,
    `范围：${scope}`,
    `导出时间：${new Date().toLocaleString()}`,
    `资产数量：${items.length}`,
    ''
  ];
  items.forEach((item, index) => {
    lines.push(`## ${index + 1}. ${item.filename}`);
    lines.push(`类型：${item.type}`);
    lines.push(`来源模块：${item.moduleName}`);
    lines.push(`精选：${item.favorite ? '是' : '否'}`);
    lines.push(`标签：${item.tags?.length ? item.tags.join('，') : '无'}`);
    lines.push(`备注：${item.note || '无'}`);
    lines.push(`创建时间：${new Date(item.createdAt).toLocaleString()}`);
    if (item.prompt) {
      lines.push('');
      lines.push('提示词/处理说明：');
      lines.push(item.prompt);
    }
    if (item.text) {
      lines.push('');
      lines.push('文本内容：');
      lines.push(item.text.length > 4000 ? `${item.text.slice(0, 4000)}\n...（已截断，完整内容请单独保存该文本资产）` : item.text);
    }
    lines.push('');
  });
  return lines.join('\n');
}

export const productionStatusLabels: Record<ProductionTaskStatus, string> = {
  todo: '待处理',
  doing: '制作中',
  review: '待审核',
  done: '已完成'
};

export const productionStatusOptions: Array<Option<ProductionTaskStatus>> = [
  { value: 'todo', label: '待处理' },
  { value: 'doing', label: '制作中' },
  { value: 'review', label: '待审核' },
  { value: 'done', label: '已完成' }
];

export const channelPlanStatusLabels: Record<ChannelPlanStatus, string> = {
  draft: '草稿',
  ready: '待发布',
  published: '已发布'
};

export const channelPlanStatusOptions: Array<Option<ChannelPlanStatus>> = [
  { value: 'draft', label: '草稿' },
  { value: 'ready', label: '待发布' },
  { value: 'published', label: '已发布' }
];

export function buildProductionTaskManifest(tasks: ProductionTask[], gallery: GalleryItem[]): string {
  const galleryMap = new Map(gallery.map((item) => [item.id, item]));
  const lines = [
    'CloudAtlas 本地生产任务交付清单',
    `导出时间：${new Date().toLocaleString()}`,
    `任务数量：${tasks.length}`,
    ''
  ];
  tasks.forEach((task, index) => {
    const asset = task.linkedAssetId ? galleryMap.get(task.linkedAssetId) : null;
    lines.push(`## ${index + 1}. ${task.title}`);
    lines.push(`状态：${productionStatusLabels[task.status]}`);
    lines.push(`模块：${task.moduleName || '未指定'}`);
    lines.push(`负责人：${task.owner || '未指定'}`);
    lines.push(`交付日期：${task.dueDate || '未指定'}`);
    lines.push(`关联素材：${asset ? `${asset.moduleName} / ${asset.filename}` : '未关联'}`);
    lines.push(`备注：${task.note || '无'}`);
    lines.push(`创建时间：${new Date(task.createdAt).toLocaleString()}`);
    lines.push(`更新时间：${new Date(task.updatedAt).toLocaleString()}`);
    lines.push('');
  });
  return lines.join('\n');
}

export function buildProductionProgressReport(tasks: ProductionTask[], gallery: GalleryItem[]): string {
  const galleryMap = new Map(gallery.map((item) => [item.id, item]));
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const byStatus = productionStatusOptions.map((status) => ({
    status: status.value as ProductionTaskStatus,
    label: status.label,
    tasks: tasks.filter((task) => task.status === status.value)
  }));
  const moduleNames = Array.from(new Set(tasks.map((task) => task.moduleName || '未指定模块')));
  const doneCount = tasks.filter((task) => task.status === 'done').length;
  const overdueTasks = tasks.filter((task) => {
    if (!task.dueDate || task.status === 'done') return false;
    const due = new Date(`${task.dueDate}T00:00:00`);
    return Number.isFinite(due.getTime()) && due < today;
  });
  const upcomingTasks = tasks.filter((task) => {
    if (!task.dueDate || task.status === 'done') return false;
    const due = new Date(`${task.dueDate}T00:00:00`);
    if (!Number.isFinite(due.getTime())) return false;
    const diffDays = Math.ceil((due.getTime() - today.getTime()) / 86400000);
    return diffDays >= 0 && diffDays <= 7;
  });
  const lines = [
    'CloudAtlas 本地生产进度报告',
    `生成时间：${new Date().toLocaleString()}`,
    `任务总数：${tasks.length}`,
    `完成数量：${doneCount}`,
    `完成率：${tasks.length ? Math.round((doneCount / tasks.length) * 100) : 0}%`,
    `逾期未完成：${overdueTasks.length}`,
    `7天内待交付：${upcomingTasks.length}`,
    '',
    '## 状态统计'
  ];
  byStatus.forEach((group) => {
    lines.push(`- ${group.label}：${group.tasks.length}`);
  });
  lines.push('');
  lines.push('## 模块统计');
  moduleNames.forEach((moduleName) => {
    const moduleTasks = tasks.filter((task) => (task.moduleName || '未指定模块') === moduleName);
    const moduleDone = moduleTasks.filter((task) => task.status === 'done').length;
    lines.push(`- ${moduleName}：${moduleTasks.length} 项，已完成 ${moduleDone} 项`);
  });
  const appendTaskList = (title: string, list: ProductionTask[]) => {
    lines.push('');
    lines.push(title);
    if (list.length === 0) {
      lines.push('无');
      return;
    }
    list.forEach((task, index) => {
      const asset = task.linkedAssetId ? galleryMap.get(task.linkedAssetId) : null;
      lines.push(`### ${index + 1}. ${task.title}`);
      lines.push(`状态：${productionStatusLabels[task.status]}`);
      lines.push(`模块：${task.moduleName || '未指定'}`);
      lines.push(`负责人：${task.owner || '未指定'}`);
      lines.push(`交付日期：${task.dueDate || '未指定'}`);
      lines.push(`关联素材：${asset ? `${asset.moduleName} / ${asset.filename}` : '未关联'}`);
      lines.push(`备注：${task.note || '无'}`);
      lines.push('');
    });
  };
  appendTaskList('## 逾期未完成任务', overdueTasks);
  appendTaskList('## 7天内待交付任务', upcomingTasks);
  appendTaskList('## 待审核任务', tasks.filter((task) => task.status === 'review'));
  appendTaskList('## 制作中任务', tasks.filter((task) => task.status === 'doing'));
  return lines.join('\n');
}

export function buildBusinessDeliveryAuditReport(
  gallery: GalleryItem[],
  skuProfiles: LocalSkuProfile[],
  productionTasks: ProductionTask[],
  channelPlans: ChannelPlan[]
): string {
  const galleryMap = new Map(gallery.map((item) => [item.id, item]));
  const skuMap = new Map(skuProfiles.map((profile) => [profile.id, profile]));
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const isOverdue = (dueDate?: string) => {
    if (!dueDate) return false;
    const due = new Date(`${dueDate}T00:00:00`);
    return Number.isFinite(due.getTime()) && due < today;
  };
  const assetCounts = {
    image: gallery.filter((item) => item.type === 'image').length,
    video: gallery.filter((item) => item.type === 'video').length,
    text: gallery.filter((item) => item.type === 'text').length,
    favorite: gallery.filter((item) => item.favorite).length
  };
  const untaggedAssets = gallery.filter((item) => !item.tags?.length);
  const assetsWithoutNote = gallery.filter((item) => !item.note?.trim());
  const skuMissingCover = skuProfiles.filter((profile) => !profile.coverAssetId || !galleryMap.has(profile.coverAssetId));
  const skuMissingSellingPoints = skuProfiles.filter((profile) => !profile.sellingPoints?.trim());
  const skuMissingProductBase = skuProfiles.filter((profile) => !profile.fabric?.trim() || !profile.colors?.trim() || !profile.sizes?.trim());
  const skuMissingAudience = skuProfiles.filter((profile) => !profile.targetAudience?.trim() || !profile.styleKeywords?.trim());
  const unfinishedTasks = productionTasks.filter((task) => task.status !== 'done');
  const overdueTasks = productionTasks.filter((task) => task.status !== 'done' && isOverdue(task.dueDate));
  const tasksWithoutOwner = productionTasks.filter((task) => !task.owner?.trim());
  const tasksWithoutDueDate = productionTasks.filter((task) => !task.dueDate);
  const tasksWithBrokenAsset = productionTasks.filter((task) => task.linkedAssetId && !galleryMap.has(task.linkedAssetId));
  const draftPlans = channelPlans.filter((plan) => plan.status === 'draft');
  const readyPlans = channelPlans.filter((plan) => plan.status === 'ready');
  const plansWithoutPublishDate = channelPlans.filter((plan) => !plan.publishDate);
  const plansWithoutSku = channelPlans.filter((plan) => !plan.skuProfileId);
  const plansWithBrokenSku = channelPlans.filter((plan) => plan.skuProfileId && !skuMap.has(plan.skuProfileId));
  const plansWithBrokenAsset = channelPlans.filter((plan) => plan.linkedAssetId && !galleryMap.has(plan.linkedAssetId));
  const openIssues =
    untaggedAssets.length +
    assetsWithoutNote.length +
    skuMissingCover.length +
    skuMissingSellingPoints.length +
    skuMissingProductBase.length +
    skuMissingAudience.length +
    unfinishedTasks.length +
    overdueTasks.length +
    tasksWithoutOwner.length +
    tasksWithoutDueDate.length +
    tasksWithBrokenAsset.length +
    draftPlans.length +
    readyPlans.length +
    plansWithoutPublishDate.length +
    plansWithoutSku.length +
    plansWithBrokenSku.length +
    plansWithBrokenAsset.length;
  const lines = [
    'CloudAtlas 本地业务交付总检报告',
    `生成时间：${new Date().toLocaleString()}`,
    '报告范围：本地资产库、商品/SKU档案、生产任务看板、发布/渠道计划',
    '说明：本报告用于检查本地素材、SKU、任务和发布计划，帮助完成全家基础内衣/家居电商交付。',
    '',
    '## 总览',
    `资产总数：${gallery.length}（图片 ${assetCounts.image} / 视频 ${assetCounts.video} / 文本 ${assetCounts.text} / 精选 ${assetCounts.favorite}）`,
    `SKU档案：${skuProfiles.length}`,
    `生产任务：${productionTasks.length}（未完成 ${unfinishedTasks.length} / 逾期 ${overdueTasks.length}）`,
    `渠道计划：${channelPlans.length}（草稿 ${draftPlans.length} / 待发布 ${readyPlans.length}）`,
    `待处理问题点：${openIssues}`,
    ''
  ];
  const appendList = <T,>(title: string, list: T[], render: (item: T, index: number) => string) => {
    lines.push(title);
    if (list.length === 0) {
      lines.push('无');
      lines.push('');
      return;
    }
    list.forEach((item, index) => lines.push(render(item, index)));
    lines.push('');
  };
  appendList('## 素材库质量检查 - 未打标签素材', untaggedAssets, (item, index) => {
    return `${index + 1}. ${item.moduleName} / ${item.filename}`;
  });
  appendList('## 素材库质量检查 - 缺少备注素材', assetsWithoutNote, (item, index) => {
    return `${index + 1}. ${item.moduleName} / ${item.filename}`;
  });
  appendList('## SKU检查 - 缺封面或封面失效', skuMissingCover, (profile, index) => {
    return `${index + 1}. ${profile.sku || '未填写SKU'} / ${profile.productName || '未填写商品名'}`;
  });
  appendList('## SKU检查 - 缺核心卖点', skuMissingSellingPoints, (profile, index) => {
    return `${index + 1}. ${profile.sku || '未填写SKU'} / ${profile.productName || '未填写商品名'}`;
  });
  appendList('## SKU检查 - 面料/颜色/尺码不完整', skuMissingProductBase, (profile, index) => {
    return `${index + 1}. ${profile.sku || '未填写SKU'} / ${profile.productName || '未填写商品名'}（面料：${profile.fabric || '缺'}，颜色：${profile.colors || '缺'}，尺码：${profile.sizes || '缺'}）`;
  });
  appendList('## SKU检查 - 目标人群/风格关键词不完整', skuMissingAudience, (profile, index) => {
    return `${index + 1}. ${profile.sku || '未填写SKU'} / ${profile.productName || '未填写商品名'}（目标人群：${profile.targetAudience || '缺'}，风格关键词：${profile.styleKeywords || '缺'}）`;
  });
  appendList('## 生产任务检查 - 未完成任务', unfinishedTasks, (task, index) => {
    return `${index + 1}. ${task.title}（${productionStatusLabels[task.status]} / ${task.moduleName || '未指定模块'} / ${task.dueDate || '未定日期'}）`;
  });
  appendList('## 生产任务检查 - 逾期未完成', overdueTasks, (task, index) => {
    return `${index + 1}. ${task.title}（交付日期：${task.dueDate} / 负责人：${task.owner || '未指定'}）`;
  });
  appendList('## 生产任务检查 - 缺负责人', tasksWithoutOwner, (task, index) => {
    return `${index + 1}. ${task.title}（${productionStatusLabels[task.status]} / ${task.moduleName || '未指定模块'}）`;
  });
  appendList('## 生产任务检查 - 缺交付日期', tasksWithoutDueDate, (task, index) => {
    return `${index + 1}. ${task.title}（${productionStatusLabels[task.status]} / ${task.moduleName || '未指定模块'}）`;
  });
  appendList('## 生产任务检查 - 关联素材失效', tasksWithBrokenAsset, (task, index) => {
    return `${index + 1}. ${task.title}（素材ID：${task.linkedAssetId}）`;
  });
  appendList('## 渠道计划检查 - 草稿计划', draftPlans, (plan, index) => {
    return `${index + 1}. ${plan.title}（${plan.channel || '未指定渠道'} / ${plan.contentType || '未指定内容类型'}）`;
  });
  appendList('## 渠道计划检查 - 待发布计划', readyPlans, (plan, index) => {
    return `${index + 1}. ${plan.title}（发布时间：${plan.publishDate || '未定'}）`;
  });
  appendList('## 渠道计划检查 - 缺发布时间', plansWithoutPublishDate, (plan, index) => {
    return `${index + 1}. ${plan.title}（${channelPlanStatusLabels[plan.status]} / ${plan.channel || '未指定渠道'}）`;
  });
  appendList('## 渠道计划检查 - 未关联SKU', plansWithoutSku, (plan, index) => {
    return `${index + 1}. ${plan.title}（${plan.channel || '未指定渠道'} / ${plan.contentType || '未指定内容类型'}）`;
  });
  appendList('## 渠道计划检查 - 关联SKU失效', plansWithBrokenSku, (plan, index) => {
    return `${index + 1}. ${plan.title}（SKU ID：${plan.skuProfileId}）`;
  });
  appendList('## 渠道计划检查 - 关联素材失效', plansWithBrokenAsset, (plan, index) => {
    return `${index + 1}. ${plan.title}（素材ID：${plan.linkedAssetId}）`;
  });
  lines.push('## 建议下一步');
  const recommendations = [
    untaggedAssets.length ? `先给 ${untaggedAssets.length} 个素材补标签，便于按模块、SKU和渠道筛选交付。` : '',
    assetsWithoutNote.length ? `给 ${assetsWithoutNote.length} 个素材补备注，明确用途、版本和修改记录。` : '',
    skuMissingCover.length ? `为 ${skuMissingCover.length} 个SKU补封面素材，保证后续任务包和渠道计划能追踪主视觉。` : '',
    skuMissingSellingPoints.length || skuMissingProductBase.length ? '优先补齐SKU卖点、面料、颜色和尺码，再批量生成详情页、文案和短视频任务。' : '',
    overdueTasks.length ? `处理 ${overdueTasks.length} 个逾期任务，必要时调整交付日期或拆分任务。` : '',
    tasksWithoutOwner.length || tasksWithoutDueDate.length ? '给任务补负责人和交付日期，便于导出进度报告和交付排期。' : '',
    draftPlans.length || readyPlans.length ? '把草稿/待发布渠道计划补齐发布时间、关联SKU和素材，发布后切换为已发布。' : '',
    plansWithBrokenSku.length || plansWithBrokenAsset.length || tasksWithBrokenAsset.length ? '清理失效关联，重新选择本地SKU或资产库素材。' : ''
  ].filter(Boolean);
  if (recommendations.length === 0) {
    lines.push('当前本地业务数据没有明显缺口，可以导出素材包、SKU交付包和发布计划进入交付。');
  } else {
    recommendations.forEach((item, index) => lines.push(`${index + 1}. ${item}`));
  }
  return lines.join('\n');
}
