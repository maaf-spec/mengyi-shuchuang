import type { CloudAtlasApi } from './types';

declare global {
  interface Window {
    cloudatlas: CloudAtlasApi;
  }
}

declare module '*.css';

export {};
