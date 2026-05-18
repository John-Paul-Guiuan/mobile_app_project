import React from 'react';

import {
  Image,
  StyleSheet,
  Text,
  View,
} from 'react-native';

const ProfileScreen = () => {
  return (
    <View style={styles.container}>

      <Image
        source={require('../assets/images/Gato.jpg')}
        style={styles.profileImage}
      />

      <Text style={styles.name}>
        Meyow
      </Text>

      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>
          Favorite Filipino Dish
        </Text>

        <Text style={styles.infoText}>
          Chicken Adobo 🍗
        </Text>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>
          About Me
        </Text>

        <Text style={styles.infoText}>
          I love playing my computer and making fun of weak gamers in first-person shooter games.
        </Text>
      </View>

    </View>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f1020',
    alignItems: 'center',
    paddingTop: 50,
    paddingHorizontal: 20,
  },

  profileImage: {
    width: 140,
    height: 140,
    borderRadius: 70,
    marginBottom: 20,
    borderWidth: 3,
    borderColor: '#ff5c5c',
  },

  name: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },

  course: {
    fontSize: 16,
    color: '#aaa',
    marginBottom: 30,
  },

  infoCard: {
    width: '100%',
    backgroundColor: '#1b1d35',
    padding: 20,
    borderRadius: 20,
    marginBottom: 20,
  },

  infoTitle: {
    color: '#ff5c5c',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  infoText: {
    color: '#fff',
    fontSize: 16,
    lineHeight: 24,
  },
});