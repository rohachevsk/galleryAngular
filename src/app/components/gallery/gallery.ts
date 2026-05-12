import { Component, inject } from '@angular/core';
import { Painting } from '../../models/painting';
import { PaintingsService } from '../../services/paintings';
import { PaintingCard } from '../painting-card/painting-card';
import { PaintingDetail } from '../painting-detail/painting-detail';

@Component({
  selector: 'app-gallery',
  imports: [PaintingCard, PaintingDetail],
  templateUrl: './gallery.html',
  styleUrl: './gallery.css'
})
export class Gallery {
  private readonly paintingsService = inject(PaintingsService);

  paintings: Painting[] = this.paintingsService.getAll();
  selectedPainting: Painting = this.paintings[0];
  relatedPaintings: Painting[] = this.getRelatedPaintings();

  selectPainting(id: string): void {
    const painting = this.paintingsService.getById(id);

    if (painting) {
      this.selectedPainting = painting;
      this.relatedPaintings = this.getRelatedPaintings();
    }
  }

  private getRelatedPaintings(): Painting[] {
    return this.paintingsService.getByAuthor(this.selectedPainting.author, this.selectedPainting.id);
  }
}
