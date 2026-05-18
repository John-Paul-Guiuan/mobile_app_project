import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

const RecipeDetailScreen = ({ route }: any) => {
  const { recipe } = route.params;

  return (
    <ScrollView style={styles.container}>
      <Image source={recipe.image} style={styles.image} />

      <View style={styles.content}>
        <View style={styles.titleRow}>
          <Text style={styles.title}>{recipe.name}</Text>

          <Ionicons
            name="heart"
            size={28}
            color="#ff5c5c"
          />
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.infoText}>
            ⏱ {recipe.cookTime}
          </Text>

          <Text style={styles.infoText}>
            🔥 {recipe.difficulty}
          </Text>
        </View>

        <Text style={styles.section}>Description</Text>
        <Text style={styles.text}>{recipe.description}</Text>

        <Text style={styles.section}>Ingredients</Text>

        {recipe.ingredients.map((item: string, index: number) => (
          <Text key={index} style={styles.text}>
            • {item}
          </Text>
        ))}

        <Text style={styles.section}>Procedure</Text>
        <Text style={styles.text}>{recipe.procedure}</Text>
      </View>
    </ScrollView>
  );
};

export default RecipeDetailScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f1020',
  },

  image: {
    width: '100%',
    height: 300,
  },

  content: {
    padding: 20,
  },

  title: {
    color: '#fff',
    fontSize: 30,
    fontWeight: 'bold',
  },

  infoRow: {
  flexDirection: 'row',
  marginTop: 15,
  marginBottom: 20,
  },

  infoText: {
    color: '#ffb347',
    fontSize: 16,
    marginRight: 20,
    fontWeight: 'bold',
  },

  section: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
  },

  text: {
    color: '#ccc',
    fontSize: 16,
    lineHeight: 24,
  },

  titleRow: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
},
});