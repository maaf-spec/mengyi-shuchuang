import React from 'react';
import { assetFileUrl } from '../../lib/imageStorage';
import type { GalleryItem } from '../../types';

export const AssetThumbnail = React.memo(function AssetThumbnail(props: { item: GalleryItem; onClick?: () => void }) {
  // 列表只加载 480px 缩略图；无缩略图的老数据回退 dataUrl / 原图，预览弹窗仍用原图
  const imageUrl = (props.item.thumbnailPath ? assetFileUrl(props.item.thumbnailPath) : undefined)
    || props.item.dataUrl
    || (props.item.filePath ? assetFileUrl(props.item.filePath) : undefined);

  if (!imageUrl) {
    return (
      <div className="asset-preview-trigger asset-loading">
        <div className="asset-loading-spinner" />
        <span className="asset-filename-overlay" title={props.item.filename}>{props.item.filename}</span>
      </div>
    );
  }

  return (
    <button className="asset-preview-trigger" type="button" onClick={(event) => { event.stopPropagation(); props.onClick?.(); }} title="点击放大预览">
      <img
        src={imageUrl}
        alt={props.item.filename}
        loading="lazy"
        decoding="async"
        width={props.item.width}
        height={props.item.height}
        style={props.item.width && props.item.height ? { aspectRatio: `${props.item.width} / ${props.item.height}` } : undefined}
      />
      <span className="asset-filename-overlay" title={props.item.filename}>{props.item.filename}</span>
    </button>
  );
});

export function PreviewImageContent(props: {
  item: GalleryItem;
  compareMode: boolean;
  imageRef: React.RefObject<HTMLImageElement | null>;
  zoomLevel: number;
  imagePosition: { x: number; y: number };
  fitMode: boolean;
  isDragging: boolean;
  handleMouseDown: (event: React.MouseEvent) => void;
}) {
  const dataUrl = props.item.dataUrl || (props.item.filePath ? assetFileUrl(props.item.filePath) : undefined);
  const sourceDataUrl = props.item.sourceImageDataUrl
    || (props.item.sourceImageFilePath ? assetFileUrl(props.item.sourceImageFilePath) : undefined);
  
  if (!dataUrl) {
    return <div className="asset-loading-spinner" />;
  }
  
  if (props.compareMode && sourceDataUrl) {
    return (
      <div className="asset-preview-compare-container">
        <div className="asset-preview-compare-side">
          <div className="asset-preview-compare-label">原图</div>
          <img src={sourceDataUrl} alt={props.item.sourceImageFilename || '原图'} />
        </div>
        <div className="asset-preview-compare-side">
          <div className="asset-preview-compare-label">生成图</div>
          <img src={dataUrl} alt={props.item.filename} />
        </div>
      </div>
    );
  }
  
  return (
    <div
      className="asset-preview-image-container"
      onMouseDown={props.handleMouseDown}
      style={{ cursor: props.isDragging ? 'grabbing' : !props.fitMode ? 'grab' : 'default' }}
    >
      <img
        ref={props.imageRef}
        className={props.fitMode ? 'asset-preview-image-fit' : 'asset-preview-image-actual'}
        src={dataUrl}
        alt={props.item.filename}
        draggable={false}
        style={{
          transform: props.fitMode
            ? 'none'
            : `scale(${props.zoomLevel / 100}) translate(${props.imagePosition.x / (props.zoomLevel / 100)}px, ${props.imagePosition.y / (props.zoomLevel / 100)}px)`,
          transformOrigin: 'center center'
        }}
      />
    </div>
  );
}
