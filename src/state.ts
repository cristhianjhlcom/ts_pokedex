import { Interface, createInterface } from "node:readline";
import { stdin as input, stdout as output } from "node:process";
import { getCommands } from "./command.js";
import { PokeAPI, Pokemon } from "./pokeapi.js";

export type State = {
    readline: Interface;
    commands: Record<string, CLICommand>;
    pokeAPI: PokeAPI;
    pokedex: Map<string, Pokemon>;
    nextLocationsURL: string | undefined;
    prevLocationsURL: string | undefined;
};

export type CLICommand = {
    name: string;
    description: string;
    callback: (state: State, ...args: string[]) => Promise<void>;
};

export function initState(cacheInterval: number) {
    return {
        readline: createInterface({
            input,
            output,
            prompt: "Pokedex > ",
        }),
        commands: getCommands(),
        pokeAPI: new PokeAPI(cacheInterval),
        pokedex: new Map<string, Pokemon>(),
        nextLocationsURL: undefined,
        prevLocationsURL: undefined,
    };
}
