#!/bin/bash

# Script to manually generate React Native bundle for Android release builds
# Use this if automatic bundling fails during the build process

set -e

echo "🔨 Generating React Native bundle for Android..."

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if we're in the project root
if [ ! -f "package.json" ]; then
    echo "❌ Error: Please run this script from the project root directory"
    exit 1
fi

# Create assets directory if it doesn't exist
ASSETS_DIR="android/app/src/main/assets"
mkdir -p "$ASSETS_DIR"

# Generate the bundle
echo -e "${YELLOW}Generating bundle...${NC}"
npx react-native bundle \
  --platform android \
  --dev false \
  --entry-file index.js \
  --bundle-output "$ASSETS_DIR/index.android.bundle" \
  --assets-dest android/app/src/main/res/ \
  --reset-cache

# Check if bundle was created
if [ -f "$ASSETS_DIR/index.android.bundle" ]; then
    BUNDLE_SIZE=$(du -h "$ASSETS_DIR/index.android.bundle" | cut -f1)
    echo -e "${GREEN}✅ Bundle generated successfully!${NC}"
    echo -e "${GREEN}   Location: $ASSETS_DIR/index.android.bundle${NC}"
    echo -e "${GREEN}   Size: $BUNDLE_SIZE${NC}"
    echo ""
    echo "You can now build your release APK:"
    echo "  cd android && ./gradlew assembleRelease"
else
    echo "❌ Error: Bundle generation failed!"
    exit 1
fi



