import { app, BrowserWindow, Menu, dialog, ipcMain, shell, nativeImage, protocol, net } from 'electron';
import path from 'node:path';
import fs from 'node:fs';
import os from 'node:os';
import { spawn } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { writePsdBuffer, type Psd } from 'ag-psd';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const workspaceRoot = path.resolve(__dirname, '..', '..');
const originalResourcesDir = path.resolve(workspaceRoot, 'resources');
const assetProtocol = 'mengyi-asset';
let assetProtocolRegistered = false;

function resolveDevUserDataDir(): string {
  const explicitDir = process.env.MENGYI_USER_DATA_DIR?.trim();
  if (explicitDir) return explicitDir;
  if (!process.env.VITE_DEV_SERVER_URL) return '';
  const devDataRoot = path.join(workspaceRoot, '.dev-user-data');
  if (!fs.existsSync(devDataRoot)) return '';
  const latestCopy = fs.readdirSync(devDataRoot, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && entry.name.startsWith('current-copy-'))
    .map((entry) => entry.name)
    .sort()
    .pop();
  return latestCopy ? path.join(devDataRoot, latestCopy) : '';
}

const devUserDataDir = resolveDevUserDataDir();

if (process.env.VITE_DEV_SERVER_URL) {
  app.commandLine.appendSwitch('disable-gpu');
  app.commandLine.appendSwitch('disable-gpu-compositing');
  app.commandLine.appendSwitch('disable-gpu-sandbox');
  app.commandLine.appendSwitch('disable-features', 'Vulkan,UseSkiaRenderer,CanvasOopRasterization');
  app.commandLine.appendSwitch('disk-cache-size', '0');
  app.disableHardwareAcceleration();
}

if (devUserDataDir) {
  fs.mkdirSync(devUserDataDir, { recursive: true });
  app.setPath('userData', devUserDataDir);
}

protocol.registerSchemesAsPrivileged([
  { scheme: assetProtocol, privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true } }
]);

function findExistingPath(candidates: string[]): string | null {
  return candidates.find((candidate) => fs.existsSync(candidate)) || null;
}

function resourcePath(...parts: string[]): string | null {
  return findExistingPath([
    path.join(process.resourcesPath || '', ...parts),
    path.join(originalResourcesDir, ...parts),
    path.join(workspaceRoot, ...parts)
  ]);
}

function resourcePathWithCandidates(...parts: string[]): { path: string | null; candidates: string[] } {
  const candidates = [
    path.join(process.resourcesPath || '', ...parts),
    path.join(originalResourcesDir, ...parts),
    path.join(workspaceRoot, ...parts)
  ];
  return {
    path: findExistingPath(candidates),
    candidates
  };
}

function appDataPath(...parts: string[]): string {
  const dir = path.join(app.getPath('userData'), ...parts);
  fs.mkdirSync(dir, { recursive: true });
  return dir;
}

function assetUrl(filePath: string): string {
  return `${assetProtocol}://file/${Buffer.from(filePath, 'utf8').toString('base64url')}`;
}

function decodeAssetUrlPath(url: string): string | null {
  try {
    const parsed = new URL(url);
    const encoded = parsed.pathname.replace(/^\/+/, '').replace(/^file\//, '');
    if (!encoded) return null;
    return Buffer.from(encoded, 'base64url').toString('utf8');
  } catch {
    return null;
  }
}

function registerAssetProtocol(): void {
  if (assetProtocolRegistered) return;
  assetProtocolRegistered = true;
  protocol.handle(assetProtocol, async (request) => {
    const filePath = decodeAssetUrlPath(request.url);
    if (!filePath || !fs.existsSync(filePath)) {
      return new Response('Asset not found', { status: 404 });
    }
    return net.fetch(pathToFileURL(filePath).toString());
  });
}

function compactRaw(value: unknown): string | undefined {
  if (value === undefined || value === null) return undefined;
  const text = typeof value === 'string' ? value : JSON.stringify(value);
  return text.length > 1200 ? `${text.slice(0, 1200)}...` : text;
}

function normalizeAppError(error: unknown, fallbackTitle = '操作失败'): {
  title: string;
  reason: string;
  suggestion: string;
  raw?: string;
  status?: number;
  url?: string;
} {
  const anyError = error as Error & { status?: number; url?: string; body?: unknown; code?: string };
  const message = error instanceof Error ? error.message : String(error || fallbackTitle);
  const status = typeof anyError?.status === 'number' ? anyError.status : undefined;
  const url = typeof anyError?.url === 'string' ? anyError.url : undefined;
  const raw = compactRaw(anyError?.body ?? message);
  const lower = message.toLowerCase();

  if (/api key|authorization|unauthorized|401|403|forbidden|鉴权|认证/.test(lower) || status === 401 || status === 403) {
    return {
      title: '接口认证失败',
      reason: message,
      suggestion: '检查设置里的 API Key 是否正确、是否过期，以及中转站是否允许当前模型。',
      raw,
      status,
      url
    };
  }
  if (/base url|model|配置/.test(message)) {
    return {
      title: '接口配置不完整',
      reason: message,
      suggestion: '打开接口设置，确认 Base URL、API Key、模型名称都已填写并保存。',
      raw,
      status,
      url
    };
  }
  if (/fetch failed|econnrefused|enotfound|etimedout|network|timeout|连接|网络/.test(lower)) {
    return {
      title: '中转站连接失败',
      reason: message,
      suggestion: '检查中转站地址是否能访问、网络代理是否正常，必要时复制 Base URL 到浏览器测试。',
      raw,
      status,
      url
    };
  }
  if (status === 400 || status === 422 || /invalid|unsupported|参数|不支持|size|resolution|quality/.test(lower)) {
    return {
      title: '接口参数不支持',
      reason: message,
      suggestion: '优先检查模型名、图片比例、1K/2K/4K、参考图数量。部分中转模型不支持 2K/4K 或图生图参数。',
      raw,
      status,
      url
    };
  }
  if (status === 404 || status === 405) {
    return {
      title: '接口地址不匹配',
      reason: message,
      suggestion: '当前 Base URL 可能已经包含了具体路径，或中转站路径不同。尝试只填写域名根地址或查看中转站文档。',
      raw,
      status,
      url
    };
  }
  if (/json|解析|url\/base64|图片/.test(lower)) {
    return {
      title: '返回内容解析失败',
      reason: message,
      suggestion: '接口已返回但格式不符合当前解析规则。保留原始摘要，检查中转站是否返回图片 URL、base64 或任务 ID。',
      raw,
      status,
      url
    };
  }
  return {
    title: fallbackTitle,
    reason: message,
    suggestion: '查看原始摘要，确认接口、素材文件或本地工具是否正常；如可重试，建议降低分辨率或减少参考图后再试。',
    raw,
    status,
    url
  };
}

function failureResult<T extends object>(base: T, error: unknown, title?: string): T & { success: false; error: string; errorDetail: ReturnType<typeof normalizeAppError> } {
  const errorDetail = normalizeAppError(error, title);
  return {
    ...base,
    success: false,
    error: `${errorDetail.title}：${errorDetail.reason}`,
    errorDetail
  };
}

function mimeFromFilename(filename: string, fallback = 'application/octet-stream'): string {
  const ext = path.extname(filename || '').slice(1).toLowerCase();
  if (ext === 'png') return 'image/png';
  if (ext === 'jpg' || ext === 'jpeg') return 'image/jpeg';
  if (ext === 'webp') return 'image/webp';
  if (ext === 'gif') return 'image/gif';
  if (ext === 'mp4') return 'video/mp4';
  if (ext === 'webm') return 'video/webm';
  if (ext === 'mov') return 'video/quicktime';
  if (ext === 'txt' || ext === 'md') return 'text/plain;charset=utf-8';
  return fallback;
}

function extensionFromMime(mime: string, fallback: string): string {
  if (/png/i.test(mime)) return 'png';
  if (/jpe?g/i.test(mime)) return 'jpg';
  if (/webp/i.test(mime)) return 'webp';
  if (/gif/i.test(mime)) return 'gif';
  if (/mp4/i.test(mime)) return 'mp4';
  if (/webm/i.test(mime)) return 'webm';
  if (/quicktime|mov/i.test(mime)) return 'mov';
  return fallback.replace(/^\./, '') || 'bin';
}

function dataUrlInfo(dataUrl: string): { mime: string; buffer: Buffer } {
  const match = String(dataUrl || '').match(/^data:([^;,]+)[^,]*,(.*)$/s);
  if (!match) return { mime: 'application/octet-stream', buffer: Buffer.from(String(dataUrl || ''), 'base64') };
  return { mime: match[1], buffer: Buffer.from(match[2], 'base64') };
}

function imageInfoFromBuffer(buffer: Buffer): { width?: number; height?: number } {
  const image = nativeImage.createFromBuffer(buffer);
  if (image.isEmpty()) return {};
  const size = image.getSize();
  return { width: size.width, height: size.height };
}

function createImageThumbnail(buffer: Buffer, targetPath: string): string | undefined {
  const image = nativeImage.createFromBuffer(buffer);
  if (image.isEmpty()) return undefined;
  const size = image.getSize();
  const longest = Math.max(size.width, size.height) || 1;
  const scale = Math.min(1, 480 / longest);
  const thumbnail = image.resize({
    width: Math.max(1, Math.round(size.width * scale)),
    height: Math.max(1, Math.round(size.height * scale)),
    quality: 'good'
  });
  fs.writeFileSync(targetPath, thumbnail.toPNG());
  return targetPath;
}

function tmpPath(ext: string): string {
  return path.join(os.tmpdir(), `mengyi_${Date.now()}_${Math.random().toString(16).slice(2)}.${ext.replace(/^\./, '')}`);
}

function writeDataUrlToTemp(dataUrl: string, ext = 'png'): string {
  const filePath = tmpPath(ext);
  const base64 = String(dataUrl || '').includes(',') ? String(dataUrl).split(',')[1] : String(dataUrl || '');
  fs.writeFileSync(filePath, Buffer.from(base64, 'base64'));
  return filePath;
}

function fileToDataUrl(filePath: string, mime = 'image/png'): string {
  return `data:${mime};base64,${fs.readFileSync(filePath).toString('base64')}`;
}

function runProcess(exePath: string, args: string[], cwd?: string): Promise<{ stdout: string; stderr: string }> {
  return new Promise((resolve, reject) => {
    const child = spawn(exePath, args, { cwd: cwd || path.dirname(exePath), windowsHide: true });
    let stdout = '';
    let stderr = '';
    child.stdout?.on('data', (chunk) => { stdout += String(chunk); });
    child.stderr?.on('data', (chunk) => { stderr += String(chunk); });
    child.on('error', reject);
    child.on('close', (code) => {
      if (code === 0) resolve({ stdout, stderr });
      else reject(new Error(`${path.basename(exePath)} exited with code ${code}: ${stderr || stdout}`));
    });
  });
}

function normalizeBaseUrl(value: string): string {
  return String(value || '').trim().replace(/\/+$/, '');
}

const knownEndpointSuffixes = [
  '/api/v1/chat/completions',
  '/v1/chat/completions',
  '/chat/completions',
  '/v1/images/generations',
  '/images/generations',
  '/v1/video/create',
  '/video/create',
  '/v2/videos/generations',
  '/videos/generations',
  '/v1/videos',
  '/videos',
  '/v1/video/query',
  '/video/query',
  '/v1/tasks',
  '/tasks'
];

function stripEndpointSuffix(value: string): string {
  let base = normalizeBaseUrl(value);
  for (const suffix of knownEndpointSuffixes) {
    if (base.toLowerCase().endsWith(suffix.toLowerCase())) {
      base = base.slice(0, base.length - suffix.length).replace(/\/+$/, '');
      break;
    }
  }
  return base;
}

function stripVersionSuffix(value: string): string {
  return normalizeBaseUrl(value)
    .replace(/\/api\/v1$/i, '')
    .replace(/\/v1beta$/i, '')
    .replace(/\/v1$/i, '')
    .replace(/\/+$/, '');
}

function unique<T>(items: T[]): T[] {
  return Array.from(new Set(items.filter(Boolean)));
}

function endpointCandidates(baseUrl: string, paths: string[]): string[] {
  const normalized = normalizeBaseUrl(baseUrl);
  const stripped = stripEndpointSuffix(normalized);
  const root = stripVersionSuffix(stripped);
  const candidates: string[] = [];
  for (const pathPart of paths) {
    const path = pathPart.startsWith('/') ? pathPart : `/${pathPart}`;
    if (normalized.toLowerCase().endsWith(path.toLowerCase())) candidates.push(normalized);
    candidates.push(`${stripped}${path}`);
    if (stripped !== root) candidates.push(`${root}${path}`);
  }
  return unique(candidates);
}

function ensureJsonResponseText(text: string, status: number): unknown {
  const sse = parseSseResponseText(text);
  if (sse) return sse;
  try {
    return text.trim() ? JSON.parse(text) : {};
  } catch {
    throw new Error(`接口返回内容不是 JSON，HTTP ${status}: ${text.slice(0, 200)}`);
  }
}

function parseSseResponseText(text: string): unknown | null {
  const trimmed = text.trim();
  if (!trimmed.startsWith('data:') && !/\ndata:/i.test(trimmed)) return null;
  const chunks: any[] = [];
  const contentParts: string[] = [];
  const refusalParts: string[] = [];
  const usageParts: any[] = [];
  for (const rawLine of trimmed.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line.startsWith('data:')) continue;
    const payload = line.slice(5).trim();
    if (!payload || payload === '[DONE]') continue;
    try {
      const chunk = JSON.parse(payload);
      chunks.push(chunk);
      if (chunk?.usage) usageParts.push(chunk.usage);
      const choices = Array.isArray(chunk?.choices) ? chunk.choices : [];
      for (const choice of choices) {
        const delta = choice?.delta ?? {};
        const message = choice?.message ?? {};
        const deltaContent = normalizeMessageContent(delta.content);
        const messageContent = normalizeMessageContent(message.content);
        if (deltaContent) contentParts.push(deltaContent);
        if (messageContent) contentParts.push(messageContent);
        if (typeof delta.refusal === 'string') refusalParts.push(delta.refusal);
        if (typeof message.refusal === 'string') refusalParts.push(message.refusal);
      }
    } catch {
      contentParts.push(payload);
    }
  }
  if (chunks.length === 0 && contentParts.length === 0) return null;
  const content = contentParts.join('');
  return {
    object: 'sse.aggregate',
    text: content,
    message: content,
    choices: [{ message: { role: 'assistant', content }, finish_reason: chunks.at(-1)?.choices?.[0]?.finish_reason }],
    refusal: refusalParts.join(''),
    usage: usageParts.at(-1),
    chunks
  };
}

function normalizeMessageContent(content: unknown): string {
  if (!content) return '';
  if (typeof content === 'string') return content;
  if (Array.isArray(content)) {
    return content.map((part) => {
      if (typeof part === 'string') return part;
      if (typeof part?.text === 'string') return part.text;
      if (typeof part?.content === 'string') return part.content;
      if (typeof part?.image_url?.url === 'string') return part.image_url.url;
      if (typeof part?.imageUrl === 'string') return part.imageUrl;
      if (typeof part?.url === 'string') return part.url;
      return '';
    }).filter(Boolean).join('');
  }
  if (typeof (content as any)?.text === 'string') return (content as any).text;
  return '';
}

function dataUrlToImageUrl(dataUrl: string): string {
  return dataUrl.startsWith('data:') ? dataUrl : `data:image/jpeg;base64,${dataUrl}`;
}

function extractGeneratedImages(payload: any): string[] {
  const images: string[] = [];
  const visit = (value: any): void => {
    if (!value) return;
    if (typeof value === 'string') {
      const dataUrls = value.match(/data:image\/[a-zA-Z0-9.+-]+;base64,[A-Za-z0-9+/=_-]+/g);
      if (dataUrls) dataUrls.forEach((url) => images.push(url));
      const urls = value.match(/https?:\/\/[^\s"'<>）)]+/g);
      if (urls) urls.filter((url) => /\.(png|jpe?g|webp)(\?|$)/i.test(url) || /image|img|generated|output|file/i.test(url)).forEach((url) => images.push(url));
      return;
    }
    if (Array.isArray(value)) {
      value.forEach(visit);
      return;
    }
    if (typeof value === 'object') {
      const b64 = value.b64_json || value.base64 || value.image_base64 || value.bytesBase64Encoded;
      if (typeof b64 === 'string' && b64.length > 80) images.push(`data:image/png;base64,${b64}`);
      const url = value.url || value.image_url || value.imageUrl || value.output_url || value.image || value.imageUrlEncoded;
      if (typeof url === 'string') visit(url);
      if (value.inlineData?.data) images.push(`data:${value.inlineData.mimeType || 'image/png'};base64,${value.inlineData.data}`);
      Object.values(value).forEach(visit);
    }
  };
  visit(payload?.data);
  visit(payload?.images);
  visit(payload?.output);
  visit(payload?.outputs);
  visit(payload?.predictions);
  visit(payload?.candidates);
  visit(payload?.choices);
  visit(payload?.chunks);
  if (images.length === 0) visit(payload);
  return Array.from(new Set(images));
}

function extractText(payload: any): string {
  const candidates = [
    payload?.text,
    payload?.message,
    payload?.choices?.[0]?.message?.content,
    payload?.choices?.[0]?.text,
    payload?.candidates?.[0]?.content?.parts?.map((part: any) => part.text).filter(Boolean).join('\n')
  ];
  return candidates.find((item) => typeof item === 'string' && item.trim())?.trim() || '';
}

function imageResultFromPayload(data: any): any {
  const images = extractGeneratedImages(data);
  const text = extractText(data);
  if (images.length === 0) {
    return {
      success: false,
      images: [],
      text,
      error: text
        ? `接口已返回，但没有解析到图片 URL/base64。返回文本：${text.slice(0, 300)}`
        : '接口已返回，但没有包含可识别的图片 URL/base64 数据',
      raw: data
    };
  }
  return { success: true, images, text, raw: data };
}

function extractVideoResult(payload: any): { videoUrl?: string; operationName?: string; done?: boolean } {
  const data = payload?.data ?? payload;
  const videoUrl =
    data?.videoUrl ||
    data?.video_url ||
    data?.url ||
    data?.signed_url ||
    data?.signedUrl ||
    data?.download_url ||
    data?.downloadUrl ||
    data?.output_url ||
    data?.data?.video_url ||
    data?.data?.url ||
    data?.data?.signed_url ||
    data?.data?.download_url ||
    data?.videos?.[0]?.url ||
    data?.data?.[0]?.url ||
    data?.output?.[0]?.url ||
    data?.outputs?.[0]?.url;
  const operationName =
    data?.polling_url ||
    data?.pollingUrl ||
    data?.operationName ||
    data?.operation_name ||
    data?.operation_id ||
    data?.task_id ||
    data?.taskId ||
    data?.job_id ||
    data?.jobId ||
    data?.id ||
    data?.generation_id ||
    data?.generationId ||
    data?.name ||
    data?.data?.task_id ||
    data?.data?.taskId ||
    data?.data?.job_id ||
    data?.data?.jobId ||
    data?.data?.id ||
    data?.data?.generation_id;
  const status = String(data?.status || '').toLowerCase();
  const failed = ['failed', 'error', 'cancelled', 'canceled', 'video_generation_failed', 'video_upsampling_failed'].includes(status);
  if (failed) throw new Error(data?.error?.message || data?.message || `视频生成失败：${status}`);
  const done = Boolean(videoUrl) || ['succeeded', 'success', 'completed', 'complete', 'done', 'finished', 'video_upsampling_completed'].includes(status);
  return { videoUrl, operationName: videoUrl ? undefined : operationName ? String(operationName) : undefined, done };
}

async function requestJson(url: string, init: RequestInit): Promise<any> {
  const response = await fetch(url, init);
  const text = await response.text();
  let data: unknown;
  try {
    data = ensureJsonResponseText(text, response.status);
  } catch (error) {
    if (error instanceof Error) {
      (error as Error & { status?: number; url?: string }).status = response.status;
      (error as Error & { status?: number; url?: string }).url = url;
    }
    throw error;
  }
  if (!response.ok) {
    const error = (data as any)?.error?.message || (data as any)?.message || `HTTP ${response.status}`;
    const wrapped = new Error(error) as Error & { status?: number; url?: string; body?: unknown };
    wrapped.status = response.status;
    wrapped.url = url;
    wrapped.body = data;
    throw wrapped;
  }
  return data;
}

function shouldTryNextCandidate(error: unknown): boolean {
  const status = error instanceof Error ? (error as Error & { status?: number }).status : undefined;
  if (!status) return false;
  return [400, 404, 405, 415, 422].includes(status);
}

async function requestJsonCandidates(urls: string[], initFactory: (url: string) => RequestInit): Promise<any> {
  let lastError: unknown;
  for (const url of urls) {
    try {
      return await requestJson(url, initFactory(url));
    } catch (error) {
      lastError = error;
      if (!shouldTryNextCandidate(error)) throw error;
    }
  }
  throw lastError instanceof Error ? lastError : new Error('所有候选接口都请求失败');
}

function buildChatMessages(prompt: string, images: string[] = [], systemInstruction?: string): any[] {
  const content: any[] = [{ type: 'text', text: prompt }];
  for (const image of images) content.push({ type: 'image_url', image_url: { url: dataUrlToImageUrl(image) } });
  return [
    ...(systemInstruction ? [{ role: 'system', content: systemInstruction }] : []),
    { role: 'user', content }
  ];
}

function usesChatImageGeneration(model: string, params: any): boolean {
  const normalized = String(model || '').toLowerCase();
  return Boolean(params.forceChatCompletions || normalized.includes('grok-imagine') || normalized.includes('grok-image') || normalized.includes('gpt-image'));
}

function normalizedImageQuality(params: any): string | undefined {
  const value = String(params.resolution || params.quality || '').toUpperCase();
  if (value === '2K' || value === '4K') return 'hd';
  if (value === '1080P') return 'hd';
  return params.quality;
}

async function generateImageViaChatCompletions(params: any, headers: Record<string, string>, prompt: string, referenceImages: string[], model: string): Promise<any> {
  const data = await requestJsonCandidates(endpointCandidates(params.baseUrl, ['/v1/chat/completions', '/chat/completions', '/api/v1/chat/completions']), () => ({
    method: 'POST',
    headers,
    body: JSON.stringify({
      model,
      messages: buildChatMessages(prompt, referenceImages, params.systemInstruction),
      modalities: ['text', 'image'],
      stream: false,
      temperature: params.temperature ?? 0.7,
      response_format: params.responseFormat,
      size: params.size || params.aspectRatio,
      resolution: params.resolution,
      quality: normalizedImageQuality(params),
      thinking: params.thinkingMode
    })
  }));
  return imageResultFromPayload(data);
}

async function generateImage(params: any): Promise<any> {
  const baseUrl = normalizeBaseUrl(params.baseUrl);
  if (!baseUrl) throw new Error('请先在设置中配置图像模型 Base URL');
  const model = params.model || 'gpt-image-1';
  const prompt = params.prompt || '';
  const referenceImages = params.referenceImages || params.imageDatas || [];
  const headers = {
    Authorization: `Bearer ${params.apiKey}`,
    'Content-Type': 'application/json',
    Accept: 'application/json'
  };

  if (referenceImages.length > 0 || usesChatImageGeneration(model, params)) {
    const sizeHint = params.size ? `\nImage size: ${params.size}.` : '';
    return generateImageViaChatCompletions({ ...params, baseUrl }, headers, prompt + sizeHint, referenceImages, model);
  }

  const data = await requestJsonCandidates(endpointCandidates(baseUrl, ['/v1/images/generations', '/images/generations']), () => ({
    method: 'POST',
    headers,
    body: JSON.stringify({
      model,
      prompt,
      n: params.n || 1,
      size: params.size || params.aspectRatio,
      resolution: params.resolution,
      quality: normalizedImageQuality(params),
      response_format: 'b64_json',
      thinking: params.thinkingMode
    })
  }));
  return imageResultFromPayload(data);
}

async function editImage(params: any): Promise<any> {
  const baseUrl = normalizeBaseUrl(params.baseUrl);
  if (!baseUrl) throw new Error('请先在设置中配置图像编辑 Base URL');
  const data = await requestJsonCandidates(endpointCandidates(baseUrl, ['/v1/chat/completions', '/chat/completions', '/api/v1/chat/completions']), () => ({
    method: 'POST',
    headers: {
      Authorization: `Bearer ${params.apiKey}`,
      'Content-Type': 'application/json',
      Accept: 'application/json'
    },
    body: JSON.stringify({
      model: params.model || 'gpt-image-1',
      messages: buildChatMessages(params.prompt || '', [params.imageData, ...(params.imageDatas || [])].filter(Boolean), params.systemInstruction),
      modalities: ['text', 'image'],
      stream: false,
      mask: params.maskData,
      background: params.background,
      output_format: params.outputFormat,
      resolution: params.resolution,
      size: params.size || params.aspectRatio,
      quality: normalizedImageQuality(params),
      thinking: params.thinkingMode
    })
  }));
  return imageResultFromPayload(data);
}

async function generateText(params: any): Promise<any> {
  const baseUrl = normalizeBaseUrl(params.baseUrl);
  if (!baseUrl) throw new Error('请先在设置中配置视觉/文本模型 Base URL');
  const images = [params.imageData, ...(params.referenceImages || []), ...(params.images || [])].filter(Boolean);
  const data = await requestJsonCandidates(endpointCandidates(baseUrl, ['/v1/chat/completions', '/chat/completions', '/api/v1/chat/completions']), () => ({
    method: 'POST',
    headers: {
      Authorization: `Bearer ${params.apiKey}`,
      'Content-Type': 'application/json',
      Accept: 'application/json'
    },
    body: JSON.stringify({
      model: params.model || 'gpt-4o',
      messages: buildChatMessages(params.prompt || '', images, params.systemInstruction),
      stream: false,
      temperature: params.temperature ?? 0.4
    })
  }));
  return { success: true, text: extractText(data), raw: data };
}

async function generateVideo(params: any): Promise<any> {
  const baseUrl = normalizeBaseUrl(params.baseUrl);
  if (!baseUrl) throw new Error('请先在设置中配置视频模型 Base URL');
  const payload: any = {
    model: params.model,
    prompt: params.prompt,
    aspect_ratio: params.aspectRatio,
    resolution: params.resolution,
    duration: params.durationSeconds,
    durationSeconds: params.durationSeconds
  };
  if (params.imageData) {
    payload.image = params.imageData;
    payload.image_url = params.imageData;
    payload.images = [params.imageData];
  }
  if (params.referenceImages?.length) payload.images = params.referenceImages;
  const data = await requestJsonCandidates(endpointCandidates(baseUrl, ['/v1/video/create', '/video/create', '/v1/videos', '/videos', '/v2/videos/generations', '/videos/generations']), () => ({
    method: 'POST',
    headers: {
      Authorization: `Bearer ${params.apiKey}`,
      'Content-Type': 'application/json',
      Accept: 'application/json'
    },
    body: JSON.stringify(payload)
  }));
  return { success: true, ...extractVideoResult(data), raw: data };
}

async function pollVideo(params: any): Promise<any> {
  const baseUrl = normalizeBaseUrl(params.baseUrl);
  if (!baseUrl) throw new Error('请先在设置中配置视频模型 Base URL');
  const rawOperationName = String(params.operationName || params.taskId || '');
  const operationName = encodeURIComponent(rawOperationName);
  const candidates = rawOperationName.startsWith('http')
    ? [rawOperationName]
    : rawOperationName.startsWith('/')
      ? [`${stripVersionSuffix(stripEndpointSuffix(baseUrl))}${rawOperationName}`]
      : endpointCandidates(baseUrl, [
        `/v1/video/query?id=${operationName}`,
        `/video/query?id=${operationName}`,
        `/v1/videos/${operationName}`,
        `/videos/${operationName}`,
        `/v1/tasks/${operationName}`,
        `/tasks/${operationName}`,
        `/v1/video/tasks/${operationName}`,
        `/video/tasks/${operationName}`,
        `/v2/videos/generations/${operationName}`,
        `/videos/generations/${operationName}`,
        `/api/v1/model/prediction/${operationName}`
      ]);
  let lastError = '';
  for (const url of candidates) {
    try {
      const data = await requestJson(url, {
        method: 'GET',
        headers: { Authorization: `Bearer ${params.apiKey}`, Accept: 'application/json' }
      });
      return { success: true, ...extractVideoResult(data), raw: data };
    } catch (error) {
      lastError = error instanceof Error ? error.message : String(error);
    }
  }
  return { success: false, error: lastError || '视频轮询失败' };
}

async function saveDataUrlSilent(params: any): Promise<any> {
  try {
    const defaultName = params.defaultName || `mengyi_${Date.now()}.${params.format || 'png'}`;
    const safeName = safeFileName(path.basename(defaultName, path.extname(defaultName)), `asset_${Date.now()}`);
    const ext = path.extname(defaultName).slice(1) || params.format || 'png';
    const today = new Date().toISOString().slice(0, 10);
    const assetDir = appDataPath('local-assets', 'generated', today);
    const filePath = path.join(assetDir, `${safeName}_${Date.now()}.${ext}`);

    if (params.content) {
      fs.writeFileSync(filePath, params.content, 'utf8');
    } else if (/^https?:\/\//i.test(String(params.dataUrl || ''))) {
      const response = await fetch(String(params.dataUrl));
      if (!response.ok) throw new Error(`下载远程文件失败：HTTP ${response.status}`);
      const bytes = Buffer.from(await response.arrayBuffer());
      fs.writeFileSync(filePath, bytes);
    } else {
      const base64 = String(params.dataUrl || '').includes(',') ? String(params.dataUrl || '').split(',')[1] : String(params.dataUrl || '');
      fs.writeFileSync(filePath, Buffer.from(base64, 'base64'));
    }
    return { success: true, path: filePath };
  } catch (error) {
    return { success: false, error: error instanceof Error ? error.message : String(error) };
  }
}

async function saveDataUrl(params: any): Promise<any> {
  const defaultName = params.defaultName || `mengyi_${Date.now()}.${params.format || 'png'}`;
  const result = await dialog.showSaveDialog({ defaultPath: defaultName });
  if (result.canceled || !result.filePath) return { success: false, cancelled: true };
  if (params.content) {
    fs.writeFileSync(result.filePath, params.content, 'utf8');
  } else if (/^https?:\/\//i.test(String(params.dataUrl || ''))) {
    const response = await fetch(String(params.dataUrl));
    if (!response.ok) throw new Error(`下载远程文件失败：HTTP ${response.status}`);
    const bytes = Buffer.from(await response.arrayBuffer());
    fs.writeFileSync(result.filePath, bytes);
  } else {
    const base64 = String(params.dataUrl || '').includes(',') ? String(params.dataUrl || '').split(',')[1] : String(params.dataUrl || '');
    fs.writeFileSync(result.filePath, Buffer.from(base64, 'base64'));
  }
  return { success: true, path: result.filePath };
}

async function openFiles(): Promise<any> {
  const result = await dialog.showOpenDialog({
    properties: ['openFile', 'multiSelections'],
    filters: [{ name: 'Images', extensions: ['jpg', 'jpeg', 'png', 'webp'] }]
  });
  if (result.canceled) return { success: false, cancelled: true };
  const files = result.filePaths.map((filePath) => {
    const ext = path.extname(filePath).slice(1).toLowerCase();
    const mime = ext === 'png' ? 'image/png' : ext === 'webp' ? 'image/webp' : 'image/jpeg';
    return {
      path: filePath,
      filename: path.basename(filePath),
      dataUrl: `data:${mime};base64,${fs.readFileSync(filePath).toString('base64')}`
    };
  });
  return { success: true, files };
}

async function openProjectArchive(): Promise<any> {
  const result = await dialog.showOpenDialog({
    properties: ['openFile'],
    filters: [{ name: '萌衣数创项目归档', extensions: ['json'] }]
  });
  if (result.canceled || !result.filePaths[0]) return { success: false, cancelled: true };
  const filePath = result.filePaths[0];
  try {
    return {
      success: true,
      filename: path.basename(filePath),
      content: fs.readFileSync(filePath, 'utf8')
    };
  } catch (error) {
    return { success: false, error: error instanceof Error ? error.message : String(error) };
  }
}

function safeFileName(value: string, fallback: string): string {
  const safe = String(value || '').replace(/[<>:"/\\|?*\x00-\x1f]/g, '_').slice(0, 120).trim();
  return safe || fallback;
}

function writeDataUrlFile(filePath: string, dataUrl: string): void {
  const base64 = String(dataUrl || '').includes(',') ? String(dataUrl || '').split(',')[1] : String(dataUrl || '');
  fs.writeFileSync(filePath, Buffer.from(base64, 'base64'));
}

function readAssetBuffer(params: any): { buffer: Buffer; mimeType: string; sourceName: string } {
  const explicitPath = String(params?.filePath || params?.path || '').trim();
  if (explicitPath) {
    if (!fs.existsSync(explicitPath)) throw new Error(`素材文件不存在：${explicitPath}`);
    return {
      buffer: fs.readFileSync(explicitPath),
      mimeType: params?.mimeType || mimeFromFilename(explicitPath),
      sourceName: params?.filename || path.basename(explicitPath)
    };
  }

  const dataUrl = String(params?.dataUrl || '').trim();
  if (!dataUrl) throw new Error('缺少可保存的素材文件数据');
  if (/^https?:\/\//i.test(dataUrl)) {
    throw new Error('远程素材需要先下载后再保存到本地资产库');
  }
  const info = dataUrlInfo(dataUrl);
  return {
    buffer: info.buffer,
    mimeType: params?.mimeType || info.mime,
    sourceName: params?.filename || `asset_${Date.now()}.${extensionFromMime(info.mime, params?.format || 'png')}`
  };
}

async function saveAssetFile(params: any): Promise<any> {
  try {
    let buffer: Buffer;
    let mimeType: string;
    let sourceName: string;

    const dataUrl = String(params?.dataUrl || '').trim();
    if (/^https?:\/\//i.test(dataUrl)) {
      const response = await fetch(dataUrl);
      if (!response.ok) throw new Error(`下载远程素材失败：HTTP ${response.status}`);
      buffer = Buffer.from(await response.arrayBuffer());
      mimeType = params?.mimeType || response.headers.get('content-type') || mimeFromFilename(dataUrl);
      sourceName = params?.filename || path.basename(new URL(dataUrl).pathname) || `asset_${Date.now()}.${extensionFromMime(mimeType, 'bin')}`;
    } else {
      const resolved = readAssetBuffer(params);
      buffer = resolved.buffer;
      mimeType = resolved.mimeType;
      sourceName = resolved.sourceName;
    }

    const type = params?.type === 'video' ? 'video' : params?.type === 'image' ? 'image' : mimeType.startsWith('video/') ? 'video' : 'image';
    const ext = path.extname(sourceName).slice(1) || extensionFromMime(mimeType, type === 'video' ? 'mp4' : 'png');
    const id = String(params?.id || randomUUID());
    const today = new Date().toISOString().slice(0, 10);
    const assetDir = appDataPath('local-assets', type, today);
    const baseName = safeFileName(path.basename(sourceName, path.extname(sourceName)), `asset_${Date.now()}`);
    const filePath = path.join(assetDir, `${baseName}_${id.slice(0, 8)}.${ext}`);
    fs.writeFileSync(filePath, buffer);

    const stat = fs.statSync(filePath);
    const imageInfo = type === 'image' ? imageInfoFromBuffer(buffer) : {};
    const thumbnailDir = appDataPath('local-assets', 'thumbnails', today);
    const thumbnailPath = type === 'image'
      ? createImageThumbnail(buffer, path.join(thumbnailDir, `${baseName}_${id.slice(0, 8)}.png`))
      : undefined;

    return {
      success: true,
      id,
      filename: path.basename(filePath),
      filePath,
      fileUrl: assetUrl(filePath),
      thumbnailPath,
      thumbnailUrl: thumbnailPath ? assetUrl(thumbnailPath) : undefined,
      fileSize: stat.size,
      mimeType,
      ...imageInfo
    };
  } catch (error) {
    return failureResult({}, error, '素材保存失败');
  }
}

async function readAssetFile(params: any): Promise<any> {
  try {
    const filePath = String(params?.filePath || params?.path || '').trim();
    if (!filePath) throw new Error('缺少素材文件路径');
    if (!fs.existsSync(filePath)) throw new Error(`素材文件不存在：${filePath}`);
    return {
      success: true,
      dataUrl: fileToDataUrl(filePath, params?.mimeType || mimeFromFilename(filePath))
    };
  } catch (error) {
    return failureResult({}, error, '素材读取失败');
  }
}

async function getAssetInfo(params: any): Promise<any> {
  try {
    const filePath = String(params?.filePath || params?.path || '').trim();
    if (!filePath) throw new Error('缺少素材文件路径');
    if (!fs.existsSync(filePath)) throw new Error(`素材文件不存在：${filePath}`);
    const buffer = fs.readFileSync(filePath);
    const mimeType = params?.mimeType || mimeFromFilename(filePath);
    const stat = fs.statSync(filePath);
    const imageInfo = mimeType.startsWith('image/') ? imageInfoFromBuffer(buffer) : {};
    return {
      success: true,
      filename: path.basename(filePath),
      filePath,
      fileUrl: assetUrl(filePath),
      fileSize: stat.size,
      mimeType,
      ...imageInfo
    };
  } catch (error) {
    return failureResult({}, error, '素材信息读取失败');
  }
}

async function migrateAssetFiles(params: any): Promise<any> {
  try {
    const items = Array.isArray(params?.items) ? params.items : [];
    const migrated: any[] = [];
    for (const item of items) {
      if (!item?.id || !item?.dataUrl || !['image', 'video'].includes(item.type)) continue;
      const saved = await saveAssetFile({
        id: item.id,
        type: item.type,
        filename: item.filename,
        dataUrl: item.dataUrl,
        mimeType: item.mimeType
      });
      if (!saved.success) continue;
      migrated.push({
        id: item.id,
        dataUrl: undefined,
        filePath: saved.filePath,
        fileUrl: saved.fileUrl,
        thumbnailPath: saved.thumbnailPath,
        thumbnailUrl: saved.thumbnailUrl,
        fileSize: saved.fileSize,
        mimeType: saved.mimeType,
        width: item.width || saved.width,
        height: item.height || saved.height
      });
    }
    return { success: true, migrated: migrated.length, items: migrated };
  } catch (error) {
    return failureResult({}, error, '旧素材迁移失败');
  }
}

function normalizePixelData(value: any): Uint8ClampedArray {
  const data = value?.data;
  if (!data) throw new Error('缺少 PSD 图像像素数据');
  if (data instanceof Uint8ClampedArray) return data;
  if (data instanceof Uint8Array) return new Uint8ClampedArray(data);
  if (ArrayBuffer.isView(data)) return new Uint8ClampedArray(data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength));
  if (data instanceof ArrayBuffer) return new Uint8ClampedArray(data);
  if (Array.isArray(data)) return new Uint8ClampedArray(data);
  throw new Error('PSD 图像像素数据格式不支持');
}

function createSolidImageData(width: number, height: number, rgba: [number, number, number, number]): Uint8ClampedArray {
  const pixels = new Uint8ClampedArray(width * height * 4);
  for (let index = 0; index < pixels.length; index += 4) {
    pixels[index] = rgba[0];
    pixels[index + 1] = rgba[1];
    pixels[index + 2] = rgba[2];
    pixels[index + 3] = rgba[3];
  }
  return pixels;
}

async function exportPsdAsset(params: any): Promise<any> {
  const width = Number(params?.width || params?.imageData?.width || 0);
  const height = Number(params?.height || params?.imageData?.height || 0);
  if (!Number.isFinite(width) || !Number.isFinite(height) || width < 1 || height < 1) {
    throw new Error('PSD 导出失败：图片尺寸无效');
  }
  const sourcePixels = normalizePixelData(params?.imageData || params);
  const defaultBase = safeFileName(String(params?.filename || `mengyi_psd_${Date.now()}`).replace(/\.[^.]+$/, ''), 'mengyi_psd');
  const result = await dialog.showSaveDialog({
    defaultPath: `${defaultBase}.psd`,
    filters: [{ name: 'Photoshop Document', extensions: ['psd'] }]
  });
  if (result.canceled || !result.filePath) return { success: false, cancelled: true };

  const promptNote = [
    `Module: ${params?.moduleName || '萌衣数创素材'}`,
    `Source file: ${params?.filename || defaultBase}`,
    params?.tags?.length ? `Tags: ${params.tags.join(', ')}` : '',
    params?.note ? `Note: ${params.note}` : '',
    params?.prompt ? `Prompt: ${params.prompt}` : '',
    'Layer note: source AI/exported bitmap is flattened; editable object/background separation requires manual or model-based segmentation.'
  ].filter(Boolean).join('\n');

  const psd: Psd = {
    width,
    height,
    channels: 3,
    bitsPerChannel: 8,
    colorMode: 3,
    imageData: { width, height, data: sourcePixels },
    imageResources: {
      captionDigest: promptNote
    },
    children: [
      {
        name: '03 - Retouch notes / segmentation guide',
        top: 0,
        left: 0,
        bottom: height,
        right: width,
        opacity: 1,
        hidden: true,
        imageData: { width, height, data: createSolidImageData(width, height, [0, 0, 0, 0]) }
      },
      {
        name: '02 - Original flattened image',
        top: 0,
        left: 0,
        bottom: height,
        right: width,
        opacity: 1,
        imageData: { width, height, data: sourcePixels }
      },
      {
        name: '01 - White background reference',
        top: 0,
        left: 0,
        bottom: height,
        right: width,
        opacity: 1,
        imageData: { width, height, data: createSolidImageData(width, height, [255, 255, 255, 255]) }
      }
    ]
  };
  const buffer = writePsdBuffer(psd, { noBackground: true, generateThumbnail: false, compress: false });
  fs.writeFileSync(result.filePath, buffer);
  return { success: true, path: result.filePath, layers: psd.children?.length || 0 };
}

async function exportAssetPack(params: any): Promise<any> {
  const items = Array.isArray(params?.items) ? params.items : [];
  const result = await dialog.showOpenDialog({
    properties: ['openDirectory', 'createDirectory'],
    title: '选择素材包导出目录'
  });
  if (result.canceled || !result.filePaths[0]) return { success: false, cancelled: true };
  const rootDir = path.join(result.filePaths[0], safeFileName(params?.folderName || `mengyi_asset_pack_${Date.now()}`, 'mengyi_asset_pack'));
  fs.mkdirSync(rootDir, { recursive: true });
  fs.mkdirSync(path.join(rootDir, 'images'), { recursive: true });
  fs.mkdirSync(path.join(rootDir, 'videos'), { recursive: true });
  fs.mkdirSync(path.join(rootDir, 'texts'), { recursive: true });
  let count = 0;
  for (const [index, item] of items.entries()) {
    const prefix = `${String(index + 1).padStart(3, '0')}_${safeFileName(item.filename || item.moduleName, 'asset')}`;
    if (item.text) {
      fs.writeFileSync(path.join(rootDir, 'texts', `${prefix.replace(/\.[^.]+$/, '')}.txt`), item.text, 'utf8');
      count += 1;
    } else if (item.filePath && fs.existsSync(item.filePath)) {
      const ext = path.extname(item.filename || item.filePath).replace(/^\./, '') || (item.type === 'video' ? 'mp4' : 'png');
      const dir = item.type === 'video' ? 'videos' : 'images';
      fs.copyFileSync(item.filePath, path.join(rootDir, dir, `${prefix.replace(/\.[^.]+$/, '')}.${ext}`));
      count += 1;
    } else if (item.dataUrl) {
      const ext = path.extname(item.filename || '').replace(/^\./, '') || (item.type === 'video' ? 'mp4' : 'png');
      const dir = item.type === 'video' ? 'videos' : 'images';
      writeDataUrlFile(path.join(rootDir, dir, `${prefix.replace(/\.[^.]+$/, '')}.${ext}`), item.dataUrl);
      count += 1;
    }
  }
  fs.writeFileSync(path.join(rootDir, 'manifest.txt'), String(params?.manifest || ''), 'utf8');
  fs.writeFileSync(path.join(rootDir, 'manifest.json'), JSON.stringify({ exportedAt: Date.now(), count, items }, null, 2), 'utf8');
  return { success: true, path: rootDir, count };
}

async function pickVideos(): Promise<any> {
  const result = await dialog.showOpenDialog({
    properties: ['openFile', 'multiSelections'],
    filters: [{ name: 'Videos', extensions: ['mp4', 'mov', 'webm', 'mkv', 'avi', 'm4v'] }]
  });
  if (result.canceled) return { success: false, cancelled: true };
  return {
    success: true,
    files: result.filePaths.map((filePath) => {
      const ext = path.extname(filePath).slice(1).toLowerCase();
      const mime = ext === 'webm' ? 'video/webm' : ext === 'mov' ? 'video/quicktime' : 'video/mp4';
      return {
        path: filePath,
        filename: path.basename(filePath),
        dataUrl: `data:${mime};base64,${fs.readFileSync(filePath).toString('base64')}`
      };
    })
  };
}

function getRealesrganPaths(): { exe: string | null; exeCandidates: string[]; models: string | null; modelsCandidates: string[] } {
  const exeResult = resourcePathWithCandidates('realesrgan', 'realesrgan-ncnn-vulkan.exe');
  const modelsResult = resourcePathWithCandidates('realesrgan', 'models');
  return {
    exe: exeResult.path,
    exeCandidates: exeResult.candidates,
    models: modelsResult.path,
    modelsCandidates: modelsResult.candidates
  };
}

function getVtracerPath(): { path: string | null; candidates: string[] } {
  return resourcePathWithCandidates('vtracer', 'vtracer.exe');
}

function getFfmpegPath(): { path: string | null; candidates: string[] } {
  const candidates = [
    path.join(process.resourcesPath || '', 'app.asar.unpacked', 'node_modules', 'ffmpeg-static', 'ffmpeg.exe'),
    path.join(process.resourcesPath || '', 'ffmpeg-static', 'ffmpeg.exe'),
    path.join(process.resourcesPath || '', 'ffmpeg.exe'),
    path.join(originalResourcesDir, 'app.asar.unpacked', 'node_modules', 'ffmpeg-static', 'ffmpeg.exe'),
    path.join(originalResourcesDir, 'ffmpeg-static', 'ffmpeg.exe'),
    path.join(originalResourcesDir, 'ffmpeg.exe'),
    path.join(workspaceRoot, 'app.asar.unpacked', 'node_modules', 'ffmpeg-static', 'ffmpeg.exe'),
    path.join(workspaceRoot, 'ffmpeg-static', 'ffmpeg.exe'),
    path.join(workspaceRoot, 'ffmpeg.exe')
  ];
  return {
    path: findExistingPath(candidates),
    candidates
  };
}

function checkFfmpeg(): any {
  const result = getFfmpegPath();
  const errors: string[] = [];
  if (!result.path) {
    errors.push(`找不到 ffmpeg.exe，检查路径: ${result.candidates.join('; ')}`);
  }
  return {
    success: Boolean(result.path),
    available: Boolean(result.path),
    exe: result.path,
    candidates: result.candidates,
    error: errors.join('; ') || undefined
  };
}

function checkUpscaleEngine(): any {
  const paths = getRealesrganPaths();
  const errors: string[] = [];
  if (!paths.exe) {
    errors.push(`找不到 realesrgan-ncnn-vulkan.exe，检查路径: ${paths.exeCandidates.join('; ')}`);
  }
  if (!paths.models) {
    errors.push(`找不到 realesrgan models，检查路径: ${paths.modelsCandidates.join('; ')}`);
  }
  return {
    success: Boolean(paths.exe && paths.models),
    available: Boolean(paths.exe && paths.models),
    exe: paths.exe,
    models: paths.models,
    exeCandidates: paths.exeCandidates,
    modelsCandidates: paths.modelsCandidates,
    error: errors.join('; ') || undefined
  };
}

function checkVectorizer(): any {
  const result = getVtracerPath();
  const errors: string[] = [];
  if (!result.path) {
    errors.push(`找不到 vtracer.exe，检查路径: ${result.candidates.join('; ')}`);
  }
  return {
    success: Boolean(result.path),
    available: Boolean(result.path),
    exe: result.path,
    candidates: result.candidates,
    error: errors.join('; ') || undefined
  };
}

async function upscaleImage(params: any): Promise<any> {
  const paths = getRealesrganPaths();
  const errors: string[] = [];
  if (!paths.exe) {
    errors.push(`找不到 realesrgan-ncnn-vulkan.exe，检查路径: ${paths.exeCandidates.join('; ')}`);
  }
  if (!paths.models) {
    errors.push(`找不到 realesrgan models，检查路径: ${paths.modelsCandidates.join('; ')}`);
  }
  if (errors.length > 0) {
    return { success: false, error: errors.join('; ') };
  }
  const scale = Number(params.scale || 4);
  const model = params.model || 'realesrgan-x4plus';
  const inputPath = params.path || writeDataUrlToTemp(params.dataUrl, 'png');
  const outputPath = tmpPath('png');
  await runProcess(paths.exe!, ['-i', inputPath, '-o', outputPath, '-n', model, '-s', String(scale), '-m', paths.models!], path.dirname(paths.exe!));
  return { success: true, dataUrl: fileToDataUrl(outputPath), path: outputPath };
}

async function vectorizeToSvg(params: any): Promise<any> {
  const result = getVtracerPath();
  if (!result.path) {
    return { success: false, error: `找不到 vtracer.exe，检查路径: ${result.candidates.join('; ')}` };
  }
  const inputPath = params.path || writeDataUrlToTemp(params.dataUrl, 'png');
  const outputPath = tmpPath('svg');
  await runProcess(result.path, ['--input', inputPath, '--output', outputPath, '--mode', 'spline', '--colormode', 'color'], path.dirname(result.path));
  return { success: true, svg: fs.readFileSync(outputPath, 'utf8'), path: outputPath };
}

async function downloadVideo(params: any): Promise<any> {
  const url = String(params.url || params.dataUrl || '');
  if (!/^https?:\/\//i.test(url)) return { success: false, error: '缺少可下载的视频 URL' };
  const response = await fetch(url);
  if (!response.ok) return { success: false, error: `视频下载失败：HTTP ${response.status}` };
  const filePath = tmpPath('mp4');
  fs.writeFileSync(filePath, Buffer.from(await response.arrayBuffer()));
  return { success: true, path: filePath, dataUrl: fileToDataUrl(filePath, 'video/mp4') };
}

async function mergeVideos(params: any): Promise<any> {
  const ffmpegResult = getFfmpegPath();
  if (!ffmpegResult.path) {
    return { success: false, error: `找不到 ffmpeg.exe，检查路径: ${ffmpegResult.candidates.join('; ')}` };
  }
  const files = (params.files || params.paths || []).map((item: any) => typeof item === 'string' ? item : item?.path).filter(Boolean);
  if (files.length < 2) return { success: false, error: '至少需要选择两个视频文件' };
  const listPath = tmpPath('txt');
  const outputPath = tmpPath('mp4');
  const listContent = files.map((filePath: string) => `file '${String(filePath).replace(/'/g, "'\\''")}'`).join('\n');
  fs.writeFileSync(listPath, listContent, 'utf8');
  await runProcess(ffmpegResult.path, ['-y', '-f', 'concat', '-safe', '0', '-i', listPath, '-c', 'copy', outputPath], path.dirname(ffmpegResult.path));
  return { success: true, path: outputPath, dataUrl: fileToDataUrl(outputPath, 'video/mp4') };
}

function registerIpc(): void {
  ipcMain.handle('ai:generateImage', async (_event, params) => {
    try { return await generateImage(params); } catch (error) { return failureResult({ images: [] }, error, '图像生成失败'); }
  });
  ipcMain.handle('ai:editImage', async (_event, params) => {
    try { return await editImage(params); } catch (error) { return failureResult({ images: [] }, error, '图像编辑失败'); }
  });
  ipcMain.handle('ai:generateText', async (_event, params) => {
    try { return await generateText(params); } catch (error) { return failureResult({ text: '' }, error, '文本生成失败'); }
  });
  ipcMain.handle('ai:generateVideo', async (_event, params) => {
    try { return await generateVideo(params); } catch (error) { return failureResult({}, error, '视频生成失败'); }
  });
  ipcMain.handle('ai:pollVideo', async (_event, params) => {
    try { return await pollVideo(params); } catch (error) { return failureResult({}, error, '视频轮询失败'); }
  });
  ipcMain.handle('file:openImages', () => openFiles());
  ipcMain.handle('file:openProjectArchive', () => openProjectArchive());
  ipcMain.handle('file:save', (_event, params) => saveDataUrl(params));
  ipcMain.handle('file:saveSilent', (_event, params) => saveDataUrlSilent(params));
  ipcMain.handle('file:saveAssetFile', (_event, params) => saveAssetFile(params));
  ipcMain.handle('file:readAssetFile', (_event, params) => readAssetFile(params));
  ipcMain.handle('file:getAssetInfo', (_event, params) => getAssetInfo(params));
  ipcMain.handle('file:migrateAssetFiles', (_event, params) => migrateAssetFiles(params));
  ipcMain.handle('file:exportAssetPack', (_event, params) => exportAssetPack(params));
  ipcMain.handle('file:exportPsdAsset', async (_event, params) => {
    try { return await exportPsdAsset(params); } catch (error) { return failureResult({}, error, 'PSD 导出失败'); }
  });
  ipcMain.handle('video:download', async (_event, params) => downloadVideo(params));
  ipcMain.handle('video:pickVideos', () => pickVideos());
  ipcMain.handle('video:mergeVideos', async (_event, params) => mergeVideos(params));
  ipcMain.handle('ffmpeg:check', () => checkFfmpeg());
  ipcMain.handle('realesrgan:check', () => checkUpscaleEngine());
  ipcMain.handle('realesrgan:upscale', async (_event, params) => upscaleImage(params));
  ipcMain.handle('vectorize:check', () => checkVectorizer());
  ipcMain.handle('vectorize:svg', async (_event, params) => vectorizeToSvg(params));
}

function createWindow(): void {
  const win = new BrowserWindow({
    title: '萌衣数创',
    width: 1440,
    height: 920,
    minWidth: 1180,
    minHeight: 760,
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false
    }
  });
  win.setMenuBarVisibility(false);
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:\/\//i.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });
  const devUrl = process.env.VITE_DEV_SERVER_URL;
  if (devUrl) win.loadURL(devUrl);
  else win.loadFile(path.join(__dirname, '../dist-renderer/index.html'));
}

app.whenReady().then(() => {
  Menu.setApplicationMenu(null);
  registerAssetProtocol();
  registerIpc();
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
