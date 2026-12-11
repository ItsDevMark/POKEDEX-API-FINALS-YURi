import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Button, Text, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import ListScreen from './src/screens/listScreen';
import FavoritesScreen from './src/screens/favoritesScreen';
import DetailsScreen from './src/screens/detailsScreen';
import { getPokemonList } from './src/services/pokemonApi';

const Stack = createNativeStackNavigator();
const FAVORITES_KEY = 'favoritePokemon';

export default function App() {
  const [pokemonList, setPokemonList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [favorites, setFavorites] = useState([]);
  const [favoritesReady, setFavoritesReady] = useState(false);
  const [savingFavorite, setSavingFavorite] = useState(false);
  const [storageError, setStorageError] = useState(false);

  // Load Pokémon from the internet.
  async function loadPokemon() {
    setLoading(true);
    setError('');

    try {
      const pokemon = await getPokemonList();
      setPokemonList(pokemon);
    } catch (error) {
      setError('Could not load Pokémon. Check your internet connection.');
    } finally {
      setLoading(false);
    }
  }

  // Restore favorites when the app starts, even when offline.
  async function loadFavorites() {
    setStorageError(false);
    try {
      const savedFavorites = await AsyncStorage.getItem(FAVORITES_KEY);
      if (savedFavorites !== null) {
        setFavorites(JSON.parse(savedFavorites));
      }
      setFavoritesReady(true);
    } catch (error) {
      setStorageError(true);
    }
  }

  useEffect(() => {
    loadFavorites();
    loadPokemon();
  }, []);

  // Save or remove a favorite. Store the Pokémon information and image URL.
  async function toggleFavorite(pokemon) {
    if (savingFavorite) {
      return;
    }
    setSavingFavorite(true);
    try {
      let updatedFavorites;
      const alreadySaved = favorites.find((item) => item.id === pokemon.id);

      if (alreadySaved) {
        updatedFavorites = favorites.filter((item) => item.id !== pokemon.id);
      } else {
        updatedFavorites = favorites.concat(pokemon);
      }

      // AsyncStorage only stores strings, so convert the array to JSON.
      await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(updatedFavorites));
      setFavorites(updatedFavorites);
    } finally {
      setSavingFavorite(false);
    }
  }

  // Wait for saved favorites before allowing any changes to them.
  if (!favoritesReady) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
        {storageError ? (
          <>
            <Text>Could not open saved favorites.</Text>
            <Button title="Try Again" onPress={loadFavorites} />
          </>
        ) : (
          <ActivityIndicator size="large" color="red" />
        )}
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: 'red' },
          headerTintColor: '#ffffff',
          headerTitleStyle: { fontWeight: '700' },
          headerBackTitleVisible: false,
        }}
      >
        <Stack.Screen name="ListScreen" options={{ title: 'Pokédex' }}>
          {(props) => (
            <ListScreen
              {...props}
              pokemonList={pokemonList}
              favorites={favorites}
              loading={loading}
              error={error}
              loadPokemon={loadPokemon}
            />
          )}
        </Stack.Screen>
        {/* A separate screen for saved favorites, using the same header design. */}
        <Stack.Screen
          name="FavoritesScreen"
          options={{ title: 'Pokédex', headerBackVisible: false, animation: 'none' }}
        >
          {(props) => <FavoritesScreen {...props} favorites={favorites} />}
        </Stack.Screen>
        <Stack.Screen name="DetailsScreen" options={{ title: 'Pokémon Details' }}>
          {(props) => (
            <DetailsScreen
              {...props}
              favorites={favorites}
              toggleFavorite={toggleFavorite}
              saving={savingFavorite}
            />
          )}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}
