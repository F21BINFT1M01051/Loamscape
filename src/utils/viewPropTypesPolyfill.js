// src/utils/viewPropTypesPolyfill.js
// MUST BE IMPORTED FIRST in index.js

let ViewPropTypes, TextPropTypes;

try {
  const deprecated = require('deprecated-react-native-prop-types');
  ViewPropTypes = deprecated.ViewPropTypes;
  TextPropTypes = deprecated.TextPropTypes;
} catch (error) {
  console.warn(
    'deprecated-react-native-prop-types not found. Using fallback prop types.',
    error.message
  );
  ViewPropTypes = { style: {} };
  TextPropTypes = { style: {} };
}

// Ensure style always exists
if (!ViewPropTypes.style) ViewPropTypes.style = {};
if (!TextPropTypes.style) TextPropTypes.style = {};

// Apply polyfill globally
(function applyPolyfill() {
  try {
    if (typeof global !== 'undefined') {
      global.ViewPropTypes = ViewPropTypes;
      global.TextPropTypes = TextPropTypes;
    }

    try {
      const ReactNative = require('react-native');
      if (ReactNative) {
        if (!ReactNative.ViewPropTypes) {
          Object.defineProperty(ReactNative, 'ViewPropTypes', {
            value: ViewPropTypes,
            writable: true,
            enumerable: true,
            configurable: true,
          });
        }
        if (!ReactNative.TextPropTypes) {
          Object.defineProperty(ReactNative, 'TextPropTypes', {
            value: TextPropTypes,
            writable: true,
            enumerable: true,
            configurable: true,
          });
        }
      }
    } catch (rnError) {
      // React Native might not be loaded yet
    }

    console.log('ViewPropTypes and TextPropTypes polyfill applied successfully');
  } catch (error) {
    console.error('PropTypes polyfill error:', error.message);
  }
})();

// Export for explicit imports
module.exports = { ViewPropTypes, TextPropTypes };
if (typeof exports !== 'undefined') {
  exports.ViewPropTypes = ViewPropTypes;
  exports.TextPropTypes = TextPropTypes;
}
