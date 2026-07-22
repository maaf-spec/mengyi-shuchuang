export interface AppErrorDetail {
  title: string;
  reason: string;
  suggestion: string;
  raw?: string;
  status?: number;
  url?: string;
}

function compactRaw(value: unknown): string | undefined {
  if (value === undefined || value === null) return undefined;
  const text = typeof value === 'string' ? value : JSON.stringify(value);
  return text.length > 1200 ? `${text.slice(0, 1200)}...` : text;
}

export function normalizeAppError(error: unknown, fallbackTitle = '操作失败'): AppErrorDetail {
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

export function failureResult<T extends object>(
  base: T,
  error: unknown,
  title?: string
): T & { success: false; error: string; errorDetail: AppErrorDetail } {
  const errorDetail = normalizeAppError(error, title);
  return {
    ...base,
    success: false,
    error: `${errorDetail.title}：${errorDetail.reason}`,
    errorDetail
  };
}

