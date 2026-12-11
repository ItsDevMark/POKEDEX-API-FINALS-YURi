# Pokédex App – API and Favorites

This is the upgraded version of the original Expo SDK 58 React Native app.
The red header, list, search bar, Pokémon detail card and Next Pokémon button
are kept. The old embedded Pokémon dataset and sprite files are removed.

## Run the app

1. Extract the ZIP and open the `POKEDEX-APP-OFFLINE-main` folder in VS Code.
2. Open the terminal in that folder and run:

```bash
npm install
npx expo start --clear
```

3. Open Expo Go (compatible with SDK 58) on your phone and scan the QR code.
   Connect your phone and computer to the same Wi-Fi network.

AsyncStorage 2.2.0 is already included in `package.json`. The original lockfile
is retained to preserve the other dependency versions. `npm install` updates
it for the added package. Do not use `npm ci` before updating the lockfile.

If Expo reports a dependency mismatch, run `npx expo install --fix`.

## What changed

- The app loads the first 151 Pokémon from https://pokeapi.co/api/v2/pokemon/?limit=151.
- Individual stats are loaded from the API when a Pokémon is opened.
- Favorites stores the Pokémon's ID, name, stats and image URL in AsyncStorage.
- The Favorites tab is independent of the internet connection.
- Users can remove saved favorites offline.
- New Pokémon and unsaved details require an internet connection.

## How to test offline favorites

1. Start the app while connected to the internet.
2. Open a Pokémon such as Pikachu, tap **Add to Favorites**, and wait until the button changes to **Remove from Favorites**.
3. Go back and open the **Favorites** tab.
4. Disconnect internet access, then close and reopen the installed app.
5. Open **Favorites**. Pikachu's name and stats should still appear. The image may not appear without internet unless it is cached by the device.
6. Remove Pikachu. Reopen the app and check that the list is empty.

When using Expo Go, the JavaScript bundle may need to be loaded from the development server. For a true offline cold-start test, use an installed standalone app build that contains the bundle. Alternatively, keep the local development server reachable while disconnecting internet access.

## Main files

- `App.js`: shared state, navigation and AsyncStorage save/load.
- `src/screens/listScreen.js`: online Pokémon list, search and navigation to Favorites.
- `src/screens/favoritesScreen.js`: saved Pokémon list, search and navigation to details.
- `src/screens/listStyles.js`: shared styles for the two list screens.
- `src/screens/detailsScreen.js`: Pokémon stats and favorite button.
- `src/services/pokemonApi.js`: API requests.

The project uses regular JavaScript, React state, useEffect, fetch, React Navigation and AsyncStorage. No custom Promise creation, FileReader, or image conversion is used.
