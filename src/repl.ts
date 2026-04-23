import { State } from "./state.js";

export function cleanInput(input: string): string[] {
    const splittedInput = input.split(" ");
    const filteredInput = splittedInput
        .filter((input) => typeof input === "string")
        .map((input) => input.trim())
        .map((input) => input.toLowerCase())
        .filter((input) => input !== "");
    return filteredInput;
}

export function startREPL(state: State) {
    state.readline.prompt();
    state.readline.on("line", async (line) => {
        const words = cleanInput(line);
        if (words.length === 0) {
            state.readline.prompt();
            return;
        }
        const [word, ...args] = words;
        const cmd = state.commands[word];
        if (!cmd) {
            console.log("Unknow command");
            state.readline.prompt();
            return;
        }
        try {
            await cmd.callback(state, ...args);
        } catch (error) {
            console.log((error as Error).message);
        }
        state.readline.prompt();
    });
}
