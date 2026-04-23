import { Location } from "./pokeapi.js";
import { State } from "./state.js";

export async function commandExplore(
    state: State,
    ...args: string[]
): Promise<void> {
    const [locationName] = args;
    const location: Location = await state.pokeAPI.fetchLocation(locationName);
    console.log(`Exploring ${locationName}...`);
    console.log("Found Pokemon:");
    for (const pokemon of location.pokemon_encounters) {
        console.log(` - ${pokemon.pokemon.name.trim()}`);
    }
}
