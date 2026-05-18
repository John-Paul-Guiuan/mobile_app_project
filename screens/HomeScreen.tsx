import React from 'react';

import {
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const HomeScreen = ({ navigation }: any) => {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.greeting}>
        Welcome to
      </Text>

      <Text style={styles.title}>
        Pinoy Recipe Hub 🍲
      </Text>

      <ImageBackground
        source={require('../assets/images/adobo.jpg')}
        style={styles.banner}
        imageStyle={{ borderRadius: 25 }}
      >
        <View style={styles.overlay}>
          <Text style={styles.bannerTitle}>
            Delicious Filipino Food
          </Text>

          <TouchableOpacity
            style={styles.bannerButton}
            onPress={() => navigation.navigate('Recipes')}
          >
            <Text style={styles.bannerButtonText}>
              Explore Recipes
            </Text>
          </TouchableOpacity>
        </View>
      </ImageBackground>

      <View style={styles.categoryContainer}>
        <Text style={styles.sectionTitle}>
          Categories
        </Text>

        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <TouchableOpacity
            style={styles.categoryCard}
            onPress={() =>
              navigation.navigate('RecipeList', {
                category: 'Meat',
              })
            }
          >
            <Text style={styles.categoryText}>
              🍖 Meat
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.categoryCard}
            onPress={() =>
              navigation.navigate('RecipeList', {
                category: 'Soup',
              })
            }
          >
            <Text style={styles.categoryText}>
              🍲 Soup
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.categoryCard}
            onPress={() =>
              navigation.navigate('RecipeList', {
                category: 'Noodles',
              })
            }
          >
            <Text style={styles.categoryText}>
              🍜 Noodles
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.categoryCard}
            onPress={() =>
              navigation.navigate('RecipeList', {
                category: 'Dessert',
              })
            }
          >
            <Text style={styles.categoryText}>
              🍨 Dessert
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    </ScrollView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f1020',
    padding: 20,
  },

  greeting: {
    color: '#aaa',
    fontSize: 18,
    marginTop: 20,
  },

  title: {
    color: '#fff',
    fontSize: 34,
    fontWeight: 'bold',
    marginBottom: 25,
  },

  banner: {
    height: 260,
    justifyContent: 'flex-end',
  },

  overlay: {
    backgroundColor: 'rgba(0,0,0,0.4)',
    padding: 20,
    borderRadius: 25,
  },

  bannerTitle: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
  },

  bannerButton: {
    backgroundColor: '#ff5c5c',
    padding: 12,
    borderRadius: 15,
    marginTop: 15,
    width: 160,
  },

  bannerButtonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
  },

  categoryContainer: {
    marginTop: 35,
  },

  sectionTitle: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
  },

  categoryCard: {
    backgroundColor: '#151530',
    paddingVertical: 15,
    paddingHorizontal: 25,
    borderRadius: 18,
    marginRight: 15,
  },

  categoryText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});