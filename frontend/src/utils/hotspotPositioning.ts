export interface ImageBounds {
  containerWidth: number;
  containerHeight: number;
  
  naturalWidth: number;
  naturalHeight: number;
  
  renderedWidth: number;
  renderedHeight: number;
  
  offsetX: number;
  offsetY: number;
  
  naturalAspectRatio: number;
  containerAspectRatio: number;
}

export interface HotspotPosition {
  xPercent: number;
  yPercent: number;
  
  left: number;
  top: number;
  
  imageX: number;
  imageY: number;
}

export function calculateImageBounds(
  container: HTMLElement,
  naturalWidth: number,
  naturalHeight: number
): ImageBounds {
  if (!container || !naturalWidth || !naturalHeight) {
    throw new Error('Invalid container or image dimensions');
  }

  const containerWidth = container.clientWidth;
  const containerHeight = container.clientHeight;
  
  if (containerWidth === 0 || containerHeight === 0) {
    throw new Error('Container has zero width or height');
  }

  const naturalAspectRatio = naturalWidth / naturalHeight;
  const containerAspectRatio = containerWidth / containerHeight;

  let renderedWidth: number;
  let renderedHeight: number;
  let offsetX: number;
  let offsetY: number;

  if (naturalAspectRatio > containerAspectRatio) {
    renderedWidth = containerWidth;
    renderedHeight = containerWidth / naturalAspectRatio;
    offsetX = 0;
    offsetY = (containerHeight - renderedHeight) / 2;
  } else {
    renderedHeight = containerHeight;
    renderedWidth = containerHeight * naturalAspectRatio;
    offsetX = (containerWidth - renderedWidth) / 2;
    offsetY = 0;
  }

  return {
    containerWidth,
    containerHeight,
    naturalWidth,
    naturalHeight,
    renderedWidth,
    renderedHeight,
    offsetX,
    offsetY,
    naturalAspectRatio,
    containerAspectRatio
  };
}

export function percentToPixels(
  xPercent: number,
  yPercent: number,
  bounds: ImageBounds
): { left: number; top: number } {
  const safeX = Math.max(0, Math.min(100, xPercent));
  const safeY = Math.max(0, Math.min(100, yPercent));
  
  const imageX = (safeX / 100) * bounds.naturalWidth;
  const imageY = (safeY / 100) * bounds.naturalHeight;
  
  const scaleX = bounds.renderedWidth / bounds.naturalWidth;
  const scaleY = bounds.renderedHeight / bounds.naturalHeight;
  
  const left = bounds.offsetX + (imageX * scaleX);
  const top = bounds.offsetY + (imageY * scaleY);
  
  return { left, top };
}

export function pixelsToPercent(
  clientX: number,
  clientY: number,
  container: HTMLElement,
  bounds: ImageBounds
): { xPercent: number; yPercent: number } {
  const rect = container.getBoundingClientRect();
  
  const containerX = clientX - rect.left;
  const containerY = clientY - rect.top;
  
  const scaleX = bounds.naturalWidth / bounds.renderedWidth;
  const scaleY = bounds.naturalHeight / bounds.renderedHeight;
  
  const imageX = (containerX - bounds.offsetX) * scaleX;
  const imageY = (containerY - bounds.offsetY) * scaleY;
  
  const xPercent = (imageX / bounds.naturalWidth) * 100;
  const yPercent = (imageY / bounds.naturalHeight) * 100;
  
  return {
    xPercent: Math.max(0, Math.min(100, xPercent)),
    yPercent: Math.max(0, Math.min(100, yPercent))
  };
}

export function calculateHotspotPosition(
  xPercent: number,
  yPercent: number,
  bounds: ImageBounds
): HotspotPosition {
  const { left, top } = percentToPixels(xPercent, yPercent, bounds);
  const imageX = (xPercent / 100) * bounds.naturalWidth;
  const imageY = (yPercent / 100) * bounds.naturalHeight;
  
  return {
    xPercent,
    yPercent,
    left,
    top,
    imageX,
    imageY
  };
}

export function isPositionValid(
  xPercent: number,
  yPercent: number
): boolean {
  return (
    xPercent >= 0 && 
    xPercent <= 100 && 
    yPercent >= 0 && 
    yPercent <= 100
  );
}

export function getCenterPosition(): { x: number; y: number } {
  return { x: 50, y: 50 };
}

export function getDefaultPositions(count: number): Array<{x: number, y: number}> {
  const positions: Array<{x: number, y: number}> = [];
  const presets = [
    { x: 25, y: 25 },
    { x: 75, y: 25 },
    { x: 50, y: 50 },
    { x: 25, y: 75 },
    { x: 75, y: 75 }
  ];
  
  for (let i = 0; i < count; i++) {
    positions.push(presets[i % presets.length]);
  }
  
  return positions;
}

export function calculateDistance(
  x1: number,
  y1: number,
  x2: number,
  y2: number
): number {
  return Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
}

export function snapToGrid(
  x: number,
  y: number,
  gridSize: number
): { x: number; y: number } {
  return {
    x: Math.round(x / gridSize) * gridSize,
    y: Math.round(y / gridSize) * gridSize
  };
}

const hotspotPositioning = {
  calculateImageBounds,
  percentToPixels,
  pixelsToPercent,
  calculateHotspotPosition,
  isPositionValid,
  getCenterPosition,
  getDefaultPositions,
  calculateDistance,
  snapToGrid
};

export default hotspotPositioning;