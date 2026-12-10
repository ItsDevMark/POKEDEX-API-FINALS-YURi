import AsyncStorage from '@react-native-async-storage/async-storage';

const FAVORITES_KEY = 'favoritePokemon';

// Read the saved favorites when the app opens.
export async function getFavorites() {
  const data = await AsyncStorage.getItem(FAVORITES_KEY);

  if (data !== null) {
    // Convert the saved JSON string back into an array.
    return JSON.parse(data);
  }

  return [];
}

// Save the favorites array on the device.
export async function saveFavorites(favorites) {
  // AsyncStorage stores strings, so convert the array to JSON.
  await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
}
