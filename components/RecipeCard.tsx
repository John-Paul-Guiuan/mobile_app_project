import { Ionicons } from '@expo/vector-icons';
import React, { useContext } from 'react';
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { FavoritesContext } from '../context/FavoritesContext';

interface Props {
  recipe: any;
  onPress: () => void;
}

const RecipeCard = ({ recipe, onPress }: Props) => {
  const {
  addToFavorites,
  removeFromFavorites,
  isFavorite,
  } = useContext(FavoritesContext);

  const favorite = isFavorite(recipe.id);

  return (
  <TouchableOpacity style={styles.card} onPress={onPress}>
    <Image source={recipe.image} style={styles.image} />

    <View style={styles.infoContainer}>
      <Text style={styles.title}>
        {recipe.name}
      </Text>

      <Text
        style={styles.description}
        numberOfLines={2}
      >
        {recipe.description}
      </Text>

      <View style={styles.bottomRow}>
        <View>
          <Text style={styles.cookTime}>
            ⏱ {recipe.cookTime}
          </Text>

          <Text style={styles.difficulty}>
            🔥 {recipe.difficulty}
          </Text>
        </View>

        <View style={styles.actions}>
          <TouchableOpacity
            style={styles.favoriteButton}
            onPress={() => {
              if (favorite) {
                removeFromFavorites(recipe.id);
              } else {
                addToFavorites(recipe);
              }
            }}
          >
          <Ionicons
            name={favorite ? 'heart' : 'heart-outline'}
            size={20}
            color="#ff5c5c"
          />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.button}
            onPress={onPress}
          >
            <Text style={styles.buttonText}>
              Learn
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  </TouchableOpacity>
  );
};

export default RecipeCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#151530',
    flexDirection: 'row',
    borderRadius: 20,
    padding: 10,
    marginBottom: 15,
    alignItems: 'center',
  },

  image: {
    width: 90,
    height: 90,
    borderRadius: 15,
  },

  infoContainer: {
  flex: 1,
  marginLeft: 15,
  justifyContent: 'space-between',
  },

  title: {
  color: '#fff',
  fontSize: 20,
  fontWeight: 'bold',
  marginBottom: 8,
  },

  description: {
  color: '#aaa',
  fontSize: 13,
  marginBottom: 10,
  },

  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },

  cookTime: {
  color: '#fff',
  fontSize: 14,
  fontWeight: 'bold',
  },

  difficulty: {
    color: '#ffb347',
    fontSize: 13,
    marginTop: 4,
  },

  button: {
    backgroundColor: '#ff5c5c',
    paddingHorizontal: 15,
    paddingVertical: 6,
    borderRadius: 10,
  },

  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },

  actions: {
  flexDirection: 'row',
  alignItems: 'center',
},

favoriteButton: {
  marginRight: 10,
},
});