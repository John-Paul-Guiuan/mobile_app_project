import React, { useState } from 'react';

import {
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import RecipeCard from '../components/RecipeCard';
import recipes from '../data/recipe';

const RecipeListScreen = ({ navigation, route }: any) => {
  const [search, setSearch] = useState('');

  const categoryFromHome = route?.params?.category || 'All';

  const [selectedCategory, setSelectedCategory] =
    useState(categoryFromHome);

  const filteredRecipes = recipes.filter((item) => {
    const matchesSearch = item.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === 'All' ||
      item.category === selectedCategory;

  return matchesSearch && matchesCategory;
  });

  return (
    
    <SafeAreaView style={styles.container}>
      <View style={{ padding: 20, backgroundColor: '#0f1020' }}>
        <Text style={{
          color: '#fff',
          fontSize: 28,
          fontWeight: 'bold'
        }}>
          Filipino Recipes
        </Text>
      </View>

      <TextInput
        placeholder="Search recipe..."
        placeholderTextColor="#888"
        style={styles.searchInput}
        value={search}
        onChangeText={setSearch}
      />

      <View style={styles.categories}>
        {['All', 'Soup', 'Meat', 'Dessert', 'Noodles'].map(
          (category) => (
            <Text
              key={category}
              style={[
                styles.categoryButton,
                selectedCategory === category &&
                  styles.activeCategory,
              ]}
              onPress={() => setSelectedCategory(category)}
            >
              {category}
            </Text>
          )
        )}
      </View>

      <FlatList
        data={filteredRecipes}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <RecipeCard
            recipe={item}
            onPress={() =>
              navigation.navigate('RecipeDetail', {
                recipe: item,
              })
            }
          />
        )}
      />
    </SafeAreaView>
  );
};

export default RecipeListScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f1020',
    padding: 20,
  },

  header: {
    color: '#fff',
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 20,
    marginTop: 10,
  },

  searchInput: {
    backgroundColor: '#151530',
    padding: 15,
    borderRadius: 15,
    color: '#fff',
    marginBottom: 20,
    fontSize: 16,
  },

  categories: {
  flexDirection: 'row',
  flexWrap: 'wrap',
  marginBottom: 20,
},

categoryButton: {
  backgroundColor: '#151530',
  color: '#fff',
  paddingVertical: 10,
  paddingHorizontal: 15,
  borderRadius: 12,
  marginRight: 10,
  marginBottom: 10,
},

activeCategory: {
  backgroundColor: '#ff5c5c',
},
});