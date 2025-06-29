import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root',
})
export class BasicPieChartService {
  private isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) private platformId: any) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  async loadChart(): Promise<void> {
    if (this.isBrowser) {
      try {
        // Dynamically import ApexCharts
        const ApexCharts = (await import('apexcharts')).default;

        // Define chart options
        const options = {
          series: [40, 30, 20, 0, 10],
          chart: {
            height: 260,
            type: 'pie',
          },
          labels: ['Completed', 'Confirmed', 'Pending', 'Active', 'Cancelled'],
          colors: ['#34c38f', '#556de6', '#f1b44c', '#50a6f1', '#f46a6a'],
          legend: {
            show: true,
            fontSize: '12px',
            position: 'bottom',
            horizontalAlign: 'center',
            itemMargin: {
              horizontal: 8,
              vertical: 0,
            },
            labels: {
              colors: '#64748B',
            },
            markers: {
              size: 7,
              offsetX: -2,
              offsetY: -0.5,
              shape: 'diamond',
            },
          },
          dataLabels: {
            enabled: false,
          },
        };

        // Initialize and render the chart
        const chart = new ApexCharts(
          document.querySelector('#basic_pie_chart'),
          options
        );
        chart.render();
      } catch (error) {
        console.error('Error loading ApexCharts:', error);
      }
    }
  }
}
