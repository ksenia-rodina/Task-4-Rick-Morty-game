import AsciiTable from "ascii-table";

export default class GameStats {
  constructor() {
    this.resultLog = [];
    this.switchWins = 0;
    this.switchLosses = 0;
    this.keepWins = 0;
    this.keepLosses = 0;
    this.initialRickChoice = 0;
    this.finalRickChoice = 0;
    this.hmac = "";
    this.wasSwitched = false;
    this.wasWon = false;
    this.currentRound = 1;
  }

  resetValues() {
    this.initialRickChoice = 0;
    this.finalRickChoice = 0;
    this.hmac = "";
    this.wasSwitched = false;
    this.wasWon = false;
  }

  addRoundLog() {
    if (this.wasSwitched) {
      this.wasWon ? this.switchWins++ : this.switchLosses++;
    } else {
      this.wasWon ? this.keepWins++ : this.keepLosses++;
    }
    this.resultLog.push({
      round: this.currentRound,
      hmac: this.hmac,
      initialRickChoice: this.initialRickChoice,
      finalRickChoice: this.finalRickChoice,
    });
  }

  addRound() {
    this.addRoundLog();
    this.resetValues();
    this.currentRound++;
  }

  printFinalStats() {
    const totalRounds = this.resultLog.length;
    const switchRounds = this.switchWins + this.switchLosses;
    const stayRounds = this.keepWins + this.keepLosses;

    const switchProbEstimate =
      switchRounds > 0 ? (this.switchWins / switchRounds).toFixed(3) : "?";
    const stayProbEstimate =
      stayRounds > 0 ? (this.keepWins / stayRounds).toFixed(3) : "?";

    const switchProbExact =
      totalRounds > 0 ? (totalRounds - 1) / totalRounds : 0;
    const stayProbExact = totalRounds > 0 ? 1 / totalRounds : 0;

    const table = new AsciiTable("GAME STATS");
    table.setHeading("Game results", "Rick switched", "Rick stayed");

    table.addRow("Rounds", switchRounds, stayRounds);
    table.addRow("Wins", this.switchWins, this.keepWins);
    table.addRow("P (estimate)", switchProbEstimate, stayProbEstimate);
    table.addRow(
      "P (exact)",
      switchProbExact.toFixed(3),
      stayProbExact.toFixed(3)
    );

    console.log("\n" + table.toString());
  }

  printStats() {
    this.printFinalStats();
  }
}
