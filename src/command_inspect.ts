import { State } from "./state.js";

export async function commandInspect(
    state: State,
    pokemonName: string,
): Promise<void> {
    const pokemon = state.pokedex.get(pokemonName);
    if (!pokemon) {
        console.log("you have not caught that pokemon");
        return;
    }
    const hp = pokemon.stats.find((stat) => stat.stat.name === "hp");
    const attack = pokemon.stats.find((stat) => stat.stat.name === "attack");
    const defense = pokemon.stats.find((stat) => stat.stat.name === "defense");
    const specialAttack = pokemon.stats.find(
        (stat) => stat.stat.name === "special-attack",
    );
    const specialDefense = pokemon.stats.find(
        (stat) => stat.stat.name === "special-defense",
    );
    const speed = pokemon.stats.find((stat) => stat.stat.name === "speed");
    const types = pokemon.types.map((type) => ` - ${type.type.name}`);
    console.log(`Name: ${pokemon.name}
Height: ${pokemon.height}
Weight: ${pokemon.weight}
Stats:
 -hp: ${hp?.base_stat}
 -attack: ${attack?.base_stat}
 -defense: ${defense?.base_stat}
 -special-attack: ${specialAttack?.base_stat}
 -special-defense: ${specialDefense?.base_stat}
 -speed: ${speed?.base_stat}
Types:
${types.join("\n")}`);
}
