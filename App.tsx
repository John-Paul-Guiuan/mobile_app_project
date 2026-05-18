import 'react-native-gesture-handler';

import React from 'react';

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import BottomTabs from './navigation/BottomTabs';

import SplashScreen from './screens/SplashScreen';
import WelcomeScreen from './screens/WelcomeScreen';

import RecipeDetailScreen from './screens/RecipeDetailScreen';
import RecipeListScreen from './screens/RecipeListScreen';

import DeveloperScreen from './screens/DeveloperScreen';

import { FavoritesProvider } from './context/FavoritesContext';

const Stack = createNativeStackNavigator();

const App = () => {
  return (
  <FavoritesProvider>
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#0f1020',
          },

          headerTintColor: '#fff',

          headerTitleStyle: {
            fontWeight: 'bold',
          },

          contentStyle: {
            backgroundColor: '#0f1020',
          },
        }}
      >

        {/* 🔥 Splash Screen */}
        <Stack.Screen
          name="Splash"
          component={SplashScreen}
          options={{ headerShown: false }}
        />

        {/* 👋 Welcome Screen */}
        <Stack.Screen
          name="Welcome"
          component={WelcomeScreen}
          options={{ headerShown: false }}
        />

        {/* 🏠 Main App (Tabs) */}
        <Stack.Screen
          name="HomeTabs"
          component={BottomTabs}
          options={{ headerShown: false }}
        />

        {/* 🍲 Recipe List */}
        <Stack.Screen
          name="RecipeList"
          component={RecipeListScreen}
          options={{
            title: 'Back to Home',
            headerBackTitle: 'Back',
          }}
        />

        {/* 📖 Recipe Details */}
        <Stack.Screen
          name="RecipeDetail"
          component={RecipeDetailScreen}
        />

        <Stack.Screen
          name="Developer"
          component={DeveloperScreen}
        />

      </Stack.Navigator>
    </NavigationContainer>
  </FavoritesProvider>
  );
};

export default App;