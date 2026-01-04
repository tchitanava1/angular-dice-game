import { Component } from '@angular/core';
import { RollControls } from '../roll-controls/roll-controls';

import { RollHistoryPipe } from '../roll-history-pipe';

@Component({
  selector: 'app-dice-game',
  standalone: true,
  imports: [RollControls, RollHistoryPipe],
  templateUrl: './dice-game.html',
  styleUrl: './dice-game.scss',
})
export class DiceGame {
  die1 = 1;
  die2 = 1;

  // ✅ now a simple boolean property, not a getter
  isWin = false;

  history: Array<[number, number]> = [];

  constructor() {
    // optional: first roll so UI isn't empty
    this.roll();
  }

  roll(): void {
    this.die1 = this.randomDie();
    this.die2 = this.randomDie();

    // ✅ update the boolean here (mentor’s requirement)
    this.isWin = this.die1 + this.die2 === 7;

    this.history.push([this.die1, this.die2]);
  }

  private randomDie(): number {
    return Math.floor(Math.random() * 6) + 1;
  }
}
