// All Pokémon information comes from PokéAPI, not a local dataset.
const API_URL = 'https://pokeapi.co/api/v2/pokemon/';
const SPRITE_URL = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/';

// Load the original 151 Pokémon in one request.
export async function getPokemonList() {
  const response = await fetch(API_URL + '?limit=151');
  if (!response.ok) {
    throw new Error('Could not load Pokémon.');
  }

  const data = await response.json();
  return data.results.map((pokemon) => {
    const urlParts = pokemon.url.split('/');
    const id = Number(urlParts[urlParts.length - 2]);
    return {
      id: id,
      name: pokemon.name.toUpperCase(),
      image: SPRITE_URL + id + '.png',
    };
  });
}

// Load the stats when the user opens a Pokémon's details.
export async function getPokemonDetails(id) {
  const response = await fetch(API_URL + id + '/');
  if (!response.ok) {
    throw new Error('Could not load Pokémon details.');
  }

  const data = await response.json();

  return {
    id: data.id,
    name: data.name.toUpperCase(),
    image: data.sprites.front_default,
    hp: data.stats.find((stat) => stat.stat.name === 'hp').base_stat,
    attack: data.stats.find((stat) => stat.stat.name === 'attack').base_stat,
    defense: data.stats.find((stat) => stat.stat.name === 'defense').base_stat,
    speed: data.stats.find((stat) => stat.stat.name === 'speed').base_stat,
  };
}
