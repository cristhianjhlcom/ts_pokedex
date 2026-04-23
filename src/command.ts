import { commandCatch } from "./command_catch.js";
import { commandExit } from "./command_exit.js";
import { commandExplore } from "./command_explore.js";
import { commandHelp } from "./command_help.js";
import { commandInspect } from "./command_inspect.js";
import { commandBMap, commandMap } from "./command_map.js";
import { commandPokedex } from "./command_pokedex.js";
import type { CLICommand } from "./state.js";

export function getCommands(): Record<string, CLICommand> {
    return {
        exit: {
            name: "exit",
            description: "Exits the pokedex",
            callback: commandExit,
        },
        help: {
            name: "help",
            description: "Displays a help message",
            callback: commandHelp,
        },
        map: {
            name: "map",
            description: "Displays the names of 20 locations areas",
            callback: commandMap,
        },
        bmap: {
            name: "bmap",
            description: "Displays the names of 20 previous locations areas",
            callback: commandBMap,
        },
        explore: {
            name: "explore",
            description: "Explore the given name area",
            callback: commandExplore,
        },
        catch: {
            name: "catch",
            description: "Catch some pokemons",
            callback: commandCatch,
        },
        inspect: {
            name: "inspect",
            description: "Inspect the information of the selected pokemon",
            callback: commandInspect,
        },
        pokedex: {
            name: "pokedex",
            description: "List all your Pokemons",
            callback: commandPokedex,
        },
    };
}
