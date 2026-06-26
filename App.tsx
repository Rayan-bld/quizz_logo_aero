import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { LogoQuizScreen } from './src/screens/LogoQuizScreen';

export default function App() {
  return (
    <SafeAreaProvider>
      <LogoQuizScreen />
      <StatusBar style="dark" />
    </SafeAreaProvider>
  );
}
