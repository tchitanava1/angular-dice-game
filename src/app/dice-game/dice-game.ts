import { Component } from '@angular/core';

@Component({
  selector: 'app-dice-game',
  standalone: true,
  imports: [],
  templateUrl: './dice-game.html',
  styleUrl: './dice-game.scss',
})
export class DiceGame {
  die1 = 1;
  die2 = 1;

  history: Array<[number, number]> = [];

  roll(): void {
    this.die1 = this.randomDie();
    this.die2 = this.randomDie();
    this.history.push([this.die1, this.die2]);
  }

  private randomDie(): number {
    return Math.floor(Math.random() * 6) + 1;
  }

  get isWin(): boolean {
    return this.die1 + this.die2 === 7;
  }
}
