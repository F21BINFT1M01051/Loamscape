# Building Loamscape Release APK - Quick Guide

## ✅ Configuration Status

The bundle configuration has been updated to ensure the JavaScript bundle is generated for `loamscapedispatcherRelease` builds.

## 🚀 Build Steps

### Step 1: Clean Previous Builds
```bash
cd android
./gradlew clean
cd ..
```

### Step 2: Build Loamscape Release APK

**Option A: Using NPM Script (Recommended)**
```bash
npm run loamscapedispatcherRelease
```

**Option B: Using Gradle Directly**
```bash
cd android
./gradlew assembleLoamscapeRelease
cd ..
```

**Note:** The Gradle task name is case-sensitive: `assembleLoamscapeRelease` (capital L)

### Step 3: Verify Bundle Was Generated
```bash
ls -la android/app/build/intermediates/assets/loamscapeRelease/index.android.bundle
```

If the bundle exists, you should see output like:
```
-rw-r--r--  1 user  staff  2.5M  ...  index.android.bundle
```

### Step 4: Locate Your APK
```bash
ls -la android/app/build/outputs/apk/loamscape/release/
```

The APK will be named something like:
- `app-loamscape-release.apk` (universal APK)
- Or architecture-specific APKs if splits are enabled

## 🔧 If Bundle Generation Fails

If the automatic bundle generation doesn't work, manually generate the bundle first:

```bash
# Generate bundle manually
npm run bundle-android

# Then build the APK
cd android
./gradlew assembleLoamscapeRelease
cd ..
```

## ✅ Verify Bundle is in APK

To confirm the bundle is included in the APK:

```bash
# List APK contents
unzip -l android/app/build/outputs/apk/loamscape/release/app-loamscape-release.apk | grep index.android.bundle
```

You should see:
```
assets/index.android.bundle
```

## 🧪 Test on Device

1. Install the APK on your device:
   ```bash
   adb install android/app/build/outputs/apk/loamscape/release/app-loamscape-release.apk
   ```

2. Launch the app - it should load without the bundle error.

3. If you still get the error, check logcat:
   ```bash
   adb logcat | grep -i bundle
   ```

## 📝 Configuration Details

The following configuration ensures bundle generation for loamscape:

**File:** `android/app/build.gradle` (lines 80-89)
```gradle
project.ext.react = [
    enableHermes: false,
    entryFile: "index.js",
    bundleInRelease: true,
    bundleInDebug: false,
    bundleAssetName: "index.android.bundle",
    root: "../../",
    bundleInLoamscapeRelease: true,  // Explicitly enabled for loamscape
]
```

## 🐛 Troubleshooting

### Issue: "Unable to load script" error persists

1. **Verify bundle exists in build output:**
   ```bash
   ls -la android/app/build/intermediates/assets/loamscapeRelease/
   ```

2. **Check if bundle is in APK:**
   ```bash
   unzip -l android/app/build/outputs/apk/loamscape/release/app-loamscape-release.apk | grep bundle
   ```

3. **Manually generate and include bundle:**
   ```bash
   # Create assets directory
   mkdir -p android/app/src/main/assets
   
   # Generate bundle
   npx react-native bundle \
     --platform android \
     --dev false \
     --entry-file index.js \
     --bundle-output android/app/src/main/assets/index.android.bundle \
     --assets-dest android/app/src/main/res/
   
   # Rebuild
   cd android && ./gradlew assembleLoamscapeRelease
   ```

### Issue: Build fails with Node.js error

Make sure you're running the build from the project root, not from the `android` directory:
```bash
# ✅ Correct - from project root
npm run loamscapedispatcherRelease

# ❌ Incorrect - from android directory
cd android
./gradlew assembleLoamscapeRelease  # May fail if Node.js not in PATH
```

## 📦 APK Location

After successful build, your APK will be at:
```
android/app/build/outputs/apk/loamscape/release/app-loamscape-release.apk
```

## 🔍 Additional Verification

Check the build logs for bundle generation:
```bash
cd android
./gradlew assembleLoamscapeRelease --info | grep -i bundle
```

You should see messages like:
```
> Task :app:bundleLoamscapeReleaseJsAndAssets
```

This confirms the bundle task ran successfully.

