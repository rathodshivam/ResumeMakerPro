import { Component, Input, Output, EventEmitter, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { QuillModule } from 'ngx-quill';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-form-textarea',
  standalone: true,
  imports: [CommonModule, QuillModule, FormsModule],
  encapsulation: ViewEncapsulation.None,
  template: `
    <div class="field">
      <label>{{ label }}</label>
      <quill-editor 
        [ngModel]="value" 
        (ngModelChange)="onContentChanged($event)"
        [placeholder]="placeholder || label"
        [modules]="modules"
        [styles]="{height: ((rows * 24) + 40) + 'px'}">
      </quill-editor>
    </div>
  `,
  styleUrls: ['./form-textarea.scss']
})
export class FormTextareaComponent {
  @Input() label = '';
  @Input() rows = 3;
  @Input() value: any = '';
  @Input() placeholder = '';
  @Output() valueChange = new EventEmitter<string>();

  modules = {
    toolbar: [
      ['bold', 'italic', 'underline'],
      [{ 'list': 'ordered'}, { 'list': 'bullet' }],
      ['clean']
    ]
  };

  onContentChanged(html: string) {
    this.valueChange.emit(html);
  }
}
