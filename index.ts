// 👇 обязательно первым!
import 'react-native-gesture-handler';

import { registerRootComponent } from 'expo';
import App from './App';

// Это автоматически вызывает AppRegistry.registerComponent и настраивает Expo среду.
registerRootComponent(App);
