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
