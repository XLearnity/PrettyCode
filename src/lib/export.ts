import { toPng, toSvg, toJpeg, toBlob } from 'html-to-image'

export async function exportPng(element: HTMLElement, scale: number): Promise<void> {
  const dataUrl = await toPng(element, {
    pixelRatio: scale,
    cacheBust: true,
  })
  downloadDataUrl(dataUrl, 'prettycode.png')
}

export async function exportSvg(element: HTMLElement): Promise<void> {
  const dataUrl = await toSvg(element, { cacheBust: true })
  downloadDataUrl(dataUrl, 'prettycode.svg')
}

export async function exportJpeg(element: HTMLElement, scale: number): Promise<void> {
  const dataUrl = await toJpeg(element, {
    pixelRatio: scale,
    quality: 0.95,
    cacheBust: true,
  })
  downloadDataUrl(dataUrl, 'prettycode.jpg')
}

export async function copyToClipboard(element: HTMLElement, scale: number): Promise<void> {
  const blob = await toBlob(element, { pixelRatio: scale, cacheBust: true })
  if (blob) {
    await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })])
  }
}

function downloadDataUrl(dataUrl: string, filename: string): void {
  const link = document.createElement('a')
  link.download = filename
  link.href = dataUrl
  link.click()
}
