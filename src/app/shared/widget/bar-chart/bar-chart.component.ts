import { CommonModule } from '@angular/common';
import {
  Component,
  EventEmitter,
  Input,
  Output,
  SimpleChanges,
} from '@angular/core';
import { NgApexchartsModule } from 'ng-apexcharts';

@Component({
  selector: 'app-bar-chart',
  imports: [CommonModule, NgApexchartsModule],
  templateUrl: './bar-chart.component.html',
  styleUrl: './bar-chart.component.scss',
})
export class BarChartComponent {
  @Input() chartId: any = null;
  @Input() chartData: any = null;
  @Input() title: string = '';
  @Input() chartLoading: boolean = true;

  @Output() onChange: EventEmitter<any> = new EventEmitter<any>();
  @Output() onDateChange: EventEmitter<any> = new EventEmitter<any>();

  ngOnChanges(changes: SimpleChanges) {
    if (changes['chartData'] && this.chartData) {
    }
  }

  onChanged(event: any) {
    this.onChange.emit(event.target.value);
  }
}
