import type { CLICommand, State } from "./state.js";

export async function commandHelp(state: State): Promise<void> {
    let menu = "";
    for (let command in state.commands) {
        menu += `${state.commands[command].name}: ${state.commands[command].description}\n`;
    }
    console.log(`Welcome to the Pokedex!
Usage:

${menu}`);
}
