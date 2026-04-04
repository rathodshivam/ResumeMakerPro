import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-form-input',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="field">
      <label>{{ label }}</label>
      <input [type]="type" [value]="value" [placeholder]="placeholder || label" (input)="onInput($event)" />
    </div>
  `,
  styleUrls: ['./form-input.scss']
})
export class FormInputComponent {
  @Input() label = '';
  @Input() type = 'text';
  @Input() value: any = '';
  @Input() placeholder = '';
  @Output() valueChange = new EventEmitter<string>();

  onInput(event: Event) {
    this.valueChange.emit((event.target as HTMLInputElement).value);
  }
}
