import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  Alert,
} from 'react-native';

import { getPokemonDetails } from '../services/pokemonApi';

export default function DetailsScreen({ route, navigation, favorites, toggleFavorite, saving }) {
  const { selectedIndex, pokemonIds, showFavorites } = route.params;
  const [currentPosition, setCurrentPosition] = useState(selectedIndex);
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const currentId = pokemonIds[currentPosition];
  const savedPokemon = favorites.find((item) => item.id === currentId);
  const isFavorite = savedPokemon !== undefined;

  // Use saved details first. Only fetch from the API if they are not saved.
  async function loadDetails(id) {
    setLoading(true);
    setError('');
    setPokemon(null);

    try {
      const saved = favorites.find((item) => item.id === id);
      if (saved) {
        setPokemon(saved);
      } else {
        const details = await getPokemonDetails(id);
        setPokemon(details);
      }
    } catch (error) {
      setError('Could not load details. Check your internet connection.');
    } finally {
      setLoading(false);
    }
  }

  // Load the selected Pokémon when this screen first opens.
  useEffect(() => {
    loadDetails(currentId);
  }, []);

  // Move to the next Pokémon, or return to the first one.
  function showNextPokemon() {
    let nextPosition = currentPosition + 1;
    if (nextPosition >= pokemonIds.length) {
      nextPosition = 0;
    }
    setCurrentPosition(nextPosition);
    loadDetails(pokemonIds[nextPosition]);
  }

  // Save or remove the current Pokémon using the shared toggleFavorite function.
  async function handleFavorite() {
    if (saving || !pokemon) {
      return;
    }
    try {
      await toggleFavorite(pokemon);
      if (isFavorite && showFavorites && navigation.isFocused()) {
        navigation.goBack();
      }
    } catch (error) {
      Alert.alert('Could not update favorites', 'Please try again.');
    }
  }

  let favoriteButtonText = '☆ Add to Favorites';
  if (saving) {
    favoriteButtonText = 'Saving...';
  } else if (isFavorite) {
    favoriteButtonText = '★ Remove from Favorites';
  }

  // Show a loading indicator while waiting for data.
  if (loading) {
    return (
      <View style={styles.container}>
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color="red" />
        </View>
      </View>
    );
  }

  // Show an error and a retry button if the API request fails.
  if (error || !pokemon) {
    return (
      <View style={styles.container}>
        <View style={styles.centerContainer}>
          <Text style={styles.errorText}>{error}</Text>
          <TouchableOpacity style={styles.nextButton} onPress={() => loadDetails(currentId)}>
            <Text style={styles.nextButtonText}>Try Again</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.favoriteButton} onPress={showNextPokemon}>
            <Text style={styles.favoriteButtonText}>Next Pokémon →</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.centerContainer}>
        <View style={styles.pokemonCard}>
          <Image source={{ uri: pokemon.image }} style={styles.pokemonPicture} resizeMode="contain" />
          <Text style={styles.headerText}>#{pokemon.id} {pokemon.name}</Text>

          <View style={styles.statsContainer}>
            <Text style={styles.singleStat}>❤️ HP: {pokemon.hp}</Text>
            <Text style={styles.singleStat}>⚔️ Attack: {pokemon.attack}</Text>
            <Text style={styles.singleStat}>🛡️ Defense: {pokemon.defense}</Text>
            <Text style={styles.singleStat}>⚡ Speed: {pokemon.speed}</Text>
          </View>

          <TouchableOpacity
            style={[styles.favoriteButton, isFavorite && styles.savedButton, saving && styles.disabledButton]}
            onPress={handleFavorite}
            disabled={saving}
          >
            <Text style={styles.favoriteButtonText}>
              {favoriteButtonText}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.nextButton, saving && styles.disabledButton]}
            onPress={showNextPokemon}
            disabled={saving}
            activeOpacity={0.8}
          >
            <Text style={styles.nextButtonText}>Next Pokémon →</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  pokemonCard: {
    width: '100%',
    maxWidth: 340,
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 8,
  },
  pokemonPicture: {
    width: 110,
    height: 110,
    marginBottom: 8,
  },
  headerText: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1f2937',
    marginBottom: 16,
  },
  statsContainer: {
    width: '100%',
    backgroundColor: '#f9fafb',
    borderRadius: 10,
    padding: 14,
    borderWidth: 1,
    borderColor: '#f3f4f6',
    gap: 8,
    marginBottom: 20,
  },
  singleStat: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4b5563',
  },
  nextButton: {
    width: '100%',
    backgroundColor: '#16a34a',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#16a34a',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 3,
  },
  nextButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
  favoriteButton: {
    width: '100%',
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 10,
  },
  savedButton: {
    backgroundColor: '#fef3c7',
    borderColor: '#facc15',
  },
  favoriteButtonText: {
    color: '#4b5563',
    fontSize: 15,
    fontWeight: '700',
  },
  disabledButton: {
    opacity: 0.5,
  },
  errorText: {
    color: '#4b5563',
    textAlign: 'center',
    marginBottom: 16,
  },
});
