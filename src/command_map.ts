import { State } from "./state.js";

export async function commandMap(state: State): Promise<void> {
    const location = await state.pokeAPI.fetchLocations(state.nextLocationsURL);

    state.nextLocationsURL = location.next;
    state.prevLocationsURL = location.previous;

    for (const map of location.results) {
        console.log(map.name);
    }
}

export async function commandBMap(state: State): Promise<void> {
    if (!state.prevLocationsURL) {
        throw new Error("you're on the first page");
    }
    const location = await state.pokeAPI.fetchLocations(state.prevLocationsURL);

    state.nextLocationsURL = location.next;
    state.prevLocationsURL = location.previous;

    for (const map of location.results) {
        console.log(map.name);
    }
}
