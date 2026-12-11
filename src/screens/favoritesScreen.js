import React, { useState } from 'react';
import {
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Image,
  FlatList,
  StatusBar,
} from 'react-native';

import styles from './listStyles';

export default function FavoritesScreen({ navigation, favorites }) {
  const [searchText, setSearchText] = useState('');

  // Search only the saved favorites, not the online list.
  const matchingPokemon = favorites.filter((pokemon) =>
    pokemon.name.toLowerCase().includes(searchText.trim().toLowerCase())
  );

  // Open the selected favorite and allow browsing the other favorites.
  function goToPokemonDetails(pokemonId) {
    const selectedIndex = favorites.findIndex((pokemon) => pokemon.id === pokemonId);
    navigation.navigate('DetailsScreen', {
      selectedIndex: selectedIndex,
      pokemonIds: favorites.map((pokemon) => pokemon.id),
      showFavorites: true,
    });
  }

  // Display a saved Pokémon using the same card design as the main list.
  function renderPokemonRow({ item: pokemon }) {
    return (
      <TouchableOpacity
        style={styles.rowCard}
        activeOpacity={0.5}
        onPress={() => goToPokemonDetails(pokemon.id)}
      >
        <Image source={{ uri: pokemon.image }} style={styles.pokemonThumbnail} resizeMode="contain" />
        <View style={styles.nameContainer}>
          <Text style={styles.pokemonNumber}>#{pokemon.id}</Text>
          <Text style={styles.pokemonTitle}>{pokemon.name}</Text>
        </View>
        <Text style={styles.favoriteIcon}>★</Text>
        <Text style={styles.arrowIcon}>➥</Text>
      </TouchableOpacity>
    );
  }

  let emptyMessage = 'No Pokémon found.';
  if (favorites.length === 0) {
    emptyMessage = 'No favorite Pokémon yet.';
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="red" />
      <View style={styles.contentWrapper}>
        <TextInput
          style={styles.searchBar}
          placeholder="Search Pokémon..."
          placeholderTextColor="#9ca3af"
          value={searchText}
          onChangeText={setSearchText}
          autoCapitalize="none"
          clearButtonMode="while-editing"
        />

        {/* Return to the main Pokémon list or stay on Favorites. */}
        <View style={styles.tabs}>
          <TouchableOpacity
            style={styles.tab}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.tabText}>All Pokémon</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, styles.activeTab]}
            onPress={() => setSearchText('')}
          >
            <Text style={[styles.tabText, styles.activeTabText]}>
              Favorites ({favorites.length})
            </Text>
          </TouchableOpacity>
        </View>

        {/* Favorites come from App.js, which loads them from AsyncStorage. */}
        <FlatList
          data={matchingPokemon}
          keyExtractor={(pokemon) => pokemon.id.toString()}
          renderItem={renderPokemonRow}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={<Text style={styles.noResultsText}>{emptyMessage}</Text>}
        />
      </View>
    </View>
  );
}
