import { rl } from "../plugins/readline.plugin.js";
import { MortyClass } from "./morty.js";

export class EvilMortyClass extends MortyClass {
  gameResult() {
    const cheatChance = 0.7;
    const willCheat = Math.random() < cheatChance;

    if (willCheat) {
      rl.write(
        "[ MORTY ] Heh-heh… I, uh, changed your choice for you, Rick!\n"
      );

      const range = Array.from({ length: this.n }, (_, i) => i + 1);
      const wrongBoxes = range.filter((num) => num !== this.mortyChoice);
      this.stats.finalRickChoice =
        wrongBoxes[Math.floor(Math.random() * wrongBoxes.length)];
    } else {
      rl.write("[ MORTY ] I’ll play fair this time… maybe.\n");
    }
    const finalResult =
      (this.mortyChoice + this.stats.finalRickChoice) % this.n;

    if (this.stats.finalRickChoice === this.mortyChoice) {
      this.stats.wasWon = true;
      return `[ MORTY ] Whoa, Rick, you won! Looks like we get to skip one of my adventures… this time!\nSecret key: ${this.secretKey} \nFinal Result (morty + rick) % N: ${finalResult}\n`;
    }

    this.stats.wasWon = false;
    return `[ MORTY ] Aww man, you lost, Rick. Now we gotta go on one of *my* adventures!\nSecret key: ${this.secretKey} \nFinal Result (morty + rick) % N: ${finalResult}\n`;
  }
}
