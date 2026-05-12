import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Painting } from '../../models/painting';
import { SelectedPainting } from '../../directives/selected-painting';

@Component({
  selector: 'app-painting-card',
  imports: [SelectedPainting],
  templateUrl: './painting-card.html',
  styleUrl: './painting-card.css'
})
export class PaintingCard {
  @Input({ required: true }) painting!: Painting;
  @Input() selected = false;
  @Output() selectPainting = new EventEmitter<string>();

  select(): void {
    this.selectPainting.emit(this.painting.id);
  }
}
