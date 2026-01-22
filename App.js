import { useState } from 'react';
import Home from './screens/home';
import * as Font from 'expo-font';
import { NavigationContainer } from '@react-navigation/native';
import HomeStack from './routes/homeStack';

const getFonts = async () => {
  await Font.loadAsync({
    'nunito-regular': require('./assets/fonts/Nunito-Regular.ttf'),
    'nunito-bold': require('./assets/fonts/Nunito-Bold.ttf'),
  });
};

export default function App() {
  const [fontsLoaded, setFontsLoaded] = useState(false);

  if (!fontsLoaded) {
    getFonts().then(() => setFontsLoaded(true));
    return null;
  }

  return (
    <NavigationContainer>
      <HomeStack />
    </NavigationContainer>
  );
}
