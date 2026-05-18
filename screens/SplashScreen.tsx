import React, { useEffect, useRef } from 'react';

import {
  Animated,
  Image,
  StyleSheet,
  Text,
  View,
} from 'react-native';

const SplashScreen = ({ navigation }: any) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 2000,
      useNativeDriver: true,
    }).start();

    setTimeout(() => {
      navigation.replace('Welcome');
    }, 2500);
  }, []);

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
            {
            opacity: fadeAnim,
            alignItems: 'center',
            },
        ]}
        >
        <Image
          source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }}
          style={styles.logo}
        />

        <Text style={styles.title}>
          Pinoy Recipe Hub 🍲
        </Text>
      </Animated.View>
    </View>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f1020',
    justifyContent: 'center',
    alignItems: 'center',
  },

  logo: {
    width: 120,
    height: 120,
    marginBottom: 20,
    borderRadius: 20,
  },

  title: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});