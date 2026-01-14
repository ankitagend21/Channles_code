module.exports = {
  project: {
    ios: {},
    android: {}, // grouped into "project"
  },
  assets: ['./assets/fonts/'], // stays the same
  dependencies: {
    'ffmpeg-kit-react-native': {
      root: './ffmpeg-kit-react-native',
      platforms: {
        android: {
          sourceDir: './ffmpeg-kit-react-native/android',
          packageImportPath: 'import com.arthenica.ffmpegkit.reactnative.FFmpegKitReactNativePackage;',
          packageInstance: 'new FFmpegKitReactNativePackage()',
        },
      },
    },
  },
};
