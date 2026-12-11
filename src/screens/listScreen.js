import React, { useState } from 'react';
import {
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Image,
  FlatList,
  StatusBar,
  ActivityIndicator,
} from 'react-native';

import styles from './listStyles';

export default function ListScreen({ navigation, pokemonList, favorites, loading, error, loadPokemon }) {
  const [searchText, setSearchText] = useState('');

  // Search the Pokémon loaded from the API.
  const matchingPokemon = pokemonList.filter((pokemon) =>
    pokemon.name.toLowerCase().includes(searchText.trim().toLowerCase())
  );

  // Send the selected position and Pokémon IDs to the details screen.
  function goToPokemonDetails(pokemonId) {
    const selectedIndex = pokemonList.findIndex((pokemon) => pokemon.id === pokemonId);
    navigation.navigate('DetailsScreen', {
      selectedIndex: selectedIndex,
      pokemonIds: pokemonList.map((pokemon) => pokemon.id),
      showFavorites: false,
    });
  }

  function renderPokemonRow({ item: pokemon }) {
    const savedPokemon = favorites.find((item) => item.id === pokemon.id);
    let image = pokemon.image;
    if (savedPokemon) {
      image = savedPokemon.image;
    }

    return (
      <TouchableOpacity
        style={styles.rowCard}
        activeOpacity={0.5}
        onPress={() => goToPokemonDetails(pokemon.id)}
      >
        <Image source={{ uri: image }} style={styles.pokemonThumbnail} resizeMode="contain" />
        <View style={styles.nameContainer}>
          <Text style={styles.pokemonNumber}>#{pokemon.id}</Text>
          <Text style={styles.pokemonTitle}>{pokemon.name}</Text>
        </View>
        {savedPokemon && <Text style={styles.favoriteIcon}>★</Text>}
        <Text style={styles.arrowIcon}>➥</Text>
      </TouchableOpacity>
    );
  }

  // Display loading, an error message, or the Pokémon list.
  function renderList() {
    if (loading) {
      return <ActivityIndicator size="large" color="red" style={{ marginTop: 24 }} />;
    }

    if (error) {
      return (
        <View style={styles.messageBox}>
          <Text style={styles.noResultsText}>{error}</Text>
          <TouchableOpacity style={styles.retryButton} onPress={loadPokemon}>
            <Text style={styles.retryText}>Try Again</Text>
          </TouchableOpacity>
          <Text style={styles.noResultsText}>Your saved favorites are still available.</Text>
        </View>
      );
    }

    return (
      <FlatList
        data={matchingPokemon}
        keyExtractor={(pokemon) => pokemon.id.toString()}
        renderItem={renderPokemonRow}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={<Text style={styles.noResultsText}>No Pokémon found.</Text>}
      />
    );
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

        {/* Switch between the online list and saved favorites. */}
        <View style={styles.tabs}>
          <TouchableOpacity
            style={[styles.tab, styles.activeTab]}
            onPress={() => setSearchText('')}
          >
            <Text style={[styles.tabText, styles.activeTabText]}>All Pokémon</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.tab}
            onPress={() => {
              setSearchText('');
              navigation.navigate('FavoritesScreen');
            }}
          >
            <Text style={styles.tabText}>
              Favorites ({favorites.length})
            </Text>
          </TouchableOpacity>
        </View>

        {renderList()}
      </View>
    </View>
  );
}
