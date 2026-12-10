import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Image,
  FlatList,
  StatusBar,
  ActivityIndicator,
} from 'react-native';

export default function ListScreen({ navigation, pokemonList, favorites, loading, error, loadPokemon }) {
  const [searchText, setSearchText] = useState('');
  const [showFavorites, setShowFavorites] = useState(false);

  // Choose which list to display, then apply the search text.
  let displayedList = pokemonList;
  if (showFavorites) {
    displayedList = favorites;
  }
  const matchingPokemon = displayedList.filter((pokemon) =>
    pokemon.name.toLowerCase().includes(searchText.trim().toLowerCase())
  );

  // Send the selected position and Pokémon IDs to the details screen.
  function goToPokemonDetails(pokemonId) {
    const selectedIndex = displayedList.findIndex((pokemon) => pokemon.id === pokemonId);
    navigation.navigate('DetailsScreen', {
      selectedIndex: selectedIndex,
      pokemonIds: displayedList.map((pokemon) => pokemon.id),
      showFavorites: showFavorites,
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
    if (!showFavorites && loading) {
      return <ActivityIndicator size="large" color="red" style={{ marginTop: 24 }} />;
    }

    if (!showFavorites && error) {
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

    let emptyMessage = 'No Pokémon found.';
    if (showFavorites && favorites.length === 0) {
      emptyMessage = 'No favorite Pokémon yet.';
    }

    return (
      <FlatList
        data={matchingPokemon}
        keyExtractor={(pokemon) => pokemon.id.toString()}
        renderItem={renderPokemonRow}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={<Text style={styles.noResultsText}>{emptyMessage}</Text>}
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
            style={[styles.tab, !showFavorites && styles.activeTab]}
            onPress={() => { setShowFavorites(false); setSearchText(''); }}
          >
            <Text style={[styles.tabText, !showFavorites && styles.activeTabText]}>All Pokémon</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, showFavorites && styles.activeTab]}
            onPress={() => { setShowFavorites(true); setSearchText(''); }}
          >
            <Text style={[styles.tabText, showFavorites && styles.activeTabText]}>
              Favorites ({favorites.length})
            </Text>
          </TouchableOpacity>
        </View>

        {renderList()}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
  },
  contentWrapper: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  searchBar: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 15,
    color: '#1f2937',
    marginBottom: 12,
  },
  rowCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    padding: 12,
    borderRadius: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  pokemonThumbnail: {
    width: 48,
    height: 48,
  },
  nameContainer: {
    flex: 1,
    marginLeft: 12,
  },
  pokemonNumber: {
    fontSize: 12,
    color: '#6b7280',
    fontWeight: '600',
  },
  pokemonTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1f2937',
  },
  arrowIcon: {
    fontSize: 30,
    color: '#9ca3af',
    fontWeight: '700',
  },
  noResultsText: {
    textAlign: 'center',
    color: '#9ca3af',
    marginTop: 20,
    fontSize: 14,
  },
  tabs: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  tab: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderColor: '#e5e7eb',
    borderWidth: 1,
    borderRadius: 10,
    paddingVertical: 11,
    alignItems: 'center',
  },
  activeTab: {
    backgroundColor: 'red',
    borderColor: 'red',
  },
  tabText: {
    color: '#4b5563',
    fontSize: 14,
    fontWeight: '700',
  },
  activeTabText: {
    color: '#ffffff',
  },
  favoriteIcon: {
    color: '#eab308',
    fontSize: 20,
    marginRight: 10,
  },
  messageBox: {
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  retryButton: {
    backgroundColor: 'red',
    borderRadius: 10,
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginTop: 12,
  },
  retryText: {
    color: '#ffffff',
    fontWeight: '700',
  },
});
