/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { StyleSheet } from 'react-native';
import {
  SafeAreaProvider,
  SafeAreaView,
} from 'react-native-safe-area-context';
import AppNavigation from './components/AppNavigation/AppNavigation';
import Colors from './theme/colors';
import { DeviceProvider } from './context/DeviceContext';
import React from 'react';
import Toast from 'react-native-toast-message';
import { useAlertsToast } from './hooks/useAlertsToast';

const App = () => {
  useAlertsToast();

  return (
    <DeviceProvider>
      <SafeAreaProvider style={styles.container}>
        <SafeAreaView style={styles.container} edges={['top']}>
            <AppNavigation />
            <Toast/>
        </SafeAreaView>
      </SafeAreaProvider>
    </ DeviceProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background
  },
});

export default App;
