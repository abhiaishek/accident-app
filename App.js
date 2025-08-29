import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Navigation from './src/navigation';
import { LogBox } from 'react-native';

// Optional: silence noisy Firebase timer warnings
LogBox.ignoreLogs([
  'Setting a timer'
]);

export default function App() {
  return (
    <SafeAreaProvider>
      <Navigation />
      <StatusBar style="auto" />
    </SafeAreaProvider>
  );
}
