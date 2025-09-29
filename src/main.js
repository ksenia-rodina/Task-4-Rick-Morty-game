import { game } from "./game/game.js";
import { pickClass } from "./plugins/pickClass.plugin.js";
import GameStats from "./statistic/gameStatistic.js";

const [, , boxes, filePath, className] = process.argv;

const boxCount = parseInt(boxes);

if (isNaN(boxCount) || boxCount < 3) {
  console.error(
    "[Validation Error] Please enter the right number! (should be >2)"
  );
  process.exit(1);
}
globalThis.Stats = new GameStats();

export const PickedClass = await pickClass(filePath, className);

globalThis.Morty = new PickedClass();
globalThis.Morty.n = boxCount;

game();
