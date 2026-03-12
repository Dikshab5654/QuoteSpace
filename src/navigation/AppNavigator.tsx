import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import FavoritesScreen from '../screens/FavoritesScreen';
import { colors } from '../styles/colors';

export type RootStackParamList = {
    Home: undefined;
    Favorites: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator: React.FC = () => {
    return (
        <Stack.Navigator
            screenOptions={{
                headerStyle: {
                    backgroundColor: colors.white,
                },
                headerTintColor: colors.primary,
                headerTitleStyle: {
                    fontWeight: 'bold',
                },
                headerShadowVisible: false,
            }}
        >
            <Stack.Screen
                name="Home"
                component={HomeScreen}
                options={{ title: 'QuoteSpace' }}
            />
            <Stack.Screen
                name="Favorites"
                component={FavoritesScreen}
                options={{ title: 'My Favorites' }}
            />
        </Stack.Navigator>
    );
};

export default AppNavigator;
