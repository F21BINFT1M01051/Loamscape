// metro.config.js
const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');

const defaultConfig = getDefaultConfig(__dirname);

const config = {
  ...defaultConfig,
  resolver: {
    ...defaultConfig.resolver,
    sourceExts: ['js', 'json', 'ts', 'tsx', 'jsx'],
    alias: {
      // Redirect old ViewPropTypes imports to the deprecated package
      'react-native/Libraries/Components/View/ViewPropTypes':
        'deprecated-react-native-prop-types',
    },
  },
};

module.exports = mergeConfig(defaultConfig, config);
