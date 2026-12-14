/**
 * Konfigurasi 1 tempat untuk seluruh tautan unduhan & rilis Penny.
 * Cukup ubah nilai di sini jika merilis versi baru atau mengganti URL unduhan.
 */
export const PENNY_RELEASE = {
  version: '2.0.0',
  build: '2.0.0+3',
  packageId: 'com.penny.app',
  android: {
    fileName: 'Penny-v2.0.0-Android.apk',
    size: '60,7 MB',
    arch: 'Universal',
    sha256: '06387ab0f144eec64531ef644579a420e7b5c795b607934352482a2fec9ec6e5',
    url: 'https://github.com/Codift05/penny-native/releases/download/v2.0.0/Penny-v2.0.0-Android.apk',
  },
  ios: {
    fileName: 'Penny-v2.0.0-iOS.ipa',
    size: '13,6 MB',
    installCmd: 'xtool install Penny-v2.0.0-iOS.ipa',
    url: 'https://github.com/Codift05/penny-native/releases/download/v2.0.0/Penny-v2.0.0-iOS.ipa',
  },
  links: {
    developer: 'https://github.com/Codift05',
    repo: 'https://github.com/Codift05/penny-native',
    releasePage: 'https://github.com/Codift05/penny-native/releases/tag/v2.0.0',
    license: 'https://github.com/Codift05/penny-native/blob/main/LICENSE',
    saweria: 'https://saweria.co/mippp',
    kofi: 'https://ko-fi.com/mipmipp',
  },
} as const;
