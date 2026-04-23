import { State } from "./state.js";

export async function commandCatch(
    state: State,
    pokemonName: string,
): Promise<void> {
    console.log(`Throwing a Pokeball at ${pokemonName}...`);
    const pokemon = await state.pokeAPI.fetchPokemonByName(pokemonName);
    const difficulty = pokemon.base_experience;
    const roll = Math.floor(Math.random() * difficulty);
    if (roll > 50) {
        console.log(`${pokemonName} was caught!`);
        state.pokedex.set(pokemonName, pokemon);
        console.log("You may now inspect it with the inspect command.");
        return;
    }
    console.log(`${pokemonName} escaped!`);
}
