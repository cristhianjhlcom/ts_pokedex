# Pokedex with TypeScript

This is a command-line interface (CLI) Pokedex application built with TypeScript and Node.js. It allows users to interact with the PokeAPI to explore locations, discover Pokémon, catch them, and manage their personal Pokedex.

## Features

The Pokedex CLI provides the following commands:

*   `help`: Displays a help message with all available commands and their descriptions.
*   `exit`: Exits the Pokedex application.
*   `map`: Displays the names of 20 location areas.
*   `bmap`: Displays the names of 20 previous location areas.
*   `explore <location_name>`: Explores a specified location area and lists the Pokémon found there.
*   `catch <pokemon_name>`: Attempts to catch a Pokémon.
*   `inspect <pokemon_name>`: Displays detailed information about a caught Pokémon.
*   `pokedex`: Lists all Pokémon currently in your Pokedex.

## Technologies Used

*   **TypeScript**: For type-safe and scalable JavaScript development.
*   **Node.js**: The JavaScript runtime environment.
*   **PokeAPI**: The external API used to fetch Pokémon and location data.

## Installation

To get started with the Pokedex CLI, follow these steps:

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/pokedex.git # Replace with actual repo URL
    cd pokedex
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Build the project:**
    ```bash
    npm run build
    ```

## Usage

After installation and building, you can start the Pokedex CLI:

```bash
npm start
```

Once the application is running, you can type commands into the terminal.

**Examples:**

```
> help
> map
> explore pallet-town
> catch pikachu
> inspect pikachu
> pokedex
> exit
```

## Development

### Running Tests

To run the unit tests for the project:

```bash
npm test
```

## License

[TODO: Add license information here, e.g., MIT License]
