import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContextMenuService } from '../../../../core/services/context-menu.service';

@Component({
  selector: 'app-context-menu',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './context-menu.html',
  styleUrl: './context-menu.scss'
})
export class ContextMenuComponent {
  public contextMenu = inject(ContextMenuService);
}
