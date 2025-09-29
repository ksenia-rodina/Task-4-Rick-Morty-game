import { createHmac } from "../utils/hmac.js";

export class MortyClass {
  constructor() {
    this.n = 3;
    this.mortyChoice = null;
    this.stats = globalThis.Stats;
    this.secretKey = "";
  }

  chooseBox() {
    const { hmac, mortysChoice, secretKey } = createHmac(this.n);
    this.mortyChoice = mortysChoice;
    this.secretKey = secretKey;
    this.hmac = hmac;
    return hmac;
  }

  getStats() {
    console.log(this.stats);
  }

  removeBoxes() {
    const rickChoice = this.stats.initialRickChoice;
    if (rickChoice === this.mortyChoice) {
      const random = this.random(rickChoice);
      return [rickChoice, random];
    }
    return [rickChoice, this.mortyChoice];
  }

  random(x) {
    const range = Array.from({ length: this.n }, (_, i) => i + 1);
    const filtered = range.filter((num) => num !== x);
    const randomIndex = Math.floor(Math.random() * filtered.length);
    return filtered[randomIndex];
  }

  gameResult() {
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
