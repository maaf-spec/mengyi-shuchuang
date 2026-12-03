import React from 'react';
import type { GalleryItem } from '../types';

export function saveTextContent(text: string | undefined, filename: string) {
  if (!text) return;
  void window.cloudatlas.saveFile({ content: text, defaultName: filename });
}

export function loadImageData(dataUrl: string): Promise<ImageData> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = image.naturalWidth || image.width;
      canvas.height = image.naturalHeight || image.height;
      const context = canvas.getContext('2d', { willReadFrequently: true });
      if (!context) {
        reject(new Error('无法创建 PSD 画布'));
        return;
      }
      context.drawImage(image, 0, 0);
      resolve(context.getImageData(0, 0, canvas.width, canvas.height));
    };
    image.onerror = () => reject(new Error('图片读取失败，无法生成 PSD'));
    image.src = dataUrl;
  });
}

export function parseSizeValue(size?: string): { width: number; height: number } | null {
  const match = String(size || '').match(/^(\d+)x(\d+)$/);
  if (!match) return null;
  return { width: Number(match[1]), height: Number(match[2]) };
}

export function resolutionStatus(item: GalleryItem): string {
  if (!item.width || !item.height) return '未检测像素';
  const actual = `${item.width}x${item.height}`;
  const target = parseSizeValue(item.targetSize);
  if (!target) return actual;
  const ok = item.width >= target.width && item.height >= target.height;
  return `${actual} / ${ok ? '达标' : `低于${item.targetResolution || '目标'}`}`;
}

export function parseJsonObject<T>(raw: string): T {
  let text = raw.trim();
  if (text.startsWith('```')) {
    text = text.replace(/^```[a-zA-Z]*\s*/, '').replace(/\s*```$/, '').trim();
  }
  const first = text.indexOf('{');
  const last = text.lastIndexOf('}');
  if (first < 0 || last <= first) throw new Error('AI 返回内容不是有效 JSON');
  return JSON.parse(text.slice(first, last + 1)) as T;
}

export function loadBrowserImage(dataUrl: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('图片读取失败'));
    img.src = dataUrl;
  });
}

export function seekVideo(video: HTMLVideoElement, time: number): Promise<void> {
  return new Promise((resolve, reject) => {
    const cleanup = () => {
      video.removeEventListener('seeked', onSeeked);
      video.removeEventListener('error', onError);
    };
    const onSeeked = () => {
      cleanup();
      resolve();
    };
    const onError = () => {
      cleanup();
      reject(new Error('视频定位失败'));
    };
    video.addEventListener('seeked', onSeeked, { once: true });
    video.addEventListener('error', onError, { once: true });
    video.currentTime = time;
  });
}

export function loadVideoMetadata(video: HTMLVideoElement, src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const cleanup = () => {
      video.removeEventListener('loadedmetadata', onLoaded);
      video.removeEventListener('error', onError);
    };
    const onLoaded = () => {
      cleanup();
      resolve();
    };
    const onError = () => {
      cleanup();
      reject(new Error('视频读取失败，请确认文件格式可播放'));
    };
    video.addEventListener('loadedmetadata', onLoaded, { once: true });
    video.addEventListener('error', onError, { once: true });
    video.src = src;
    video.load();
  });
}

export async function extractVideoFrames(dataUrl: string, maxFrames = 8): Promise<string[]> {
  const video = document.createElement('video');
  video.muted = true;
  video.preload = 'metadata';
  video.crossOrigin = 'anonymous';
  await loadVideoMetadata(video, dataUrl);
  const duration = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 1;
  const width = video.videoWidth || 720;
  const height = video.videoHeight || 1280;
  const scale = Math.min(1, 720 / Math.max(width, height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(width * scale));
  canvas.height = Math.max(1, Math.round(height * scale));
  const context = canvas.getContext('2d');
  if (!context) throw new Error('无法创建视频抽帧画布');
  const count = Math.max(3, Math.min(maxFrames, Math.ceil(duration / 2)));
  const frames: string[] = [];
  for (let index = 0; index < count; index += 1) {
    const ratio = count === 1 ? 0 : index / (count - 1);
    const time = Math.min(Math.max(0, duration * ratio), Math.max(0, duration - 0.08));
    await seekVideo(video, time);
    context.drawImage(video, 0, 0, canvas.width, canvas.height);
    frames.push(canvas.toDataURL('image/jpeg', 0.82));
  }
  video.removeAttribute('src');
  video.load();
  return frames;
}
