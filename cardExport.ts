/**
 * High-resolution PNG export for a completed card face.
 *
 * The card is an SVG made of live text, vector ornaments and two embedded
 * raster assets. This routine embeds those assets as data URLs, rasterises the
 * complete SVG at 2048 × 3072, and then downloads the PNG or offers it through
 * the mobile share sheet. It never screenshots the surrounding page.
 */

export const CARD_EXPORT_WIDTH = 2048;
export const CARD_EXPORT_HEIGHT = 3072;

const XLINK_NS = 'http://www.w3.org/1999/xlink';

function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error ?? new Error('Could not read image data.'));
    reader.readAsDataURL(blob);
  });
}

async function embedImageHrefs(source: SVGSVGElement, clone: SVGSVGElement): Promise<void> {
  const sourceImages = Array.from(source.querySelectorAll('image'));
  const cloneImages = Array.from(clone.querySelectorAll('image'));
  for (let index = 0; index < cloneImages.length; index += 1) {
    const cloneImage = cloneImages[index];
    const sourceImage = sourceImages[index];
    if (!cloneImage || !sourceImage) continue;
    const rawHref = sourceImage.getAttribute('href') ?? sourceImage.getAttributeNS(XLINK_NS, 'href');
    if (!rawHref || rawHref.startsWith('data:')) continue;
    const absolute = new URL(rawHref, window.location.href).href;
    const response = await fetch(absolute);
    if (!response.ok) {
      throw new Error(`Could not load card artwork: ${absolute}`);
    }
    const dataUrl = await blobToDataUrl(await response.blob());
    cloneImage.setAttribute('href', dataUrl);
    cloneImage.setAttributeNS(XLINK_NS, 'xlink:href', dataUrl);
  }
}

function loadSvgImage(source: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.decoding = 'async';
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error('The card SVG could not be rasterised.'));
    image.src = source;
  });
}

export async function renderCardSvgToPngBlob(
  svg: SVGSVGElement,
  width = CARD_EXPORT_WIDTH,
  height = CARD_EXPORT_HEIGHT,
): Promise<Blob> {
  if (typeof document === 'undefined') {
    throw new Error('Card export requires a browser document.');
  }
  await document.fonts?.ready;

  const clone = svg.cloneNode(true) as SVGSVGElement;
  clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  clone.setAttributeNS('http://www.w3.org/2000/xmlns/', 'xmlns:xlink', XLINK_NS);
  clone.setAttribute('width', String(width));
  clone.setAttribute('height', String(height));
  clone.removeAttribute('style');
  await embedImageHrefs(svg, clone);

  const serializer = new XMLSerializer();
  const markup = `<?xml version="1.0" encoding="UTF-8"?>${serializer.serializeToString(clone)}`;
  const svgUrl = URL.createObjectURL(
    new Blob([markup], { type: 'image/svg+xml;charset=utf-8' }),
  );

  try {
    const image = await loadSvgImage(svgUrl);
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext('2d');
    if (!context) throw new Error('A 2D canvas context is unavailable.');
    context.imageSmoothingEnabled = true;
    context.imageSmoothingQuality = 'high';
    context.drawImage(image, 0, 0, width, height);

    return await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob((blob) => {
        if (blob) resolve(blob);
        else reject(new Error('The PNG could not be encoded.'));
      }, 'image/png');
    });
  } finally {
    URL.revokeObjectURL(svgUrl);
  }
}

export type CardSaveResult = 'shared' | 'downloaded' | 'cancelled';

function isHandheldDevice(): boolean {
  if (typeof window === 'undefined') return false;
  const coarse = window.matchMedia?.('(pointer: coarse)').matches ?? false;
  const mobileUa = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
  return coarse || mobileUa;
}

/**
 * Prefer a share sheet on handhelds so the PNG can be saved to Photos. Desktop
 * browsers download the PNG directly. If the share sheet is unavailable or
 * fails, the file falls back to the normal download path.
 */
export async function saveCardSvg(
  svg: SVGSVGElement,
  filename: string,
  shareTitle: string,
): Promise<CardSaveResult> {
  const blob = await renderCardSvgToPngBlob(svg);
  const file = new File([blob], filename, { type: 'image/png' });

  if (isHandheldDevice() && typeof navigator.share === 'function') {
    let canShare = false;
    try {
      canShare =
        typeof navigator.canShare === 'function' &&
        navigator.canShare({ files: [file] });
    } catch {
      canShare = false;
    }
    if (canShare) {
      try {
        await navigator.share({ files: [file], title: shareTitle });
        return 'shared';
      } catch (error) {
        if (error instanceof Error && error.name === 'AbortError') return 'cancelled';
        // A non-abort share failure falls through to the download fallback.
      }
    }
  }

  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.rel = 'noopener';
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
  return 'downloaded';
}
