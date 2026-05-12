import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Painting } from '../../models/painting';
import { DimensionsPipe } from '../../pipes/dimensions.pipe';

@Component({
  selector: 'app-painting-detail',
  imports: [DimensionsPipe],
  templateUrl: './painting-detail.html',
  styleUrl: './painting-detail.css'
})
export class PaintingDetail {
  @Input({ required: true }) painting!: Painting;
  @Input() related: Painting[] = [];
  @Output() selectPainting = new EventEmitter<string>();
}
