import React from 'react';

import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

const DeveloperScreen = () => {
  return (
    <ScrollView style={styles.container}>

      <Text style={styles.heading}>
        Meet the Developers 👨‍💻
      </Text>

      {/* LEAD DEVELOPER */}

      <View style={styles.card}>
        <Image
          source={require('../assets/images/profile.png')}
          style={styles.image}
        />

        <Text style={styles.name}>
          John Paul Guiuan
        </Text>

        <Text style={styles.role}>
          Lead Developer
        </Text>
      </View>

      {/* MEMBER 1 */}

      <View style={styles.card}>
        <Image
          source={require('../assets/images/gian.png')}
          style={styles.image}
        />

        <Text style={styles.memberName}>
          Giancarlo Peterson Tongson
        </Text>

        <Text style={styles.memberRole}>
          UI Designer
        </Text>
      </View>

      {/* MEMBER 2 */}

      <View style={styles.card}>
        <Image
          source={require('../assets/images/jerome.png')}
          style={styles.image}
        />

        <Text style={styles.memberName}>
          Jerome Bajaro
        </Text>

        <Text style={styles.memberRole}>
          Documentation & Research
        </Text>
      </View>

    </ScrollView>
  );
};

export default DeveloperScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f1020',
    padding: 20,
  },

  heading: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center',
  },

  card: {
    backgroundColor: '#1b1d35',
    padding: 20,
    borderRadius: 20,
    alignItems: 'center',
    marginBottom: 20,
  },

  image: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 15,
  },

  name: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
  },

  role: {
    color: '#ff5c5c',
    marginTop: 5,
    fontSize: 16,
  },

  memberName: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },

  memberRole: {
    color: '#aaa',
    marginTop: 5,
  },
});