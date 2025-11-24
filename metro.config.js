const {getDefaultConfig} = require('@react-native/metro-config');
// const path = require('path');

module.exports = (() => {
  const config = getDefaultConfig(__dirname);

  // 使用 react-native-svg-transformer 处理 .svg 文件
  config.transformer.babelTransformerPath = require.resolve(
    'react-native-svg-transformer',
  );

  // 移除默认的 .svg 扩展名
  config.resolver.assetExts = config.resolver.assetExts.filter(
    ext => ext !== 'svg',
  );

  // 添加 .svg 到 sourceExts 以让 React Native 处理它
  config.resolver.sourceExts.push('svg');

  return config;
})();
