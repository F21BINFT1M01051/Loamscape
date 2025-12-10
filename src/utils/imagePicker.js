import {launchImageLibrary} from 'react-native-image-picker';

// Call single image picker with cropping
// from gallery
const openPicker = options => {
  const pickerOptions = {
    mediaType: 'photo',
    includeBase64: options?.includeBase64 || false,
    quality: options?.compressImageQuality || 0.8,
    maxWidth: options?.width || 300,
    maxHeight: options?.height || 400,
  };

  return new Promise((resolve, reject) => {
    launchImageLibrary(pickerOptions, (response) => {
      if (response.didCancel) {
        reject(new Error('User cancelled image picker'));
      } else if (response.errorMessage) {
        reject(new Error(response.errorMessage));
      } else if (response.assets && response.assets[0]) {
        const asset = response.assets[0];
        // Transform to match old API format
        const image = {
          uri: asset.uri,
          width: asset.width,
          height: asset.height,
          mime: asset.type,
          size: asset.fileSize,
          data: asset.base64,
          path: asset.uri,
        };
        resolve(image);
      } else {
        reject(new Error('No image selected'));
      }
    });
  });
};

// Call multiple image picker
const openPickerMultiple = options => {
  const pickerOptions = {
    mediaType: 'photo',
    includeBase64: options?.includeBase64 || false,
    quality: options?.compressImageQuality || 0.8,
    selectionLimit: 0, // 0 means no limit
  };

  return new Promise((resolve, reject) => {
    launchImageLibrary(pickerOptions, (response) => {
      if (response.didCancel) {
        reject(new Error('User cancelled image picker'));
      } else if (response.errorMessage) {
        reject(new Error(response.errorMessage));
      } else if (response.assets && response.assets.length > 0) {
        // Transform to match old API format
        const images = response.assets.map(asset => ({
          uri: asset.uri,
          width: asset.width,
          height: asset.height,
          mime: asset.type,
          size: asset.fileSize,
          data: asset.base64,
          path: asset.uri,
        }));
        resolve(images);
      } else {
        reject(new Error('No images selected'));
      }
    });
  });
};

const openCamera = options => {
  const {launchCamera} = require('react-native-image-picker');
  
  const cameraOptions = {
    mediaType: 'photo',
    includeBase64: options?.includeBase64 || true,
    quality: options?.compressImageQuality || 0.8,
    maxWidth: options?.width || 300,
    maxHeight: options?.height || 400,
  };

  return new Promise((resolve, reject) => {
    launchCamera(cameraOptions, (response) => {
      if (response.didCancel) {
        reject(new Error('User cancelled camera'));
      } else if (response.errorMessage) {
        reject(new Error(response.errorMessage));
      } else if (response.assets && response.assets[0]) {
        const asset = response.assets[0];
        // Transform to match old API format
        const image = {
          uri: asset.uri,
          width: asset.width,
          height: asset.height,
          mime: asset.type,
          size: asset.fileSize,
          data: asset.base64,
          path: asset.uri,
        };
        resolve(image);
      } else {
        reject(new Error('No image captured'));
      }
    });
  });
};

export {openPicker, openCamera, openPickerMultiple};
