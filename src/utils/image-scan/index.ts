import { ImageScan } from '@/common/constants/image-scan'
import { scannerTargetSrc } from '@/utils/scanner-target'

function loadImage(file: File) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const url = URL.createObjectURL(file)
    const image = new Image()

    image.onload = () => {
      URL.revokeObjectURL(url)
      resolve(image)
    }
    image.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error('image-load-failed'))
    }
    image.src = url
  })
}

export function fitSize(width: number, height: number, maxSide: number = ImageScan.MAX_SIDE) {
  const scale = Math.min(1, maxSide / Math.max(width, height))

  return { width: Math.round(width * scale), height: Math.round(height * scale) }
}

function drawToCanvas(image: HTMLImageElement) {
  const { width, height } = fitSize(image.naturalWidth, image.naturalHeight)
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  canvas.getContext('2d')?.drawImage(image, 0, 0, width, height)

  return canvas
}

export async function matchImage(file: File, targetSrc: string = scannerTargetSrc) {
  const { Controller } = await import('mind-ar/dist/mindar-image.prod.js')
  const canvas = drawToCanvas(await loadImage(file))
  const controller = new Controller({ inputWidth: canvas.width, inputHeight: canvas.height })

  try {
    await controller.addImageTargets(targetSrc)
    const { featurePoints } = await controller.detect(canvas)
    const { modelViewTransform } = await controller.match(featurePoints, ImageScan.TARGET_INDEX)

    return modelViewTransform !== null
  } finally {
    controller.dispose()
  }
}
