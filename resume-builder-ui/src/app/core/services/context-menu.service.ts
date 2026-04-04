import { Injectable, signal } from '@angular/core';

export interface ContextMenuItem {
  label?: string;
  icon?: string;
  action?: () => void;
  disabled?: boolean;
  divider?: boolean;
  danger?: boolean;
}

@Injectable({ providedIn: 'root' })
export class ContextMenuService {
  public isOpen = signal<boolean>(false);
  public position = signal<{ x: number, y: number }>({ x: 0, y: 0 });
  public items = signal<ContextMenuItem[]>([]);

  open(event: MouseEvent, items: ContextMenuItem[]) {
    // If Alt key is pressed, allow default browser inspect menu for developers
    if (event.altKey) {
      return;
    }
    
    event.preventDefault();
    event.stopPropagation();
    
    // Position menu slightly offset from cursor
    this.position.set({ x: event.clientX, y: event.clientY });
    this.items.set(items);
    this.isOpen.set(true);
  }

  close() {
    this.isOpen.set(false);
  }
}
