import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-roll-controls',
  standalone: true,
  templateUrl: './roll-controls.html',
  styleUrl: './roll-controls.scss',
})
export class RollControls {
  @Input() isWin = false;
  @Output() roll = new EventEmitter<void>();

  onRollClick() {
    this.roll.emit();
  }
}
