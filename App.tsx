import React, {useEffect} from 'react';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {ApplicationProvider, IconRegistry} from '@ui-kitten/components';
import * as eva from '@eva-design/eva';
import * as material from '@eva-design/material';
import {Provider, useDispatch} from 'react-redux';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import store from './src/store';
import {EvaIconsPack} from '@ui-kitten/eva-icons';
import {NavigationContainer} from '@react-navigation/native';
import {RootStackNavigator} from './src/navigation';
import {getInitialLanguage} from './src/i18n';
import {setLanguage} from './src/store/components/languageSlice';

const AppContent = (): React.ReactElement => {
  const dispatch = useDispatch();

  useEffect(() => {
    let isMounted = true;

    const syncLanguagePreference = async () => {
      const initialLanguage = await getInitialLanguage();

      if (isMounted) {
        dispatch(setLanguage(initialLanguage));
      }
    };

    // 启动时先读取本地选择，没有记录时再回退到系统语言。
    syncLanguagePreference();

    return () => {
      isMounted = false;
    };
  }, [dispatch]);

  return (
    <NavigationContainer>
      <IconRegistry icons={EvaIconsPack} />
      <ApplicationProvider {...eva} theme={material.light}>
        <RootStackNavigator />
      </ApplicationProvider>
    </NavigationContainer>
  );
};

const App = () => (
  <GestureHandlerRootView style={{flex: 1}}>
    <SafeAreaProvider>
      <Provider store={store}>
        <AppContent />
      </Provider>
    </SafeAreaProvider>
  </GestureHandlerRootView>
);

export default App;
