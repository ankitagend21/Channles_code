module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    //...
    [
      'module-resolver',
      {
        root: ['./'],
        alias: {
          'ffmpeg-kit-react-native': './ffmpeg-kit-react-native',
        },
      },
    ],
    'react-native-reanimated/plugin',
    
  ],
};
