import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-form-select',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="field">
      @if (label) {
        <label>{{ label }}</label>
      }
      <select [value]="value" (change)="onChange($event)">
        @for (option of options; track option) {
          <option [value]="option">{{ option }}</option>
        }
      </select>
    </div>
  `,
  styleUrls: ['./form-select.scss']
})
export class FormSelectComponent {
  @Input() label = '';
  @Input() options: string[] = [];
  @Input() value: any = '';
  @Output() valueChange = new EventEmitter<string>();

  onChange(event: Event) {
    this.valueChange.emit((event.target as HTMLSelectElement).value);
  }
}
