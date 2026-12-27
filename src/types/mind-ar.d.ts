declare module 'mind-ar/dist/mindar-image-three.prod.js' {
  import type { Group, WebGLRenderer } from 'three'

  export type MindARAnchor = {
    group: Group
    onTargetFound: (() => void) | null
    onTargetLost: (() => void) | null
  }

  export type MindARThreeOptions = {
    container: HTMLElement
    imageTargetSrc: string
    maxTrack: number
    uiLoading: 'yes' | 'no'
    uiScanning: 'yes' | 'no'
    uiError: 'yes' | 'no'
  }

  export class MindARThree {
    constructor(options: MindARThreeOptions)
    renderer: WebGLRenderer
    video?: HTMLVideoElement
    controller?: { stopProcessVideo: () => void }
    start(): Promise<void>
    addAnchor(targetIndex: number): MindARAnchor
  }
}

declare module 'mind-ar/dist/mindar-image.prod.js' {
  export type MindARFeaturePoints = unknown

  export class Controller {
    constructor(options: { inputWidth: number; inputHeight: number })
    addImageTargets(fileURL: string): Promise<unknown>
    detect(input: HTMLCanvasElement): Promise<{ featurePoints: MindARFeaturePoints }>
    match(
      featurePoints: MindARFeaturePoints,
      targetIndex: number,
    ): Promise<{ modelViewTransform: unknown }>
    dispose(): void
  }
}
