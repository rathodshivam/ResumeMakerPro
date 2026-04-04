import { Component, Input, Output, EventEmitter, Injectable } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDatepickerModule, MatDatepicker } from '@angular/material/datepicker';
import { MatNativeDateModule, NativeDateAdapter, DateAdapter, MAT_DATE_FORMATS } from '@angular/material/core';

@Injectable()
export class MonthYearDateAdapter extends NativeDateAdapter {
  override format(date: Date, displayFormat: Object): string {
    return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  }
}

export const MONTH_YEAR_FORMATS = {
  parse: {
    dateInput: 'MMM YYYY',
  },
  display: {
    dateInput: 'MMM YYYY',
    monthYearLabel: 'MMM YYYY',
    dateA11yLabel: 'LL',
    monthYearA11yLabel: 'MMMM YYYY',
  },
};

@Component({
  selector: 'app-form-datepicker',
  standalone: true,
  imports: [CommonModule, MatDatepickerModule, MatNativeDateModule],
  providers: [
    { provide: DateAdapter, useClass: MonthYearDateAdapter },
    { provide: MAT_DATE_FORMATS, useValue: MONTH_YEAR_FORMATS }
  ],
  template: `
    <div class="field">
      <label>{{ label }}</label>
      <div class="date-input-wrapper">
        <input [matDatepicker]="picker" [value]="value"
          [disabled]="disabled"
          (dateChange)="onDateChange($event.value)"
          (click)="!disabled && picker.open()" readonly [placeholder]="placeholder || label" [min]="min" [max]="max" />
        <span class="material-icons date-icon">event</span>
        <mat-datepicker #picker startView="multi-year"
          (monthSelected)="setMonthAndYear($event, picker)"></mat-datepicker>
      </div>
    </div>
  `,
  styleUrls: ['./form-datepicker.scss']
})
export class FormDatepickerComponent {
  @Input() label = '';
  @Input() value: Date | null = null;
  @Input() placeholder = '';
  @Input() disabled = false;
  @Input() min: Date | null = null;
  @Input() max: Date | null = null;
  @Output() valueChange = new EventEmitter<Date | null>();

  onDateChange(date: Date | null) {
    this.valueChange.emit(date);
  }

  setMonthAndYear(normalizedMonthAndYear: Date, datepicker: MatDatepicker<Date>) {
    const ctrlValue = this.value || new Date();
    ctrlValue.setMonth(normalizedMonthAndYear.getMonth());
    ctrlValue.setFullYear(normalizedMonthAndYear.getFullYear());
    this.value = ctrlValue;
    this.valueChange.emit(this.value);
    datepicker.close();
  }
}

