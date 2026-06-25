import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('cloudatlas', {
  generateImage: (params: unknown) => ipcRenderer.invoke('ai:generateImage', params),
  editImage: (params: unknown) => ipcRenderer.invoke('ai:editImage', params),
  generateText: (params: unknown) => ipcRenderer.invoke('ai:generateText', params),
  analyzeImage: (params: unknown) => ipcRenderer.invoke('ai:generateText', params),
  generateVideo: (params: unknown) => ipcRenderer.invoke('ai:generateVideo', params),
  pollVideo: (params: unknown) => ipcRenderer.invoke('ai:pollVideo', params),
  openImages: () => ipcRenderer.invoke('file:openImages'),
  openProjectArchive: () => ipcRenderer.invoke('file:openProjectArchive'),
  saveFile: (params: unknown) => ipcRenderer.invoke('file:save', params),
  saveFileSilent: (params: unknown) => ipcRenderer.invoke('file:saveSilent', params),
  saveAssetFile: (params: unknown) => ipcRenderer.invoke('file:saveAssetFile', params),
  readAssetFile: (params: unknown) => ipcRenderer.invoke('file:readAssetFile', params),
  getAssetInfo: (params: unknown) => ipcRenderer.invoke('file:getAssetInfo', params),
  migrateAssetFiles: (params: unknown) => ipcRenderer.invoke('file:migrateAssetFiles', params),
  exportAssetPack: (params: unknown) => ipcRenderer.invoke('file:exportAssetPack', params),
  exportPsdAsset: (params: unknown) => ipcRenderer.invoke('file:exportPsdAsset', params),
  downloadVideo: (params: unknown) => ipcRenderer.invoke('video:download', params),
  pickVideos: () => ipcRenderer.invoke('video:pickVideos'),
  mergeVideos: (params: unknown) => ipcRenderer.invoke('video:mergeVideos', params),
  checkFfmpeg: () => ipcRenderer.invoke('ffmpeg:check'),
  checkUpscaleEngine: () => ipcRenderer.invoke('realesrgan:check'),
  upscaleImage: (params: unknown) => ipcRenderer.invoke('realesrgan:upscale', params),
  checkVectorizer: () => ipcRenderer.invoke('vectorize:check'),
  vectorizeToSvg: (params: unknown) => ipcRenderer.invoke('vectorize:svg', params)
});
