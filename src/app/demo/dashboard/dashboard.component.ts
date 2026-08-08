import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import {
  CommonModule
} from '@angular/common';

import {
  HttpClient,
  HttpClientModule
} from '@angular/common/http';

@Component({
  selector: 'app-dashboard',

  standalone: true,

  imports: [
    CommonModule,
    HttpClientModule
  ],

  templateUrl:
    './dashboard.component.html',

  styleUrls: [
    './dashboard.component.scss'
  ]
})

export class DashboardComponent
implements OnInit {

  dashboardData = {

    totalProducts: 0,

    totalOrders: 0,

    totalPayments: 0,

    totalReviews: 0,

    totalNotifications: 0,

    totalRevenue: 0,

    pendingOrders: 0,

    completedOrders: 0

  };

  isLoading = true;

  apiUrl =
    'https://localhost:7178/api/Dashboard';

  constructor(

    private http: HttpClient,

    private cdr: ChangeDetectorRef

  ) { }

  ngOnInit(): void {

    this.loadDashboardData();

  }

  loadDashboardData(): void {

    this.isLoading = true;

    this.http
      .get<any>(this.apiUrl)
      .subscribe({

        next: (response) => {

          console.log(
            'Dashboard Response:',
            response
          );

          this.dashboardData = {

            totalProducts:
              response?.totalProducts || 0,

            totalOrders:
              response?.totalOrders || 0,

            totalPayments:
              response?.totalPayments || 0,

            totalReviews:
              response?.totalReviews || 0,

            totalNotifications:
              response?.totalNotifications || 0,

            totalRevenue:
              response?.totalRevenue || 0,

            pendingOrders:
              response?.pendingOrders || 0,

            completedOrders:
              response?.completedOrders || 0

          };

          this.isLoading = false;

          this.cdr.detectChanges();

        },

        error: (error) => {

          console.log(
            'Dashboard Error:',
            error
          );

          this.isLoading = false;

          this.cdr.detectChanges();

        }

      });

  }

}