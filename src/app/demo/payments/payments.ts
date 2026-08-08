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

import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

@Component({
  selector: 'app-payments',

  standalone: true,

  imports: [
    CommonModule,
    HttpClientModule,
    ReactiveFormsModule
  ],

  templateUrl: './payments.html',

  styleUrls: ['./payments.scss']
})

export class Payments
implements OnInit {

  payments: any[] = [];

  paymentForm!: FormGroup;

  showModal = false;

  showViewModal = false;

  isEditMode = false;

  selectedPaymentId = 0;

  selectedPayment: any = null;

  apiUrl =
    'https://localhost:7178/api/Payment';

  constructor(

    private http: HttpClient,

    private cdr: ChangeDetectorRef,

    private fb: FormBuilder

  ) { }

  ngOnInit(): void {

    this.paymentForm =
      this.fb.group({

        amount: [
          '',
          Validators.required
        ],

        paymentMethod: [
          '',
          Validators.required
        ],

        paymentStatus: [
          'Pending'
        ],

        orderId: [
          '',
          Validators.required
        ]

      });

    this.loadPayments();

  }

  loadPayments(): void {

    this.http
      .get<any[]>(this.apiUrl)
      .subscribe({

        next: (response) => {

          this.payments =
            response;

          this.cdr.detectChanges();

        },

        error: (error) => {

          console.log(error);

        }

      });

  }

  openModal(): void {

    this.showModal = true;

  }

  closeModal(): void {

    this.showModal = false;

    this.paymentForm.reset();

    this.isEditMode = false;

    this.selectedPaymentId = 0;

  }

  closeViewModal(): void {

    this.showViewModal = false;

  }
savePayment(): void {

  if (this.paymentForm.invalid) {

    this.paymentForm.markAllAsTouched();

    return;

  }

  const payload = {

    amount:
      Number(
        this.paymentForm.value.amount
      ),

    paymentMethod:
      this.paymentForm.value.paymentMethod,

    orderId:
      Number(
        this.paymentForm.value.orderId
      )

  };

  console.log(
    'Payload:',
    payload
  );

  this.http
    .post(
      this.apiUrl,
      payload
    )
    .subscribe({

      next: (response) => {

        console.log(response);

        alert(
          'Payment Added Successfully'
        );

        this.closeModal();

        this.loadPayments();

      },

      error: (error) => {

        console.log(error);

        alert(
          JSON.stringify(error)
        );

      }

    });

}

  editPayment(item: any): void {

    this.isEditMode = true;

    this.selectedPaymentId =
      item.paymentId;

    this.paymentForm.patchValue({

      amount:
        item.amount,

      paymentMethod:
        item.paymentMethod,

      paymentStatus:
        item.paymentStatus,

      orderId:
        item.orderId

    });

    this.showModal = true;

  }

  updatePayment(): void {

    const payload = {

      paymentId:
        this.selectedPaymentId,

      ...this.paymentForm.value

    };

    this.http
      .put(
        this.apiUrl,
        payload
      )
      .subscribe({

        next: () => {

          alert(
            'Payment Updated Successfully'
          );

          this.closeModal();

          this.loadPayments();

        },

        error: (error) => {

          console.log(error);

          alert(
            'Update Failed'
          );

        }

      });

  }

  deletePayment(id: number): void {

    const confirmDelete =
      confirm(
        'Delete this payment?'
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
            'Payment Deleted'
          );

          this.loadPayments();

        },

        error: (error) => {

          console.log(error);

        }

      });

  }

  viewPayment(item: any): void {

    this.selectedPayment = item;

    this.showViewModal = true;

  }

}