import BottomSheet from '@gorhom/bottom-sheet';
import React from 'react';
import { StyleSheet } from 'react-native';
import colors from '../styles/colors';

const BottomSheetModal = ({
  children = <></>,
  sheetRef = null,
  snapPoints = [0],
  index = 0,
  enableContentPanningGesture = false,
  handleComponent = () => <></>,
  backgroundStyle = {},  // Default to empty object
  containerStyle = {},   // Default to empty object
}) => {
  return (
    <BottomSheet
      ref={sheetRef}
      snapPoints={snapPoints}
      index={index}
      enableContentPanningGesture={enableContentPanningGesture}
      handleComponent={handleComponent}
      detached={true}
      containerStyle={{
        backgroundColor: colors.blackOpacity20,
        ...(containerStyle || {}),  // Safeguard against undefined
      }}
      backgroundStyle={{
        backgroundColor: colors.blackOpacity20,
        borderRadius: 0,
        ...(backgroundStyle || {}),  // Safeguard against undefined
      }}>
      {children}
    </BottomSheet>
  );
};

const styles = StyleSheet.create({});
export default React.memo(BottomSheetModal);