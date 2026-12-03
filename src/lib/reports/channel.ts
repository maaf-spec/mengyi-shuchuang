import React from 'react';
import type { ChannelPlan, GalleryItem, LocalSkuProfile } from '../../types';
import { channelPlanStatusLabels } from './production';

export function buildChannelPlanManifest(plans: ChannelPlan[], skuProfiles: LocalSkuProfile[], gallery: GalleryItem[]): string {
  const skuMap = new Map(skuProfiles.map((profile) => [profile.id, profile]));
  const galleryMap = new Map(gallery.map((item) => [item.id, item]));
  const lines = [
    'CloudAtlas 本地发布/渠道计划清单',
    `导出时间：${new Date().toLocaleString()}`,
    `计划数量：${plans.length}`,
    ''
  ];
  plans.forEach((plan, index) => {
    const sku = plan.skuProfileId ? skuMap.get(plan.skuProfileId) : null;
    const asset = plan.linkedAssetId ? galleryMap.get(plan.linkedAssetId) : null;
    lines.push(`## ${index + 1}. ${plan.title}`);
    lines.push(`渠道：${plan.channel || '未指定'}`);
    lines.push(`内容类型：${plan.contentType || '未指定'}`);
    lines.push(`状态：${channelPlanStatusLabels[plan.status]}`);
    lines.push(`发布时间：${plan.publishDate || '未指定'}`);
    lines.push(`关联SKU：${sku ? `${sku.sku} / ${sku.productName}` : '未关联'}`);
    lines.push(`关联素材：${asset ? `${asset.moduleName} / ${asset.filename}` : '未关联'}`);
    lines.push(`开场钩子：${plan.hook || '未填写'}`);
    lines.push(`内容方向：${plan.contentBrief || '未填写'}`);
    lines.push(`备注：${plan.note || '无'}`);
    lines.push(`更新时间：${new Date(plan.updatedAt).toLocaleString()}`);
    lines.push('');
  });
  return lines.join('\n');
}

export function buildChannelContentBrief(plan: ChannelPlan, skuProfiles: LocalSkuProfile[], gallery: GalleryItem[]): string {
  const sku = plan.skuProfileId ? skuProfiles.find((profile) => profile.id === plan.skuProfileId) : null;
  const asset = plan.linkedAssetId ? gallery.find((item) => item.id === plan.linkedAssetId) : null;
  const productName = sku?.productName || plan.title;
  const sellingPoints = sku?.sellingPoints || plan.contentBrief || '围绕商品核心卖点展开';
  return [
    `# ${plan.title} 渠道内容底稿`,
    '',
    '## 发布计划',
    `渠道：${plan.channel || '未指定'}`,
    `内容类型：${plan.contentType || '未指定'}`,
    `发布时间：${plan.publishDate || '未指定'}`,
    `状态：${channelPlanStatusLabels[plan.status]}`,
    `关联素材：${asset ? `${asset.moduleName} / ${asset.filename}` : '未关联'}`,
    '',
    '## 关联商品',
    `SKU：${sku?.sku || '未关联'}`,
    `商品名称：${productName}`,
    `品类：${sku?.category || '未填写'}`,
    `价格带：${sku?.priceBand || '未填写'}`,
    `目标人群：${sku?.targetAudience || '未填写'}`,
    `风格关键词：${sku?.styleKeywords || '未填写'}`,
    `面料/颜色/尺码：${[sku?.fabric, sku?.colors, sku?.sizes].filter(Boolean).join(' / ') || '未填写'}`,
    '',
    '## 内容骨架',
    `开场钩子：${plan.hook || `为什么这件${productName}适合现在入手？`}`,
    `核心卖点：${sellingPoints}`,
    `内容方向：${plan.contentBrief || '围绕商品场景、上身效果、细节卖点和购买理由组织内容。'}`,
    '',
    '## 渠道执行稿',
    `标题建议：${productName}｜${plan.channel || '渠道'} ${plan.contentType || '内容'}发布`,
    '正文结构：',
    '1. 用场景痛点开头，说明目标人群为什么需要这件商品。',
    '2. 展示版型、面料、颜色和上身/使用效果。',
    '3. 补充搭配建议、适用场景和购买理由。',
    '4. 收尾引导收藏、咨询、进店或直播间查看。',
    '',
    '## 画面/素材建议',
    asset
      ? `优先使用关联素材“${asset.filename}”，根据渠道裁切成主图、封面或分镜画面。`
      : '优先从资产库选择主图、详情页图、短视频分镜或海报素材作为发布画面。',
    '需要补齐：首图/封面、细节图、上身图、场景图、卖点字幕或详情页挂载入口。',
    '',
    '## 本地备注',
    plan.note || '无'
  ].join('\n');
}

export function buildSkuChannelPlanPack(profile: LocalSkuProfile): Array<Omit<ChannelPlan, 'id' | 'createdAt' | 'updatedAt'>> {
  const sku = profile.sku || '未填写SKU';
  const name = profile.productName || sku;
  const audience = profile.targetAudience || '目标用户';
  const sellingPoints = profile.sellingPoints || '商品核心卖点';
  const linkedAssetId = profile.coverAssetId;
  const baseBrief = [
    `SKU：${sku}`,
    `商品：${name}`,
    profile.category ? `品类：${profile.category}` : '',
    profile.priceBand ? `价格带：${profile.priceBand}` : '',
    profile.styleKeywords ? `风格关键词：${profile.styleKeywords}` : '',
    `核心卖点：${sellingPoints}`
  ].filter(Boolean).join('\n');
  return [
    {
      title: `${sku} 小红书种草图文`,
      channel: '小红书',
      contentType: '种草图文',
      status: 'draft',
      skuProfileId: profile.id,
      linkedAssetId,
      hook: `${audience}为什么会需要这件${name}？`,
      contentBrief: `${baseBrief}\n\n方向：用真实穿搭场景开头，讲上身效果、细节质感、搭配建议和收藏理由。`,
      note: '适合搭配主图、细节图、场景图发布。'
    },
    {
      title: `${sku} 抖音短视频脚本`,
      channel: '抖音',
      contentType: '短视频脚本',
      status: 'draft',
      skuProfileId: profile.id,
      linkedAssetId,
      hook: `3秒讲清这件${name}值不值得入手`,
      contentBrief: `${baseBrief}\n\n方向：开场痛点、上身展示、细节特写、搭配变化、结尾转化。`,
      note: '可衔接短视频模块生成分镜或视频。'
    },
    {
      title: `${sku} 私域朋友圈文案`,
      channel: '私域朋友圈',
      contentType: '私域文案',
      status: 'draft',
      skuProfileId: profile.id,
      linkedAssetId,
      hook: `${name}今日上新，适合${audience}`,
      contentBrief: `${baseBrief}\n\n方向：少广告感，先讲使用场景，再讲卖点，最后引导咨询尺码/颜色。`,
      note: '适合搭配 3-6 张图发朋友圈或企微群。'
    },
    {
      title: `${sku} 直播间讲解话术`,
      channel: '直播间',
      contentType: '直播话术',
      status: 'draft',
      skuProfileId: profile.id,
      linkedAssetId,
      hook: `这件${name}先看版型和面料`,
      contentBrief: `${baseBrief}\n\n方向：按痛点、版型、面料、颜色尺码、搭配建议、下单提醒组织讲解。`,
      note: '适合主播口播和场控提示。'
    },
    {
      title: `${sku} 店铺首页/详情挂载`,
      channel: '店铺首页',
      contentType: '详情页挂载',
      status: 'draft',
      skuProfileId: profile.id,
      linkedAssetId,
      hook: `${name}主推视觉入口`,
      contentBrief: `${baseBrief}\n\n方向：准备首页坑位图、详情页入口文案、卖点短句和跳转说明。`,
      note: '适合与详情页长图、海报和资产包一起交付。'
    }
  ];
}
