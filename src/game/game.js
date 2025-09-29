import { rl } from "../plugins/readline.plugin.js";
import { chooseBoxByMorty } from "../utils/main.helpers.js";
import {
  finishRound,
  handleFirstQuestion,
  handleSecondQuestion,
} from "./game.helpers.js";

export const game = () => {
  const instance = globalThis.Morty;
  const stats = globalThis.Stats;
  const hmac = chooseBoxByMorty(instance);
  stats.hmac = hmac;
  stats.step = 0;
  rl.write(`Round: ${stats.currentRound} \n`);
  rl.write(`HMAC: ${hmac}\n`);
  rl.write(
    "[ MORTY ] Oh geez, Rick, I'm gonna hide your portal gun in one of the boxes, okay?\n"
  );
  nextStep();
};

export const nextStep = () => {
  const instance = globalThis.Morty;
  const stats = globalThis.Stats;

  switch (stats.step) {
    case 0:
      rl.question(
        `[ MORTY ] Okay, okay, I hid the gun. What’s your guess [1, ${instance.n}]? `,
        (ans) => {
          handleFirstQuestion(ans);
        }
      );
      break;

    case 1:
      rl.question(`[ RICK ] My choice is: `, (ans) => {
        handleSecondQuestion(ans);
      });
      break;

    case 2:
      finishRound(false);
      break;
  }
};
