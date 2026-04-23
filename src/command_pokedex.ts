import { State } from "./state.js";

export async function commandPokedex(state: State): Promise<void> {
    if (state.pokedex.size === 0) {
        console.log("go catch some pokedex you have none!");
        return;
    }
    console.log("Your Pokedex:");
    for (const [_, value] of state.pokedex) {
        console.log(` - ${value.name}`);
    }
}
