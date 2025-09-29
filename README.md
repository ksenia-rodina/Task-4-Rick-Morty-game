Task 4 — Rick & Morty Game

A console-based Monty Hall style game with provably fair randomness using HMAC.
This project was created as part of a training assignment to practice working with hash functions, cryptographic protocols, OOP, and extensible architecture.

🚀 How to Run

1. Clone the repository
   git clone https://github.com/ksenia-rodina/Task-4-Rick-Morty-game.git
   cd task-4-rick-and-morty

2. Install dependencies

Make sure you have Node.js ≥ 18 installed, then run:

npm install

3. Run the game
   With EvilMorty:
   node ./src/main.js 3 ../morty/evilMorty.js EvilMortyClass

With Morty:
node ./src/main.js 3 ../morty/Morty.js MortyClass

Here:

3 — number of boxes

../morty/evilMorty.js or ../morty/Morty.js — path to the Morty class file

EvilMortyClass or MortyClass — class name

Project Structure
src/
main.js # Entry point
game/ # Core game logic
morty/ # Morty classes
plugins/ # Utility plugins and helpers
statistic/ # Statistics and results table
utils/ # Common utilities
