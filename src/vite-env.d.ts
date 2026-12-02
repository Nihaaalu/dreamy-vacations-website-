/// <reference types="vite/client" />

declare module 'virtual:public-room-images' {
  export interface PublicRoomImageAsset {
    filename: string;
    src: string;
    orientation: 'portrait' | 'landscape';
  }

  export const coupleRoomImages: PublicRoomImageAsset[];
  export const familyRoomImages: PublicRoomImageAsset[];
  export const commonRoomImages: PublicRoomImageAsset[];
}
