import { GestureHandlerRootView } from 'react-native-gesture-handler';
import NetInfo from '@react-native-community/netinfo';
import React, { useEffect, useState } from 'react';
import FlashMessage from 'react-native-flash-message';
import SplashScreen from 'react-native-splash-screen';
import { getBundleId } from 'react-native-device-info';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Button, Text, View } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import DeviceInfo from 'react-native-device-info';
import Modal from 'react-native-modal';
import * as Progress from 'react-native-progress';
import { Provider } from 'react-redux';
import NoInternetModal from './src/Components/NoInternetModal';
import NotificationModal from './src/Components/NotificationModal';
import Container from './src/library/toastify-react-native';
import Routes from './src/navigation/Routes';
import {
  setDefaultLanguage,
  updateInternetConnection,
} from './src/redux/actions/init';
import store from './src/redux/store';
import colors from './src/styles/colors';
import fontFamily from './src/styles/fontFamily';
import {
  moderateScale,
  moderateScaleVertical,
  width,
  textScale,
} from './src/styles/responsiveSize';
import { appIds } from './src/utils/constants/DynamicAppKeys';
import {
  notificationListener,
  requestUserPermission,
} from './src/utils/notificationServices';
import ShowNotificationForeground from './src/utils/ShowNotificationForeground';
import types from './src/redux/types';
import notifee, { AndroidImportance } from '@notifee/react-native';
import { MenuProvider } from 'react-native-popup-menu';
import { getUserData, getItem } from './src/utils/utils';
import strings from './src/constants/lang';

import { LogBox } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
// import { Signup } from './src/Screens';

// Enable detailed error logging
ErrorUtils.setGlobalHandler((error, isFatal) => {
  console.error('=== GLOBAL ERROR ===');
  console.error('Message:', error.message);
  console.error('Stack:', error.stack);
  console.error('isFatal:', isFatal);

  // This will show the actual file path
  if (error.stack) {
    const stackLines = error.stack.split('\n');
    console.error('=== STACK TRACE ===');
    stackLines.forEach((line, index) => {
      console.error(`${index}: ${line}`);
    });
  }
});

// Also enable LogBox
LogBox.ignoreAllLogs(false);

const { dispatch } = store;

const App = () => {
  const [internetConnection, setInternet] = useState(true);
  const [progress, setProgress] = useState(false);

  // In your main App.js or index.js
  if (!global.__errorHandlerSet) {
    global.__errorHandlerSet = true;

    const originalError = console.error;
    console.error = (...args) => {
      originalError.apply(console, args);

      // Log stack trace
      if (args[0] && args[0].includes('Cannot read property')) {
        console.log('=== ERROR DETAILS ===');
        console.log('Full error args:', args);
        console.trace(); // This will show exact call stack
      }
    };
  }

  // useEffect(() => {
  //   codePush.sync(
  //     {
  //       installMode: codePush.InstallMode.IMMEDIATE,
  //       updateDialog: true,
  //     },
  //     codePushStatusDidChange,
  //     codePushDownloadDidProgress
  //   );
  // }, []);

  // function codePushStatusDidChange(syncStatus) {
  //   console.log(syncStatus, codePush.SyncStatus, "syncStatus>>>>>>");
  //   switch (syncStatus) {
  //     case codePush.SyncStatus.CHECKING_FOR_UPDATE:
  //       console.log("status Checking for update");
  //       break;
  //     case codePush.SyncStatus.DOWNLOADING_PACKAGE:
  //       console.log(" status Downloading package");
  //       break;
  //     case codePush.SyncStatus.AWAITING_USER_ACTION:
  //       console.log("codepush status Awaiting user action");
  //       break;
  //     case codePush.SyncStatus.INSTALLING_UPDATE:
  //       console.log("codepush status Installing update");
  //       setProgress(false);
  //       break;
  //     case codePush.SyncStatus.UP_TO_DATE:
  //       console.log("codepush status App up to date");
  //       setProgress(false);
  //       break;
  //     case codePush.SyncStatus.UPDATE_IGNORED:
  //       console.log("codepush status Update cancelled by user");
  //       setProgress(false);
  //       break;
  //     case codePush.SyncStatus.UPDATE_INSTALLED:
  //       console.log(
  //         "codepush status Update installed and will be applied on restart"
  //       );
  //       setProgress(false);
  //       break;
  //     case codePush.SyncStatus.UNKNOWN_ERROR:
  //       console.log("codepush status An unknown error occurred.");
  //       setProgress(false);
  //       break;
  //   }
  // }

  // function codePushDownloadDidProgress(progress) {
  //   console.log("codepush status progress status", progress);
  //   setProgress(progress);
  // }

  const setInitialLanguage = () => {
    if (appIds.bluebolt == DeviceInfo.getBundleId()) {
      setDefaultLanguage({
        id: 9,
        label: 'Vietnamese',
        value: 'vi',
      });
    } else if (appIds.mrVeloz == DeviceInfo.getBundleId()) {
      setDefaultLanguage({
        id: 2,
        label: 'Spanish',
        value: 'es',
      });
    }
  };

  // Check authentication state on app startup
  const checkAuthenticationState = async () => {
    try {
      // Load user data from AsyncStorage
      const userData = await getUserData();
      console.log(userData, 'userdata on app startup');

      if (userData && userData?.access_token) {
        dispatch({
          type: types.LOGIN,
          payload: userData,
        });
      }

      // Load default language
      const defaultLanguage = await getItem('defaultLanguage');
      if (defaultLanguage?.value) {
        strings.setLanguage(defaultLanguage?.value);
        dispatch({
          type: types.DEFAULTLANGUAGE,
          payload: defaultLanguage,
        });
      }

      // Load client info
      const clientInfo = await getItem('clientInfo');
      if (clientInfo) {
        dispatch({
          type: types.APP_INIT,
          payload: clientInfo,
        });
      }
    } catch (error) {
      console.log('Error checking authentication state:', error);
    }
  };

  useEffect(() => {
    (async () => {
      // Check authentication state first
      await checkAuthenticationState();

      await AsyncStorage.getItem('alreadyLaunched').then(value => {
        console.log(value, 'valuevaluevaluevalue');
        const data = true;
        if (value == null) {
          const data = JSON.stringify({ data: true });
          AsyncStorage.setItem('alreadyLaunched', data); // No need to wait for `setItem` to finish, although you might want to handle errors
          setInitialLanguage();
        } else {
        }
      }); // Add some error handling, also you can simply do this.setState({fistLaunch: value == null})
      await AsyncStorage.getItem('cabPoolingStatus')
        .then(value => {
          const poolingStatus = JSON.parse(value);
          dispatch({
            type: types.POOLING,
            payload: poolingStatus,
          });
        })
        .catch(error => {
          console.log(error, 'error in getting poolstatus');
        }); // Add some error handling, also you can simply do this.setState({fistLaunch: value == null})
    })().catch(err => {
      console.error(err);
    });
  }, []);

  const notificationConfig = () => {
    requestUserPermission();
    notificationListener();
  };

  useEffect(() => {
    notificationConfig();
    if (getBundleId() == appIds?.flank) {
      setTimeout(() => {
        SplashScreen.hide();
      }, 100);
    } else {
      setTimeout(() => {
        SplashScreen.hide();
      }, 1500);
    }
  }, []);

  //rest of code will be performing for iOS on background too

  // // BackgroundTimer.stopBackgroundTimer();

  // //Check internet connection
  useEffect(() => {
    const removeNetInfoSubscription = NetInfo.addEventListener(state => {
      const netStatus = state.isConnected;
      setInternet(netStatus);
      updateInternetConnection(netStatus);
    });

    return () => removeNetInfoSubscription();
  }, []);

  const progressView = () => {
    return (
      <View>
        <Modal isVisible={true}>
          <View
            style={{
              backgroundColor: colors.white,
              borderRadius: moderateScale(8),
              padding: moderateScale(16),
            }}
          >
            <Text
              style={{
                alignSelf: 'center',
                fontFamily: fontFamily.medium,
                color: colors.textGreyOpcaity7,
                fontSize: textScale(14),
              }}
            >
              In Progress...
            </Text>

            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginTop: moderateScaleVertical(12),
                marginBottom: moderateScaleVertical(4),
              }}
            >
              <Text
                style={{
                  fontFamily: fontFamily.medium,
                  color: colors.textGreyOpcaity7,
                  fontSize: textScale(12),
                }}
              >{`${(Number(progress?.receivedBytes) / 1048576).toFixed(2)}MB/${(
                Number(progress.totalBytes) / 1048576
              ).toFixed(2)}MB`}</Text>

              <Text
                style={{
                  color: colors.black,
                  fontFamily: fontFamily.medium,
                  fontSize: textScale(12),
                }}
              >
                {(
                  (Number(progress?.receivedBytes) /
                    Number(progress.totalBytes)) *
                  100
                ).toFixed(0)}
                %
              </Text>
            </View>

            <Progress.Bar
              progress={
                (
                  (Number(progress?.receivedBytes) /
                    Number(progress.totalBytes)) *
                  100
                ).toFixed(0) / 100
              }
              width={width / 1.2}
              color={colors.black}
            />
          </View>
        </Modal>
      </View>
    );
  };

  const Stack = createNativeStackNavigator();

  return (
    <SafeAreaProvider>
      <MenuProvider>
        <Provider store={store}>
          {/* <ShowNotificationForeground /> */}
          {progress ? progressView() : null}

          <Routes />
          <NotificationModal />
        </Provider>
        <Container
          width={width - 20}
          position="top"
          duration={2000}
          positionValue={moderateScaleVertical(20)}
        />
        <FlashMessage position="top" />
        <NoInternetModal show={!internetConnection} />
      </MenuProvider>
    </SafeAreaProvider>
  );
};

export default App;
