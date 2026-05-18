import React from 'react';

import {
    ActivityIndicator,
    StyleSheet,
    Text,
    View,
} from 'react-native';

const LoadingScreen = () => {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color="#ff5c5c" />

      <Text style={styles.text}>
        Loading Recipes...
      </Text>
    </View>
  );
};

export default LoadingScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f1020',
    justifyContent: 'center',
    alignItems: 'center',
  },

  text: {
    color: '#fff',
    marginTop: 20,
    fontSize: 18,
  },
});