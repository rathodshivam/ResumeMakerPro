import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-form-checkbox',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="field checkbox-field">
      <label class="checkbox-label">
        <input type="checkbox" [checked]="checked" (change)="onChange($event)" />
        {{ label }}
      </label>
    </div>
  `,
  styleUrls: ['./form-checkbox.scss']
})
export class FormCheckboxComponent {
  @Input() label = '';
  @Input() checked: boolean = false;
  @Output() checkedChange = new EventEmitter<boolean>();

  onChange(event: Event) {
    this.checkedChange.emit((event.target as HTMLInputElement).checked);
  }
}
