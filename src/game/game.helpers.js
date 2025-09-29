import { PickedClass } from "../main.js";
import { rl } from "../plugins/readline.plugin.js";
import { getGameResult, getRestBoxes } from "../utils/main.helpers.js";
import { game, nextStep } from "./game.js";

export function finishRound(isFinish) {
  const stats = globalThis.Stats;
  stats.addRound();
  rl.question("[ MORTY ] Do you want to continue the game? (y/n): ", (ans) => {
    if (ans.toLowerCase() === "y" || isFinish) {
      globalThis.Morty = new PickedClass();
      game();
    } else {
      rl.write(`[ MORTY ] Okay… uh, bye!\n `);
      stats.printFinalStats();
      rl.close();
    }
  });
}

export const handleFirstQuestion = (ans) => {
  exitHandler(ans);
  const instance = globalThis.Morty;
  const stats = globalThis.Stats;
  const choice = parseInt(ans);

  if (isNaN(choice) || choice < 1 || choice > instance.n) {
    rl.write(
      `[ MORTY ] Oh, Rick, it should be a number from 1 to ${instance.n}\n`
    );
    return nextStep();
  }

  stats.initialRickChoice = choice;

  const [box1, box2] = getRestBoxes(instance);
  rl.write(
    `[ MORTY ] Let’s, uh, generate another value now, I mean, to select a box to keep in the game. \n[ MORTY ] You can switch your box - № ${box2}, or, you know, stick with it -№ ${box1}\n.`
  );
  stats.step++;
  nextStep();
};

export const handleSecondQuestion = (ans) => {
  exitHandler(ans);
  const instance = globalThis.Morty;
  const stats = globalThis.Stats;
  const choice = parseInt(ans);

  if (isNaN(choice) || choice < 1 || choice > instance.n) {
    rl.write(
      `[ MORTY ] Oh, Rick, it should be a number from 1 to ${instance.n}\n`
    );
    return nextStep();
  }

  stats.finalRickChoice = choice;
  stats.wasSwitched = stats.finalRickChoice !== stats.initialRickChoice;
  const gameResult = getGameResult(instance);

  console.log(gameResult);

  stats.step++;
  nextStep();
};

export const exitHandler = (ans) => {
  const key = ans.toLowerCase();
  if (key === "q" || key === "exit") {
    finishRound(true);
  }
  return false;
};
