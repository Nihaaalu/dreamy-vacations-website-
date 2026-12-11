/// <reference types="vite/client" />

declare module 'virtual:public-room-images' {
  export interface PublicRoomImageAsset {
    filename: string;
    src: string;
    thumbSrc: string;
    cardSrc: string;
    cardSrcSet?: string;
    mainSrc: string;
    mainSrcSet?: string;
    fullSrc: string;
    width: number;
    height: number;
    orientation: 'portrait' | 'landscape';
  }

  export const coupleRoomImages: PublicRoomImageAsset[];
  export const familyRoomImages: PublicRoomImageAsset[];
  export const commonRoomImages: PublicRoomImageAsset[];
}
