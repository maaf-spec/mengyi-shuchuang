import React from 'react';
import type { Option } from '../components/forms/FormControls';
import type { DetailPreset, DetailPresetScreen } from '../prompts/catalog';
import type { Ratio } from '../types';
import { loadBrowserImage } from './media';

export type StoryboardGridId = '2x2' | '3x2' | '3x3';

export interface StoryboardFrame {
  id: string;
  index: number;
  dataUrl: string;
  prompt: string;
  redrawn?: boolean;
}

export const storyboardGridOptions: Array<Option<StoryboardGridId> & { rows: number; cols: number; panels: number }> = [
  { value: '2x2', label: '2x2 · 4格', rows: 2, cols: 2, panels: 4 },
  { value: '3x2', label: '3x2 · 6格', rows: 2, cols: 3, panels: 6 },
  { value: '3x3', label: '3x3 · 9格', rows: 3, cols: 3, panels: 9 }
];

export async function splitDetailLongImage(dataUrl: string): Promise<string[]> {
  const img = await loadBrowserImage(dataUrl);
  const scaledWidth = Math.min(900, img.naturalWidth || img.width);
  const scaledHeight = Math.max(1, Math.round((img.naturalHeight || img.height) * (scaledWidth / (img.naturalWidth || img.width))));
  const analysisCanvas = document.createElement('canvas');
  analysisCanvas.width = scaledWidth;
  analysisCanvas.height = scaledHeight;
  const analysisContext = analysisCanvas.getContext('2d', { willReadFrequently: true });
  if (!analysisContext) throw new Error('无法创建图片分析画布');
  analysisContext.drawImage(img, 0, 0, scaledWidth, scaledHeight);
  const pixels = analysisContext.getImageData(0, 0, scaledWidth, scaledHeight).data;
  const sampleStep = Math.max(1, Math.floor(scaledWidth / 180));

  const rowVariance = (row: number) => {
    let r = 0;
    let g = 0;
    let b = 0;
    let count = 0;
    for (let x = 0; x < scaledWidth; x += sampleStep) {
      const offset = (row * scaledWidth + x) * 4;
      r += pixels[offset];
      g += pixels[offset + 1];
      b += pixels[offset + 2];
      count += 1;
    }
    const mr = r / count;
    const mg = g / count;
    const mb = b / count;
    let variance = 0;
    for (let x = 0; x < scaledWidth; x += sampleStep) {
      const offset = (row * scaledWidth + x) * 4;
      variance += Math.abs(pixels[offset] - mr) + Math.abs(pixels[offset + 1] - mg) + Math.abs(pixels[offset + 2] - mb);
    }
    return variance;
  };

  const chunks: string[] = [];
  const targetHeight = scaledWidth * (16 / 9);
  let currentY = 0;
  while (currentY < scaledHeight - 40 && chunks.length < 20) {
    const targetCut = currentY + targetHeight;
    let cutY = Math.min(scaledHeight, Math.round(targetCut));
    if (targetCut < scaledHeight) {
      const radius = Math.floor(targetHeight * 0.35);
      const searchStart = Math.max(currentY + 80, Math.floor(targetCut - radius));
      const searchEnd = Math.min(scaledHeight - 8, Math.floor(targetCut + radius));
      let bestScore = Number.POSITIVE_INFINITY;
      for (let row = searchStart; row <= searchEnd; row += 2) {
        const score = rowVariance(row) + Math.abs(row - targetCut) * 0.35;
        if (score < bestScore) {
          bestScore = score;
          cutY = row;
        }
      }
    }
    if (cutY <= currentY + 30) break;

    const sourceY = Math.round((currentY / scaledHeight) * (img.naturalHeight || img.height));
    const sourceH = Math.max(1, Math.round(((cutY - currentY) / scaledHeight) * (img.naturalHeight || img.height)));
    const sliceW = Math.min(768, img.naturalWidth || img.width);
    const sliceH = Math.max(1, Math.round(sourceH * (sliceW / (img.naturalWidth || img.width))));
    const sliceCanvas = document.createElement('canvas');
    sliceCanvas.width = sliceW;
    sliceCanvas.height = sliceH;
    const sliceContext = sliceCanvas.getContext('2d');
    if (!sliceContext) throw new Error('无法创建切片画布');
    sliceContext.fillStyle = '#ffffff';
    sliceContext.fillRect(0, 0, sliceW, sliceH);
    sliceContext.drawImage(img, 0, sourceY, img.naturalWidth || img.width, sourceH, 0, 0, sliceW, sliceH);
    chunks.push(sliceCanvas.toDataURL('image/jpeg', 0.82));
    currentY = cutY;
  }

  return chunks.length > 0 ? chunks : [dataUrl];
}

export async function stitchDetailLongImage(slides: string[]): Promise<string> {
  if (slides.length < 2) {
    throw new Error('详情页长图拼接至少需要 2 张已生成页面');
  }
  const images = await Promise.all(slides.map((slide) => loadBrowserImage(slide)));
  const targetWidth = Math.min(1080, ...images.map((img) => img.naturalWidth || img.width));
  const scaled = images.map((img) => {
    const width = img.naturalWidth || img.width;
    const height = img.naturalHeight || img.height;
    return {
      img,
      width: targetWidth,
      height: Math.max(1, Math.round(height * (targetWidth / width)))
    };
  });
  const totalHeight = scaled.reduce((sum, item) => sum + item.height, 0);
  const canvas = document.createElement('canvas');
  canvas.width = targetWidth;
  canvas.height = totalHeight;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('无法创建详情页长图画布');
  context.fillStyle = '#ffffff';
  context.fillRect(0, 0, canvas.width, canvas.height);
  let y = 0;
  for (const item of scaled) {
    context.drawImage(item.img, 0, y, item.width, item.height);
    y += item.height;
  }
  return canvas.toDataURL('image/png', 1);
}

export function normalizeDetailDisplayType(value: unknown): DetailPresetScreen['displayType'] {
  const normalized = String(value || '').trim();
  if (['model', 'product', 'text', 'graphic', 'hero', 'detail', 'size', 'styling', 'brand'].includes(normalized)) {
    return normalized as DetailPresetScreen['displayType'];
  }
  return 'graphic';
}

export function createDetailPresetFromAnalysis(parsed: any): DetailPreset {
  const rawScreens = Array.isArray(parsed?.screens) ? parsed.screens : [];
  const screens = rawScreens.slice(0, 20).map((screen: any, index: number): DetailPresetScreen => ({
    index: index + 1,
    label: String(screen?.label || `页面 ${index + 1}`),
    style: String(screen?.style || '原长图视觉风格'),
    design: String(screen?.design || '沿用参考长图版式、字体、色彩和装饰元素'),
    copywriting: String(screen?.copywriting || '按当前商品重新生成对应页面文案'),
    layout: String(screen?.layout || '保持参考长图的空间结构和图文比例'),
    displayType: normalizeDetailDisplayType(screen?.displayType),
    generationPrompt: String(screen?.generationPrompt || 'Composite detail page. Recreate the analyzed ecommerce detail page layout with a new fashion product, preserving typography zones, product placement, color palette and commercial hierarchy.')
  }));
  if (screens.length === 0) throw new Error('AI 没有返回可用页面结构');
  return {
    id: `custom_detail_${Date.now()}`,
    name: String(parsed?.name || `自定义详情页预设 ${new Date().toLocaleTimeString()}`),
    overallStyle: String(parsed?.overallStyle || '由详情页长图分析得到的自定义视觉风格'),
    suitableCategories: String(parsed?.suitableCategories || '服装电商详情页'),
    screenCount: screens.length,
    colorPalette: String(parsed?.colorPalette || '参考长图主色系统'),
    suggestedRefInfo: String(parsed?.suggestedRefInfo || '产品正反面、细节图、模特图、尺码表'),
    screens
  };
}

export function getStoryboardGrid(gridId: StoryboardGridId) {
  return storyboardGridOptions.find((item) => item.value === gridId) || storyboardGridOptions[0];
}

export async function cutStoryboardIntoFrames(dataUrl: string, gridId: StoryboardGridId, caseTitle: string, ratio: Ratio): Promise<StoryboardFrame[]> {
  const grid = getStoryboardGrid(gridId);
  const img = await loadBrowserImage(dataUrl);
  const cellW = Math.floor((img.naturalWidth || img.width) / grid.cols);
  const cellH = Math.floor((img.naturalHeight || img.height) / grid.rows);
  const frames: StoryboardFrame[] = [];
  for (let row = 0; row < grid.rows; row += 1) {
    for (let col = 0; col < grid.cols; col += 1) {
      const index = row * grid.cols + col;
      const canvas = document.createElement('canvas');
      canvas.width = cellW;
      canvas.height = cellH;
      const context = canvas.getContext('2d');
      if (!context) continue;
      context.drawImage(img, col * cellW, row * cellH, cellW, cellH, 0, 0, cellW, cellH);
      frames.push({
        id: `storyboard_frame_${index}_${Date.now()}`,
        index: index + 1,
        dataUrl: canvas.toDataURL('image/png', 1),
        prompt: `Storyboard frame ${index + 1} for ${caseTitle}. Use this frame as the exact visual source for image-to-video generation. Preserve subject, garment, composition, shot intention and commercial rhythm. Target video aspect ratio ${ratio}.`
      });
    }
  }
  return frames;
}
