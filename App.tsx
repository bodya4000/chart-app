/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { StatusBar, StyleSheet, Text, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { SafeAreaProvider } from 'react-native-safe-area-context';

function App() {
  return (
    <>
      <StatusBar barStyle={'light-content'} />
      <SafeAreaProvider>
        <LinearGradient
          colors={['#070709', '#161038']}
          locations={[0, 0.8]}
          style={styles.screen}
        >
          <Text></Text>
        </LinearGradient>
      </SafeAreaProvider>
    </>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
});

export default App;
