import React from 'react';
import { StatusBar, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider as StoreProvider } from 'react-redux';
import { NavigationContainer } from '@react-navigation/native';
import { store } from './src/store/store';
import AppNavigator from './src/navigation/AppNavigator';

const App = () => {
    const isDarkMode = useColorScheme() === 'dark';

    return (
        <StoreProvider store={store}>
            <SafeAreaProvider>
                <NavigationContainer>
                    <StatusBar
                        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
                        backgroundColor="transparent"
                        translucent
                    />
                    <AppNavigator />
                </NavigationContainer>
            </SafeAreaProvider>
        </StoreProvider>
    );
};

export default App;
