import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';

import RecipeDetailScreen from '../screens/RecipeDetailScreen';
import RecipeListScreen from '../screens/RecipeListScreen';

const Stack = createNativeStackNavigator();

const RecipeStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#0f1020',
        },
        headerTintColor: '#fff',
      }}
    >
      <Stack.Screen
        name="RecipeList"
        component={RecipeListScreen}
        options={{
          title: 'Recipes',
        }}
      />

      <Stack.Screen
        name="RecipeDetail"
        component={RecipeDetailScreen}
        options={{
          title: 'Recipe Details',
        }}
      />
    </Stack.Navigator>
  );
};

export default RecipeStack;