/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { StatusBar, StyleSheet } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Home } from './home';

function Layout() {
  return (
    <>
      <StatusBar barStyle={'light-content'} />
      <SafeAreaProvider>
        <Home />
      </SafeAreaProvider>
    </>
  );
}

export default Layout;
