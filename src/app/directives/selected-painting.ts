import { Directive, HostBinding, Input } from '@angular/core';

@Directive({
  selector: '[appSelectedPainting]',
  standalone: true
})
export class SelectedPainting {
  @Input({ alias: 'appSelectedPainting' }) selected = false;

  @HostBinding('class.is-selected')
  get isSelected(): boolean {
    return this.selected;
  }

  @HostBinding('attr.aria-current')
  get ariaCurrent(): 'true' | null {
    return this.selected ? 'true' : null;
  }
}
