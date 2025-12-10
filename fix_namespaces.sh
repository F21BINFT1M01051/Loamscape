#!/bin/bash

# Script to fix namespace issues in React Native packages
echo "Fixing namespace issues in React Native packages..."

# List of packages that commonly need namespace fixes
declare -A packages=(
    ["react-native-splash-screen"]="org.devio.rn.splashscreen"
    ["react-native-signature-capture"]="com.rssignaturecapture"
    ["react-native-qrcode-scanner"]="com.reactnativecommunity.qrcodescanner"
    ["react-native-qrcode-scanner-view"]="cn.manish.RCTQRCodeScanner"
    ["react-native-calendars"]="com.calendarevents"
    ["react-native-gesture-handler"]="com.swmansion.gesturehandler.react"
    ["react-native-svg"]="com.horcrux.svg"
    ["react-native-fs"]="com.rnfs"
    ["react-native-image-crop-picker"]="com.reactnative.ivpusic.imagepicker"
    ["react-native-permissions"]="com.zoontek.rnpermissions"
)

for package in "${!packages[@]}"; do
    namespace=${packages[$package]}
    build_file="node_modules/$package/android/build.gradle"
    
    if [[ -f "$build_file" ]]; then
        echo "Fixing namespace for $package..."
        
        # Check if namespace already exists
        if ! grep -q "namespace" "$build_file"; then
            # Add namespace after 'apply plugin: com.android.library'
            sed -i.bak "/apply plugin: 'com.android.library'/,/android {/s/android {/android {\n    namespace '$namespace'/" "$build_file"
        fi
    fi
done

echo "Namespace fixes completed!"
