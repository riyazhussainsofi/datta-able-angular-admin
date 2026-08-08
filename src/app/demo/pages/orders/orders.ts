import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule }
from '@angular/common';

import {
  HttpClient,
  HttpClientModule
}
from '@angular/common/http';

import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
}
from '@angular/forms';

import { environment }
from 'src/environments/environment';

@Component({
  selector: 'app-orders',

  standalone: true,

  imports: [
    CommonModule,
    HttpClientModule,
    ReactiveFormsModule
  ],

  templateUrl: './orders.html',

  styleUrls: ['./orders.scss']
})

export class Orders
implements OnInit {

  orders: any[] = [];

  orderForm!: FormGroup;

  showModal = false;

  showViewModal = false;

  isEditMode = false;

  selectedOrderId = 0;

  selectedOrder: any = null;

  apiUrl =
    `${environment.apiUrl}/Order`;

  constructor(

    private http: HttpClient,

    private cdr: ChangeDetectorRef,

    private fb: FormBuilder

  ) { }

  ngOnInit(): void {

    this.orderForm =
      this.fb.group({

        customerName: [
          '',
          Validators.required
        ],

        customerEmail: [
          '',
          [
            Validators.required,
            Validators.email
          ]
        ],

        shippingAddress: [''],

        totalAmount: [
          0,
          Validators.required
        ],

        orderStatus: ['Pending'],

        paymentStatus: ['Pending']

      });

    this.loadOrders();

  }

  openModal(): void {

    this.showModal = true;

  }

  closeModal(): void {

    this.showModal = false;

    this.orderForm.reset({

      orderStatus: 'Pending',

      paymentStatus: 'Pending'

    });

    this.isEditMode = false;

    this.selectedOrderId = 0;

  }

  closeViewModal(): void {

    this.showViewModal = false;

  }

  loadOrders(): void {

    this.http
      .get<any[]>(this.apiUrl)
      .subscribe({

        next: (response) => {

          this.orders = response;

          this.cdr.detectChanges();

        },

        error: (error) => {

          console.log(error);

        }

      });

  }

  saveOrder(): void {

    if (
      this.orderForm.invalid
    ) {

      this.orderForm
        .markAllAsTouched();

      return;

    }

    const payload = {

      customerName:
        this.orderForm.value
          .customerName,

      customerEmail:
        this.orderForm.value
          .customerEmail,

      shippingAddress:
        this.orderForm.value
          .shippingAddress,

      totalAmount:
        Number(
          this.orderForm.value
            .totalAmount
        ),

      orderStatus:
        this.orderForm.value
          .orderStatus,

      paymentStatus:
        this.orderForm.value
          .paymentStatus

    };

    this.http
      .post(
        this.apiUrl,
        payload
      )
      .subscribe({

        next: () => {

          alert(
            'Order Added Successfully'
          );

          this.closeModal();

          this.loadOrders();

        },

        error: (error) => {

          console.log(error);

          alert(
            'Something went wrong'
          );

        }

      });

  }

  editOrder(
    item: any
  ): void {

    this.isEditMode = true;

    this.selectedOrderId =
      item.orderId;

    this.orderForm
      .patchValue({

        customerName:
          item.customerName,

        customerEmail:
          item.customerEmail,

        shippingAddress:
          item.shippingAddress,

        totalAmount:
          item.totalAmount,

        orderStatus:
          item.orderStatus,

        paymentStatus:
          item.paymentStatus

      });

    this.showModal = true;

  }

  updateOrder(): void {

    if (
      this.orderForm.invalid
    ) {

      this.orderForm
        .markAllAsTouched();

      return;

    }

    const payload = {

      orderId:
        this.selectedOrderId,

      customerName:
        this.orderForm.value
          .customerName,

      customerEmail:
        this.orderForm.value
          .customerEmail,

      shippingAddress:
        this.orderForm.value
          .shippingAddress,

      totalAmount:
        Number(
          this.orderForm.value
            .totalAmount
        ),

      orderStatus:
        this.orderForm.value
          .orderStatus,

      paymentStatus:
        this.orderForm.value
          .paymentStatus

    };

    this.http
      .put(
        this.apiUrl,
        payload
      )
      .subscribe({

        next: () => {

          alert(
            'Order Updated Successfully'
          );

          this.closeModal();

          this.loadOrders();

        },

        error: (error) => {

          console.log(error);

          alert(
            'Update Failed'
          );

        }

      });

  }

  deleteOrder(
    id: number
  ): void {

    const confirmDelete =
      confirm(
        'Are you sure you want to delete this order?'
      );

    if (!confirmDelete) {

      return;

    }

    this.http
      .delete(
        `${this.apiUrl}/${id}`
      )
      .subscribe({

        next: () => {

          alert(
            'Order Deleted Successfully'
          );

          this.loadOrders();

        },

        error: (error) => {

          console.log(error);

          alert(
            'Delete Failed'
          );

        }

      });

  }

  viewOrder(
    item: any
  ): void {

    this.selectedOrder =
      item;

    this.showViewModal = true;

  }

}