import React from 'react';
import type { ChannelPlan, GalleryItem, LocalSkuProfile, ProductionTask } from '../../types';
import { fabricWeightTiers } from '../../prompts/catalog';
import { channelPlanStatusLabels, productionStatusLabels } from './production';

export function skuWeightText(profile: LocalSkuProfile): string {
  const tier = fabricWeightTiers.find((item) => item.id === profile.fabricWeightTier);
  const parts = [tier?.label, profile.fabricWeightValue?.trim() ? `${profile.fabricWeightValue.trim()} g/m²` : ''].filter(Boolean);
  return parts.join(' · ');
}

export function skuSearchKeys(profile: LocalSkuProfile): string[] {
  return [profile.sku, profile.productName].map((value) => value?.trim()).filter((value): value is string => Boolean(value));
}

export function assetBelongsToSku(item: GalleryItem, profile: LocalSkuProfile): boolean {
  if (profile.coverAssetId && item.id === profile.coverAssetId) return true;
  const keys = skuSearchKeys(profile);
  if (keys.length === 0) return false;
  const haystack = [item.moduleName, item.filename, item.prompt, item.text, item.note, item.tags?.join(' ')]
    .filter(Boolean)
    .join('\n')
    .toLowerCase();
  return keys.some((key) => haystack.includes(key.toLowerCase()));
}

export function taskBelongsToSku(task: ProductionTask, profile: LocalSkuProfile): boolean {
  if (profile.coverAssetId && task.linkedAssetId === profile.coverAssetId) return true;
  const keys = skuSearchKeys(profile);
  if (keys.length === 0) return false;
  const haystack = [task.title, task.moduleName, task.note].filter(Boolean).join('\n').toLowerCase();
  return keys.some((key) => haystack.includes(key.toLowerCase()));
}

export function channelPlanBelongsToSku(plan: ChannelPlan, profile: LocalSkuProfile): boolean {
  if (plan.skuProfileId === profile.id) return true;
  if (profile.coverAssetId && plan.linkedAssetId === profile.coverAssetId) return true;
  const keys = skuSearchKeys(profile);
  if (keys.length === 0) return false;
  const haystack = [plan.title, plan.channel, plan.contentType, plan.hook, plan.contentBrief, plan.note].filter(Boolean).join('\n').toLowerCase();
  return keys.some((key) => haystack.includes(key.toLowerCase()));
}

export function buildLaunchWaveReport(
  profiles: LocalSkuProfile[],
  productionTasks: ProductionTask[],
  channelPlans: ChannelPlan[],
  gallery: GalleryItem[],
  waveName: string,
  launchDate: string
): string {
  const cleanWaveName = waveName.trim() || '未命名上新批次';
  const totalTasks = profiles.flatMap((profile) => productionTasks.filter((task) => taskBelongsToSku(task, profile)));
  const totalPlans = profiles.flatMap((profile) => channelPlans.filter((plan) => channelPlanBelongsToSku(plan, profile)));
  const uniqueTaskIds = new Set(totalTasks.map((task) => task.id));
  const uniquePlanIds = new Set(totalPlans.map((plan) => plan.id));
  const uniqueAssetIds = new Set(
    profiles.flatMap((profile) => gallery.filter((item) => assetBelongsToSku(item, profile)).map((item) => item.id))
  );
  const doneTaskIds = new Set(totalTasks.filter((task) => task.status === 'done').map((task) => task.id));
  const publishedPlanIds = new Set(totalPlans.filter((plan) => plan.status === 'published').map((plan) => plan.id));
  const lines = [
    'CloudAtlas 本地上新批次作战表',
    `批次名称：${cleanWaveName}`,
    `计划上新日：${launchDate || '未设置'}`,
    `导出时间：${new Date().toLocaleString()}`,
    '说明：本作战表基于当前SKU档案、资产库、生产任务和渠道计划生成。',
    '',
    '## 批次总览',
    `SKU数量：${profiles.length}`,
    `关联素材：${uniqueAssetIds.size}`,
    `关联生产任务：${uniqueTaskIds.size}（已完成 ${doneTaskIds.size}）`,
    `关联渠道计划：${uniquePlanIds.size}（已发布 ${publishedPlanIds.size}）`,
    ''
  ];
  if (profiles.length === 0) {
    lines.push('当前没有纳入批次的SKU。请先建立SKU档案，或调整批次SKU筛选条件。');
    return lines.join('\n');
  }
  lines.push('## SKU交付矩阵');
  profiles.forEach((profile, index) => {
    const assets = gallery.filter((item) => assetBelongsToSku(item, profile));
    const tasks = productionTasks.filter((task) => taskBelongsToSku(task, profile));
    const plans = channelPlans.filter((plan) => channelPlanBelongsToSku(plan, profile));
    const doneCount = tasks.filter((task) => task.status === 'done').length;
    const publishedCount = plans.filter((plan) => plan.status === 'published').length;
    const missingFields = [
      !profile.coverAssetId ? '封面素材' : '',
      !profile.sellingPoints?.trim() ? '核心卖点' : '',
      !profile.fabric?.trim() ? '面料' : '',
      !profile.colors?.trim() ? '颜色' : '',
      !profile.sizes?.trim() ? '尺码' : '',
      !profile.targetAudience?.trim() ? '目标人群' : '',
      !profile.styleKeywords?.trim() ? '风格关键词' : ''
    ].filter(Boolean);
    lines.push(`### ${index + 1}. ${profile.sku || '未填写SKU'} / ${profile.productName || '未填写商品名'}`);
    lines.push(`品类/季节：${profile.category || '未填品类'} / ${profile.season || '未填季节'}`);
    lines.push(`价格带：${profile.priceBand || '未填写'}`);
    lines.push(`核心卖点：${profile.sellingPoints || '未填写'}`);
    lines.push(`面料/颜色/尺码：${[profile.fabric, profile.colors, profile.sizes].filter(Boolean).join(' / ') || '未填写'}`);
    lines.push(`克重：${skuWeightText(profile) || '未填写'}`);
    lines.push(`目标人群/风格：${[profile.targetAudience, profile.styleKeywords].filter(Boolean).join(' / ') || '未填写'}`);
    lines.push(`关联素材：${assets.length}`);
    lines.push(`生产任务：${tasks.length}（已完成 ${doneCount} / 未完成 ${tasks.length - doneCount}）`);
    lines.push(`渠道计划：${plans.length}（已发布 ${publishedCount} / 待处理 ${plans.length - publishedCount}）`);
    lines.push(`资料缺口：${missingFields.length ? missingFields.join('、') : '无'}`);
    if (tasks.length > 0) {
      lines.push('任务明细：');
      tasks.forEach((task) => {
        lines.push(`- ${productionStatusLabels[task.status]}｜${task.title}｜${task.dueDate || '未定日期'}｜${task.owner || '未指定负责人'}`);
      });
    }
    if (plans.length > 0) {
      lines.push('渠道明细：');
      plans.forEach((plan) => {
        lines.push(`- ${channelPlanStatusLabels[plan.status]}｜${plan.channel || '未指定渠道'}｜${plan.title}｜${plan.publishDate || '未定日期'}`);
      });
    }
    lines.push('');
  });
  lines.push('## 批次执行建议');
  lines.push('1. 先补齐缺封面、缺卖点、缺面料/颜色/尺码的SKU，再批量生成视觉和详情页任务。');
  lines.push('2. 对未完成任务补负责人和交付日期，按上新日倒排主图、详情页、文案、短视频和交付检查。');
  lines.push('3. 每个SKU至少准备小红书、抖音、私域/直播或店铺首页中的核心渠道计划，并关联主视觉素材。');
  lines.push('4. 批次交付前导出本地业务交付总检报告，清理失效关联和未发布计划。');
  return lines.join('\n');
}

export function buildSkuProfileManifest(profiles: LocalSkuProfile[], gallery: GalleryItem[]): string {
  const galleryMap = new Map(gallery.map((item) => [item.id, item]));
  const lines = [
    'CloudAtlas 本地商品/SKU档案清单',
    `导出时间：${new Date().toLocaleString()}`,
    `商品数量：${profiles.length}`,
    ''
  ];
  profiles.forEach((profile, index) => {
    const cover = profile.coverAssetId ? galleryMap.get(profile.coverAssetId) : null;
    lines.push(`## ${index + 1}. ${profile.productName || profile.sku}`);
    lines.push(`SKU：${profile.sku || '未填写'}`);
    lines.push(`品类：${profile.category || '未填写'}`);
    lines.push(`季节/波段：${profile.season || '未填写'}`);
    lines.push(`卖点：${profile.sellingPoints || '未填写'}`);
    lines.push(`面料：${profile.fabric || '未填写'}`);
    lines.push(`克重：${skuWeightText(profile) || '未填写'}`);
    lines.push(`颜色：${profile.colors || '未填写'}`);
    lines.push(`尺码：${profile.sizes || '未填写'}`);
    lines.push(`价格带：${profile.priceBand || '未填写'}`);
    lines.push(`目标人群：${profile.targetAudience || '未填写'}`);
    lines.push(`风格关键词：${profile.styleKeywords || '未填写'}`);
    lines.push(`封面素材：${cover ? `${cover.moduleName} / ${cover.filename}` : '未关联'}`);
    lines.push(`备注：${profile.note || '无'}`);
    lines.push(`更新时间：${new Date(profile.updatedAt).toLocaleString()}`);
    lines.push('');
  });
  return lines.join('\n');
}

export function buildSkuProductionBrief(profile: LocalSkuProfile, gallery: GalleryItem[]): string {
  const cover = profile.coverAssetId ? gallery.find((item) => item.id === profile.coverAssetId) : null;
  return [
    `# ${profile.productName || profile.sku} 本地业务生产底稿`,
    '',
    '## 商品基础信息',
    `SKU/货号：${profile.sku || '未填写'}`,
    `商品名称：${profile.productName || '未填写'}`,
    `品类：${profile.category || '未填写'}`,
    `季节/波段：${profile.season || '未填写'}`,
    `价格带：${profile.priceBand || '未填写'}`,
    `封面素材：${cover ? `${cover.moduleName} / ${cover.filename}` : '未关联'}`,
    '',
    '## 商品约束',
    `面料：${profile.fabric || '未填写'}`,
    `克重：${skuWeightText(profile) || '未填写'}`,
    `颜色：${profile.colors || '未填写'}`,
    `尺码：${profile.sizes || '未填写'}`,
    `目标人群：${profile.targetAudience || '未填写'}`,
    `风格关键词：${profile.styleKeywords || '未填写'}`,
    '',
    '## 核心卖点',
    profile.sellingPoints || '未填写',
    '',
    '## 可直接用于详情页的要求',
    `围绕“${profile.productName || profile.sku}”生成电商详情页内容，必须保留 SKU、品类、颜色、面料、尺码和核心卖点，不要改成其他款式。`,
    '详情页建议覆盖：首屏利益点、面料细节、版型/上身效果、场景搭配、颜色尺码、卖点总结。',
    '',
    '## 可直接用于视觉生图的要求',
    `生成服装商业图时保持商品真实结构，优先表现：${profile.sellingPoints || '商品核心卖点'}。`,
    `视觉风格关键词：${profile.styleKeywords || '按商品定位保持真实电商质感'}。`,
    `目标人群与场景：${profile.targetAudience || '按商品定位选择合适场景'}。`,
    '',
    '## 可直接用于文案/短视频的要求',
    '输出文案时先讲用户场景，再讲版型和面料，最后给出购买理由；短视频脚本需要包含开场钩子、上身展示、细节特写、搭配建议和收尾转化。',
    '',
    '## 本地备注',
    profile.note || '无'
  ].join('\n');
}

export function buildSkuProductionTaskPack(profile: LocalSkuProfile): Array<Omit<ProductionTask, 'id' | 'createdAt' | 'updatedAt'>> {
  const name = profile.productName || profile.sku || '未命名商品';
  const sku = profile.sku || '未填写SKU';
  const baseNote = [
    `SKU：${sku}`,
    `商品：${name}`,
    profile.category ? `品类：${profile.category}` : '',
    profile.season ? `季节/波段：${profile.season}` : '',
    profile.sellingPoints ? `核心卖点：${profile.sellingPoints}` : '',
    profile.fabric ? `面料：${profile.fabric}` : '',
    skuWeightText(profile) ? `克重：${skuWeightText(profile)}` : '',
    profile.colors ? `颜色：${profile.colors}` : '',
    profile.sizes ? `尺码：${profile.sizes}` : '',
    profile.styleKeywords ? `风格关键词：${profile.styleKeywords}` : ''
  ].filter(Boolean).join('\n');
  const linkedAssetId = profile.coverAssetId;
  return [
    {
      title: `${sku} 主图/平铺图生产`,
      moduleName: '平铺/精修',
      status: 'todo',
      linkedAssetId,
      note: `${baseNote}\n\n目标：生成可上架主图，锁定商品结构、颜色、面料和版型，不改变款式。`
    },
    {
      title: `${sku} 模特场景图生产`,
      moduleName: '室内/室外实拍',
      status: 'todo',
      linkedAssetId,
      note: `${baseNote}\n\n目标：生成适合目标人群的穿搭场景图，突出上身效果和核心卖点。`
    },
    {
      title: `${sku} 详情页长图内容`,
      moduleName: '详情页',
      status: 'todo',
      linkedAssetId,
      note: `${baseNote}\n\n目标：拆分首屏、面料、版型、颜色尺码、场景搭配和卖点总结，最终可拼接详情页长图。`
    },
    {
      title: `${sku} 商品文案与标题关键词`,
      moduleName: '视觉文案',
      status: 'todo',
      linkedAssetId,
      note: `${baseNote}\n\n目标：输出标题、卖点、详情页文案、平台种草文案和搜索关键词。`
    },
    {
      title: `${sku} 短视频脚本/分镜`,
      moduleName: '短视频',
      status: 'todo',
      linkedAssetId,
      note: `${baseNote}\n\n目标：输出开场钩子、上身展示、细节特写、搭配建议、转化收尾的短视频脚本。`
    },
    {
      title: `${sku} 交付检查与素材打包`,
      moduleName: '生产看板',
      status: 'todo',
      linkedAssetId,
      note: `${baseNote}\n\n目标：检查主图、详情页、文案、短视频素材是否齐全，补标签/备注后导出素材包。`
    }
  ];
}

export function buildSkuDeliveryPackage(profiles: LocalSkuProfile[], gallery: GalleryItem[]): string {
  const lines = [
    'CloudAtlas 本地SKU批量交付包',
    `导出时间：${new Date().toLocaleString()}`,
    `SKU数量：${profiles.length}`,
    '',
    '## 批量生产说明',
    '本文件用于交接商品资料、视觉生产底稿和标准任务计划。',
    ''
  ];
  profiles.forEach((profile, index) => {
    lines.push(`# ${index + 1}. ${profile.productName || profile.sku}`);
    lines.push('');
    lines.push('## 商品档案');
    lines.push(buildSkuProfileManifest([profile], gallery));
    lines.push('## 业务生产底稿');
    lines.push(buildSkuProductionBrief(profile, gallery));
    lines.push('');
    lines.push('## 标准生产任务包');
    buildSkuProductionTaskPack(profile).forEach((task, taskIndex) => {
      lines.push(`### ${taskIndex + 1}. ${task.title}`);
      lines.push(`模块：${task.moduleName}`);
      lines.push(`状态：${productionStatusLabels[task.status]}`);
      lines.push(`备注：${task.note || '无'}`);
      lines.push('');
    });
    lines.push('---');
    lines.push('');
  });
  return lines.join('\n');
}
